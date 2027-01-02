# AWS based deployment with Route53 integration

Here we provide an example of k8gb deployment in AWS context with Route53 as edgeDNS provider.

## Reference Setup

Two EKS clusters in `eu-west-1` and `us-east-1`.

Terraform code for cluster reference setup can be found [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/route53)

Feel free to reuse this code fully or partially and adapt for your existing scenario custom configuration like

* Existing VPC names
* Existing Public/private subnets tags
* EKS custom tags
* IRSA(IAM Roles for Service Accounts) role reference

## Ingress controller used by this walkthrough

This walkthrough uses ingress-nginx. The application manifests below create an Ingress with
`ingressClassName: nginx` and a Gslb referencing that Ingress. A Gateway API deployment requires
corresponding Gateway, HTTPRoute, and Gslb manifests.

For **new** deployments, prefer a maintained [Gateway API](https://gateway-api.sigs.k8s.io/) implementation.
k8gb supports HTTPRoute and other route resources through `spec.resourceRef` — see
[Resource References](resource_ref.md). Local playground examples are available under
`deploy/gslb/*gatewayapi*`.

Kubernetes Ingress remains supported with maintained Ingress controllers. The retirement below
applies specifically to ingress-nginx.

> **ingress-nginx status:** the Kubernetes ingress-nginx project was
> [retired in March 2026](https://www.kubernetes.dev/blog/2025/11/12/ingress-nginx-retirement/)
> ([Steering/SRC statement](https://www.kubernetes.io/blog/2026/01/29/ingress-nginx-statement/)).
> Do not start new production installs on it. Existing tutorials that still show
> `ingressClassName: nginx` are legacy examples only.

The following pinned manifest is retained as a legacy ingress-nginx installation reference:

```sh
# Legacy path only — prefer Gateway API for new installs
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.15.1/deploy/static/provider/aws/deploy.yaml
```

## Deploy k8gb

Example helm configuration files can be found [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/route53/k8gb)

Modify the example files to set `k8gb.dnsZones` (`loadBalancedZone` / `parentZone`), `k8gb.edgeDNSServers` (an array), `extdns.domainFilters` (the parent zones), and the IRSA role ARN in `extdns.serviceAccount.annotations["eks.amazonaws.com/role-arn"]`. To restrict ExternalDNS to a particular hosted zone ID, set `extdns.extraArgs.zone-id-filter`.

> **Migration note:** the current chart requires `k8gb.dnsZones`; the legacy `k8gb.dnsZone` / `k8gb.edgeDNSZone` keys are no longer supported. See [Multizone Support](multizone.md).

Clone k8gb repository and use `helm` with custom values

```sh
git clone https://github.com/k8gb-io/k8gb.git
cd k8gb

helm repo add k8gb https://www.k8gb.io
helm repo update


#switch kubectl context to eu-west-1
helm -n k8gb upgrade -i k8gb k8gb/k8gb --create-namespace -f ./docs/examples/route53/k8gb/k8gb-cluster-eu-west-1.yaml

#switch kubectl context to us-east-1
helm -n k8gb upgrade -i k8gb k8gb/k8gb --create-namespace -f ./docs/examples/route53/k8gb/k8gb-cluster-us-east-1.yaml
```

## Test

*Note*: here and for all occurrences below whenever we speak about application to *each*
cluster, we assume that you switch kubectl context and apply the same command to all clusters.

* Deploy test application to *each* cluster.

```sh
make deploy-test-apps
```

* If needed, change the desired FQDN in the sample Ingress manifest (`.spec.rules[0].host`); the sample [Gslb CR](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/route53/k8gb/gslb-failover.yaml) references that Ingress via `resourceRef` and does not need to be modified

* Apply Gslb CR to *each* cluster

```sh
kubectl apply -f ./docs/examples/route53/k8gb/gslb-failover.yaml
```

* Check Gslb status.

```sh
kubectl -n test-gslb get gslb test-gslb-failover -o yaml
```

* Check route53 entries.

```sh
aws route53 list-resource-record-sets --hosted-zone-id $YOUR_HOSTED_ZONE_ID
```

You should see that NS and glue A records for `gslb-ns-<geotag>-<loadBalancedZone label>` (for example
`gslb-ns-eu-west-1-test.k8gb.io`) were created to automatically configure DNS zone delegation:

![Zone delegation from AWS Route 53 to k8gb. ExternalDNS in clusters eu-west-1 and us-east-1 writes two NS records for test.k8gb.io, glue A records for gslb-ns-eu-west-1-test.k8gb.io and gslb-ns-us-east-1-test.k8gb.io, and TXT ownership records into the AWS Route 53 zone k8gb.io. AWS Route 53 delegates test.k8gb.io to the CoreDNS in both clusters. CoreDNS serves the zone, which is not in AWS Route 53: failover.test.k8gb.io answers with the IPs of the active cluster, roundrobin.test.k8gb.io with the IPs of every healthy cluster. The k8gb controller in each cluster writes the DNSEndpoints that ExternalDNS and CoreDNS read.](images/zone-delegation-route53.svg#gh-light-mode-only)
![Zone delegation from AWS Route 53 to k8gb. ExternalDNS in clusters eu-west-1 and us-east-1 writes two NS records for test.k8gb.io, glue A records for gslb-ns-eu-west-1-test.k8gb.io and gslb-ns-us-east-1-test.k8gb.io, and TXT ownership records into the AWS Route 53 zone k8gb.io. AWS Route 53 delegates test.k8gb.io to the CoreDNS in both clusters. CoreDNS serves the zone, which is not in AWS Route 53: failover.test.k8gb.io answers with the IPs of the active cluster, roundrobin.test.k8gb.io with the IPs of every healthy cluster. The k8gb controller in each cluster writes the DNSEndpoints that ExternalDNS and CoreDNS read.](images/zone-delegation-route53-dark.svg#gh-dark-mode-only)

The rest of this test fails `failover.test.k8gb.io` over from `eu-west-1` to `us-east-1` and back:

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: The failover test on Route 53
    accDescr: With primaryGeoTag eu-west-1, curl failover.test.k8gb.io returns the eu-west-1 message. After frontend-podinfo is scaled to 0 in eu-west-1, the next reconcile, every 30 seconds, sets the Gslb healthyRecords to 35.168.91.100, the us-east-1 NLB. Once the 30 second DNS TTL expires, curl returns the us-east-1 message. Scaling eu-west-1 back up returns traffic to eu-west-1 the same way.
    classDef focal fill:#DC00321A,stroke:#DC0032
    eu["curl failover.test.k8gb.io<br/>message: eu-west-1 (the primaryGeoTag)"] -->|"scale frontend-podinfo<br/>to 0 in eu-west-1"| rec["next reconcile (every 30s):<br/>healthyRecords = 35.168.91.100, the us-east-1 NLB"]
    rec -->|"after the 30s DNS TTL"| us["curl failover.test.k8gb.io<br/>message: us-east-1"]
    us -->|"scale eu-west-1 back up:<br/>same reconcile and TTL"| eu
    class rec focal
```

* Check test application availability.

```sh
curl -s failover.test.k8gb.io| grep message
  "message": "eu-west-1",
```

 Replace `failover.test.k8gb.io` with the domain you specified in the Ingress spec.

Notice that traffic was routed to `eu-west-1`.

* Emulate the failure in `eu-west-1`

```sh
kubectl -n test-gslb scale deploy frontend-podinfo --replicas=0
```

* Observe Gslb status change.

```sh
kubectl -n test-gslb get gslb test-gslb-failover -o yaml | grep status -A6
status:
  geoTag: us-east-1
  healthyRecords:
    failover.test.k8gb.io:
    - 35.168.91.100
  serviceHealth:
    failover.test.k8gb.io: Healthy
```

IP in healthyRecords should change to the IP address of NLB in `us-east-1`

* Check failover to `us-east-1`

```sh
curl -s failover.test.k8gb.io| grep message
  "message": "us-east-1",
```

Notice that traffic is properly failed over to `us-east-1`

* Experiment

Now you can scale `eu-west-1` back and observe that traffic is routed back to the primary cluster.

In addition, you can test `roundRobin` load balancing strategy, which is spreading the traffic
over the clusters in active-active mode.
