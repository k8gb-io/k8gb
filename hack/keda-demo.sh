#!/usr/bin/env bash

# KEDA reference architecture demo for k8gb.
# See docs/keda.md for the walkthrough and the findings this script reproduces.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

NAMESPACE="keda-demo"
DEPLOYMENT_NAME="keda-demo"
MANIFEST="${MANIFEST:-$ROOT_DIR/deploy/keda/keda-demo.yaml}"
# Format: "context:region:minReplicaCount ..."
CONTEXTS="${CONTEXTS:-k3d-test-gslb1:eu:0 k3d-test-gslb2:us:1}"
PRIMARY_CONTEXT="${PRIMARY_CONTEXT:-k3d-test-gslb1}"
PROBE_CONTEXT="${PROBE_CONTEXT:-$PRIMARY_CONTEXT}"
PROBE_NAMESPACE="${PROBE_NAMESPACE:-default}"
PRIMARY_GEO_TAG="${PRIMARY_GEO_TAG:-eu}"
GSLB_DOMAIN="${GSLB_DOMAIN:-cloud.example.com}"
DEMO_HOST="${DEMO_HOST:-keda-demo.$GSLB_DOMAIN}"
KEDA_VERSION="${KEDA_VERSION:-2.21.1}"
PODINFO_IMAGE="${PODINFO_IMAGE:-ghcr.io/stefanprodan/podinfo:6.17.0}"
REDIS_IMAGE="${REDIS_IMAGE:-redis:7.4-alpine}"
PROBE_IMAGE="${PROBE_IMAGE:-curlimages/curl:8.18.0}"
COOLDOWN_PERIOD="${COOLDOWN_PERIOD:-30}"
JOBS="${JOBS:-10}"
WAIT_TIMEOUT="${WAIT_TIMEOUT:-300}"
PROBE_POD="k8gb-keda-probe"

if [[ -t 1 ]]; then
  COLOR_RESET=$'\033[0m'
  COLOR_BLUE=$'\033[34m'
  COLOR_GREEN=$'\033[32m'
  COLOR_YELLOW=$'\033[33m'
  COLOR_RED=$'\033[31m'
else
  COLOR_RESET=""
  COLOR_BLUE=""
  COLOR_GREEN=""
  COLOR_YELLOW=""
  COLOR_RED=""
fi

usage() {
  cat <<EOF
Usage:
  $(basename "$0") install-keda         Install KEDA $KEDA_VERSION in every context
  $(basename "$0") deploy               Deploy the demo workload, queue, ScaledObject and Gslb
  $(basename "$0") status               Show replicas, queue depth and Gslb health per context
  $(basename "$0") probe                Resolve and call $DEMO_HOST through k8gb CoreDNS
  $(basename "$0") enqueue [context]    Push \$JOBS jobs to the queue (default: primary)
  $(basename "$0") drain [context]      Empty the queue so KEDA scales to minReplicaCount
  $(basename "$0") break [context]      Fail readiness of running pods (real failure)
  $(basename "$0") repair [context]     Restore readiness of running pods
  $(basename "$0") run                  Run every scenario and print timings
  $(basename "$0") delete               Remove the demo (KEDA stays installed)

Environment overrides:
  CONTEXTS="$CONTEXTS"
    Format: "context:region:minReplicaCount context:region:minReplicaCount"
  PRIMARY_CONTEXT=$PRIMARY_CONTEXT
  PROBE_CONTEXT=$PROBE_CONTEXT
  PRIMARY_GEO_TAG=$PRIMARY_GEO_TAG
  GSLB_DOMAIN=$GSLB_DOMAIN
  KEDA_VERSION=$KEDA_VERSION
  PODINFO_IMAGE=$PODINFO_IMAGE
  REDIS_IMAGE=$REDIS_IMAGE
  COOLDOWN_PERIOD=$COOLDOWN_PERIOD
  JOBS=$JOBS
  WAIT_TIMEOUT=$WAIT_TIMEOUT
EOF
}

timestamp() {
  date +"%H:%M:%S"
}

info() {
  printf "%s[%s]%s %s\n" "$COLOR_BLUE" "$(timestamp)" "$COLOR_RESET" "$1"
}

success() {
  printf "%s[%s]%s %s\n" "$COLOR_GREEN" "$(timestamp)" "$COLOR_RESET" "$1"
}

warn() {
  printf "%s[%s]%s %s\n" "$COLOR_YELLOW" "$(timestamp)" "$COLOR_RESET" "$1"
}

die() {
  printf "%s[%s]%s %s\n" "$COLOR_RED" "$(timestamp)" "$COLOR_RESET" "$1" >&2
  exit 1
}

need_bin() {
  command -v "$1" >/dev/null 2>&1 || die "Missing required binary: $1"
}

field() {
  local pair=$1 index=$2
  printf '%s' "$pair" | cut -d: -f"$index"
}

context_region() {
  local pair
  for pair in $CONTEXTS; do
    if [[ "$(field "$pair" 1)" == "$1" ]]; then
      field "$pair" 2
      return 0
    fi
  done
  die "Context $1 is not listed in CONTEXTS=$CONTEXTS"
}

render_manifest() {
  local region=$1 min_replicas=$2

  sed \
    -e "s/__REGION__/$region/g" \
    -e "s/__MIN_REPLICAS__/$min_replicas/g" \
    -e "s/__COOLDOWN_PERIOD__/$COOLDOWN_PERIOD/g" \
    -e "s/__GSLB_DOMAIN__/$GSLB_DOMAIN/g" \
    -e "s/__PRIMARY_GEO_TAG__/$PRIMARY_GEO_TAG/g" \
    -e "s#__PODINFO_IMAGE__#$PODINFO_IMAGE#g" \
    -e "s#__REDIS_IMAGE__#$REDIS_IMAGE#g" \
    "$MANIFEST"
}

install_keda() {
  need_bin helm
  helm repo add --force-update kedacore https://kedacore.github.io/charts >/dev/null
  helm repo update kedacore >/dev/null

  local pair context
  for pair in $CONTEXTS; do
    context="$(field "$pair" 1)"
    info "Installing KEDA $KEDA_VERSION in $context"
    helm --kube-context "$context" upgrade -i keda kedacore/keda \
      --version "$KEDA_VERSION" -n keda --create-namespace --wait --timeout 5m
  done
  success "KEDA installed"
}

deploy_demo() {
  need_bin kubectl

  local pair context region min_replicas
  for pair in $CONTEXTS; do
    context="$(field "$pair" 1)"
    region="$(field "$pair" 2)"
    min_replicas="$(field "$pair" 3)"
    kubectl --context "$context" get crd scaledobjects.keda.sh >/dev/null 2>&1 \
      || die "KEDA is not installed in $context. Run: $(basename "$0") install-keda"

    info "Deploying KEDA demo to $context region=$region minReplicaCount=$min_replicas"
    render_manifest "$region" "$min_replicas" | kubectl --context "$context" apply -f -
    kubectl --context "$context" -n "$NAMESPACE" rollout status deployment/redis --timeout=180s
  done
  success "KEDA demo deployed. Host: http://$DEMO_HOST"
}

delete_demo() {
  need_bin kubectl

  local pair context
  for pair in $CONTEXTS; do
    context="$(field "$pair" 1)"
    info "Deleting KEDA demo from $context"
    kubectl --context "$context" -n "$NAMESPACE" delete scaledobject,gslbs.k8gb.io --all --ignore-not-found
    kubectl --context "$context" delete namespace "$NAMESPACE" --ignore-not-found --wait=false
  done
  kubectl --context "$PROBE_CONTEXT" -n "$PROBE_NAMESPACE" delete pod "$PROBE_POD" --ignore-not-found --wait=false
}

redis_cli() {
  local context=$1
  shift
  kubectl --context "$context" -n "$NAMESPACE" exec deployment/redis -- redis-cli "$@"
}

queue_length() {
  redis_cli "$1" LLEN jobs 2>/dev/null | tr -d '\r' || printf '?'
}

# replicas <context>: ready pods of the demo Deployment, or "?" when kubectl fails.
replicas() {
  local value
  value="$(kubectl --context "$1" -n "$NAMESPACE" get deployment "$DEPLOYMENT_NAME" -o jsonpath='{.status.readyReplicas}' 2>/dev/null)" || {
    printf '?'
    return
  }
  # Kubernetes omits readyReplicas when no pod is ready.
  printf '%s' "${value:-0}"
}

# scaled_to_zero <context>: true only when KEDA set the desired replicas to 0 and no pods remain,
# so a pod that is briefly unready does not count as a scale to zero.
scaled_to_zero() {
  local value
  value="$(kubectl --context "$1" -n "$NAMESPACE" get deployment "$DEPLOYMENT_NAME" -o jsonpath='{.spec.replicas}/{.status.replicas}' 2>/dev/null)" || return 1
  [[ "$value" == "0/" || "$value" == "0/0" ]]
}

gslb_health() {
  kubectl --context "$1" -n "$NAMESPACE" get gslbs.k8gb.io "$DEPLOYMENT_NAME" \
    -o jsonpath="{.status.serviceHealth['${DEMO_HOST//./\\.}']}" 2>/dev/null || true
}

enqueue() {
  local context=${1:-$PRIMARY_CONTEXT}
  local jobs=()
  for _ in $(seq "$JOBS"); do jobs+=(job); done
  info "Pushing $JOBS jobs to the queue in $context"
  redis_cli "$context" LPUSH jobs "${jobs[@]}" >/dev/null
  info "Queue length in $context: $(queue_length "$context")"
}

drain() {
  local context=${1:-$PRIMARY_CONTEXT}
  info "Draining the queue in $context"
  redis_cli "$context" DEL jobs >/dev/null
}

ensure_probe_pod() {
  local dns_ip
  if kubectl --context "$PROBE_CONTEXT" -n "$PROBE_NAMESPACE" get pod "$PROBE_POD" >/dev/null 2>&1; then
    return 0
  fi
  dns_ip="$(kubectl --context "$PROBE_CONTEXT" -n k8gb get svc k8gb-coredns -o jsonpath='{.spec.clusterIP}')"
  [[ -n "$dns_ip" ]] || die "Could not find the k8gb CoreDNS service IP in $PROBE_CONTEXT"
  kubectl --context "$PROBE_CONTEXT" -n "$PROBE_NAMESPACE" run "$PROBE_POD" \
    --restart=Never --image="$PROBE_IMAGE" \
    --overrides "{\"spec\":{\"dnsConfig\":{\"nameservers\":[\"$dns_ip\"]},\"dnsPolicy\":\"None\"}}" \
    --command -- sleep 86400 >/dev/null
  kubectl --context "$PROBE_CONTEXT" -n "$PROBE_NAMESPACE" wait "pod/$PROBE_POD" --for=condition=Ready --timeout=120s >/dev/null
}

# Prints the region that answered, or "none" when the host does not resolve or respond.
probe_region() {
  local body region
  ensure_probe_pod
  body="$(kubectl --context "$PROBE_CONTEXT" -n "$PROBE_NAMESPACE" exec "$PROBE_POD" -- \
    curl -s --max-time 5 "http://$DEMO_HOST/" 2>/dev/null || true)"
  region="$(printf '%s' "$body" | sed -n 's/.*"message": *"\([^"]*\)".*/\1/p')"
  printf '%s' "${region:-none}"
}

probe() {
  info "$DEMO_HOST answered from region: $(probe_region)"
}

set_readiness() {
  local context=${1:-$PRIMARY_CONTEXT} state=$2 ip
  [[ "$context" == "$PROBE_CONTEXT" ]] || die "break/repair works only in PROBE_CONTEXT ($PROBE_CONTEXT)"
  ensure_probe_pod
  for ip in $(kubectl --context "$context" -n "$NAMESPACE" get pods -l "app.kubernetes.io/name=$DEPLOYMENT_NAME" -o jsonpath='{.items[*].status.podIP}'); do
    kubectl --context "$context" -n "$PROBE_NAMESPACE" exec "$PROBE_POD" -- \
      curl -s -o /dev/null -X POST "http://$ip:9898/readyz/$state"
  done
  info "Readiness ${state}d for $DEPLOYMENT_NAME pods in $context"
}

status() {
  local pair context
  for pair in $CONTEXTS; do
    context="$(field "$pair" 1)"
    printf "%-16s region=%-3s queue=%-3s readyReplicas=%-2s gslbHealth=%s\n" \
      "$context" "$(field "$pair" 2)" "$(queue_length "$context")" "$(replicas "$context")" "$(gslb_health "$context")"
  done
}

# wait_until <description> <command...>: retries the command until it succeeds, prints elapsed seconds.
wait_until() {
  local description=$1 start=$SECONDS
  shift
  info "Waiting until $description"
  until "$@"; do
    (( SECONDS - start < WAIT_TIMEOUT )) || { status; die "Timed out waiting until $description"; }
    sleep 2
  done
  success "$description after $((SECONDS - start))s"
  LAST_WAIT=$((SECONDS - start))
}

replicas_at_least() {
  local value
  value="$(replicas "$1")"
  [[ "$value" =~ ^[0-9]+$ ]] && (( value >= $2 ))
}
health_is() { [[ "$(gslb_health "$1")" == "$2" ]]; }
answers_from() { [[ "$(probe_region)" == "$1" ]]; }

run_demo() {
  local primary_region secondary_context="" secondary_region pair results=()
  primary_region="$(context_region "$PRIMARY_CONTEXT")"
  for pair in $CONTEXTS; do
    [[ "$(field "$pair" 1)" != "$PRIMARY_CONTEXT" ]] && secondary_context="$(field "$pair" 1)" && break
  done
  [[ -n "$secondary_context" ]] || die "CONTEXTS needs a secondary context"
  secondary_region="$(context_region "$secondary_context")"

  deploy_demo

  info "Scenario 1: both regions have work"
  enqueue "$PRIMARY_CONTEXT"
  enqueue "$secondary_context"
  wait_until "$PRIMARY_CONTEXT is scaled up" replicas_at_least "$PRIMARY_CONTEXT" 1
  wait_until "Gslb reports $PRIMARY_CONTEXT Healthy" health_is "$PRIMARY_CONTEXT" Healthy
  wait_until "$DEMO_HOST answers from $primary_region" answers_from "$primary_region"
  status

  info "Scenario 2: primary queue drains and KEDA scales the primary to zero"
  drain "$PRIMARY_CONTEXT"
  local start=$SECONDS
  # Timers start after each action completes, so they measure KEDA and k8gb only.
  wait_until "KEDA scaled $PRIMARY_CONTEXT to zero" scaled_to_zero "$PRIMARY_CONTEXT"
  results+=("idle: queue drained -> scaled to zero: ${LAST_WAIT}s")
  wait_until "Gslb reports $PRIMARY_CONTEXT Unhealthy" health_is "$PRIMARY_CONTEXT" Unhealthy
  wait_until "$DEMO_HOST answers from $secondary_region" answers_from "$secondary_region"
  results+=("idle: queue drained -> traffic on $secondary_region: $((SECONDS - start))s")
  status

  info "Scenario 3: work arrives again and KEDA scales the primary from zero"
  enqueue "$PRIMARY_CONTEXT"
  start=$SECONDS
  wait_until "$PRIMARY_CONTEXT is scaled up" replicas_at_least "$PRIMARY_CONTEXT" 1
  results+=("wake: job queued -> first ready pod: ${LAST_WAIT}s")
  wait_until "$DEMO_HOST answers from $primary_region" answers_from "$primary_region"
  results+=("wake: job queued -> traffic back on $primary_region: $((SECONDS - start))s")
  status

  info "Scenario 4: the primary still has work but its pods fail (real failure)"
  set_readiness "$PRIMARY_CONTEXT" disable
  start=$SECONDS
  wait_until "Gslb reports $PRIMARY_CONTEXT Unhealthy" health_is "$PRIMARY_CONTEXT" Unhealthy
  wait_until "$DEMO_HOST answers from $secondary_region" answers_from "$secondary_region"
  results+=("failure: readiness lost -> traffic on $secondary_region: $((SECONDS - start))s")
  status
  set_readiness "$PRIMARY_CONTEXT" enable
  start=$SECONDS
  wait_until "$DEMO_HOST answers from $primary_region" answers_from "$primary_region"
  results+=("repair: readiness restored -> traffic back on $primary_region: $((SECONDS - start))s")
  status

  printf "\n%sResults%s\n" "$COLOR_GREEN" "$COLOR_RESET"
  printf '  %s\n' "${results[@]}"
}

case "${1:-}" in
  install-keda) install_keda ;;
  deploy) deploy_demo ;;
  status) status ;;
  probe) probe ;;
  enqueue) enqueue "${2:-}" ;;
  drain) drain "${2:-}" ;;
  break) set_readiness "${2:-}" disable ;;
  repair) set_readiness "${2:-}" enable ;;
  run) run_demo ;;
  delete) delete_demo ;;
  -h|--help|help|"") usage ;;
  *) usage; exit 1 ;;
esac
