#!/usr/bin/env bash
# Run the AI-vs-AI balance tournament for all three matchups in parallel and summarise it.
#
#   playtest/balance/run.sh <tag>            # results in playtest/balance/results/<tag>/
#   SEEDS=3 MAPS=vales playtest/balance/run.sh quick
#
# Any MAPS / STYLES / SEEDS / DIFFICULTY / MAX / PATCH / MAPPATCH / MATCHES given in the
# environment are passed on and recorded in meta.json with the tested commit.
set -euo pipefail
cd "$(dirname "$0")/../.."
tag="${1:?usage: run.sh <tag>}"
out="playtest/balance/results/$tag"
mkdir -p "$out"
commit="$(git rev-parse --short HEAD)"
if [ -n "$(git status --porcelain -- src)" ]; then commit="$commit+dirty"; fi
export COMMIT="$commit"
matches="${MATCHES:-crown-wild crown-myr wild-myr}"
cat > "$out/meta.json" <<JSON
{"tag": "$tag", "commit": "$commit", "date": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
 "matches": "$matches", "maps": "${MAPS:-vales,river,highland}", "styles": "${STYLES:-balanced,raider,expander,warden}",
 "seeds": "${SEEDS:-3,4,5}", "difficulty": "${DIFFICULTY:-hard}", "maxMinutes": ${MAX:-35},
 "seats": "both (every game is played twice, factions swapped between the two starts)",
 "patch": $(printf '%s' "${PATCH:-null}" | python3 -c 'import json,sys; s=sys.stdin.read(); print(json.dumps(None if s=="null" else s))'),
 "mappatch": $(printf '%s' "${MAPPATCH:-null}" | python3 -c 'import json,sys; s=sys.stdin.read(); print(json.dumps(None if s=="null" else s))')}
JSON
pids=()
for m in $matches; do
  MATCH="$m" OUT="$out/$m.jsonl" npx vite-node playtest/balance/match.ts > "$out/$m.err" 2>&1 &
  pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
python3 playtest/balance/summarize.py "$out" --econ > "$out/summary.md"
cat "$out/summary.md"
