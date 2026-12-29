# K8GB

A Global Server Load Balancing solution with a focus on having cloud native qualities and work natively in a Kubernetes context. The term GSLB, as used in this context, obeys the same principles as defined in the following sources:

* [What Is GSLB? Load Balancing Explained - Cloudflare](https://www.cloudflare.com/learning/cdn/glossary/global-server-load-balancing-gslb/)
* [Global Server Load Balancing Definition - AVI Networks](https://www.vmware.com/topics/global-server-load-balancing)
* [What is Global Server Load Balancing (GSLB)? - A10 Networks](https://www.a10networks.com/glossary/what-is-global-server-load-balancing/)
* [Global Load Balancing, Caching and TTLs - NS1 - Important points on DNS Caching and how it affects GSLB](https://ns1.com/blog/global-load-balancing-caching-and-ttls)

In short, the ability to direct HTTP requests to a local load balancer (Kubernetes Ingress controller instances) based on the health of services (Pods) in multiple, potentially geographically dispersed, Kubernetes clusters whether on premises or in cloud. With additional options around what criteria to use (round robin, weighting, active/passive, etc.) when determining the best local load balancer/ingress instance to resolve.

## Motivation

The ability to load balance HTTP requests across multiple Kubernetes clusters, running in multiple data centers/clouds is a key requirement for a resilient system. At the time of writing there does not seem to be an existing OSS GSLB (Global Server Load Balancer) solution that will support this requirement in a cloud native, Kubernetes friendly way.

### Service health

One important aspect of this solution is that the GSLB load balancing should be based on the availability of Kubernetes Pods that a GSLB enabled host represents. I.e. Pod health, as determined by the configured [liveness probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) and [readiness probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/#define-readiness-probes) of a Pod should determine which resulting IP of the downstream Ingress will be resolved.

This is in contrast to most existing OSS GSLB solutions which focus on traditional ICMP, TCP and HTTP health checks.

For canonical `k8gb.io/v1beta1` resources, when a host is backed by multiple Kubernetes Services, `spec.serviceHealthPolicy` controls how those Services are evaluated. `Any` is the default and marks the host healthy when at least one referenced Service exists and has ready endpoints. `All` requires every referenced Service to exist and have ready endpoints, which is useful for applications that expose multiple required Services through one Ingress.

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: How serviceHealthPolicy decides whether a host is healthy
    accDescr: For a host backed by several Services, Any marks the host healthy when at least one Service exists and has ready endpoints, and All only when every Service does. A healthy host publishes this cluster's Ingress IPs. Otherwise they are left out of the answers.
    classDef focal fill:#DC00321A,stroke:#DC0032
    host["host backed by<br/>several Services"] --> policy("serviceHealthPolicy")
    policy -->|"Any (default)"| any("at least one Service<br/>has ready endpoints?")
    policy -->|All| all("every Service has<br/>ready endpoints?")
    any -->|no| out1["Unhealthy or<br/>NotFound:<br/>IPs left out"]
    any -->|yes| healthy["Healthy: this cluster's<br/>Ingress IPs published"]
    all -->|yes| healthy
    all -->|no| out2["Unhealthy or<br/>NotFound:<br/>IPs left out"]
    class healthy focal
```

Upgrade note: omitted `spec.serviceHealthPolicy` values are treated as `Any`. For existing multi-Service hosts, this can change mixed-health behavior from the historical order-dependent status calculation, where the last processed Service could make the host unhealthy. Hosts that should publish local targets only when all backing Services are ready should set `spec.serviceHealthPolicy: All`. Legacy `k8gb.absa.oss/v1beta1` objects do not expose this field and use the default `Any` behavior in runtime; migrate those objects to canonical `k8gb.io/v1beta1` before setting `All`.

## Goals

The goal of this project is to provide an implementation of a cloud native GSLB that meets the following requirements:

* Is lightweight in terms of resource requirements and runtime complexity
* Runs well in a Kubernetes cluster
* To achieve high availability/redundancy we should be able to run multiple instances (potentially across multiple data centers or clouds), each aware of the healthy endpoints in the others
* Use other proven, supported ([CNCF](https://www.cncf.io/projects/) projects as an example) and popular open source projects where applicable. Don't reinvent the wheel where not necessary
* Allow end users to define their GSLB configuration via Kubernetes native means (resource annotations, CRD's etc.)
* Provide observability into the operational health of the solution

## Use cases

The following outlines some common use cases and what this solution should solve for.

### 1. Basic Single cluster

At it's simplest, an HTTP request should be handled by a healthy service. This service might reside in multiple Kubernetes clusters, all of which might be in geographically disparate locations, including a/any cloud provider/s.

![Cluster X has a Gslb for app.cloud.example.com and cluster Y does not. The client's resolver follows the edge DNS referral to the CoreDNS in cluster X, k8gb answers with cluster X's Ingress addresses, and the client connects over HTTPS straight to cluster X's Ingress. Cluster Y is never in the answer.](images/intro-single-cluster.svg#gh-light-mode-only)
![Cluster X has a Gslb for app.cloud.example.com and cluster Y does not. The client's resolver follows the edge DNS referral to the CoreDNS in cluster X, k8gb answers with cluster X's Ingress addresses, and the client connects over HTTPS straight to cluster X's Ingress. Cluster Y is never in the answer.](images/intro-single-cluster-dark.svg#gh-dark-mode-only)

#### 1.1 Application team

In the use case above, the following resources are configured by the _application_ team:

**A.** The Kubernetes `Gslb` CRD (Custom Resource Definition) is created which indicates to an k8gb controller that it should create the necessary GSLB configuration for the cluster.

A potential example of what this `Gslb` resource would look like:

```yaml
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: app
spec:
  serviceHealthPolicy: Any
  resourceRef:
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    matchLabels:
      app: app
  strategy: roundRobin # Use a round robin load balancing strategy, when deciding which downstream clusters to route clients too
```

Legacy `k8gb.absa.oss/v1beta1` resources are still accepted. Migration to `k8gb.io/v1beta1` is initiated by setting `k8gb.io/migration-requested=true` on the legacy object. Migrated legacy objects are labeled `k8gb.io/migrated-to-k8gb-io=true`, and warning events indicate that users should edit the canonical `k8gb.io` object going forward.

On creating this `Gslb` resource, the k8gb controller watching the cluster where this resource is created, will:

1. Lookup an `Ingress` resource that allow requests with the GSLB host (`app.cloud.example.com`). The ingress is handled by the cluster's Ingress controller
2. Find the Services that the Ingress routes to, and the `app` Pods those Services select
3. Based on the health (see [Service health](#service-health)) of those Pods, if at least one of the Pods is healthy, add DNS records with the external addresses of the cluster's nodes running the Ingress controllers

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: What k8gb does when a Gslb is created in one cluster
    accDescr: The k8gb controller follows the Gslb's resourceRef to the Ingress for app.cloud.example.com and checks whether the Services behind it have ready endpoints. Only then does it publish the cluster's Ingress IPs, which CoreDNS serves.
    classDef focal fill:#DC00321A,stroke:#DC0032
    gslb["Gslb app<br/>strategy: roundRobin"] -->|resourceRef| ing["Ingress<br/>host app.cloud.example.com"]
    ing -->|backends| svc["Service app<br/>and its Pods"]
    svc --> ready("ready endpoints?<br/>(serviceHealthPolicy)")
    ready -->|yes| pub["DNSEndpoint with this<br/>cluster's Ingress IPs"]
    ready -->|no| none["this cluster's IPs<br/>are left out"]
    pub --> dns["CoreDNS serves them for<br/>app.cloud.example.com"]
    class pub focal
```

#### 1.2 Client

In the use case above, the following would describe a client request:

1. Client makes a request to <https://app.cloud.example.com>
2. In resolving the IP for `app.cloud.example.com`, the Recursive Resolver follows the edge DNS delegation to the k8gb CoreDNS in the cluster
3. The cluster's Ingress IPs are returned to the client, e.g. `10.0.100.20` and `10.0.100.21`
4. The client, using the first resolved IP, `10.0.100.20`, now makes a connection and proceeds with the request. The request will be handled by one of the cluster's Ingress controllers and, through the `app` Ingress, the request is proxied through to one of the available Pods as per the usual Kubernetes Ingress mechanics

#### 1.3 Outcome

In this use case, only _Kubernetes cluster X_ would be eligible to handle ingress traffic for `https://app.cloud.example.com` as there was no `Gslb` resource created in _Kubernetes cluster Y_.

If cluster **Y** is also delegated the zone (it has a `ZoneDelegation` for `cloud.example.com`), a query that reaches cluster **Y** gets NXDOMAIN or an empty answer. See [Partial deployment](partial-deployment.md).

### 2. Basic Multi cluster

In this use case, we create a second `Gslb` resource in _Kubernetes cluster Y_ making both cluster **X** and **Y** eligible to handle ingress traffic. However, this use case should apply to any amount of clusters as well.

![Two clusters, X and Y, each running k8gb with CoreDNS. The client's resolver follows the edge DNS referral to the CoreDNS in either cluster, k8gb answers with the Ingress addresses of healthy clusters, and the client connects over HTTPS straight to that cluster's Ingress.](images/intro-multi-cluster.svg#gh-light-mode-only)
![Two clusters, X and Y, each running k8gb with CoreDNS. The client's resolver follows the edge DNS referral to the CoreDNS in either cluster, k8gb answers with the Ingress addresses of healthy clusters, and the client connects over HTTPS straight to that cluster's Ingress.](images/intro-multi-cluster-dark.svg#gh-dark-mode-only)

#### 2.1 Application team

In this use case the same steps for [Application team](#11-application-team) are executed but on _Kubernetes cluster Y_. This means that the k8gb instance for cluster **Y** (assuming healthy Pods) will have added the Ingress node's external IP addresses.

This means that from an overall k8gb perspective, there are now external IPs for *both* clusters, **X** and **Y**. Each k8gb instance asks the other clusters for their `localtargets.<host>` records over DNS (see [split-brain](splitbrain.md)), so every instance knows the eligible Ingress IPs across *all* clusters. This enables any instance of k8gb to handle resolution for `Gslb` resource `hosts`'s.

#### 2.2 Client

Once again, the client request is handled much the same as the first use case, except for the fact that the cluster ingress IP resolved will use a round robin strategy (the default strategy) between clusters **X** and **Y**.

1. Same as basic use case
2. Same as basic use case
3. The Ingress IPs of both clusters are returned to the client, e.g. `10.0.100.20`, `10.0.100.21` and `10.0.200.40`. Their order is shuffled in each answer
4. The client, using the first resolved IP, `10.0.100.20`, now makes a connection and proceeds with the request
5. A later answer can list an Ingress IP from cluster **Y** first, e.g. `10.0.200.40`
6. The client, using the resolved IP of `10.0.200.40` now makes a connection and proceeds with the request

#### 2.3 Outcome

This use case demonstrates that clusters with healthy Pods should have their Ingress IPs eligible for resolution, across *all* clusters configured with a `Gslb` resource for the same host.

> The load balancing strategy should be configurable, see [Load balancing strategies](#load-balancing-strategies)

### 3. Unhealthy service - Multi cluster

This use case demonstrates what should happen if the Pods in a cluster (in this use case, cluster **Y**) are not available or unhealthy.

![Same two clusters as use case 2, but cluster Y has no ready Pods. The CoreDNS in either cluster answers with cluster X's Ingress addresses only, and the client connects over HTTPS to cluster X.](images/intro-unhealthy-cluster.svg#gh-light-mode-only)
![Same two clusters as use case 2, but cluster Y has no ready Pods. The CoreDNS in either cluster answers with cluster X's Ingress addresses only, and the client connects over HTTPS to cluster X.](images/intro-unhealthy-cluster-dark.svg#gh-dark-mode-only)

Cluster **Y** stops publishing its own Ingress IP while its Pods are not ready. When they are ready again, cluster **Y**'s IP comes back in the answers on the next reconcile (every 30 seconds by default).

#### 3.1 Application team

Same as the [multi cluster use case](#2-basic-multi-cluster).

#### 3.2 Client

1. Same as basic use case
2. Same as basic use case
3. The Ingress IPs of cluster **X** are returned (`10.0.100.20` and `10.0.100.21`), given that there are no healthy Pods in cluster **Y** and therefore the Ingress IPs for cluster **Y** have been **removed**
4. The client, using the resolved IP of `10.0.100.20` now makes a connection and proceeds with the request
5. A later answer can list the other Ingress IP from cluster **X** first, e.g. `10.0.100.21`
6. The client, using the resolved IP of `10.0.100.21` now makes a connection and proceeds with the request

#### 3.3 Outcome

This use case demonstrates that clusters with no healthy Pods should *not* have their Ingress IPs eligible for resolution. Meaning that no ingress traffic should ever be sent to clusters where the application is not in a state to accept requests.

If the Pods in cluster **Y** were to once again become healthy (liveness and readiness probes start passing) then the Ingress IPs for cluster **Y** would once again be added to the eligible pool of Ingress IPs.

## Load balancing strategies

The following load balancing strategies, as it relates to resolving Ingress IPs, should be provided as part of the initial implementation:
* **roundRobin**
* **weightRoundRobin**
* **failover**
* **geoip**

see [strategies](strategy.md) for details.

The above strategies are specified as part of the `Gslb` resource(s) `spec`.

## Configuration

`Gslb` resources should contain all configuration options for the GSLB hosts they represent.
However, any other global k8gb specific configuration should be specified as arguments to the binary or by reading a specified YAML configuration file.

## Runtime environments

k8gb instances are deployed to Kubernetes target clusters, next to GSLB-enabled workloads. Zero control clusters required.

## Existing GSLB projects

The following projects represent examples of other GSLB implementations that could be leveraged or used as reference. However, it is important that the implementation of this project adhere to the [goals](#goals) outlined and which may not align with the implementation of these projects.

### Open source

* Polaris - <https://github.com/polaris-gslb/polaris-gslb>
* PowerGSLB - <https://github.com/AlekseyChudov/powergslb>
* <https://github.com/datianshi/opensource-gslb>

### Commercial

* AVI Networks - <https://www.vmware.com/topics/global-server-load-balancing>
* F5 Networks - <https://www.f5.com/solutions/use-cases/global-server-load-balancing-gslb>
  * See <https://www.redhat.com/en/blog/deploying-openshift-applications-multiple-datacenters> (Networking section)
* Infoblox DTC - <https://www.infoblox.com/products/nios/>
