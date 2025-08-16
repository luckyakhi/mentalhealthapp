# MindForum — Production-Grade Full Stack (EKS-first)

A mental-health discussion board (Reddit-style but domain-limited) built as a portfolio-grade system:
Spring Boot microservices + React + Kustomize/EKS + Prometheus/Grafana/Loki/Tempo + CI.

## Services
- gateway, auth, users, posts, comments, votes, search, moderation, notifications, content-safety

## Quick Start
```bash
# 1) Build all
mvn -q -DskipTests package

# 2) Build Docker images (example; replace REGISTRY)
REGISTRY=ghcr.io/your-username
for s in gateway auth users posts comments votes search moderation notifications content-safety; do
  docker build -t $REGISTRY/mindforum-$s:dev -f services/$s/Dockerfile .
done

# 3) Push images
for s in gateway auth users posts comments votes search moderation notifications content-safety; do
  docker push $REGISTRY/mindforum-$s:dev
done

# 4) Deploy to EKS (dev overlay); set your registry in kustomization images
kubectl apply -k infra/k8s/overlays/dev
```

## CI
- `.github/workflows/ci.yml`: builds modules + runs tests + builds docker images (no push by default).

## Kustomize
- `infra/k8s/base`: Deployments/Services + common config
- `infra/k8s/overlays/dev|prod`: Image tags, replicas, env differences

## React App
`apps/web` is a Vite React 18 app with routes for Home/Topic/Post/Login/Moderation.

## Observability (stubs)
- Prometheus scrape annotations on services; extend with ServiceMonitor if using Prom Operator.
