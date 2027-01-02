# Partial Deployment Troubleshooting

## What happens when a Gslb resource is missing from a cluster

When `ZoneDelegation` is present in cluster **Y** but a `Gslb` resource for `app.cloud.example.com` is absent:

1. Cluster **Y** remains authoritative for the configured load-balanced zone because `ZoneDelegation` continues to publish its NS and glue records.
2. Cluster **Y** does not publish application or `localtargets.<host>` records for `app.cloud.example.com`.
3. The edge DNS continues to delegate queries for the load-balanced zone to cluster **Y** because the NS and glue records published by `ZoneDelegation` are unaffected. Queries for `app.cloud.example.com` that reach cluster **Y**'s CoreDNS receive NXDOMAIN or an empty answer because no records for that hostname were ever published.
4. Cluster **X** cannot discover healthy application targets from cluster **Y**, so those targets are not included in responses produced by cluster **X**.

![Cluster X has a Gslb for app.cloud.example.com and cluster Y does not. The client's resolver follows the edge DNS referral to cluster X, which answers with cluster X's Ingress addresses. A query that reaches cluster Y gets no answer.](images/intro-single-cluster.svg#gh-light-mode-only)
![Cluster X has a Gslb for app.cloud.example.com and cluster Y does not. The client's resolver follows the edge DNS referral to cluster X, which answers with cluster X's Ingress addresses. A query that reaches cluster Y gets no answer.](images/intro-single-cluster-dark.svg#gh-dark-mode-only)

Clients can therefore receive inconsistent DNS responses depending on which authoritative cluster answers the query. A partial `Gslb` deployment should not be treated as a safe way to exclude a cluster.

Application participation is configured per hostname through `Gslb`, while DNS delegation is configured separately per load-balanced zone through `ZoneDelegation`. Operators should deploy the `Gslb` resource consistently across every delegated cluster expected to serve the hostname.

## Common Causes

| Cause | Description |
|-------|-------------|
| **Incomplete rollout** | `Gslb` resources were deployed to some clusters but not all. |
| **Wrong Kubernetes context** | The `Gslb` manifest was applied to a different cluster than intended. |
| **Hostname drift** | `Gslb` deployments use different application hostnames across clusters, for example because of a typo in one cluster's manifest. |

## How to Detect

- Verify that the expected `ZoneDelegation` exists in every cluster intended to be authoritative for the load-balanced zone.
- Run `kubectl get gslb -A -o wide` in each delegated cluster and confirm that the application hostname appears in the `HOSTS` column.
- Query the edge DNS for the configured load-balanced zone, for example: `dig NS cloud.example.com @<edge-dns>`.
- Query both application records directly against every authoritative cluster DNS server returned by the NS lookup:

  ```sh
  dig A app.cloud.example.com @<authoritative-server>
  dig A localtargets.app.cloud.example.com @<authoritative-server>
  ```

  The `localtargets.<host>` answers normally contain different IP addresses in each cluster because they represent that cluster's local healthy targets. Do not compare these answers for equality. Instead, use the resource check above to confirm that the `Gslb` exists, then investigate an absent application record or an unexpectedly empty `localtargets.<host>` answer. An empty `localtargets.<host>` answer can also mean that the local workload is unhealthy.
