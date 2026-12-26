#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

if [ -z "${AWS_REGION:-}" ] && [ -t 0 ]; then
  read -r -p "AWS region [eu-central-1]: " INPUT_AWS_REGION
  AWS_REGION="${INPUT_AWS_REGION:-eu-central-1}"
fi
export AWS_REGION="${AWS_REGION:-eu-central-1}"
export AWS_DEFAULT_REGION="${AWS_DEFAULT_REGION:-$AWS_REGION}"

cd "${REPO_ROOT}"
exec make test-route53
