# Keeping your progress everywhere — sync audit

**Problem.** XP, lesson progress, mistakes and spaced-review schedules live in the browser's IndexedDB. That store is **per device and per address**: the phone, the Mac, `localhost:5173` and `100.118.38.3:5173` each have their own separate memory. On a plain-`http` address the browser also treats it as *best-effort* — it may clear it under storage pressure, and `navigator.storage.persist()` (which the app already calls) is refused outside a secure (`https`) context. That is why progress looked "erased": it was a different, empty store.

## Options compared

| Option | Open from anywhere | Security | Simplicity for you | Status in this repo |
|---|---|---|---|---|
| **Supabase sync (email magic link or Google sign-in)** | ✅ any device, any browser | ✅ row-level security: each account sees only its own rows; the public key is safe by design | One-time: create a free project, paste 2 values | **Already built and tested** (`src/sync/`, `supabase/migrations/*.sql`): push/pull, newest-edit-wins merge, sign-in UI in Profile. Only unconfigured. |
| GitHub private Gist | ✅ | ⚠️ a GitHub token with gist scope stored in the browser — a leaked token exposes all your gists | Create a fine-grained token, paste it | Not built; whole-file sync, no per-row merge (two devices overwrite each other) |
| Google Drive app folder | ✅ | ✅ OAuth, app-private folder | Needs a Google Cloud OAuth client registered | Not built |
| Backup file (export / import) | ⚠️ manual, by moving a file | ✅ nothing leaves your device | Tap Export, open the file on the other device | **Built**: Profile → Backup |
| Self-hosted server | ✅ | depends on you | Most work: a server to run and secure | Not built |

## Recommendation

1. **Supabase sync** — it is the only option that is secure, per-row merging (phone and Mac can both play and nothing is overwritten), and already finished. Free tier is far beyond what one person's training history needs.
2. **Serve the dev app over HTTPS through Tailscale** (`tailscale serve`), giving a stable `https://macbook-pro.<tailnet>.ts.net` address: a secure context makes the browser store persistent (no silent eviction), lets the app install as a PWA, and gives sign-in links a stable address to return to. Nothing becomes public — only devices on your tailnet can reach it.
3. Keep **Backup export** as the belt-and-braces copy.

## What only you can do (named prerequisites)

- **Supabase:** create a free project at supabase.com, then either paste me its *Project URL* and *anon public key*, or give me a Supabase access token so I apply the three migrations and configure it myself.
- **Tailscale HTTPS:** enable *MagicDNS* and *HTTPS certificates* in the Tailscale admin console (DNS page) — one switch each.

Once those exist: I set `.env`, apply `supabase/migrations`, add the https address as an allowed redirect, verify sign-in, push from one device and pull on another, and commit.
