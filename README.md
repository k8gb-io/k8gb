<p align="center" class="disable-logo">
<a href="#"><img src="https://raw.githubusercontent.com/cncf/artwork/master/projects/k8gb/icon/color/k8gb-icon-color.svg" width="200"/></a>
</p>
<h1 align="center" class="disable-logo" style="margin-top: 0;">K8GB - Kubernetes Global Balancer<a href="https://www.k8gb.io"></h1>


<p align="center">
  <a href="https://landscape.cncf.io/?item=orchestration-management--coordination-service-discovery--k8gb">CNCF Incubating Project</a> |
  <a href="https://github.com/orgs/k8gb-io/projects/2/views/2">Roadmap</a> | 
  <a href="https://cloud-native.slack.com/archives/C021P656HGB">Join #k8gb on CNCF Slack</a> |  
  <a href="#community-meetings">Join our Community Meetings</a> 
  <!-- Scarf pixel for aggregate usage metrics (CNCF-approved) -->
  <img referrerpolicy="no-referrer-when-downgrade"
       src="https://static.scarf.sh/a.png?x-pxid=f1358b06-c78b-4191-8a13-9160ca3a58dc"
       width="1" height="1" alt="" />
</p>

<div id="star-banner-placeholder"></div>

[![License: Apache_2](https://img.shields.io/badge/License-Apache_2.0-yellow.svg)](https://opensource.org/licenses/Apache-2.0)
[![Golang lint, golic and test](https://github.com/k8gb-io/k8gb/actions/workflows/build.yml/badge.svg?branch=master)](https://github.com/k8gb-io/k8gb/actions/workflows/build.yml)
[![Terratest](https://github.com/k8gb-io/k8gb/actions/workflows/terratest.yaml/badge.svg)](https://github.com/k8gb-io/k8gb/actions/workflows/terratest.yaml)
[![CodeQL](https://github.com/k8gb-io/k8gb/workflows/CodeQL/badge.svg)](https://github.com/k8gb-io/k8gb/actions?query=workflow%3ACodeQL+branch%3Amaster)
[![Go Report Card](https://goreportcard.com/badge/github.com/k8gb-io/k8gb)](https://goreportcard.com/report/github.com/k8gb-io/k8gb)
[![Helm Publish](https://github.com/k8gb-io/k8gb/actions/workflows/helm_publish.yaml/badge.svg)](https://github.com/k8gb-io/k8gb/actions/workflows/helm_publish.yaml)
[![Docker Pulls](https://img.shields.io/docker/pulls/absaoss/k8gb)](https://hub.docker.com/r/absaoss/k8gb)
[![Artifact HUB](https://img.shields.io/endpoint?url=https://artifacthub.io/badge/repository/k8gb)](https://artifacthub.io/packages/search?repo=k8gb)
[![doc.crds.dev](https://img.shields.io/badge/doc-crds-purple)](https://doc.crds.dev/github.com/k8gb-io/k8gb)
[![FOSSA Status](https://app.fossa.com/api/projects/custom%2B162%2Fgithub.com%2Fk8gb-io%2Fk8gb.svg?type=shield)](https://app.fossa.com/projects/custom%2B162%2Fgithub.com%2Fk8gb-io%2Fk8gb?ref=badge_shield)
[![CII Best Practices](https://bestpractices.coreinfrastructure.org/projects/4866/badge)](https://bestpractices.coreinfrastructure.org/projects/4866)
[![CLOMonitor](https://img.shields.io/endpoint?url=https://clomonitor.io/api/projects/cncf/k8gb/badge)](https://clomonitor.io/projects/cncf/k8gb)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/k8gb-io/k8gb/badge)](https://securityscorecards.dev/viewer/?uri=github.com/k8gb-io/k8gb)

> **Container images:** the Helm chart default is `registry.k8gb.io/k8gb-io/k8gb` (see `chart/k8gb/values.yaml`). Signed/OCI artifacts are also published to `ghcr.io/k8gb-io/*` (see [CONTRIBUTING.md](CONTRIBUTING.md)). The Docker Hub `absaoss/k8gb` badge above reflects historical pulls.

A Global Service Load Balancing solution with a focus on having cloud native qualities and work natively in a Kubernetes context.

Just a single Gslb CRD to enable the Global Load Balancing:

```yaml
apiVersion: k8gb.io/v1beta1
kind: Gslb
metadata:
  name: test-gslb-failover
  namespace: test-gslb
spec:
  resourceRef:
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    name: test-gslb-failover
  strategy:
    type: failover # Global load balancing strategy
    primaryGeoTag: eu-west-1 # Primary cluster geo tag
```

Legacy `k8gb.absa.oss/v1beta1` resources are still accepted and automatically migrated to `k8gb.io/v1beta1`. Legacy objects are labeled `k8gb.io/migrated-to-k8gb-io=true` and emit a warning event telling users to edit the `k8gb.io` object going forward. Legacy example: `docs/examples/legacy/gslb-legacy.yaml`.

[Global load balancing](https://cloud.redhat.com/blog/global-load-balancer-approaches), commonly referred to as GSLB (Global Server Load Balancing) solutions, has been typically the domain of proprietary network software and hardware vendors and installed and managed by siloed network teams.

k8gb is a completely open source, cloud native, global load balancing solution for Kubernetes.

k8gb focuses on load balancing traffic across geographically dispersed Kubernetes clusters using multiple load balancing [strategies](docs/strategy.md) to meet requirements such as region failover for high availability.

Global load balancing for any Kubernetes Service can now be enabled and managed by any operations or development teams in the same Kubernetes native way as any other custom resource.

## Key Differentiators

* Load balancing is based on timeproof DNS protocol which is perfect for global scope and extremely reliable
* No dedicated management cluster and no single point of failure
* Kubernetes native application health checks utilizing status of Liveness and Readiness probes for load balancing decisions
* Configuration with a single Kubernetes CRD of Gslb kind

## Quick Start

Simply run

```sh
make deploy-full-local-setup
```

It will deploy two local [k3s](https://k3s.io/) clusters via [k3d](https://k3d.io/), [expose associated CoreDNS service for UDP DNS traffic](docs/exposing_dns.md), and install k8gb with test applications and two sample Gslb resources on top.

This setup is adapted for local scenarios and works without external DNS provider dependency.

Consult with [local playground](docs/local.md) documentation to learn all the details of experimenting with local setup.

To demonstrate k8gb as a global resilience layer for AI inference endpoints, run:

```sh
make deploy-full-local-setup FULL_LOCAL_SETUP_WITH_AI_DEMO=true
make ai-inference-demo
```

This deploys a lightweight Ollama model in both clusters, exposes an OpenAI-compatible endpoint, and shows failover through the same global hostname.

See the [AI inference resilience demo](docs/ai-inference-demo.md) for local and real-cluster usage.

Optionally, you can run `make deploy-prometheus` and check the metrics on the test clusters (http://localhost:9090, http://localhost:9091).

## Motivation and Architecture

k8gb was born out of the need for an open source, cloud native GSLB solution at Absa Group in South Africa.

As part of the bank's wider container adoption running multiple, geographically dispersed Kubernetes clusters, the need for a global load balancer that was driven from the health of Kubernetes Services was required and for which there did not seem to be an existing solution.

Yes, there are proprietary network software and hardware vendors with GSLB solutions and products, however, these were costly, heavyweight in terms of complexity and adoption, and were not Kubernetes native in most cases, requiring dedicated hardware or software to be run outside of Kubernetes.

This was the problem we set out to solve with k8gb.

Born as a completely open source project and following the popular Kubernetes operator pattern, k8gb can be installed in a Kubernetes cluster and via a Gslb custom resource, can provide independent GSLB capability to any Ingress or Service in the cluster, without the need for handoffs and coordination between dedicated network teams.

k8gb commoditizes GSLB for Kubernetes, putting teams in complete control of exposing Services across geographically dispersed Kubernetes clusters across public and private clouds.

k8gb requires no specialized software or hardware, relying completely on other OSS/CNCF projects, has no single point of failure, and fits in with any existing Kubernetes deployment workflow (e.g. GitOps, Kustomize, Helm, etc.) or tools.

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: k8gb at a glance
    accDescr: The edge DNS delegates the load-balanced zone to CoreDNS in every cluster. Each cluster runs its own k8gb, which watches the readiness of its own Pods and gets the other cluster's healthy addresses from the other cluster's CoreDNS. There is no management cluster.
    classDef focal fill:#DC00321A,stroke:#DC0032
    edge["Edge DNS<br/>example.com"]
    subgraph X["Cluster X"]
        kx["k8gb + CoreDNS"]
        ax["Ingress + app Pods"]
    end
    subgraph Y["Cluster Y"]
        ky["k8gb + CoreDNS"]
        ay["Ingress + app Pods"]
    end
    peer(["each reads the other's<br/>healthy IPs over DNS"])
    edge -->|"delegates<br/>cloud.example.com"| X
    edge -->|"delegates<br/>cloud.example.com"| Y
    kx -.->|watches readiness| ax
    ky -.->|watches readiness| ay
    kx <-.-> peer
    ky <-.-> peer
    class kx,ky focal
```

Please see the extended architecture documentation [here](docs/intro.md)

Internal k8gb architecture and its components are described [here](docs/components.md)

## Installation and Configuration Tutorials

For comprehensive installation and configuration guides, see the [Installation and Configuration Tutorials](docs/tutorials.md) documentation.

## Adopters

A list of publicly known users of the K8GB project can be found in [ADOPTERS.md](ADOPTERS.md).
We encourage all users of K8GB to add themselves to this list!

## Case Studies

* Featured end-user story: [Millennium bcp CNCF case study](https://www.cncf.io/case-studies/millennium-bcp/)

## Production Readiness

You can use k8gb in on-prem, cloud and hybrid environments.

k8gb is tested with the following environment options and integration scenarios.

| Type                             | Implementation                                                               |
|----------------------------------|------------------------------------------------------------------------------|
| Kubernetes Version               | >= `1.32` (CI matrix: `v1.32` / `v1.33` / `v1.34`)                            |
| Environment                      | Any conformant Kubernetes cluster on-prem or in cloud                        |
| Ingress / Gateway                | Gateway API (recommended), Istio, AWS Load Balancer Controller; Ingress NGINX only as legacy [*](#clarify) |
| EdgeDNS                          | Infoblox, Route53, NS1, CloudFlare, AzureDNS, GCP Cloud DNS                  |
| Ingress Integration Modes        | Gateway API (`HTTPRoute` / related), Kubernetes Ingress (embedded/referenced), Istio (VirtualService + Gateway) |
| Automated E2E Validation         | Multi-cluster automated E2E testing with Terratest and Chainsaw               |

<a name="clarify"></a>
* Every entry in this table reflects a setup that has been tested and verified with a working k8gb installation.
* This matrix is intentionally conservative, not exhaustive. k8gb is Kubernetes-native and designed for standards-compliant clusters and ingress implementations; if your stack is not listed, validate it in staging before production rollout.

## Presentations and Talks

[//]: # (Table is generated with the help of https://www.tablesgenerator.com/markdown_tables#)

| **KubeCon NA 2026** [![](https://img.youtube.com/vi/aUFtEHqHhsY/0.jpg)](https://www.youtube.com/watch?v=aUFtEHqHhsY "k8gb Is Growing up: Incubating Global Load Balancing for Kubernetes") | **Kubernetes on Edge Day North America 2026** [![](https://img.youtube.com/vi/0LpKYR3gAz4/0.jpg)](https://www.youtube.com/watch?v=0LpKYR3gAz4 "When the Region Goes Dark: Kubernetes-Native Edge Failover with k8gb") |
|---|---|
| **KubeCon EU 2026** [![](https://img.youtube.com/vi/UXmPKG1fJt4/0.jpg)](https://www.youtube.com/watch?v=UXmPKG1fJt4 "Strengthening CNCF Projects: Impact of Security Self-Assessments") | **Kubernetes on Edge Day Europe 2026** [![](https://img.youtube.com/vi/yendYlQo97M/0.jpg)](https://www.youtube.com/watch?v=yendYlQo97M "Building Unified Global Load Balancing for the Edge With k8gb") |
| **KubeCon NA 2025**  [![](https://img.youtube.com/vi/4rpPTWIV5DA/0.jpg)](https://www.youtube.com/watch?v=4rpPTWIV5DA "Project Lightning Talk: Introducing k8gb: Kubernetes Native Global Load Balancing Made Simple - Yury Tsarev, Founder And Maintainer") | **Container Days Conference 2025**  [![](https://img.youtube.com/vi/FoKE2dST8HI/0.jpg)](https://www.youtube.com/watch?v=FoKE2dST8HI "Evaluating Global Load Balancing Options for Kubernetes in Practice") |
| **Container Days Conference 2025**  [![](https://img.youtube.com/vi/e-_zhuwNCAM/0.jpg)](https://www.youtube.com/watch?v=e-_zhuwNCAM "Ensuring high availability with global load balancing in Kubernetes") | **KCD Czech&Slovak 2025**   [![](https://img.youtube.com/vi/kpxS7cJtxcs/0.jpg)](https://www.youtube.com/watch?v=kpxS7cJtxcs "Multi-Cloud Global Content Distribution at Cloud Native Speeds") |
| **Cloud Native Rejekts 2025**   [![](https://img.youtube.com/vi/RBMRU8rtxfI/0.jpg)](https://www.youtube.com/watch?v=RBMRU8rtxfI "Evaluating Global Load Balancing Options for Kubernetes in Practice") | **KubeCon China 2025**   [![](https://img.youtube.com/vi/L9mRWljLnzw/0.jpg)](https://www.youtube.com/watch?v=L9mRWljLnzw "Resilient Multiregion Global Control Planes With Crossplane and K8gb ") |
| **KubeCon EU 2025** [![](https://img.youtube.com/vi/YMyrcqZ2sbU/0.jpg)](https://www.youtube.com/watch?v=YMyrcqZ2sbU "Project Lightning Talk: What's New in k8gb: CNCF's Multicluster Global Balancer - Bradley Andersen") | **ChatLoopBackOff - Episode 42 (K8gb)** [![](https://img.youtube.com/vi/tKUNI6E1_7c/0.jpg)](https://www.youtube.com/watch?v=tKUNI6E1_7c "ChatLoopBackOff - Episode 42 (K8gb)") |
| **KubeCon NA 2024** [![](https://img.youtube.com/vi/vCzl15AIoU0/0.jpg)](https://www.youtube.com/watch?v=vCzl15AIoU0 "k8gb: Global Load Balancing, the Kubernetes Way \| Project Lightning Talk") | **Open Source Summit EU 2024** [![](https://img.youtube.com/vi/5eLX4kMgo8Q/0.jpg)](https://www.youtube.com/watch?v=5eLX4kMgo8Q "Multi-Cloud Global Content Distribution at Cloud Native Speeds") |
| **KubeCon EU 2024** [![](https://img.youtube.com/vi/MsQ0E7SYNPo/0.jpg)](https://www.youtube.com/watch?v=MsQ0E7SYNPo "K8gb: Reliable Global Service Load Balancing without vendor lock-in \| Project Lightning Talk") | **KubeCon NA 2023** [![](https://img.youtube.com/vi/4qJDkw5YGqM/0.jpg)](https://www.youtube.com/watch?v=4qJDkw5YGqM "KubeCon NA 2023: Take It to the Edge: Creating a Globally Distributed Ingress with Istio & K8gb - Jimmi Dyson, D2iQ") |
| **KubeCon EU 2023** [![](https://img.youtube.com/vi/U46hlF0Z3xs/0.jpg)](https://www.youtube.com/watch?v=U46hlF0Z3xs "KubeCon EU 2023: Recovering from Regional Failures at Cloud Native Speeds") | **FOSDEM 2022** [![](https://img.youtube.com/vi/1UTWxf7PQis/0.jpg)](https://www.youtube.com/watch?v=1UTWxf7PQis "FOSDEM 2022: Cloud Native Global Load Balancer for Kubernetes") |
| **KCDBengaluru 2023** [![](https://img.youtube.com/vi/vrDCUIVyc4g/0.jpg)](https://www.youtube.com/watch?v=vrDCUIVyc4g "Kubernetes Community Days Bengaluru 2023: Cloud Native Multi Cluster/Multicloud Global Load Balancer for Kubernetes") | **Crossplane Community Day** [![](https://img.youtube.com/vi/5l4Xf_Q8ybY/0.jpg)](https://www.youtube.com/watch?v=5l4Xf_Q8ybY "Crossplane Community Day Europe: Scaling Kubernetes Global Balancer with Crossplane") |
| **KubeCon NA 2021** [![](https://img.youtube.com/vi/-lkKZRdv81A/0.jpg)](https://www.youtube.com/watch?v=-lkKZRdv81A "KubeCon NA 2021: Cloud Native Global Load Balancer for Kubernetes") | **#29 DoK Community** [![](https://img.youtube.com/vi/MluFlwPFZws/hqdefault.jpg)](https://www.youtube.com/watch?v=MluFlwPFZws "#29 DoK Community: How Absa Developed Cloud Native Global Load Balancer for Kubernetes") |
| **AWS Containers from the Couch show** [![](https://img.youtube.com/vi/5pe3ezSnVI8/hqdefault.jpg)](https://www.youtube.com/watch?v=5pe3ezSnVI8 "AWS Containers from the Couch") | **OpenShift Commons Briefings** [![](https://img.youtube.com/vi/5DhO9C2NCrk/0.jpg)](https://www.youtube.com/watch?v=5DhO9C2NCrk "OpenShift Commons Briefings") |
| **Demo at Kubernetes SIG Multicluster** [![](https://img.youtube.com/vi/jeUeRQM-ZyM/0.jpg)](https://www.youtube.com/watch?v=jeUeRQM-ZyM "Kubernetes SIG Multicluster") |  |

<a name="community-meetings"></a>You can also find recordings from our community meetings at [k8gb youtube channel](https://www.youtube.com/channel/UCwvtktvdZu_pg-t-INvuW5g). The meeting runs every other Wednesday from 13:00 CET to 13:30 CET [calendar](https://zoom-lfx.platform.linuxfoundation.org/meetings/k8gb?view=month). Join the [Zoom Meeting](https://zoom-lfx.platform.linuxfoundation.org/meeting/92572060749?password=645f8346-1952-44fa-bd9b-45208260fc10).

## Online Articles and Publications

* https://oilbeater.com/en/2024/04/18/k8gb-best-cloudnative-gslb/
* https://medium.com/@kaanara/designing-a-high-availability-kubernetes-cluster-infrastructure-for-a-major-digital-travel-agency-7663465871fd
* https://www.redhat.com/en/blog/global-load-balancing-red-hat-openshift-k8gb
* https://blog.neilfren.ch/global-service-loadbalancers-for-your-homelab/
* https://andrewbaker.ninja/2021/01/22/external-k8gb-presentation-to-kubernetes-sig-multicluster/

## Books Covering k8gb

| **Kubernetes - An Enterprise Guide - Second Edition** [![](https://m.media-amazon.com/images/I/81zq0mNn-WL._AC_UY436_FMwebp_QL65_.jpg)](https://www.amazon.com/Kubernetes-Enterprise-Effectively-containerize-applications/dp/1803230037 "Kubernetes - An Enterprise Guide - Second Edition: Effectively containerize applications, integrate enterprise systems, and scale applications in your enterprise") | **Kubernetes – An Enterprise Guide - Third Edition** [![](https://m.media-amazon.com/images/I/71mWBgaJMRL._AC_UY436_FMwebp_QL65_.jpg)]( https://www.amazon.com/Kubernetes-Enterprise-Effectively-containerize-applications-ebook/dp/B0CT8M958T/ "Kubernetes – An Enterprise Guide: Effectively containerize applications, integrate enterprise systems, and scale applications in your enterprise 3rd Edition") |
|---|---|

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md)
