#!/usr/bin/env bash
set -euo pipefail

CLUSTER_NAME="escalabilidade"
IMAGE_NAME="escalabilidade-app:local"

if ! k3d cluster list "$CLUSTER_NAME" >/dev/null 2>&1; then
  k3d cluster create --config k3d-cluster.yaml
fi

kubectl wait --for=condition=Ready nodes --all --timeout=180s

docker build -t "$IMAGE_NAME" ./app
k3d image import "$IMAGE_NAME" --cluster "$CLUSTER_NAME"

kubectl apply -k kubernetes
kubectl -n escalabilidade rollout status deployment/escalabilidade-app

echo
echo "Aplicacao disponivel em: http://localhost:8081"
echo "Verifique o HPA com: kubectl -n escalabilidade get hpa -w"
