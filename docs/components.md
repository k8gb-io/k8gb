# K8GB Internal Components

k8gb is a Kubernetes operator that reconciles `Gslb` (and related) resources, updates DNS via ExternalDNS / provider integrations, and serves authoritative answers through an embedded CoreDNS instance. The diagrams below show the main control-plane and multi-cluster data flows.

![k8gb components in one cluster. In the application namespace, a Gslb points at an Ingress, whose Service leads to four application Pods. In the k8gb namespace, the k8gb controller watches the Gslb, reads readiness from the Ingress and writes two DNSEndpoints: a local one for app.cloud.example.com that CoreDNS serves, and a zone delegation one with NS and glue A records that ExternalDNS publishes through the Route 53 API. Route 53 delegates the zone to CoreDNS. Badges 1 to 8 match the steps below.](images/k8gb-components.svg#gh-light-mode-only)
![k8gb components in one cluster. In the application namespace, a Gslb points at an Ingress, whose Service leads to four application Pods. In the k8gb namespace, the k8gb controller watches the Gslb, reads readiness from the Ingress and writes two DNSEndpoints: a local one for app.cloud.example.com that CoreDNS serves, and a zone delegation one with NS and glue A records that ExternalDNS publishes through the Route 53 API. Route 53 delegates the zone to CoreDNS. Badges 1 to 8 match the steps below.](images/k8gb-components-dark.svg#gh-dark-mode-only)

1. The k8gb controller watches `Gslb` resources in all namespaces, and reconciles each one every 30 seconds by default (`reconcileRequeueSeconds`).
2. The `Gslb` points at the application's Ingress. k8gb creates that Ingress from the Gslb's `spec.ingress`, or you reference an existing Ingress, Gateway API route, Istio VirtualService or LoadBalancer Service with `spec.resourceRef`. Through the Ingress and its Service, k8gb knows which application Pods are ready.
3. The controller writes a `DNSEndpoint` labelled `k8gb.io/dnstype=local` with the application's host name and the IP addresses of its healthy targets.
4. CoreDNS, with the `k8s_crd` plugin, reads that `DNSEndpoint` and answers DNS queries for the host.
5. For each delegated zone (from the Helm `dnsZones` value or a `ZoneDelegation` resource), the controller also writes a `DNSEndpoint` labelled `k8gb.io/dnstype=extdns` with the zone's NS record and this cluster's glue A record, and adds the zone to the CoreDNS configuration.
6. A dedicated ExternalDNS, configured for Route 53, reads that `DNSEndpoint`.
7. ExternalDNS calls the Route 53 API to create the NS and glue A records. With the in-tree Infoblox provider, k8gb calls the Infoblox API itself instead.
8. Route 53 now delegates the zone to k8gb, so CoreDNS is authoritative for it and answers queries with records built from the `DNSEndpoint` resources.

## Multi-cluster interoperability

When k8gb runs in more than one cluster, the clusters share their state over DNS. Neither calls the other's Kubernetes API. The two stages below show how they work together, not an exact order: every cluster runs its own reconcile loop on its own timer.

**Stage 1: each cluster on its own**

![Stage 1 of k8gb multi-cluster interoperability. Clusters US and EU each have a k8gb controller, CoreDNS and two DNSEndpoints. Route 53 delegates cloud.example.com to both clusters' CoreDNS. Each controller publishes its name server record, gslb-ns-us-cloud.example.com with 172.18.0.8 and 172.18.0.9, or gslb-ns-eu-cloud.example.com with 172.20.0.1 and 172.20.0.2, to Route 53 through ExternalDNS. Each local DNSEndpoint for app.cloud.example.com holds only its own cluster's addresses. Badges 1 to 3 match the steps below.](images/k8gb-multi-cluster-interoperability-1.svg#gh-light-mode-only)
![Stage 1 of k8gb multi-cluster interoperability. Clusters US and EU each have a k8gb controller, CoreDNS and two DNSEndpoints. Route 53 delegates cloud.example.com to both clusters' CoreDNS. Each controller publishes its name server record, gslb-ns-us-cloud.example.com with 172.18.0.8 and 172.18.0.9, or gslb-ns-eu-cloud.example.com with 172.20.0.1 and 172.20.0.2, to Route 53 through ExternalDNS. Each local DNSEndpoint for app.cloud.example.com holds only its own cluster's addresses. Badges 1 to 3 match the steps below.](images/k8gb-multi-cluster-interoperability-1-dark.svg#gh-dark-mode-only)

1. Route 53 delegates the zone `cloud.example.com` to both clusters, and each cluster's CoreDNS serves it.
2. Each k8gb controller publishes its name server to Route 53 through ExternalDNS: an NS record for `cloud.example.com` that lists the name servers of all clusters, and a glue A record for its own name server, `gslb-ns-<geotag>-cloud.example.com`, with the addresses where its CoreDNS is exposed.
3. Neither k8gb knows about the other yet. A query for `app.cloud.example.com` gets only the addresses of the cluster whose CoreDNS answers it.

**Stage 2: the clusters read each other**

![Stage 2 of k8gb multi-cluster interoperability. Each k8gb controller looks up the other cluster's glue A record in Route 53, then queries the other cluster's CoreDNS: US runs dig @gslb-ns-eu-cloud.example.com localtargets.app.cloud.example.com, and EU runs the same against gslb-ns-us-cloud.example.com. Both local DNSEndpoints now hold the addresses of both clusters, 172.18.0.8, 172.18.0.9, 172.20.0.1 and 172.20.0.2. The extdns DNSEndpoints and the zone delegation are unchanged. Badges 4 to 6 match the steps below.](images/k8gb-multi-cluster-interoperability-2.svg#gh-light-mode-only)
![Stage 2 of k8gb multi-cluster interoperability. Each k8gb controller looks up the other cluster's glue A record in Route 53, then queries the other cluster's CoreDNS: US runs dig @gslb-ns-eu-cloud.example.com localtargets.app.cloud.example.com, and EU runs the same against gslb-ns-us-cloud.example.com. Both local DNSEndpoints now hold the addresses of both clusters, 172.18.0.8, 172.18.0.9, 172.20.0.1 and 172.20.0.2. The extdns DNSEndpoints and the zone delegation are unchanged. Badges 4 to 6 match the steps below.](images/k8gb-multi-cluster-interoperability-2-dark.svg#gh-dark-mode-only)

<ol start="4">
  <li>Each controller looks up the other cluster's name server address (its glue A record) in Route 53, then asks that cluster's CoreDNS for <code>localtargets.app.cloud.example.com</code>, which returns the other cluster's healthy targets.</li>
  <li>The controller merges those targets into its local <code>DNSEndpoint</code>, so CoreDNS in both clusters answers <code>app.cloud.example.com</code> with the addresses of both clusters.</li>
  <li>The lookups keep repeating: the targets on every reconcile (30 seconds by default) and the name server address every 300 seconds, so each change reaches every cluster. The answer follows the Gslb's load balancing strategy. With roundRobin, shown here, it holds every healthy address in shuffled order.</li>
</ol>

For what happens when one of these lookups fails, see [How clusters discover each other](splitbrain.md#how-clusters-discover-each-other).
