# Handoff

Newest entry on top. Read this when you pick up the project; add a new entry when you finish a stage.

---

## 2026-12-08 — Reopen expired posts (DEC-37, POST-09)

**Stage:** Branch `feat-reopen-expired-posts`. Follows PR #33.

### Spec
- Owners can reopen a post that expired under the old 7-day rule. Every post
  that expired in production was Mica's; she asked for them back.

### Done
- `reopen` transition (`expired → open`), `POST /api/posts/:id/reopen` (owner
  only, records `post_reopened`), `Volver a publicar` button on the owner's
  expired post. Original date kept, so the post sits where it was in the feed.
- Migration `0011_reopen_expired_posts.sql` reopens every expired post once,
  except when the same owner later posted the same title (a repost).
- Tests: unit (reopen only from expired), new `e2e/reopen-expired.spec.ts`
  (4 tests).
- SRD v0.8.1 (POST-09, §7.3, §10, §12.2), DEC-37, CSV.

### Next owner
`npm run db:migrate:remote`, then `npm run deploy`. On a device: Mica's old
expired posts are back in the feed, minus any she reposted with the same
title. If a repost had a slightly different title, both copies show; withdraw
one.

### Open
- Reopened posts keep their original date ("hace 3 semanas"). If they should
  jump to the top of the feed, that needs a `published_at` column.

---

## 2026-12-08 — Posts never expire (DEC-36)

**Stage:** Merged in PR #33.

### Spec
- Mica's posts from Nov 17–18 vanished after 7 days while the items were
  still available, and she had to repost them. Decision: posts never expire.
  An open post stays until the owner chooses someone, withdraws it, or an
  admin removes it. Same rule for Donación and Pedido.
- Replaces the 2026-12-01 plan (30-day expiry, `Volver a publicar`,
  `Vence pronto` alert), which was never merged.

### Done
- `createPost` stores `expires_at` NULL. `expireOpenPosts`, `shouldExpire`,
  the `expire` transition, the cron call and `/api/jobs/expire-posts` are gone.
  `canTransition` returns false for unknown transition names.
- Migration `0010_posts_never_expire.sql` clears `expires_at` on open posts.
  Posts already `expired` are left alone (`Venció` still shows on them).
- Seed: open posts have no `expires_at`; `post-to-expire` → `post-old-open`.
- Tests: unit (no expire transition; legacy expired → only remove) and e2e
  `posts never expire (DEC-36)` replaces the expiry rule test.
- SRD v0.8 (POST-06, §7.3, §7.5, §9, §10, §11, §12.2), DEC-36, CSV, AGENTS.md.

### Next owner
Run `npm run db:migrate:remote`, then `npm run deploy` (usual order). The
migration alone already stops the old hourly job from expiring today's open
posts, since it only expires posts that have a date. Then check on a device
that an older open post is still in the feed.

### Open
- Feed and search show at most 50 posts with no pagination. With no expiry,
  posts past the 50 newest will drop out of the feed once there are more than
  50 open ones in a district.
- Old posts already `expired` were not reopened. Decide whether owners should
  be able to reopen them.

---

## 2026-11-30 — No dark flash from the menu or Términos (DEC-35)

**Stage:** Branch `fix-no-dark-flash`.

### Spec
- Mica saw a black screen flash on iPhone and desktop around the header menu
  and Términos. Causes found:
  1. "← Volver" on Términos / Privacidad always went to `/entrar`. For a
     signed-in user, `/entrar` showed its loading state on the dark body, then
     reloaded the whole app (`goAfterAuth`), so the screen went dark.
  2. `html` / `body` / `#root` were painted dark ink, so any reload, cold start
     or iOS overscroll showed near-black.
  3. While the menu was open, `AppShell` listened for `mousedown` on
     `document`. On iPhone that makes Safari grey out the whole screen on taps
     (WebKit bug 188362).

### Done
- Cream page base; the dark desk stays only around the phone frame at 431–767px.
- `-webkit-tap-highlight-color: transparent` on `html`.
- Menu outside tap closes through `.app-shell__menu-backdrop`; Escape unchanged.
  A tap outside the open menu now only closes it (it no longer also opens what
  was under the tap).
- New `src/components/LegalBackLink.tsx`: history back, fallback `/entrar`.
- e2e `e2e/no-dark-flash.spec.ts` (7 tests; 5 fail on the old code).

### Next owner
Check on a real iPhone (home-screen app) and on desktop: open and close the
menu, Términos → Volver, Privacidad → Volver. Done means seen on a device.

---

## 2026-11-18 — README for reviewers and portfolio

**Stage:** Branch `docs-readme-delivery`.

### Spec
- Rewrite root `README.md` (~80 lines) for a client-style reviewer and portfolio:
  live pitch (Donación / Pedido), E-01 + 60% Phase 0 bar, Phase 0 live
  status, 15-minute review doc list, how it was built, Quick start + Scripts.

### Done
- README rewritten from docs only; no admin URL; no personal data.

### Next owner
Phase 0 testing; M10 when ready.

---

## 2026-11-18 — Donación / Pedido copy + Publica UI polish (DEC-34)

**Stage:** Branch `copy-donacion-ui-polish`.

### Spec
- DEC-34: visible `Donación` / `Pedido` (internal types stay `regalo` / `pido`);
  status gender on donaciones. Exact landing / search / legal / invite / photo
  validation strings from Phase 0 testing.
- Publica form: Source Serif on controls, Volver button, custom photo picker,
  prohibited-box spacing; Pedido empty-card speech-bubble icon; select chevron.

### Done
- Docs + copy + UI + e2e; NOTIF-02/03 marked **built** (iPhone home-screen
  Nuevo interesado verified 2026-11-18; Android / Te eligieron still Phase 0 §6).

### Next owner
Phase 0 launch ops; M10 when ready.

---

## 2026-11-18 — Web push send (NOTIF-02/03 / DEC-33)

**Stage:** Branch `notif-push-send`.

### Spec
- NOTIF-02/03 were marked built but **never sent** push (`notifyUser` deferred
  encryption; nudge inbox-only). Soft ask must be from a tap; do not mark
  offered before the config check.
- DEC-33: `@block65/webcrypto-web-push@2.0.0`; soft ask `Activar avisos`;
  Perfil row for later enable; leave CSV **partial** until real-phone check.

### Done
- Docs + send path + soft ask + Perfil + unit/e2e. Verified on iPhone
  home-screen (Nuevo interesado); Android and Te eligieron still Phase 0 §6.

### Next owner
M10 / Wrangler 4; finish remaining push checks in Phase 0 step 6.

---

## 2026-11-18 — Show whole photos (DEC-32)

**Stage:** Branch `fix-photo-crop`.

### Spec
- DEC-32: feed thumbnails and post-detail photos use `object-fit: contain`
  (never crop). Same rule anywhere `.feed-card__img` / `.post-detail__photos`
  is used. Public page unchanged.

### Done
- Docs DEC-32; CSS tokens only; Playwright object-fit check; before/after at 375px.

### Next owner
Phase 0 testing feedback; M10 when ready. Wrangler 4 after launch.

---

## 2026-11-17 — Phase 0 deployed

Deployed to production at 10:08pm Lima time. Admin account set up and first invite code created.

---

## 2026-11-17 — Fix assets routing (launch blocker)

**Stage:** Branch `fix-assets-routing`.

### Spec
- Wrangler 3.99 ignores `run_worker_first` (needs 4.20+). With
  `not_found_handling = "single-page-application"`, navigations to `/api/*`
  and `/p/*` got `index.html` instead of the Worker.
- Fix: `[assets] not_found_handling = "none"` and `html_handling = "none"`;
  drop `run_worker_first`. Worker catch-all serves file assets and falls
  back to `index.html` for app routes (without `html_handling = "none"`,
  ASSETS 307s `/entrar` → `/`).
- **After launch:** upgrade to Wrangler 4 (then `run_worker_first` is an option again if useful).

### Done
- `wrangler.toml` + catch-all; browser e2e for `/api/auth/google/start`,
  `/api/auth/google`, `/p/{id}`, `/app`, `/entrar`.

### Next owner
Phase 0 launch ops, then M10. Wrangler 4 upgrade after launch.

---

## 2026-11-17 — Busca type tags (SRD v0.7.2 / SRCH-01)

**Stage:** Branch `search-type-label`.

### Spec
- SRCH-01: Busca result cards show small `Regalo` / `Pido` tags; Inicio unchanged.
- Seed: rewrite `post-at-cap` and `post-nudge-ready` descriptions (no “interesados” copy).

### Done
- Docs v0.7.2; SearchPage + styles + copy; seed; browser e2e.

### Next owner
Phase 0 launch ops, then M10.

---

## 2026-11-17 — Landing CTAs + brand home (SRD v0.7.1 / LAND-01 / NAV-03)

**Stage:** Branch `landing-ctas`.

### Spec
- LAND-01: `Regístrate con Google` + `¿Ya tienes cuenta? Inicia sesión`; stub `Continuar (prueba local)`; headline comma.
- NAV-03: Barrio wordmark → `/app` (`Barrio, ir a Inicio`).

### Done
- Docs v0.7.1; copy + EntrarPage + AppShell; browser e2e; screenshots `captures/landing-ctas/`.

### Next owner
Phase 0 launch ops, then M10.

---

## 2026-11-17 — Invite share (SRD v0.7 / AUTH-05)

**Stage:** Branch `invite-share` — neighbors can share the building invite via WhatsApp from the ☰ menu.

### Spec
- AUTH-05: `Invitar a alguien` → `wa.me` with fixed copy + `/entrar?codigo={CODE}` (or `/entrar` if invites off).
- Active code only for signed-in users; hide item if invites required and no active code.
- `/entrar?codigo=` pre-fills `/invitar`; no per-person codes, no tracking.

### Done
- Docs v0.7; share API + menu link; Enterar stash + InvitePage prefill; browser e2e.

### Next owner
Phase 0 launch ops (`phase0-launch.md`), then M10.

---

## 2026-11-17 — Prod bootstrap + district-only (SRD v0.6.2 / DEC-30 / DEC-31)

**Stage:** Branch `prod-bootstrap` — reference data, admin invite bootstrap, drop barrio, `email_verified` for admin.

### Spec
- Migration `0008` inserts **Barranco only** (`INSERT OR IGNORE`); no Torres Paz seed.
- AUTH-02 / AUTH-04: `ADMIN_EMAILS` + Google `email_verified` for invite bypass and admin.
- **DEC-31** replaces DEC-29: V1 district only; cards show district name; no barrio picker.
- Keep `neighborhoods` table/columns unused; do not delete migrations.
- **OQ-13 closed** (barrios; brief sometimes called this OQ-12 — CI pin remains OQ-12).
- **OQ-14:** districts beyond Barranco.

### Done in this stage
- Migration `0008_reference_districts.sql` (Barranco only); seed without neighborhoods.
- `mustEnterInviteCode` + unit tests; Google callback uses it.
- Launch checklist: admin → create invite → share.
- Migration `0009_email_verified.sql`; `identityFromGoogleUserinfo` + `isAdminEmail(..., emailVerified)`.
- Removed barrio from onboarding, Perfil, cards, seed; `placeLabel` = district name.
- Docs: SRD v0.6.2, DEC-31, CSV, OQ-13 resolved.

### Next owner
Mica: `db:migrate:remote`, deploy, sign in as verified ADMIN_EMAILS, create invite in `/admin`, then share.

---

## 2026-11-17 — Feed cards / no categories / barrio (SRD v0.6)

**Stage:** Branch `ui-feed-cards` — docs + implementation.

### Done
- **DEC-28 / DEC-29 / LAND-01 / ADMIN-05 (partial):** categories removed from UI; `neighborhoods` + Torres Paz seed; optional barrio on onboarding/perfil; feed cards (photo, title, barrio/district, first name, `hace…`); no Perfil → `/admin`; landing copy updated.
- Migration `0007_neighborhoods.sql`; posts store category default `Otros`.
- Tests: `formatPostAge` unit; browser e2e feed cards + no admin link; full suite 54 unit + 27 e2e green.
- Screenshots: `captures/ui-feed-cards/{375,1280}/` (entrar, feed, perfil).

### Open
- ~~OQ-13 barrios~~ → closed by DEC-31 on `prod-bootstrap`.
- Phase 0 launch ops; then M10.

---

## 2026-11-17 — E-01 WhatsApp-group baseline (evidence)

**Evidence:** [`SRD.md`](./SRD.md) §2.4 **E-01** — building WhatsApp group answered 1 of 3 posts (~33%); one same-day doorstep handoff; staff not in the group. Risks/OQs updated: R-01, R-05, **OQ-11**.

### Comparison seed (track in Phase 0)
When seeding Barrio for launch, include counterparts of the E-01 items and **check whether they find takers** (and how the handoff compares to the group):
- **3 plushies (one post)**
- **Pikachu + lunchbox** (or separate Pikachu / lonchera posts — already in local seed photos)

Also note the third E-01 post (**kids ice-cream maker**) if a similar item is available to seed. Goal: compare group baseline vs Barrio response rate and friction (see OQ-11).

### Next owner
Still Phase 0 launch ops first (`phase0-launch.md`). Before invite goes out: ask building staff about Google accounts (R-05 / H4).

---

## 2026-11-17 — Recover UI merged onto main (NAV / Busca / landing / Source Serif 4)

**Stage:** Branch `recover/ui-nov16` brings Nov 16 UI recover work up to date with `main` (M8/M9/launch + Valere docs). Phase 0 still **not** live.

### Done in this stage
- **DEC-25–27 / SRD v0.5:** Source Serif 4 for all text; keyword search in V1; desktop sidebar from 768px.
- **NAV-01 / NAV-02:** Header ☰ menu (Términos, Privacidad, Salir); bottom tabs &lt;768px, left sidebar ≥768px.
- **SRCH-01:** `GET /api/search?q=` (signed-in, own district, max 50, no WhatsApp in payload).
- **LAND-01:** `/entrar` hero landing.
- Seed: M8 e2e fixtures **plus** real photo posts (`scripts/seed-photos/`).
- Fonts: self-hosted Source Serif 4 WOFF2; EB Garamond / Work Sans / Google Fonts links removed.
- Browser Playwright for NAV-01/02 (375/768/1280) + API tests for SRCH-01; full suite 25 green.
- Screenshots: `captures/recover-ui/{375,1280}/` (entrar, feed, busca, menu-open, post-detail).

### Landing colors vs Parkside
| Token | Mapping |
|---|---|
| `--landing-paper` | `--color-surface` |
| `--landing-ink` | `--color-ink` |
| `--landing-muted` | `--color-ink-muted` |
| `--landing-accent` | `--color-primary` |
| `--landing-olive` | `--color-olive` |
| `--landing-flush` (#c45c48) | **no close Parkside match** (kept barrio-only) |
| `--landing-sky` (#6f6280) | **no close Parkside match** (kept barrio-only) |

### Real vs mocked / stubbed
Same as prior entry: stub auth local-only; WhatsApp self-declared; admin still in-app `/admin`.

### What the next owner does first
1. Review PR screenshots at 375 and 1280.
2. Phase 0 launch ops (`docs/phase0-launch.md`): secrets, `db:migrate:remote`, deploy, Google redirect URI.
3. Then M10 admin portal split.

---

## 2026-11-17 — Docs convention + ready for Phase 0 launch ops

**Stage:** M0–M9 and launch-config are on `main`. Phase 0 is **not** live. Next product work for an agent is **ops support for Phase 0 launch**, then **M10 admin portal split** before Phase 1.

### Done
- Core product loop (Regalo / Pido → respond → choose → WhatsApp → Entregado), feed, profile, notifications, public `/p/{id}`, reports, in-app admin at `/admin`, Parkside tokens/fonts (M9).
- M8: `ADMIN_EMAILS` as secret (not in `wrangler.toml`), CORS locked to `APP_BASE_URL`, core-loop + authz API e2e.
- Launch config: production `ENVIRONMENT` / `APP_BASE_URL=https://barrio.mica-ea3.workers.dev`, real D1 `database_id`, `npm run db:migrate:remote`, stub auth forced off in production.
- Docs restructured to Valere layout (`docs/SRD.md`, `decisions.md`, `assumptions-and-questions.md`, `feature-prioritization.csv`, this file).

### Real vs mocked / stubbed
| Area | Reality |
|---|---|
| Google OAuth | Real code path; production needs secrets + consent screen. Local/CI uses **`DEV_STUB_AUTH`** (`Continuar` on `/entrar`) — **always off** when `ENVIRONMENT=production`. |
| WhatsApp numbers | **Self-declared**, format-validated only (PROF-02). **Not verified** (DEC-09). |
| WhatsApp handoff | Real `wa.me` deep links; conversation stays in WhatsApp (no in-app chat). |
| Web push | Subscriptions + SW UI existed; **send was missing until notif-push-send** (DEC-33). Inbox always works without VAPID. |
| Admin | Real `/admin` in the end-user app (Phase 0). Separate Access-protected portal is **M10 (not built)**. |
| Photos | Real R2 binding in config; production bucket/migrate/deploy still ops. |
| Production deploy | Config filled; **secrets, remote migrate, and deploy not done yet**. |

### Not tested / gaps
- Browser e2e for NAV added later the same day (see entry above). Core loop remains API-level Playwright.
- No real-device check of fonts / 3s-on-4G feed yet (launch checklist).
- M10 Access JWT / boundary / admin smoke tests do not exist yet.

### Known issues / open
- See [`assumptions-and-questions.md`](./assumptions-and-questions.md) (especially R-01 WhatsApp-group competitor, OQ-04 domain/OAuth, OQ-03 R2 payment method).
- Phone verification deferred to Phase 1 gate (OQ-06).

### What the next owner does first
1. Follow [`phase0-launch.md`](./phase0-launch.md): `wrangler secret put` (`SESSION_SECRET`, `GOOGLE_CLIENT_*`, `ADMIN_EMAILS`), `npm run db:migrate:remote`, `npm run deploy`, Google redirect URI for `https://barrio.mica-ea3.workers.dev/api/auth/google/callback`.
2. Do **not** set `DEV_STUB_AUTH` in production.
3. After go-live seeding/ops, only then start **M10** from [`cursor-prompts.md`](./cursor-prompts.md) / [`m10-admin-portal-setup.md`](./m10-admin-portal-setup.md).
4. Source of truth for requirements: [`SRD.md`](./SRD.md). Agent rules: [`../AGENTS.md`](../AGENTS.md). Feature status: [`feature-prioritization.csv`](./feature-prioritization.csv).

---

## 2026-10-19 — Early brief handoff (historical)

Earlier handoff lived in `barrio-handoff.md` (clickable prototype era; Presto still in play; phone verification assumed). Superseded by the SRD and the entry above. Kept only as history pointer — do not build from it.
