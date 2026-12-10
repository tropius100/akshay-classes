#!/usr/bin/env bash
set -eu

cd "$(dirname "$0")"

if [ "${1:-}" != "" ]; then
  PORT="$1"
else
  PORT=8080
  while command -v lsof >/dev/null 2>&1 && lsof -iTCP:"${PORT}" -sTCP:LISTEN >/dev/null 2>&1; do
    PORT=$((PORT + 1))
    [ "$PORT" -gt 8095 ] && break
  done
fi

URL="http://localhost:${PORT}/"
echo "Starting Akshay Classes website at ${URL}"
echo "Press Ctrl+C to stop."

# Open the browser shortly after the server starts
if [ "${NO_OPEN:-}" != "1" ]; then
  if [ "$(uname -s)" = "Darwin" ] && command -v open >/dev/null 2>&1; then
    (sleep 1 && open "${URL}") >/dev/null 2>&1 &
  elif command -v xdg-open >/dev/null 2>&1; then
    (sleep 1 && xdg-open "${URL}") >/dev/null 2>&1 &
  fi
fi

has_real_python3() {
  command -v python3 >/dev/null 2>&1 || return 1
  if [ "$(uname -s)" = "Darwin" ]; then
    py_path="$(command -v python3)"
    if [ "$py_path" = "/usr/bin/python3" ] && ! xcode-select -p >/dev/null 2>&1; then
      return 1
    fi
  fi
  return 0
}

if has_real_python3; then
  exec python3 -m http.server "${PORT}"
elif command -v ruby >/dev/null 2>&1 && ruby -rwebrick -e '' >/dev/null 2>&1; then
  exec ruby -run -ehttpd . -p"${PORT}"
elif command -v npx >/dev/null 2>&1; then
  exec npx --yes serve -l "${PORT}" .
elif command -v php >/dev/null 2>&1; then
  exec php -S "localhost:${PORT}"
elif command -v python >/dev/null 2>&1; then
  exec python -m SimpleHTTPServer "${PORT}"
else
  echo "Error: No HTTP server runtime found (tried python3, ruby with webrick, npx, php)."
  exit 1
fi
