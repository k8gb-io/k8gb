# Test Amazon Route 53 integration from local clusters

This guide explains how to run the opt-in Amazon Route 53 integration test for K8GB locally using your own AWS credentials.

## Prerequisites

- **OpenTofu** (`>= 1.8`): `brew install opentofu`
- **AWS CLI**, **jq**, **k3d**, **kubectl**, **helm**
- **AWS CLI authenticated** via `aws configure`, `aws sso login` / `AWS_PROFILE`, **or** explicit environment variables:
  ```bash
  # Either log in via AWS CLI (recommended):
  aws configure   # or: aws sso login

  # Or export credentials directly:
  export AWS_ACCESS_KEY_ID=...
  export AWS_SECRET_ACCESS_KEY=...
  export AWS_SESSION_TOKEN=... # optional, for temporary credentials

  # Optional region override (defaults to eu-central-1):
  export AWS_REGION=eu-central-1
  ```

## Run the integration test

From the repository root:
```bash
make test-route53
```

(`make test-route53` sets `RUN_ROUTE53_E2E=1` so `go test ./...` skips it by default. `./test.sh` in this directory delegates to `make test-route53`.)

The test harness will:
* Provision an isolated `k8gb.io` Route 53 hosted zone (and `externaldns` IAM user) using OpenTofu with a per-run temporary state file.
* Create two local `k3d` clusters (`k3d-test-gslb1`, `k3d-test-gslb2`) and deploy `k8gb` configured with the Route 53 nameserver.
* Verify that `external-dns` creates the expected `A` glue records and `NS` delegation records for `cloud.k8gb.io` in Route 53.
* Tear down only the resources and clusters created during the run.

## Provision/destroy AWS test infrastructure only

To manage the Route 53 zone and IAM user standalone (prompts for `AWS_REGION`, default `eu-central-1`):
```bash
make route53-infra-up
make route53-infra-down
```
