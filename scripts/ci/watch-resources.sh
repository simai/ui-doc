# Sourced by the build steps of .github/workflows/quality.yml (Linux, bash).
#
# Prints the free memory and disk every minute until the step ends, so that a
# build the runner kills names its cause in the log. `resources "<label>"`
# prints the same line at a chosen moment. Temporary files, among them
# Docara's spool of page records, go to the runner's work disk: /tmp may be
# held in memory.
export TMPDIR="${RUNNER_TEMP:?}"

resources() {
  local memory disk largest
  memory="$(free -m | awk '/^Mem:/ {m = "memory " $7 " MB available of " $2} /^Swap:/ {s = ", swap " $3 " MB used of " $2} END {print m s}')" || memory='memory unknown'
  disk="$(df -Pm "$GITHUB_WORKSPACE" "$TMPDIR" | awk 'NR > 1 && !seen[$6]++ {printf ", disk %s %d MB free of %d", $6, $4, $2}')" || disk=', disk unknown'
  largest="$(ps -eo rss=,args= --sort=-rss | awk 'NR == 1 {rss = $1; $1 = ""; printf ", largest process %d MB:%s", rss / 1024, substr($0, 1, 80)}')" || largest=''
  echo "[resources $(date -u +%H:%M:%S)] $1: $memory$disk$largest"
}

(
  set +e
  # The watcher must not run the step's EXIT trap.
  trap - EXIT
  while sleep 60; do resources 'running'; done
) &
RESOURCE_WATCHER=$!

finish_resources() {
  local status=$?
  set +e
  kill "$RESOURCE_WATCHER" 2>/dev/null
  if [ "$status" -ne 0 ]; then
    resources "failed with exit code $status"
    sudo -n dmesg -T 2>/dev/null | grep -iE 'out of memory|oom|killed process|no space' | tail -n 20
    sudo -n journalctl --no-pager -n 20 -u earlyoom -u systemd-oomd 2>/dev/null
  fi
  exit "$status"
}
trap finish_resources EXIT
# A termination signal ends the step through the same report.
trap 'exit 143' TERM
