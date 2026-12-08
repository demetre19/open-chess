#!/bin/bash
# Integrates finished lesson authors: re-checks every module (all must print OK — any failure
# aborts before anything is staged), rebuilds the overlays from HEAD plus just these authors'
# fragments, commits, verifies HEAD in a clean worktree, pushes.
#   scripts/integrate.sh "commit subject" stem1:dir stem2:dir ...   (dir = systems|tracks|.)
set -euo pipefail
subject="$1"; shift
stems=(); files=()
for spec in "$@"; do
  stem="${spec%%:*}"; dir="${spec##*:}"
  file="src/features/lessons/${dir}/${stem}.ts"; [ "$dir" = "." ] && file="src/features/lessons/${stem}.ts"
  sysflag=""; [ "$dir" = "systems" ] && sysflag="--system $stem"
  out=$(npx vite-node scripts/check-lessons.mts "$file" $sysflag 2>&1 || true)
  if ! grep -q "^OK:" <<<"$out"; then echo "CHECK FAILED: $file"; tail -15 <<<"$out"; exit 1; fi
  echo "$(grep '^OK:' <<<"$out")  ← $stem"
  stems+=("$stem"); files+=("$file" content-staging/"$stem".*.json)
done
git checkout src/i18n/content/
node scripts/merge-content-overlays.mjs --only "$(IFS=,; echo "${stems[*]}")" | head -1
# the merge only adds: drop translations of steps that no longer exist
lessonFiles=$(printf "%s\n" "${files[@]}" | grep "\.ts$" | paste -sd, -)
npx vite-node scripts/prune-content-overlays.mts --files "$lessonFiles" | grep -v ": 0 stale" || true
git add "${files[@]}" src/i18n/content/
git commit -q -m "$subject"
scripts/verify-head.sh | tee /tmp/verify-head.out
grep -q "tsc errors: 0" /tmp/verify-head.out && ! grep -q "FAIL" /tmp/verify-head.out || { echo "HEAD VERIFY FAILED"; exit 1; }
git push -q origin main && echo pushed
