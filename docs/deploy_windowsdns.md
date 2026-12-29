<h1 align="center" style="margin-top: 0;">Using K8GB with a GSS-TSIG compatible DNS provider</h1>

## Sample solution: Azure based private deployment with Windows DNS integration

In this sample solution we will create a common hub and spoke architecture with two private AKS clusters in different regions. The same pattern can be used with any other Kubernetes distribution and any other DNS provider that supports GSS-TSIG.

Here we provide an example of k8gb deployment in Azure environment with Windows DNS as edgeDNS provider.

## Reference Setup

The reference setup includes two private AKS clusters that can be deployed on two different regions for load balancing or to provide a failover solution.

![k8gb with Windows DNS on Azure, hub and spoke. Private DNS zones privatelink.uksouth.azmk8s.io and privatelink.francecentral.azmk8s.io have a network link to the hub VNet in westeurope, which holds the DC Windows DNS server (VM dc, 10.10.0.6, zone k8gb.local). The hub is peered with spoke 1 in uksouth (private AKS aks1) and spoke 2 in francecentral (private AKS aks2). In each cluster's k8gb namespace, ExternalDNS (rfc2136, GSS-TSIG) sends secure updates to the DC and the DC delegates global.k8gb.local to CoreDNS. The k8gb controller writes two DNSEndpoints: extdns with NS and glue A records, read by ExternalDNS, and local with the healthy IPs, read by CoreDNS. In the application namespace a failover Gslb points at the podinfo Ingress, whose Service leads to four Pods; the controller watches the Gslb.](images/windowsdns-solution.svg#gh-light-mode-only)
![k8gb with Windows DNS on Azure, hub and spoke. Private DNS zones privatelink.uksouth.azmk8s.io and privatelink.francecentral.azmk8s.io have a network link to the hub VNet in westeurope, which holds the DC Windows DNS server (VM dc, 10.10.0.6, zone k8gb.local). The hub is peered with spoke 1 in uksouth (private AKS aks1) and spoke 2 in francecentral (private AKS aks2). In each cluster's k8gb namespace, ExternalDNS (rfc2136, GSS-TSIG) sends secure updates to the DC and the DC delegates global.k8gb.local to CoreDNS. The k8gb controller writes two DNSEndpoints: extdns with NS and glue A records, read by ExternalDNS, and local with the healthy IPs, read by CoreDNS. In the application namespace a failover Gslb points at the podinfo Ingress, whose Service leads to four Pods; the controller watches the Gslb.](images/windowsdns-solution-dark.svg#gh-dark-mode-only)

The solution design can be found [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/windowsdns/).

Configurable resources:

* Resource groups
* VNet and subnets
* Peering
* Managed Identity
* Clusters

## Run the sample

* This lab requires a running AD Domain Controller with DNS and KDC services working
    * There are several tutorials available online, but this Microsoft Learn article will probably help you out 
    * [Microsoft Learn](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/deploy/install-active-directory-domain-services--level-100- "Install Active Directory")

* To run the provided sample, please use the provided Makefile [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/windowsdns/).
    * Deploys all the required infrastructure and configurations
    * Before executing, please fill all the local variables in the scripts with the correct naming for the resources in order to avoid having problems with your Azure policies
    * Scripts will use Az CLI, please ensure that it is installed and logged when trying to execute the command
        * [Microsoft Learn](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli "Install Az CLI")

### Deploy infrastructure

This action will create resource groups, vnets, peering between vnets and private AKS clusters to run all required workloads

```sh
make deploy-infra
```

### Setup clusters

Install required Ingress controller in both clusters in order to deploy K8GB and demo application

```sh
make setup-clusters
```

### Configure GSS-TSIG authentication for DNS updates

Before deploying K8GB and the demo workload, ensure required configurations on Windows DNS. Each setting below is needed by one step of the secure update that ExternalDNS makes:

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 1000}} }%%
flowchart TD
    accTitle: How ExternalDNS makes a GSS-TSIG secure update to Windows DNS
    accDescr: ExternalDNS logs in to the Kerberos realm K8GB.LOCAL as the Active Directory user. The KDC on dc.k8gb.local issues an AES256 ticket for the DNS server. ExternalDNS reads zone k8gb.local with a zone transfer, then sends the NS and glue A records as a GSS-TSIG signed update to dc.k8gb.local by its FQDN. The zone accepts secure updates only. If the user is in DnsAdmins or has Write, Create and Delete child objects on the zone, the records are written and global.k8gb.local is delegated to CoreDNS; otherwise the update is refused.
    classDef focal fill:#DC00321A,stroke:#DC0032
    login["ExternalDNS logs in to realm K8GB.LOCAL as the AD user<br/>(rfc2136-kerberos-username, -password, -realm)"] --> ticket["the KDC on dc.k8gb.local issues a ticket for DNS/dc.k8gb.local<br/>(AES256 only, on the DC and on the user)"]
    ticket --> axfr["ExternalDNS reads zone k8gb.local with AXFR<br/>(zone transfers allowed to any server)"]
    axfr --> update["ExternalDNS sends NS and glue A records as a GSS-TSIG<br/>signed update to dc.k8gb.local (the FQDN, not the IP)"]
    update --> check["Windows DNS (secure updates only) checks the user:<br/>in DnsAdmins, or Write and Create/Delete all child objects"]
    check -->|allowed| done["records written:<br/>global.k8gb.local is delegated to CoreDNS"]
    check -->|not allowed| refused["update refused"]
    class done focal
```

#### Domain Controller config

* Ensure that the Network Security is configured only for AES256

![Network Policy - Kerberos auth](examples/windowsdns/images/LocalSecuryPolicyNetworkKerberos.png "Network Policy - Kerberos auth")

* Ensure that the DNS Zone has only Secure updates option enabled

![DNS Secure Updates](examples/windowsdns/images/DNSSecureUpdates.png "DNS Secure Updates")

* Ensure that the DNS Zone has the option "Allow zone transfers" check with the option "To any server" under the tab Zone Transfers on the zone properties

![DNS Zone Transfers](examples/windowsdns/images/DNSZoneTransfers.png "DNS Zone Transfers")

* Create a new Active Directory user
    * The user should be created with "Encryptions options" for Kerberos AES256 encryption
    * The user needs to be added to the DNSAdmin group, or,
    * Select the zone that will have dynamic updates in DNS Manager, right click and select Properties. Under the Security tab, add the created user and add the permissions Write, Create all child objects and Delete all child objects

#### K8GB / ExternalDNS configuration

* ExternalDNS configuration
    * For communication with WindowsDNS, ExternalDNS should be configured with the RFC2136 provider with GSS-TSIG option
    * [External DNS - RFC2136](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/rfc2136.md "RFC2136 documentation")
    * A sample values.yaml for K8GB configuration can be found [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/windowsdns/k8gb/).
        * Ensure that the following properties are updated with your values:
            * `k8gb.dnsZones[].loadBalancedZone` / `k8gb.dnsZones[].parentZone` (preferred; replaces legacy `dnsZone` / `edgeDNSZone`)
            * `k8gb.edgeDNSServers`
            * `extdns.extraArgs` host — always use FQDN with GSS-TSIG, not IP address (`rfc2136-host`)
            * `extdns.extraArgs` kerberos-username / kerberos-password / kerberos-realm (`rfc2136-kerberos-*`)
    * At this moment ExternalDNS doesn't provide a way to use secrets as the source for the kerberos-password setting, so you must ensure this is stored in a secure way

### Install K8gb

This action will install K8gb in both clusters using the provided [sample](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/windowsdns/k8gb/) values.yaml for each cluster. Please ensure that they are correctly updated before execution

```sh
make deploy-k8gb
```

### Install demo app

Deploys the sample Podinfo workload with failover GSLB. The demo Ingress samples still use the deprecated `k8gb.io/strategy` annotation ([ADR-0001](https://github.com/k8gb-io/k8gb/blob/master/adr/0001-deprecate-configuration-of-gslb-resources-via-annotations.md)); for new installs prefer an explicit `Gslb` + `resourceRef` ([Resource References](resource_ref.md)). Samples: [docs/examples/windowsdns/demo/](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/windowsdns/demo/).
Ensure that the hosts on the samples are correctly updated before execution

```sh
make deploy-demo
```

### Destroy lab

* Destroys the lab environment created for this sample

```sh
make destroy-infra
```
