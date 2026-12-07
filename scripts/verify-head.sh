#!/bin/bash
# Runs the test suite and typecheck on exactly what HEAD contains, in a throwaway worktree —
# the working tree may hold other authors' in-progress files that must not mask a broken commit.
set -u
repo=$(git rev-parse --show-toplevel)
dir=$(mktemp -d)/head
git -C "$repo" worktree add -q "$dir" HEAD
ln -s "$repo/node_modules" "$dir/node_modules"
cd "$dir"
npx vitest run 2>&1 | grep -E "Test Files|Tests |FAIL"
errs=$(npx tsc -b 2>&1 | grep -c "error TS")
echo "tsc errors: $errs"
cd "$repo" && git worktree remove --force "$dir"
