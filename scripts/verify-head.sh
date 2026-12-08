#!/bin/bash
# Runs the test suite and typecheck on exactly what HEAD contains, in a throwaway worktree —
# the working tree may hold other authors' in-progress files that must not mask a broken commit.
set -u
repo=$(git rev-parse --show-toplevel)
dir=$(mktemp -d)/head
git -C "$repo" worktree add -q "$dir" HEAD
ln -s "$repo/node_modules" "$dir/node_modules"
cd "$dir"
out=$(npx vitest run 2>&1 | grep -E "Test Files|Tests |FAIL")
echo "$out"
errs=$(npx tsc -b 2>&1 | grep -c "error TS")
echo "tsc errors: $errs"
cd "$repo" && git worktree remove --force "$dir"
# a green HEAD becomes what the dev server shows (the user's phone): it serves ../open-chess-live,
# never this working tree, where other authors' half-written files would break the app
live="$repo/../open-chess-live"
if [ "$errs" = 0 ] && ! grep -q FAIL <<<"$out" && [ -d "$live" ]; then
  git -C "$live" checkout -q --detach "$(git -C "$repo" rev-parse HEAD)" && echo "live: $(git -C "$live" log --oneline -1)"
fi
