#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
SRC_DIR="${REPO_ROOT}/src"
DEST_DIR="${SCRIPT_DIR}/OhioPlumbingExam/www"

if [[ ! -f "${SRC_DIR}/index.html" ]]; then
  echo "Error: source web directory missing index.html at ${SRC_DIR}" >&2
  exit 1
fi

mkdir -p "${DEST_DIR}"

if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete \
    --exclude='*.map' \
    --exclude='.DS_Store' \
    --exclude='Thumbs.db' \
    "${SRC_DIR}/" "${DEST_DIR}/"
else
  rm -rf "${DEST_DIR}"
  mkdir -p "${DEST_DIR}"
  cp -R "${SRC_DIR}/." "${DEST_DIR}/"
  find "${DEST_DIR}" \( -name '*.map' -o -name '.DS_Store' -o -name 'Thumbs.db' \) -delete
fi

FILE_COUNT=$(find "${DEST_DIR}" -type f | wc -l | tr -d ' ')
echo "Synced ${FILE_COUNT} files from ${SRC_DIR} to ${DEST_DIR}"
