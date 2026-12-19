#!/bin/sh
# Exit 0 to skip the Vercel build, exit 1 to proceed with the build.

# A successful preview is not a production deployment.
if [ "$VERCEL_ENV" != "preview" ] || [ "$VERCEL_GIT_COMMIT_REF" = "main" ]; then
  exit 1
fi

if [ -z "$VERCEL_GIT_PREVIOUS_SHA" ]; then
  exit 1
fi

if ! git rev-parse --verify -q "$VERCEL_GIT_PREVIOUS_SHA^{commit}" >/dev/null 2>&1; then
  exit 1
fi

git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- \
  . \
  ':(exclude)docs' \
  ':(exclude,glob)*.md' \
  ':(exclude).github' \
  ':(exclude)LICENSES' \
  ':(exclude)REUSE.toml' \
  ':(exclude)appwrite' \
  ':(exclude)unlighthouse.config.ts' \
  ':(exclude)biome.json' \
  ':(exclude)scripts/daypo_scraper.ts' \
  ':(exclude)scripts/mistral_ocr.ts' \
  ':(exclude)scripts/update-*.ts' \
  ':(exclude)scripts/check-*.ts' \
  ':(exclude)scripts/check-*.mjs'
