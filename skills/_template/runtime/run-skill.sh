#!/usr/bin/env sh
# Portable runtime detector & fallback runner for skill scripts (Linux/macOS).
# Usage:
#   ./run-skill.sh [--check-only] [script-base-name] [-- args...]

set -eu

SCRIPTS_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
CHECK_ONLY=0
SCRIPT_NAME="main"

if [ "${1:-}" = "--check-only" ]; then
  CHECK_ONLY=1
  shift
fi

if [ $# -gt 0 ] && [ "$1" != "--" ]; then
  SCRIPT_NAME="$1"
  shift
fi

if [ "${1:-}" = "--" ]; then
  shift
fi

find_python() {
  for cmd in python3 python; do
    if command -v "$cmd" >/dev/null 2>&1 && "$cmd" --version >/dev/null 2>&1; then
      echo "$cmd"
      return 0
    fi
  done
  return 1
}

PY_CMD="$(find_python || true)"
NODE_CMD="$(command -v node || true)"
JAVA_CMD="$(command -v java || true)"
BASH_CMD="$(command -v bash || command -v sh || true)"

if [ "$CHECK_ONLY" -eq 1 ]; then
  echo "Detected runtimes:"
  echo "  python  : ${PY_CMD:-NOT FOUND}"
  echo "  node    : ${NODE_CMD:-NOT FOUND}"
  echo "  java    : ${JAVA_CMD:-NOT FOUND}"
  echo "  sh/bash : ${BASH_CMD:-NOT FOUND}"
  exit 0
fi

if [ -n "$PY_CMD" ] && [ -f "$SCRIPTS_DIR/$SCRIPT_NAME.py" ]; then
  echo "[runtime] Using python -> $SCRIPT_NAME.py"
  exec "$PY_CMD" "$SCRIPTS_DIR/$SCRIPT_NAME.py" "$@"
fi

if [ -n "$NODE_CMD" ] && [ -f "$SCRIPTS_DIR/$SCRIPT_NAME.mjs" ]; then
  echo "[runtime] Using node -> $SCRIPT_NAME.mjs"
  exec "$NODE_CMD" "$SCRIPTS_DIR/$SCRIPT_NAME.mjs" "$@"
fi

if [ -n "$NODE_CMD" ] && [ -f "$SCRIPTS_DIR/$SCRIPT_NAME.js" ]; then
  echo "[runtime] Using node -> $SCRIPT_NAME.js"
  exec "$NODE_CMD" "$SCRIPTS_DIR/$SCRIPT_NAME.js" "$@"
fi

if [ -n "$JAVA_CMD" ] && [ -f "$SCRIPTS_DIR/$SCRIPT_NAME.java" ]; then
  echo "[runtime] Using java -> $SCRIPT_NAME.java"
  exec "$JAVA_CMD" "$SCRIPTS_DIR/$SCRIPT_NAME.java" "$@"
fi

if [ -n "$JAVA_CMD" ] && [ -f "$SCRIPTS_DIR/$SCRIPT_NAME.jar" ]; then
  echo "[runtime] Using java -> $SCRIPT_NAME.jar"
  exec "$JAVA_CMD" -jar "$SCRIPTS_DIR/$SCRIPT_NAME.jar" "$@"
fi

if [ -n "$BASH_CMD" ] && [ -f "$SCRIPTS_DIR/$SCRIPT_NAME.sh" ]; then
  echo "[runtime] Using sh/bash -> $SCRIPT_NAME.sh"
  exec "$BASH_CMD" "$SCRIPTS_DIR/$SCRIPT_NAME.sh" "$@"
fi

echo "Error: No compatible runtime/script pair found for '$SCRIPT_NAME' in $SCRIPTS_DIR." >&2
echo "Available runtimes:" >&2
echo "  - python  : ${PY_CMD:-missing}" >&2
echo "  - node    : ${NODE_CMD:-missing}" >&2
echo "  - java    : ${JAVA_CMD:-missing}" >&2
echo "  - sh/bash : ${BASH_CMD:-missing}" >&2
echo "Install a required runtime or adapt the script to one of the available runtimes above." >&2
exit 1
