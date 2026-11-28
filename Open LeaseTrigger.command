#!/bin/zsh -f
set -eu

project_dir="${0:A:h}"
url="http://127.0.0.1:4187/"

is_leasetrigger() {
  /usr/bin/curl -fsS --max-time 1 "$url" 2>/dev/null | /usr/bin/grep -q '<title>LeaseTrigger'
}

if ! is_leasetrigger; then
  if /usr/sbin/lsof -nP -iTCP:4187 -sTCP:LISTEN >/dev/null 2>&1; then
    print -u2 "Port 4187 is already in use by another server."
    exit 1
  fi

  node_bin="$(command -v node || true)"
  if [[ -z "$node_bin" ]]; then
    for candidate in /opt/homebrew/bin/node /usr/local/bin/node "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"; do
      if [[ -x "$candidate" ]]; then
        node_bin="$candidate"
        break
      fi
    done
  fi

  if [[ -z "$node_bin" || ! -f "$project_dir/dist/client/index.html" || ! -f "$project_dir/node_modules/vite/bin/vite.js" ]]; then
    print -u2 "The LeaseTrigger build or its local runtime is missing."
    exit 1
  fi

  cd "$project_dir"
  if [[ "${1:-}" != "--no-open" ]]; then
    (
      for attempt in {1..25}; do
        if is_leasetrigger; then
          /usr/bin/open "$url"
          exit
        fi
        /bin/sleep 0.2
      done
    ) &
  fi
  print "LeaseTrigger preview. Keep this window open while you browse."
  exec "$node_bin" node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4187 --strictPort
fi

if [[ "${1:-}" != "--no-open" ]]; then
  /usr/bin/open "$url"
fi
print "$url"
