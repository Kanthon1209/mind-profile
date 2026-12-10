#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${1:-/opt/cursor/artifacts/customer-portrait-deploy}"

echo "Packaging deploy artifacts to ${OUT}"

rm -rf "${OUT}"
mkdir -p "${OUT}/frontend" "${OUT}/backend"

echo "Building frontend (Next.js standalone)..."
cd "${ROOT}/apps/frontend"
npm run build
cp -r .next/standalone/. "${OUT}/frontend/"
mkdir -p "${OUT}/frontend/.next"
cp -r .next/static "${OUT}/frontend/.next/static"
cp -r public "${OUT}/frontend/public"

echo "Building backend (linux/amd64)..."
cd "${ROOT}/apps/backend"
GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -o "${OUT}/backend/mind-profile-api" .

cp "${ROOT}/apps/backend/etc/api.yaml" "${OUT}/backend/api.yaml"

cat > "${OUT}/README-DEPLOY.txt" <<'EOF'
Customer portrait deploy bundle (feat/vertical-portrait-scroll)

Layout (matches typical docker-compose under /opt/customer-portrait):
  frontend/   — Next.js standalone (run: node server.js)
  backend/    — mind-profile-api + api.yaml

Frontend → API:
  Set BACKEND_URL to the API base URL reachable from the frontend container.
  Example (current compose): BACKEND_URL=http://customer-portrait-api:8888
  Next.js rewrites /api/* to BACKEND_URL at runtime (see next.config.ts).

Backend data (SQLite):
  Configure api.yaml DataDir or set MIND_PROFILE_DATA_DIR to a persistent mount.
  Do not delete that directory when upgrading binaries.

Frontend listen:
  PORT=3000 node server.js   (WORKDIR: frontend/)

Backend listen:
  ./mind-profile-api -f api.yaml   (default :8888)
EOF

echo "Done."
echo "Frontend entry: ${OUT}/frontend/server.js"
echo "Backend binary: ${OUT}/backend/mind-profile-api"