# Kubernetes com escalabilidade

Atividade para criar um cluster Kubernetes com K3D e configurar escalabilidade horizontal respeitando os limites:

- uso alvo maximo de 50% de CPU
- uso alvo maximo de 50% de memoria
- limite de ate 100 requisicoes simultaneas

## O que precisa ter..

- Docker
- K3D
- kubectl

## Deploy...

```bash
chmod +x scripts/*.sh
./scripts/deploy.sh
curl http://localhost:8081
```

O `k3d-cluster.yaml` cria o cluster. A pasta `kubernetes/` contem os manifests.

## Validacao

```bash
kubectl -n escalabilidade get pods
kubectl -n escalabilidade get hpa
./scripts/load-test.sh
kubectl -n escalabilidade get hpa -w
```

## Configuracao

- HPA: 2 a 10 replicas com alvo de 50% de CPU e memoria.
- Recursos por pod: `200m` de CPU e `256Mi` de memoria.
- Requisicoes simultaneas: limite de 100 no Traefik e na aplicacao.

Para remover: `k3d cluster delete escalabilidade`.
