# Integration with KEDA

[KEDA](https://keda.sh/) is a CNCF-graduated project for event-driven autoscaling. It scales Kubernetes workloads from external signals such as queue depth, stream lag, or request rate, and it can scale them all the way to zero.

This page is a reference architecture for running KEDA-managed workloads behind k8gb. It shows how k8gb failover behaves when KEDA scales a region to and from zero, explains why an idle region and a failed region look the same to k8gb, and recommends settings for each kind of region. A reproducible demo for the local playground backs every number on this page.

## Architecture

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    client["client"]
    host["keda-demo.cloud.example.com"]
    gslb["k8gb DNS GSLB<br/>failover strategy, primary eu"]

    subgraph eu["k3d-test-gslb1 (geo: eu)"]
        euq["work queue (Redis)"]
        euk["KEDA ScaledObject<br/>minReplicaCount: 0"]
        eud["Deployment + Service"]
        euq -->|queue length| euk
        euk -->|replicas 0..3| eud
    end

    subgraph us["k3d-test-gslb2 (geo: us)"]
        usq["work queue (Redis)"]
        usk["KEDA ScaledObject<br/>minReplicaCount: 1"]
        usd["Deployment + Service"]
        usq -->|queue length| usk
        usk -->|replicas 1..3| usd
    end

    client --> host --> gslb
    gslb -->|eu has ready endpoints| eud
    gslb -->|eu has no ready endpoints| usd
```

The two projects work at different layers and do not talk to each other:

- KEDA decides **how many** replicas run in each cluster, based on that cluster's event source.
- k8gb decides **which clusters** the global hostname resolves to, based on whether each cluster's Service has ready endpoints.

The only thing that connects them is the Service's ready endpoints.

## How k8gb sees a scaled-to-zero region

k8gb marks a `Gslb` host `Healthy` when at least one Service behind it has a ready endpoint, and `Unhealthy` when none does (see [`calculateServiceHealth`](https://github.com/k8gb-io/k8gb/blob/master/controllers/runtime_shared.go)). It does not look at Deployments, ScaledObjects, or replica counts.

When KEDA scales a Deployment to zero, the Service keeps existing but has no endpoints. k8gb then reports the region `Unhealthy` and stops returning it in DNS, exactly as it would for a crashed region.

That is the key behavior to design around:

> **To k8gb, a region that KEDA scaled to zero is a failed region.**

This is not a bug in either project. k8gb is answering the question "can this region serve a request right now?", and a region with no pods cannot. But it means that scale-to-zero settings are also global traffic settings.

## Measured behavior

These timings come from three runs of `make keda-demo` (described below) on the local k3d playground, with:

- `k8gb.reconcileRequeueSeconds: 10` (the playground value, from `deploy/helm/stable.yaml`; the chart default is 30)
- KEDA `pollingInterval: 5` and `cooldownPeriod: 30`
- a readiness probe with `periodSeconds: 2` and the default `failureThreshold: 3`
- a lightweight podinfo workload that becomes ready in a few seconds

| Scenario | What happens | Time |
| :--- | :--- | :--- |
| Primary queue drains | KEDA scales the primary to zero | 29–35 s |
| Primary queue drains | Traffic moves to the secondary region | 37–40 s |
| Work arrives at the idle primary | First primary pod is ready | 4–9 s |
| Work arrives at the idle primary | Traffic moves back to the primary | 10–17 s |
| Primary still has work, but its pods fail readiness | Traffic moves to the secondary region | 13–18 s |
| Primary pods recover | Traffic moves back to the primary | 4–5 s |
| Primary has `minReplicaCount: 1`, queue drains | Primary stays `Healthy` and keeps traffic | no failover |
| Secondary scaled to zero, then primary fails | No region is healthy; the hostname has no records | outage |

How to read the numbers:

- **Idle failover is a timer, not an incident.** It fires about one KEDA `cooldownPeriod` plus one k8gb reconcile after the region's last event, whether or not anything is wrong.
- **Real failures are detected by the readiness probe.** The time is roughly `periodSeconds × failureThreshold` plus one k8gb reconcile.
- **Coming back from zero has a cold start.** Requests keep going to the secondary region until the first pod passes its readiness probe and k8gb reconciles. A workload with a slow start, such as a model server that loads weights, makes this gap much longer.
- **The reconcile interval sets the upper bound.** Some transitions, such as recovery, were picked up within seconds of the endpoint change. Others waited for the next periodic reconcile. With the chart default of 30 seconds instead of the playground's 10, transitions that wait for the periodic reconcile can take up to 20 seconds longer than in the table.
- **Clients also cache DNS.** Add the `Gslb` record TTL (`spec.strategy.dnsTtlSeconds`) to every number above.

## Recommended patterns

### Keep regions that must take traffic at one replica or more

Set `minReplicaCount: 1` or more on every region that should stay in global DNS rotation, which includes the failover primary and every region that is a failover target:

```yaml
apiVersion: keda.sh/v1alpha1
kind: ScaledObject
spec:
  minReplicaCount: 1  # never scale to zero, so k8gb keeps the region in DNS
  maxReplicaCount: 10
```

KEDA still scales the region up and down with demand, so you keep most of the cost savings. Note that with `minReplicaCount: 1`, KEDA's `cooldownPeriod` no longer applies; scale-down follows the HorizontalPodAutoscaler [scale-down stabilization window](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/#stabilization-window) (five minutes by default).

### Do not scale a failover target to zero

A cold standby that KEDA scales to zero cannot take over. When the primary fails, the standby is already `Unhealthy`, so k8gb has no healthy region to return and the hostname stops resolving. The demo reproduces this outage.

Nothing wakes the standby either:

- If its trigger is a queue or another external event source, failover traffic does not add events to that source.
- If its trigger is request-based, the requests never arrive, because k8gb has removed the region from DNS.

If a standby region must be cheap, keep it at `minReplicaCount: 1` with small resource requests, rather than at zero.

### Use scale-to-zero only for regions you are happy to remove from rotation

Scale-to-zero is safe for a region whose absence from DNS is acceptable, such as an extra capacity region in a `roundRobin` or `geoip` setup that only needs to serve while it has its own work. Because the health check is the same for every strategy, KEDA then effectively adds the region to global rotation when it scales up and removes it when it scales to zero. The region rejoins only after its first pod is ready and k8gb reconciles. The demo measures the `failover` strategy only.

### Tune the timers together

The failover timings above are the sum of several independent settings:

| Setting | Owner | Effect |
| :--- | :--- | :--- |
| `cooldownPeriod` | KEDA `ScaledObject` | How long after the last event a region at `minReplicaCount: 0` drops out of DNS |
| `pollingInterval` | KEDA `ScaledObject` | How quickly KEDA notices new events and scales from zero |
| Readiness probe | Pod spec | How quickly a real failure removes a region, and how quickly a cold start rejoins |
| `k8gb.reconcileRequeueSeconds` | k8gb Helm chart | How often k8gb re-evaluates health on its periodic loop |
| `spec.strategy.dnsTtlSeconds` | `Gslb` | How long clients may keep using an old answer |

## Run the demo
clayd
The demo deploys the architecture above to the [local playground](local.md): a Redis work queue, a podinfo workload that replies with its region name, a KEDA `ScaledObject` that scales the workload from the queue length, and a failover `Gslb` with `eu` as the primary. By default, `eu` may scale to zero and `us` keeps at least one replica.

Start the playground and install KEDA in both clusters:

```sh
make deploy-full-local-setup
make keda-demo KEDA_DEMO_ACTION=install-keda
```

Run every scenario and print the timings:

```sh
make keda-demo
```

Example output:

```text
Results
  idle: queue drained -> scaled to zero: 29s
  idle: queue drained -> traffic on us: 37s
  wake: job queued -> first ready pod: 6s
  wake: job queued -> traffic back on eu: 17s
  failure: readiness lost -> traffic on us: 16s
  repair: readiness restored -> traffic back on eu: 5s
```

You can also drive each step yourself. `enqueue`, `drain`, `break`, and `repair` take an optional kube context and default to the primary:

```sh
make keda-demo KEDA_DEMO_ACTION=deploy
make keda-demo KEDA_DEMO_ACTION=status
make keda-demo KEDA_DEMO_ACTION=probe
make keda-demo KEDA_DEMO_ACTION=enqueue
make keda-demo KEDA_DEMO_ACTION=drain
make keda-demo KEDA_DEMO_ACTION=break
make keda-demo KEDA_DEMO_ACTION=repair
```

To try other region settings, call the script directly. `CONTEXTS` lists `context:region:minReplicaCount` for each cluster. For example, to reproduce the cold-standby outage:

```sh
CONTEXTS="k3d-test-gslb1:eu:1 k3d-test-gslb2:us:0" ./hack/keda-demo.sh deploy
./hack/keda-demo.sh drain k3d-test-gslb2
# drain returns at once; wait until KEDA has scaled us to zero (cooldown + polling)
kubectl --context k3d-test-gslb2 -n keda-demo wait deployment/keda-demo \
  --for=jsonpath='{.spec.replicas}'=0 --timeout=120s
./hack/keda-demo.sh break k3d-test-gslb1
# give k8gb one reconcile (about 10 s in the playground) to mark eu Unhealthy
./hack/keda-demo.sh status
./hack/keda-demo.sh probe   # prints none: the hostname has no healthy records
./hack/keda-demo.sh repair k3d-test-gslb1
```

`drain` only empties the queue, so without the wait step `break` can run while the secondary still has pods, and you never see the outage window.

Remove the demo when you are done (KEDA stays installed):

```sh
make keda-demo KEDA_DEMO_ACTION=delete
```

## Relation to the AI inference demo

The [AI Inference Resilience Demo](ai-inference-demo.md) simulates a regional failure by scaling the primary inference deployment to zero replicas. This page shows why that is a faithful simulation: k8gb reacts the same way to a region scaled to zero by an operator, scaled to zero by KEDA, or failing its readiness probe.

It also shows what changes when inference capacity is autoscaled with KEDA. Model servers often take minutes to load weights, so scaling a primary inference region to zero means a long window in which all traffic goes to the secondary region after demand returns. For inference endpoints behind k8gb, keep at least one warm replica in every region that must answer the global hostname.
