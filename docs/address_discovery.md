# Automatic CoreDNS exposed IP discovery
k8gb automatically discovers the correct IP addresses for DNS delegation during bootstrap.

## How Address Discovery Works
When k8gb creates DNS delegation records (delegated `DNSEndpoint`s in the `k8gb` namespace), it selects the CoreDNS address source using this precedence order:

1. **Cluster-level override** (`.Values.k8gb.clusterExposedIPs` / `CLUSTER_EXPOSED_IPS`): uses the configured IPv4 addresses directly. See [Bare-metal clusters behind static NAT](./exposing_dns.md#bare-metal-clusters-behind-static-nat).
2. **Gateway API `Gateway`** (`.Values.k8gb.coreDNSGateway.gatewayClassName` / `COREDNS_GATEWAY`): reads addresses from the Gateway's `status.addresses`. See [Gateway API](./exposing_dns.md#gateway-api).
3. **`LoadBalancer` CoreDNS service** (`.Values.coredns.serviceType`: `LoadBalancer`): reads external addresses from the CoreDNS `Service` status.
4. **Labeled Ingress** (default when `coredns.serviceType` is `ClusterIP`): reads addresses from the first `Ingress` labeled `k8gb.io/ip-source="true"`.

k8gb uses only the selected source and never falls back to a lower-priority source. Until the selected source provides at least one usable IPv4 address (required for NS glue `A` records), k8gb waits and retries without publishing delegation records or updating `Gslb` application records. With a Gateway selected (and no `clusterExposedIPs` override), k8gb exits at startup if the cluster does not serve the Gateway API `Gateway` CRD.

### Gateway Address Resolution and Refresh

When reading a CoreDNS `Gateway`'s `status.addresses`:

- `IPAddress` (or untyped) entries are validated as IPv4 addresses; IPv6 and malformed entries are ignored for NS glue records.
- `Hostname` entries are resolved to IPv4 `A` records via the configured edge DNS servers.
- Implementation-specific address types (for example, `example.com/ServedHostname`) are ignored.
- All discovered IPv4 addresses are combined and deduplicated. If one `Hostname` lookup fails while another entry provides a usable IPv4 address, k8gb logs a warning and continues with the usable IPv4 addresses.

Gateway address updates use two refresh mechanisms:

- **`Gateway.status.addresses` changes**: k8gb watches the configured `Gateway` and reconciles `ZoneDelegation` resources immediately.
- **DNS-only hostname changes** (when `Gateway.status.addresses` keeps the same `Hostname`, but its `A` records change in DNS): refreshed on the periodic `ZoneDelegation` reconciliation interval (`k8gb.zoneDelegationReconcileRequeueSeconds`, default `300` seconds / 5 minutes). Setting this value to `0` disables periodic DNS-only refresh while keeping `Gateway` watch updates active.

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
