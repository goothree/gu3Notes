#!/usr/bin/env bash
set -euo pipefail

PROJECT="${PAGES_PROJECT_NAME:-gu3notes}"
DIR="${PAGES_OUTPUT_DIR:-docs}"

# Create the Pages project once if it doesn't exist yet.
if ! npx wrangler pages project list 2>/dev/null | grep -qiE "(^|\\s)${PROJECT}(\\s|$)"; then
  echo "Creating Pages project: ${PROJECT}"
  npx wrangler pages project create "${PROJECT}" --production-branch=main
fi

echo "Deploying ${DIR} to Pages project ${PROJECT}"
npx wrangler pages deploy "${DIR}" --project-name="${PROJECT}"
