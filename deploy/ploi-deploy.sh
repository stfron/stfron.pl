#!/usr/bin/env bash
# Deploy script to paste into Ploi (Site → Deploy script).
# The image is built and pushed by CI (GHCR); the server only pulls and restarts.
# Requires on the server: Docker with compose, the repo checked out in the site
# directory (for docker-compose.yml) and a .env file next to it.
set -euo pipefail

cd {SITE_DIRECTORY}

git pull origin {BRANCH}

docker compose pull web
docker compose up -d --remove-orphans web

# Wait until the container reports healthy, otherwise fail the deploy.
for _ in $(seq 1 30); do
  status=$(docker inspect --format '{{.State.Health.Status}}' "$(docker compose ps -q web)")
  [ "$status" = "healthy" ] && { docker image prune -f; echo "Deployed."; exit 0; }
  sleep 2
done
echo "Container did not become healthy." >&2
docker compose logs --tail=100 web >&2
exit 1
