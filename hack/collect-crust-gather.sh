#!/usr/bin/env bash
set -uo pipefail

CRUST_GATHER_VERSION="${CRUST_GATHER_VERSION:-v0.18.2}"
CRUST_GATHER_SHA256="${CRUST_GATHER_SHA256:-e1368356c802d70d849b30843672a0b68f92df8c40ed4f2c7530004c7aab86b9}"
OUT_BASE="${OUT_BASE:-${1:-./tmp/terratest/crust-gather}}"

echo "::group::Collecting cluster state with crust-gather"

cg_tmp=$(mktemp -d)
trap 'rm -rf "$cg_tmp"' EXIT

mkdir -p "$OUT_BASE"

version_num="${CRUST_GATHER_VERSION#v}"
archive_name="kubectl-crust-gather_${version_num}_linux_amd64.tar.gz"
release_url="https://github.com/crust-gather/crust-gather/releases/download/${CRUST_GATHER_VERSION}"
archive="$cg_tmp/$archive_name"

if ! curl --location --fail --silent --show-error \
  --retry 3 --retry-delay 2 \
  --connect-timeout 10 --max-time 120 \
  "$release_url/$archive_name" -o "$archive"; then
  echo "::warning::Failed to download crust-gather"
  echo "::endgroup::"
  exit 0
fi

if ! echo "${CRUST_GATHER_SHA256}  ${archive}" | sha256sum --check --status; then
  echo "::error::crust-gather SHA-256 verification failed"
  echo "::endgroup::"
  exit 0
fi

echo "SHA-256 verification successful"

if ! tar -xzf "$archive" -C "$cg_tmp"; then
  echo "::warning::Failed to extract crust-gather"
  echo "::endgroup::"
  exit 0
fi

if [[ ! -x "$cg_tmp/kubectl-crust-gather" ]]; then
  echo "::warning::crust-gather binary not found"
  echo "::endgroup::"
  exit 0
fi

contexts=$(kubectl config get-contexts -o name |
  grep -E '^k3d-(test-gslb[0-9]+|edgedns)$' || true)

if [[ -z "$contexts" ]]; then
  contexts="${KUBECTL_CONTEXT:-}"
fi

if [[ -z "$contexts" ]]; then
  echo "::warning::No Kubernetes contexts found"
  echo "::endgroup::"
  exit 0
fi

collected=0
failed=0

for ctx in $contexts; do
  echo "Collecting snapshot for context: $ctx"
  kc_file="$cg_tmp/kubeconfig-${ctx}"

  if ! kubectl config view --raw --minify \
    --context="$ctx" > "$kc_file"; then
    echo "::warning::Unable to generate kubeconfig for $ctx"
    failed=$((failed + 1))
    continue
  fi

  if timeout 180 "$cg_tmp/kubectl-crust-gather" collect \
    --kubeconfig="$kc_file" \
    --file="$OUT_BASE/$ctx" \
    --exclude-kind=Secret \
    --disable-additional-logs; then
    collected=$((collected + 1))
  else
    echo "::warning::Collection failed for $ctx"
    failed=$((failed + 1))
  fi
done

echo "Successfully collected: $collected"
echo "Failed collections: $failed"
echo "::endgroup::"
