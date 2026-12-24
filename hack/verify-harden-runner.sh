#!/usr/bin/env bash
# Harden Runner can revert its own setup without failing the job, so check that it really blocks:
# an allowed host must answer, and a host missing from allowed-endpoints must not.
set -euo pipefail

reachable() {
  curl --silent --output /dev/null --connect-timeout 5 --max-time 15 "$1"
}

if ! reachable https://github.com; then
  echo "::error::github.com is allowed but can't be reached, so the egress check proves nothing"
  exit 1
fi
if reachable https://example.com; then
  echo "::error::Harden Runner isn't blocking: example.com is reachable"
  exit 1
fi
echo "Harden Runner is blocking hosts that aren't allowed"
