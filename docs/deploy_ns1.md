# AWS based deployment with NS1 integration

Here we provide an example of k8gb deployment in AWS context with NS1 as edgeDNS provider

## Reference setup

Two EKS clusters in `eu-west-1` and `us-east-1`. k8gb delegates `test.k8gb.io` from NS1 to the CoreDNS in each cluster:

![Zone delegation from NS1 to k8gb. ExternalDNS in clusters eu-west-1 and us-east-1 writes two NS records for test.k8gb.io, glue A records for gslb-ns-eu-west-1-test.k8gb.io and gslb-ns-us-east-1-test.k8gb.io, and TXT ownership records into the NS1 zone k8gb.io. NS1 delegates test.k8gb.io to the CoreDNS in both clusters. CoreDNS serves the zone, which is not in NS1: failover.test.k8gb.io answers with the IPs of the active cluster, roundrobin.test.k8gb.io with the IPs of every healthy cluster. The k8gb controller in each cluster writes the DNSEndpoints that ExternalDNS and CoreDNS read.](images/zone-delegation-ns1.svg#gh-light-mode-only)
![Zone delegation from NS1 to k8gb. ExternalDNS in clusters eu-west-1 and us-east-1 writes two NS records for test.k8gb.io, glue A records for gslb-ns-eu-west-1-test.k8gb.io and gslb-ns-us-east-1-test.k8gb.io, and TXT ownership records into the NS1 zone k8gb.io. NS1 delegates test.k8gb.io to the CoreDNS in both clusters. CoreDNS serves the zone, which is not in NS1: failover.test.k8gb.io answers with the IPs of the active cluster, roundrobin.test.k8gb.io with the IPs of every healthy cluster. The k8gb controller in each cluster writes the DNSEndpoints that ExternalDNS and CoreDNS read.](images/zone-delegation-ns1-dark.svg#gh-dark-mode-only)

The EKS setup is identical to [Route53 tutorial](deploy_route53.md)

Terraform code for cluster reference setup can be found [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/route53)

For additional configuration options please check [External DNS's documentation](https://kubernetes-sigs.github.io/external-dns/latest/docs/tutorials/ns1/)

## Deploy k8gb

Use `helm` to deploy stable release from Helm repo

```sh
helm repo add k8gb https://www.k8gb.io
```

Example `values.yaml` configuration files can be found [here](https://github.com/k8gb-io/k8gb/tree/master/docs/examples/ns1)

In `eu-west-1` cluster execute
```sh
helm -n k8gb upgrade -i k8gb k8gb/k8gb --create-namespace -f ./docs/examples/ns1/k8gb-cluster-ns1-eu-west-1.yaml
```

In `us-east-1` cluster execute
```sh
helm -n k8gb upgrade -i k8gb k8gb/k8gb --create-namespace -f ./docs/examples/ns1/k8gb-cluster-ns1-us-east-1.yaml
```

Create NS1 secret in each cluster

```sh
export NS1_APIKEY=<ns1-api-key>
make ns1-secret
```
