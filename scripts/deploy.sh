#!/usr/bin/env bash
set -euo pipefail

: "${IMAGE_URI:?IMAGE_URI is required}"
: "${K8S_NAMESPACE:?K8S_NAMESPACE is required}"
: "${K8S_DEPLOYMENT:?K8S_DEPLOYMENT is required}"
: "${K8S_CONTAINER:?K8S_CONTAINER is required}"

case "${IMAGE_URI}" in
  *@sha256:*) ;;
  *) echo "Immutable image digest is required." >&2; exit 1 ;;
esac

previous_image="$(kubectl -n "${K8S_NAMESPACE}" get deployment "${K8S_DEPLOYMENT}" \
  -o "jsonpath={.spec.template.spec.containers[?(@.name=='${K8S_CONTAINER}')].image}" 2>/dev/null || true)"

rollback_image() {
  if [[ -n "${previous_image}" ]]; then
    kubectl -n "${K8S_NAMESPACE}" set image "deployment/${K8S_DEPLOYMENT}" \
      "${K8S_CONTAINER}=${previous_image}"
    kubectl -n "${K8S_NAMESPACE}" rollout status "deployment/${K8S_DEPLOYMENT}" --timeout=10m
  fi
}

kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/service.yaml

kubectl set image -f k8s/deployment.yaml "${K8S_CONTAINER}=${IMAGE_URI}" --local -o yaml \
  | kubectl apply -f -

if ! kubectl -n "${K8S_NAMESPACE}" rollout status "deployment/${K8S_DEPLOYMENT}" --timeout=10m; then
  rollback_image
  exit 1
fi

feature_paths=(
  "/skills-marketplace"
  "/skills-marketplace/categories"
  "/skills-marketplace/vercel-labs"
  "/skills-marketplace/vercel-labs/find-skills"
  "/skills-marketplace/openai/codex"
  "/zh/skills-marketplace"
  "/zh/skills-marketplace/categories"
  "/zh/skills-marketplace/vercel-labs"
  "/zh/skills-marketplace/vercel-labs/find-skills"
  "/zh/skills-marketplace/openai/codex"
  "/floatim"
  "/coworker"
  "/ai-scheduling-assistant"
  "/ai-file-organizer"
  "/zh/floatim"
  "/zh/coworker"
  "/zh/ai-scheduling-assistant"
  "/zh/ai-file-organizer"
)

# Probe the new pods inside the cluster through the API server's service proxy,
# so verification does not need a public preview hostname.
service_proxy="/api/v1/namespaces/${K8S_NAMESPACE}/services/${K8S_SERVICE:-floatboat-blog}:80/proxy"

probe_path() {
  local path="$1" attempt
  for attempt in $(seq 1 10); do
    if kubectl get --raw "${service_proxy}${path}" >/dev/null; then
      return 0
    fi
    sleep 3
  done
  return 1
}

for path in "${feature_paths[@]}"; do
  if ! probe_path "${path}"; then
    echo "In-cluster probe failed for ${path}; main-site traffic was not changed." >&2
    rollback_image
    exit 1
  fi
done

# Cut the main-site routes over only after the new image serves every feature page.
kubectl apply -f k8s/ingress-main.yaml
