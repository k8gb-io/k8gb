# Experimental cross-region KV routing

This opt-in extension to the [Dynamo demo](dynamo-demo.md) adds an HTTP entry
router in each region. k8gb selects a reachable entry through DNS. The entry
uses Dynamo Pool Relay cache hints to choose a regional Dynamo frontend, which
then selects a local worker. A request can enter EU and execute in US when US
has a longer cached prefix. Model KV tensors stay in the selected region.

```mermaid
flowchart TD
    Client[Client]

    subgraph Global["GLOBAL ENTRY — k8gb"]
        DNS["dynamo.cloud.example.com<br/>Healthy entry selection<br/>DNS failover and failback"]
    end

    Client -. DNS lookup .-> DNS
    DNS -. Healthy entry address .-> Client

    Entry["EU entry router<br/>Select serving region"]
    Frontend["US Dynamo frontend<br/>Select local worker"]
    Worker["US Qwen worker<br/>Warmed KV cache"]

    Client -->|HTTP request| Entry
    Entry -->|Forward to warm US region| Frontend
    Frontend -->|Inference| Worker

    EURelay[EU Relay]
    USRelay[US Relay]
    EURelay -. Cache hints / readiness .-> Entry
    USRelay -. Cache hints / readiness .-> Entry

    style Global fill:#eef6ff,stroke:#0969da,stroke-width:3px,color:#0a3069
    style DNS fill:#ddf4ff,stroke:#0969da,stroke-width:2px,color:#0a3069
```

**k8gb selects the entry. The prototype picks a region using cache hints.
Dynamo selects a worker in that region.**

Solid arrows show the inference request path; dashed arrows show DNS and Relay
metadata. This example enters through EU and reuses a warmed cache in US.

The implementation lives in `deploy/dynamo-demo/federation`. It runs a custom
entry that consumes the Pool Relay's Cuckoo filters. The Python
`dynamo.global_router` and Rust `global-frontend` are separate
[upstream components](dynamo-demo.md#upstream-routing-options).
The demo requires no changes to the k8gb controller or shared discovery
between regions.

## Versions and scope

The CPU runtime is pinned to `ai-dynamo==1.8.0` and vLLM CPU 0.34.0.
The [Pool Relay](https://github.com/ai-dynamo/dynamo/tree/v1.8.0/components/src/dynamo/pool_relay)
runs as `python3 -m dynamo.pool_relay --cluster-id <region>`. The vendored
Apache-2.0 [Relay schema](https://github.com/ai-dynamo/dynamo/blob/v1.8.0/lib/global/pool-relay/src/wan/grpc/protocol/relay.proto)
matches the 1.8.0 release byte for byte. The entry builds its Python stubs from
that schema and checks the protocol version, marker,
producer generation, hash format, block size and indexer domain.
Retest this extension when changing the runtime or protocol revision.

The renderer pins `runtimeVersionOverride` to 1.8.0 for the regional frontend
and worker. Qwen remains the real `Qwen/Qwen3-0.6B` model at revision
`c1899de289a04d12100db370d81485cdf75e47ca`, with 32-token blocks and prefix
caching. Frontends, workers and relays use the same CPU image. The frontend
mounts a writable `/.cache` for Model Deployment Card artifacts as UID 1000.

Supported requests are base-model, plain-text `/v1/chat/completions`, including
SSE streaming, with one aggregated model pool per region. Tools, multimodal
input, LoRA, cache salts, worker pinning and
other OpenAI endpoints are outside this prototype. Requests are limited to
4096 input tokens, 256 output tokens and 1 MiB JSON. The entry applies the same
pinned Qwen chat template as the regional frontend before hashing tokens.

## Build

Run from the k8gb repository root. Start the [local playground](local.md)
before importing images. Use fresh, dedicated clusters. Skip the baseline
operator and DGD installation. Use Python 3.12 or 3.13 for the helper tools
(the entry image uses Python 3.12).

```sh
python3.13 -m venv /tmp/k8gb-federation-venv
. /tmp/k8gb-federation-venv/bin/activate
pip install -r deploy/dynamo-demo/federation/requirements.txt
python -m grpc_tools.protoc -I deploy/dynamo-demo/federation \
  --python_out=deploy/dynamo-demo/federation \
  --grpc_python_out=deploy/dynamo-demo/federation \
  deploy/dynamo-demo/federation/relay.proto

docker build -t k8gb-dynamo-cpu:1.8.0 \
  --build-arg DYNAMO_VERSION=1.8.0 \
  --build-arg CPU_ARM64_IMAGE=vllm/vllm-openai-cpu:v0.34.0-arm64@sha256:b520027f79d524e7254b7cb652efbf8f8e05fa792df650c3f3e382a708f889f9 \
  --build-arg CPU_AMD64_IMAGE=vllm/vllm-openai-cpu:v0.34.0-x86_64@sha256:b14c3a46a4b08852b32528643e070d57f3731cccb0fa33ef86d4f3b3f8ac36c4 \
  -f deploy/dynamo-demo/Dockerfile deploy/dynamo-demo
docker build -t k8gb-dynamo-global-router:prototype-1.8.0 deploy/dynamo-demo/federation
```

The second image packages only the HTTP entry, tokenizer and gRPC consumer.
Import both images into both playground clusters:

```sh
k3d image import --mode=direct k8gb-dynamo-cpu:1.8.0 k8gb-dynamo-global-router:prototype-1.8.0 -c test-gslb1
k3d image import --mode=direct k8gb-dynamo-cpu:1.8.0 k8gb-dynamo-global-router:prototype-1.8.0 -c test-gslb2
```

For other clusters, publish them to your registry and adjust `CPU_IMAGE` /
`ROUTER_IMAGE` in `federation/render.py`.

## Two clusters with k8gb

Use Helm 3 to install the matching operator in each cluster. This installs
cluster-wide CRDs and admission webhooks.

```sh
for context in k3d-test-gslb1 k3d-test-gslb2; do
  helm --kube-context "$context" upgrade --install dynamo-platform \
    https://helm.ngc.nvidia.com/nvidia/ai-dynamo/charts/dynamo-platform-1.8.0.tgz \
    --namespace dynamo-system --create-namespace --wait --timeout 5m
done
```

Allow space for CPU images on every k3d node. A 120 GiB Docker VM disk
provides room for the builds, imports and model files. Disk
pressure can garbage-collect unused imported images and prevent replacement
pods from starting.

Save one router configuration per region, following
`federation/config.example.yaml`. That example's service names work for two
namespaces in one cluster. For two clusters, use addresses reachable from pods
in both clusters:

```yaml
model: Qwen/Qwen3-0.6B
tokenizer_path: /opt/model
local_region: eu
regions:
- name: eu
  frontend: http://172.20.0.2:30800
  relay: 172.20.0.2:30551
- name: us
  frontend: http://172.20.0.3:30800
  relay: 172.20.0.3:30551
```

Replace the example IPs with the two actual node addresses. Save this as
`/tmp/federation-eu.yaml`; make a copy with `local_region: us` as
`/tmp/federation-us.yaml`. Origins must point directly to regional frontends.
Using the global hostname or another federation entry would create a loop.
The `--with-gslb` profile exposes Relay on NodePort 30551 and the direct regional
frontend on NodePort 30800; it routes the existing Ingress to the new HTTP entry.
These ports must be free in the demo clusters.

Find the nodes' `INTERNAL-IP` addresses with:

```sh
kubectl --context k3d-test-gslb1 get nodes -o wide
kubectl --context k3d-test-gslb2 get nodes -o wide
```

Recheck these addresses after restarting the Docker VM. If they change,
wait for the Kubernetes node IPs to agree with the Docker network, then
update both configurations and rerun the render and apply steps. Restart
`deployment/dynamo-global-router` in both demo namespaces to load the
new ConfigMaps. The router reads its configuration at startup.

If a baseline DGD is still running, stop its frontend and workers before
applying the federation profile. Check operator upgrade compatibility separately
before changing the installed operator.

```sh
for context in k3d-test-gslb1 k3d-test-gslb2; do
  kubectl --context "$context" -n dynamo-demo patch dgd dynamo-demo --type=json \
    -p '[{"op":"test","path":"/spec/components/0/name","value":"Frontend"},{"op":"test","path":"/spec/components/1/name","value":"worker"},{"op":"replace","path":"/spec/components/0/replicas","value":0},{"op":"replace","path":"/spec/components/1/replicas","value":0}]'
  kubectl --context "$context" -n dynamo-demo wait --for=delete pod \
    -l nvidia.com/dynamo-graph-deployment-name=dynamo-demo --timeout=180s
done
```

Render and apply the regional profiles:

```sh
python deploy/dynamo-demo/federation/render.py \
  --config /tmp/federation-eu.yaml --with-gslb > /tmp/federation-eu-resources.yaml
python deploy/dynamo-demo/federation/render.py \
  --config /tmp/federation-us.yaml --with-gslb > /tmp/federation-us-resources.yaml
kubectl --context k3d-test-gslb1 apply -f /tmp/federation-eu-resources.yaml
kubectl --context k3d-test-gslb2 apply -f /tmp/federation-us-resources.yaml

for context in k3d-test-gslb1 k3d-test-gslb2; do
  kubectl --context "$context" -n dynamo-demo wait \
    dgd/dynamo-demo --for=condition=Ready --timeout=1200s
  kubectl --context "$context" -n dynamo-demo rollout status \
    deployment/dynamo-global-router --timeout=300s
done
```

This intentionally upgrades the demo DGD's runtime and changes its Ingress
backend. Use dedicated demo namespaces. The renderer sets
`globalDynamoNamespace: true` on frontend and worker to give both regional
indexers the same logical namespace prefix (`dynamo`, with an operator-generated
worker-spec hash suffix). Relay watches all logical namespaces inside its own
Kubernetes namespace. Kubernetes discovery remains
isolated to each Kubernetes namespace. Keep worker specs, model paths and
tokenizer revisions identical so cache domains compare equal. Do not put
unrelated graphs into these dedicated namespaces.

The default is one worker per region. Use `--worker-replicas 2` on both renders
to retain the baseline's four-worker topology. Budget 32 GiB for startup
headroom. Wait for both DGDs and HTTP entries to become ready. Relay uses the
DGD's operator-created discovery service account. No GPU, etcd, NATS or Grove
is required.

This profile uses plaintext HTTP and gRPC on a private demo network. It is not
a public deployment configuration. Authentication, TLS and tenant isolation
must be added before using it beyond the playground. Debug routes expose
routing state and should remain private.

## Prove forwarding and cache reuse

Port-forward the EU entry and the direct US frontend in two terminals:

```sh
kubectl --context k3d-test-gslb1 -n dynamo-demo \
  port-forward svc/dynamo-global-router 18081:8080
kubectl --context k3d-test-gslb2 -n dynamo-demo \
  port-forward svc/dynamo-demo-frontend 18002:8000
```

Then run:

```sh
python deploy/dynamo-demo/federation/check.py \
  --warm-url http://localhost:18002 --entry-url http://localhost:18081 \
  --expect-region us
curl -s http://localhost:18081/debug/state
```

The check warms a long prefix directly in US, waits for a fresh remote CKF
match of at least 512 tokens, sends the same request through EU, and asserts
`X-Dynamo-Selected-Region: us`, the warm-up prefill worker ID and positive
`usage.prompt_tokens_details.cached_tokens`. It also checks SSE reports
cache reuse and reaches `data: [DONE]`. Each run generates a fresh prefix
so previously warmed EU caches do not affect the demonstration.

For a frontend failure, set the US Frontend's `replicas` to zero in its DGD.
The entry health poll should remove US and serve new requests locally. For a
metadata outage, scale the US `dynamo-relay` Deployment to zero: its hints must
become ineligible immediately on stream closure, or within five seconds for
a silent connection loss. Restore the replica counts after testing.

### Check both directions with two workers per region

Run the check above several times. Compare the `prefill_worker_id` in
the warm and forwarded responses on each run. To warm EU and enter US,
forward the other two services in separate terminals.

```sh
kubectl --context k3d-test-gslb1 -n dynamo-demo \
  port-forward svc/dynamo-demo-frontend 18001:8000
kubectl --context k3d-test-gslb2 -n dynamo-demo \
  port-forward svc/dynamo-global-router 18082:8080
```

Run the reverse check with a fresh prefix each time.

```sh
python deploy/dynamo-demo/federation/check.py \
  --warm-url http://127.0.0.1:18001 --entry-url http://127.0.0.1:18082 \
  --expect-region eu
```

Use the direct frontend's `/health?instances=true` response to identify
the two backend `generate` instances in each region. Count a worker as
covered only after an unpinned request reaches that same warm worker
and reports positive cached tokens.

### Compare upstream placement

The optional comparison uses the [Dynamo 1.8.0 Global Frontend](https://github.com/ai-dynamo/dynamo/tree/v1.8.0/lib/global/frontend).
Run its `global-frontend` binary on a machine or container that can reach
both NodePorts. From the Dynamo v1.8.0 source tree, build with
`cargo build --locked -p dynamo-global-frontend --bin global-frontend`.
Set `EU_IP` and `US_IP` to the same node IPs as the regional configs. Make
the comparison port reachable only from the local test client.

```sh
target/debug/global-frontend --port 8000 --region eu --router-policy affinity \
  --pool "eu/dynamo-demo/dynamo-demo=Qwen/Qwen3-0.6B@http://${EU_IP}:30800" \
  --pool "us/dynamo-demo/dynamo-demo=Qwen/Qwen3-0.6B@http://${US_IP}:30800" \
  --pool-relay "eu/dynamo-demo/dynamo-demo=http://${EU_IP}:30551" \
  --pool-relay "us/dynamo-demo/dynamo-demo=http://${US_IP}:30551"
```

In the k8gb checkout, keep the same port-forwards as above. With the
comparison listener mapped to localhost port 18091, wait for `/health`
and run the comparison.

```sh
curl -fsS --retry 8 --retry-all-errors --retry-delay 2 http://127.0.0.1:18091/health
python deploy/dynamo-demo/federation/check.py \
  --warm-url http://127.0.0.1:18002 --entry-url http://127.0.0.1:18081 \
  --expect-region us --compare-url http://127.0.0.1:18091
```

After checking the prototype, the helper warms a **different** prefix in
US, waits for EU to see the hint, then sends the chat to the comparison
listener. The final JSON reports whether that request reached the warmed
prefill worker and how many tokens it reused. Repeat with
`--router-policy least-in-flight` and `--router-policy round-robin`.
Keep each process running across trials so cursors can advance. A single
cache hit can happen by chance.

## Demonstrate DNS entry failover

Create the client pod and use the global-hostname curl command from
[step 2 of the baseline guide](dynamo-demo.md#2-send-a-request-through-the-global-hostname).
Add `-D -` to curl to see `X-Dynamo-Entry-Region` and
`X-Dynamo-Selected-Region`: the entry region follows DNS, while the selected
region follows the request's cache hints. Initially the entry should be `eu`.

Stop the EU entry:

```sh
kubectl --context k3d-test-gslb1 -n dynamo-demo scale \
  deployment/dynamo-global-router --replicas=0
dig @127.0.0.1 -p 1053 dynamo.cloud.example.com +short +tcp
```

Repeat curl and dig until the response has `X-Dynamo-Entry-Region: us` and
BIND9 returns secondary ingress addresses. Temporary HTTP errors are possible
during convergence. Repeat curl with `"stream":true` to verify streaming too.

Restore the entry and wait for rollout:

```sh
kubectl --context k3d-test-gslb1 -n dynamo-demo scale \
  deployment/dynamo-global-router --replicas=1
kubectl --context k3d-test-gslb1 -n dynamo-demo rollout status \
  deployment/dynamo-global-router --timeout=300s
```

Repeat curl and dig until the entry header and DNS addresses return to EU.
Restore the entry even if you stop the walkthrough early. This tests entry
failure; existing streams are not migrated and DNS caches affect recovery time.

## Rehearse a link cut and a site outage

Use only the dedicated local playground. These exercises disrupt all workloads
in the two test clusters. The script checks the k3d node names, Docker labels
and node IPs against the two Kubernetes contexts. It needs the default
server and agent per cluster, the shared `k3d-action-bridge-network`, Docker,
kubectl and dig. Run one exercise at a time.

### Cut the link while streaming

Start the EU entry and US frontend port-forwards from
[the cache check](#prove-forwarding-and-cache-reuse) again if either pod
was replaced. In a third terminal forward the US entry.

```sh
kubectl --context k3d-test-gslb2 -n dynamo-demo \
  port-forward svc/dynamo-global-router 18082:8080
```

With all three port-forwards active, run the exercise from the repository root.

```sh
python deploy/dynamo-demo/federation/rehearse.py partition
```

The exercise warms US directly and waits for EU to see that prefix. As soon
as the first text arrives through EU from US, it inserts temporary packet
drops inside the four k3d nodes. These block traffic from peer node IPs on
`eth0` in both directions. The edge DNS cluster and host remain reachable.
The stream should end without `[DONE]`. Both entries must withdraw remote
hints and generate a new answer locally. After removing the rules, the script
checks that the EU entry can see the US prefix again. Repeat the cache check
to confirm a fresh request also reuses KV.

### Pause the primary site under load

Stop the port-forwards. Create the [client pod in US](dynamo-demo.md#2-send-a-request-through-the-global-hostname)
if needed. The client exits after an hour. Repeat the creation steps if its
status is `Completed`. Wait for the primary DNS answer, then run the second
exercise.

```sh
python deploy/dynamo-demo/federation/rehearse.py outage
```

The script starts two requests through the global hostname and pauses the EU
server and agent containers. Requests already headed to EU can time out.
The US client starts a fresh curl process for each request so it can resolve
the hostname again. Once US answers, the script sends 20 short requests with
two concurrent clients. It checks generated text, entry and execution region,
and the delegated BIND9 response. It unpauses EU and waits for primary DNS
and HTTP service to return. The printed rate includes kubectl and curl
overhead and reflects this workload only.

Both exercises undo their changes on exit, including a normal Ctrl+C.
After a hard interruption, inspect `docker ps` and unpause any paused
`k3d-test-gslb1` nodes with `docker unpause <container>`. Check each test
node with `docker exec <container> iptables -t raw -S PREROUTING`. For each
leftover rule marked `k8gb-dynamo-cut`, run the same command with the printed
rule in place of `-S PREROUTING`, changing its `-A` to `-D`.

## Routing and failure behavior

Each entry consumes a complete pool catalog, independent serving-readiness
snapshots, and per-pool CKF snapshots/deltas/heartbeats. Partial snapshots,
checksum failures, sequence gaps, producer replacement and relay restarts
invalidate the affected replica. Reconnection starts with a new snapshot.
Unknown or stale remote readiness excludes the remote region. A healthy local
frontend can continue serving when Relay metadata is unavailable.

The score is matched prefix tokens minus 32 tokens for a remote region and
32 tokens for each request currently in flight through this entry. Equal
scores prefer the local region. This is a demonstration heuristic, without
WAN latency prediction or global backend load accounting; the Relay load RPCs
are not consumed. CKFs are approximate hints and may produce false positives.
The selected regional KV router still chooses the actual worker.

HTTP bodies and SSE chunks are forwarded without rewriting. Client disconnects
cancel the upstream request. Only connection-establishment failures permit
trying another region; ambiguous failures or an already-started response are
never replayed. Allow up to `request_timeout_seconds` (180 by default) for
the entire request, including prefill. After the first SSE bytes, a gap of
`stream_idle_seconds` (10 by default) between reads closes the client connection.
Check for `data: [DONE]` before counting a stream as complete. A client can
receive a 200 status and still lose part of its answer.

`/ready` reflects whether the entry has an eligible inference
origin; `/live` only reports process liveness. k8gb continues to handle DNS-level
entry failover, independently of per-request cache selection.
With this profile, stopping a local frontend can leave its entry ready when a
remote origin remains eligible. To demonstrate DNS-level entry failover, stop
the entry Deployment itself rather than only its local frontend.

## Regression tests

```sh
pip install pytest pytest-asyncio
python -m pytest -q deploy/dynamo-demo/federation/test_router.py
```

Tests include the rendered 1.8.0 resources, CBI1 corruption and partial snapshots, stale hints/readiness,
incompatible domains, local autonomy, real gRPC producer replacement, and real
HTTP SSE forwarding, connection failure/timeout fallback, unsupported model
targets and readiness dependencies, interrupted streams without replay,
and recovery after a partially applied outage.

## Measured prototype validation

### Dynamo 1.8.0 on two k3d clusters

On 2026-12-20 the playground used Linux ARM64 in Colima with 8 CPUs, 24 GiB
RAM and a 120 GiB disk, k3s v1.37.3-k3s1, k8gb v1.1.0, Dynamo operator and
runtime 1.8.0, vLLM CPU 0.34.0 and one Qwen worker per region.

| Exercise | Observation from one run |
| --- | --- |
| Warm US and enter EU without affinity | EU matched zero tokens, US matched 992. The same US worker reused 992 of 1,013 prompt tokens. SSE reached `[DONE]`. |
| Stop US Relay, then restore it | EU withdrew US hints and generated a local answer. A fresh snapshot made US eligible again. |
| Stop US frontend, then restore it | EU excluded US, continued locally and detected recovery. |
| Stop EU entry, then restore it | BIND9 and HTTP moved to US in about 29 s and back to EU in about 28 s. Both entries streamed from the warm US worker. |
| Cut traffic both ways during SSE | The client lost the stream after 11.1 s without `[DONE]`. Both regions generated new local answers. EU saw the US prefix again 5.7 s after reconnection. |
| Pause both EU nodes | Both initial requests timed out. The first successful US answer arrived 15.5 s after pausing. US completed 20/20 subsequent requests in 6.1 s with two clients. Primary DNS and HTTP returned 28.3 s after resuming EU. |

Both workers kept their pod identities and had zero restarts during these
exercises. The timings include DNS caching and polling. Both clusters share
one VM. Independent host failures, production WAN performance and x86-64
inference remain untested.

The playground stayed up for six days. The EU worker and US entry each
restarted once outside the exercises. Both clusters logged probe timeouts
around that time. The cause is unknown. On December 26, the cache check
and link cut passed again. The stream ended after 11.1 s and both
connections and the US prefix returned within 4.7 s of restoring the link.

### Four-worker federation

On December 26 we added one worker at a time to the same 24 GiB VM.
About 2 GiB remained available after all four workers became ready.
With two workers per region we ran the [bidirectional check](#check-both-directions-with-two-workers-per-region)
four times in each direction, using a fresh prompt each time. The eight
HTTP requests reached their original prefill workers and reused 992 tokens
each. All eight streams reported cache reuse and reached `[DONE]`. Both
workers in each region served warmed prefixes without worker pinning.

We also tested a one-way service failure. On the US nodes we dropped TCP
traffic from the EU nodes to the US frontend and Relay NodePorts (30800 and
30551). EU marked US unhealthy within 2.6 s of applying the last rule.
EU answered a US-warmed prompt locally. In the other direction, the US
entry still reached an EU worker and reused 992 tokens. EU saw a healthy
US frontend and an eligible pool 8.3 s after the rules were removed.

Repeating the [two-way cut](#cut-the-link-while-streaming) interrupted
the stream after 11.2 s. Both regions served locally. EU saw the US
prefix again 4.7 s after reconnection, and the next check reused 992
tokens in US and completed its stream.

### Sessionless placement comparison

With one worker per region we ran four trials per policy. Each trial
warmed a new prefix directly in US, then sent the same chat through an EU
entry without session or worker affinity headers. Before forwarding, the
prototype saw 992 matching tokens in US and zero in EU. We identified the
actual worker from the response and checked its cached-token count.

| Entry and policy | Requests reaching the warm US worker | Cached tokens per trial |
| --- | ---: | --- |
| Dynamo 1.8.0 Global Frontend, affinity | 0/4 | 0, 0, 0, 0 |
| Dynamo 1.8.0 Global Frontend, least-in-flight | 2/4 | 0, 992, 0, 992 |
| Dynamo 1.8.0 Global Frontend, round-robin | 2/4 | 0, 992, 0, 992 |
| Prototype, CKF prefix match | 4/4 | 992, 992, 992, 992 |

This [placement check](#compare-upstream-placement) tests whether an entry
can find a prefix warmed outside its own request history. It measures
neither session continuity nor a latency or throughput advantage.

### Historical two-cluster nightly run

On 2026-10-29, the NodePort/Ingress/Gslb profile passed acceptance in the existing
two-cluster playground on ARM64 Colima: k3s v1.36.2-k3s1, k8gb v1.0.0,
Dynamo operator 1.6.0, runtime 1.7.0.dev20261026 and vLLM CPU 0.31.0.
The VM had 8 CPUs, 24 GiB RAM and a 120 GiB disk, with one real Qwen worker per
region. Both clusters share that VM; this does not measure WAN behavior.

| Check | Observed result |
| --- | --- |
| Warm US, enter EU | US selected from a 992-token CKF match; EU match was zero |
| Forwarded inference and SSE | Same US worker as warm-up; generated `hello`, with 992 cached tokens out of 1014 prompt tokens |
| Stop and restart US Relay | US hints withdrawn, EU served locally, then a fresh snapshot restored remote routing |
| Stop and restore US frontend | US excluded while EU continued inference; remote routing recovered afterwards |
| Global hostname | DNS selected the EU entry, which forwarded the warmed request to US |
| Stop EU entry | HTTP entry and delegated BIND9 addresses moved to US; regular and streaming inference succeeded |
| Restore EU entry | HTTP entry and BIND9 addresses returned to EU; the warmed request still executed in US |
| Worker continuity | Both worker pod identities and restart counts remained unchanged during the successful run |

The October regression suite passed 25 cases, including connection-establishment timeout
fallback and rejection of unknown model targets and readiness dependencies.

### Initial single-cluster validation

On 2026-10-27, this profile was exercised in an isolated Linux ARM64 Kind cluster
(Kubernetes 1.30.13), with two separate Kubernetes namespaces representing EU
and US and one real CPU Qwen worker in each. Docker had 8 CPUs and 16 GiB RAM;
the test cluster used about 10.6 GiB after startup. This validates the regional
protocol and HTTP path; it is not a two-datacenter deployment or a throughput
benchmark. The existing 1.6 two-cluster DNS acceptance run remains documented
in the baseline guide.

| Check | Observed result |
| --- | --- |
| Warm US, enter through EU | US selected from a 960-token CKF match; EU match was zero |
| Non-streaming inference | Same US worker as warm-up; 960 cached tokens out of 983 prompt tokens |
| SSE inference | US selected; generated `hello`, usage with 960 cached tokens, and `[DONE]` |
| Stop US Relay | US hints invalidated; EU continued real local inference |
| Silent EU-to-US partition | DROP rules in the EU entry pod blocked both US Relay and frontend; remote eligibility disappeared after about 5.3 seconds in this run |
| During that partition | US origin stayed healthy via a separate path; EU answered locally |
| Restore connectivity | A fresh subscription restored the 960-token US match and remote selection |
| Stop US frontend in DGD | US excluded despite fresh Relay hints; EU answered locally |
| Regression suite | 19 tests passed, including gRPC producer replacement, client disconnect and partial-response handling |

The partition affected only the EU entry pod's traffic to the two US service
addresses. It did not simulate host loss, inter-datacenter latency, asymmetric
routing in both directions, or a whole-region failure. Four-worker execution
of this nightly profile, x86-64 inference and production WAN behavior remain
unvalidated. The two-cluster run above adds entry DNS failover and failback;
it does not establish a recovery-time SLO.
