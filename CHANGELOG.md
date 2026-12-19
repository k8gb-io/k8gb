# Changelog

## [v1.1.0](https://github.com/k8gb-io/k8gb/tree/v1.1.0) (2026-12-04)

<!-- Release notes generated using configuration in .github/release.yml at v1.1.0 -->

## Highlights

- **Gateway API and Istio.** k8gb now resolves routes attached through a `ListenerSet` to the owning Gateway. Istio `VirtualService` references can use unqualified Gateway names for Gateways in the same namespace. [[#2540](https://github.com/k8gb-io/k8gb/pull/2540)](https://github.com/k8gb-io/k8gb/pull/2540) · [[#2634](https://github.com/k8gb-io/k8gb/pull/2634)](https://github.com/k8gb-io/k8gb/pull/2634)
- **More reliable DNS delegation.** Zone matching respects DNS label boundaries, lookups try the next configured server after `SERVFAIL`, and dual-stack CoreDNS endpoints contribute only IPv4 addresses to glue A records. Infoblox finalization succeeds when the delegated zone is already absent. [[#2632](https://github.com/k8gb-io/k8gb/pull/2632)](https://github.com/k8gb-io/k8gb/pull/2632) · [[#2625](https://github.com/k8gb-io/k8gb/pull/2625)](https://github.com/k8gb-io/k8gb/pull/2625) · [[#2655](https://github.com/k8gb-io/k8gb/pull/2655)](https://github.com/k8gb-io/k8gb/pull/2655) · [[#2637](https://github.com/k8gb-io/k8gb/pull/2637)](https://github.com/k8gb-io/k8gb/pull/2637)
- **Configuration fixes.** The Helm chart restores top-level `extraServerBlocks` and fixes Collector startup with the default tracing configuration. The `k8gb.io/exposed-ip-addresses` annotation accepts whitespace around comma-separated addresses. [[#2575](https://github.com/k8gb-io/k8gb/pull/2575)](https://github.com/k8gb-io/k8gb/pull/2575) · [[#2654](https://github.com/k8gb-io/k8gb/pull/2654)](https://github.com/k8gb-io/k8gb/pull/2654) · [[#2620](https://github.com/k8gb-io/k8gb/pull/2620)](https://github.com/k8gb-io/k8gb/pull/2620)
- **Security and dependency updates.** The operator uses explicit RBAC rules in place of wildcard grants and is built with Go 1.27.4. The chart ships CoreDNS CRD plugin v0.8.1 and ExternalDNS v0.24.0. [[#2589](https://github.com/k8gb-io/k8gb/pull/2589)](https://github.com/k8gb-io/k8gb/pull/2589) · [[#2614](https://github.com/k8gb-io/k8gb/pull/2614)](https://github.com/k8gb-io/k8gb/pull/2614) · [[#2668](https://github.com/k8gb-io/k8gb/pull/2668)](https://github.com/k8gb-io/k8gb/pull/2668) · [[#2598](https://github.com/k8gb-io/k8gb/pull/2598)](https://github.com/k8gb-io/k8gb/pull/2598)
- **Updated GKE example.** The guide covers mixed TCP/UDP load balancers, Workload Identity, and testing with an undelegated Cloud DNS zone. [[#2664](https://github.com/k8gb-io/k8gb/pull/2664)](https://github.com/k8gb-io/k8gb/pull/2664)

## What's Changed
### Features, fixes, and maintenance
* Fix scorecard image pull by @k0da in https://github.com/k8gb-io/k8gb/pull/2556
* WIP: add 2026-10-14 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2549
* Migrate SECURITY-INSIGHTS.yml to Security Insights v2.2.0 by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2565
* Add CRA stewardship statement and steward escalation policy by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2567
* Update maintainer affiliations in CODEOWNERS by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2578
* Document who has access to project resources by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2570
* docs: fix metrics.md for current Service and metric names by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2481
* docs: publish llms.txt and Markdown pages for agent readiness by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2569
* Publish OSPS Baseline results to grc.store weekly by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2572
* Describe how dependencies are obtained and tracked by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2566
* Expand the defect reporting guide and document building from source by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2573
* add 2026-10-28 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2583
* add docu listing k8gb members by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2581
* docs: use absolute links to CODEOWNERS so they work on the docs site by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2582
* Add ARCHITECTURE.md and link it from Security Insights by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2586
* feat(gatewayapi): resolve routes parented to a ListenerSet by @vicsufer in https://github.com/k8gb-io/k8gb/pull/2540
* Update self-assessment.md to the OpenSSF self-assessment template by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2574
* Update the self-assessment entry in Security Insights by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2596
* fix: correct malformed if condition in upgrade-testing workflow by @Ayanali-313 in https://github.com/k8gb-io/k8gb/pull/2554
* fix: update the deployed ExternalDNS image to v0.24.0 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2598
* ci: require existing PR checks for the Defender baseline by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2597
* Point the OSPS Baseline scanner entry at the recurring workflow by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2611
* ci: push and sign only current release chart in helm_sign_oci by @irajatpandey in https://github.com/k8gb-io/k8gb/pull/2568
* hack: fix the standalone probe in the AI inference demo by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2607
* ci: avoid k3s Gateway API CRD ownership conflicts by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2630
* chore(deps): upgrade CoreDNS CRD plugin to v0.8.0 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2628
* docs: fix typos by @Adham-Kiwan in https://github.com/k8gb-io/k8gb/pull/2626
* test: separate public DNS integration tests by @ankushkhakale in https://github.com/k8gb-io/k8gb/pull/2605
* fix: try the next DNS server after SERVFAIL by @ankushkhakale in https://github.com/k8gb-io/k8gb/pull/2625
* docs: fix typo in chart values.yaml by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2641
* ci: fix Chainsaw migration deletion timeouts and retain diagnostics by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2601
* fix(rbac): replace wildcard ClusterRole rules with explicit permissions by @irajatpandey in https://github.com/k8gb-io/k8gb/pull/2589
* fix(chart): restore extraServerBlocks as global setting by @irajatpandey in https://github.com/k8gb-io/k8gb/pull/2575
* fix(admission,utils): support comma-separated exposed-ip-addresses and trim whitespace by @irajatpandey in https://github.com/k8gb-io/k8gb/pull/2620
* fix(istio): resolve VirtualService gateways without a namespace by @BahaaMattar in https://github.com/k8gb-io/k8gb/pull/2634
* utils: fix data race in DNSMock lifecycle by @gavinsf in https://github.com/k8gb-io/k8gb/pull/2649
* docs: add AGENTS.md with project guidelines for AI agents by @higgsboson1710 in https://github.com/k8gb-io/k8gb/pull/2564
* docs: add 2026 conference talks to the README by @ricky9408 in https://github.com/k8gb-io/k8gb/pull/2615
* add 2026-11-25 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2643
* fix: avoid duplicate nameserver probe for custom edge DNS ports by @amalsaidov in https://github.com/k8gb-io/k8gb/pull/2623
* fix(infoblox): recognise "not found" errors from the Infoblox client by @BahaaMattar in https://github.com/k8gb-io/k8gb/pull/2637
* fix: match delegated zones on DNS label boundaries by @BahaaMattar in https://github.com/k8gb-io/k8gb/pull/2632
* fix(chart): remove deprecated OTel logging exporter by @ankushkhakale in https://github.com/k8gb-io/k8gb/pull/2654
* chainsaw: retry the DNS assertion until a timeout by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2658
* add post kubecon slc community blog by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2648
* fix(ipresolver): filter IPv6 addresses from CoreDNS exposed IPs by @ankushkhakale in https://github.com/k8gb-io/k8gb/pull/2655
* Migrate Route53 example IRSA to IAM module v6 by @gavinsf in https://github.com/k8gb-io/k8gb/pull/2662
* updated gcp docs and example by @nXtCyberNet in https://github.com/k8gb-io/k8gb/pull/2664
* ci: add docs link checker and mkdocs --strict by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2488
* RELEASE: v1.1.0 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2670
### Dependencies
* chore(deps): update dependency k8gb-io/k8gb to v1.0.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2558
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2550
* chore(deps): update dependency kubernetes-sigs/controller-tools to v0.23.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2553
* chore(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2580
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2584
* Update kubernetes monorepo to v0.37.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2585
* Update go module directive to v1.27.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2562
* Update otel/opentelemetry-collector Docker tag to v0.164.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2559
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2588
* Update module sigs.k8s.io/external-dns to v0.24.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2571
* Update dependency prometheus-community/helm-charts to v29.40.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2595
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2606
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2610
* Update rancher/k3s Docker tag to v1.37.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2491
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2621
* Update module sigs.k8s.io/controller-runtime to v0.25.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2622
* Update go module directive to v1.27.4 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2614
* Update dependency goreleaser/goreleaser to v2.20.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2627
* Update registry.k8gb.io/k8gb-io/k8s_crd Docker tag to v0.8.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2629
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2636
* Update dependency prometheus-community/helm-charts to v30 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2639
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2638
* Update otel/opentelemetry-collector Docker tag to v0.165.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2613
* Update otel/opentelemetry-collector Docker tag to v0.166.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2646
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2645
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2650
* Update kubernetes monorepo to v0.37.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2651
* chore(deps): update dependency prometheus-community/helm-charts to v31 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2652
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2657
* chore(deps): update jnorwood/helm-docs docker digest to 7461e43 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2663
* chore(deps): update rancher/k3s docker tag to v1.37.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2665
* chore(deps): update registry.k8gb.io/k8gb-io/k8s_crd docker tag to v0.8.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2668
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2666

## New Contributors
* @vicsufer made their first contribution in https://github.com/k8gb-io/k8gb/pull/2540
* @irajatpandey made their first contribution in https://github.com/k8gb-io/k8gb/pull/2568
* @Adham-Kiwan made their first contribution in https://github.com/k8gb-io/k8gb/pull/2626
* @ankushkhakale made their first contribution in https://github.com/k8gb-io/k8gb/pull/2605
* @BahaaMattar made their first contribution in https://github.com/k8gb-io/k8gb/pull/2634
* @gavinsf made their first contribution in https://github.com/k8gb-io/k8gb/pull/2649
* @higgsboson1710 made their first contribution in https://github.com/k8gb-io/k8gb/pull/2564
* @ricky9408 made their first contribution in https://github.com/k8gb-io/k8gb/pull/2615
* @amalsaidov made their first contribution in https://github.com/k8gb-io/k8gb/pull/2623
* @nXtCyberNet made their first contribution in https://github.com/k8gb-io/k8gb/pull/2664

**Full Changelog**: https://github.com/k8gb-io/k8gb/compare/v1.0.1...v1.1.0

:rocket:


## [v1.0.1](https://github.com/k8gb-io/k8gb/tree/v1.0.1) (2026-10-16)

<!-- Release notes generated using configuration in .github/release.yml at v1.0.1 -->

## What's Changed
### Features, fixes, and maintenance
* docs: keep README badges together by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2522
* docs: fix typos, GLSB -> GSLB, and stale Route53 instructions by @HYPERVAPOR in https://github.com/k8gb-io/k8gb/pull/2478
* docs: align documented K8s, Go and Liqo versions with CI and go.mod by @HYPERVAPOR in https://github.com/k8gb-io/k8gb/pull/2477
* ci: switch Harden-Runner from audit to block mode in all workflows by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2340
* WIP: 2026-09-02 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2517
* add contributor ladder and ai policy by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2528
* add 2026-09-16 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2531
* add requirements for becoming a Contributor by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2533
* fix(dns): use dot separator for localtargets prefix with backward compatibility by @AruneshDwivedi in https://github.com/k8gb-io/k8gb/pull/2401
* docs: fix Infoblox tutorial Ingress and stale samples by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2480
* docs: extend rollback procedures through v0.20 and API migration by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2483
* docs: align Kubernetes, Go, and Liqo versions with CI reality by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2485
* docs: note ingress-nginx retirement and steer to Gateway API by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2489
* docs: document dual-context MkDocs linking in CONTRIBUTING by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2512
* add 2026-09-30 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2541
* docs: replace removed Helm keys with current chart values by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2482
* fix: correct malformed if condition to properly skip terratest for re… by @Ayanali-313 in https://github.com/k8gb-io/k8gb/pull/2513
* Release: v1.0.1 by @k0da in https://github.com/k8gb-io/k8gb/pull/2551
### Dependencies
* chore(deps): update dependency k8gb-io/k8gb to v1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2520
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2434
* fix(deps): update module sigs.k8s.io/external-dns to v0.22.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2504
* fix(deps): update module sigs.k8s.io/controller-runtime to v0.25.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2524
* chore(deps): update dependency kubernetes-sigs/controller-tools to v0.22.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2519
* chore(deps): update go module directive to v1.27.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2496
* fix(deps): update module sigs.k8s.io/controller-runtime to v0.25.1 - autoclosed by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2530
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2525
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2546
* fix(deps): update module sigs.k8s.io/external-dns to v0.23.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2537
* chore(deps): update otel/opentelemetry-collector docker tag to v0.162.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2521
* chore(deps): update dependency ubuntu to v26 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2538
* chore(deps): update go module directive to v1.27.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2543
* fix(deps): update module sigs.k8s.io/controller-runtime to v0.25.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2542
* fix(deps): update kubernetes monorepo to v0.37.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2507
* chore(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2548

## New Contributors
* @HYPERVAPOR made their first contribution in https://github.com/k8gb-io/k8gb/pull/2478
* @AruneshDwivedi made their first contribution in https://github.com/k8gb-io/k8gb/pull/2401
* @Ayanali-313 made their first contribution in https://github.com/k8gb-io/k8gb/pull/2513

**Full Changelog**: https://github.com/k8gb-io/k8gb/compare/v1.0.0...v1.0.1

:rocket:


## [v1.0.0](https://github.com/k8gb-io/k8gb/tree/v1.0.0) (2026-09-02)

<!-- Release notes generated using configuration in .github/release.yml at v1.0.0 -->

## What's Changed

This release marks a major milestone for k8gb as a CNCF Incubating project and reflects the project's maturity.

### Features, fixes, and maintenance
* Add 2026-07-08 community meeting agenda by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2422
* fix: coredns reads metrics local address instead external IP or LB by @kuritka in https://github.com/k8gb-io/k8gb/pull/2418
* fix: make DNSZones optional by @kuritka in https://github.com/k8gb-io/k8gb/pull/2425
* fix: stop reconciliation when ZoneDelegation not found by @kuritka in https://github.com/k8gb-io/k8gb/pull/2426
* feat: dynamic geotags refactor for ZoneDelegation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2427
* docs: clarify dynamic zone cluster participation by @dejoski in https://github.com/k8gb-io/k8gb/pull/2404
* ci: avoid cancelled Chainsaw checks by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2429
* docs: update CNCF maturity to Incubating by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2436
* ZoneDelegation.md - setup section by @kuritka in https://github.com/k8gb-io/k8gb/pull/2431
* docs: update v0.20.0 maturity to Incubating by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2437
* docs: add July 22 community meeting agenda by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2438
* fix: default CoreDNS endpoint for empty ZoneDelegation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2440
* fix: (ZoneDelegations) allow empty dnsZones by @kuritka in https://github.com/k8gb-io/k8gb/pull/2441
* Fix: complex geotag discovery by @kuritka in https://github.com/k8gb-io/k8gb/pull/2459
* RELEASE: v0.21.0-rc1 by @kuritka in https://github.com/k8gb-io/k8gb/pull/2460
* fix mermaid chart rendering on ai inference demo by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2443
* feat: override discovered exposed IPs via CLUSTER_EXPOSED_IPS by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2402
* dynamic_geotags.md - explain usage by @kuritka in https://github.com/k8gb-io/k8gb/pull/2432
* docs: document partial Gslb deployment behavior by @Goutham-Annem in https://github.com/k8gb-io/k8gb/pull/2399
* feat: refactor ExtClusterNSNames by @kuritka in https://github.com/k8gb-io/k8gb/pull/2467
* fix: clarify reconciliation message by @kuritka in https://github.com/k8gb-io/k8gb/pull/2469
* Fix dynmaic tags discovery for new zones by @k0da in https://github.com/k8gb-io/k8gb/pull/2468
* feat: bump `go.mod` dependencies by @kuritka in https://github.com/k8gb-io/k8gb/pull/2463
* refactor: rfc1035 validation moved to utils by @kuritka in https://github.com/k8gb-io/k8gb/pull/2471
* docs: clean up website navigation warnings by @nightcityblade in https://github.com/k8gb-io/k8gb/pull/2445
* fix(docs): correct broken internal markdown links by @immanuwell in https://github.com/k8gb-io/k8gb/pull/2383
* RELEASE: v0.21.0-rc2 by @k0da in https://github.com/k8gb-io/k8gb/pull/2472
* docs: document why Dynamic GeoTags cannot work with ExternalDNS (#2464) by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2466
* add 2026-08-05 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2493
* fix: zone delegation reconciliation panics on invalid rfc1035 by @kuritka in https://github.com/k8gb-io/k8gb/pull/2497
* feat: ZONE_DELEGATION_RECONCILE_REQUEUE_SECONDS as dedicated value fo… by @kuritka in https://github.com/k8gb-io/k8gb/pull/2500
* RELEASE: v0.21.0-rc3 by @k0da in https://github.com/k8gb-io/k8gb/pull/2501
* Fix empty CoreDNS readiness by @k0da in https://github.com/k8gb-io/k8gb/pull/2503
* refactor: Replace Delegationzone by ZoneDelegation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2490
* feat: Add support of custom glue A prefix by @k0da in https://github.com/k8gb-io/k8gb/pull/2505
* refactor: remove extClusterGeoTags from ZD wrapper by @kuritka in https://github.com/k8gb-io/k8gb/pull/2506
* RELEASE: v0.21.0-rc4 by @k0da in https://github.com/k8gb-io/k8gb/pull/2508
* docs: fix broken Gateway API, golangci-lint, and Crossplane image links by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2479
* docs: fix local.md Gslb sample links via canonical filenames by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2484
* docs: polish ADOPTERS, tutorials index, typos, and registry notes by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2487
* docs: resolve ADR-0001 with deferred annotation removal by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2486
* Bump CoreDNS CRD Plugin to v0.6.0 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2514
* RELEASE: v1.0.0 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2518
### Dependencies
* Update dependency k8gb-io/k8gb to v0.20.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2421
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2419
* chore(deps): update go module directive to v1.26.5 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2423
* chore(deps): update otel/opentelemetry-collector docker tag to v0.157.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2424
* chore(deps): update otel/opentelemetry-collector docker tag to v0.159.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2492
* chore(deps): update actions/setup-go action to v7 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2428
* chore(deps): update actions/setup-python action to v7 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2435

## New Contributors
* @dejoski made their first contribution in https://github.com/k8gb-io/k8gb/pull/2404
* @Goutham-Annem made their first contribution in https://github.com/k8gb-io/k8gb/pull/2399
* @nightcityblade made their first contribution in https://github.com/k8gb-io/k8gb/pull/2445

**Full Changelog**: https://github.com/k8gb-io/k8gb/compare/v0.20.0...v1.0.0

:rocket:


## [v0.21.0-rc2](https://github.com/k8gb-io/k8gb/tree/v0.21.0-rc2) (2026-08-01)

## Changelog
* ed8470d83852a3213b4f4bc796372a89aebb6e45 RELEASE: v0.21.0-rc2
* c5ba74131ec2b5ad83a1ee1241b5c410331dd090 [create-pull-request] automated change
* 4abdac04d0021dd93054a6f6c115b39fb7475d82 fix(docs): correct broken internal markdown links
* 1e5c9a8f6db91733a9d98d3a47af7873dab99683 chore(deps): update otel/opentelemetry-collector docker tag to v0.157.0
* f6fa472b0e63cbb6fd2db3ed1b398a08d4c4a073 docs: clean up website navigation warnings
* 17d7b9b343d02b58cd3297ce105d310291f8cd20 refactor: rfc1035 validation moved to utils
* 0baaa8f6d7e1ba2c0f55b3e4800568f1ee8326f1 feat: bump dependencies
* 14f20bcfb2be879485ff29f84dbbbc0fa34d6d04 Fix dynmaic tags discovery for new zones
* 9398f2e8a777276b7ba6967bb0ce358c3c2e5338 fix: clarify reconciliation message
* 90c39083bea9b0ef3fd87a58b5ddd3d38286e267 feat: refactor ExtClusterNSNames
* 5c04f0394502196aeb60645a736aa63090bf8e23 docs: document partial Gslb deployment behavior (#2399)
* b797408aafef4f5721386cbe5b411be74a0cf926 [create-pull-request] automated change
* a72c3810dd8be4df90e58c489e33e86d0beedf8a dynamic_geotags.md - explain usage (#2432)
* 234eef7ee212d19b6dbaf551c5c801bf689a5061 feat: override discovered exposed IPs via CLUSTER_EXPOSED_IPS (#2402)
* 5e14ccf2e67d9e917f4c6ef0f7ffa1f4bd44be20 fix mermaid chart rendering on ai inference demo (#2443)
* 438c04cf11f1935dde29b7be1ea5f354115d4b62 [create-pull-request] automated change
* 30d8c7d4be1c74bf259307520ac423bb955dc3fa [create-pull-request] automated change

:rocket:


## [v0.21.0-rc1](https://github.com/k8gb-io/k8gb/tree/v0.21.0-rc1) (2026-07-28)

## Changelog
* d8e74c2f9dfa8bc3f429f4a96f9f7206caa2027d RELEASE: v0.21.0-rc1
* 21e97472a937f1930a4cb82e9d66d08c555ada7c FIX: GeoTags Discovery
* 889a4d3e793d50f74f267715d2525076e40c6d68 fix: (ZoneDelegations) allow empty dnsZones
* 8b7573b78d51c6e93c7cbc8dd7ced38d861f6d74 fix: default CoreDNS endpoint for empty ZoneDelegation
* 25c8d0a79d40eabf7e84461366c149606eed77c7 docs: add July 22 community meeting agenda (#2438)
* 107dd9d77fa902b73b540c54d1288e5fcc4e28d4 docs: update v0.20.0 maturity to Incubating (#2437)
* c83f2c5f322a298457c0bf9f06df03c328d490ab Zonedelegations documentation setup section
* 9332aee641a5fe77e19297321eb2734dde51c9d5 docs: update CNCF maturity to Incubating (#2436)
* a74a5c97d0e48bd6a61ba314bbc681f9ce65bed3 [create-pull-request] automated change (#2433)
* 2746033de058ff00e5e9b19368b2b8efb0253998 chore(deps): update go module directive to v1.26.5 (#2423)
* dcda44b9cca681876c977e49fc0f4638bc831486 fix(deps): update all non-major dependencies (#2419)
* a01102a191f468caae044e9c76a93e1e1b8d4c01 ci: avoid cancelled Chainsaw checks (#2429)
* 42a957cead91c12222d5dd360fd4542584b7e313 docs: clarify dynamic zone cluster participation (#2404)
* 7d62973f8005638e928008319f37533bb9b6a876 ZoneDelegation: dynamic geotags refactor
* bc4ec7cfaf91f757d1d8ae30202a969316ce8e24 fix: stop reconciliation when ZoneDelegation not found
* ad6c5bd2843e8ea1e624aea8d820f3b9082b50cc fix: make DNSZones optional
* e574ac63c9b1eae15af87e0319e7372a95c737e8 fix: coredns reads metrics local address instead external IP or LB
* 81e03bcb68fe94387c2dc9e1415861f611c3d8be Add 2026-07-08 community meeting agenda (#2422)
* 0630e98e5849f4c83facd20f2092a55c54bb9b39 [create-pull-request] automated change (#2420)
* 2c4853accf7ece32a906bb18bbd4ec2b4e2bbc81 Update dependency k8gb-io/k8gb to v0.20.0 (#2421)

:rocket:


## [v0.20.0](https://github.com/k8gb-io/k8gb/tree/v0.20.0) (2026-07-03)

## Release summary

  `v0.20.0` delivers end-to-end ZoneDelegation support, covering reconciliation, validation, authoritative DNS resolution, status reporting, and reliable finalization for ExternalDNS and Infoblox. It also adds TLSRoute support and the `k8gb.io/exposed-hostnames` annotation, while improving service health checks, DNS validation, legacy migration cleanup, and reconciliation reliability. New local-failover and AI-inference resilience demos, expanded documentation, unified CRDs, and refreshed dependencies round out the release.

<!-- Release notes generated using configuration in .github/release.yml at v0.20.0 -->

## What's Changed
### Features, fixes, and maintenance
* Add phased local failover demo script by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2309
* Add April 1, 2026 meeting notes by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2316
* ZoneDelegation (3.1/4) feat: Add ipresolver and zones service by @kuritka in https://github.com/k8gb-io/k8gb/pull/2313
* Fix: Helm charts publish to OCI registry by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2319
* ZoneDelegation (3.2/4) feat: k8gb-zone-delegation config map by @kuritka in https://github.com/k8gb-io/k8gb/pull/2322
* feat: add k8gb.io/exposed-hostnames annotation by @rajsinghtech in https://github.com/k8gb-io/k8gb/pull/2285
* ZoneDelegation (3.3/4) feat: Create ZoneDelegation reconciliation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2323
* feat: first blog of k8gb by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2307
* Fix: update blog category to match with mkdocs.yml by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2329
* add 2026-04-15 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2331
* ZoneDelegation (3.3/4) feat: Remove Bootstrap service by @kuritka in https://github.com/k8gb-io/k8gb/pull/2324
* feat: master as part of version selector in docs site by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2291
* ZoneDelegation (3.4/4) feat: Chainsaw tests - existing ZoneDelegation during bootstrap by @kuritka in https://github.com/k8gb-io/k8gb/pull/2325
* feat: Pipeline doesn't rely on init-ingress but service type LoadBalancer by @kuritka in https://github.com/k8gb-io/k8gb/pull/2333
* [Enhancement](Contributing.md): Cosign keyless verification guide by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2200
* feat(docs): splitbrain documentation by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2254
* ZoneDelegation (3.5/4) feat: ZoneDelegation reconciliation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2327
* ZoneDelegation (3.7/4) feat: ApplicationDNSEndpoint to ZoneService refactor by @kuritka in https://github.com/k8gb-io/k8gb/pull/2335
* ZoneDelegation (3.8/4) feat: use ZoneDelegations for authoritative DNS resolution by @kuritka in https://github.com/k8gb-io/k8gb/pull/2338
* ZoneDelegation (3.6/4) feat: chainsaw ZoneDelegation status by @kuritka in https://github.com/k8gb-io/k8gb/pull/2328
* ZoneDelegation (3.9/4) feat: add markedForDeletion to ZoneDelegation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2343
* chore: configure renovate for deploy/edge/deployment.yaml by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2341
* community-meeting-2026-04-29 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2347
* Fixes missed comments in PR #2347 by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2348
* test(DTR): Testing different K8S versions for DTR (incubation) by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2095
* feat: Remove dynamicZones from values.yaml by @kuritka in https://github.com/k8gb-io/k8gb/pull/2354
* Fix: Sync blogs across all versions by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2339
* add 2026-05-13 community meeting agenda / notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2363
* feat: ZoneDelegation (3.13/4): finalizers logic by @kuritka in https://github.com/k8gb-io/k8gb/pull/2365
* Add AI inference resilience demo by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2353
* feat: ZoneDelegation (3.12/4) ZoneDelegation CRD, doFinalize: false as default, Zones validation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2364
* fix: require all services healthy for server health (#2326) by @itsfarhan in https://github.com/k8gb-io/k8gb/pull/2342
* fix: typos and wrong default INFOBLOX_WAPI_PORT in config.go by @immanuwell in https://github.com/k8gb-io/k8gb/pull/2369
* feat: ZoneDelegation (3.11/4) ipresolver  returns status per GlueARecord by @kuritka in https://github.com/k8gb-io/k8gb/pull/2350
* add 2027-05-27 community meeting agenda by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2370
* feat: Zone delegation (3.15/4) finalization/remove zone delegation for Infoblox by @kuritka in https://github.com/k8gb-io/k8gb/pull/2367
* add ai inference demo blog post by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2371
* Fix AI inference blog metadata by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2372
* fix: fail fast on invalid localtargets DNS labels by @immanuwell in https://github.com/k8gb-io/k8gb/pull/2373
* fix: repair broken contributor workflows in local deployment helpers by @immanuwell in https://github.com/k8gb-io/k8gb/pull/2376
* fix: preserve legacy GSLB annotations by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2377
* WIP add 2026-06-10 community meeting agenda by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2380
* fest: TLSRoute support in gateway.networking.k8s.io/v1alpha2 vs gatew… by @aryasoni98 in https://github.com/k8gb-io/k8gb/pull/2282
* feat: Zone delegation (3.16/4) finalization for ExternalDNS by @kuritka in https://github.com/k8gb-io/k8gb/pull/2386
* Extending ZoneDelegation documentation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2387
* add 2026-06-24 community meeting notes by @elohmrow in https://github.com/k8gb-io/k8gb/pull/2391
* RELEASE: v0.20.0 by @kuritka in https://github.com/k8gb-io/k8gb/pull/2394
* Bump CoreDNS CRD Plugin to v0.5.0 by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2405
* feat: unify CRDs by @kuritka in https://github.com/k8gb-io/k8gb/pull/2408
* fix: Skip GSLB reconciliation when ZoneDelegation is removed by @kuritka in https://github.com/k8gb-io/k8gb/pull/2409
* feat: not reconcile immediatelly when error occurs by @kuritka in https://github.com/k8gb-io/k8gb/pull/2412
* refactor: rename CreateZoneDelegation to SaveZoneDelegation by @kuritka in https://github.com/k8gb-io/k8gb/pull/2411
* feat: remove .conf from ZoneDelegation name by @kuritka in https://github.com/k8gb-io/k8gb/pull/2413
* fix: make legacy migration cleanup reliable by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2414
* fix: flaky ip_resolver test by @kuritka in https://github.com/k8gb-io/k8gb/pull/2415
* ci: run Chainsaw for Renovate PRs by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2416
* ci: use GitHub-generated release notes by @ytsarev in https://github.com/k8gb-io/k8gb/pull/2417
### Dependencies
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2308
* chore(deps): update dependency k8gb-io/k8gb to v0.19.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2306
* fix(deps): update module sigs.k8s.io/external-dns to v0.21.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2317
* chore(deps): update dependency go to v1.26.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2320
* chore(deps): update dependency prometheus-community/helm-charts to v29 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2321
* chore(deps): update azure/setup-helm action to v5 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2311
* fix(deps): update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2318
* chore(deps): update otel/opentelemetry-collector docker tag to v0.150.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2315
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2344
* Update dependency kubernetes-sigs/controller-tools to v0.21.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2355
* Update module sigs.k8s.io/controller-runtime to v0.24.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2349
* Update otel/opentelemetry-collector Docker tag to v0.151.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2346
* Update kyverno/action-install-chainsaw action to v0.2.15 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2356
* Update go module directive to v1.26.3 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2358
* Update module github.com/gruntwork-io/terratest to v1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2359
* Update rancher/k3s Docker tag to v1.36.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2314
* Update module sigs.k8s.io/controller-runtime to v0.24.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2362
* Update otel/opentelemetry-collector Docker tag to v0.153.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2361
* Update update k8s version to v1.36.1 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2368
* Update fossa-contrib/fossa-action action to v4 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2384
* Update dependency helm to v4 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2382
* Update otel/opentelemetry-collector Docker tag to v0.154.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2379
* Update update golang version by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2374
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2352
* Update actions/checkout action to v7 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2388
* Update rancher/k3s Docker tag to v1.36.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2392
* Update otel/opentelemetry-collector Docker tag to v0.155.0 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2393
* Update kubernetes monorepo to v0.36.2 by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2332
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2400
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2403
* Update all non-major dependencies by @renovate[bot] in https://github.com/k8gb-io/k8gb/pull/2410

## New Contributors
* @rajsinghtech made their first contribution in https://github.com/k8gb-io/k8gb/pull/2285
* @immanuwell made their first contribution in https://github.com/k8gb-io/k8gb/pull/2369
* @aryasoni98 made their first contribution in https://github.com/k8gb-io/k8gb/pull/2282

**Full Changelog**: https://github.com/k8gb-io/k8gb/compare/v0.19.0...v0.20.0

:rocket:


## [v0.19.0](https://github.com/k8gb-io/k8gb/tree/v0.19.0) (2026-03-22)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.18.1...v0.19.0)

**Closed issues:**

- Switch to vendor neutral OCI registry and repository [\#2195](https://github.com/k8gb-io/k8gb/issues/2195)
- Enhance Token permissions according to recommendations in CLO monitor [\#2194](https://github.com/k8gb-io/k8gb/issues/2194)
- Switch to vendor-neutral API group [\#2180](https://github.com/k8gb-io/k8gb/issues/2180)
- Switch helm repo to OCI [\#1973](https://github.com/k8gb-io/k8gb/issues/1973)
- \(vendor-neutrality\) Ensure k8gb.io has vendor-neutral governance [\#1665](https://github.com/k8gb-io/k8gb/issues/1665)

**Merged pull requests:**

- RELEASE: v0.19.0 [\#2303](https://github.com/k8gb-io/k8gb/pull/2303) ([ytsarev](https://github.com/ytsarev))
- ci: tighten workflow token permissions [\#2300](https://github.com/k8gb-io/k8gb/pull/2300) ([ytsarev](https://github.com/ytsarev))
- ci: remove trivy workflows [\#2299](https://github.com/k8gb-io/k8gb/pull/2299) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2298](https://github.com/k8gb-io/k8gb/pull/2298) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump google.golang.org/grpc from 1.79.2 to 1.79.3 [\#2297](https://github.com/k8gb-io/k8gb/pull/2297) ([dependabot[bot]](https://github.com/apps/dependabot))
- chore\(deps\): update all non-major dependencies [\#2295](https://github.com/k8gb-io/k8gb/pull/2295) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2290](https://github.com/k8gb-io/k8gb/pull/2290) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump coredns plugin to latest v0.4.0 release [\#2289](https://github.com/k8gb-io/k8gb/pull/2289) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update docker/build-push-action action to v7 [\#2288](https://github.com/k8gb-io/k8gb/pull/2288) ([renovate[bot]](https://github.com/apps/renovate))
- add 2026-03-18 community meeting agenda and notes [\#2287](https://github.com/k8gb-io/k8gb/pull/2287) ([elohmrow](https://github.com/elohmrow))
- fix\(deps\): update kubernetes monorepo to v0.35.3 [\#2286](https://github.com/k8gb-io/k8gb/pull/2286) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2284](https://github.com/k8gb-io/k8gb/pull/2284) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add Millennium bcp case study [\#2280](https://github.com/k8gb-io/k8gb/pull/2280) ([ytsarev](https://github.com/ytsarev))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.23.3 [\#2279](https://github.com/k8gb-io/k8gb/pull/2279) ([renovate[bot]](https://github.com/apps/renovate))
- March 4 community meeting agenda [\#2278](https://github.com/k8gb-io/k8gb/pull/2278) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update docker/login-action action to v4 [\#2277](https://github.com/k8gb-io/k8gb/pull/2277) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(images\): switch runtime-facing image refs to registry.k8gb.io [\#2276](https://github.com/k8gb-io/k8gb/pull/2276) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.148.0 [\#2275](https://github.com/k8gb-io/k8gb/pull/2275) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to b1bff81 [\#2274](https://github.com/k8gb-io/k8gb/pull/2274) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update sigstore/cosign-installer digest to ba7bc0a [\#2273](https://github.com/k8gb-io/k8gb/pull/2273) ([renovate[bot]](https://github.com/apps/renovate))
- DynamicZones \(4/4\): documentation and usage guide [\#2272](https://github.com/k8gb-io/k8gb/pull/2272) ([kuritka](https://github.com/kuritka))
- DynamicZones \(2/4\): add Helm chart integration and installation support [\#2271](https://github.com/k8gb-io/k8gb/pull/2271) ([kuritka](https://github.com/kuritka))
- DynamicZones \(1/4\): introduce API, CRD and type registration [\#2270](https://github.com/k8gb-io/k8gb/pull/2270) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update actions/upload-artifact action to v7 [\#2268](https://github.com/k8gb-io/k8gb/pull/2268) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2267](https://github.com/k8gb-io/k8gb/pull/2267) ([github-actions[bot]](https://github.com/apps/github-actions))
- docs: prevent prerelease tags from publishing to gh-pages [\#2266](https://github.com/k8gb-io/k8gb/pull/2266) ([ytsarev](https://github.com/ytsarev))
- Add Bradley to chart metadata [\#2265](https://github.com/k8gb-io/k8gb/pull/2265) ([ytsarev](https://github.com/ytsarev))
- release: move container release, cosign, and slsa to GHCR [\#2264](https://github.com/k8gb-io/k8gb/pull/2264) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.18.1 [\#2263](https://github.com/k8gb-io/k8gb/pull/2263) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#2262](https://github.com/k8gb-io/k8gb/pull/2262) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update goreleaser/goreleaser-action action to v7 [\#2261](https://github.com/k8gb-io/k8gb/pull/2261) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2260](https://github.com/k8gb-io/k8gb/pull/2260) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update benc-uk/workflow-dispatch digest to 7a02764 [\#2258](https://github.com/k8gb-io/k8gb/pull/2258) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.56.0 [\#2243](https://github.com/k8gb-io/k8gb/pull/2243) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency go to v1.26.1 [\#2238](https://github.com/k8gb-io/k8gb/pull/2238) ([renovate[bot]](https://github.com/apps/renovate))
- Feat: OCI Registry and Cosign signing in separate workflow file [\#2237](https://github.com/k8gb-io/k8gb/pull/2237) ([itsfarhan](https://github.com/itsfarhan))
- fix\(deps\): update all non-major dependencies [\#2233](https://github.com/k8gb-io/k8gb/pull/2233) ([renovate[bot]](https://github.com/apps/renovate))
- Switch to vendor‑neutral API group k8gb.io with on‑the‑fly user controlled migration [\#2203](https://github.com/k8gb-io/k8gb/pull/2203) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update rancher/k3s docker tag to v1.35.2 [\#1678](https://github.com/k8gb-io/k8gb/pull/1678) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.18.1](https://github.com/k8gb-io/k8gb/tree/v0.18.1) (2026-02-21)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.18.0...v0.18.1)

**Closed issues:**

- 2026 Project Lead Election [\#2210](https://github.com/k8gb-io/k8gb/issues/2210)
- Release v0.18.0 [\#2175](https://github.com/k8gb-io/k8gb/issues/2175)
- Add versioning to k8gb.io documentation [\#794](https://github.com/k8gb-io/k8gb/issues/794)

**Merged pull requests:**

- RELEASE: v0.18.1 [\#2259](https://github.com/k8gb-io/k8gb/pull/2259) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2257](https://github.com/k8gb-io/k8gb/pull/2257) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump coredns-plugin to include latest security fixes [\#2256](https://github.com/k8gb-io/k8gb/pull/2256) ([ytsarev](https://github.com/ytsarev))
- fix\(docs\): restore mkdocs.yml between mike tag checkouts [\#2253](https://github.com/k8gb-io/k8gb/pull/2253) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2252](https://github.com/k8gb-io/k8gb/pull/2252) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update github/codeql-action digest to 89a39a4 [\#2251](https://github.com/k8gb-io/k8gb/pull/2251) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(docs\): ensure mike provider for legacy docs tags [\#2250](https://github.com/k8gb-io/k8gb/pull/2250) ([ytsarev](https://github.com/ytsarev))
- Fix: K8gb site banner fix [\#2249](https://github.com/k8gb-io/k8gb/pull/2249) ([itsfarhan](https://github.com/itsfarhan))
- update governance with information on 2025-2026 project lead election [\#2248](https://github.com/k8gb-io/k8gb/pull/2248) ([elohmrow](https://github.com/elohmrow))
- add 2026-02-18 community meeting notes [\#2247](https://github.com/k8gb-io/k8gb/pull/2247) ([elohmrow](https://github.com/elohmrow))
- fix\(docs\): deploy mike docs on master for latest 3 tags [\#2246](https://github.com/k8gb-io/k8gb/pull/2246) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.146.1 [\#2245](https://github.com/k8gb-io/k8gb/pull/2245) ([renovate[bot]](https://github.com/apps/renovate))
- ci: centralize k3d version in workflow env and use the latest one [\#2244](https://github.com/k8gb-io/k8gb/pull/2244) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update dependency kubernetes-sigs/controller-tools to v0.20.1 [\#2242](https://github.com/k8gb-io/k8gb/pull/2242) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 9e907b5 [\#2241](https://github.com/k8gb-io/k8gb/pull/2241) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update aquasecurity/trivy-action action to v0.34.0 [\#2240](https://github.com/k8gb-io/k8gb/pull/2240) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update kubernetes packages to v0.35.1 [\#2239](https://github.com/k8gb-io/k8gb/pull/2239) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.18.0 [\#2235](https://github.com/k8gb-io/k8gb/pull/2235) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#2234](https://github.com/k8gb-io/k8gb/pull/2234) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add meeting notes for Feb 4, 2026 [\#2213](https://github.com/k8gb-io/k8gb/pull/2213) ([ytsarev](https://github.com/ytsarev))
- \[Enhancement\]: Added versioning to Mkdocs [\#2178](https://github.com/k8gb-io/k8gb/pull/2178) ([itsfarhan](https://github.com/itsfarhan))



## [v0.18.0](https://github.com/k8gb-io/k8gb/tree/v0.18.0) (2026-02-07)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.17.0...v0.18.0)

**Implemented enhancements:**

- k8s version matrix [\#1044](https://github.com/k8gb-io/k8gb/issues/1044)
- TCP support [\#1033](https://github.com/k8gb-io/k8gb/issues/1033)
- Add annotation containing weights for ingress [\#933](https://github.com/k8gb-io/k8gb/issues/933)
- Extend pipelines with trivy action [\#621](https://github.com/k8gb-io/k8gb/issues/621)

**Fixed bugs:**

- \[BUG\] GSLB is not reconciled when ingress already exists [\#1886](https://github.com/k8gb-io/k8gb/issues/1886)
- GSLB name reverted after change [\#1875](https://github.com/k8gb-io/k8gb/issues/1875)
- k8gb incorrectly updates Nameserver A record TTL when multiple GSLB objects exist with different TTLs [\#1837](https://github.com/k8gb-io/k8gb/issues/1837)
- Updating incorrect Ingress annotation value does not update Gslb [\#1765](https://github.com/k8gb-io/k8gb/issues/1765)

**Closed issues:**

- k8gb reports healthy service even after scaling deployment to zero [\#2216](https://github.com/k8gb-io/k8gb/issues/2216)
- \[Feat\] New metric for healthy local records [\#2197](https://github.com/k8gb-io/k8gb/issues/2197)
- GSLB reconciliation should not fail on hostnames outside delegated zones in referenced resources [\#2183](https://github.com/k8gb-io/k8gb/issues/2183)
- OCI Helm publish fails post release [\#2150](https://github.com/k8gb-io/k8gb/issues/2150)
- Add Cosign signing to Helm charts for supply chain security [\#2142](https://github.com/k8gb-io/k8gb/issues/2142)
- Support external CoreDNS \(outside Kubernetes cluster\) [\#2097](https://github.com/k8gb-io/k8gb/issues/2097)
- In cluster DNS issue [\#2022](https://github.com/k8gb-io/k8gb/issues/2022)
- 0.15.0-rc2 Istio support broken, k8gb startup tries to read ingress IP instead of Istio's Ingress Gateway SVC IP [\#1954](https://github.com/k8gb-io/k8gb/issues/1954)
- \[Documentation\] \[Testing\] Describe how k8gb handles rollback procedures. [\#1908](https://github.com/k8gb-io/k8gb/issues/1908)
- \[Documentation\] How can a rollout or rollback fail? Describe any impact to already running workloads. [\#1907](https://github.com/k8gb-io/k8gb/issues/1907)
- K8gb does not work with cert-manager for automated cert-renewal [\#1872](https://github.com/k8gb-io/k8gb/issues/1872)
- Infoblox provider creates glueA with ttl 1 hour [\#1863](https://github.com/k8gb-io/k8gb/issues/1863)
- Add a Blog [\#1644](https://github.com/k8gb-io/k8gb/issues/1644)
- Expand renovate to more codebase containing versions [\#1323](https://github.com/k8gb-io/k8gb/issues/1323)
- Create security self-assessment.md of k8gb and contribute it to CNCF Tag security [\#1322](https://github.com/k8gb-io/k8gb/issues/1322)
- Cluster can't return own entries [\#1312](https://github.com/k8gb-io/k8gb/issues/1312)
- HA of k8gb service - questions [\#1035](https://github.com/k8gb-io/k8gb/issues/1035)
- Helm Chart: imagePullSecrets is array of key/value pairs in ServiceAccount but an array of strings in schema definition [\#1027](https://github.com/k8gb-io/k8gb/issues/1027)
- Document the usage of NGINX\_INGRESS\_VALUES\_PATH in the contributors documentation [\#971](https://github.com/k8gb-io/k8gb/issues/971)
- Add support for Gateway API [\#954](https://github.com/k8gb-io/k8gb/issues/954)
- Recursive DNS support? [\#945](https://github.com/k8gb-io/k8gb/issues/945)

**Merged pull requests:**

- RELEASE: v0.18.0 [\#2232](https://github.com/k8gb-io/k8gb/pull/2232) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2231](https://github.com/k8gb-io/k8gb/pull/2231) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#2230](https://github.com/k8gb-io/k8gb/pull/2230) ([github-actions[bot]](https://github.com/apps/github-actions))
- Use Scarf gateway image repos and keep local test deploys working [\#2229](https://github.com/k8gb-io/k8gb/pull/2229) ([ytsarev](https://github.com/ytsarev))
- Remove outdated workaround [\#2228](https://github.com/k8gb-io/k8gb/pull/2228) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2227](https://github.com/k8gb-io/k8gb/pull/2227) ([github-actions[bot]](https://github.com/apps/github-actions))
- fix\(trivy\): Fixing build.yml to upload same categories as security-scan.yml [\#2226](https://github.com/k8gb-io/k8gb/pull/2226) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): update github/codeql-action digest to 45cbd0c [\#2225](https://github.com/k8gb-io/k8gb/pull/2225) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.145.0 [\#2223](https://github.com/k8gb-io/k8gb/pull/2223) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2221](https://github.com/k8gb-io/k8gb/pull/2221) ([renovate[bot]](https://github.com/apps/renovate))
- address governance feedback: provide information on when and where community meetings are held [\#2220](https://github.com/k8gb-io/k8gb/pull/2220) ([elohmrow](https://github.com/elohmrow))
- Switch to the latest coredns plugin release [\#2218](https://github.com/k8gb-io/k8gb/pull/2218) ([ytsarev](https://github.com/ytsarev))
- Deprecate terrascan workflow [\#2217](https://github.com/k8gb-io/k8gb/pull/2217) ([ytsarev](https://github.com/ytsarev))
- fix\(trivy\): Table output modification in Trivy [\#2215](https://github.com/k8gb-io/k8gb/pull/2215) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): update dependency go to v1.25.7 - autoclosed [\#2214](https://github.com/k8gb-io/k8gb/pull/2214) ([renovate[bot]](https://github.com/apps/renovate))
- Modify @ytsarev's affiliation in CODEOWNERS [\#2212](https://github.com/k8gb-io/k8gb/pull/2212) ([ytsarev](https://github.com/ytsarev))
- Add Governance link to CONTRIBUTING.md [\#2211](https://github.com/k8gb-io/k8gb/pull/2211) ([joshgav](https://github.com/joshgav))
- chore\(deps\): pin aquasecurity/trivy-action action to b6643a2 [\#2209](https://github.com/k8gb-io/k8gb/pull/2209) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update all non-major dependencies [\#2208](https://github.com/k8gb-io/k8gb/pull/2208) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 6bc82e0 [\#2207](https://github.com/k8gb-io/k8gb/pull/2207) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(trivy\): Fixed security-scan.yml file [\#2206](https://github.com/k8gb-io/k8gb/pull/2206) ([itsfarhan](https://github.com/itsfarhan))
- \[feat metrics\] Add new k8gb\_gslb\_healthy\_local\_records prom metrics [\#2204](https://github.com/k8gb-io/k8gb/pull/2204) ([Piroddi](https://github.com/Piroddi))
- fix\(trivy\): remove inconsistent spaces [\#2202](https://github.com/k8gb-io/k8gb/pull/2202) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): update all non-major dependencies [\#2201](https://github.com/k8gb-io/k8gb/pull/2201) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(trivy\): skipping irrelevant dirs in trivy scan [\#2199](https://github.com/k8gb-io/k8gb/pull/2199) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): pin dependencies [\#2198](https://github.com/k8gb-io/k8gb/pull/2198) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2196](https://github.com/k8gb-io/k8gb/pull/2196) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2193](https://github.com/k8gb-io/k8gb/pull/2193) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.23.1 [\#2192](https://github.com/k8gb-io/k8gb/pull/2192) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner action to v2.14.1 [\#2191](https://github.com/k8gb-io/k8gb/pull/2191) ([renovate[bot]](https://github.com/apps/renovate))
- Add scarf.sh pixel to README [\#2190](https://github.com/k8gb-io/k8gb/pull/2190) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update all non-major dependencies [\#2189](https://github.com/k8gb-io/k8gb/pull/2189) ([renovate[bot]](https://github.com/apps/renovate))
- add guidance on project lead and how they are chosen [\#2188](https://github.com/k8gb-io/k8gb/pull/2188) ([elohmrow](https://github.com/elohmrow))
- Update Helm Docs [\#2187](https://github.com/k8gb-io/k8gb/pull/2187) ([github-actions[bot]](https://github.com/apps/github-actions))
- fix\(deps\): update all non-major dependencies [\#2186](https://github.com/k8gb-io/k8gb/pull/2186) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.144.0 [\#2185](https://github.com/k8gb-io/k8gb/pull/2185) ([renovate[bot]](https://github.com/apps/renovate))
- feat\(gslb\): Add support to filter out non delegated zones [\#2184](https://github.com/k8gb-io/k8gb/pull/2184) ([Piroddi](https://github.com/Piroddi))
- chore\(deps\): update all non-major dependencies [\#2182](https://github.com/k8gb-io/k8gb/pull/2182) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.23.0 [\#2181](https://github.com/k8gb-io/k8gb/pull/2181) ([renovate[bot]](https://github.com/apps/renovate))
- feat\(security\): Implemented Trivy [\#2179](https://github.com/k8gb-io/k8gb/pull/2179) ([itsfarhan](https://github.com/itsfarhan))
- fix\(deps\): update all non-major dependencies [\#2177](https://github.com/k8gb-io/k8gb/pull/2177) ([renovate[bot]](https://github.com/apps/renovate))
- add 2026-01-21 community agenda [\#2176](https://github.com/k8gb-io/k8gb/pull/2176) ([elohmrow](https://github.com/elohmrow))
- chore\(deps\): update dependency go to v1.25.6 [\#2173](https://github.com/k8gb-io/k8gb/pull/2173) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency grafana/helm-charts to v10.5.8 [\#2172](https://github.com/k8gb-io/k8gb/pull/2172) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update sigstore/cosign-installer digest to 430b6a7 [\#2171](https://github.com/k8gb-io/k8gb/pull/2171) ([renovate[bot]](https://github.com/apps/renovate))
- Add Bradley to CODEOWNERS [\#2170](https://github.com/k8gb-io/k8gb/pull/2170) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update all non-major dependencies [\#2169](https://github.com/k8gb-io/k8gb/pull/2169) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.55.0 [\#2168](https://github.com/k8gb-io/k8gb/pull/2168) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2167](https://github.com/k8gb-io/k8gb/pull/2167) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2166](https://github.com/k8gb-io/k8gb/pull/2166) ([renovate[bot]](https://github.com/apps/renovate))
- Add KubeCon NA 2025 Atlanta Lightning Talk to Presentations [\#2165](https://github.com/k8gb-io/k8gb/pull/2165) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2164](https://github.com/k8gb-io/k8gb/pull/2164) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update dependency prometheus-community/helm-charts to v28.3.0 [\#2163](https://github.com/k8gb-io/k8gb/pull/2163) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update all non-major dependencies [\#2162](https://github.com/k8gb-io/k8gb/pull/2162) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2161](https://github.com/k8gb-io/k8gb/pull/2161) ([github-actions[bot]](https://github.com/apps/github-actions))
- \[Documentation\]\[Testing\]\(DTR\): Documented rollback procedures for latest release versions [\#2160](https://github.com/k8gb-io/k8gb/pull/2160) ([itsfarhan](https://github.com/itsfarhan))
- add 2026-01-07 community meeting agenda [\#2159](https://github.com/k8gb-io/k8gb/pull/2159) ([elohmrow](https://github.com/elohmrow))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.143.1 [\#2157](https://github.com/k8gb-io/k8gb/pull/2157) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2156](https://github.com/k8gb-io/k8gb/pull/2156) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency prometheus-community/helm-charts to v28 [\#2155](https://github.com/k8gb-io/k8gb/pull/2155) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency grafana/helm-charts to v10.4.3 [\#2154](https://github.com/k8gb-io/k8gb/pull/2154) ([renovate[bot]](https://github.com/apps/renovate))
- Fix \(Blog\): mobile version fixed for k8gb blog site [\#2153](https://github.com/k8gb-io/k8gb/pull/2153) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.17.0 [\#2151](https://github.com/k8gb-io/k8gb/pull/2151) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#2149](https://github.com/k8gb-io/k8gb/pull/2149) ([github-actions[bot]](https://github.com/apps/github-actions))
- fix\(deps\): update module github.com/go-playground/validator/v10 to v10.30.1 [\#2148](https://github.com/k8gb-io/k8gb/pull/2148) ([renovate[bot]](https://github.com/apps/renovate))
- \[Enhancement\]: adding Cosign signing to the OCI charts [\#2144](https://github.com/k8gb-io/k8gb/pull/2144) ([itsfarhan](https://github.com/itsfarhan))
- fix\(deps\): update kubernetes packages to v0.35.0 [\#2132](https://github.com/k8gb-io/k8gb/pull/2132) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.17.0](https://github.com/k8gb-io/k8gb/tree/v0.17.0) (2025-12-24)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.16.0...v0.17.0)

**Closed issues:**

- Release v0.16.0 [\#1992](https://github.com/k8gb-io/k8gb/issues/1992)
- Unable to connect to CoreDNS instances when running local tutorial [\#1830](https://github.com/k8gb-io/k8gb/issues/1830)
- Add initial values for metrics [\#715](https://github.com/k8gb-io/k8gb/issues/715)

**Merged pull requests:**

- fix\(release\): enable buildx attestation support for multi-arch images [\#2147](https://github.com/k8gb-io/k8gb/pull/2147) ([ytsarev](https://github.com/ytsarev))
- RELEASE: v0.17.0 [\#2146](https://github.com/k8gb-io/k8gb/pull/2146) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2145](https://github.com/k8gb-io/k8gb/pull/2145) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update dependency kubernetes-sigs/controller-tools to v0.20.0 [\#2143](https://github.com/k8gb-io/k8gb/pull/2143) ([renovate[bot]](https://github.com/apps/renovate))
- feat: K8GB Blog [\#2141](https://github.com/k8gb-io/k8gb/pull/2141) ([itsfarhan](https://github.com/itsfarhan))
- Add Community Meeting Agenda as Markdown [\#2140](https://github.com/k8gb-io/k8gb/pull/2140) ([elohmrow](https://github.com/elohmrow))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.142.0 [\#2139](https://github.com/k8gb-io/k8gb/pull/2139) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2136](https://github.com/k8gb-io/k8gb/pull/2136) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update actions/upload-artifact action to v6 [\#2134](https://github.com/k8gb-io/k8gb/pull/2134) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request action to v8 [\#2131](https://github.com/k8gb-io/k8gb/pull/2131) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update kyverno/action-install-chainsaw action to v0.2.14 [\#2130](https://github.com/k8gb-io/k8gb/pull/2130) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update terraform kubernetes to v3 [\#2129](https://github.com/k8gb-io/k8gb/pull/2129) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency go to v1.25.5 [\#2128](https://github.com/k8gb-io/k8gb/pull/2128) ([renovate[bot]](https://github.com/apps/renovate))
- add LB Service to ResourceRef docs [\#2126](https://github.com/k8gb-io/k8gb/pull/2126) ([abaguas](https://github.com/abaguas))
- Introduce support for IPv4 addresses in dual-stack setups [\#2125](https://github.com/k8gb-io/k8gb/pull/2125) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#2124](https://github.com/k8gb-io/k8gb/pull/2124) ([github-actions[bot]](https://github.com/apps/github-actions))
- Initialize Prometheus metrics with zero values at startup [\#2123](https://github.com/k8gb-io/k8gb/pull/2123) ([angelbarrera92](https://github.com/angelbarrera92))
- chore\(deps\): update actions/checkout action to v6 [\#2122](https://github.com/k8gb-io/k8gb/pull/2122) ([renovate[bot]](https://github.com/apps/renovate))
- Document GatewayAPI integration, and include it in local setup [\#2119](https://github.com/k8gb-io/k8gb/pull/2119) ([abaguas](https://github.com/abaguas))
- Add support for GatewayAPI's TLSRoute [\#2118](https://github.com/k8gb-io/k8gb/pull/2118) ([abaguas](https://github.com/abaguas))
- Add support for GatewayAPI's UDPRoute [\#2117](https://github.com/k8gb-io/k8gb/pull/2117) ([abaguas](https://github.com/abaguas))
- Add support for GatewayAPI's TCPRoute [\#2116](https://github.com/k8gb-io/k8gb/pull/2116) ([abaguas](https://github.com/abaguas))
- fix\(deps\): update module sigs.k8s.io/external-dns to v0.20.0 [\#2115](https://github.com/k8gb-io/k8gb/pull/2115) ([renovate[bot]](https://github.com/apps/renovate))
- Add support for GatewayAPI's HTTPRoute and GRPCRoute [\#2114](https://github.com/k8gb-io/k8gb/pull/2114) ([abaguas](https://github.com/abaguas))
- fix\(deps\): update kubernetes packages to v0.34.2 [\#2112](https://github.com/k8gb-io/k8gb/pull/2112) ([renovate[bot]](https://github.com/apps/renovate))
- Add VERSION fallback in Makefile [\#2111](https://github.com/k8gb-io/k8gb/pull/2111) ([WesleyKlop](https://github.com/WesleyKlop))
- Fix Prometheus and Grafana exposure [\#2109](https://github.com/k8gb-io/k8gb/pull/2109) ([abaguas](https://github.com/abaguas))
- Fix go-releaser installation [\#2108](https://github.com/k8gb-io/k8gb/pull/2108) ([abaguas](https://github.com/abaguas))
- fix\(docs\): added more rollback procedures [\#2105](https://github.com/k8gb-io/k8gb/pull/2105) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): update golangci/golangci-lint-action action to v9 [\#2104](https://github.com/k8gb-io/k8gb/pull/2104) ([renovate[bot]](https://github.com/apps/renovate))
- fix: geodatafilepath and geodatafield are lowercase in coredns [\#2103](https://github.com/k8gb-io/k8gb/pull/2103) ([actionjax](https://github.com/actionjax))
- Bump goreleaser to v2.12.7 [\#2101](https://github.com/k8gb-io/k8gb/pull/2101) ([k0da](https://github.com/k0da))
- Update README and website with new talks and publications [\#2096](https://github.com/k8gb-io/k8gb/pull/2096) ([ytsarev](https://github.com/ytsarev))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.54.0 [\#2094](https://github.com/k8gb-io/k8gb/pull/2094) ([renovate[bot]](https://github.com/apps/renovate))
- Update chart README template for helm-docs [\#2093](https://github.com/k8gb-io/k8gb/pull/2093) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update actions/upload-artifact action to v5 [\#2091](https://github.com/k8gb-io/k8gb/pull/2091) ([renovate[bot]](https://github.com/apps/renovate))
- test\(DTR\): Rollback procedures documentation [\#2090](https://github.com/k8gb-io/k8gb/pull/2090) ([itsfarhan](https://github.com/itsfarhan))
- feat: OCI Registry support fix [\#2089](https://github.com/k8gb-io/k8gb/pull/2089) ([itsfarhan](https://github.com/itsfarhan))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.141.0 [\#2088](https://github.com/k8gb-io/k8gb/pull/2088) ([renovate[bot]](https://github.com/apps/renovate))
- Temporary disable OCI publish to unblock release [\#2087](https://github.com/k8gb-io/k8gb/pull/2087) ([ytsarev](https://github.com/ytsarev))
- fix\(deps\): update all non-major dependencies [\#2086](https://github.com/k8gb-io/k8gb/pull/2086) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.16.0 [\#2085](https://github.com/k8gb-io/k8gb/pull/2085) ([renovate[bot]](https://github.com/apps/renovate))
- Fix OCI helm publish, enable workflow\_dispatch for manual trigger [\#2084](https://github.com/k8gb-io/k8gb/pull/2084) ([ytsarev](https://github.com/ytsarev))
- Update Offline Changelog [\#2083](https://github.com/k8gb-io/k8gb/pull/2083) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#2081](https://github.com/k8gb-io/k8gb/pull/2081) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update dependency go to v1.25.4 [\#2079](https://github.com/k8gb-io/k8gb/pull/2079) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.22.4 [\#2041](https://github.com/k8gb-io/k8gb/pull/2041) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(docs\): fix dig commands for each CoreDNS instance in local tutorial [\#1832](https://github.com/k8gb-io/k8gb/pull/1832) ([mattwelke](https://github.com/mattwelke))



## [v0.16.0](https://github.com/k8gb-io/k8gb/tree/v0.16.0) (2025-10-20)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0...v0.16.0)

**Implemented enhancements:**

- Switch to upstream external-dns [\#1744](https://github.com/k8gb-io/k8gb/issues/1744)
- Support Service of type LoadBalancer to enable global load balancing on L4  [\#147](https://github.com/k8gb-io/k8gb/issues/147)
- Add support for public clouds [\#53](https://github.com/k8gb-io/k8gb/issues/53)

**Closed issues:**

- deploy-full-local-setup failed because of istio/gateway [\#2037](https://github.com/k8gb-io/k8gb/issues/2037)
- Cant seem to get any A records returned [\#2024](https://github.com/k8gb-io/k8gb/issues/2024)
- Unable to update k8s\_crd coredns plugin configs in Helm chart [\#2015](https://github.com/k8gb-io/k8gb/issues/2015)
- \[Documentation\] Document how dynamic geo tags works [\#1967](https://github.com/k8gb-io/k8gb/issues/1967)
- Revamp website [\#1778](https://github.com/k8gb-io/k8gb/issues/1778)
- K8GB for the service of Type ExternalName/Loadbalancer [\#1212](https://github.com/k8gb-io/k8gb/issues/1212)
- bump coredns helm chart dependency to get support for imagePullSecrets [\#1028](https://github.com/k8gb-io/k8gb/issues/1028)
- Deployment configuration for geotags [\#720](https://github.com/k8gb-io/k8gb/issues/720)

**Merged pull requests:**

- RELEASE: v0.16.0 [\#2082](https://github.com/k8gb-io/k8gb/pull/2082) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update all non-major dependencies [\#2080](https://github.com/k8gb-io/k8gb/pull/2080) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update all non-major dependencies [\#2078](https://github.com/k8gb-io/k8gb/pull/2078) ([renovate[bot]](https://github.com/apps/renovate))
- General docu improvements [\#2077](https://github.com/k8gb-io/k8gb/pull/2077) ([elohmrow](https://github.com/elohmrow))
- Update Helm Docs [\#2076](https://github.com/k8gb-io/k8gb/pull/2076) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update all non-major dependencies [\#2075](https://github.com/k8gb-io/k8gb/pull/2075) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency go to v1.25.2 [\#2074](https://github.com/k8gb-io/k8gb/pull/2074) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action action to v4 [\#2073](https://github.com/k8gb-io/k8gb/pull/2073) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.137.0 [\#2072](https://github.com/k8gb-io/k8gb/pull/2072) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2071](https://github.com/k8gb-io/k8gb/pull/2071) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2070](https://github.com/k8gb-io/k8gb/pull/2070) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update CONTRIBUTING.md fix cosign 404 [\#2069](https://github.com/k8gb-io/k8gb/pull/2069) ([elohmrow](https://github.com/elohmrow))
- Update README.md add star badge [\#2068](https://github.com/k8gb-io/k8gb/pull/2068) ([elohmrow](https://github.com/elohmrow))
- fix\(log\): correct grammar and clarity in log messages [\#2067](https://github.com/k8gb-io/k8gb/pull/2067) ([pamelia](https://github.com/pamelia))
- Fix context propagation in GSLB reconciliation loop [\#2066](https://github.com/k8gb-io/k8gb/pull/2066) ([pamelia](https://github.com/pamelia))
- Document and test GCP Cloud DNS Provider Integration for K8GB [\#2065](https://github.com/k8gb-io/k8gb/pull/2065) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#2064](https://github.com/k8gb-io/k8gb/pull/2064) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.136.0 [\#2063](https://github.com/k8gb-io/k8gb/pull/2063) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.51.0 [\#2062](https://github.com/k8gb-io/k8gb/pull/2062) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update all non-major dependencies [\#2061](https://github.com/k8gb-io/k8gb/pull/2061) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency grafana/helm-charts to v10 [\#2060](https://github.com/k8gb-io/k8gb/pull/2060) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#2059](https://github.com/k8gb-io/k8gb/pull/2059) ([renovate[bot]](https://github.com/apps/renovate))
- Fix missing DNS endpoint CRD causing Infoblox integration failures [\#2058](https://github.com/k8gb-io/k8gb/pull/2058) ([sudhamshk](https://github.com/sudhamshk))
- Update all non-major dependencies [\#2057](https://github.com/k8gb-io/k8gb/pull/2057) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2056](https://github.com/k8gb-io/k8gb/pull/2056) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update all non-major dependencies [\#2055](https://github.com/k8gb-io/k8gb/pull/2055) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2054](https://github.com/k8gb-io/k8gb/pull/2054) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update actions/setup-python action to v6 [\#2053](https://github.com/k8gb-io/k8gb/pull/2053) ([renovate[bot]](https://github.com/apps/renovate))
- Update actions/setup-go action to v6 [\#2052](https://github.com/k8gb-io/k8gb/pull/2052) ([renovate[bot]](https://github.com/apps/renovate))
- Update otel/opentelemetry-collector Docker tag to v0.135.0 [\#2051](https://github.com/k8gb-io/k8gb/pull/2051) ([renovate[bot]](https://github.com/apps/renovate))
- Update dependency go to v1.25.1 [\#2050](https://github.com/k8gb-io/k8gb/pull/2050) ([renovate[bot]](https://github.com/apps/renovate))
- Update module sigs.k8s.io/external-dns to v0.19.0 [\#2049](https://github.com/k8gb-io/k8gb/pull/2049) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2048](https://github.com/k8gb-io/k8gb/pull/2048) ([github-actions[bot]](https://github.com/apps/github-actions))
- Move RFC2136 configuration to external-dns's upstream chart [\#2047](https://github.com/k8gb-io/k8gb/pull/2047) ([abaguas](https://github.com/abaguas))
- Move Azure DNS configuration to external-dns's upstream chart [\#2046](https://github.com/k8gb-io/k8gb/pull/2046) ([abaguas](https://github.com/abaguas))
- Move Cloudflare configuration to external-dns [\#2045](https://github.com/k8gb-io/k8gb/pull/2045) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#2044](https://github.com/k8gb-io/k8gb/pull/2044) ([github-actions[bot]](https://github.com/apps/github-actions))
- Deprecate configuration of GSLB resources via annotations [\#2043](https://github.com/k8gb-io/k8gb/pull/2043) ([abaguas](https://github.com/abaguas))
- Move NS1 configuration to external-dns [\#2042](https://github.com/k8gb-io/k8gb/pull/2042) ([abaguas](https://github.com/abaguas))
- Update dependency kubernetes-sigs/controller-tools to v0.19.0 [\#2040](https://github.com/k8gb-io/k8gb/pull/2040) ([renovate[bot]](https://github.com/apps/renovate))
- Replicate basic\_app\_test in chainsaw [\#2038](https://github.com/k8gb-io/k8gb/pull/2038) ([abaguas](https://github.com/abaguas))
- Add architecture diagrams to Crossplane example [\#2036](https://github.com/k8gb-io/k8gb/pull/2036) ([ytsarev](https://github.com/ytsarev))
- Add KCD Czech & Slovak and Cloud Native Rejekts talks [\#2035](https://github.com/k8gb-io/k8gb/pull/2035) ([ytsarev](https://github.com/ytsarev))
- Address CNCF TAG Security and Compliance feedback on self-assessment [\#2034](https://github.com/k8gb-io/k8gb/pull/2034) ([ytsarev](https://github.com/ytsarev))
- Update kyverno/action-install-chainsaw action to v0.2.13 [\#2033](https://github.com/k8gb-io/k8gb/pull/2033) ([renovate[bot]](https://github.com/apps/renovate))
- Allow duplicit values in EXT\_GSLB\_CLUSTER\_GEOTAGS [\#2032](https://github.com/k8gb-io/k8gb/pull/2032) ([kuritka](https://github.com/kuritka))
- remove failover playground terratest [\#2031](https://github.com/k8gb-io/k8gb/pull/2031) ([abaguas](https://github.com/abaguas))
- Refactor namespace initialization in Chainsaw [\#2030](https://github.com/k8gb-io/k8gb/pull/2030) ([abaguas](https://github.com/abaguas))
- Add LoadBalancer Service support via hostname annotation for LB service [\#2029](https://github.com/k8gb-io/k8gb/pull/2029) ([sudhamshk](https://github.com/sudhamshk))
- Update module go.uber.org/mock to v0.6.0 [\#2028](https://github.com/k8gb-io/k8gb/pull/2028) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#2026](https://github.com/k8gb-io/k8gb/pull/2026) ([github-actions[bot]](https://github.com/apps/github-actions))
- fix\(deps\): update kubernetes packages to v0.34.1 [\#2025](https://github.com/k8gb-io/k8gb/pull/2025) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update terraform terraform-aws-modules/iam/aws to v6 [\#2023](https://github.com/k8gb-io/k8gb/pull/2023) ([renovate[bot]](https://github.com/apps/renovate))
- Add mkdocs-simple-hooks plugin to fix README links in documentation [\#2021](https://github.com/k8gb-io/k8gb/pull/2021) ([ytsarev](https://github.com/ytsarev))
- Update actions/checkout action to v5 [\#2020](https://github.com/k8gb-io/k8gb/pull/2020) ([renovate[bot]](https://github.com/apps/renovate))
- Added helm OCI registry support [\#2019](https://github.com/k8gb-io/k8gb/pull/2019) ([itsfarhan](https://github.com/itsfarhan))
- Update dependency go to v1.25.0 [\#2018](https://github.com/k8gb-io/k8gb/pull/2018) ([renovate[bot]](https://github.com/apps/renovate))
- Add helm support for geo data fields in coredns cm [\#2017](https://github.com/k8gb-io/k8gb/pull/2017) ([Piroddi](https://github.com/Piroddi))
- Update Helm Docs [\#2016](https://github.com/k8gb-io/k8gb/pull/2016) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add envio.dev as an adopter of k8gb [\#2014](https://github.com/k8gb-io/k8gb/pull/2014) ([Piroddi](https://github.com/Piroddi))
- Update dependency stefanprodan/podinfo to v6 [\#2013](https://github.com/k8gb-io/k8gb/pull/2013) ([renovate[bot]](https://github.com/apps/renovate))
- Update dependency prometheus-community/helm-charts to v27 [\#2012](https://github.com/k8gb-io/k8gb/pull/2012) ([renovate[bot]](https://github.com/apps/renovate))
- Update dependency grafana/helm-charts to v9 [\#2011](https://github.com/k8gb-io/k8gb/pull/2011) ([renovate[bot]](https://github.com/apps/renovate))
- Update dependency kubernetes-sigs/controller-tools to v0.18.0 [\#2010](https://github.com/k8gb-io/k8gb/pull/2010) ([renovate[bot]](https://github.com/apps/renovate))
- Add support for k8gb tolerations [\#2009](https://github.com/k8gb-io/k8gb/pull/2009) ([oladejotunde60](https://github.com/oladejotunde60))
- Update Helm Docs [\#2008](https://github.com/k8gb-io/k8gb/pull/2008) ([github-actions[bot]](https://github.com/apps/github-actions))
- Renovate bot improvements [\#2007](https://github.com/k8gb-io/k8gb/pull/2007) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#2005](https://github.com/k8gb-io/k8gb/pull/2005) ([github-actions[bot]](https://github.com/apps/github-actions))
- Fix broken links in readme [\#2004](https://github.com/k8gb-io/k8gb/pull/2004) ([sudhamshk](https://github.com/sudhamshk))
- Update Helm Docs [\#2003](https://github.com/k8gb-io/k8gb/pull/2003) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#2002](https://github.com/k8gb-io/k8gb/pull/2002) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update all non-major dependencies [\#2001](https://github.com/k8gb-io/k8gb/pull/2001) ([renovate[bot]](https://github.com/apps/renovate))
- Reload coredns if configuration changes [\#2000](https://github.com/k8gb-io/k8gb/pull/2000) ([abaguas](https://github.com/abaguas))
- feat: add configurable Infoblox DNS View support via Helm [\#1999](https://github.com/k8gb-io/k8gb/pull/1999) ([sudhamshk](https://github.com/sudhamshk))
- Remove unused route53 helm key [\#1997](https://github.com/k8gb-io/k8gb/pull/1997) ([abaguas](https://github.com/abaguas))
- Fix extdns/k8gb DNS zone validation \(helm\) [\#1996](https://github.com/k8gb-io/k8gb/pull/1996) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#1995](https://github.com/k8gb-io/k8gb/pull/1995) ([github-actions[bot]](https://github.com/apps/github-actions))
- Dynamic GeoTags Note [\#1994](https://github.com/k8gb-io/k8gb/pull/1994) ([kuritka](https://github.com/kuritka))
- Update Terraform terraform-aws-modules/eks/aws to v21 [\#1993](https://github.com/k8gb-io/k8gb/pull/1993) ([renovate[bot]](https://github.com/apps/renovate))
- Switch to new favicon in Chart [\#1991](https://github.com/k8gb-io/k8gb/pull/1991) ([ytsarev](https://github.com/ytsarev))
- Update dependency k8gb-io/k8gb to v0.15.0 - autoclosed [\#1990](https://github.com/k8gb-io/k8gb/pull/1990) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1989](https://github.com/k8gb-io/k8gb/pull/1989) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update otel/opentelemetry-collector Docker tag to v0.133.0 [\#1978](https://github.com/k8gb-io/k8gb/pull/1978) ([renovate[bot]](https://github.com/apps/renovate))
- Update all non-major dependencies [\#1977](https://github.com/k8gb-io/k8gb/pull/1977) ([renovate[bot]](https://github.com/apps/renovate))
- Update registry.k8s.io/external-dns/external-dns Docker tag to v0.18.0 [\#1953](https://github.com/k8gb-io/k8gb/pull/1953) ([renovate[bot]](https://github.com/apps/renovate))
- Update module sigs.k8s.io/external-dns to v0.18.0 [\#1952](https://github.com/k8gb-io/k8gb/pull/1952) ([renovate[bot]](https://github.com/apps/renovate))
- Update golangci/golangci-lint-action action to v8 [\#1896](https://github.com/k8gb-io/k8gb/pull/1896) ([renovate[bot]](https://github.com/apps/renovate))
- expose coredns as loadbalancer service in local setup [\#1828](https://github.com/k8gb-io/k8gb/pull/1828) ([abaguas](https://github.com/abaguas))
- Update kubernetes packages to v0.33.3 [\#1621](https://github.com/k8gb-io/k8gb/pull/1621) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.15.0](https://github.com/k8gb-io/k8gb/tree/v0.15.0) (2025-07-20)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0-rc6...v0.15.0)

**Merged pull requests:**

- RELEASE: v0.15.0 \(\#1981\) [\#1988](https://github.com/k8gb-io/k8gb/pull/1988) ([ytsarev](https://github.com/ytsarev))
- Fix mkdocs preservation logic issue, add workflow\_dispatch [\#1987](https://github.com/k8gb-io/k8gb/pull/1987) ([ytsarev](https://github.com/ytsarev))
- Fix mkdocs warnings and missing links [\#1986](https://github.com/k8gb-io/k8gb/pull/1986) ([ytsarev](https://github.com/ytsarev))
- Fix mkdocs GitHub Pages deployment with reliable chart preservation [\#1985](https://github.com/k8gb-io/k8gb/pull/1985) ([ytsarev](https://github.com/ytsarev))
- Revert "RELEASE: v0.15.0 \(\#1981\)" [\#1984](https://github.com/k8gb-io/k8gb/pull/1984) ([ytsarev](https://github.com/ytsarev))
- Upgrade to official SLSA provenance generation [\#1983](https://github.com/k8gb-io/k8gb/pull/1983) ([ytsarev](https://github.com/ytsarev))
- Fix SLSA provenance generation with official generator [\#1982](https://github.com/k8gb-io/k8gb/pull/1982) ([ytsarev](https://github.com/ytsarev))
- RELEASE: v0.15.0 [\#1981](https://github.com/k8gb-io/k8gb/pull/1981) ([ytsarev](https://github.com/ytsarev))
- Revamped K8GB site with Mkdocs [\#1979](https://github.com/k8gb-io/k8gb/pull/1979) ([itsfarhan](https://github.com/itsfarhan))
- Update badges, mitigate false negatives [\#1975](https://github.com/k8gb-io/k8gb/pull/1975) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1974](https://github.com/k8gb-io/k8gb/pull/1974) ([github-actions[bot]](https://github.com/apps/github-actions))
- Revert "created docs site with mkdocs" [\#1972](https://github.com/k8gb-io/k8gb/pull/1972) ([ytsarev](https://github.com/ytsarev))
- created docs site with mkdocs [\#1971](https://github.com/k8gb-io/k8gb/pull/1971) ([itsfarhan](https://github.com/itsfarhan))
- Update all non-major dependencies [\#1970](https://github.com/k8gb-io/k8gb/pull/1970) ([renovate[bot]](https://github.com/apps/renovate))
- add option to disable coredns configmap provided by k8gb [\#1968](https://github.com/k8gb-io/k8gb/pull/1968) ([barmettlerl](https://github.com/barmettlerl))
- Allow multiline extraplugin [\#1966](https://github.com/k8gb-io/k8gb/pull/1966) ([barmettlerl](https://github.com/barmettlerl))
- \[Documentation\] WRR caveats  [\#1965](https://github.com/k8gb-io/k8gb/pull/1965) ([kuritka](https://github.com/kuritka))
- add vertical pod scaling for k8gb, coredns and externaldns [\#1963](https://github.com/k8gb-io/k8gb/pull/1963) ([barmettlerl](https://github.com/barmettlerl))
- Update otel/opentelemetry-collector Docker tag to v0.129.1 - autoclosed [\#1962](https://github.com/k8gb-io/k8gb/pull/1962) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1961](https://github.com/k8gb-io/k8gb/pull/1961) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1960](https://github.com/k8gb-io/k8gb/pull/1960) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update all non-major dependencies [\#1956](https://github.com/k8gb-io/k8gb/pull/1956) ([renovate[bot]](https://github.com/apps/renovate))

## [v0.15.0-rc6](https://github.com/k8gb-io/k8gb/tree/v0.15.0-rc6) (2025-07-19)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0-rc5...v0.15.0-rc6)

## [v0.15.0-rc5](https://github.com/k8gb-io/k8gb/tree/v0.15.0-rc5) (2025-07-18)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0-rc4...v0.15.0-rc5)

## [v0.15.0-rc4](https://github.com/k8gb-io/k8gb/tree/v0.15.0-rc4) (2025-07-18)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0-rc3...v0.15.0-rc4)

**Closed issues:**

- Weighted Round Robin strategy failing tests [\#1964](https://github.com/k8gb-io/k8gb/issues/1964)
- Using the rfc2136 provider, Weight Round Robin does not work [\#1950](https://github.com/k8gb-io/k8gb/issues/1950)
- Fossa is failing [\#1797](https://github.com/k8gb-io/k8gb/issues/1797)



## [v0.15.0-rc3](https://github.com/k8gb-io/k8gb/tree/v0.15.0-rc3) (2025-06-30)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0-rc2...v0.15.0-rc3)

**Implemented enhancements:**

- Refactor depresolver [\#1870](https://github.com/k8gb-io/k8gb/issues/1870)
- Review split brain mechanism for Route53 and future external-dns based EdgeDNS providers [\#175](https://github.com/k8gb-io/k8gb/issues/175)

**Closed issues:**

- rfc2136 provider does not support Weight Round Robin ？ [\#1943](https://github.com/k8gb-io/k8gb/issues/1943)
- Switch to EndpointSlice API [\#1921](https://github.com/k8gb-io/k8gb/issues/1921)
- Migrate from dependabot to renovatebot [\#1014](https://github.com/k8gb-io/k8gb/issues/1014)

**Merged pull requests:**

- RELEASE: v0.15.0-rc3 [\#1958](https://github.com/k8gb-io/k8gb/pull/1958) ([k0da](https://github.com/k0da))
- Use add selector labels to pod [\#1957](https://github.com/k8gb-io/k8gb/pull/1957) ([k0da](https://github.com/k0da))
- Update github/codeql-action action to v3.29.1 [\#1955](https://github.com/k8gb-io/k8gb/pull/1955) ([renovate[bot]](https://github.com/apps/renovate))
- Add artifacts from KubeCon China 2025 to frontpage readme [\#1951](https://github.com/k8gb-io/k8gb/pull/1951) ([ytsarev](https://github.com/ytsarev))
- Update all non-major dependencies [\#1949](https://github.com/k8gb-io/k8gb/pull/1949) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1948](https://github.com/k8gb-io/k8gb/pull/1948) ([github-actions[bot]](https://github.com/apps/github-actions))
- add coredns plugin and server bocks per zone [\#1947](https://github.com/k8gb-io/k8gb/pull/1947) ([barmettlerl](https://github.com/barmettlerl))
- Update Terraform terraform-aws-modules/eks/aws to v20.37.1 [\#1946](https://github.com/k8gb-io/k8gb/pull/1946) ([renovate[bot]](https://github.com/apps/renovate))
- Update Terraform aws to v6 [\#1945](https://github.com/k8gb-io/k8gb/pull/1945) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1944](https://github.com/k8gb-io/k8gb/pull/1944) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update all non-major dependencies [\#1942](https://github.com/k8gb-io/k8gb/pull/1942) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1941](https://github.com/k8gb-io/k8gb/pull/1941) ([github-actions[bot]](https://github.com/apps/github-actions))
- Switch from Endpoints to EndpointSlice API \(deprecation\) [\#1940](https://github.com/k8gb-io/k8gb/pull/1940) ([jkremser](https://github.com/jkremser))
- Update all non-major dependencies [\#1939](https://github.com/k8gb-io/k8gb/pull/1939) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1938](https://github.com/k8gb-io/k8gb/pull/1938) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1937](https://github.com/k8gb-io/k8gb/pull/1937) ([github-actions[bot]](https://github.com/apps/github-actions))
- Crossplane + k8gb reference example [\#1936](https://github.com/k8gb-io/k8gb/pull/1936) ([ytsarev](https://github.com/ytsarev))
- FIX: inline license for zz\_generated.deepcopy.go [\#1935](https://github.com/k8gb-io/k8gb/pull/1935) ([kuritka](https://github.com/kuritka))
- BUMP GO references May 2025 [\#1934](https://github.com/k8gb-io/k8gb/pull/1934) ([kuritka](https://github.com/kuritka))
- fix values.schema.json for Dynamic GeoTags [\#1933](https://github.com/k8gb-io/k8gb/pull/1933) ([mel3c](https://github.com/mel3c))
- Documentation for v0.15.0 features [\#1932](https://github.com/k8gb-io/k8gb/pull/1932) ([kuritka](https://github.com/kuritka))
- Update Offline Changelog [\#1931](https://github.com/k8gb-io/k8gb/pull/1931) ([github-actions[bot]](https://github.com/apps/github-actions))
- Refactor depresolver to resolver [\#1928](https://github.com/k8gb-io/k8gb/pull/1928) ([kuritka](https://github.com/kuritka))
- Update otel/opentelemetry-collector Docker tag to v0.128.0 [\#1927](https://github.com/k8gb-io/k8gb/pull/1927) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1925](https://github.com/k8gb-io/k8gb/pull/1925) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update module github.com/gruntwork-io/terratest to v0.50.0 [\#1901](https://github.com/k8gb-io/k8gb/pull/1901) ([renovate[bot]](https://github.com/apps/renovate))
- Update registry.k8s.io/external-dns/external-dns Docker tag to v0.17.0 [\#1895](https://github.com/k8gb-io/k8gb/pull/1895) ([renovate[bot]](https://github.com/apps/renovate))
- Update all non-major dependencies [\#1885](https://github.com/k8gb-io/k8gb/pull/1885) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.15.0-rc2](https://github.com/k8gb-io/k8gb/tree/v0.15.0-rc2) (2025-05-28)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.15.0-rc1...v0.15.0-rc2)

**Merged pull requests:**

- RELEASE: v0.15.0-rc2 [\#1930](https://github.com/k8gb-io/k8gb/pull/1930) ([kuritka](https://github.com/kuritka))
- FIX: HELM Disable validation - parentZones equal to extDNSZones [\#1929](https://github.com/k8gb-io/k8gb/pull/1929) ([kuritka](https://github.com/kuritka))
- 2021-present - change fixed year in license header [\#1924](https://github.com/k8gb-io/k8gb/pull/1924) ([kuritka](https://github.com/kuritka))
- Update Offline Changelog [\#1923](https://github.com/k8gb-io/k8gb/pull/1923) ([github-actions[bot]](https://github.com/apps/github-actions))
- FIX: Stable version fur upgrade testing. Sticking RELEASE [\#1922](https://github.com/k8gb-io/k8gb/pull/1922) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1920](https://github.com/k8gb-io/k8gb/pull/1920) ([github-actions[bot]](https://github.com/apps/github-actions))
- Dynamic GeoTags [\#1914](https://github.com/k8gb-io/k8gb/pull/1914) ([kuritka](https://github.com/kuritka))
- Create automated test setup for AWS route53 [\#1897](https://github.com/k8gb-io/k8gb/pull/1897) ([abaguas](https://github.com/abaguas))



## [v0.15.0-rc1](https://github.com/k8gb-io/k8gb/tree/v0.15.0-rc1) (2025-05-18)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.14.0...v0.15.0-rc1)

**Implemented enhancements:**

- Reverse proxy support? [\#1275](https://github.com/k8gb-io/k8gb/issues/1275)
- Test implemented LB strategies for more than 2 cluster scenario  [\#78](https://github.com/k8gb-io/k8gb/issues/78)

**Fixed bugs:**

- Occasional reconciler error [\#566](https://github.com/k8gb-io/k8gb/issues/566)

**Closed issues:**

- ArgoCD experiencing increased resource usage due to non-deterministic DNSEndpoint updates from k8gb [\#1900](https://github.com/k8gb-io/k8gb/issues/1900)
- K8gb.io is DOWN for everyone [\#1881](https://github.com/k8gb-io/k8gb/issues/1881)
- dnsZones block unintentionally introduced a breaking change [\#1858](https://github.com/k8gb-io/k8gb/issues/1858)
- I do not hava public dns server,I just want to test locally with 3cluster ,how to instalk [\#1840](https://github.com/k8gb-io/k8gb/issues/1840)
- Ignore 'mesh' gateway when counting referenced gateways in VirtualService [\#1833](https://github.com/k8gb-io/k8gb/issues/1833)
- Support CNAMEs lookups when fetching the ingress's IP address [\#1782](https://github.com/k8gb-io/k8gb/issues/1782)
- Documentation: update GOVERNANCE for incubation application - vendor neutrality [\#1746](https://github.com/k8gb-io/k8gb/issues/1746)
- CoreDNS AWS NLB health check not getting healthy [\#1741](https://github.com/k8gb-io/k8gb/issues/1741)
- WIP: Incubation Application [\#1662](https://github.com/k8gb-io/k8gb/issues/1662)
- Finish Setting up Socials [\#1642](https://github.com/k8gb-io/k8gb/issues/1642)
- GeoIP strategy [\#1182](https://github.com/k8gb-io/k8gb/issues/1182)
- host.k3d.internal -\> k3d-edgedns-server-0 [\#955](https://github.com/k8gb-io/k8gb/issues/955)

**Merged pull requests:**

- Update coredns tag [\#1918](https://github.com/k8gb-io/k8gb/pull/1918) ([k0da](https://github.com/k0da))
- RELEASE: v0.15.0-rc1 [\#1917](https://github.com/k8gb-io/k8gb/pull/1917) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1916](https://github.com/k8gb-io/k8gb/pull/1916) ([github-actions[bot]](https://github.com/apps/github-actions))
- FIX: internal logr adapter panics [\#1915](https://github.com/k8gb-io/k8gb/pull/1915) ([kuritka](https://github.com/kuritka))
- Update also tags in chart's default values [\#1913](https://github.com/k8gb-io/k8gb/pull/1913) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#1911](https://github.com/k8gb-io/k8gb/pull/1911) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.126.0 [\#1905](https://github.com/k8gb-io/k8gb/pull/1905) ([renovate[bot]](https://github.com/apps/renovate))
- FIX: Processing rest of targets when querying GlueA or NS fails [\#1904](https://github.com/k8gb-io/k8gb/pull/1904) ([kuritka](https://github.com/kuritka))
- Don't write uselsess namespace into resourceRef [\#1903](https://github.com/k8gb-io/k8gb/pull/1903) ([k0da](https://github.com/k0da))
- improve default values of cluster geo tags [\#1902](https://github.com/k8gb-io/k8gb/pull/1902) ([abaguas](https://github.com/abaguas))
- Fix: Upgrade testing,  split stable and test versions [\#1899](https://github.com/k8gb-io/k8gb/pull/1899) ([kuritka](https://github.com/kuritka))
- Waiting for ingress IP addresses in the local environment, fix logger… [\#1898](https://github.com/k8gb-io/k8gb/pull/1898) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1894](https://github.com/k8gb-io/k8gb/pull/1894) ([github-actions[bot]](https://github.com/apps/github-actions))
- Remove outdated linters [\#1893](https://github.com/k8gb-io/k8gb/pull/1893) ([ytsarev](https://github.com/ytsarev))
- Remove .cancelled files [\#1891](https://github.com/k8gb-io/k8gb/pull/1891) ([kuritka](https://github.com/kuritka))
- Remove GSLB-derived annotations from generated Ingress and add management label [\#1890](https://github.com/k8gb-io/k8gb/pull/1890) ([kuritka](https://github.com/kuritka))
- ExtendResourceRef, Change ingress lifecycle [\#1889](https://github.com/k8gb-io/k8gb/pull/1889) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1884](https://github.com/k8gb-io/k8gb/pull/1884) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add Bradley's KubeCon EU 2025 lightning talk [\#1883](https://github.com/k8gb-io/k8gb/pull/1883) ([ytsarev](https://github.com/ytsarev))
- fix\(deps\): update module go.uber.org/mock to v0.5.2 [\#1880](https://github.com/k8gb-io/k8gb/pull/1880) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1879](https://github.com/k8gb-io/k8gb/pull/1879) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bootstrap refactored; k8gb.io/ip-source="true" for ingress [\#1878](https://github.com/k8gb-io/k8gb/pull/1878) ([kuritka](https://github.com/kuritka))
- \[breaking\] deprecate dnsZone and edgeDnsZone chart values [\#1876](https://github.com/k8gb-io/k8gb/pull/1876) ([abaguas](https://github.com/abaguas))
- GO v1.24.1, golangci-lint v2.0.2, bump references [\#1874](https://github.com/k8gb-io/k8gb/pull/1874) ([kuritka](https://github.com/kuritka))
- Weight tests, Extract QueryService [\#1873](https://github.com/k8gb-io/k8gb/pull/1873) ([kuritka](https://github.com/kuritka))
- Fix: Remove EDGE\_DNSZONE and DNS\_ZONE envvars [\#1871](https://github.com/k8gb-io/k8gb/pull/1871) ([kuritka](https://github.com/kuritka))
- UnitTest: Fix DNS Factory tests [\#1867](https://github.com/k8gb-io/k8gb/pull/1867) ([kuritka](https://github.com/kuritka))
- Infoblox v2 [\#1866](https://github.com/k8gb-io/k8gb/pull/1866) ([kuritka](https://github.com/kuritka))
- Unit Tests: Create Zone Delegation for external-dns provider [\#1865](https://github.com/k8gb-io/k8gb/pull/1865) ([kuritka](https://github.com/kuritka))
- Bootstrap in standalone package [\#1864](https://github.com/k8gb-io/k8gb/pull/1864) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.123.0 [\#1862](https://github.com/k8gb-io/k8gb/pull/1862) ([renovate[bot]](https://github.com/apps/renovate))
- Fix status field requirements [\#1861](https://github.com/k8gb-io/k8gb/pull/1861) ([k0da](https://github.com/k0da))
- DNSZones setup on bootstrap [\#1860](https://github.com/k8gb-io/k8gb/pull/1860) ([kuritka](https://github.com/kuritka))
- Use upstream chart for external-dns for AWS integration [\#1856](https://github.com/k8gb-io/k8gb/pull/1856) ([abaguas](https://github.com/abaguas))
- Improve external dns performance [\#1855](https://github.com/k8gb-io/k8gb/pull/1855) ([abaguas](https://github.com/abaguas))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.20.3 [\#1854](https://github.com/k8gb-io/k8gb/pull/1854) ([renovate[bot]](https://github.com/apps/renovate))
- Ignore 'mesh' gateway in Istio Virtual Service [\#1853](https://github.com/k8gb-io/k8gb/pull/1853) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#1852](https://github.com/k8gb-io/k8gb/pull/1852) ([github-actions[bot]](https://github.com/apps/github-actions))
- Possibility to Stop Regular Reconciliation [\#1848](https://github.com/k8gb-io/k8gb/pull/1848) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1847](https://github.com/k8gb-io/k8gb/pull/1847) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add namespace label to terratests [\#1846](https://github.com/k8gb-io/k8gb/pull/1846) ([kuritka](https://github.com/kuritka))
- Add support for multiple zones [\#1845](https://github.com/k8gb-io/k8gb/pull/1845) ([kuritka](https://github.com/kuritka))
- ubuntu-20.04 hosted runner image is closing down: bump to 24.04 [\#1836](https://github.com/k8gb-io/k8gb/pull/1836) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.121.0 [\#1835](https://github.com/k8gb-io/k8gb/pull/1835) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.20.2 [\#1834](https://github.com/k8gb-io/k8gb/pull/1834) ([renovate[bot]](https://github.com/apps/renovate))
- Remove SplitBrain implementation [\#1829](https://github.com/k8gb-io/k8gb/pull/1829) ([kuritka](https://github.com/kuritka))
- fix\(deps\): update all non-major dependencies [\#1827](https://github.com/k8gb-io/k8gb/pull/1827) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1826](https://github.com/k8gb-io/k8gb/pull/1826) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1825](https://github.com/k8gb-io/k8gb/pull/1825) ([github-actions[bot]](https://github.com/apps/github-actions))
- Adding Darede to the ADOPTERS list [\#1824](https://github.com/k8gb-io/k8gb/pull/1824) ([diego7marques](https://github.com/diego7marques))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.119.0 [\#1823](https://github.com/k8gb-io/k8gb/pull/1823) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.48.2 [\#1822](https://github.com/k8gb-io/k8gb/pull/1822) ([renovate[bot]](https://github.com/apps/renovate))
- Update CODEOWNERS [\#1821](https://github.com/k8gb-io/k8gb/pull/1821) ([elohmrow](https://github.com/elohmrow))
- Update Non-goals in Security Self-Assessment [\#1820](https://github.com/k8gb-io/k8gb/pull/1820) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update all non-major dependencies [\#1819](https://github.com/k8gb-io/k8gb/pull/1819) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1818](https://github.com/k8gb-io/k8gb/pull/1818) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update all non-major dependencies [\#1817](https://github.com/k8gb-io/k8gb/pull/1817) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action action to v3.28.7 [\#1816](https://github.com/k8gb-io/k8gb/pull/1816) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1815](https://github.com/k8gb-io/k8gb/pull/1815) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add ChatLoopBackOff - Episode 42 \(K8gb\) to recordings [\#1814](https://github.com/k8gb-io/k8gb/pull/1814) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update github/codeql-action action to v3.28.6 [\#1813](https://github.com/k8gb-io/k8gb/pull/1813) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1812](https://github.com/k8gb-io/k8gb/pull/1812) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update helm release coredns to v1.38.1 [\#1811](https://github.com/k8gb-io/k8gb/pull/1811) ([renovate[bot]](https://github.com/apps/renovate))
- More updates to Security self assessments [\#1810](https://github.com/k8gb-io/k8gb/pull/1810) ([ytsarev](https://github.com/ytsarev))
- Update self-assessment.md [\#1809](https://github.com/k8gb-io/k8gb/pull/1809) ([elohmrow](https://github.com/elohmrow))
- fix\(deps\): update all non-major dependencies [\#1808](https://github.com/k8gb-io/k8gb/pull/1808) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1807](https://github.com/k8gb-io/k8gb/pull/1807) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update self-assessment.md [\#1806](https://github.com/k8gb-io/k8gb/pull/1806) ([elohmrow](https://github.com/elohmrow))
- Update CODEOWNERS [\#1805](https://github.com/k8gb-io/k8gb/pull/1805) ([elohmrow](https://github.com/elohmrow))
- chore\(deps\): update stackrox/kube-linter-action digest to c232ba1 [\#1804](https://github.com/k8gb-io/k8gb/pull/1804) ([renovate[bot]](https://github.com/apps/renovate))
- \[maintenance\] bump module dependencies 2025-01-15 [\#1803](https://github.com/k8gb-io/k8gb/pull/1803) ([kuritka](https://github.com/kuritka))
- \[maintenance\] bump golangci-lint to latest [\#1802](https://github.com/k8gb-io/k8gb/pull/1802) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1801](https://github.com/k8gb-io/k8gb/pull/1801) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.118.0 [\#1799](https://github.com/k8gb-io/k8gb/pull/1799) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.20.1 [\#1798](https://github.com/k8gb-io/k8gb/pull/1798) ([renovate[bot]](https://github.com/apps/renovate))
- Fix CI badges in README [\#1796](https://github.com/k8gb-io/k8gb/pull/1796) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1795](https://github.com/k8gb-io/k8gb/pull/1795) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add KubeCon NA 2024 recording [\#1794](https://github.com/k8gb-io/k8gb/pull/1794) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1793](https://github.com/k8gb-io/k8gb/pull/1793) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update kyverno/action-install-chainsaw action to v0.2.12 [\#1790](https://github.com/k8gb-io/k8gb/pull/1790) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 5a083d0 [\#1789](https://github.com/k8gb-io/k8gb/pull/1789) ([renovate[bot]](https://github.com/apps/renovate))
- Add flag to support ClusterIP exposed CoreDNS [\#1788](https://github.com/k8gb-io/k8gb/pull/1788) ([bewing](https://github.com/bewing))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.48.1 [\#1787](https://github.com/k8gb-io/k8gb/pull/1787) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update all non-major dependencies [\#1786](https://github.com/k8gb-io/k8gb/pull/1786) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1785](https://github.com/k8gb-io/k8gb/pull/1785) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump coreDNS image [\#1784](https://github.com/k8gb-io/k8gb/pull/1784) ([abaguas](https://github.com/abaguas))
- Add CNAME support to util.Dig [\#1783](https://github.com/k8gb-io/k8gb/pull/1783) ([bewing](https://github.com/bewing))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.19.3 [\#1781](https://github.com/k8gb-io/k8gb/pull/1781) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1780](https://github.com/k8gb-io/k8gb/pull/1780) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1779](https://github.com/k8gb-io/k8gb/pull/1779) ([github-actions[bot]](https://github.com/apps/github-actions))
- Compute health of applications only once [\#1777](https://github.com/k8gb-io/k8gb/pull/1777) ([abaguas](https://github.com/abaguas))
- use upstream coreDNS chart instead of fork [\#1776](https://github.com/k8gb-io/k8gb/pull/1776) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.116.1 [\#1775](https://github.com/k8gb-io/k8gb/pull/1775) ([renovate[bot]](https://github.com/apps/renovate))
- Readme/website update [\#1771](https://github.com/k8gb-io/k8gb/pull/1771) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update all non-major dependencies [\#1770](https://github.com/k8gb-io/k8gb/pull/1770) ([renovate[bot]](https://github.com/apps/renovate))
- Record event if GSLB references cannot be resolved [\#1769](https://github.com/k8gb-io/k8gb/pull/1769) ([abaguas](https://github.com/abaguas))
- Allow override of DEPLOY\_APPS [\#1768](https://github.com/k8gb-io/k8gb/pull/1768) ([abaguas](https://github.com/abaguas))
- Prevent flapping of external DNS configuration [\#1767](https://github.com/k8gb-io/k8gb/pull/1767) ([abaguas](https://github.com/abaguas))
- Update Helm Docs [\#1764](https://github.com/k8gb-io/k8gb/pull/1764) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update unit tests reference [\#1763](https://github.com/k8gb-io/k8gb/pull/1763) ([emmanuel-ferdman](https://github.com/emmanuel-ferdman))
- Update Helm Docs [\#1761](https://github.com/k8gb-io/k8gb/pull/1761) ([github-actions[bot]](https://github.com/apps/github-actions))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.19.1 [\#1760](https://github.com/k8gb-io/k8gb/pull/1760) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.112.0 [\#1759](https://github.com/k8gb-io/k8gb/pull/1759) ([renovate[bot]](https://github.com/apps/renovate))
- Introduce chainsaw as e2e testing framework [\#1758](https://github.com/k8gb-io/k8gb/pull/1758) ([abaguas](https://github.com/abaguas))
- fix\(deps\): update module go.uber.org/mock to v0.5.0 [\#1757](https://github.com/k8gb-io/k8gb/pull/1757) ([renovate[bot]](https://github.com/apps/renovate))
- Add PagBank to the adopters list [\#1755](https://github.com/k8gb-io/k8gb/pull/1755) ([altieresfreitas](https://github.com/altieresfreitas))
- Add Open Systems to the adopters list [\#1753](https://github.com/k8gb-io/k8gb/pull/1753) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update heinrichreimer/github-changelog-generator-action digest to v2.4 [\#1752](https://github.com/k8gb-io/k8gb/pull/1752) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to v5.3.1 [\#1751](https://github.com/k8gb-io/k8gb/pull/1751) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to v6.0.0 [\#1750](https://github.com/k8gb-io/k8gb/pull/1750) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1749](https://github.com/k8gb-io/k8gb/pull/1749) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1748](https://github.com/k8gb-io/k8gb/pull/1748) ([github-actions[bot]](https://github.com/apps/github-actions))
- Documentation: update GOVERNANCE for incubation application - vendor neutrality [\#1747](https://github.com/k8gb-io/k8gb/pull/1747) ([elohmrow](https://github.com/elohmrow))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.47.2 [\#1742](https://github.com/k8gb-io/k8gb/pull/1742) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to v6.8.0 [\#1740](https://github.com/k8gb-io/k8gb/pull/1740) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency ubuntu to v24 [\#1739](https://github.com/k8gb-io/k8gb/pull/1739) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.111.0 [\#1738](https://github.com/k8gb-io/k8gb/pull/1738) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1737](https://github.com/k8gb-io/k8gb/pull/1737) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1736](https://github.com/k8gb-io/k8gb/pull/1736) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.14.0 [\#1735](https://github.com/k8gb-io/k8gb/pull/1735) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to v9.1.4 [\#1734](https://github.com/k8gb-io/k8gb/pull/1734) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1733](https://github.com/k8gb-io/k8gb/pull/1733) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update actions/checkout digest to v4.1.7 [\#1730](https://github.com/k8gb-io/k8gb/pull/1730) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1729](https://github.com/k8gb-io/k8gb/pull/1729) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update docker/login-action digest to v3.3.0 [\#1728](https://github.com/k8gb-io/k8gb/pull/1728) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1726](https://github.com/k8gb-io/k8gb/pull/1726) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to v2.10.1 [\#1725](https://github.com/k8gb-io/k8gb/pull/1725) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to v3.26.9 [\#1723](https://github.com/k8gb-io/k8gb/pull/1723) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to v7.0.5 [\#1722](https://github.com/k8gb-io/k8gb/pull/1722) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to v6.1.0 [\#1721](https://github.com/k8gb-io/k8gb/pull/1721) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/external-dns to v0.15.0 [\#1716](https://github.com/k8gb-io/k8gb/pull/1716) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to v4.4.0 [\#1715](https://github.com/k8gb-io/k8gb/pull/1715) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to v3.0.0 [\#1713](https://github.com/k8gb-io/k8gb/pull/1713) ([renovate[bot]](https://github.com/apps/renovate))
- Support k8gb behind a reverse proxy [\#1710](https://github.com/k8gb-io/k8gb/pull/1710) ([abaguas](https://github.com/abaguas))
- Allow configuration of extra coredns server blocks [\#1709](https://github.com/k8gb-io/k8gb/pull/1709) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update goreleaser/goreleaser-action digest to 006a7a4 [\#1708](https://github.com/k8gb-io/k8gb/pull/1708) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.14.0](https://github.com/k8gb-io/k8gb/tree/v0.14.0) (2024-09-16)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.13.0...v0.14.0)

**Implemented enhancements:**

- Deprecate GSLB CRD [\#1018](https://github.com/k8gb-io/k8gb/issues/1018)
- Add support for Linode [\#928](https://github.com/k8gb-io/k8gb/issues/928)
- Infoblox provider: upgrade infoblox client to recent version [\#920](https://github.com/k8gb-io/k8gb/issues/920)
- Feature Request/Idea: Extend registration to ISTIO and Virtual Services [\#552](https://github.com/k8gb-io/k8gb/issues/552)
- \[opensihft-support\] global record not populated  [\#424](https://github.com/k8gb-io/k8gb/issues/424)
- Consider and implement the desired level of the Operator Maturity Model [\#51](https://github.com/k8gb-io/k8gb/issues/51)

**Fixed bugs:**

- \[BUG\] UnitTests racing  [\#942](https://github.com/k8gb-io/k8gb/issues/942)
- \[BUG\] GSLB is not updated when Ingress has change [\#932](https://github.com/k8gb-io/k8gb/issues/932)
- intermittent failure of container image build [\#904](https://github.com/k8gb-io/k8gb/issues/904)
- Fix FOSSA license scan issue\(s\) [\#880](https://github.com/k8gb-io/k8gb/issues/880)

**Closed issues:**

- externaldns.interval not being respect [\#1676](https://github.com/k8gb-io/k8gb/issues/1676)
- \(vendor-neutrality\) Use Vendor-Neutral Zoom [\#1661](https://github.com/k8gb-io/k8gb/issues/1661)
- Update Code of Conduct  [\#1633](https://github.com/k8gb-io/k8gb/issues/1633)
- Incorrect k8gb chart metadata in ArtifactHub [\#1034](https://github.com/k8gb-io/k8gb/issues/1034)
- REFACTORING: Use DepResover mock in constroller tests [\#923](https://github.com/k8gb-io/k8gb/issues/923)
- Support multiple edgeDNS types in parallel to enable hybrid and multi-cloud scenarios [\#919](https://github.com/k8gb-io/k8gb/issues/919)
- Terratest: identify ImagePullBackOff and exit ASAP with proper message [\#898](https://github.com/k8gb-io/k8gb/issues/898)
- Investigate integration with Orb [\#848](https://github.com/k8gb-io/k8gb/issues/848)
- Check if incoming code is gofmt-ed  [\#817](https://github.com/k8gb-io/k8gb/issues/817)
- Revisit the project linting scope [\#775](https://github.com/k8gb-io/k8gb/issues/775)
- Add k8gb delivery scenario to podtato head [\#643](https://github.com/k8gb-io/k8gb/issues/643)

**Merged pull requests:**

- RELEASE: v0.14.0 [\#1732](https://github.com/k8gb-io/k8gb/pull/1732) ([jkremser](https://github.com/jkremser))
- Update Helm Docs [\#1727](https://github.com/k8gb-io/k8gb/pull/1727) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1720](https://github.com/k8gb-io/k8gb/pull/1720) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1719](https://github.com/k8gb-io/k8gb/pull/1719) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update coredns helm chart repo url [\#1718](https://github.com/k8gb-io/k8gb/pull/1718) ([abaguas](https://github.com/abaguas))
- Add Andre to maintainers [\#1717](https://github.com/k8gb-io/k8gb/pull/1717) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update actions/checkout digest to 6d193bf [\#1714](https://github.com/k8gb-io/k8gb/pull/1714) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.47.1 [\#1712](https://github.com/k8gb-io/k8gb/pull/1712) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 1ec3a80 [\#1711](https://github.com/k8gb-io/k8gb/pull/1711) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.109.0 [\#1707](https://github.com/k8gb-io/k8gb/pull/1707) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 8867c4a [\#1706](https://github.com/k8gb-io/k8gb/pull/1706) ([renovate[bot]](https://github.com/apps/renovate))
- Fix failover strategy with 3 or more clusters [\#1705](https://github.com/k8gb-io/k8gb/pull/1705) ([abaguas](https://github.com/abaguas))
- Allow adding custom annotations and labels to the k8gb controller [\#1704](https://github.com/k8gb-io/k8gb/pull/1704) ([abaguas](https://github.com/abaguas))
- fix\(deps\): update module sigs.k8s.io/controller-runtime to v0.19.0 [\#1703](https://github.com/k8gb-io/k8gb/pull/1703) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to d8b1697 [\#1702](https://github.com/k8gb-io/k8gb/pull/1702) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 68de804 [\#1701](https://github.com/k8gb-io/k8gb/pull/1701) ([renovate[bot]](https://github.com/apps/renovate))
- Update docs to use a referenced instead of an embedded ingress [\#1699](https://github.com/k8gb-io/k8gb/pull/1699) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update fossa-contrib/fossa-action digest to eaa7ead [\#1697](https://github.com/k8gb-io/k8gb/pull/1697) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1696](https://github.com/k8gb-io/k8gb/pull/1696) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 5cd11c3 [\#1695](https://github.com/k8gb-io/k8gb/pull/1695) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 5076954 [\#1694](https://github.com/k8gb-io/k8gb/pull/1694) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 3707121 [\#1693](https://github.com/k8gb-io/k8gb/pull/1693) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 25ad3c8 [\#1692](https://github.com/k8gb-io/k8gb/pull/1692) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to 951b485 [\#1691](https://github.com/k8gb-io/k8gb/pull/1691) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to e135904 [\#1690](https://github.com/k8gb-io/k8gb/pull/1690) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1689](https://github.com/k8gb-io/k8gb/pull/1689) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update benc-uk/workflow-dispatch digest to e2e5e9a [\#1688](https://github.com/k8gb-io/k8gb/pull/1688) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 33c335f [\#1687](https://github.com/k8gb-io/k8gb/pull/1687) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 9c646c2 [\#1686](https://github.com/k8gb-io/k8gb/pull/1686) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 89ef406 [\#1685](https://github.com/k8gb-io/k8gb/pull/1685) ([renovate[bot]](https://github.com/apps/renovate))
- Fix flaky e2e test `TestFailoverPlayground/*stop_podinfo_on_eu_cluster` [\#1684](https://github.com/k8gb-io/k8gb/pull/1684) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update terraform aws to v5.61.0 [\#1683](https://github.com/k8gb-io/k8gb/pull/1683) ([renovate[bot]](https://github.com/apps/renovate))
- Fix flaky failover tests [\#1682](https://github.com/k8gb-io/k8gb/pull/1682) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update endbug/add-and-commit digest to b3200cb [\#1681](https://github.com/k8gb-io/k8gb/pull/1681) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1680](https://github.com/k8gb-io/k8gb/pull/1680) ([github-actions[bot]](https://github.com/apps/github-actions))
- fix: externaldns.interval not being respect [\#1677](https://github.com/k8gb-io/k8gb/pull/1677) ([zyue110026](https://github.com/zyue110026))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.106.1 [\#1675](https://github.com/k8gb-io/k8gb/pull/1675) ([renovate[bot]](https://github.com/apps/renovate))
- Fix reconciliation on `Endpoints`'s subset changes [\#1674](https://github.com/k8gb-io/k8gb/pull/1674) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update actions/checkout digest to 9a9194f [\#1673](https://github.com/k8gb-io/k8gb/pull/1673) ([renovate[bot]](https://github.com/apps/renovate))
- Integrate istio ingress [\#1672](https://github.com/k8gb-io/k8gb/pull/1672) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update step-security/harden-runner digest to f0db2aa [\#1671](https://github.com/k8gb-io/k8gb/pull/1671) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 93bc7fd [\#1670](https://github.com/k8gb-io/k8gb/pull/1670) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 6e39fd9 [\#1669](https://github.com/k8gb-io/k8gb/pull/1669) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 5cdd182 [\#1667](https://github.com/k8gb-io/k8gb/pull/1667) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 9780b0c [\#1666](https://github.com/k8gb-io/k8gb/pull/1666) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1659](https://github.com/k8gb-io/k8gb/pull/1659) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1658](https://github.com/k8gb-io/k8gb/pull/1658) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update golangci/golangci-lint-action digest to aaa42aa [\#1657](https://github.com/k8gb-io/k8gb/pull/1657) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to a8d3541 [\#1656](https://github.com/k8gb-io/k8gb/pull/1656) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.47.0 [\#1655](https://github.com/k8gb-io/k8gb/pull/1655) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 51b3638 [\#1654](https://github.com/k8gb-io/k8gb/pull/1654) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1653](https://github.com/k8gb-io/k8gb/pull/1653) ([renovate[bot]](https://github.com/apps/renovate))
- Fix ingress Annotations replacement loop [\#1652](https://github.com/k8gb-io/k8gb/pull/1652) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update fossa-contrib/fossa-action digest to e323a00 [\#1651](https://github.com/k8gb-io/k8gb/pull/1651) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to d884c1e [\#1650](https://github.com/k8gb-io/k8gb/pull/1650) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to d7cf128 [\#1649](https://github.com/k8gb-io/k8gb/pull/1649) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 44534b7 [\#1648](https://github.com/k8gb-io/k8gb/pull/1648) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update jnorwood/helm-docs docker digest to 7e562b4 [\#1647](https://github.com/k8gb-io/k8gb/pull/1647) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 0dd2a5e [\#1646](https://github.com/k8gb-io/k8gb/pull/1646) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 0b2256b [\#1645](https://github.com/k8gb-io/k8gb/pull/1645) ([renovate[bot]](https://github.com/apps/renovate))
- Update Release instructions with chart readme version bump [\#1639](https://github.com/k8gb-io/k8gb/pull/1639) ([ytsarev](https://github.com/ytsarev))
- Documentation: fix links to Code of Conduct [\#1638](https://github.com/k8gb-io/k8gb/pull/1638) ([elohmrow](https://github.com/elohmrow))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.13.0 [\#1636](https://github.com/k8gb-io/k8gb/pull/1636) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1635](https://github.com/k8gb-io/k8gb/pull/1635) ([github-actions[bot]](https://github.com/apps/github-actions))
- Documentation: follow the CNCF Code of Conduct [\#1634](https://github.com/k8gb-io/k8gb/pull/1634) ([elohmrow](https://github.com/elohmrow))
- Update Helm Docs [\#1632](https://github.com/k8gb-io/k8gb/pull/1632) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update golangci/golangci-lint-action digest to d09fb08 [\#1630](https://github.com/k8gb-io/k8gb/pull/1630) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1629](https://github.com/k8gb-io/k8gb/pull/1629) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module sigs.k8s.io/external-dns to v0.14.2 [\#1624](https://github.com/k8gb-io/k8gb/pull/1624) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 7adf9ac [\#1620](https://github.com/k8gb-io/k8gb/pull/1620) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update otel/opentelemetry-collector docker tag to v0.105.0 [\#1619](https://github.com/k8gb-io/k8gb/pull/1619) ([renovate[bot]](https://github.com/apps/renovate))
- fix\(deps\): update module github.com/azure/go-autorest/autorest/adal to v0.9.24 [\#1618](https://github.com/k8gb-io/k8gb/pull/1618) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update rancher/k3s docker tag to v1.30.2 [\#1617](https://github.com/k8gb-io/k8gb/pull/1617) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.13.0](https://github.com/k8gb-io/k8gb/tree/v0.13.0) (2024-07-03)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.12.2...v0.13.0)

**Implemented enhancements:**

- 🟢 Release K8gb v1.0.0 [\#1300](https://github.com/k8gb-io/k8gb/issues/1300)

**Closed issues:**

- deploy-full-local-setup: external-dns pod `exec format error` with Docker Desktop \> 4.26.1 [\#1588](https://github.com/k8gb-io/k8gb/issues/1588)
- Azure DNS: ability to reference existing secret [\#1585](https://github.com/k8gb-io/k8gb/issues/1585)
- Bug: Unnecessary permissions [\#1580](https://github.com/k8gb-io/k8gb/issues/1580)
- scorecard pipeline is failing in `master` branch [\#1566](https://github.com/k8gb-io/k8gb/issues/1566)
- `TestFailoverPlayground ` flaky terratest  [\#1345](https://github.com/k8gb-io/k8gb/issues/1345)
- 🟢 Replace the old k8gb code  with the new k8gb-lite code [\#1301](https://github.com/k8gb-io/k8gb/issues/1301)
- 🟢 Revisit documentation [\#1299](https://github.com/k8gb-io/k8gb/issues/1299)
- 🟢 Revisit HelmChart [\#1298](https://github.com/k8gb-io/k8gb/issues/1298)
- 🟢 Revisit github workflow pipelines [\#1297](https://github.com/k8gb-io/k8gb/issues/1297)
- HelmChart values validations  [\#1267](https://github.com/k8gb-io/k8gb/issues/1267)
- CNCF TOC annual review due [\#1206](https://github.com/k8gb-io/k8gb/issues/1206)
- flaky: yet another non-deterministic tests failure [\#974](https://github.com/k8gb-io/k8gb/issues/974)

**Merged pull requests:**

- RELEASE: v0.13.0 [\#1631](https://github.com/k8gb-io/k8gb/pull/1631) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1628](https://github.com/k8gb-io/k8gb/pull/1628) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump Core Dependencies [\#1627](https://github.com/k8gb-io/k8gb/pull/1627) ([kuritka](https://github.com/kuritka))
- Update scorecard-action [\#1626](https://github.com/k8gb-io/k8gb/pull/1626) ([ytsarev](https://github.com/ytsarev))
- remove non-working auto merge [\#1625](https://github.com/k8gb-io/k8gb/pull/1625) ([abaguas](https://github.com/abaguas))
- fix\(deps\): update module github.com/gruntwork-io/terratest to v0.46.16 [\#1622](https://github.com/k8gb-io/k8gb/pull/1622) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to d33b6f6 [\#1616](https://github.com/k8gb-io/k8gb/pull/1616) ([renovate[bot]](https://github.com/apps/renovate))
- Increase number of renovate bot PRs [\#1615](https://github.com/k8gb-io/k8gb/pull/1615) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update golangci/golangci-lint-action digest to 2c01d26 [\#1614](https://github.com/k8gb-io/k8gb/pull/1614) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 43e532b [\#1613](https://github.com/k8gb-io/k8gb/pull/1613) ([renovate[bot]](https://github.com/apps/renovate))
- Switch goreleaser to buildx [\#1612](https://github.com/k8gb-io/k8gb/pull/1612) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update endbug/add-and-commit digest to ccb0550 [\#1611](https://github.com/k8gb-io/k8gb/pull/1611) ([renovate[bot]](https://github.com/apps/renovate))
- Do not group upgrades of dependencies on major version 0 [\#1610](https://github.com/k8gb-io/k8gb/pull/1610) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update docker/build-push-action digest to 1a16264 [\#1608](https://github.com/k8gb-io/k8gb/pull/1608) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 67f9e1b [\#1607](https://github.com/k8gb-io/k8gb/pull/1607) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 9b7c22c [\#1606](https://github.com/k8gb-io/k8gb/pull/1606) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 692973e [\#1605](https://github.com/k8gb-io/k8gb/pull/1605) ([renovate[bot]](https://github.com/apps/renovate))
- Bump dependencies - Low Impact [\#1604](https://github.com/k8gb-io/k8gb/pull/1604) ([kuritka](https://github.com/kuritka))
- Migration GO to 1.22.3  [\#1603](https://github.com/k8gb-io/k8gb/pull/1603) ([kuritka](https://github.com/kuritka))
- remove deprecated GoKart analysis [\#1602](https://github.com/k8gb-io/k8gb/pull/1602) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1601](https://github.com/k8gb-io/k8gb/pull/1601) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump mocks [\#1600](https://github.com/k8gb-io/k8gb/pull/1600) ([kuritka](https://github.com/kuritka))
- Bump golangci to v1.59.1 [\#1599](https://github.com/k8gb-io/k8gb/pull/1599) ([kuritka](https://github.com/kuritka))
- Bump ControllerGen, CRD  [\#1598](https://github.com/k8gb-io/k8gb/pull/1598) ([kuritka](https://github.com/kuritka))
- Unit Tests: limit warnings, fix racing [\#1597](https://github.com/k8gb-io/k8gb/pull/1597) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update golangci/golangci-lint-action digest to 031a2fc [\#1596](https://github.com/k8gb-io/k8gb/pull/1596) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 86c2bd0 [\#1595](https://github.com/k8gb-io/k8gb/pull/1595) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 3a0863c [\#1594](https://github.com/k8gb-io/k8gb/pull/1594) ([renovate[bot]](https://github.com/apps/renovate))
- Azure secret reference refactoring and enhancement [\#1593](https://github.com/k8gb-io/k8gb/pull/1593) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update step-security/harden-runner digest to 6d3c2fe [\#1592](https://github.com/k8gb-io/k8gb/pull/1592) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to e30bbbb [\#1591](https://github.com/k8gb-io/k8gb/pull/1591) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1590](https://github.com/k8gb-io/k8gb/pull/1590) ([github-actions[bot]](https://github.com/apps/github-actions))
- Switch to multiarch external-dns image build [\#1589](https://github.com/k8gb-io/k8gb/pull/1589) ([ytsarev](https://github.com/ytsarev))
- Fix OLM workflow reference [\#1587](https://github.com/k8gb-io/k8gb/pull/1587) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1586](https://github.com/k8gb-io/k8gb/pull/1586) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update goreleaser/goreleaser-action digest to 286f3b1 [\#1584](https://github.com/k8gb-io/k8gb/pull/1584) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 8f1a6fe [\#1583](https://github.com/k8gb-io/k8gb/pull/1583) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 8032b26 [\#1582](https://github.com/k8gb-io/k8gb/pull/1582) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 2bce17f [\#1581](https://github.com/k8gb-io/k8gb/pull/1581) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to ca052bb [\#1579](https://github.com/k8gb-io/k8gb/pull/1579) ([renovate[bot]](https://github.com/apps/renovate))
- Bring RFC2136 doc reference to front page [\#1578](https://github.com/k8gb-io/k8gb/pull/1578) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update peter-evans/create-pull-request digest to b5ed4c3 [\#1577](https://github.com/k8gb-io/k8gb/pull/1577) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 0d4c9c5 [\#1576](https://github.com/k8gb-io/k8gb/pull/1576) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to ef6cba3 [\#1575](https://github.com/k8gb-io/k8gb/pull/1575) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to e1ff6fb [\#1574](https://github.com/k8gb-io/k8gb/pull/1574) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update rancher/k3s docker tag to v1.30.1 [\#1573](https://github.com/k8gb-io/k8gb/pull/1573) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to add199b [\#1572](https://github.com/k8gb-io/k8gb/pull/1572) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to f4f3f44 [\#1571](https://github.com/k8gb-io/k8gb/pull/1571) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to bdffaf9 [\#1570](https://github.com/k8gb-io/k8gb/pull/1570) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 4655d13 [\#1569](https://github.com/k8gb-io/k8gb/pull/1569) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to b1bd8da [\#1568](https://github.com/k8gb-io/k8gb/pull/1568) ([renovate[bot]](https://github.com/apps/renovate))
- Downgrade scorecard action to one that worked [\#1567](https://github.com/k8gb-io/k8gb/pull/1567) ([jkremser](https://github.com/jkremser))
- Extend k8gb references list [\#1565](https://github.com/k8gb-io/k8gb/pull/1565) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update github/codeql-action digest to 63d519c [\#1564](https://github.com/k8gb-io/k8gb/pull/1564) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to b80ff79 [\#1563](https://github.com/k8gb-io/k8gb/pull/1563) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to 9ff9d14 [\#1562](https://github.com/k8gb-io/k8gb/pull/1562) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 0d9161c [\#1561](https://github.com/k8gb-io/k8gb/pull/1561) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 2a53c6c [\#1560](https://github.com/k8gb-io/k8gb/pull/1560) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1559](https://github.com/k8gb-io/k8gb/pull/1559) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update rancher/k3s docker tag to v1.30.0 [\#1558](https://github.com/k8gb-io/k8gb/pull/1558) ([renovate[bot]](https://github.com/apps/renovate))
- Decouple gslb from the kubernetes Ingress resource [\#1557](https://github.com/k8gb-io/k8gb/pull/1557) ([abaguas](https://github.com/abaguas))
- Switch to -k3s1 tags and also bump k8s to v1.29.2 [\#1556](https://github.com/k8gb-io/k8gb/pull/1556) ([jkremser](https://github.com/jkremser))
- Rancher changed the suffix from k3s2 back to k3s1 [\#1555](https://github.com/k8gb-io/k8gb/pull/1555) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update golangci/golangci-lint-action digest to abbeba8 [\#1554](https://github.com/k8gb-io/k8gb/pull/1554) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 61a4668 [\#1553](https://github.com/k8gb-io/k8gb/pull/1553) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 70fccc7 [\#1552](https://github.com/k8gb-io/k8gb/pull/1552) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 6003d32 [\#1551](https://github.com/k8gb-io/k8gb/pull/1551) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 44c2b7a [\#1550](https://github.com/k8gb-io/k8gb/pull/1550) ([renovate[bot]](https://github.com/apps/renovate))
- Queue reconciliation of all GSLBs that reference the same endpoint [\#1549](https://github.com/k8gb-io/k8gb/pull/1549) ([abaguas](https://github.com/abaguas))
- Helm supports extra env, volumes and volume mounts for externaldns [\#1548](https://github.com/k8gb-io/k8gb/pull/1548) ([abaguas](https://github.com/abaguas))
- chore\(deps\): update github/codeql-action digest to 4a51972 [\#1547](https://github.com/k8gb-io/k8gb/pull/1547) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 15410bd [\#1546](https://github.com/k8gb-io/k8gb/pull/1546) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 5742e2a [\#1545](https://github.com/k8gb-io/k8gb/pull/1545) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to eb539f4 [\#1544](https://github.com/k8gb-io/k8gb/pull/1544) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to a4f60bb [\#1543](https://github.com/k8gb-io/k8gb/pull/1543) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 4ebadbc [\#1542](https://github.com/k8gb-io/k8gb/pull/1542) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 552bf37 [\#1541](https://github.com/k8gb-io/k8gb/pull/1541) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to c8d7904 [\#1540](https://github.com/k8gb-io/k8gb/pull/1540) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to 84931c6 [\#1539](https://github.com/k8gb-io/k8gb/pull/1539) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 9153d83 [\#1538](https://github.com/k8gb-io/k8gb/pull/1538) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 8459bc0 [\#1537](https://github.com/k8gb-io/k8gb/pull/1537) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 82edfe2 [\#1536](https://github.com/k8gb-io/k8gb/pull/1536) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to b06cde3 [\#1535](https://github.com/k8gb-io/k8gb/pull/1535) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 7e6f776 [\#1534](https://github.com/k8gb-io/k8gb/pull/1534) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 019c5ec [\#1533](https://github.com/k8gb-io/k8gb/pull/1533) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to b3d56b9 [\#1532](https://github.com/k8gb-io/k8gb/pull/1532) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to c55203c [\#1531](https://github.com/k8gb-io/k8gb/pull/1531) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to c4fb451 [\#1530](https://github.com/k8gb-io/k8gb/pull/1530) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to e3c1789 [\#1529](https://github.com/k8gb-io/k8gb/pull/1529) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to f09f1a7 [\#1528](https://github.com/k8gb-io/k8gb/pull/1528) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 0d20c4c [\#1527](https://github.com/k8gb-io/k8gb/pull/1527) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 38ab09c [\#1526](https://github.com/k8gb-io/k8gb/pull/1526) ([renovate[bot]](https://github.com/apps/renovate))
- Documented Azure DNS deployment [\#1525](https://github.com/k8gb-io/k8gb/pull/1525) ([infbase](https://github.com/infbase))
- chore\(deps\): update peter-evans/create-pull-request digest to 36ef0ed [\#1524](https://github.com/k8gb-io/k8gb/pull/1524) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to f8bc7f4 [\#1523](https://github.com/k8gb-io/k8gb/pull/1523) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 1c270d0 [\#1521](https://github.com/k8gb-io/k8gb/pull/1521) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to c1ec8d2 [\#1520](https://github.com/k8gb-io/k8gb/pull/1520) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to e7ffdcc [\#1519](https://github.com/k8gb-io/k8gb/pull/1519) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 5f4866a [\#1518](https://github.com/k8gb-io/k8gb/pull/1518) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 8500972 [\#1517](https://github.com/k8gb-io/k8gb/pull/1517) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to cb9365b [\#1516](https://github.com/k8gb-io/k8gb/pull/1516) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 61b2863 [\#1515](https://github.com/k8gb-io/k8gb/pull/1515) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 84ba7fb [\#1514](https://github.com/k8gb-io/k8gb/pull/1514) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to c21f56a [\#1513](https://github.com/k8gb-io/k8gb/pull/1513) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to e637d2b [\#1512](https://github.com/k8gb-io/k8gb/pull/1512) ([renovate[bot]](https://github.com/apps/renovate))
- Local registry setup optimization [\#1511](https://github.com/k8gb-io/k8gb/pull/1511) ([ytsarev](https://github.com/ytsarev))
- Change coredns extra\_plugins to array type [\#1510](https://github.com/k8gb-io/k8gb/pull/1510) ([infbase](https://github.com/infbase))
- Local registry mirror for local setup [\#1509](https://github.com/k8gb-io/k8gb/pull/1509) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update fossa-contrib/fossa-action digest to 44bb86a [\#1508](https://github.com/k8gb-io/k8gb/pull/1508) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 3d81734 [\#1507](https://github.com/k8gb-io/k8gb/pull/1507) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to bda5ade [\#1506](https://github.com/k8gb-io/k8gb/pull/1506) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 66db41e [\#1505](https://github.com/k8gb-io/k8gb/pull/1505) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 090ca15 [\#1504](https://github.com/k8gb-io/k8gb/pull/1504) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 294b6df [\#1503](https://github.com/k8gb-io/k8gb/pull/1503) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1501](https://github.com/k8gb-io/k8gb/pull/1501) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update fossa-contrib/fossa-action digest to cea6587 [\#1500](https://github.com/k8gb-io/k8gb/pull/1500) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 70a41ab [\#1499](https://github.com/k8gb-io/k8gb/pull/1499) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update benc-uk/workflow-dispatch digest to 25b02cc [\#1498](https://github.com/k8gb-io/k8gb/pull/1498) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to d458978 [\#1497](https://github.com/k8gb-io/k8gb/pull/1497) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to e92390c [\#1496](https://github.com/k8gb-io/k8gb/pull/1496) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to cd7d8d6 [\#1495](https://github.com/k8gb-io/k8gb/pull/1495) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 2cdde99 [\#1494](https://github.com/k8gb-io/k8gb/pull/1494) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to c2b1114 [\#1493](https://github.com/k8gb-io/k8gb/pull/1493) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to f055b5e [\#1492](https://github.com/k8gb-io/k8gb/pull/1492) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 0bc74ce [\#1491](https://github.com/k8gb-io/k8gb/pull/1491) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to d9401f1 [\#1490](https://github.com/k8gb-io/k8gb/pull/1490) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to af5a7ed [\#1489](https://github.com/k8gb-io/k8gb/pull/1489) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 2fa207a [\#1488](https://github.com/k8gb-io/k8gb/pull/1488) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 8eb1f6a [\#1487](https://github.com/k8gb-io/k8gb/pull/1487) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to b3a2c5d [\#1486](https://github.com/k8gb-io/k8gb/pull/1486) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update heinrichreimer/github-changelog-generator-action digest to 981f332 [\#1485](https://github.com/k8gb-io/k8gb/pull/1485) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 79d0b9f [\#1484](https://github.com/k8gb-io/k8gb/pull/1484) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update heinrichreimer/github-changelog-generator-action digest to fbf04f8 [\#1483](https://github.com/k8gb-io/k8gb/pull/1483) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 5fa9b09 [\#1482](https://github.com/k8gb-io/k8gb/pull/1482) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 0cea014 [\#1481](https://github.com/k8gb-io/k8gb/pull/1481) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to aee94dd [\#1480](https://github.com/k8gb-io/k8gb/pull/1480) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update jnorwood/helm-docs docker digest to 717bd8f [\#1479](https://github.com/k8gb-io/k8gb/pull/1479) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update stackrox/kube-linter-action digest to e5759fa [\#1478](https://github.com/k8gb-io/k8gb/pull/1478) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to bac6da8 [\#1477](https://github.com/k8gb-io/k8gb/pull/1477) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 831ca17 [\#1476](https://github.com/k8gb-io/k8gb/pull/1476) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 7548f36 [\#1475](https://github.com/k8gb-io/k8gb/pull/1475) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to a4f52f8 [\#1474](https://github.com/k8gb-io/k8gb/pull/1474) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to baf3361 [\#1473](https://github.com/k8gb-io/k8gb/pull/1473) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update stackrox/kube-linter-action digest to 5792edc [\#1472](https://github.com/k8gb-io/k8gb/pull/1472) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 27463c1 [\#1471](https://github.com/k8gb-io/k8gb/pull/1471) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update jnorwood/helm-docs docker digest to 361f80f [\#1470](https://github.com/k8gb-io/k8gb/pull/1470) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 905ae4a [\#1469](https://github.com/k8gb-io/k8gb/pull/1469) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 5139682 [\#1468](https://github.com/k8gb-io/k8gb/pull/1468) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to d2dd135 [\#1467](https://github.com/k8gb-io/k8gb/pull/1467) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to b3eddbb [\#1466](https://github.com/k8gb-io/k8gb/pull/1466) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update stackrox/kube-linter-action digest to bc9b408 [\#1465](https://github.com/k8gb-io/k8gb/pull/1465) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to a74dcdb [\#1464](https://github.com/k8gb-io/k8gb/pull/1464) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to b32f140 [\#1463](https://github.com/k8gb-io/k8gb/pull/1463) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 696b757 [\#1462](https://github.com/k8gb-io/k8gb/pull/1462) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 982d934 [\#1461](https://github.com/k8gb-io/k8gb/pull/1461) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to bf8c75e [\#1460](https://github.com/k8gb-io/k8gb/pull/1460) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to aadec89 [\#1459](https://github.com/k8gb-io/k8gb/pull/1459) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 43d39c6 [\#1458](https://github.com/k8gb-io/k8gb/pull/1458) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 592977e [\#1457](https://github.com/k8gb-io/k8gb/pull/1457) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 19c6b8e [\#1456](https://github.com/k8gb-io/k8gb/pull/1456) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 95ee72e [\#1455](https://github.com/k8gb-io/k8gb/pull/1455) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 52b846a [\#1454](https://github.com/k8gb-io/k8gb/pull/1454) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 062d24c [\#1453](https://github.com/k8gb-io/k8gb/pull/1453) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to c2fbb34 [\#1452](https://github.com/k8gb-io/k8gb/pull/1452) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 552a57d [\#1451](https://github.com/k8gb-io/k8gb/pull/1451) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 0ce9708 [\#1450](https://github.com/k8gb-io/k8gb/pull/1450) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to df032d2 [\#1449](https://github.com/k8gb-io/k8gb/pull/1449) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to ef09cda [\#1448](https://github.com/k8gb-io/k8gb/pull/1448) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 83a00bc [\#1447](https://github.com/k8gb-io/k8gb/pull/1447) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 65b0987 [\#1446](https://github.com/k8gb-io/k8gb/pull/1446) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update terraform terraform-aws-modules/eks/aws to v20 [\#1445](https://github.com/k8gb-io/k8gb/pull/1445) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 94b86e1 [\#1444](https://github.com/k8gb-io/k8gb/pull/1444) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to a83e3d1 [\#1443](https://github.com/k8gb-io/k8gb/pull/1443) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 51ec2d0 [\#1442](https://github.com/k8gb-io/k8gb/pull/1442) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to bc64d12 [\#1441](https://github.com/k8gb-io/k8gb/pull/1441) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update rancher/k3s docker tag to v1.29.1 [\#1440](https://github.com/k8gb-io/k8gb/pull/1440) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to e0743ed [\#1439](https://github.com/k8gb-io/k8gb/pull/1439) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 783dd39 [\#1438](https://github.com/k8gb-io/k8gb/pull/1438) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 3cfe3a4 [\#1437](https://github.com/k8gb-io/k8gb/pull/1437) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 8781a82 [\#1436](https://github.com/k8gb-io/k8gb/pull/1436) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 4976231 [\#1435](https://github.com/k8gb-io/k8gb/pull/1435) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1434](https://github.com/k8gb-io/k8gb/pull/1434) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update goreleaser/goreleaser-action digest to d50b0c4 [\#1433](https://github.com/k8gb-io/k8gb/pull/1433) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 1515e2b [\#1432](https://github.com/k8gb-io/k8gb/pull/1432) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 4c0ff1c [\#1431](https://github.com/k8gb-io/k8gb/pull/1431) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to a109826 [\#1430](https://github.com/k8gb-io/k8gb/pull/1430) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to 6c3b1c9 [\#1429](https://github.com/k8gb-io/k8gb/pull/1429) ([renovate[bot]](https://github.com/apps/renovate))
- Allow to change dnsPolicy of ExternalDNS deployment [\#1428](https://github.com/k8gb-io/k8gb/pull/1428) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update peter-evans/create-pull-request digest to b1ddad2 [\#1427](https://github.com/k8gb-io/k8gb/pull/1427) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to e345133 [\#1426](https://github.com/k8gb-io/k8gb/pull/1426) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 4f1facf [\#1425](https://github.com/k8gb-io/k8gb/pull/1425) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 0e8f5bf [\#1424](https://github.com/k8gb-io/k8gb/pull/1424) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to d00351b [\#1423](https://github.com/k8gb-io/k8gb/pull/1423) ([renovate[bot]](https://github.com/apps/renovate))
- Add support of secret based AuthN/Z for Route53 [\#1422](https://github.com/k8gb-io/k8gb/pull/1422) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update fossa-contrib/fossa-action digest to c5a9622 [\#1421](https://github.com/k8gb-io/k8gb/pull/1421) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 94d76d3 [\#1420](https://github.com/k8gb-io/k8gb/pull/1420) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to a94899b [\#1419](https://github.com/k8gb-io/k8gb/pull/1419) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 69c27ea [\#1418](https://github.com/k8gb-io/k8gb/pull/1418) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 4c931d0 [\#1417](https://github.com/k8gb-io/k8gb/pull/1417) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 26f96df [\#1416](https://github.com/k8gb-io/k8gb/pull/1416) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 2221aee [\#1415](https://github.com/k8gb-io/k8gb/pull/1415) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 5e702fd [\#1414](https://github.com/k8gb-io/k8gb/pull/1414) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 25f779c [\#1413](https://github.com/k8gb-io/k8gb/pull/1413) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 695d990 [\#1412](https://github.com/k8gb-io/k8gb/pull/1412) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to dece111 [\#1411](https://github.com/k8gb-io/k8gb/pull/1411) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 2f00a73 [\#1410](https://github.com/k8gb-io/k8gb/pull/1410) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 694cdab [\#1409](https://github.com/k8gb-io/k8gb/pull/1409) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to d0c8484 [\#1408](https://github.com/k8gb-io/k8gb/pull/1408) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 82dc12e [\#1407](https://github.com/k8gb-io/k8gb/pull/1407) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to e38f944 [\#1406](https://github.com/k8gb-io/k8gb/pull/1406) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 60fc256 [\#1405](https://github.com/k8gb-io/k8gb/pull/1405) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to f65ecd0 [\#1404](https://github.com/k8gb-io/k8gb/pull/1404) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 75fd00b [\#1403](https://github.com/k8gb-io/k8gb/pull/1403) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 3c5e1ca [\#1402](https://github.com/k8gb-io/k8gb/pull/1402) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 14707cd [\#1401](https://github.com/k8gb-io/k8gb/pull/1401) ([renovate[bot]](https://github.com/apps/renovate))
- aws setup - docs [\#1400](https://github.com/k8gb-io/k8gb/pull/1400) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update fossa-contrib/fossa-action digest to 45b9f38 [\#1399](https://github.com/k8gb-io/k8gb/pull/1399) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 9653106 [\#1398](https://github.com/k8gb-io/k8gb/pull/1398) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to e023565 [\#1397](https://github.com/k8gb-io/k8gb/pull/1397) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 1eb3cb2 [\#1396](https://github.com/k8gb-io/k8gb/pull/1396) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to cd94990 [\#1395](https://github.com/k8gb-io/k8gb/pull/1395) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to ed570ae [\#1394](https://github.com/k8gb-io/k8gb/pull/1394) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 5e5e72e [\#1393](https://github.com/k8gb-io/k8gb/pull/1393) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 3efd423 [\#1392](https://github.com/k8gb-io/k8gb/pull/1392) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 3516b7f [\#1391](https://github.com/k8gb-io/k8gb/pull/1391) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to e3beac8 [\#1390](https://github.com/k8gb-io/k8gb/pull/1390) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to e6a47e2 [\#1389](https://github.com/k8gb-io/k8gb/pull/1389) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to fd55bb0 [\#1388](https://github.com/k8gb-io/k8gb/pull/1388) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 8516954 [\#1387](https://github.com/k8gb-io/k8gb/pull/1387) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to cd4edef [\#1386](https://github.com/k8gb-io/k8gb/pull/1386) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 08ae9bf [\#1385](https://github.com/k8gb-io/k8gb/pull/1385) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 216127f [\#1384](https://github.com/k8gb-io/k8gb/pull/1384) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to e345646 [\#1383](https://github.com/k8gb-io/k8gb/pull/1383) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to ee9b8ab [\#1382](https://github.com/k8gb-io/k8gb/pull/1382) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update terraform terraform-aws-modules/iam/aws to v5 [\#1381](https://github.com/k8gb-io/k8gb/pull/1381) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update terraform terraform-aws-modules/eks/aws to v19 [\#1380](https://github.com/k8gb-io/k8gb/pull/1380) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 5ac05db [\#1379](https://github.com/k8gb-io/k8gb/pull/1379) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update jnorwood/helm-docs docker digest to 29fb3ec [\#1378](https://github.com/k8gb-io/k8gb/pull/1378) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 86abc3c [\#1377](https://github.com/k8gb-io/k8gb/pull/1377) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 596b173 [\#1376](https://github.com/k8gb-io/k8gb/pull/1376) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to a0b881c [\#1375](https://github.com/k8gb-io/k8gb/pull/1375) ([renovate[bot]](https://github.com/apps/renovate))
- Fix last flaky terratest [\#1374](https://github.com/k8gb-io/k8gb/pull/1374) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update dependency k8gb-io/k8gb to v0.12.2 [\#1373](https://github.com/k8gb-io/k8gb/pull/1373) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 79bba85 [\#1372](https://github.com/k8gb-io/k8gb/pull/1372) ([renovate[bot]](https://github.com/apps/renovate))
- Don't let OLM job invocations fail the helm pipeline job + fix the second invocation [\#1371](https://github.com/k8gb-io/k8gb/pull/1371) ([jkremser](https://github.com/jkremser))
- renovate: fix new line + don't group the pr with library bumps [\#1370](https://github.com/k8gb-io/k8gb/pull/1370) ([jkremser](https://github.com/jkremser))
- Update Offline Changelog [\#1369](https://github.com/k8gb-io/k8gb/pull/1369) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1368](https://github.com/k8gb-io/k8gb/pull/1368) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update actions/upload-artifact digest to cf8714c [\#1366](https://github.com/k8gb-io/k8gb/pull/1366) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update terraform aws to v5 [\#1357](https://github.com/k8gb-io/k8gb/pull/1357) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action action to v3 [\#1356](https://github.com/k8gb-io/k8gb/pull/1356) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to f54720a [\#1353](https://github.com/k8gb-io/k8gb/pull/1353) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update all non-major dependencies [\#1052](https://github.com/k8gb-io/k8gb/pull/1052) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.12.2](https://github.com/k8gb-io/k8gb/tree/v0.12.2) (2023-12-21)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.11.5...v0.12.2)

**Implemented enhancements:**

- Implement weighted round robin load balancing strategy [\#50](https://github.com/k8gb-io/k8gb/issues/50)

**Fixed bugs:**

- \[Bug\] Terratest racing  [\#902](https://github.com/k8gb-io/k8gb/issues/902)

**Closed issues:**

- Release pipeline fails with cosign validation [\#1361](https://github.com/k8gb-io/k8gb/issues/1361)
- "Additional property cloudflare is not allowed" appears when deploying Cloudflare integration [\#1339](https://github.com/k8gb-io/k8gb/issues/1339)
- Security slam [\#1309](https://github.com/k8gb-io/k8gb/issues/1309)
- Track the impact of HashiCorp license MPL -\> BSL [\#1224](https://github.com/k8gb-io/k8gb/issues/1224)
- Helm template does not support GSS-TSIG configuration for ExternalDNS [\#1061](https://github.com/k8gb-io/k8gb/issues/1061)
- Cloudflare EdgeDNS support [\#944](https://github.com/k8gb-io/k8gb/issues/944)
- Deploy k8gb on MS Azure using Private DNS [\#929](https://github.com/k8gb-io/k8gb/issues/929)
- Cloudflare GSLB support [\#884](https://github.com/k8gb-io/k8gb/issues/884)

**Merged pull requests:**

- RELEASE: v0.12.2 [\#1367](https://github.com/k8gb-io/k8gb/pull/1367) ([jkremser](https://github.com/jkremser))
- Fix cosign-installer version across whole release pipeline [\#1365](https://github.com/k8gb-io/k8gb/pull/1365) ([ytsarev](https://github.com/ytsarev))
- RELEASE: v0.12.1 [\#1364](https://github.com/k8gb-io/k8gb/pull/1364) ([ytsarev](https://github.com/ytsarev))
- Fix cosign install part of the release pipeline [\#1362](https://github.com/k8gb-io/k8gb/pull/1362) ([ytsarev](https://github.com/ytsarev))
- RELEASE: v0.12.0 [\#1359](https://github.com/k8gb-io/k8gb/pull/1359) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1358](https://github.com/k8gb-io/k8gb/pull/1358) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update actions/upload-artifact action to v4 [\#1355](https://github.com/k8gb-io/k8gb/pull/1355) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout action to v4 [\#1354](https://github.com/k8gb-io/k8gb/pull/1354) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update rancher/k3s docker tag to v1.28.4 [\#1352](https://github.com/k8gb-io/k8gb/pull/1352) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 9e49b18 [\#1351](https://github.com/k8gb-io/k8gb/pull/1351) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/upload-artifact digest to 3530730 [\#1350](https://github.com/k8gb-io/k8gb/pull/1350) ([renovate[bot]](https://github.com/apps/renovate))
- Let renovate update the k3d manifests [\#1349](https://github.com/k8gb-io/k8gb/pull/1349) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update goreleaser/goreleaser-action digest to e0e636a [\#1347](https://github.com/k8gb-io/k8gb/pull/1347) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 50372b6 [\#1346](https://github.com/k8gb-io/k8gb/pull/1346) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 511f073 [\#1344](https://github.com/k8gb-io/k8gb/pull/1344) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to 2d93cbd [\#1343](https://github.com/k8gb-io/k8gb/pull/1343) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 3d58c27 [\#1342](https://github.com/k8gb-io/k8gb/pull/1342) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1341](https://github.com/k8gb-io/k8gb/pull/1341) ([github-actions[bot]](https://github.com/apps/github-actions))
- Fix flaky terratests [\#1340](https://github.com/k8gb-io/k8gb/pull/1340) ([ytsarev](https://github.com/ytsarev))
- Bump k8s version of k3s from 1.25 to 1.28 [\#1338](https://github.com/k8gb-io/k8gb/pull/1338) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update docker/build-push-action digest to 9f6f8c9 [\#1337](https://github.com/k8gb-io/k8gb/pull/1337) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1336](https://github.com/k8gb-io/k8gb/pull/1336) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update github/codeql-action digest to 0d0a53c [\#1335](https://github.com/k8gb-io/k8gb/pull/1335) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to ea8b747 [\#1334](https://github.com/k8gb-io/k8gb/pull/1334) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 981ff87 [\#1333](https://github.com/k8gb-io/k8gb/pull/1333) ([renovate[bot]](https://github.com/apps/renovate))
- Add mandatory endpoints field [\#1332](https://github.com/k8gb-io/k8gb/pull/1332) ([k0da](https://github.com/k0da))
- chore\(deps\): update endbug/add-and-commit digest to ff23514 [\#1331](https://github.com/k8gb-io/k8gb/pull/1331) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to d7c27ba [\#1329](https://github.com/k8gb-io/k8gb/pull/1329) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update jnorwood/helm-docs docker digest to c9b1a27 [\#1328](https://github.com/k8gb-io/k8gb/pull/1328) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 8fa7dff [\#1327](https://github.com/k8gb-io/k8gb/pull/1327) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 137a1e0 [\#1326](https://github.com/k8gb-io/k8gb/pull/1326) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to dcc8860 [\#1325](https://github.com/k8gb-io/k8gb/pull/1325) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to f9b26c1 [\#1324](https://github.com/k8gb-io/k8gb/pull/1324) ([renovate[bot]](https://github.com/apps/renovate))
- Skip terratest for renovate PRs [\#1321](https://github.com/k8gb-io/k8gb/pull/1321) ([jkremser](https://github.com/jkremser))
- Let renovate automatically update the SECURITY-INSIGHTS.yml file  [\#1320](https://github.com/k8gb-io/k8gb/pull/1320) ([jkremser](https://github.com/jkremser))
- placing the self-assessment under correct section [\#1319](https://github.com/k8gb-io/k8gb/pull/1319) ([jkremser](https://github.com/jkremser))
- ignore self\_assessment check in .clomonitor.yml [\#1318](https://github.com/k8gb-io/k8gb/pull/1318) ([jkremser](https://github.com/jkremser))
- Add first shot of self-assessment.md file [\#1317](https://github.com/k8gb-io/k8gb/pull/1317) ([jkremser](https://github.com/jkremser))
- Add env-dependencies-policy to SECURITY-INSIGHTS.yml [\#1316](https://github.com/k8gb-io/k8gb/pull/1316) ([jkremser](https://github.com/jkremser))
- Add SECURITY-INSIGHTS.yml [\#1315](https://github.com/k8gb-io/k8gb/pull/1315) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update docker/login-action digest to 1f401f7 [\#1313](https://github.com/k8gb-io/k8gb/pull/1313) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update heinrichreimer/github-changelog-generator-action digest to e60b5a2 [\#1311](https://github.com/k8gb-io/k8gb/pull/1311) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to c9c250b [\#1310](https://github.com/k8gb-io/k8gb/pull/1310) ([renovate[bot]](https://github.com/apps/renovate))
- add k8gb to community-operators-prod [\#1308](https://github.com/k8gb-io/k8gb/pull/1308) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update endbug/add-and-commit digest to 7e09883 [\#1307](https://github.com/k8gb-io/k8gb/pull/1307) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to b4ffde6 [\#1306](https://github.com/k8gb-io/k8gb/pull/1306) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 4b1e98b [\#1305](https://github.com/k8gb-io/k8gb/pull/1305) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to a291b7c [\#1304](https://github.com/k8gb-io/k8gb/pull/1304) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 781a325 [\#1303](https://github.com/k8gb-io/k8gb/pull/1303) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to f75f66c [\#1296](https://github.com/k8gb-io/k8gb/pull/1296) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 8530928 [\#1295](https://github.com/k8gb-io/k8gb/pull/1295) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update accurics/terrascan-action digest to a4b0f7e [\#1294](https://github.com/k8gb-io/k8gb/pull/1294) ([renovate[bot]](https://github.com/apps/renovate))
- added Eficode to ADOPTERS [\#1293](https://github.com/k8gb-io/k8gb/pull/1293) ([punasusi](https://github.com/punasusi))
- chore\(deps\): update endbug/add-and-commit digest to 70e21b3 [\#1292](https://github.com/k8gb-io/k8gb/pull/1292) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to fdf7f43 [\#1291](https://github.com/k8gb-io/k8gb/pull/1291) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 44dd992 [\#1290](https://github.com/k8gb-io/k8gb/pull/1290) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to a67b110 [\#1288](https://github.com/k8gb-io/k8gb/pull/1288) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to ba5a8dc [\#1287](https://github.com/k8gb-io/k8gb/pull/1287) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 517782a [\#1286](https://github.com/k8gb-io/k8gb/pull/1286) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 29dfaea [\#1285](https://github.com/k8gb-io/k8gb/pull/1285) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to e09eda3 [\#1284](https://github.com/k8gb-io/k8gb/pull/1284) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 6243c6c [\#1283](https://github.com/k8gb-io/k8gb/pull/1283) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to c925fb1 [\#1282](https://github.com/k8gb-io/k8gb/pull/1282) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to a370ce3 [\#1281](https://github.com/k8gb-io/k8gb/pull/1281) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to e130747 [\#1280](https://github.com/k8gb-io/k8gb/pull/1280) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 8ade135 [\#1279](https://github.com/k8gb-io/k8gb/pull/1279) ([renovate[bot]](https://github.com/apps/renovate))
- Cloudflare support [\#1278](https://github.com/k8gb-io/k8gb/pull/1278) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update fossa-contrib/fossa-action digest to 3cf6ffc [\#1277](https://github.com/k8gb-io/k8gb/pull/1277) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to bfd2fb3 [\#1276](https://github.com/k8gb-io/k8gb/pull/1276) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to d5b0d23 [\#1274](https://github.com/k8gb-io/k8gb/pull/1274) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 4c1b68d [\#1273](https://github.com/k8gb-io/k8gb/pull/1273) ([renovate[bot]](https://github.com/apps/renovate))
- fix: overridden typo [\#1272](https://github.com/k8gb-io/k8gb/pull/1272) ([testwill](https://github.com/testwill))
- Update Offline Changelog [\#1271](https://github.com/k8gb-io/k8gb/pull/1271) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1270](https://github.com/k8gb-io/k8gb/pull/1270) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update github/codeql-action digest to 6a6a824 [\#1265](https://github.com/k8gb-io/k8gb/pull/1265) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 8288cd8 [\#1264](https://github.com/k8gb-io/k8gb/pull/1264) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to b4bedf8 [\#1263](https://github.com/k8gb-io/k8gb/pull/1263) ([renovate[bot]](https://github.com/apps/renovate))
- Helm chart updated for ExternalDNS, rfc2136 provider, in order to support GSS-TSIG authentication configuration. [\#1064](https://github.com/k8gb-io/k8gb/pull/1064) ([v-esteves](https://github.com/v-esteves))



## [v0.11.5](https://github.com/k8gb-io/k8gb/tree/v0.11.5) (2023-09-11)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.11.4...v0.11.5)

**Merged pull requests:**

- RELEASE: v0.11.5 [\#1269](https://github.com/k8gb-io/k8gb/pull/1269) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1268](https://github.com/k8gb-io/k8gb/pull/1268) ([github-actions[bot]](https://github.com/apps/github-actions))
- Change Extra plugins from object to string [\#1266](https://github.com/k8gb-io/k8gb/pull/1266) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update docker/build-push-action digest to 0a97817 [\#1262](https://github.com/k8gb-io/k8gb/pull/1262) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1261](https://github.com/k8gb-io/k8gb/pull/1261) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1260](https://github.com/k8gb-io/k8gb/pull/1260) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update actions/upload-artifact digest to a8a3f3a [\#1258](https://github.com/k8gb-io/k8gb/pull/1258) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 72f2cec [\#1256](https://github.com/k8gb-io/k8gb/pull/1256) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 883490d [\#1250](https://github.com/k8gb-io/k8gb/pull/1250) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.11.4](https://github.com/k8gb-io/k8gb/tree/v0.11.4) (2023-09-07)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.11.2...v0.11.4)

**Implemented enhancements:**

- Extend pipelines with edgeDNS test coverage [\#351](https://github.com/k8gb-io/k8gb/issues/351)

**Closed issues:**

- Deploy k8gb on MS Azure [\#642](https://github.com/k8gb-io/k8gb/issues/642)

**Merged pull requests:**

- RELEASE: v0.11.4 [\#1259](https://github.com/k8gb-io/k8gb/pull/1259) ([kuritka](https://github.com/kuritka))
- Removing @somaritane from CODEOWNERS [\#1257](https://github.com/k8gb-io/k8gb/pull/1257) ([somaritane](https://github.com/somaritane))
- Rancher Fleet support [\#1255](https://github.com/k8gb-io/k8gb/pull/1255) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1254](https://github.com/k8gb-io/k8gb/pull/1254) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update fossa-contrib/fossa-action digest to 8218c80 [\#1253](https://github.com/k8gb-io/k8gb/pull/1253) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to db73408 [\#1252](https://github.com/k8gb-io/k8gb/pull/1252) ([renovate[bot]](https://github.com/apps/renovate))
- Release v0.11.3 [\#1251](https://github.com/k8gb-io/k8gb/pull/1251) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#1249](https://github.com/k8gb-io/k8gb/pull/1249) ([github-actions[bot]](https://github.com/apps/github-actions))
- Allow to enable custom coredns plugins [\#1248](https://github.com/k8gb-io/k8gb/pull/1248) ([kuritka](https://github.com/kuritka))
- Add optionally servicemonitor service and object [\#1247](https://github.com/k8gb-io/k8gb/pull/1247) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update docker/login-action digest to cf8514a [\#1246](https://github.com/k8gb-io/k8gb/pull/1246) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 07d42ec [\#1243](https://github.com/k8gb-io/k8gb/pull/1243) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 8b5e8b7 [\#1242](https://github.com/k8gb-io/k8gb/pull/1242) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 67a450f [\#1241](https://github.com/k8gb-io/k8gb/pull/1241) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to d085b4f [\#1240](https://github.com/k8gb-io/k8gb/pull/1240) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dependency ubuntu to v22 [\#1239](https://github.com/k8gb-io/k8gb/pull/1239) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 0cd7ff0 [\#1238](https://github.com/k8gb-io/k8gb/pull/1238) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to c49c2af [\#1237](https://github.com/k8gb-io/k8gb/pull/1237) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 14877a1 [\#1236](https://github.com/k8gb-io/k8gb/pull/1236) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 5c6b756 [\#1235](https://github.com/k8gb-io/k8gb/pull/1235) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 7739b9b [\#1234](https://github.com/k8gb-io/k8gb/pull/1234) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 9311bf5 [\#1233](https://github.com/k8gb-io/k8gb/pull/1233) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 3a91952 [\#1232](https://github.com/k8gb-io/k8gb/pull/1232) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 0bf3571 [\#1231](https://github.com/k8gb-io/k8gb/pull/1231) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to e683046 [\#1230](https://github.com/k8gb-io/k8gb/pull/1230) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to 394d78e [\#1229](https://github.com/k8gb-io/k8gb/pull/1229) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 3f6dd50 [\#1228](https://github.com/k8gb-io/k8gb/pull/1228) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to a10d0e3 [\#1227](https://github.com/k8gb-io/k8gb/pull/1227) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to cdc2aa9 [\#1226](https://github.com/k8gb-io/k8gb/pull/1226) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to f91c672 [\#1225](https://github.com/k8gb-io/k8gb/pull/1225) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 56932de [\#1223](https://github.com/k8gb-io/k8gb/pull/1223) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 553b6f0 [\#1222](https://github.com/k8gb-io/k8gb/pull/1222) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 4b0752a [\#1221](https://github.com/k8gb-io/k8gb/pull/1221) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to a1670ab [\#1220](https://github.com/k8gb-io/k8gb/pull/1220) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to a252750 [\#1219](https://github.com/k8gb-io/k8gb/pull/1219) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1218](https://github.com/k8gb-io/k8gb/pull/1218) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1217](https://github.com/k8gb-io/k8gb/pull/1217) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update github/codeql-action digest to 2160dd3 [\#1215](https://github.com/k8gb-io/k8gb/pull/1215) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 759299b [\#1214](https://github.com/k8gb-io/k8gb/pull/1214) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to a979406 [\#1210](https://github.com/k8gb-io/k8gb/pull/1210) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.11.2](https://github.com/k8gb-io/k8gb/tree/v0.11.2) (2023-08-04)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.11.1...v0.11.2)

**Closed issues:**

- Help with DNS resolver [\#1178](https://github.com/k8gb-io/k8gb/issues/1178)
- Check `sed` version of `make deploy-full-local-setup` [\#1078](https://github.com/k8gb-io/k8gb/issues/1078)

**Merged pull requests:**

- RELEASE: v0.11.2 [\#1216](https://github.com/k8gb-io/k8gb/pull/1216) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update endbug/add-and-commit digest to cd275fe [\#1213](https://github.com/k8gb-io/k8gb/pull/1213) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 93397be [\#1211](https://github.com/k8gb-io/k8gb/pull/1211) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 4fad532 [\#1209](https://github.com/k8gb-io/k8gb/pull/1209) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 08b314a [\#1208](https://github.com/k8gb-io/k8gb/pull/1208) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 013a1d0 [\#1207](https://github.com/k8gb-io/k8gb/pull/1207) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 6ad584c [\#1205](https://github.com/k8gb-io/k8gb/pull/1205) ([renovate[bot]](https://github.com/apps/renovate))
- Add KCD Bengaluru talk to README [\#1204](https://github.com/k8gb-io/k8gb/pull/1204) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update peter-evans/create-pull-request digest to 5848fcb [\#1203](https://github.com/k8gb-io/k8gb/pull/1203) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to b08bc30 [\#1202](https://github.com/k8gb-io/k8gb/pull/1202) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 0a5a6d5 [\#1201](https://github.com/k8gb-io/k8gb/pull/1201) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to e72d1b3 [\#1200](https://github.com/k8gb-io/k8gb/pull/1200) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to f05b754 [\#1199](https://github.com/k8gb-io/k8gb/pull/1199) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 920a7cb [\#1198](https://github.com/k8gb-io/k8gb/pull/1198) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 4f5a3af [\#1197](https://github.com/k8gb-io/k8gb/pull/1197) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 85c77f1 [\#1196](https://github.com/k8gb-io/k8gb/pull/1196) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 7739ebf [\#1195](https://github.com/k8gb-io/k8gb/pull/1195) ([renovate[bot]](https://github.com/apps/renovate))
- Add OpenSSF Scorecard badge [\#1194](https://github.com/k8gb-io/k8gb/pull/1194) ([ytsarev](https://github.com/ytsarev))
- Create scorecard.yml [\#1193](https://github.com/k8gb-io/k8gb/pull/1193) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update docker/login-action digest to 465a078 [\#1192](https://github.com/k8gb-io/k8gb/pull/1192) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 2eb1c19 [\#1191](https://github.com/k8gb-io/k8gb/pull/1191) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 992f068 [\#1190](https://github.com/k8gb-io/k8gb/pull/1190) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 96f5310 [\#1189](https://github.com/k8gb-io/k8gb/pull/1189) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to ee75796 [\#1188](https://github.com/k8gb-io/k8gb/pull/1188) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to f9efed5 [\#1187](https://github.com/k8gb-io/k8gb/pull/1187) ([renovate[bot]](https://github.com/apps/renovate))
- Add very simple pr template describing the CI [\#1186](https://github.com/k8gb-io/k8gb/pull/1186) ([jkremser](https://github.com/jkremser))
- Fix 1078: don't use -i for sed \(platform differences\) [\#1185](https://github.com/k8gb-io/k8gb/pull/1185) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update actions/setup-go digest to 49bc330 [\#1184](https://github.com/k8gb-io/k8gb/pull/1184) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 7233bd7 [\#1183](https://github.com/k8gb-io/k8gb/pull/1183) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to b8f204c [\#1181](https://github.com/k8gb-io/k8gb/pull/1181) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to a46acc7 [\#1180](https://github.com/k8gb-io/k8gb/pull/1180) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to fc734f8 [\#1179](https://github.com/k8gb-io/k8gb/pull/1179) ([renovate[bot]](https://github.com/apps/renovate))
- Add most recent KubeCon EU 2023 to presentations [\#1177](https://github.com/k8gb-io/k8gb/pull/1177) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update docker/build-push-action digest to 91df6b8 [\#1176](https://github.com/k8gb-io/k8gb/pull/1176) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 8fbd83c [\#1175](https://github.com/k8gb-io/k8gb/pull/1175) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 3724734 [\#1174](https://github.com/k8gb-io/k8gb/pull/1174) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 0d51521 [\#1173](https://github.com/k8gb-io/k8gb/pull/1173) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 95cfca7 [\#1172](https://github.com/k8gb-io/k8gb/pull/1172) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to ae0f311 [\#1171](https://github.com/k8gb-io/k8gb/pull/1171) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 5cddcbc [\#1170](https://github.com/k8gb-io/k8gb/pull/1170) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to fac708d [\#1169](https://github.com/k8gb-io/k8gb/pull/1169) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to deb312c [\#1168](https://github.com/k8gb-io/k8gb/pull/1168) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to c9683ed [\#1167](https://github.com/k8gb-io/k8gb/pull/1167) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to fbc09ca [\#1166](https://github.com/k8gb-io/k8gb/pull/1166) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 4cb9697 [\#1165](https://github.com/k8gb-io/k8gb/pull/1165) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 8ca5570 [\#1164](https://github.com/k8gb-io/k8gb/pull/1164) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to 6dacdfc [\#1163](https://github.com/k8gb-io/k8gb/pull/1163) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 02060fb [\#1162](https://github.com/k8gb-io/k8gb/pull/1162) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 4200808 [\#1161](https://github.com/k8gb-io/k8gb/pull/1161) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to 5d5d342 [\#1160](https://github.com/k8gb-io/k8gb/pull/1160) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to f31a31c [\#1159](https://github.com/k8gb-io/k8gb/pull/1159) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to d6ca3e6 [\#1158](https://github.com/k8gb-io/k8gb/pull/1158) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to da583b0 [\#1157](https://github.com/k8gb-io/k8gb/pull/1157) ([renovate[bot]](https://github.com/apps/renovate))
- Don't let renovate bot to update the versions on the release pipeline [\#1156](https://github.com/k8gb-io/k8gb/pull/1156) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update peter-evans/create-pull-request digest to 9e5b234 [\#1154](https://github.com/k8gb-io/k8gb/pull/1154) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 08e23cc [\#1153](https://github.com/k8gb-io/k8gb/pull/1153) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 0f97d97 [\#1152](https://github.com/k8gb-io/k8gb/pull/1152) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to a9648ea [\#1151](https://github.com/k8gb-io/k8gb/pull/1151) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to aa92ebf [\#1150](https://github.com/k8gb-io/k8gb/pull/1150) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 744db5a [\#1149](https://github.com/k8gb-io/k8gb/pull/1149) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to dd84a95 [\#1148](https://github.com/k8gb-io/k8gb/pull/1148) ([renovate[bot]](https://github.com/apps/renovate))
- Update Offline Changelog [\#1147](https://github.com/k8gb-io/k8gb/pull/1147) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#1143](https://github.com/k8gb-io/k8gb/pull/1143) ([github-actions[bot]](https://github.com/apps/github-actions))
- chore\(deps\): update docker/login-action digest to 40891eb [\#1139](https://github.com/k8gb-io/k8gb/pull/1139) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to f095bcc [\#1137](https://github.com/k8gb-io/k8gb/pull/1137) ([renovate[bot]](https://github.com/apps/renovate))



## [v0.11.1](https://github.com/k8gb-io/k8gb/tree/v0.11.1) (2023-04-20)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.10.0...v0.11.1)

**Implemented enhancements:**

- GO 1.19 migration - terratests [\#956](https://github.com/k8gb-io/k8gb/issues/956)

**Closed issues:**

- Can't deploy k8gb on cluster with existing externalDNS [\#1103](https://github.com/k8gb-io/k8gb/issues/1103)
- Mike pipelines lightweight by default [\#1083](https://github.com/k8gb-io/k8gb/issues/1083)
- Does this project replace ExternalDNS ? [\#1036](https://github.com/k8gb-io/k8gb/issues/1036)
- Geoip does not forward requests to external k8gb instance [\#1031](https://github.com/k8gb-io/k8gb/issues/1031)
- github-changelog-generator-action doing too many requests to git hub api [\#979](https://github.com/k8gb-io/k8gb/issues/979)
- Bring CLOMonitor Score to 100% [\#970](https://github.com/k8gb-io/k8gb/issues/970)

**Merged pull requests:**

- RELEASE: v0.11.1 [\#1146](https://github.com/k8gb-io/k8gb/pull/1146) ([jkremser](https://github.com/jkremser))
- Fix release tagging action [\#1145](https://github.com/k8gb-io/k8gb/pull/1145) ([ytsarev](https://github.com/ytsarev))
- RELEASE: v0.11.0 [\#1144](https://github.com/k8gb-io/k8gb/pull/1144) ([ytsarev](https://github.com/ytsarev))
- Update multi-cluster interoperability diagram [\#1142](https://github.com/k8gb-io/k8gb/pull/1142) ([ytsarev](https://github.com/ytsarev))
- Consume coredns crd plugin with WRR functionality [\#1141](https://github.com/k8gb-io/k8gb/pull/1141) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update anchore/sbom-action digest to ea7104d [\#1138](https://github.com/k8gb-io/k8gb/pull/1138) ([renovate[bot]](https://github.com/apps/renovate))
- Fix 403 in Terrascan workflow [\#1136](https://github.com/k8gb-io/k8gb/pull/1136) ([ytsarev](https://github.com/ytsarev))
- Update Helm Docs [\#1135](https://github.com/k8gb-io/k8gb/pull/1135) ([github-actions[bot]](https://github.com/apps/github-actions))
- Switch to own external-dns fork\(again\) [\#1134](https://github.com/k8gb-io/k8gb/pull/1134) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update docker/build-push-action digest to eafaea8 [\#1133](https://github.com/k8gb-io/k8gb/pull/1133) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 8b40872 [\#1132](https://github.com/k8gb-io/k8gb/pull/1132) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 98f7bbd [\#1131](https://github.com/k8gb-io/k8gb/pull/1131) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 7445622 [\#1130](https://github.com/k8gb-io/k8gb/pull/1130) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 01959cc [\#1129](https://github.com/k8gb-io/k8gb/pull/1129) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update curlimages/curl docker tag to v8 [\#1126](https://github.com/k8gb-io/k8gb/pull/1126) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update step-security/harden-runner digest to f8b2294 [\#1125](https://github.com/k8gb-io/k8gb/pull/1125) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 1db0bc5 [\#1124](https://github.com/k8gb-io/k8gb/pull/1124) ([renovate[bot]](https://github.com/apps/renovate))
- Adjust concurrency for a terratest-based jobs [\#1123](https://github.com/k8gb-io/k8gb/pull/1123) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update stackrox/kube-linter-action digest to 3e0698d [\#1122](https://github.com/k8gb-io/k8gb/pull/1122) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update sigstore/cosign-installer digest to 9e9de22 [\#1121](https://github.com/k8gb-io/k8gb/pull/1121) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update philips-labs/slsa-provenance-action digest to 37037a0 [\#1120](https://github.com/k8gb-io/k8gb/pull/1120) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update anchore/sbom-action digest to 9cf3dcd [\#1119](https://github.com/k8gb-io/k8gb/pull/1119) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update peter-evans/create-pull-request digest to 5b4a9f6 [\#1118](https://github.com/k8gb-io/k8gb/pull/1118) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 988e1bc [\#1117](https://github.com/k8gb-io/k8gb/pull/1117) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 40d3c68 [\#1116](https://github.com/k8gb-io/k8gb/pull/1116) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update anchore/sbom-action digest to 642f63c [\#1115](https://github.com/k8gb-io/k8gb/pull/1115) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 41c2024 [\#1114](https://github.com/k8gb-io/k8gb/pull/1114) ([renovate[bot]](https://github.com/apps/renovate))
- Update Helm Docs [\#1113](https://github.com/k8gb-io/k8gb/pull/1113) ([github-actions[bot]](https://github.com/apps/github-actions))
- Give external-dns assume role capabilities with route53 provider \(helm\) [\#1112](https://github.com/k8gb-io/k8gb/pull/1112) ([eliasbokreta](https://github.com/eliasbokreta))
- Remove standalone Gosec badge from README [\#1111](https://github.com/k8gb-io/k8gb/pull/1111) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update golangci/golangci-lint-action digest to 32a0469 [\#1110](https://github.com/k8gb-io/k8gb/pull/1110) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to f0a422f [\#1109](https://github.com/k8gb-io/k8gb/pull/1109) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 9be149f [\#1108](https://github.com/k8gb-io/k8gb/pull/1108) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 2ad491f [\#1107](https://github.com/k8gb-io/k8gb/pull/1107) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 65b78e6 [\#1106](https://github.com/k8gb-io/k8gb/pull/1106) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 8f4b7f8 [\#1105](https://github.com/k8gb-io/k8gb/pull/1105) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update anchore/sbom-action digest to 785eb5c [\#1104](https://github.com/k8gb-io/k8gb/pull/1104) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dev-drprasad/delete-tag-and-release digest to 7550ea1 [\#1102](https://github.com/k8gb-io/k8gb/pull/1102) ([renovate[bot]](https://github.com/apps/renovate))
- Fix Dependabot alerts [\#1101](https://github.com/k8gb-io/k8gb/pull/1101) ([kuritka](https://github.com/kuritka))
- chore\(deps\): update peter-evans/create-pull-request digest to 495ffbb [\#1100](https://github.com/k8gb-io/k8gb/pull/1100) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 347176c [\#1099](https://github.com/k8gb-io/k8gb/pull/1099) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 0fd2014 [\#1098](https://github.com/k8gb-io/k8gb/pull/1098) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to fb75ebd [\#1097](https://github.com/k8gb-io/k8gb/pull/1097) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dev-drprasad/delete-tag-and-release digest to 51245fa [\#1096](https://github.com/k8gb-io/k8gb/pull/1096) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to e751137 [\#1095](https://github.com/k8gb-io/k8gb/pull/1095) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 219c305 [\#1094](https://github.com/k8gb-io/k8gb/pull/1094) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to f2a1d5e [\#1093](https://github.com/k8gb-io/k8gb/pull/1093) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 24cb908 [\#1092](https://github.com/k8gb-io/k8gb/pull/1092) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update anchore/sbom-action digest to 8a5a132 [\#1091](https://github.com/k8gb-io/k8gb/pull/1091) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to 8dbf352 [\#1090](https://github.com/k8gb-io/k8gb/pull/1090) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update mathieudutour/github-tag-action digest to 86301c8 [\#1089](https://github.com/k8gb-io/k8gb/pull/1089) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 2fce7c4 [\#1088](https://github.com/k8gb-io/k8gb/pull/1088) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 433fe88 [\#1087](https://github.com/k8gb-io/k8gb/pull/1087) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 7f3bc64 [\#1086](https://github.com/k8gb-io/k8gb/pull/1086) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to c51a720 [\#1085](https://github.com/k8gb-io/k8gb/pull/1085) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/checkout digest to 27135e3 [\#1084](https://github.com/k8gb-io/k8gb/pull/1084) ([renovate[bot]](https://github.com/apps/renovate))
- Fix adopters list link render on k8gb.io website [\#1082](https://github.com/k8gb-io/k8gb/pull/1082) ([ytsarev](https://github.com/ytsarev))
- Update ADOPTERS.md [\#1081](https://github.com/k8gb-io/k8gb/pull/1081) ([infbase](https://github.com/infbase))
- Add intial ADOPTERS.md with honorary Absa member first [\#1080](https://github.com/k8gb-io/k8gb/pull/1080) ([ytsarev](https://github.com/ytsarev))
- chore\(deps\): update endbug/add-and-commit digest to 3b23368 [\#1079](https://github.com/k8gb-io/k8gb/pull/1079) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update jnorwood/helm-docs docker digest to 66c8f41 [\#1077](https://github.com/k8gb-io/k8gb/pull/1077) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update heinrichreimer/github-changelog-generator-action digest to 6653241 [\#1076](https://github.com/k8gb-io/k8gb/pull/1076) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to 92ba55c [\#1075](https://github.com/k8gb-io/k8gb/pull/1075) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to e4b846c [\#1074](https://github.com/k8gb-io/k8gb/pull/1074) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to efe59bc [\#1073](https://github.com/k8gb-io/k8gb/pull/1073) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 35434f5 [\#1072](https://github.com/k8gb-io/k8gb/pull/1072) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update goreleaser/goreleaser-action digest to 1d44853 [\#1071](https://github.com/k8gb-io/k8gb/pull/1071) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update github/codeql-action digest to 237a258 [\#1070](https://github.com/k8gb-io/k8gb/pull/1070) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to ec9cdf0 [\#1069](https://github.com/k8gb-io/k8gb/pull/1069) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update golangci/golangci-lint-action digest to aa94bc7 [\#1068](https://github.com/k8gb-io/k8gb/pull/1068) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to 4fd07a8 [\#1067](https://github.com/k8gb-io/k8gb/pull/1067) ([renovate[bot]](https://github.com/apps/renovate))
- k8s.gcr.io -\> registry.k8s.io [\#1066](https://github.com/k8gb-io/k8gb/pull/1066) ([jkremser](https://github.com/jkremser))
- chore\(deps\): update github/codeql-action digest to 3dde1f3 [\#1063](https://github.com/k8gb-io/k8gb/pull/1063) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fossa-contrib/fossa-action digest to 426b50a [\#1062](https://github.com/k8gb-io/k8gb/pull/1062) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update fkirc/skip-duplicate-actions digest to fc7bbd5 [\#1060](https://github.com/k8gb-io/k8gb/pull/1060) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update endbug/add-and-commit digest to e914420 [\#1059](https://github.com/k8gb-io/k8gb/pull/1059) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to d63c962 [\#1058](https://github.com/k8gb-io/k8gb/pull/1058) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/login-action digest to 3da7dc6 [\#1057](https://github.com/k8gb-io/k8gb/pull/1057) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update docker/build-push-action digest to 55a3485 [\#1056](https://github.com/k8gb-io/k8gb/pull/1056) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update dev-drprasad/delete-tag-and-release digest to 92d94d7 [\#1055](https://github.com/k8gb-io/k8gb/pull/1055) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update benc-uk/workflow-dispatch digest to 798e70c [\#1054](https://github.com/k8gb-io/k8gb/pull/1054) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update anchore/sbom-action digest to f65c483 [\#1053](https://github.com/k8gb-io/k8gb/pull/1053) ([renovate[bot]](https://github.com/apps/renovate))
- Update actions/upload-artifact digest to 65d8626 [\#1051](https://github.com/k8gb-io/k8gb/pull/1051) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update actions/setup-go digest to a3d889c [\#1050](https://github.com/k8gb-io/k8gb/pull/1050) ([renovate[bot]](https://github.com/apps/renovate))
- Update actions/checkout digest to ac59398 [\#1049](https://github.com/k8gb-io/k8gb/pull/1049) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update accurics/terrascan-action digest to 81d7441 [\#1047](https://github.com/k8gb-io/k8gb/pull/1047) ([renovate[bot]](https://github.com/apps/renovate))
- chore\(deps\): update absaoss/k3d-action digest to 4e8b323 [\#1046](https://github.com/k8gb-io/k8gb/pull/1046) ([renovate[bot]](https://github.com/apps/renovate))
- Add CoreDNS LB Service support for Infoblox [\#1043](https://github.com/k8gb-io/k8gb/pull/1043) ([k0da](https://github.com/k0da))
- Update Helm Docs [\#1032](https://github.com/k8gb-io/k8gb/pull/1032) ([github-actions[bot]](https://github.com/apps/github-actions))
- issue-1027: fix schema validation of imagePullSecrets [\#1030](https://github.com/k8gb-io/k8gb/pull/1030) ([ErikLundJensen](https://github.com/ErikLundJensen))
- Add renovate; remove dependabot [\#1021](https://github.com/k8gb-io/k8gb/pull/1021) ([jkremser](https://github.com/jkremser))
- Update GO.MOD Dependencies + Upgrade to GO1.19 [\#1020](https://github.com/k8gb-io/k8gb/pull/1020) ([kuritka](https://github.com/kuritka))
- fix: update the minimum required version of k3d [\#1016](https://github.com/k8gb-io/k8gb/pull/1016) ([Charlie17Li](https://github.com/Charlie17Li))
- olm-automation: use fully qualified image including the registries [\#1015](https://github.com/k8gb-io/k8gb/pull/1015) ([jkremser](https://github.com/jkremser))
- Add CLOMonitor badge [\#1013](https://github.com/k8gb-io/k8gb/pull/1013) ([ytsarev](https://github.com/ytsarev))
- Fix links at release summary page [\#1008](https://github.com/k8gb-io/k8gb/pull/1008) ([jkremser](https://github.com/jkremser))
- Permissions setting for the rest of the actions [\#1002](https://github.com/k8gb-io/k8gb/pull/1002) ([ytsarev](https://github.com/ytsarev))
- Adding ADOPTERS.md file [\#1001](https://github.com/k8gb-io/k8gb/pull/1001) ([somaritane](https://github.com/somaritane))
- Adding project ROADMAP.md file [\#1000](https://github.com/k8gb-io/k8gb/pull/1000) ([somaritane](https://github.com/somaritane))
- Adding project roadmap URL [\#999](https://github.com/k8gb-io/k8gb/pull/999) ([somaritane](https://github.com/somaritane))
- \[StepSecurity\] ci: Harden GitHub Actions [\#990](https://github.com/k8gb-io/k8gb/pull/990) ([step-security-bot](https://github.com/step-security-bot))
- Update Offline Changelog [\#989](https://github.com/k8gb-io/k8gb/pull/989) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#988](https://github.com/k8gb-io/k8gb/pull/988) ([github-actions[bot]](https://github.com/apps/github-actions))



## [v0.10.0](https://github.com/k8gb-io/k8gb/tree/v0.10.0) (2022-10-18)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.9.0...v0.10.0)

**Implemented enhancements:**

- Remove percentage from GSLB weight [\#930](https://github.com/k8gb-io/k8gb/issues/930)
- Extend gslb object print columns with HOSTS [\#922](https://github.com/k8gb-io/k8gb/issues/922)
- Another example app [\#892](https://github.com/k8gb-io/k8gb/issues/892)
- Make LeaderElection accessible [\#526](https://github.com/k8gb-io/k8gb/issues/526)
- Implement OSS-compatible tracing [\#123](https://github.com/k8gb-io/k8gb/issues/123)
- Create sample Grafana dashboard reflecting K8GB metrics [\#120](https://github.com/k8gb-io/k8gb/issues/120)
- Implement consistent round robin load balancing strategy [\#45](https://github.com/k8gb-io/k8gb/issues/45)

**Fixed bugs:**

- Missing targets \(tested on local playground\) [\#947](https://github.com/k8gb-io/k8gb/issues/947)
- \[BUG\] Terratest build artifacts [\#943](https://github.com/k8gb-io/k8gb/issues/943)
- Fix local terratest failing [\#881](https://github.com/k8gb-io/k8gb/issues/881)

**Closed issues:**

- node@12 has been deprecated warnings [\#965](https://github.com/k8gb-io/k8gb/issues/965)
- Provide k8gb controller metrics on GHA [\#946](https://github.com/k8gb-io/k8gb/issues/946)
- CRD + helm [\#925](https://github.com/k8gb-io/k8gb/issues/925)
- Consider a depressolver implemented against the interface [\#908](https://github.com/k8gb-io/k8gb/issues/908)
- badge on readme: Helm Publish - no status [\#887](https://github.com/k8gb-io/k8gb/issues/887)
- Failed test in terratests doesn't fail the GH pipeline [\#883](https://github.com/k8gb-io/k8gb/issues/883)
- Running local-setup makefile locally throw errors [\#879](https://github.com/k8gb-io/k8gb/issues/879)
- Extend Architecture diagram [\#877](https://github.com/k8gb-io/k8gb/issues/877)
- golangci action installs golang 1.18 [\#870](https://github.com/k8gb-io/k8gb/issues/870)
- OLM gh action creates PR that has a failed check [\#866](https://github.com/k8gb-io/k8gb/issues/866)
- Optimize GitHub Actions execution [\#840](https://github.com/k8gb-io/k8gb/issues/840)
- RoundRobin terratest fails on local environment [\#834](https://github.com/k8gb-io/k8gb/issues/834)
- Update doc.crds.dev in release pipeline [\#765](https://github.com/k8gb-io/k8gb/issues/765)

**Merged pull requests:**

- RELEASE: v0.10.0 [\#987](https://github.com/k8gb-io/k8gb/pull/987) ([jkremser](https://github.com/jkremser))
- Revert "RELEASE: v0.10.0 \(\#984\)" [\#986](https://github.com/k8gb-io/k8gb/pull/986) ([jkremser](https://github.com/jkremser))
- RELEASE: v0.10.0 [\#984](https://github.com/k8gb-io/k8gb/pull/984) ([jkremser](https://github.com/jkremser))
- Revert "RELEASE: v0.10.0 \(\#981\)" [\#983](https://github.com/k8gb-io/k8gb/pull/983) ([jkremser](https://github.com/jkremser))
- RELEASE: v0.10.0 [\#981](https://github.com/k8gb-io/k8gb/pull/981) ([jkremser](https://github.com/jkremser))
- Revert "RELEASE: v0.10.0 \(\#977\)" [\#980](https://github.com/k8gb-io/k8gb/pull/980) ([jkremser](https://github.com/jkremser))
- RELEASE: v0.10.0 [\#977](https://github.com/k8gb-io/k8gb/pull/977) ([jkremser](https://github.com/jkremser))
- Revert "RELEASE: v0.10.0 \(\#973\)" [\#976](https://github.com/k8gb-io/k8gb/pull/976) ([jkremser](https://github.com/jkremser))
- RELEASE: v0.10.0 [\#973](https://github.com/k8gb-io/k8gb/pull/973) ([jkremser](https://github.com/jkremser))
- Fix CI build badge in README [\#972](https://github.com/k8gb-io/k8gb/pull/972) ([ytsarev](https://github.com/ytsarev))
- Get rid of set-output commands in the workflows [\#969](https://github.com/k8gb-io/k8gb/pull/969) ([jkremser](https://github.com/jkremser))
- Bump versions of various GH actions we use to those that are based on Node@16 [\#968](https://github.com/k8gb-io/k8gb/pull/968) ([jkremser](https://github.com/jkremser))
- Use Salsa framework during release to increase the supply-chain security [\#966](https://github.com/k8gb-io/k8gb/pull/966) ([jkremser](https://github.com/jkremser))
- Expose NGINX Ingress values Path [\#964](https://github.com/k8gb-io/k8gb/pull/964) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#963](https://github.com/k8gb-io/k8gb/pull/963) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump k3s to v1.25.2 [\#961](https://github.com/k8gb-io/k8gb/pull/961) ([jkremser](https://github.com/jkremser))
- Architecture diagram added [\#960](https://github.com/k8gb-io/k8gb/pull/960) ([kuritka](https://github.com/kuritka))
- Add k8gb custom dashboards for Grafana [\#959](https://github.com/k8gb-io/k8gb/pull/959) ([jkremser](https://github.com/jkremser))
- \[WRR\] extending documentation [\#958](https://github.com/k8gb-io/k8gb/pull/958) ([kuritka](https://github.com/kuritka))
- \[minor\] docs, typo: k8gb\_gslb\_service\_status\_num metric is a gague not a counter [\#957](https://github.com/k8gb-io/k8gb/pull/957) ([jkremser](https://github.com/jkremser))
- \[WRR\] remove percentage [\#953](https://github.com/k8gb-io/k8gb/pull/953) ([kuritka](https://github.com/kuritka))
- Putting all mocks into one directory [\#951](https://github.com/k8gb-io/k8gb/pull/951) ([kuritka](https://github.com/kuritka))
- Helm values schema check [\#950](https://github.com/k8gb-io/k8gb/pull/950) ([jkremser](https://github.com/jkremser))
- Introduce new composite action that can be reused from other workflows to print the debug info [\#949](https://github.com/k8gb-io/k8gb/pull/949) ([jkremser](https://github.com/jkremser))
- Refactoring SetupManager [\#948](https://github.com/k8gb-io/k8gb/pull/948) ([kuritka](https://github.com/kuritka))
- Increasing the timeouts \(or retry attempts\) for terratests [\#941](https://github.com/k8gb-io/k8gb/pull/941) ([jkremser](https://github.com/jkremser))
- Resource Extensions added [\#940](https://github.com/k8gb-io/k8gb/pull/940) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#937](https://github.com/k8gb-io/k8gb/pull/937) ([github-actions[bot]](https://github.com/apps/github-actions))
- OpenTelemetry for k8gb [\#934](https://github.com/k8gb-io/k8gb/pull/934) ([jkremser](https://github.com/jkremser))
- add .status.hosts for better ux [\#927](https://github.com/k8gb-io/k8gb/pull/927) ([jkremser](https://github.com/jkremser))
- Separate helm stuff from pure \(/reusable\) crd definitions [\#926](https://github.com/k8gb-io/k8gb/pull/926) ([jkremser](https://github.com/jkremser))
- Terratest checking Local DNSEndpoint [\#921](https://github.com/k8gb-io/k8gb/pull/921) ([kuritka](https://github.com/kuritka))
- Liqo Integration Tutorial [\#917](https://github.com/k8gb-io/k8gb/pull/917) ([aleoli](https://github.com/aleoli))
- Bump goreleaser action and goreleaser itself [\#916](https://github.com/k8gb-io/k8gb/pull/916) ([jkremser](https://github.com/jkremser))
- Increasing the readability of the output from terraform tests [\#915](https://github.com/k8gb-io/k8gb/pull/915) ([jkremser](https://github.com/jkremser))
- Weight Round Robin \(3/4\) - Endpoint [\#914](https://github.com/k8gb-io/k8gb/pull/914) ([kuritka](https://github.com/kuritka))
- Drop irrelevant comment in newly added test [\#913](https://github.com/k8gb-io/k8gb/pull/913) ([k0da](https://github.com/k0da))
- Count with LoadBalancer IP in Service status [\#911](https://github.com/k8gb-io/k8gb/pull/911) ([k0da](https://github.com/k0da))
- Extract depresolver interface [\#910](https://github.com/k8gb-io/k8gb/pull/910) ([kuritka](https://github.com/kuritka))
- Information about their origin is added to the targets \(2/4\) [\#907](https://github.com/k8gb-io/k8gb/pull/907) ([kuritka](https://github.com/kuritka))
- Validation for strategy type [\#906](https://github.com/k8gb-io/k8gb/pull/906) ([kuritka](https://github.com/kuritka))
- Configuration weight RR \(1/4\) [\#905](https://github.com/k8gb-io/k8gb/pull/905) ([kuritka](https://github.com/kuritka))
- Bumping some dependencies [\#903](https://github.com/k8gb-io/k8gb/pull/903) ([jkremser](https://github.com/jkremser))
- Bump Gokart to v0.4.0 [\#899](https://github.com/k8gb-io/k8gb/pull/899) ([kuritka](https://github.com/kuritka))
- bump golangci-lint-action [\#897](https://github.com/k8gb-io/k8gb/pull/897) ([kuritka](https://github.com/kuritka))
- Always run terratest\_log\_parser and upload the artifact [\#896](https://github.com/k8gb-io/k8gb/pull/896) ([jkremser](https://github.com/jkremser))
- Bump the config files for k3d to v1alpha4 format [\#895](https://github.com/k8gb-io/k8gb/pull/895) ([jkremser](https://github.com/jkremser))
- Add Kuar web app as another demo application [\#894](https://github.com/k8gb-io/k8gb/pull/894) ([jkremser](https://github.com/jkremser))
- FIX: CVE-2022-28948 [\#893](https://github.com/k8gb-io/k8gb/pull/893) ([kuritka](https://github.com/kuritka))
- contributing.md: don't use merge commit when doing release [\#891](https://github.com/k8gb-io/k8gb/pull/891) ([jkremser](https://github.com/jkremser))
- Add doc entry for forgoten metric \(k8gb\_infoblox\_request\_duration\) [\#890](https://github.com/k8gb-io/k8gb/pull/890) ([jkremser](https://github.com/jkremser))
- Fix \#887 badge for helm publish in readme.md was set to 'no status' [\#888](https://github.com/k8gb-io/k8gb/pull/888) ([jkremser](https://github.com/jkremser))
- Fail if pipe fails during terratest [\#886](https://github.com/k8gb-io/k8gb/pull/886) ([jkremser](https://github.com/jkremser))
- Fetch the latest tag from the remote [\#885](https://github.com/k8gb-io/k8gb/pull/885) ([jkremser](https://github.com/jkremser))
- Fix \#881: gslbs and/or ingresses require the ingressClassName to be there [\#882](https://github.com/k8gb-io/k8gb/pull/882) ([jkremser](https://github.com/jkremser))
- Add prometheus scraping also for external-dns and coredns pods [\#876](https://github.com/k8gb-io/k8gb/pull/876) ([jkremser](https://github.com/jkremser))
- Update Helm Docs [\#875](https://github.com/k8gb-io/k8gb/pull/875) ([github-actions[bot]](https://github.com/apps/github-actions))
- Add json schema for helm chart values [\#874](https://github.com/k8gb-io/k8gb/pull/874) ([jkremser](https://github.com/jkremser))
- Add explicit golang version dependency for build.yml [\#873](https://github.com/k8gb-io/k8gb/pull/873) ([jkremser](https://github.com/jkremser))
- Add talk from FOSDEM to readme [\#872](https://github.com/k8gb-io/k8gb/pull/872) ([jkremser](https://github.com/jkremser))
- Add opencontainers labels for container image [\#869](https://github.com/k8gb-io/k8gb/pull/869) ([jkremser](https://github.com/jkremser))
- Sending HTTP get request to doc.crds.dev to index new version [\#868](https://github.com/k8gb-io/k8gb/pull/868) ([jkremser](https://github.com/jkremser))
- Bump olm-bundle to 0.5.4 [\#867](https://github.com/k8gb-io/k8gb/pull/867) ([jkremser](https://github.com/jkremser))
- Fix github.com/gogo/protobuf CVE in terratest [\#865](https://github.com/k8gb-io/k8gb/pull/865) ([kuritka](https://github.com/kuritka))
- Makefile: remove --mode=tools-node [\#864](https://github.com/k8gb-io/k8gb/pull/864) ([kuritka](https://github.com/kuritka))
- Update Offline Changelog [\#863](https://github.com/k8gb-io/k8gb/pull/863) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#862](https://github.com/k8gb-io/k8gb/pull/862) ([github-actions[bot]](https://github.com/apps/github-actions))
- docs: reflecting the breaking change on the documentation level [\#861](https://github.com/k8gb-io/k8gb/pull/861) ([jkremser](https://github.com/jkremser))



## [v0.9.0](https://github.com/k8gb-io/k8gb/tree/v0.9.0) (2022-03-29)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.8...v0.9.0)

**Closed issues:**

- CR doesn't match CRD after the release [\#859](https://github.com/k8gb-io/k8gb/issues/859)
- Support for Ingress @ networking.k8s.io/v1 [\#847](https://github.com/k8gb-io/k8gb/issues/847)

**Merged pull requests:**

- v0.9.0 [\#860](https://github.com/k8gb-io/k8gb/pull/860) ([jkremser](https://github.com/jkremser))
- Update Helm Docs [\#858](https://github.com/k8gb-io/k8gb/pull/858) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump operator SDK to v1.18.1 [\#856](https://github.com/k8gb-io/k8gb/pull/856) ([kuritka](https://github.com/kuritka))
- Use default k3d \(latest\) in our build pipes [\#855](https://github.com/k8gb-io/k8gb/pull/855) ([kuritka](https://github.com/kuritka))
- Ingress v1 [\#854](https://github.com/k8gb-io/k8gb/pull/854) ([jkremser](https://github.com/jkremser))
- Update Offline Changelog [\#853](https://github.com/k8gb-io/k8gb/pull/853) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#852](https://github.com/k8gb-io/k8gb/pull/852) ([github-actions[bot]](https://github.com/apps/github-actions))
- Don't use latest version of goreleaser [\#851](https://github.com/k8gb-io/k8gb/pull/851) ([jkremser](https://github.com/jkremser))
- Expose CoreDNS over tcp + make Dig in terratests go via tcp [\#845](https://github.com/k8gb-io/k8gb/pull/845) ([jkremser](https://github.com/jkremser))



## [v0.8.8](https://github.com/k8gb-io/k8gb/tree/v0.8.8) (2022-03-21)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.7...v0.8.8)

**Fixed bugs:**

- dev: `make test` target fails with overriden k8gb env vars [\#835](https://github.com/k8gb-io/k8gb/issues/835)

**Closed issues:**

- Deploying locally is failing, resources not created [\#828](https://github.com/k8gb-io/k8gb/issues/828)
- Consider making terratest output readable [\#825](https://github.com/k8gb-io/k8gb/issues/825)
- Calltime metric for infoblox communication [\#713](https://github.com/k8gb-io/k8gb/issues/713)
- Fix dependabot alerts [\#697](https://github.com/k8gb-io/k8gb/issues/697)

**Merged pull requests:**

- RELEASE: v0.8.8 [\#850](https://github.com/k8gb-io/k8gb/pull/850) ([jkremser](https://github.com/jkremser))
- workflow optimization [\#844](https://github.com/k8gb-io/k8gb/pull/844) ([kuritka](https://github.com/kuritka))
- \[Fix\] zz\_generated.deepcopy.go tags [\#842](https://github.com/k8gb-io/k8gb/pull/842) ([kuritka](https://github.com/kuritka))
- Bump k8s.io/\* modules [\#841](https://github.com/k8gb-io/k8gb/pull/841) ([kuritka](https://github.com/kuritka))
- PATCH: downgrade k3d version [\#839](https://github.com/k8gb-io/k8gb/pull/839) ([kuritka](https://github.com/kuritka))
- GO 1.17 migration [\#838](https://github.com/k8gb-io/k8gb/pull/838) ([kuritka](https://github.com/kuritka))
- Switching of licence headers from 2021 to 2022 \(additional\) [\#837](https://github.com/k8gb-io/k8gb/pull/837) ([somaritane](https://github.com/somaritane))
- unset deprecated envvars [\#836](https://github.com/k8gb-io/k8gb/pull/836) ([kuritka](https://github.com/kuritka))
- Fix log message for strategy annotation detection [\#833](https://github.com/k8gb-io/k8gb/pull/833) ([somaritane](https://github.com/somaritane))
- Fix deployCrds template rewrite in generated CRD [\#832](https://github.com/k8gb-io/k8gb/pull/832) ([somaritane](https://github.com/somaritane))
- Switching of licence headers from 2021 to 2022 [\#831](https://github.com/k8gb-io/k8gb/pull/831) ([kuritka](https://github.com/kuritka))
- Structured logging improvements [\#830](https://github.com/k8gb-io/k8gb/pull/830) ([somaritane](https://github.com/somaritane))
- Remove split-brain check log message for infoblox provider [\#829](https://github.com/k8gb-io/k8gb/pull/829) ([somaritane](https://github.com/somaritane))
- Make make colorful [\#827](https://github.com/k8gb-io/k8gb/pull/827) ([jkremser](https://github.com/jkremser))
- Terratest readable output [\#826](https://github.com/k8gb-io/k8gb/pull/826) ([AugustasV](https://github.com/AugustasV))
- Always use the bash as the default shell [\#824](https://github.com/k8gb-io/k8gb/pull/824) ([jkremser](https://github.com/jkremser))
- Update Helm Docs [\#821](https://github.com/k8gb-io/k8gb/pull/821) ([github-actions[bot]](https://github.com/apps/github-actions))
- Auto-install golangci-lint tool for make lint target [\#820](https://github.com/k8gb-io/k8gb/pull/820) ([somaritane](https://github.com/somaritane))
- Fix typo in gslb crd examples in readme and helm chart [\#819](https://github.com/k8gb-io/k8gb/pull/819) ([nicsmith](https://github.com/nicsmith))
- helm: finer control over what is going to be deployed [\#818](https://github.com/k8gb-io/k8gb/pull/818) ([jkremser](https://github.com/jkremser))
- OpenShift support: add permission on ingress finalizer in k8gb rbac [\#816](https://github.com/k8gb-io/k8gb/pull/816) ([nicsmith](https://github.com/nicsmith))
- Upgrade all GHA to checkout v2 [\#814](https://github.com/k8gb-io/k8gb/pull/814) ([ytsarev](https://github.com/ytsarev))
- Upgrade licenses [\#812](https://github.com/k8gb-io/k8gb/pull/812) ([kuritka](https://github.com/kuritka))
- Update Offline Changelog [\#810](https://github.com/k8gb-io/k8gb/pull/810) ([github-actions[bot]](https://github.com/apps/github-actions))
- Put OLM bundle under release publish [\#809](https://github.com/k8gb-io/k8gb/pull/809) ([k0da](https://github.com/k0da))
- Update Helm Docs [\#808](https://github.com/k8gb-io/k8gb/pull/808) ([github-actions[bot]](https://github.com/apps/github-actions))
- Rename manager to k8gb [\#806](https://github.com/k8gb-io/k8gb/pull/806) ([k0da](https://github.com/k0da))
- Add histogram metrics for infoblox calls [\#805](https://github.com/k8gb-io/k8gb/pull/805) ([jkremser](https://github.com/jkremser))



## [v0.8.7](https://github.com/k8gb-io/k8gb/tree/v0.8.7) (2021-12-15)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.6...v0.8.7)

**Fixed bugs:**

- Unable to deploy grafana to the test cluster with deploy-grafana make target [\#796](https://github.com/k8gb-io/k8gb/issues/796)

**Closed issues:**

- dev: Fix kube-linter github workflow [\#800](https://github.com/k8gb-io/k8gb/issues/800)
- Unable to deploy prometheus to the test cluster with make target [\#795](https://github.com/k8gb-io/k8gb/issues/795)
- Extend the netlify's PR preview for a change to gh-pages [\#693](https://github.com/k8gb-io/k8gb/issues/693)

**Merged pull requests:**

- RELEASE: v0.8.7 [\#807](https://github.com/k8gb-io/k8gb/pull/807) ([somaritane](https://github.com/somaritane))
- Update Helm Docs [\#804](https://github.com/k8gb-io/k8gb/pull/804) ([github-actions[bot]](https://github.com/apps/github-actions))
- Bump coredns-crd-plugin version v0.0.7-\>v0.0.8 [\#803](https://github.com/k8gb-io/k8gb/pull/803) ([somaritane](https://github.com/somaritane))
- dev: Don't .gitignore chart/k8gb/ directory [\#802](https://github.com/k8gb-io/k8gb/pull/802) ([somaritane](https://github.com/somaritane))
- kube-linter pipeline and helm template fix [\#801](https://github.com/k8gb-io/k8gb/pull/801) ([somaritane](https://github.com/somaritane))
- Fix coredns based exposure [\#799](https://github.com/k8gb-io/k8gb/pull/799) ([ytsarev](https://github.com/ytsarev))
- Prometheus on emptyDir volumes [\#798](https://github.com/k8gb-io/k8gb/pull/798) ([jkremser](https://github.com/jkremser))
- Fix Grafana makefile target \(use correct cluster name\) [\#797](https://github.com/k8gb-io/k8gb/pull/797) ([jkremser](https://github.com/jkremser))
- Clean Terratest dependencies [\#793](https://github.com/k8gb-io/k8gb/pull/793) ([kuritka](https://github.com/kuritka))
- Gracefully finishing deferred calls  [\#792](https://github.com/k8gb-io/k8gb/pull/792) ([kuritka](https://github.com/kuritka))
- \(un\)deploying prometheus is broken [\#791](https://github.com/k8gb-io/k8gb/pull/791) ([jkremser](https://github.com/jkremser))
- Re-use the Makefile target from gh-pages branch [\#790](https://github.com/k8gb-io/k8gb/pull/790) ([jkremser](https://github.com/jkremser))
- Update the local dev docs [\#787](https://github.com/k8gb-io/k8gb/pull/787) ([jkremser](https://github.com/jkremser))
- Update Offline Changelog [\#786](https://github.com/k8gb-io/k8gb/pull/786) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#785](https://github.com/k8gb-io/k8gb/pull/785) ([github-actions[bot]](https://github.com/apps/github-actions))
- Run terratests for upgrade testing against only 2 clusters [\#784](https://github.com/k8gb-io/k8gb/pull/784) ([jkremser](https://github.com/jkremser))



## [v0.8.6](https://github.com/k8gb-io/k8gb/tree/v0.8.6) (2021-12-05)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.5...v0.8.6)

**Merged pull requests:**

- RELEASE: v0.8.6 [\#783](https://github.com/k8gb-io/k8gb/pull/783) ([jkremser](https://github.com/jkremser))
- Update Offline Changelog [\#782](https://github.com/k8gb-io/k8gb/pull/782) ([github-actions[bot]](https://github.com/apps/github-actions))
- Update Helm Docs [\#781](https://github.com/k8gb-io/k8gb/pull/781) ([github-actions[bot]](https://github.com/apps/github-actions))
- switch hostAlias to real edgeDNS [\#726](https://github.com/k8gb-io/k8gb/pull/726) ([k0da](https://github.com/k0da))



## [v0.8.5](https://github.com/k8gb-io/k8gb/tree/v0.8.5) (2021-12-01)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.4...v0.8.5)

**Fixed bugs:**

- dev: make command errors [\#770](https://github.com/k8gb-io/k8gb/issues/770)
- deploy-test-apps and deploy-full-local-setup make commands are broken [\#751](https://github.com/k8gb-io/k8gb/issues/751)

**Closed issues:**

- k8gb controller's pid fails to start correctly when deployed by OLM [\#757](https://github.com/k8gb-io/k8gb/issues/757)
- Use pod's dnsConfig for our demo [\#712](https://github.com/k8gb-io/k8gb/issues/712)
- How does this compare to others? [\#689](https://github.com/k8gb-io/k8gb/issues/689)

**Merged pull requests:**

- RELEASE: v0.8.5 [\#780](https://github.com/k8gb-io/k8gb/pull/780) ([jkremser](https://github.com/jkremser))
- Revert "RELEASE: v0.8.5 \(\#776\)" [\#779](https://github.com/k8gb-io/k8gb/pull/779) ([jkremser](https://github.com/jkremser))
- .gitignoring file called 'changes' that's produced and consumed by goreleaser [\#778](https://github.com/k8gb-io/k8gb/pull/778) ([jkremser](https://github.com/jkremser))
- RELEASE: v0.8.5 [\#776](https://github.com/k8gb-io/k8gb/pull/776) ([jkremser](https://github.com/jkremser))
- Reorder terratest Workflow [\#774](https://github.com/k8gb-io/k8gb/pull/774) ([k0da](https://github.com/k0da))
- dev: Update for k3d v5.1.0 | k3d-action@v2 [\#773](https://github.com/k8gb-io/k8gb/pull/773) ([somaritane](https://github.com/somaritane))
- Don't evaluate COREDNS IP too early [\#772](https://github.com/k8gb-io/k8gb/pull/772) ([k0da](https://github.com/k0da))
- Running all the tests on two clusters and only full-rr on 3 clusters [\#769](https://github.com/k8gb-io/k8gb/pull/769) ([jkremser](https://github.com/jkremser))
- Makefile: surround vars with quotes in conditional expressions [\#768](https://github.com/k8gb-io/k8gb/pull/768) ([jkremser](https://github.com/jkremser))
- Invoke the OLM pipeline from release pipeline [\#767](https://github.com/k8gb-io/k8gb/pull/767) ([jkremser](https://github.com/jkremser))
- Do not deploy test-gslb for terratest runs [\#766](https://github.com/k8gb-io/k8gb/pull/766) ([jkremser](https://github.com/jkremser))
- Drop resolv.conf hack [\#764](https://github.com/k8gb-io/k8gb/pull/764) ([k0da](https://github.com/k0da))
- Fix two typos in Makefile [\#762](https://github.com/k8gb-io/k8gb/pull/762) ([jkremser](https://github.com/jkremser))
- LICENSE & README are required by artifacthub.io, so un-.helmignoring [\#761](https://github.com/k8gb-io/k8gb/pull/761) ([jkremser](https://github.com/jkremser))
- Fix helm docs for hostAliases entries [\#760](https://github.com/k8gb-io/k8gb/pull/760) ([jkremser](https://github.com/jkremser))
- Update Helm Docs [\#759](https://github.com/k8gb-io/k8gb/pull/759) ([github-actions[bot]](https://github.com/apps/github-actions))
- Fix 'cannot verify user is non-root in OLM' [\#758](https://github.com/k8gb-io/k8gb/pull/758) ([jkremser](https://github.com/jkremser))
- Fixing vulnerabilities in terratests [\#756](https://github.com/k8gb-io/k8gb/pull/756) ([kuritka](https://github.com/kuritka))
- Add missing displayName + remove existing dir [\#755](https://github.com/k8gb-io/k8gb/pull/755) ([jkremser](https://github.com/jkremser))
- In CONTRIBUTING.md point to a release pr that went smoothly [\#754](https://github.com/k8gb-io/k8gb/pull/754) ([jkremser](https://github.com/jkremser))
- Switch to CR\_TOKEN with the workflow scope [\#753](https://github.com/k8gb-io/k8gb/pull/753) ([ytsarev](https://github.com/ytsarev))
- fix: Broken first user experience commands [\#752](https://github.com/k8gb-io/k8gb/pull/752) ([somaritane](https://github.com/somaritane))
- Allow the EXT\_GSLB\_CLUSTERS\_GEO\_TAGS to contain CLUSTER\_GEO\_TAG [\#750](https://github.com/k8gb-io/k8gb/pull/750) ([jkremser](https://github.com/jkremser))
- cleaning .gitignore [\#740](https://github.com/k8gb-io/k8gb/pull/740) ([kuritka](https://github.com/kuritka))
- Update Offline Changelog [\#736](https://github.com/k8gb-io/k8gb/pull/736) ([github-actions[bot]](https://github.com/apps/github-actions))
- Multicluster setup \(n \> 2\) [\#722](https://github.com/k8gb-io/k8gb/pull/722) ([jkremser](https://github.com/jkremser))



## [v0.8.4](https://github.com/k8gb-io/k8gb/tree/v0.8.4) (2021-11-16)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.3...v0.8.4)

**Implemented enhancements:**

- Consolidate goreleaser builds and local docker builds [\#588](https://github.com/k8gb-io/k8gb/issues/588)
- Create separate README.md file for k8gb helm chart [\#359](https://github.com/k8gb-io/k8gb/issues/359)
- consider DNS provider config consolidation [\#219](https://github.com/k8gb-io/k8gb/issues/219)

**Closed issues:**

- Get rid of `EXTERNAL_DNS_` prefix at Infoblox ENV vars [\#683](https://github.com/k8gb-io/k8gb/issues/683)
- Gh action for pushing the up-to-date image of k8gb-demo-curl [\#651](https://github.com/k8gb-io/k8gb/issues/651)
- Fix the vulnerabilities reported by Artifacthub - part 2 [\#637](https://github.com/k8gb-io/k8gb/issues/637)
- Fix the vulnerabilities reported by Artifacthub - part 1 [\#636](https://github.com/k8gb-io/k8gb/issues/636)

**Merged pull requests:**

- RELEASE: v0.8.4 [\#749](https://github.com/k8gb-io/k8gb/pull/749) ([ytsarev](https://github.com/ytsarev))
- Revert "RELEASE: v0.8.4" [\#747](https://github.com/k8gb-io/k8gb/pull/747) ([ytsarev](https://github.com/ytsarev))
- Extend cut\_release GHA workflow with release revert mechanism [\#745](https://github.com/k8gb-io/k8gb/pull/745) ([ytsarev](https://github.com/ytsarev))
- curldemo: Build the container image only for pushes to master [\#744](https://github.com/k8gb-io/k8gb/pull/744) ([jkremser](https://github.com/jkremser))
- Remove only the first two lines from old changelog when appending [\#742](https://github.com/k8gb-io/k8gb/pull/742) ([jkremser](https://github.com/jkremser))
- Fix onlyLastTag in change log generator [\#741](https://github.com/k8gb-io/k8gb/pull/741) ([k0da](https://github.com/k0da))
- Deploy test-gslb namespace only in local cluster [\#738](https://github.com/k8gb-io/k8gb/pull/738) ([k0da](https://github.com/k0da))
- curldemo: Use full path to Dockerfile [\#737](https://github.com/k8gb-io/k8gb/pull/737) ([jkremser](https://github.com/jkremser))
- Update Helm Docs [\#735](https://github.com/k8gb-io/k8gb/pull/735) ([github-actions[bot]](https://github.com/apps/github-actions))
- RELEASE: v0.8.4 [\#734](https://github.com/k8gb-io/k8gb/pull/734) ([ytsarev](https://github.com/ytsarev))
- Revert "RELEASE: v0.8.4 " [\#733](https://github.com/k8gb-io/k8gb/pull/733) ([ytsarev](https://github.com/ytsarev))
- Update docs about automatic tag during release process + different token [\#732](https://github.com/k8gb-io/k8gb/pull/732) ([jkremser](https://github.com/jkremser))
- Time out and reconcile  aggressively. [\#730](https://github.com/k8gb-io/k8gb/pull/730) ([k0da](https://github.com/k0da))
- Create new tag when version in Chart.yaml is bumped [\#729](https://github.com/k8gb-io/k8gb/pull/729) ([jkremser](https://github.com/jkremser))
- Don't deploy local path storage provisioner [\#728](https://github.com/k8gb-io/k8gb/pull/728) ([k0da](https://github.com/k0da))
- Remove K8GB\_VERSION env var [\#727](https://github.com/k8gb-io/k8gb/pull/727) ([kuritka](https://github.com/kuritka))
- Switch version to the latest tag [\#725](https://github.com/k8gb-io/k8gb/pull/725) ([k0da](https://github.com/k0da))
- RELEASE: v0.8.4  [\#724](https://github.com/k8gb-io/k8gb/pull/724) ([ytsarev](https://github.com/ytsarev))
- Don't keep adding localtargets- prefix for each ext geo tag [\#719](https://github.com/k8gb-io/k8gb/pull/719) ([jkremser](https://github.com/jkremser))
- Refactor external DNS to be provider neutral [\#718](https://github.com/k8gb-io/k8gb/pull/718) ([k0da](https://github.com/k0da))
- Update AWS/Route53 reference setup terraform code [\#717](https://github.com/k8gb-io/k8gb/pull/717) ([ytsarev](https://github.com/ytsarev))
- Fix upgrade-candidate [\#716](https://github.com/k8gb-io/k8gb/pull/716) ([kuritka](https://github.com/kuritka))
- open metrics port for k8gb container [\#714](https://github.com/k8gb-io/k8gb/pull/714) ([k0da](https://github.com/k0da))
- olm: fix paths in the resulting PR [\#711](https://github.com/k8gb-io/k8gb/pull/711) ([jkremser](https://github.com/jkremser))
- Upgrade the controller-gen dependency [\#710](https://github.com/k8gb-io/k8gb/pull/710) ([kuritka](https://github.com/kuritka))
- Push image to docker hub \#651 [\#709](https://github.com/k8gb-io/k8gb/pull/709) ([AugustasV](https://github.com/AugustasV))
- Add KubeCon NA 2021 recording [\#708](https://github.com/k8gb-io/k8gb/pull/708) ([ytsarev](https://github.com/ytsarev))
- yet another olm CI fixes [\#707](https://github.com/k8gb-io/k8gb/pull/707) ([jkremser](https://github.com/jkremser))
- helm: translate the edgeDNSServer -\> edgeDNSServers using a tempate [\#706](https://github.com/k8gb-io/k8gb/pull/706) ([jkremser](https://github.com/jkremser))
- olm: Add installModes and change crd name to fully-qualified one [\#705](https://github.com/k8gb-io/k8gb/pull/705) ([jkremser](https://github.com/jkremser))
- \[FIX\] v0.8.3 panicking error [\#704](https://github.com/k8gb-io/k8gb/pull/704) ([kuritka](https://github.com/kuritka))
- Align exact version in release.yaml [\#703](https://github.com/k8gb-io/k8gb/pull/703) ([kuritka](https://github.com/kuritka))
- Drop socrecard OLM annotation [\#702](https://github.com/k8gb-io/k8gb/pull/702) ([k0da](https://github.com/k0da))
- olm: Add missing annotations + typo in repository [\#701](https://github.com/k8gb-io/k8gb/pull/701) ([jkremser](https://github.com/jkremser))
- Bump dependencies \#1 [\#700](https://github.com/k8gb-io/k8gb/pull/700) ([kuritka](https://github.com/kuritka))
- olm: Fix paths when using version=master + more descriptive PR body [\#699](https://github.com/k8gb-io/k8gb/pull/699) ([jkremser](https://github.com/jkremser))
- Set GO1.16.9 as default GO version for goreleaser [\#698](https://github.com/k8gb-io/k8gb/pull/698) ([kuritka](https://github.com/kuritka))
- Using non-default token for opening the PR [\#696](https://github.com/k8gb-io/k8gb/pull/696) ([jkremser](https://github.com/jkremser))
- typo: GH\_TOKEN -\> GITHUB\_TOKEN [\#695](https://github.com/k8gb-io/k8gb/pull/695) ([jkremser](https://github.com/jkremser))
- Add a way to use non-released changes in repo for producing an olm bundle [\#694](https://github.com/k8gb-io/k8gb/pull/694) ([jkremser](https://github.com/jkremser))
- Update dev documentation for custom SSL cert support \(\#687\) [\#691](https://github.com/k8gb-io/k8gb/pull/691) ([somaritane](https://github.com/somaritane))
- Mass AbsaOSS -\> k8gb-io in code and docs [\#690](https://github.com/k8gb-io/k8gb/pull/690) ([ytsarev](https://github.com/ytsarev))
- Adding large logo to README.md [\#686](https://github.com/k8gb-io/k8gb/pull/686) ([kuritka](https://github.com/kuritka))
- Update Helm Docs [\#684](https://github.com/k8gb-io/k8gb/pull/684) ([github-actions[bot]](https://github.com/apps/github-actions))
- Fix url and add maintainers to Chart.yaml [\#682](https://github.com/k8gb-io/k8gb/pull/682) ([jkremser](https://github.com/jkremser))
- Use k8gb.io png icon asset as helm chart icon [\#681](https://github.com/k8gb-io/k8gb/pull/681) ([somaritane](https://github.com/somaritane))
- Update Helm Docs [\#679](https://github.com/k8gb-io/k8gb/pull/679) ([github-actions[bot]](https://github.com/apps/github-actions))
- olm-bundle: generating the ClusterServiceVerion file + gh action [\#678](https://github.com/k8gb-io/k8gb/pull/678) ([jkremser](https://github.com/jkremser))
- Update ignore command for netlify [\#677](https://github.com/k8gb-io/k8gb/pull/677) ([jkremser](https://github.com/jkremser))
- Bind env variables with ENV-BINDER, clearing tests [\#676](https://github.com/k8gb-io/k8gb/pull/676) ([kuritka](https://github.com/kuritka))
- Revert "Use PNG image as chart icon \(\#671\)" [\#675](https://github.com/k8gb-io/k8gb/pull/675) ([k0da](https://github.com/k0da))
- Generate chart README.md with helm-docs [\#674](https://github.com/k8gb-io/k8gb/pull/674) ([k0da](https://github.com/k0da))
- Move local Prometheus port exposure to less standard ports [\#673](https://github.com/k8gb-io/k8gb/pull/673) ([ytsarev](https://github.com/ytsarev))
- Drop svc migration related values [\#672](https://github.com/k8gb-io/k8gb/pull/672) ([k0da](https://github.com/k0da))
- Use PNG image as chart icon [\#671](https://github.com/k8gb-io/k8gb/pull/671) ([k0da](https://github.com/k0da))
- Switch docker build to be built by goreleaser [\#670](https://github.com/k8gb-io/k8gb/pull/670) ([k0da](https://github.com/k0da))
- Update Offline Changelog [\#669](https://github.com/k8gb-io/k8gb/pull/669) ([github-actions[bot]](https://github.com/apps/github-actions))
- Set onlyLastTag to true to prevent rate limiting issues w/ gh api [\#668](https://github.com/k8gb-io/k8gb/pull/668) ([jkremser](https://github.com/jkremser))
- Add icon URL to k8gb helm chart [\#667](https://github.com/k8gb-io/k8gb/pull/667) ([somaritane](https://github.com/somaritane))
- web-preview: list the files to checkout w/o using the {foo,bar}.md syntax [\#665](https://github.com/k8gb-io/k8gb/pull/665) ([jkremser](https://github.com/jkremser))
- Add automatic deployment preview of PRs when changing the site [\#660](https://github.com/k8gb-io/k8gb/pull/660) ([jkremser](https://github.com/jkremser))



## [v0.8.3](https://github.com/k8gb-io/k8gb/tree/v0.8.3) (2021-10-19)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.2...v0.8.3)

**Implemented enhancements:**

- Helm chart produces empty lines in yamls [\#631](https://github.com/k8gb-io/k8gb/issues/631)
- GoKART integration [\#600](https://github.com/k8gb-io/k8gb/issues/600)
- Provide K8gb without IRSA  Annotation capability [\#593](https://github.com/k8gb-io/k8gb/issues/593)
- Fix terrascan detected issues and make the associated GHA workflow blocking [\#585](https://github.com/k8gb-io/k8gb/issues/585)
- Use separate GH token for changelog\_generator job [\#581](https://github.com/k8gb-io/k8gb/issues/581)
- Create Best Practices Badge and pass [\#479](https://github.com/k8gb-io/k8gb/issues/479)
- Align k8gb logging statements with zerolog best practices [\#469](https://github.com/k8gb-io/k8gb/issues/469)
- core dns load balancer does not get the correct targetPort [\#423](https://github.com/k8gb-io/k8gb/issues/423)
- Expose failover status in prometheus endpoint [\#221](https://github.com/k8gb-io/k8gb/issues/221)
- Detect and log NS servers A records propagation clash between two or more distinct k8gb pairs [\#165](https://github.com/k8gb-io/k8gb/issues/165)
- Opportunity to enhance edgeDNSServer from single instance to multiple [\#154](https://github.com/k8gb-io/k8gb/issues/154)
- Expose advanced metrics [\#124](https://github.com/k8gb-io/k8gb/issues/124)
- Make securityContext of the deployment fully configurable [\#633](https://github.com/k8gb-io/k8gb/pull/633) ([jkremser](https://github.com/jkremser))

**Fixed bugs:**

- podinfo readiness timeout [\#595](https://github.com/k8gb-io/k8gb/issues/595)

**Closed issues:**

- Add Trivy gh action to our workflow [\#638](https://github.com/k8gb-io/k8gb/issues/638)
- k8gb-coredns Pod CrashLoopBack on OpenShift :: listen tcp :53: bind: permission denied [\#623](https://github.com/k8gb-io/k8gb/issues/623)
- Bump GOLANGCI-LINT [\#609](https://github.com/k8gb-io/k8gb/issues/609)
- GH actions should be run against the pull request coming from the outside of our bubble [\#607](https://github.com/k8gb-io/k8gb/issues/607)
- Update diagrams in a Concepts documentation section [\#598](https://github.com/k8gb-io/k8gb/issues/598)
- Remove zone cleanup code [\#547](https://github.com/k8gb-io/k8gb/issues/547)
- Add SECURITY.md and security disclosure process [\#478](https://github.com/k8gb-io/k8gb/issues/478)
- Developer contribution guide [\#100](https://github.com/k8gb-io/k8gb/issues/100)

**Merged pull requests:**

- Fix ldflags argument for goreleaser [\#663](https://github.com/k8gb-io/k8gb/pull/663) ([jkremser](https://github.com/jkremser))
- Bump chart version to 0.8.3 - prepare for release [\#662](https://github.com/k8gb-io/k8gb/pull/662) ([jkremser](https://github.com/jkremser))
- Remove non-used png [\#661](https://github.com/k8gb-io/k8gb/pull/661) ([ytsarev](https://github.com/ytsarev))
- Add \#k8gb slack channel link [\#659](https://github.com/k8gb-io/k8gb/pull/659) ([ytsarev](https://github.com/ytsarev))
- Don't install extdns rbac by default [\#656](https://github.com/k8gb-io/k8gb/pull/656) ([k0da](https://github.com/k0da))
- Expose grafana as NodePort service and open it on k3d [\#655](https://github.com/k8gb-io/k8gb/pull/655) ([jkremser](https://github.com/jkremser))
- Bump coredns with plugin to v0.0.7 [\#654](https://github.com/k8gb-io/k8gb/pull/654) ([somaritane](https://github.com/somaritane))
- Add grafana including example dashboard for 'podinfoes' [\#653](https://github.com/k8gb-io/k8gb/pull/653) ([jkremser](https://github.com/jkremser))
- Spice up README headers a bit [\#652](https://github.com/k8gb-io/k8gb/pull/652) ([ytsarev](https://github.com/ytsarev))
- Fix architecture diagram [\#650](https://github.com/k8gb-io/k8gb/pull/650) ([ytsarev](https://github.com/ytsarev))
- Add parameter denoting how long to wait for k8gbcurl.sh demo script [\#649](https://github.com/k8gb-io/k8gb/pull/649) ([jkremser](https://github.com/jkremser))
- Minor: makefile help indentation [\#648](https://github.com/k8gb-io/k8gb/pull/648) ([jkremser](https://github.com/jkremser))
- Fix terratest CVE-2020-10675 [\#647](https://github.com/k8gb-io/k8gb/pull/647) ([kuritka](https://github.com/kuritka))
- Fix terratest CVE-2021-41103, CVE-2020-27813, CVE-2020-26160 [\#646](https://github.com/k8gb-io/k8gb/pull/646) ([kuritka](https://github.com/kuritka))
- Extend README.md with RedHat link explaining Global Load Balancing [\#644](https://github.com/k8gb-io/k8gb/pull/644) ([kuritka](https://github.com/kuritka))
- github.com/containerd/containerd v1.4.11 [\#640](https://github.com/k8gb-io/k8gb/pull/640) ([kuritka](https://github.com/kuritka))
- dependabot github.com/containerd/containerd voulnerability [\#639](https://github.com/k8gb-io/k8gb/pull/639) ([kuritka](https://github.com/kuritka))
- DNS package test coverage \(3/3\) [\#635](https://github.com/k8gb-io/k8gb/pull/635) ([kuritka](https://github.com/kuritka))
- Remove FAKE\_INFOBLOX \(2/3\) [\#634](https://github.com/k8gb-io/k8gb/pull/634) ([kuritka](https://github.com/kuritka))
- Fix \#631: helm - remove new lines from resulting yaml when using conditionals [\#632](https://github.com/k8gb-io/k8gb/pull/632) ([jkremser](https://github.com/jkremser))
- Mock DNS package, extend testing \(1/3\) [\#630](https://github.com/k8gb-io/k8gb/pull/630) ([kuritka](https://github.com/kuritka))
- Address issues found by terrascan and make it blocking [\#628](https://github.com/k8gb-io/k8gb/pull/628) ([k0da](https://github.com/k0da))
- Drop cleanup code [\#627](https://github.com/k8gb-io/k8gb/pull/627) ([k0da](https://github.com/k0da))
- Run coredns on unpriveleged port [\#626](https://github.com/k8gb-io/k8gb/pull/626) ([k0da](https://github.com/k0da))
- Extend metrics.md by metrics description [\#625](https://github.com/k8gb-io/k8gb/pull/625) ([kuritka](https://github.com/kuritka))
- k8gb\_gslb\_reconciliation\_loops\_total per GSLB [\#624](https://github.com/k8gb-io/k8gb/pull/624) ([kuritka](https://github.com/kuritka))
- k8gb\_runtime\_info [\#622](https://github.com/k8gb-io/k8gb/pull/622) ([kuritka](https://github.com/kuritka))
- K8gbEndpointStatus [\#620](https://github.com/k8gb-io/k8gb/pull/620) ([kuritka](https://github.com/kuritka))
- Link strategy doc on the index page [\#619](https://github.com/k8gb-io/k8gb/pull/619) ([ytsarev](https://github.com/ytsarev))
- Enable path filtering for terrascan [\#618](https://github.com/k8gb-io/k8gb/pull/618) ([ytsarev](https://github.com/ytsarev))
- Optimize kubelinter pipeline config [\#617](https://github.com/k8gb-io/k8gb/pull/617) ([ytsarev](https://github.com/ytsarev))
- Move IP's to constant [\#616](https://github.com/k8gb-io/k8gb/pull/616) ([kuritka](https://github.com/kuritka))
- Fix helm linting error for coredns.serviceType [\#615](https://github.com/k8gb-io/k8gb/pull/615) ([somaritane](https://github.com/somaritane))
- Ability to disable IRSA role association in route53 scenario [\#614](https://github.com/k8gb-io/k8gb/pull/614) ([ytsarev](https://github.com/ytsarev))
- Upload terrascan SARIF file [\#613](https://github.com/k8gb-io/k8gb/pull/613) ([ytsarev](https://github.com/ytsarev))
- Remove accidental newline in recordings table [\#612](https://github.com/k8gb-io/k8gb/pull/612) ([ytsarev](https://github.com/ytsarev))
- Add NS1 INS1GHTS recording [\#611](https://github.com/k8gb-io/k8gb/pull/611) ([ytsarev](https://github.com/ytsarev))
- Bump golangci-lint [\#610](https://github.com/k8gb-io/k8gb/pull/610) ([kuritka](https://github.com/kuritka))
- Run all the static analysis tools, tests, etc. against the pull requests [\#608](https://github.com/k8gb-io/k8gb/pull/608) ([jkremser](https://github.com/jkremser))
- s/edgeDNSServer/edgeDNSServers/g [\#605](https://github.com/k8gb-io/k8gb/pull/605) ([jkremser](https://github.com/jkremser))
- Gokart action [\#604](https://github.com/k8gb-io/k8gb/pull/604) ([kuritka](https://github.com/kuritka))
- Local GoKart [\#603](https://github.com/k8gb-io/k8gb/pull/603) ([kuritka](https://github.com/kuritka))
- Update k8gb design diagrams with clear k8gb controller location [\#602](https://github.com/k8gb-io/k8gb/pull/602) ([ytsarev](https://github.com/ytsarev))
- Update ancient arch statement [\#601](https://github.com/k8gb-io/k8gb/pull/601) ([ytsarev](https://github.com/ytsarev))
- Fix api version for RBAC to not produce a warning [\#599](https://github.com/k8gb-io/k8gb/pull/599) ([jkremser](https://github.com/jkremser))
- contextual logging [\#597](https://github.com/k8gb-io/k8gb/pull/597) ([kuritka](https://github.com/kuritka))
- Fix typo in readme [\#596](https://github.com/k8gb-io/k8gb/pull/596) ([jkremser](https://github.com/jkremser))
- Add @jkremser to CODEOWNERS [\#592](https://github.com/k8gb-io/k8gb/pull/592) ([kuritka](https://github.com/kuritka))
- \[docs\] Fixing couple of typos [\#591](https://github.com/k8gb-io/k8gb/pull/591) ([jkremser](https://github.com/jkremser))
- align go1.16 [\#590](https://github.com/k8gb-io/k8gb/pull/590) ([kuritka](https://github.com/kuritka))
- Release build optimisations [\#589](https://github.com/k8gb-io/k8gb/pull/589) ([kuritka](https://github.com/kuritka))
- Added standard vulnerability response time [\#584](https://github.com/k8gb-io/k8gb/pull/584) ([somaritane](https://github.com/somaritane))
- Extend release process in CONTRIBUTING.md [\#583](https://github.com/k8gb-io/k8gb/pull/583) ([kuritka](https://github.com/kuritka))
- Use CR\_TOKEN secret for changelog generator job [\#582](https://github.com/k8gb-io/k8gb/pull/582) ([k0da](https://github.com/k0da))
- Update Offline Changelog [\#580](https://github.com/k8gb-io/k8gb/pull/580) ([github-actions[bot]](https://github.com/apps/github-actions))
- Initial security policy [\#576](https://github.com/k8gb-io/k8gb/pull/576) ([somaritane](https://github.com/somaritane))
- Add Terrascan GHA workflow [\#574](https://github.com/k8gb-io/k8gb/pull/574) ([ytsarev](https://github.com/ytsarev))

## [v0.8.2](https://github.com/k8gb-io/k8gb/tree/v0.8.2) (2021-08-25)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.1...v0.8.2)

**Implemented enhancements:**

- Upgrade to latest operator-sdk [\#527](https://github.com/k8gb-io/k8gb/issues/527)
- Add favicon to k8gb.io website [\#498](https://github.com/k8gb-io/k8gb/issues/498)
- Add test coverage requirements to contribution flow in CONTRIBUTING.md [\#497](https://github.com/k8gb-io/k8gb/issues/497)
- CodeQL GH workflow should be scoped only for source code changes [\#482](https://github.com/k8gb-io/k8gb/issues/482)
- \[openshift-support\] k8gb does not have the permissions to set the ingress name [\#422](https://github.com/k8gb-io/k8gb/issues/422)
- \[openshift-support\] runAsUser=1000 preventing from running pods [\#421](https://github.com/k8gb-io/k8gb/issues/421)
- Add topology/location based load balancing strategy [\#244](https://github.com/k8gb-io/k8gb/issues/244)
- Try to mitigate DNS protocol limitations with ingress controller custom error [\#134](https://github.com/k8gb-io/k8gb/issues/134)

**Fixed bugs:**

- 'test-round-robin' often fails [\#528](https://github.com/k8gb-io/k8gb/issues/528)

**Closed issues:**

- Updates components diagram [\#569](https://github.com/k8gb-io/k8gb/issues/569)
- Document breifly new geoip strategy and other strategies in general [\#548](https://github.com/k8gb-io/k8gb/issues/548)
- Can't deploy K8GB in a Cluster that has an Existing ExternalDNS Deployment [\#542](https://github.com/k8gb-io/k8gb/issues/542)
- Fix security vulnerability in golang.org/x/crypto [\#539](https://github.com/k8gb-io/k8gb/issues/539)
- Extend terratest suite with http end-to-end test. [\#533](https://github.com/k8gb-io/k8gb/issues/533)
- Enable DCO for all of k8gb \(CNCF requirement\) [\#523](https://github.com/k8gb-io/k8gb/issues/523)
- Update CONTRIBUTING.md with logging recommendations [\#468](https://github.com/k8gb-io/k8gb/issues/468)

**Merged pull requests:**

- Sign-off changelog PR [\#579](https://github.com/k8gb-io/k8gb/pull/579) ([k0da](https://github.com/k0da))
- fix helm publish [\#578](https://github.com/k8gb-io/k8gb/pull/578) ([kuritka](https://github.com/kuritka))
- release v0.8.2 [\#575](https://github.com/k8gb-io/k8gb/pull/575) ([kuritka](https://github.com/kuritka))
- Update contribution flow with code style and logging recommendations [\#573](https://github.com/k8gb-io/k8gb/pull/573) ([somaritane](https://github.com/somaritane))
- Metrics \(4/4\) [\#572](https://github.com/k8gb-io/k8gb/pull/572) ([kuritka](https://github.com/kuritka))
- Mention testing in the contribution flow [\#571](https://github.com/k8gb-io/k8gb/pull/571) ([somaritane](https://github.com/somaritane))
- Fix k8gb-components.svg image [\#570](https://github.com/k8gb-io/k8gb/pull/570) ([k0da](https://github.com/k0da))
- Ignore gh-pages | Jekyll generated output [\#568](https://github.com/k8gb-io/k8gb/pull/568) ([somaritane](https://github.com/somaritane))
- Health status enum [\#564](https://github.com/k8gb-io/k8gb/pull/564) ([kuritka](https://github.com/kuritka))
- Fix external-dns managed records option usage [\#563](https://github.com/k8gb-io/k8gb/pull/563) ([k0da](https://github.com/k0da))
- Fix external-dns securityContext identation [\#562](https://github.com/k8gb-io/k8gb/pull/562) ([k0da](https://github.com/k0da))
- Propogate DNS Zone Negative TTL down to CoreDNS [\#561](https://github.com/k8gb-io/k8gb/pull/561) ([k0da](https://github.com/k0da))
- Make CodeQL workflow to react to Go files change only [\#560](https://github.com/k8gb-io/k8gb/pull/560) ([ytsarev](https://github.com/ytsarev))
- Parametrize security settings for k8gb and externaldns pods [\#559](https://github.com/k8gb-io/k8gb/pull/559) ([ytsarev](https://github.com/ytsarev))
- Openshift support: flagged rbac for the Routes [\#558](https://github.com/k8gb-io/k8gb/pull/558) ([ytsarev](https://github.com/ytsarev))
- create-pull-request creates commit [\#557](https://github.com/k8gb-io/k8gb/pull/557) ([k0da](https://github.com/k0da))
- Add initial strategies document [\#556](https://github.com/k8gb-io/k8gb/pull/556) ([k0da](https://github.com/k0da))
- \[Fix\] busybox HitTestApp [\#555](https://github.com/k8gb-io/k8gb/pull/555) ([kuritka](https://github.com/kuritka))
- Upgrade to latest operator-sdk v1.10.1 [\#554](https://github.com/k8gb-io/k8gb/pull/554) ([ytsarev](https://github.com/ytsarev))
- Update to external-dns v0.9.0 [\#553](https://github.com/k8gb-io/k8gb/pull/553) ([k0da](https://github.com/k0da))
- Use `k8gb` prefix for external dns rbac [\#551](https://github.com/k8gb-io/k8gb/pull/551) ([ytsarev](https://github.com/ytsarev))
- Metrics \(3/4\) [\#550](https://github.com/k8gb-io/k8gb/pull/550) ([kuritka](https://github.com/kuritka))
- http failover, wait for app [\#546](https://github.com/k8gb-io/k8gb/pull/546) ([kuritka](https://github.com/kuritka))
- Handling error code for defer functions [\#545](https://github.com/k8gb-io/k8gb/pull/545) ([kuritka](https://github.com/kuritka))
- logging delegated records [\#544](https://github.com/k8gb-io/k8gb/pull/544) ([kuritka](https://github.com/kuritka))
- Cleanup old NS name format [\#543](https://github.com/k8gb-io/k8gb/pull/543) ([k0da](https://github.com/k0da))
- upgrade to k3d-action v1.5.0 [\#541](https://github.com/k8gb-io/k8gb/pull/541) ([kuritka](https://github.com/kuritka))
- Fix x/crypto vulnerability [\#540](https://github.com/k8gb-io/k8gb/pull/540) ([ytsarev](https://github.com/ytsarev))
- Failover HTTP test [\#538](https://github.com/k8gb-io/k8gb/pull/538) ([kuritka](https://github.com/kuritka))
- Temporarly downgrade GitHub runner to Ubuntu 18.04 [\#537](https://github.com/k8gb-io/k8gb/pull/537) ([kuritka](https://github.com/kuritka))
- Trailing whitespace busting [\#536](https://github.com/k8gb-io/k8gb/pull/536) ([ytsarev](https://github.com/ytsarev))
- simplifying Failover and RoundRobin tests [\#535](https://github.com/k8gb-io/k8gb/pull/535) ([kuritka](https://github.com/kuritka))
- Fix local playground setup [\#532](https://github.com/k8gb-io/k8gb/pull/532) ([k0da](https://github.com/k0da))
- Fix version of podinfo test sample chart [\#531](https://github.com/k8gb-io/k8gb/pull/531) ([ytsarev](https://github.com/ytsarev))
- Label dnsendpoints with strategy label [\#530](https://github.com/k8gb-io/k8gb/pull/530) ([k0da](https://github.com/k0da))
- Install prometheus on local clusters \(2/4\) [\#529](https://github.com/k8gb-io/k8gb/pull/529) ([kuritka](https://github.com/kuritka))
- Metrics configuration \#\(1/4\) [\#525](https://github.com/k8gb-io/k8gb/pull/525) ([kuritka](https://github.com/kuritka))
- Revert "Scan k8gb image by Artifacthub.io \(\#519\)" [\#524](https://github.com/k8gb-io/k8gb/pull/524) ([k0da](https://github.com/k0da))
- Document release process [\#522](https://github.com/k8gb-io/k8gb/pull/522) ([ytsarev](https://github.com/ytsarev))
- terratest abstraction [\#514](https://github.com/k8gb-io/k8gb/pull/514) ([kuritka](https://github.com/kuritka))
- Refactor CoreDNS service [\#453](https://github.com/k8gb-io/k8gb/pull/453) ([k0da](https://github.com/k0da))

## [v0.8.1](https://github.com/k8gb-io/k8gb/tree/v0.8.1) (2021-06-14)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.8.0...v0.8.1)

**Implemented enhancements:**

- edgeDNSServer is not used for remote k8gb NS record resolution [\#513](https://github.com/k8gb-io/k8gb/issues/513)
- Containerized local authoring environment for k8gb.io website [\#483](https://github.com/k8gb-io/k8gb/issues/483)
- Shorten NS names for zone delegation [\#456](https://github.com/k8gb-io/k8gb/issues/456)

**Fixed bugs:**

- Fix for k8gb.io mixed content warnings [\#488](https://github.com/k8gb-io/k8gb/pull/488) ([somaritane](https://github.com/somaritane))

**Merged pull requests:**

- Prepare for v0.8.1 release [\#521](https://github.com/k8gb-io/k8gb/pull/521) ([ytsarev](https://github.com/ytsarev))
- Point Github Actions based badges to master branch [\#520](https://github.com/k8gb-io/k8gb/pull/520) ([ytsarev](https://github.com/ytsarev))
- Scan k8gb image by Artifacthub.io [\#519](https://github.com/k8gb-io/k8gb/pull/519) ([k0da](https://github.com/k0da))
- Fix DNS query logging message [\#518](https://github.com/k8gb-io/k8gb/pull/518) ([ytsarev](https://github.com/ytsarev))
- refactoring suggestions [\#517](https://github.com/k8gb-io/k8gb/pull/517) ([kuritka](https://github.com/kuritka))
- Use edgeDNSServer for NS name resolution [\#516](https://github.com/k8gb-io/k8gb/pull/516) ([ytsarev](https://github.com/ytsarev))
- fakeDNS testupdate [\#515](https://github.com/k8gb-io/k8gb/pull/515) ([kuritka](https://github.com/kuritka))
- fix local playground, list of local-targets [\#512](https://github.com/k8gb-io/k8gb/pull/512) ([kuritka](https://github.com/kuritka))
- fix number of addresses in local.md [\#511](https://github.com/k8gb-io/k8gb/pull/511) ([kuritka](https://github.com/kuritka))
- Bump coredns plugin version [\#510](https://github.com/k8gb-io/k8gb/pull/510) ([k0da](https://github.com/k0da))
- Fix Github repo links in NS1 docs [\#509](https://github.com/k8gb-io/k8gb/pull/509) ([ytsarev](https://github.com/ytsarev))
- Enhance and simplify NS1 reference deployment example [\#508](https://github.com/k8gb-io/k8gb/pull/508) ([ytsarev](https://github.com/ytsarev))
- refactor \(3/3\): Introducing local FakeDNS [\#507](https://github.com/k8gb-io/k8gb/pull/507) ([kuritka](https://github.com/kuritka))
- Update k8gb curl demo to be usable for real deployments [\#506](https://github.com/k8gb-io/k8gb/pull/506) ([ytsarev](https://github.com/ytsarev))
- refactor \(2/3\): Remove responsibility for target DNS from GSLB assistant [\#505](https://github.com/k8gb-io/k8gb/pull/505) ([kuritka](https://github.com/kuritka))
- refactor \(1/3\): simplify controller tests [\#503](https://github.com/k8gb-io/k8gb/pull/503) ([kuritka](https://github.com/kuritka))
- Add Crossplane Day recording [\#502](https://github.com/k8gb-io/k8gb/pull/502) ([ytsarev](https://github.com/ytsarev))
- Add k8gb CII Best Practices status badge [\#501](https://github.com/k8gb-io/k8gb/pull/501) ([somaritane](https://github.com/somaritane))
- Fix failing `clean-test-apps` make target [\#500](https://github.com/k8gb-io/k8gb/pull/500) ([somaritane](https://github.com/somaritane))
- Remove duplicated hit-testapp-host make function [\#496](https://github.com/k8gb-io/k8gb/pull/496) ([somaritane](https://github.com/somaritane))
- Add override for dev env variables with "dotenv" file [\#495](https://github.com/k8gb-io/k8gb/pull/495) ([somaritane](https://github.com/somaritane))
- Update docs for containerized website authoring [\#494](https://github.com/k8gb-io/k8gb/pull/494) ([somaritane](https://github.com/somaritane))
- Refactor test target [\#492](https://github.com/k8gb-io/k8gb/pull/492) ([kuritka](https://github.com/kuritka))
- refactor: interface rename [\#491](https://github.com/k8gb-io/k8gb/pull/491) ([kuritka](https://github.com/kuritka))
- Shrink NS names [\#490](https://github.com/k8gb-io/k8gb/pull/490) ([kuritka](https://github.com/kuritka))
- Fix for k8gb.io mixed content warnings [\#489](https://github.com/k8gb-io/k8gb/pull/489) ([somaritane](https://github.com/somaritane))
- Bump sigs.k8s.io/external-dns from 0.7.6 to 0.8.0 [\#466](https://github.com/k8gb-io/k8gb/pull/466) ([dependabot[bot]](https://github.com/apps/dependabot))
- Flag enabling SplitBrain [\#465](https://github.com/k8gb-io/k8gb/pull/465) ([kuritka](https://github.com/kuritka))

## [v0.8.0](https://github.com/k8gb-io/k8gb/tree/v0.8.0) (2021-05-13)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.7...v0.8.0)

**Implemented enhancements:**

- Thin down available Infoblox connections [\#463](https://github.com/k8gb-io/k8gb/issues/463)
- Split quickstart focused and developer focused make targets [\#446](https://github.com/k8gb-io/k8gb/issues/446)
- Create governance document [\#436](https://github.com/k8gb-io/k8gb/issues/436)
- automate ingress validation annotation [\#401](https://github.com/k8gb-io/k8gb/issues/401)
- Cover RoundRobin IP list merge with Terratest [\#389](https://github.com/k8gb-io/k8gb/issues/389)
- Switch local setup to newer nginx ingress controller helm chart [\#388](https://github.com/k8gb-io/k8gb/issues/388)
- Upgrade to operator-sdk v1.5.0 [\#376](https://github.com/k8gb-io/k8gb/issues/376)
- Issue when deleting ingress rule or annotations removal doesn't remove the gslb records [\#361](https://github.com/k8gb-io/k8gb/issues/361)
- Reuse/enhance terratest test suite for real cluster validation [\#350](https://github.com/k8gb-io/k8gb/issues/350)
- Automate upgrade testing [\#349](https://github.com/k8gb-io/k8gb/issues/349)
- Rename ohmyterratest module to k8gbterratest [\#348](https://github.com/k8gb-io/k8gb/issues/348)
- Logger Enhancements [\#331](https://github.com/k8gb-io/k8gb/issues/331)
- revisit k8gb service account permissions [\#330](https://github.com/k8gb-io/k8gb/issues/330)
- Add support for `k8gb.io/dns-ttl-seconds` and `k8gb.io/splitbrain-threshold-seconds` strategy annotations [\#316](https://github.com/k8gb-io/k8gb/issues/316)

**Fixed bugs:**

- k8gb allows to load multiple providers [\#448](https://github.com/k8gb-io/k8gb/issues/448)
- Existing DNSEndpoint resources are not re-labeled with dnstype after v0.7.5 upgrade [\#324](https://github.com/k8gb-io/k8gb/issues/324)

**Merged pull requests:**

- Fix base for changelog PR [\#486](https://github.com/k8gb-io/k8gb/pull/486) ([k0da](https://github.com/k0da))
- Fix chart repo url after org move [\#484](https://github.com/k8gb-io/k8gb/pull/484) ([k0da](https://github.com/k0da))
- Unify external-dns deployment [\#481](https://github.com/k8gb-io/k8gb/pull/481) ([k0da](https://github.com/k0da))
- Fix NS1 deployment [\#480](https://github.com/k8gb-io/k8gb/pull/480) ([k0da](https://github.com/k0da))
- Updated CONTRIBUTING documentation [\#477](https://github.com/k8gb-io/k8gb/pull/477) ([somaritane](https://github.com/somaritane))
- Bump github.com/miekg/dns from 1.1.41 to 1.1.42 [\#474](https://github.com/k8gb-io/k8gb/pull/474) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump k8s.io/client-go from 0.20.5 to 0.20.6 [\#472](https://github.com/k8gb-io/k8gb/pull/472) ([dependabot[bot]](https://github.com/apps/dependabot))
- Prepare for 0.8 release [\#471](https://github.com/k8gb-io/k8gb/pull/471) ([k0da](https://github.com/k0da))
- Pass endpoint params for ns1 external-dns provider [\#470](https://github.com/k8gb-io/k8gb/pull/470) ([k0da](https://github.com/k0da))
- Sort delegateTo within infoblox ZoneDelegated [\#467](https://github.com/k8gb-io/k8gb/pull/467) ([k0da](https://github.com/k0da))
- Don't reconcile immediately when creating zone delegation fails [\#462](https://github.com/k8gb-io/k8gb/pull/462) ([kuritka](https://github.com/kuritka))
- Initial version of k8gb Governance document [\#458](https://github.com/k8gb-io/k8gb/pull/458) ([somaritane](https://github.com/somaritane))
- Fix RBAC for k8gb ClusterRole [\#455](https://github.com/k8gb-io/k8gb/pull/455) ([ytsarev](https://github.com/ytsarev))
- golint, check capitalized error strings [\#454](https://github.com/k8gb-io/k8gb/pull/454) ([kuritka](https://github.com/kuritka))
- Enhance terratest suite with ability to be executed against real clusters  [\#452](https://github.com/k8gb-io/k8gb/pull/452) ([ytsarev](https://github.com/ytsarev))
- Terratest timeout 15 min, parallel 12 [\#451](https://github.com/k8gb-io/k8gb/pull/451) ([kuritka](https://github.com/kuritka))
- \[Fix\] Validate when multiple providers are defined [\#450](https://github.com/k8gb-io/k8gb/pull/450) ([kuritka](https://github.com/kuritka))
- bump k3d-action to v1.4.0 [\#449](https://github.com/k8gb-io/k8gb/pull/449) ([kuritka](https://github.com/kuritka))
- Stabilize local setup [\#447](https://github.com/k8gb-io/k8gb/pull/447) ([ytsarev](https://github.com/ytsarev))
- Support for optional Ingress strategy annotations [\#445](https://github.com/k8gb-io/k8gb/pull/445) ([ytsarev](https://github.com/ytsarev))
- Shrink k8gb role to what is really required [\#444](https://github.com/k8gb-io/k8gb/pull/444) ([k0da](https://github.com/k0da))
- FIX: Annotate and Label existing DNSEndpoints [\#443](https://github.com/k8gb-io/k8gb/pull/443) ([k0da](https://github.com/k0da))
- FOSSA scan enabled [\#442](https://github.com/k8gb-io/k8gb/pull/442) ([idvoretskyi](https://github.com/idvoretskyi))
- Update license headers with CNCF recommendations [\#441](https://github.com/k8gb-io/k8gb/pull/441) ([ytsarev](https://github.com/ytsarev))
- TestK8gbBasicRoundRobinExample [\#440](https://github.com/k8gb-io/k8gb/pull/440) ([kuritka](https://github.com/kuritka))
- Service CoreDNS Corefile by k8gb chart [\#439](https://github.com/k8gb-io/k8gb/pull/439) ([k0da](https://github.com/k0da))
- Describe testing setup with k3d config [\#438](https://github.com/k8gb-io/k8gb/pull/438) ([k0da](https://github.com/k0da))
- k8gb playground documentation, update A records for one agent [\#437](https://github.com/k8gb-io/k8gb/pull/437) ([kuritka](https://github.com/kuritka))
- Fix deploy-candidate message [\#435](https://github.com/k8gb-io/k8gb/pull/435) ([kuritka](https://github.com/kuritka))
- FIX: race condition detected [\#432](https://github.com/k8gb-io/k8gb/pull/432) ([kuritka](https://github.com/kuritka))
- Fix possible host name clash in tests [\#430](https://github.com/k8gb-io/k8gb/pull/430) ([k0da](https://github.com/k0da))
- Upgrade testing [\#429](https://github.com/k8gb-io/k8gb/pull/429) ([kuritka](https://github.com/kuritka))
- Fix new line escape [\#428](https://github.com/k8gb-io/k8gb/pull/428) ([k0da](https://github.com/k0da))
- Update CoreDNS chart [\#427](https://github.com/k8gb-io/k8gb/pull/427) ([k0da](https://github.com/k0da))
- Enable Ingress to Gslb Owner Reference [\#426](https://github.com/k8gb-io/k8gb/pull/426) ([ytsarev](https://github.com/ytsarev))
- Extend Gslb CRD with additionalPrinterColumns [\#425](https://github.com/k8gb-io/k8gb/pull/425) ([ytsarev](https://github.com/ytsarev))
- Bump operator SDK to v1.5.0 [\#419](https://github.com/k8gb-io/k8gb/pull/419) ([kuritka](https://github.com/kuritka))
- Add DoK community talk recording [\#418](https://github.com/k8gb-io/k8gb/pull/418) ([ytsarev](https://github.com/ytsarev))
- Migration to networking.k8s.io/v1beta1 [\#417](https://github.com/k8gb-io/k8gb/pull/417) ([kuritka](https://github.com/kuritka))
- bump golic v0.5.0 [\#416](https://github.com/k8gb-io/k8gb/pull/416) ([kuritka](https://github.com/kuritka))
- Rename traces of legacy branding [\#415](https://github.com/k8gb-io/k8gb/pull/415) ([ytsarev](https://github.com/ytsarev))
- upgrade terratest go.mod [\#414](https://github.com/k8gb-io/k8gb/pull/414) ([kuritka](https://github.com/kuritka))
- Improve logging for missing environment variables [\#413](https://github.com/k8gb-io/k8gb/pull/413) ([somaritane](https://github.com/somaritane))
- Enable coredns logging [\#412](https://github.com/k8gb-io/k8gb/pull/412) ([ytsarev](https://github.com/ytsarev))
- Bump github.com/rs/zerolog from 1.20.0 to 1.21.0 [\#411](https://github.com/k8gb-io/k8gb/pull/411) ([dependabot[bot]](https://github.com/apps/dependabot))
- cleaning go.mod from github.com/go-logr/zapr [\#410](https://github.com/k8gb-io/k8gb/pull/410) ([kuritka](https://github.com/kuritka))
- Add AWS Containers from the Couch recording [\#408](https://github.com/k8gb-io/k8gb/pull/408) ([ytsarev](https://github.com/ytsarev))
- Added golangci-lint as pre-requisite to local setup doc [\#407](https://github.com/k8gb-io/k8gb/pull/407) ([somaritane](https://github.com/somaritane))
- log debug, optimization [\#406](https://github.com/k8gb-io/k8gb/pull/406) ([kuritka](https://github.com/kuritka))
- Improve initial logging experience [\#405](https://github.com/k8gb-io/k8gb/pull/405) ([somaritane](https://github.com/somaritane))
- Offline Changelog for v0.7.7 [\#404](https://github.com/k8gb-io/k8gb/pull/404) ([somaritane](https://github.com/somaritane))
- Split changelog PR off helm publish workflow [\#403](https://github.com/k8gb-io/k8gb/pull/403) ([k0da](https://github.com/k0da))
- HTTP ingress rule value is Mandatory [\#402](https://github.com/k8gb-io/k8gb/pull/402) ([kuritka](https://github.com/kuritka))
- Update nginx ingress chart [\#391](https://github.com/k8gb-io/k8gb/pull/391) ([k0da](https://github.com/k0da))
- use gopkg.strings.Format\(\) instead of local utils.ToString\(\) [\#387](https://github.com/k8gb-io/k8gb/pull/387) ([kuritka](https://github.com/kuritka))

## [v0.7.7](https://github.com/k8gb-io/k8gb/tree/v0.7.7) (2021-03-22)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.6...v0.7.7)

**Implemented enhancements:**

- Remove `udp-services` ConfigMap creation from k8gb helm chart [\#352](https://github.com/k8gb-io/k8gb/issues/352)
- migrate off deprecated APIs [\#347](https://github.com/k8gb-io/k8gb/issues/347)
- Deprecate `expose53onWorkers` configuration option [\#323](https://github.com/k8gb-io/k8gb/issues/323)
- Add Arm support [\#243](https://github.com/k8gb-io/k8gb/issues/243)

**Fixed bugs:**

- k8gb CRD is removed during helm chart upgrade [\#345](https://github.com/k8gb-io/k8gb/issues/345)
- Installing on a cluster with an existing udp-services ConfigMap fails [\#164](https://github.com/k8gb-io/k8gb/issues/164)

**Closed issues:**

- Document metrics exposure via Prometheus Operator [\#119](https://github.com/k8gb-io/k8gb/issues/119)

**Merged pull requests:**

- Update relative link in doc [\#400](https://github.com/k8gb-io/k8gb/pull/400) ([ytsarev](https://github.com/ytsarev))
- Switch to relative link in cross reference doc [\#399](https://github.com/k8gb-io/k8gb/pull/399) ([ytsarev](https://github.com/ytsarev))
- Fix github\_changelog\_generator defaults [\#398](https://github.com/k8gb-io/k8gb/pull/398) ([k0da](https://github.com/k0da))
- Include pull-requests into changelog [\#397](https://github.com/k8gb-io/k8gb/pull/397) ([k0da](https://github.com/k0da))
- Fix grammar in NOTES.txt [\#395](https://github.com/k8gb-io/k8gb/pull/395) ([ytsarev](https://github.com/ytsarev))
- Remove kustomize and associated make targets [\#393](https://github.com/k8gb-io/k8gb/pull/393) ([somaritane](https://github.com/somaritane))
- Rollback external-dns to get NS record creation back [\#392](https://github.com/k8gb-io/k8gb/pull/392) ([ytsarev](https://github.com/ytsarev))
- Fix helm chart NOTES.txt [\#390](https://github.com/k8gb-io/k8gb/pull/390) ([ytsarev](https://github.com/ytsarev))
- bump golic version [\#385](https://github.com/k8gb-io/k8gb/pull/385) ([kuritka](https://github.com/kuritka))
- Bump github.com/miekg/dns from 1.1.40 to 1.1.41 [\#383](https://github.com/k8gb-io/k8gb/pull/383) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump k8s.io/client-go from 0.20.4 to 0.20.5 [\#382](https://github.com/k8gb-io/k8gb/pull/382) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump github.com/prometheus/client\_golang from 1.9.0 to 1.10.0 [\#381](https://github.com/k8gb-io/k8gb/pull/381) ([dependabot[bot]](https://github.com/apps/dependabot))
- Fix changelog in Release [\#378](https://github.com/k8gb-io/k8gb/pull/378) ([k0da](https://github.com/k0da))
- put license back to test target [\#377](https://github.com/k8gb-io/k8gb/pull/377) ([kuritka](https://github.com/kuritka))
- Generation tools improvements [\#375](https://github.com/k8gb-io/k8gb/pull/375) ([somaritane](https://github.com/somaritane))
- Release v0.7.7 preparation [\#374](https://github.com/k8gb-io/k8gb/pull/374) ([somaritane](https://github.com/somaritane))
- Route53 documentation fixes [\#373](https://github.com/k8gb-io/k8gb/pull/373) ([ytsarev](https://github.com/ytsarev))
- Golic CI [\#372](https://github.com/k8gb-io/k8gb/pull/372) ([kuritka](https://github.com/kuritka))
- Drop linter from terratest action [\#371](https://github.com/k8gb-io/k8gb/pull/371) ([k0da](https://github.com/k0da))
- Licenses to be compatible with vscode editor [\#370](https://github.com/k8gb-io/k8gb/pull/370) ([kuritka](https://github.com/kuritka))
- Use simple log format as default for make run [\#369](https://github.com/k8gb-io/k8gb/pull/369) ([somaritane](https://github.com/somaritane))
- License management with GOLIC [\#368](https://github.com/k8gb-io/k8gb/pull/368) ([kuritka](https://github.com/kuritka))
- Integration zerolog [\#367](https://github.com/k8gb-io/k8gb/pull/367) ([kuritka](https://github.com/kuritka))
- Import image [\#363](https://github.com/k8gb-io/k8gb/pull/363) ([k0da](https://github.com/k0da))
- Update DNSEndpoint CRD [\#360](https://github.com/k8gb-io/k8gb/pull/360) ([k0da](https://github.com/k0da))
- change License icon [\#358](https://github.com/k8gb-io/k8gb/pull/358) ([kuritka](https://github.com/kuritka))
- Remove deploy-gslb-operator-14 make target [\#357](https://github.com/k8gb-io/k8gb/pull/357) ([somaritane](https://github.com/somaritane))
- Logger factory [\#356](https://github.com/k8gb-io/k8gb/pull/356) ([kuritka](https://github.com/kuritka))
- Reduce load on test setup [\#355](https://github.com/k8gb-io/k8gb/pull/355) ([k0da](https://github.com/k0da))
- Remove `udp-services` ConfigMap from k8gb helm chart templates [\#354](https://github.com/k8gb-io/k8gb/pull/354) ([somaritane](https://github.com/somaritane))
- Update apiextensions to v1 [\#353](https://github.com/k8gb-io/k8gb/pull/353) ([k0da](https://github.com/k0da))
- Move crds back to templates folder [\#346](https://github.com/k8gb-io/k8gb/pull/346) ([k0da](https://github.com/k0da))
- Fix the license text [\#344](https://github.com/k8gb-io/k8gb/pull/344) ([ytsarev](https://github.com/ytsarev))
- Add Apache 2 license header to every Go file [\#343](https://github.com/k8gb-io/k8gb/pull/343) ([ytsarev](https://github.com/ytsarev))
- Update Contribution guide after changing the license [\#342](https://github.com/k8gb-io/k8gb/pull/342) ([ytsarev](https://github.com/ytsarev))
- Add links to k8gb presentation recordings [\#341](https://github.com/k8gb-io/k8gb/pull/341) ([ytsarev](https://github.com/ytsarev))
- Add Code of Conduct [\#340](https://github.com/k8gb-io/k8gb/pull/340) ([ytsarev](https://github.com/ytsarev))
- Switch to Apache 2 license [\#339](https://github.com/k8gb-io/k8gb/pull/339) ([ytsarev](https://github.com/ytsarev))
- Logger input Environment variables  [\#338](https://github.com/k8gb-io/k8gb/pull/338) ([kuritka](https://github.com/kuritka))
- bump k3d-action to v1.3.1 [\#337](https://github.com/k8gb-io/k8gb/pull/337) ([kuritka](https://github.com/kuritka))
- Offline v0.7.6 release notes [\#335](https://github.com/k8gb-io/k8gb/pull/335) ([somaritane](https://github.com/somaritane))
- Automate releases [\#334](https://github.com/k8gb-io/k8gb/pull/334) ([k0da](https://github.com/k0da))

## [v0.7.6](https://github.com/k8gb-io/k8gb/tree/v0.7.6) (2021-03-01)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.5...v0.7.6)

**Fixed bugs:**

- edgeDNS external-dns pods are failing to start since v0.7.5 [\#328](https://github.com/k8gb-io/k8gb/issues/328)
- "Split brain TXT record expired the time threshold: \(0s\)"  when `gslb` CR gets recreated [\#317](https://github.com/k8gb-io/k8gb/issues/317)

**Closed issues:**

- \[helm chart\] fsGroup not a valid securityContext field [\#293](https://github.com/k8gb-io/k8gb/issues/293)

**Merged pull requests:**

- Release v0.7.6 preparation [\#333](https://github.com/k8gb-io/k8gb/pull/333) ([somaritane](https://github.com/somaritane))
- Make k8gb demo curl script ready for local invocation [\#332](https://github.com/k8gb-io/k8gb/pull/332) ([ytsarev](https://github.com/ytsarev))
- Bring back external-dns service account [\#329](https://github.com/k8gb-io/k8gb/pull/329) ([k0da](https://github.com/k0da))
- Solve fsGroup issue [\#327](https://github.com/k8gb-io/k8gb/pull/327) ([ytsarev](https://github.com/ytsarev))
- Update absaoss/k8s\_crd CoreDNS plugin to v0.0.2 [\#326](https://github.com/k8gb-io/k8gb/pull/326) ([k0da](https://github.com/k0da))
- Doc crds badge [\#325](https://github.com/k8gb-io/k8gb/pull/325) ([ytsarev](https://github.com/ytsarev))
- Fix \#317, depresolver load new values when GSLB recreated [\#322](https://github.com/k8gb-io/k8gb/pull/322) ([kuritka](https://github.com/kuritka))
- Bump github.com/miekg/dns from 1.1.39 to 1.1.40 [\#321](https://github.com/k8gb-io/k8gb/pull/321) ([dependabot[bot]](https://github.com/apps/dependabot))
- Offline v0.7.5 release notes [\#320](https://github.com/k8gb-io/k8gb/pull/320) ([somaritane](https://github.com/somaritane))
- disable CoreDNS cache [\#315](https://github.com/k8gb-io/k8gb/pull/315) ([k0da](https://github.com/k0da))
- Validate spec.ingress.http.path [\#313](https://github.com/k8gb-io/k8gb/pull/313) ([k0da](https://github.com/k0da))

## [v0.7.5](https://github.com/k8gb-io/k8gb/tree/v0.7.5) (2021-02-24)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.4...v0.7.5)

**Implemented enhancements:**

- coredns CRD plugin [\#249](https://github.com/k8gb-io/k8gb/issues/249)
- Move away from coreos etcd-operator [\#220](https://github.com/k8gb-io/k8gb/issues/220)

**Fixed bugs:**

- k8gb crashes on malformed spec section in `gslb` custom resource [\#296](https://github.com/k8gb-io/k8gb/issues/296)

**Merged pull requests:**

- Release v0.7.5 preparation [\#318](https://github.com/k8gb-io/k8gb/pull/318) ([somaritane](https://github.com/somaritane))
- Use SetAnnotation helper [\#314](https://github.com/k8gb-io/k8gb/pull/314) ([k0da](https://github.com/k0da))
- Infoblox, heavy load fixed [\#312](https://github.com/k8gb-io/k8gb/pull/312) ([kuritka](https://github.com/kuritka))
- Sort externalTargets queried from DNS [\#311](https://github.com/k8gb-io/k8gb/pull/311) ([k0da](https://github.com/k0da))
- Bump k8s.io/client-go group from 0.20.3 to 0.20.4 [\#310](https://github.com/k8gb-io/k8gb/pull/310) ([kuritka](https://github.com/kuritka))
- group version bump [\#306](https://github.com/k8gb-io/k8gb/pull/306) ([kuritka](https://github.com/kuritka))
- Fail on config error [\#302](https://github.com/k8gb-io/k8gb/pull/302) ([kuritka](https://github.com/kuritka))
- bump k3d-action to v 1.2.0 [\#295](https://github.com/k8gb-io/k8gb/pull/295) ([kuritka](https://github.com/kuritka))
- Switch to coredns with DNSendpoint plugin [\#292](https://github.com/k8gb-io/k8gb/pull/292) ([k0da](https://github.com/k0da))
- Additional chart tweaks for ArtifactHub [\#291](https://github.com/k8gb-io/k8gb/pull/291) ([somaritane](https://github.com/somaritane))
- Trying to please ArtifactHub markdown render [\#290](https://github.com/k8gb-io/k8gb/pull/290) ([somaritane](https://github.com/somaritane))
- Add artifact hub badge [\#288](https://github.com/k8gb-io/k8gb/pull/288) ([ytsarev](https://github.com/ytsarev))
- README: Replaced screenshot with code excerpt [\#287](https://github.com/k8gb-io/k8gb/pull/287) ([somaritane](https://github.com/somaritane))
- Offline v0.7.4 release notes [\#285](https://github.com/k8gb-io/k8gb/pull/285) ([ytsarev](https://github.com/ytsarev))

## [v0.7.4](https://github.com/k8gb-io/k8gb/tree/v0.7.4) (2021-02-05)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.2...v0.7.4)

**Implemented enhancements:**

- Document Struct fields in CRD spec [\#273](https://github.com/k8gb-io/k8gb/issues/273)
- Upgrade to operator-sdk v1.3.0 [\#266](https://github.com/k8gb-io/k8gb/issues/266)
- Missing finalizer for NS1 [\#262](https://github.com/k8gb-io/k8gb/issues/262)
- Include kube-linter into k8gb pipelines [\#254](https://github.com/k8gb-io/k8gb/issues/254)

**Fixed bugs:**

- terratests - Possible race condition [\#211](https://github.com/k8gb-io/k8gb/issues/211)
- Infoblox Zone Delegation not created under correct Auth Zone [\#99](https://github.com/k8gb-io/k8gb/issues/99)

**Closed issues:**

- Split dnsupdate into provider pattern [\#255](https://github.com/k8gb-io/k8gb/issues/255)
- Move Infoblox provider logic to ExternalDNS [\#222](https://github.com/k8gb-io/k8gb/issues/222)
- Feature Request to Possibly Host more than one DNS Zones on K8gb [\#151](https://github.com/k8gb-io/k8gb/issues/151)

**Merged pull requests:**

- Consolidate `v` part of version tag in the Chart metadata [\#284](https://github.com/k8gb-io/k8gb/pull/284) ([ytsarev](https://github.com/ytsarev))
- Enable docker experimental features in GHA [\#283](https://github.com/k8gb-io/k8gb/pull/283) ([k0da](https://github.com/k0da))
- Update CRD yaml metadata [\#282](https://github.com/k8gb-io/k8gb/pull/282) ([ytsarev](https://github.com/ytsarev))
- Prepare for 0.7.4 release [\#281](https://github.com/k8gb-io/k8gb/pull/281) ([ytsarev](https://github.com/ytsarev))
- fix dependabot version upgrade [\#279](https://github.com/k8gb-io/k8gb/pull/279) ([kuritka](https://github.com/kuritka))
- Upgrade to operator-sdk v1.3.0 [\#276](https://github.com/k8gb-io/k8gb/pull/276) ([kuritka](https://github.com/kuritka))
- Update embedded doc strings in CRD spec [\#275](https://github.com/k8gb-io/k8gb/pull/275) ([ytsarev](https://github.com/ytsarev))
- Bump github.com/miekg/dns from 1.1.37 to 1.1.38 [\#274](https://github.com/k8gb-io/k8gb/pull/274) ([dependabot[bot]](https://github.com/apps/dependabot))
- infoblox, extracting HTTPPoolConnections,HTTPRequestTimeout [\#272](https://github.com/k8gb-io/k8gb/pull/272) ([kuritka](https://github.com/kuritka))
- Bump github.com/miekg/dns from 1.1.35 to 1.1.37 [\#271](https://github.com/k8gb-io/k8gb/pull/271) ([dependabot[bot]](https://github.com/apps/dependabot))
- Refactor to providers [\#270](https://github.com/k8gb-io/k8gb/pull/270) ([kuritka](https://github.com/kuritka))
- Extend pipelines with KubeLinter [\#269](https://github.com/k8gb-io/k8gb/pull/269) ([ytsarev](https://github.com/ytsarev))
- Enable docker multiarch build [\#267](https://github.com/k8gb-io/k8gb/pull/267) ([k0da](https://github.com/k0da))
- Upgrade external-dns to v0.7.6 [\#265](https://github.com/k8gb-io/k8gb/pull/265) ([ytsarev](https://github.com/ytsarev))
- Bump github.com/stretchr/testify from 1.6.1 to 1.7.0 [\#264](https://github.com/k8gb-io/k8gb/pull/264) ([dependabot[bot]](https://github.com/apps/dependabot))
- bump to k3d-action@v1.1.0 [\#263](https://github.com/k8gb-io/k8gb/pull/263) ([kuritka](https://github.com/kuritka))
- Fix badge link to Terratest action executions [\#261](https://github.com/k8gb-io/k8gb/pull/261) ([ytsarev](https://github.com/ytsarev))
- Update k8gb config samples with new exposeCoreDNS param [\#260](https://github.com/k8gb-io/k8gb/pull/260) ([ytsarev](https://github.com/ytsarev))
- Make CoreDNS exposure controllable [\#259](https://github.com/k8gb-io/k8gb/pull/259) ([ytsarev](https://github.com/ytsarev))
- refactor prettyPrint [\#258](https://github.com/k8gb-io/k8gb/pull/258) ([kuritka](https://github.com/kuritka))
- Refactor \#2, Dig  [\#257](https://github.com/k8gb-io/k8gb/pull/257) ([kuritka](https://github.com/kuritka))
- Extract prometheus metrics \#1 [\#256](https://github.com/k8gb-io/k8gb/pull/256) ([kuritka](https://github.com/kuritka))
- Bump sigs.k8s.io/external-dns from 0.7.5 to 0.7.6 [\#251](https://github.com/k8gb-io/k8gb/pull/251) ([dependabot[bot]](https://github.com/apps/dependabot))
- Publish CodeQL status tag [\#248](https://github.com/k8gb-io/k8gb/pull/248) ([ytsarev](https://github.com/ytsarev))
- Explicit fqdns in roundrobin sample CR [\#247](https://github.com/k8gb-io/k8gb/pull/247) ([ytsarev](https://github.com/ytsarev))
- Makefile help [\#246](https://github.com/k8gb-io/k8gb/pull/246) ([ytsarev](https://github.com/ytsarev))
- fix terratests [\#245](https://github.com/k8gb-io/k8gb/pull/245) ([kuritka](https://github.com/kuritka))
- README support table update [\#242](https://github.com/k8gb-io/k8gb/pull/242) ([ytsarev](https://github.com/ytsarev))
- Bump github.com/stretchr/testify from 1.5.1 to 1.6.1 [\#241](https://github.com/k8gb-io/k8gb/pull/241) ([dependabot[bot]](https://github.com/apps/dependabot))
- Preparation for artifacthub [\#240](https://github.com/k8gb-io/k8gb/pull/240) ([ytsarev](https://github.com/ytsarev))
- Bump github.com/prometheus/client\_golang from 1.7.1 to 1.9.0 [\#239](https://github.com/k8gb-io/k8gb/pull/239) ([dependabot[bot]](https://github.com/apps/dependabot))
- Switch external-dns to upstream v0.7.5 image release [\#237](https://github.com/k8gb-io/k8gb/pull/237) ([ytsarev](https://github.com/ytsarev))
- Bump sigs.k8s.io/external-dns from 0.7.4 to 0.7.5 [\#235](https://github.com/k8gb-io/k8gb/pull/235) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump github.com/miekg/dns from 1.1.30 to 1.1.35 [\#232](https://github.com/k8gb-io/k8gb/pull/232) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump github.com/onsi/ginkgo from 1.12.1 to 1.14.2 [\#230](https://github.com/k8gb-io/k8gb/pull/230) ([dependabot[bot]](https://github.com/apps/dependabot))
- Add GitHub code scanning [\#228](https://github.com/k8gb-io/k8gb/pull/228) ([donovanmuller](https://github.com/donovanmuller))
- Add dependabot [\#227](https://github.com/k8gb-io/k8gb/pull/227) ([donovanmuller](https://github.com/donovanmuller))
- bump AbsaOSS/k3d-action to version v1.0.0 [\#226](https://github.com/k8gb-io/k8gb/pull/226) ([kuritka](https://github.com/kuritka))
- Changelog for v0.7.2 [\#225](https://github.com/k8gb-io/k8gb/pull/225) ([ytsarev](https://github.com/ytsarev))

## [v0.7.2](https://github.com/k8gb-io/k8gb/tree/v0.7.2) (2020-12-16)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.1...v0.7.2)

**Implemented enhancements:**

- Support for NS1 Managed DNS [\#202](https://github.com/k8gb-io/k8gb/issues/202)
- Add ability to reuse existing Ingress [\#200](https://github.com/k8gb-io/k8gb/issues/200)
- Move crds from templates/ to crd/ [\#144](https://github.com/k8gb-io/k8gb/issues/144)
- Relax dependency on specific 'k8gb' namespace name [\#129](https://github.com/k8gb-io/k8gb/issues/129)

**Fixed bugs:**

- JSON unmarshall error in ohmyglb logs/ohmyglb status update [\#108](https://github.com/k8gb-io/k8gb/issues/108)

**Closed issues:**

- Replace k8gb.io/primarygeotag annotation with k8gb.io/primary-geotag [\#210](https://github.com/k8gb-io/k8gb/issues/210)
- Consider the switch from kind to k3d [\#141](https://github.com/k8gb-io/k8gb/issues/141)

**Merged pull requests:**

- Switch to new chart repos for dependency charts [\#224](https://github.com/k8gb-io/k8gb/pull/224) ([ytsarev](https://github.com/ytsarev))
- Add missing NS1 api key propagation to the doc [\#223](https://github.com/k8gb-io/k8gb/pull/223) ([ytsarev](https://github.com/ytsarev))
- k3d migration [\#218](https://github.com/k8gb-io/k8gb/pull/218) ([kuritka](https://github.com/kuritka))
- NS1 support [\#217](https://github.com/k8gb-io/k8gb/pull/217) ([ytsarev](https://github.com/ytsarev))
- Fix cluster communication in full local setup [\#216](https://github.com/k8gb-io/k8gb/pull/216) ([ytsarev](https://github.com/ytsarev))
- Relax requirement on k8gb namespace name [\#215](https://github.com/k8gb-io/k8gb/pull/215) ([ytsarev](https://github.com/ytsarev))
- Fix makefile regressions [\#214](https://github.com/k8gb-io/k8gb/pull/214) ([ytsarev](https://github.com/ytsarev))
- Admiralty integration tutorial [\#213](https://github.com/k8gb-io/k8gb/pull/213) ([ytsarev](https://github.com/ytsarev))
- Primary geotag annotation fix [\#212](https://github.com/k8gb-io/k8gb/pull/212) ([somaritane](https://github.com/somaritane))
- regarding Helm Best Practices move CRDs from /templates/crds to /crds [\#209](https://github.com/k8gb-io/k8gb/pull/209) ([kuritka](https://github.com/kuritka))
- Makefile changes on demand [\#208](https://github.com/k8gb-io/k8gb/pull/208) ([kuritka](https://github.com/kuritka))
- Changelog for v0.7.1 [\#206](https://github.com/k8gb-io/k8gb/pull/206) ([ytsarev](https://github.com/ytsarev))

## [v0.7.1](https://github.com/k8gb-io/k8gb/tree/v0.7.1) (2020-11-23)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.7.0...v0.7.1)

**Implemented enhancements:**

- split of pkg/internal/env into reusable pkg [\#185](https://github.com/k8gb-io/k8gb/issues/185)
- Add support for Route 53 as another edge DNS implementation [\#49](https://github.com/k8gb-io/k8gb/issues/49)

**Closed issues:**

- switch linters to golang-ci [\#197](https://github.com/k8gb-io/k8gb/issues/197)
- Move input environment variables into depresolver [\#170](https://github.com/k8gb-io/k8gb/issues/170)
- Investigate the best place for initializing depresolver and consider it as internal [\#168](https://github.com/k8gb-io/k8gb/issues/168)
- Makefile refactoring [\#109](https://github.com/k8gb-io/k8gb/issues/109)

**Merged pull requests:**

- Enable Gslb with Ingress Annotation [\#205](https://github.com/k8gb-io/k8gb/pull/205) ([ytsarev](https://github.com/ytsarev))
- Contexts complient with kube-builder [\#204](https://github.com/k8gb-io/k8gb/pull/204) ([kuritka](https://github.com/kuritka))
- Change context initialisation, fix helm upgrade [\#203](https://github.com/k8gb-io/k8gb/pull/203) ([kuritka](https://github.com/kuritka))
- Simplify Makefile [\#201](https://github.com/k8gb-io/k8gb/pull/201) ([kuritka](https://github.com/kuritka))
- use AbsaOSS/gopkg  [\#199](https://github.com/k8gb-io/k8gb/pull/199) ([kuritka](https://github.com/kuritka))
- switch to golangci-lint [\#198](https://github.com/k8gb-io/k8gb/pull/198) ([kuritka](https://github.com/kuritka))
- Make diagram image clickable for enlargement [\#196](https://github.com/k8gb-io/k8gb/pull/196) ([ytsarev](https://github.com/ytsarev))
- Fix last 404 [\#195](https://github.com/k8gb-io/k8gb/pull/195) ([ytsarev](https://github.com/ytsarev))
- Use absolute URLs in case of file reference [\#194](https://github.com/k8gb-io/k8gb/pull/194) ([ytsarev](https://github.com/ytsarev))
- Publish CHANGELOG.md to Github Pages [\#193](https://github.com/k8gb-io/k8gb/pull/193) ([ytsarev](https://github.com/ytsarev))
- Integrate depresolver [\#192](https://github.com/k8gb-io/k8gb/pull/192) ([kuritka](https://github.com/kuritka))
- Include CONTRIBUTING.md into gh-pages publishing [\#190](https://github.com/k8gb-io/k8gb/pull/190) ([ytsarev](https://github.com/ytsarev))
- Github Workflow to publish documentation [\#189](https://github.com/k8gb-io/k8gb/pull/189) ([ytsarev](https://github.com/ytsarev))

## [v0.7.0](https://github.com/k8gb-io/k8gb/tree/v0.7.0) (2020-10-28)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.6.6...v0.7.0)

**Implemented enhancements:**

- Upgrade to operator-sdk 1.0 [\#166](https://github.com/k8gb-io/k8gb/issues/166)
- Route53 support [\#162](https://github.com/k8gb-io/k8gb/issues/162)
- Move the rest of configuration into depresolver [\#122](https://github.com/k8gb-io/k8gb/issues/122)
- Recent gosec fails on generated deep copy code [\#115](https://github.com/k8gb-io/k8gb/issues/115)

**Closed issues:**

- refactor controller\_tests [\#136](https://github.com/k8gb-io/k8gb/issues/136)
- Document internal components of k8gb [\#89](https://github.com/k8gb-io/k8gb/issues/89)

**Merged pull requests:**

- Fix Helm release pipeline [\#188](https://github.com/k8gb-io/k8gb/pull/188) ([ytsarev](https://github.com/ytsarev))
- Commit 'offline' Changelog [\#187](https://github.com/k8gb-io/k8gb/pull/187) ([ytsarev](https://github.com/ytsarev))
- Provide diagram of k8gb internal components [\#186](https://github.com/k8gb-io/k8gb/pull/186) ([ytsarev](https://github.com/ytsarev))
- Finalize Gslb if no route53 DNSEndpoint found [\#184](https://github.com/k8gb-io/k8gb/pull/184) ([ytsarev](https://github.com/ytsarev))
- Include GSLB dns zone into NS server names [\#183](https://github.com/k8gb-io/k8gb/pull/183) ([ytsarev](https://github.com/ytsarev))
- Zone delegation garbage collection for Route53 [\#182](https://github.com/k8gb-io/k8gb/pull/182) ([ytsarev](https://github.com/ytsarev))
- Extend with fake environment variables [\#181](https://github.com/k8gb-io/k8gb/pull/181) ([kuritka](https://github.com/kuritka))
- Post revamp readme fixes [\#180](https://github.com/k8gb-io/k8gb/pull/180) ([ytsarev](https://github.com/ytsarev))
- Readme revamp and Route53 tutorial [\#179](https://github.com/k8gb-io/k8gb/pull/179) ([ytsarev](https://github.com/ytsarev))
- Remove redundant route53.domain from values [\#178](https://github.com/k8gb-io/k8gb/pull/178) ([ytsarev](https://github.com/ytsarev))
- Simplify values.yaml [\#177](https://github.com/k8gb-io/k8gb/pull/177) ([ytsarev](https://github.com/ytsarev))
- Isolate controller tests [\#176](https://github.com/k8gb-io/k8gb/pull/176) ([kuritka](https://github.com/kuritka))
- gosec; ignore generated code [\#174](https://github.com/k8gb-io/k8gb/pull/174) ([kuritka](https://github.com/kuritka))
- Extending DepResolver [\#173](https://github.com/k8gb-io/k8gb/pull/173) ([kuritka](https://github.com/kuritka))
- Route53 support [\#172](https://github.com/k8gb-io/k8gb/pull/172) ([ytsarev](https://github.com/ytsarev))
- Fix external-dns SA definition [\#171](https://github.com/k8gb-io/k8gb/pull/171) ([ytsarev](https://github.com/ytsarev))
- Initial configuration layout for Route53 support [\#169](https://github.com/k8gb-io/k8gb/pull/169) ([ytsarev](https://github.com/ytsarev))

## [v0.6.6](https://github.com/k8gb-io/k8gb/tree/v0.6.6) (2020-10-05)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.6.5...v0.6.6)

**Closed issues:**

- Rework README to focus on first time users [\#101](https://github.com/k8gb-io/k8gb/issues/101)

**Merged pull requests:**

- Upgrade to operator-sdk 1.0 [\#167](https://github.com/k8gb-io/k8gb/pull/167) ([ytsarev](https://github.com/ytsarev))
- Switch back to upstream etcd-operator chart [\#163](https://github.com/k8gb-io/k8gb/pull/163) ([ytsarev](https://github.com/ytsarev))

## [v0.6.5](https://github.com/k8gb-io/k8gb/tree/v0.6.5) (2020-08-03)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.6.3...v0.6.5)

**Implemented enhancements:**

- Report on dnsZone and Gslb Ingress host mismatch [\#149](https://github.com/k8gb-io/k8gb/issues/149)

**Merged pull requests:**

- Fix log message about gslb failover strategy execution [\#161](https://github.com/k8gb-io/k8gb/pull/161) ([somaritane](https://github.com/somaritane))
- Add ability to override k8gb image tag [\#160](https://github.com/k8gb-io/k8gb/pull/160) ([somaritane](https://github.com/somaritane))
- Detect mismatch of Ingress hostname and EdgeDNSZone [\#159](https://github.com/k8gb-io/k8gb/pull/159) ([ytsarev](https://github.com/ytsarev))
- Mitigate coredns etcd plugin bug [\#158](https://github.com/k8gb-io/k8gb/pull/158) ([ytsarev](https://github.com/ytsarev))
- Hopefully very last rebranding bit - diagrams [\#157](https://github.com/k8gb-io/k8gb/pull/157) ([ytsarev](https://github.com/ytsarev))
- Last missing rebranding due to the spaces [\#156](https://github.com/k8gb-io/k8gb/pull/156) ([ytsarev](https://github.com/ytsarev))
- Fix local failover example deploy, demo image and demo targets [\#155](https://github.com/k8gb-io/k8gb/pull/155) ([ytsarev](https://github.com/ytsarev))
- fixed wapi credientials and namespace creation [\#153](https://github.com/k8gb-io/k8gb/pull/153) ([jeffhelps](https://github.com/jeffhelps))
- Fix ingress nginx failure in local env and pipelines [\#152](https://github.com/k8gb-io/k8gb/pull/152) ([ytsarev](https://github.com/ytsarev))
- Fix code markup in the readme [\#150](https://github.com/k8gb-io/k8gb/pull/150) ([ytsarev](https://github.com/ytsarev))
- Remove unnecessary infoblox variables from the guide [\#148](https://github.com/k8gb-io/k8gb/pull/148) ([ytsarev](https://github.com/ytsarev))
- An attempt to create step-by-step howto [\#146](https://github.com/k8gb-io/k8gb/pull/146) ([ytsarev](https://github.com/ytsarev))
- Update demo application version [\#145](https://github.com/k8gb-io/k8gb/pull/145) ([ytsarev](https://github.com/ytsarev))
- Increase test app installation timeout [\#143](https://github.com/k8gb-io/k8gb/pull/143) ([ytsarev](https://github.com/ytsarev))
- Switch back to upstream releases [\#142](https://github.com/k8gb-io/k8gb/pull/142) ([ytsarev](https://github.com/ytsarev))

## [v0.6.3](https://github.com/k8gb-io/k8gb/tree/v0.6.3) (2020-06-11)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.6.2...v0.6.3)

**Implemented enhancements:**

- Make project lintable from project root [\#131](https://github.com/k8gb-io/k8gb/issues/131)

**Merged pull requests:**

- Document currently tested configuration [\#140](https://github.com/k8gb-io/k8gb/pull/140) ([ytsarev](https://github.com/ytsarev))
- Mass rebranding to K8GB [\#139](https://github.com/k8gb-io/k8gb/pull/139) ([ytsarev](https://github.com/ytsarev))
- Mass rebranding to KGB [\#137](https://github.com/k8gb-io/k8gb/pull/137) ([ytsarev](https://github.com/ytsarev))
- Switch to safe geotag propagation with depresolver [\#135](https://github.com/k8gb-io/k8gb/pull/135) ([ytsarev](https://github.com/ytsarev))
- Ability to override registry image [\#133](https://github.com/k8gb-io/k8gb/pull/133) ([ytsarev](https://github.com/ytsarev))
- Make project lintable from project's root [\#132](https://github.com/k8gb-io/k8gb/pull/132) ([kuritka](https://github.com/kuritka))

## [v0.6.2](https://github.com/k8gb-io/k8gb/tree/v0.6.2) (2020-05-20)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.6.1...v0.6.2)

**Merged pull requests:**

- Fix helm installation smoke test [\#130](https://github.com/k8gb-io/k8gb/pull/130) ([ytsarev](https://github.com/ytsarev))
- Fix issues with public release [\#128](https://github.com/k8gb-io/k8gb/pull/128) ([ytsarev](https://github.com/ytsarev))

## [v0.6.1](https://github.com/k8gb-io/k8gb/tree/v0.6.1) (2020-05-20)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.6.0...v0.6.1)

**Merged pull requests:**

- Release 0.6.1 [\#127](https://github.com/k8gb-io/k8gb/pull/127) ([ytsarev](https://github.com/ytsarev))
- Simplify versioning process [\#126](https://github.com/k8gb-io/k8gb/pull/126) ([ytsarev](https://github.com/ytsarev))

## [v0.6.0](https://github.com/k8gb-io/k8gb/tree/v0.6.0) (2020-05-16)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.5.6...v0.6.0)

**Implemented enhancements:**

- Streamline Gslb Status [\#116](https://github.com/k8gb-io/k8gb/issues/116)
- Propagate Gslb CR annotations down to Gslb ingress [\#113](https://github.com/k8gb-io/k8gb/issues/113)
- Make Gslb timeouts and synchronisation intervals configurable [\#82](https://github.com/k8gb-io/k8gb/issues/82)
- Prepare Helm chart for uploading various repositories [\#75](https://github.com/k8gb-io/k8gb/issues/75)
- Extend documentation with end-to-end application deployment scenario [\#69](https://github.com/k8gb-io/k8gb/issues/69)
- Add full end to end integration tests to build pipeline [\#48](https://github.com/k8gb-io/k8gb/issues/48)
- Expose metrics and tracing [\#47](https://github.com/k8gb-io/k8gb/issues/47)

**Fixed bugs:**

- Non-deterministic failure of EtcdCluster deployment in air-gapped on-prem environments [\#107](https://github.com/k8gb-io/k8gb/issues/107)
- Flaky terrarest `TestOhmyglbBasicAppExample` [\#105](https://github.com/k8gb-io/k8gb/issues/105)

**Closed issues:**

- Can't install chart successfully [\#104](https://github.com/k8gb-io/k8gb/issues/104)

**Merged pull requests:**

- Extend release pipeline with docker build and push [\#125](https://github.com/k8gb-io/k8gb/pull/125) ([ytsarev](https://github.com/ytsarev))
- Streamline Gslb Status [\#121](https://github.com/k8gb-io/k8gb/pull/121) ([ytsarev](https://github.com/ytsarev))
- Extend `deploy-gslb-cr` target with failover strategy [\#118](https://github.com/k8gb-io/k8gb/pull/118) ([ytsarev](https://github.com/ytsarev))
- Configurable timeouts and synchronisation intervals [\#117](https://github.com/k8gb-io/k8gb/pull/117) ([kuritka](https://github.com/kuritka))
- Propagate Gslb CR annotations down to Gslb ingress [\#114](https://github.com/k8gb-io/k8gb/pull/114) ([ytsarev](https://github.com/ytsarev))
- Properly propagate etcd version in EtcdCluster CR [\#112](https://github.com/k8gb-io/k8gb/pull/112) ([ytsarev](https://github.com/ytsarev))
- Make basic app terratest reliable [\#111](https://github.com/k8gb-io/k8gb/pull/111) ([ytsarev](https://github.com/ytsarev))
- Optimize and cleanup test-apps target and samples [\#110](https://github.com/k8gb-io/k8gb/pull/110) ([ytsarev](https://github.com/ytsarev))
- Optimize CI status badges [\#106](https://github.com/k8gb-io/k8gb/pull/106) ([ytsarev](https://github.com/ytsarev))
- Failover demo [\#103](https://github.com/k8gb-io/k8gb/pull/103) ([kuritka](https://github.com/kuritka))
- Non deterministic round robin demo [\#98](https://github.com/k8gb-io/k8gb/pull/98) ([kuritka](https://github.com/kuritka))
- Initial operator metrics [\#97](https://github.com/k8gb-io/k8gb/pull/97) ([somaritane](https://github.com/somaritane))
- Add capability to end-to-end test HEAD of the branch [\#96](https://github.com/k8gb-io/k8gb/pull/96) ([ytsarev](https://github.com/ytsarev))
- Enhance terratest pipeline [\#95](https://github.com/k8gb-io/k8gb/pull/95) ([ytsarev](https://github.com/ytsarev))
- Etcd-operator as own subchart [\#94](https://github.com/k8gb-io/k8gb/pull/94) ([ytsarev](https://github.com/ytsarev))
- Include gosec into pipeline [\#93](https://github.com/k8gb-io/k8gb/pull/93) ([ytsarev](https://github.com/ytsarev))
- Terratest based end-to-end pipeline  [\#91](https://github.com/k8gb-io/k8gb/pull/91) ([ytsarev](https://github.com/ytsarev))
- Document Helm repo and installation [\#88](https://github.com/k8gb-io/k8gb/pull/88) ([ytsarev](https://github.com/ytsarev))
- How to run Oh My GLB locally [\#87](https://github.com/k8gb-io/k8gb/pull/87) ([kuritka](https://github.com/kuritka))

## [v0.5.6](https://github.com/k8gb-io/k8gb/tree/v0.5.6) (2020-04-14)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/v0.5.1...v0.5.6)

**Implemented enhancements:**

- When using the failover load balancing strategy, investigate and validate how resolution will be handled effectively when clusters are configured for mutual failover [\#67](https://github.com/k8gb-io/k8gb/issues/67)
- TTL control for splitbrain TXT record [\#61](https://github.com/k8gb-io/k8gb/issues/61)
- Implement failover load balancing strategy [\#46](https://github.com/k8gb-io/k8gb/issues/46)
- Posssible Routing Peering Capabilities BGP protocols [\#33](https://github.com/k8gb-io/k8gb/issues/33)

**Fixed bugs:**

- Missing endpoints in `localtargets.\*` A records [\#62](https://github.com/k8gb-io/k8gb/issues/62)
- Non-deterministic issue with `localtargets.\*` DNSEntrypoint population [\#38](https://github.com/k8gb-io/k8gb/issues/38)

**Closed issues:**

- Upgrade underlying operator-sdk version from v0.12.0 to latest upstream [\#71](https://github.com/k8gb-io/k8gb/issues/71)
- High Five [\#41](https://github.com/k8gb-io/k8gb/issues/41)

**Merged pull requests:**

- Helm package and publish on release event [\#86](https://github.com/k8gb-io/k8gb/pull/86) ([ytsarev](https://github.com/ytsarev))
- test upgraded build pipe [\#85](https://github.com/k8gb-io/k8gb/pull/85) ([kuritka](https://github.com/kuritka))
- Test mutual failover setup [\#84](https://github.com/k8gb-io/k8gb/pull/84) ([ytsarev](https://github.com/ytsarev))
- Upgrade operator sdk to v0.16.0 [\#83](https://github.com/k8gb-io/k8gb/pull/83) ([somaritane](https://github.com/somaritane))
- Reduce external-dns sync interval to 20s [\#81](https://github.com/k8gb-io/k8gb/pull/81) ([ytsarev](https://github.com/ytsarev))
- Time measure failover process [\#80](https://github.com/k8gb-io/k8gb/pull/80) ([ytsarev](https://github.com/ytsarev))
- Terratest e2e for Failover strategy [\#79](https://github.com/k8gb-io/k8gb/pull/79) ([ytsarev](https://github.com/ytsarev))
- Fix cluster namespaces permission for ohmyglb [\#77](https://github.com/k8gb-io/k8gb/pull/77) ([somaritane](https://github.com/somaritane))
- Terratest for standard ohmyglb deployment with app [\#76](https://github.com/k8gb-io/k8gb/pull/76) ([ytsarev](https://github.com/ytsarev))
- Terratest e2e testing proposal [\#74](https://github.com/k8gb-io/k8gb/pull/74) ([ytsarev](https://github.com/ytsarev))
- Expose all namespaces in ServeCRMetrics [\#73](https://github.com/k8gb-io/k8gb/pull/73) ([ytsarev](https://github.com/ytsarev))
- Fix docker repo link for external-dns [\#72](https://github.com/k8gb-io/k8gb/pull/72) ([ytsarev](https://github.com/ytsarev))
- Bump to include external-dns image with the bugfix [\#70](https://github.com/k8gb-io/k8gb/pull/70) ([ytsarev](https://github.com/ytsarev))
- Use custom build of external-dns with multi A fixes [\#68](https://github.com/k8gb-io/k8gb/pull/68) ([ytsarev](https://github.com/ytsarev))
- Failover strategy post e2e stabilization [\#66](https://github.com/k8gb-io/k8gb/pull/66) ([ytsarev](https://github.com/ytsarev))
- Failover strategy implementation [\#65](https://github.com/k8gb-io/k8gb/pull/65) ([ytsarev](https://github.com/ytsarev))
- Set low TTL on split brain TXT record via infoblox API [\#64](https://github.com/k8gb-io/k8gb/pull/64) ([ytsarev](https://github.com/ytsarev))
- Fully automated multicluster ohmyglb local deployment [\#63](https://github.com/k8gb-io/k8gb/pull/63) ([ytsarev](https://github.com/ytsarev))
- Splitbrain enhancements and fixes [\#60](https://github.com/k8gb-io/k8gb/pull/60) ([ytsarev](https://github.com/ytsarev))
- Bump to 5.3 to stabilize split brain handling [\#59](https://github.com/k8gb-io/k8gb/pull/59) ([ytsarev](https://github.com/ytsarev))
- Infoblox update [\#58](https://github.com/k8gb-io/k8gb/pull/58) ([ytsarev](https://github.com/ytsarev))
- Splitbrain fixes [\#57](https://github.com/k8gb-io/k8gb/pull/57) ([ytsarev](https://github.com/ytsarev))
- Config and helpers for local multicluster setup [\#56](https://github.com/k8gb-io/k8gb/pull/56) ([ytsarev](https://github.com/ytsarev))
- Move to `absaoss` in dockerhub and version bump [\#55](https://github.com/k8gb-io/k8gb/pull/55) ([ytsarev](https://github.com/ytsarev))
- Split brain handling [\#44](https://github.com/k8gb-io/k8gb/pull/44) ([ytsarev](https://github.com/ytsarev))
- Disable `external-dns` ownership for local coredns [\#43](https://github.com/k8gb-io/k8gb/pull/43) ([ytsarev](https://github.com/ytsarev))
- Quote geo tag declaration [\#42](https://github.com/k8gb-io/k8gb/pull/42) ([ytsarev](https://github.com/ytsarev))

## [v0.5.1](https://github.com/k8gb-io/k8gb/tree/v0.5.1) (2020-02-02)

[Full Changelog](https://github.com/k8gb-io/k8gb/compare/d834431a8236e7bbe2769df41bc0e02ceb5afeb3...v0.5.1)

**Merged pull requests:**

- CRUD gslb zone delegation in infoblox [\#39](https://github.com/k8gb-io/k8gb/pull/39) ([ytsarev](https://github.com/ytsarev))
- Multi node local kind cluster [\#37](https://github.com/k8gb-io/k8gb/pull/37) ([ytsarev](https://github.com/ytsarev))
- Initial Edge DNS support  [\#36](https://github.com/k8gb-io/k8gb/pull/36) ([ytsarev](https://github.com/ytsarev))
- Use `podinfo` as example test app [\#35](https://github.com/k8gb-io/k8gb/pull/35) ([ytsarev](https://github.com/ytsarev))
- Enable periodic reconciliation [\#34](https://github.com/k8gb-io/k8gb/pull/34) ([ytsarev](https://github.com/ytsarev))
- External dns ownership fix [\#32](https://github.com/k8gb-io/k8gb/pull/32) ([ytsarev](https://github.com/ytsarev))
- Tolerate external Gslb downtime [\#31](https://github.com/k8gb-io/k8gb/pull/31) ([ytsarev](https://github.com/ytsarev))
- DNS based cross Gslb communication [\#30](https://github.com/k8gb-io/k8gb/pull/30) ([ytsarev](https://github.com/ytsarev))
- BUGFIX: populate record status only when it's ready [\#29](https://github.com/k8gb-io/k8gb/pull/29) ([ytsarev](https://github.com/ytsarev))
- Expose DNS records for heatlhy hosts in Gslb Status [\#28](https://github.com/k8gb-io/k8gb/pull/28) ([ytsarev](https://github.com/ytsarev))
- Change example domain to `example.com` [\#27](https://github.com/k8gb-io/k8gb/pull/27) ([ytsarev](https://github.com/ytsarev))
- Ohmyglb operator chart [\#26](https://github.com/k8gb-io/k8gb/pull/26) ([ytsarev](https://github.com/ytsarev))
- Simple push/build helpers [\#25](https://github.com/k8gb-io/k8gb/pull/25) ([ytsarev](https://github.com/ytsarev))
- Expose coredns\(53 udp\) with nginx ingress controller [\#24](https://github.com/k8gb-io/k8gb/pull/24) ([ytsarev](https://github.com/ytsarev))
- Enhancements to local test configuration [\#23](https://github.com/k8gb-io/k8gb/pull/23) ([ytsarev](https://github.com/ytsarev))
- E2e test suite extension and optimization [\#22](https://github.com/k8gb-io/k8gb/pull/22) ([ytsarev](https://github.com/ytsarev))
- e2e tests for Gslb creation [\#21](https://github.com/k8gb-io/k8gb/pull/21) ([ytsarev](https://github.com/ytsarev))
- Foundation for e2e tests [\#20](https://github.com/k8gb-io/k8gb/pull/20) ([ytsarev](https://github.com/ytsarev))
- Deprecate coreDNS hosts config and worker health checks [\#19](https://github.com/k8gb-io/k8gb/pull/19) ([ytsarev](https://github.com/ytsarev))
- Switch source of addresses for A records to Ingress [\#18](https://github.com/k8gb-io/k8gb/pull/18) ([ytsarev](https://github.com/ytsarev))
- Dynamically populate DNSEndpoints according to health status  [\#17](https://github.com/k8gb-io/k8gb/pull/17) ([ytsarev](https://github.com/ytsarev))
- Register and watch for DNSEndpoints [\#16](https://github.com/k8gb-io/k8gb/pull/16) ([ytsarev](https://github.com/ytsarev))
- Foundation for external-dns DNSEndpoint creation [\#15](https://github.com/k8gb-io/k8gb/pull/15) ([ytsarev](https://github.com/ytsarev))
- Prototype of external-dns + coredns based configuration [\#14](https://github.com/k8gb-io/k8gb/pull/14) ([ytsarev](https://github.com/ytsarev))
- Make OhMyGlb operator watch all namespaces for Gslb CRs [\#13](https://github.com/k8gb-io/k8gb/pull/13) ([ytsarev](https://github.com/ytsarev))
- Add some badges [\#12](https://github.com/k8gb-io/k8gb/pull/12) ([ytsarev](https://github.com/ytsarev))
- Reconcile Gslb when relevant Endpoint is updated [\#11](https://github.com/k8gb-io/k8gb/pull/11) ([ytsarev](https://github.com/ytsarev))
- Enable golint in the pipeline, fix code accordingly [\#10](https://github.com/k8gb-io/k8gb/pull/10) ([ytsarev](https://github.com/ytsarev))
- Control coredns hosts config map [\#9](https://github.com/k8gb-io/k8gb/pull/9) ([ytsarev](https://github.com/ytsarev))
- Expose healthy workers and their ip addresses [\#8](https://github.com/k8gb-io/k8gb/pull/8) ([ytsarev](https://github.com/ytsarev))
- Install CoreDNS from stable chart with custom values [\#7](https://github.com/k8gb-io/k8gb/pull/7) ([ytsarev](https://github.com/ytsarev))
- Gslb Controller Unit Tests [\#6](https://github.com/k8gb-io/k8gb/pull/6) ([ytsarev](https://github.com/ytsarev))
- Gslb Ingress management and associated health checks [\#5](https://github.com/k8gb-io/k8gb/pull/5) ([ytsarev](https://github.com/ytsarev))
- \[WIP\] First iteration of ohmyglb operator [\#3](https://github.com/k8gb-io/k8gb/pull/3) ([ytsarev](https://github.com/ytsarev))
- Additional doc links [\#2](https://github.com/k8gb-io/k8gb/pull/2) ([ytsarev](https://github.com/ytsarev))
- Take readiness probes into account [\#1](https://github.com/k8gb-io/k8gb/pull/1) ([ytsarev](https://github.com/ytsarev))



\* *This Changelog was automatically generated by [github_changelog_generator](https://github.com/github-changelog-generator/github-changelog-generator)*
