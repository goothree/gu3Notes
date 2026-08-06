#!/usr/bin/env bash
set -euo pipefail

PROJECT="${PAGES_PROJECT_NAME:-gu3notes}"
DIR="${PAGES_OUTPUT_DIR:-docs}"

if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
  echo "CLOUDFLARE_API_TOKEN is not set" >&2
  exit 1
fi
if [ -z "${CLOUDFLARE_ACCOUNT_ID:-}" ]; then
  echo "CLOUDFLARE_ACCOUNT_ID is not set" >&2
  exit 1
fi

# Create the Pages project once if it doesn't exist yet.
# Do not hide list failures (auth errors) behind create — that masks bad tokens.
list_out="$(mktemp)"
if ! npx wrangler pages project list >"$list_out" 2>&1; then
  echo "Failed to list Pages projects (check CLOUDFLARE_API_TOKEN permissions and format):" >&2
  cat "$list_out" >&2
  rm -f "$list_out"
  exit 1
fi

if ! grep -qiE "(^|\\s)${PROJECT}(\\s|$)" "$list_out"; then
  echo "Creating Pages project: ${PROJECT}"
  npx wrangler pages project create "${PROJECT}" --production-branch=main
fi
rm -f "$list_out"

echo "Deploying ${DIR} to Pages project ${PROJECT}"
npx wrangler pages deploy "${DIR}" --project-name="${PROJECT}"
