# Automatic CoreDNS exposed IP discovery
k8gb automatically discovers the correct IP addresses for DNS delegation during bootstrap.

## How Address Discovery Works
When k8gb needs to create DNS delegation records (delegated DNSEndpoints sitting in k8gb namespace), it needs to know CoreDNS IP addresses.

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: Where k8gb gets this cluster's CoreDNS IPs
    accDescr: k8gb needs this cluster's CoreDNS IPs for the NS glue A records. If k8gb.clusterExposedIPs is set, it uses those IPs as given. Otherwise coredns.serviceType decides. With LoadBalancer it reads the CoreDNS Service status, taking its IPs and resolving its hostnames. With any other type it reads the IPs in the status of the first Ingress labelled k8gb.io/ip-source=true. If it finds IPs, the glue A records use the IPv4 ones. If it finds none, there is no delegation yet: k8gb logs it and tries again when that Service or Ingress changes.
    classDef focal fill:#DC00321A,stroke:#DC0032
    need["k8gb needs this cluster's CoreDNS IPs<br/>for the NS glue A records"] --> o("k8gb.clusterExposedIPs<br/>set?")
    o -->|yes| ov["those IPs, as given"]
    o -->|no| t("coredns.serviceType")
    t -->|LoadBalancer| lb["CoreDNS Service status:<br/>IPs, hostnames resolved"]
    t -->|anything else| ing["first Ingress labelled<br/>k8gb.io/ip-source=true:<br/>the IPs in its status"]
    lb --> found("any IPs?")
    ing --> found
    found -->|yes| glue["glue A records use<br/>the IPv4 addresses"]
    ov --> glue
    found -->|no| wait["no delegation yet: k8gb logs it<br/>and tries again when that<br/>Service or Ingress changes"]
    class glue focal
```

**- If `k8gb.clusterExposedIPs` is set**: k8gb uses those IPs as they are and skips the discovery below. This is meant for clusters behind static NAT; see [Exposing DNS](exposing_dns.md#bare-metal-clusters-behind-static-nat).

**- If you are running CoreDNS service as a LoadBalancer service** (`.Values.coredns.serviceType`: `LoadBalancer`): k8gb automatically uses the external IP addresses of CoreDNS service type `LoadBalancer`.

**- If you are NOT running CoreDNS service as a LoadBalancer service** (common for local development and testing):
There are no external IP addresses. In this case, k8gb will use the address of the first Ingress labeled with `k8gb.io/ip-source="true"`.

This ensures that DNS records created by k8gb always point to the correct addresses, regardless of your environment or infrastructure setup.

> **Note:** if k8gb cannot discover the address of the CoreDNS service or the first Ingress with the `k8gb.io/ip-source="true"` label, it does not create the delegation records. It logs the problem and tries again when that Service or Ingress changes, so a missing address never ends up published in DNS.

## Example for Local Development
If CoreDNS is not exposed as a LoadBalancer, label your Ingress to let k8gb know where to find the correct IP:

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: k8gb-init-ingress
  namespace: k8gb
  labels:
    k8gb.io/ip-source: "true"
spec:
...
```
