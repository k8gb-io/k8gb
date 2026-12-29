# k8gb strategy options
## RoundRobin
Returns both cluster endpoints in round-robin manner.

## Weight RoundRobin
While roundRobin is fair for all regions, with WeightRoundRobin we can set explicitly how the regions should be loaded with traffic. For example, we can set one region to handle 80% of the traffic, another 20% and a third 0%, so that the last region is practically disabled.

Note:
Please read the [WRR caveats](wrr_caveats.md) for important limitations and recommendations.

## Failover
Pinned to a specified primary cluster until workload on that cluster has no available Pods, upon which the Ingress IPs of all other healthy clusters will be resolved. When Pods are again available on the primary cluster, the primary cluster will once again be the only eligible cluster whose Ingress IPs will be resolved

```mermaid
stateDiagram-v2
    accTitle: Failover strategy
    accDescr: While the primary cluster has ready Pods, every k8gb answers with the primary's Ingress IPs only. When the primary has none, answers list every other healthy cluster. If no cluster is healthy the answer is empty. Answers return to the primary as soon as its Pods are ready again.
    direction TB
    classDef focal fill:#DC00321A,stroke:#DC0032
    state "Primary only" as primary
    state "All other healthy clusters" as others
    state "Empty answer" as empty
    primary : answers list the primary's Ingress IPs
    others : answers list every healthy secondary
    empty : no cluster has ready Pods
    [*] --> primary
    primary --> others : primary has no ready Pods
    others --> primary : primary Pods ready again
    others --> empty : secondaries unhealthy too
    empty --> primary : primary Pods ready again
    empty --> others : a secondary is ready again
    class others focal
```

## GeoIP
Like `roundRobin`, k8gb publishes the Ingress IPs of every healthy cluster, and CoreDNS answers each query with the "closest" cluster to the client initiating the request. This requires a specially crafted GeoIP database, set per zone with `geoDataFilePath` and `geoDataField` in `k8gb.dnsZones` (see [this](https://github.com/k8gb-io/coredns-crd-plugin/tree/main/terratest/geogen) for example) and DNS resolver to support EDNS0 extension (CLIENT-SUBNET in particular). If the client subnet is not in GeoIP Database, all available endpoints are returned

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: How CoreDNS answers a GeoIP query
    accDescr: k8gb publishes the Ingress IPs of every healthy cluster. For each query, CoreDNS takes the client's address from the EDNS client subnet, or uses the resolver's own address, and looks it up in the GeoIP database. If some of the healthy IPs have the same geo field value, only those are returned. Otherwise every healthy cluster's IPs are returned.
    classDef focal fill:#DC00321A,stroke:#DC0032
    q["A? app.cloud.example.com"] --> addr["client address: EDNS client subnet,<br/>or the resolver's own IP"]
    addr --> db("client in the<br/>GeoIP database?")
    db -->|yes| match("healthy IPs with the<br/>same geoDataField value?")
    db -->|no| all["every healthy<br/>cluster's IPs"]
    match -->|yes| near["only those IPs"]
    match -->|no| all
    class near focal
```
