# Barrio: Solution Requirements Document (SRD)

**Version:** v0.8.1 | **Date:** December 8, 2026 | **Status:** M0 to M9 built; NOTIF push send verified on iPhone (home screen). Phase 0 not launched. Next: Phase 0 launch ops, then M10 before Phase 1 (section 13)
**Owner:** Micaela (Mica) Blondet, product | **Builders:** Mica + coding agents (Cursor)
**Source of truth:** this file (`docs/SRD.md`) in the repo. Any hosted copy (Claude Doc, Google Doc) is an export. Companion docs: `docs/README.md`.
**Adapted from:** the Valere SRD template, trimmed for a solo, agent-built side project.

---

## 0. How to read this document (humans and agents)

- Every requirement has a stable ID (e.g. `RESP-05`). Work and test by ID: "implement RESP-01 to RESP-05".
- **P0** = needed for Phase 0 launch. **P1** = include in V1 if time allows, can ship after P0. Nothing outside this file gets built (see section 5, Non-goals).
- Each requirement has acceptance criteria in Given/When/Then form or a single testable statement. A requirement is **done** only when its criteria pass in an automated test (see section 12).
- If something is ambiguous or missing, **stop and add it to [`docs/assumptions-and-questions.md`](./assumptions-and-questions.md)**. Do not guess.
- UI copy is Spanish (Peru, informal "tú"). This document is English. Spanish strings are in `code font`.
- Rules specific to coding agents live in `AGENTS.md`. Human setup: `docs/m0-setup.md` (base) and `docs/m10-admin-portal-setup.md` (admin portal). Launch ops: `docs/phase0-launch.md`. Ready-to-paste prompts for the next slices: `docs/cursor-prompts.md`. Architecture decisions: `docs/adr/`.
- **Admin, now and later:** in Phase 0 the admin screen lives at `/admin` inside the end-user app (as built). Before Phase 1, M10 moves it to a **separate app on its own URL** (DEC-21, DEC-22). Requirements say which state they describe.

### Change log
| Version | Date | Change |
|---|---|---|
| v0.1 | 2026-11-10 | First draft from the product brief and the decision session (see [`docs/decisions.md`](./decisions.md)) |
| v0.2 | 2026-11-10 | Resolved OQ-01, OQ-02, OQ-05 (DEC-17 to DEC-19); Pido photo confirmed optional (DEC-20); visual identity now comes from the Parkside design system (section 11); M0 exit criteria and launch checklist updated |
| v0.3 | 2026-11-16 | **Reconciled with the code as built (M0 to M7).** Admin moves to a separate app on its own URL before Phase 1 (DEC-21, DEC-22), as a second Worker in the same package (no monorepo restructure). New slices: M8 pre-launch hardening (AUTH-04 revised, SAFE-05), M9 Parkside restyle (token mapping in 11.3, light theme only, DEC-23), M10 admin portal split (ADMIN-04 to ADMIN-06). Real names used: Worker `barrio`, `APP_BASE_URL`, `/api/auth/google/callback`. R-09, R-10, OQ-10 added; OQ-04 widened; launch checklist and Phase 1 gate updated. Added `docs/adr/0001-separate-admin-portal.md`, `docs/m10-admin-portal-setup.md`, `docs/cursor-prompts.md`, `design/parkside.tokens.json` |
| v0.4 | 2026-11-17 | **Valere docs convention (DEC-24).** `SPEC.md` moved to `docs/SRD.md`; decision log → `docs/decisions.md`; risks and open questions → `docs/assumptions-and-questions.md`; added `docs/handoff.md`, `docs/feature-prioritization.csv` and `docs/README.md`. M8 and M9 marked Done in section 13. |
| v0.5 | 2026-11-17 | **App shell, search, landing, fonts (DEC-25 to DEC-27).** New §8.10: NAV-01 header menu, NAV-02 responsive shell, SRCH-01 keyword search, LAND-01 `/entrar` hero. Non-goal search wording narrowed; Devices adds desktop; §11.3 fonts → Source Serif 4 for all text (Parkside color/spacing/radius unchanged). |
| v0.5.1 | 2026-11-17 | **Evidence E-01** (building WhatsApp group baseline): new §2.4; R-01/R-05 updated; OQ-11 added. |
| v0.6 | 2026-11-17 | **Feed cards, no categories, barrio, landing copy (DEC-28, DEC-29).** Retire POST-08 (ID kept). POST-01–04 and PUB-01: no category in UI; feed card = photo, title, barrio (else district), first name, `hace…` age. New `neighborhoods` table; optional barrio on profile; posts copy it at create. PUB-01 keeps district only. ADMIN-05: Perfil has no `/admin` link (portal is M10). LAND-01 headline + lede + section title updated; WhatsApp note removed from landing. OQ-13: which Barranco barrios before Phase 1. |
| v0.6.1 | 2026-11-17 | **Prod bootstrap (DEC-30).** Migration seeds reference district Barranco (`INSERT OR IGNORE`). AUTH-02: emails in `ADMIN_EMAILS` skip the invite gate so the first admin can sign up and create codes in `/admin`. Launch checklist: migrate → deploy → admin signs in → create invite → then share. OQ-14: districts beyond Barranco before Phase 1. |
| v0.6.2 | 2026-11-17 | **District only (DEC-31 replaces DEC-29).** Drop barrio from onboarding, Perfil, feed cards and seed; cards show district name. Keep `neighborhoods` table/columns unused. Migration `0008` inserts only Barranco. OQ-13 closed. Google `email_verified` required for admin / invite bypass (AUTH-04 / AUTH-02). |
| v0.7 | 2026-11-17 | **AUTH-05 invite share.** Signed-in ☰ menu: `Invitar a alguien` opens WhatsApp (`wa.me`) with a fixed prefilled message and `{APP_BASE_URL}/entrar?codigo={CODE}` (or `/entrar` when invites are off). Active code only for signed-in users; hide the item if invites are required and no active code. `/entrar?codigo=` pre-fills the invite step. No per-person codes, no tracking. |
| v0.7.1 | 2026-11-17 | **Landing CTAs + brand home (LAND-01, NAV-03).** When Google is configured: primary `Regístrate con Google`, secondary text link `¿Ya tienes cuenta? Inicia sesión` (same Google start; keep `?codigo=` and return path). Stub auth label `Continuar (prueba local)`. Headline comma: `Lo que sobra en una casa o depa, le falta a otro`. NAV-03: `Barrio` wordmark links to `/app`, aria `Barrio, ir a Inicio`. |
| v0.7.2 | 2026-11-17 | **Busca type tags (SRCH-01).** Each Busca result card shows a small `Regalo` or `Pido` tag (post type). Inicio feed cards stay unchanged (tabs already name the type). |
| v0.7.3 | 2026-11-18 | **Visible labels Donación / Pedido (DEC-34).** UI and quoted labels use `Donación` / `Pedido` (tabs `Donaciones` / `Pedidos`); status gender agrees on donaciones. Internal type values stay `regalo` / `pido`. LAND-01 section title → `Una lista de donaciones`. |
| v0.8 | 2026-12-08 | **Posts never expire (DEC-36).** POST-06 rewritten: an open post stays open until the owner chooses someone, withdraws it, or an admin removes it. `open → expired` removed from §7.3; expiry job and `/api/jobs/expire-posts` removed; new posts store `expires_at` NULL; migration `0010` clears it on open posts. `expired` stays only as a legacy status on old posts. `post_expired` no longer recorded. Applies to Donación and Pedido. |
| v0.8.1 | 2026-12-08 | **Reopen expired posts (DEC-37).** New **POST-09**: the owner reopens an expired post with `Volver a publicar` (`expired → open`, event `post_reopened`). Migration `0011` reopens posts that expired under the old 7-day rule once, skipping any the owner later reposted with the same title. |

---

## 1. Summary

**Barrio** is a free-giving app for neighbors in Peru, modelled on the US "Buy Nothing" idea. Neighbors **give** things (**Donación**, internal type `regalo`) or **ask** for things (**Pedido**, internal type `pido`). Nothing is sold. When a giver and a receiver are matched, they coordinate pickup on **WhatsApp**, not in an in-app chat.

**V1 is a thin, working, Spanish-only mobile web app (PWA)** with real accounts, real posts and real handoffs, launched in two phases:

- **Phase 0:** inside Mica's own 32-apartment building in Barranco (neighbors and building staff such as concierges and cleaning staff), 3 weeks.
- **Phase 1:** all of Barranco, 4 to 6 weeks, only if Phase 0 passes its gate.

The goal of V1 is **learning**, not scale: does the give/ask loop actually happen between real neighbors, and does it happen *because of* Barrio?

---

## 2. Problem, hypotheses and evidence status

### 2.1 Problem (hypothesis, not yet validated)
People have usable things they would give away and neighbors who need those things, but finding each other is clumsy. Today this happens in building or neighborhood WhatsApp groups and social media groups, where posts get buried, have no status ("is this still available?"), and carry no history.

### 2.2 Alternatives people use today
- Building / neighborhood WhatsApp groups (free, familiar, unstructured). **This is the strongest competitor and it exists inside the Phase 0 beachhead.**
- Facebook groups and marketplaces (mostly selling, not giving).
- Throwing away, or giving to family and friends.
- No Buy Nothing equivalent in Peru was confirmed in earlier research (see the product brief).

### 2.3 Riskiest assumptions (what V1 must test)
| ID | Assumption | How V1 tests it | Evidence needed |
|---|---|---|---|
| H1 | Neighbors will post items to give away, in an app, to people they barely know | Posts per week in Phase 0 | 3+ completed handoffs/week by week 3 |
| H2 | Requests (Pido) get answered fast enough to feel useful | 48h response rate | 60%+ of posts get a response within 48h |
| H3 | Barrio adds something a building WhatsApp group does not (status, structure, reach beyond the building) | Post-handoff micro-survey (DISC-01) plus conversations with users | A meaningful share of handoffs say "I wouldn't have done it via the group" |
| H4 | Building staff will participate | Account count includes staff | At least some staff accounts and a handoff involving staff |
| H5 | The WhatsApp-share loop pulls neighbors from district groups into Barrio | Public page views and sign-ups from shared links (Phase 1) | Sign-ups attributable to shared links |

Baseline qualitative evidence from the building WhatsApp group is in **§2.4 (E-01)**. Phase 0 remains a discovery period: talk to users, do not only read dashboards.

### 2.4 Evidence log

| ID | Date | Source | What happened | What it suggests |
|---|---|---|---|---|
| E-01 | 2026-11 | Building WhatsApp group; manual test by Mica | **3 posts:** (1) 3 plushies; (2) Pikachu + lunchbox; (3) kids ice-cream maker. **1 of 3 answered (33%)**; first reply after ~**3 hours**, from a neighbor. **Handoff:** item left outside Mica's door; neighbor picked it up and confirmed by message the **same day**; no further coordination needed. **2 posts got no reply.** Building **staff are not in the WhatsApp group.** | **Small sample (3 posts, one day): directional only.** The group already completes some giveaways with very low friction (doorstep / first-come). Reply rate in this sample is well below Barrio's Phase 0 guardrail of **60%+** posts with a response in 48h — that 60%+ bar is what Barrio must beat to feel useful next to the group. Staff absence from the group is a reach gap Barrio can close (see H4, R-05). |

---

## 3. Vision, north star, strategic principles

**Vision:** a neighborhood where giving something away is as easy as sending a WhatsApp message, and nothing useful gets thrown away.

**North star metric:** **Completed handoffs per week (CH/wk).** A handoff is complete when the giver taps **Entregado** (see HAND-03).

**Guardrails:** share of posts with at least one response within 48 hours; median time to create a post on mobile; share of handoffs with the receiver's optional "Lo recibí" confirmation (measures inflation).

**Principles:**
1. **Neighbor-first and low friction.** Posting should take under ~90 seconds.
2. **WhatsApp is the conversation layer.** Barrio matches, WhatsApp talks.
3. **Privacy by default.** WhatsApp numbers are revealed only to the two people in a handoff, only after a choice is made.
4. **Small and honest.** One district, two post types, no growth hacks beyond the WhatsApp share button.

---

## 4. Users

| User | Who | What they need |
|---|---|---|
| **Giver** | A neighbor with something to give | Post quickly, pick the right recipient, hand over, mark done |
| **Asker** | A neighbor who needs something | Post a Pido, compare offers, pick one |
| **Building staff** | Concierges, cleaning staff and others who work in the building; counted as users | Same flows as neighbors. Simple, large-text, low-literacy-friendly UI |
| **Admin** | Mica (optionally one trusted co-admin) | Review reports, remove posts, manage invite codes, read metrics. Phase 0: `/admin` in the end-user app. From M10: the **admin portal**, a separate app on its own URL (DEC-21) |

Neighbors and staff are the same account type in the product. Nothing in the data model distinguishes them (see [`docs/assumptions-and-questions.md`](./assumptions-and-questions.md), OQ-09 if you later want to segment).

---

## 5. Scope

### 5.1 In scope (V1)
Google sign-in; building invite code (Phase 0) with **share from the ☰ menu** (AUTH-05); profile with a self-declared WhatsApp number and **district** (DEC-31; no barrio); Donación and Pedido posts with photos (types `regalo` / `pido`); feed (Donaciones / Pedidos, no category chips); **keyword search** (SRCH-01); responses ("Me interesa" / "Yo tengo", max 7); choose a response; WhatsApp handoff; "Entregado" and optional "Lo recibí"; web push + in-app inbox notifications; public read-only post pages with a "Compartir en WhatsApp" button; report button, prohibited-items list, public-pickup tip; simple admin (reports, post removal, invite codes, metrics; at `/admin` in Phase 0 with **no Profile link**, a **separate admin portal on its own URL** from M10); minimal analytics; Terms and Privacy pages; **app shell** with header menu and responsive nav (NAV-01 to NAV-03); **`/entrar` landing** with hero (LAND-01).

### 5.2 Non-goals (do NOT build in V1)
- **Presto (lending)** and any lending states (due dates, returns, overdue).
- In-app chat or messaging.
- **Phone number verification** (SMS or WhatsApp). Deferred to the Phase 1 gate (see DEC-09).
- Ratings, reviews, reputation, public user profiles, user blocking or muting.
- Any AI feature in the product (photo-to-listing, AI moderation). Trigger to revisit: median post time over ~90 seconds.
- Payments, selling, donations, ads.
- SMS or email sending of any kind. Notifications are web push and in-app only.
- **Advanced search beyond keywords** (ranked full-text, filters beyond district, typo tolerance), maps, geolocation, address collection. Simple keyword search on title + description is in V1 (SRCH-01, DEC-26).
- Native iOS/Android apps. Multiple languages. Offline mode.
- Moderation tooling beyond ADMIN-01 to ADMIN-06. From M10, any admin feature inside the end-user app.
- **Dark mode.** Parkside has a dark theme, but Barrio ships light only in V1 (DEC-23).
- Admin roles or permissions levels. Every admin can do everything in the admin portal.
- Cross-district discovery beyond a district filter.

### 5.3 Phases
| Phase | Where | Duration | Auth gate |
|---|---|---|---|
| 0 | Mica's building (32 apartments + staff) | 3 weeks | Google sign-in + building invite code |
| 1 | Barranco | 4 to 6 weeks | Google sign-in, invite code off (`INVITE_REQUIRED=false`), add phone verification before opening (see DEC-09) |

---

## 6. Goals and success metrics (pre-committed)

These numbers are set **before launch** so results cannot be rationalized afterwards. Edit only with a changelog entry and a reason.

### Phase 0: building pilot (3 weeks)
| Metric | Target | Notes |
|---|---|---|
| Signed-up accounts | **10+** | Neighbors **and** building staff both count |
| Completed handoffs per week | **3+ by week 3** | North star |
| Posts with 1+ response within 48h | **60%+** | Includes Regalo and Pido |
| **Gate:** pass all three to open Phase 1 | | If you miss, extend the pilot or revisit H1 to H3 before expanding |

### Phase 1: Barranco (4 to 6 weeks)
| Metric | Target |
|---|---|
| Completed handoffs per week | **10+ by week 4** |
| Posts with 1+ response within 48h | **60%+** |
| **Stop / pivot trigger** | **Under 3 handoffs/week by week 6 despite seeding** |

Metric definitions are in section 10 (ANLY-01).

---

## 7. Core concepts and domain model

### 7.1 The core loop
Post (Donación or Pedido) → neighbors respond → the poster chooses one response → both are handed each other's WhatsApp contact → pickup on WhatsApp → the giver taps **Entregado**.

Visible labels (DEC-34): UI shows **Donación** / **Pedido** (tabs **Donaciones** / **Pedidos**). Internal type values stay `regalo` / `pido` (DB, API, code). Status words on donaciones agree in gender (`Abierta`, `Elegida`, `Entregada`, `Retirada`, `Eliminada`, `Cerrada`; `Venció` unchanged).

Terminology (use consistently in code and UI):
| Concept | Donación post (`regalo`) | Pedido post (`pido`) |
|---|---|---|
| Poster | **Giver** | **Asker** (receiver) |
| Responder | Interested neighbor (**Me interesa**), the receiver if chosen | Offerer (**Yo tengo**), the giver if chosen |
| Chooser | The giver | The asker |
| Who taps **Entregado** | The giver (the poster) | The giver (the chosen offerer) |

### 7.2 Entities (logical; exact columns may vary, names must not)
| Entity | Key fields |
|---|---|
| `users` | id, google_sub (unique), display_name, whatsapp_e164, district_id, neighborhood_id (nullable column **unused in V1**, DEC-31), created_at, deleted_at. **Admin status is never stored** on the user or in the session (AUTH-04). The unused `users.is_admin` column from M0 is dropped in M10 |
| `districts` | id, name (Phase 0 reference: Barranco; more districts = OQ-14) |
| `neighborhoods` | id, district_id, name — **table kept unused in V1** (DEC-31 replaces DEC-29; do not delete migrations) |
| `posts` | id, type (`regalo`\|`pido`), owner_id, title (max 60), description (max 500), category (DB column kept; UI retired — store fixed default `Otros`, DEC-28), district_id, neighborhood_id (nullable, **always NULL in V1**, DEC-31), status, chosen_response_id, created_at, expires_at, chosen_at, delivered_at, received_confirmed_at (nullable, HAND-04), disc_answer (nullable, DISC-01) |
| `post_photos` | id, post_id, r2_key, position (Regalo: 1 to 3 required; Pido: 0 to 1 optional) |
| `responses` | id, post_id, user_id, note (max 140), photo_r2_key (optional, Pido only), status, created_at |
| `notifications` | id, user_id, type, post_id, read_at, created_at |
| `push_subscriptions` | id, user_id, endpoint, keys, created_at |
| `reports` | id, reporter_id, post_id, response_id (nullable), reason, text, status, created_at |
| `invite_codes` | id, code, active, created_at |
| `events` | id, user_id (nullable), name, props (json), created_at. Admin actions use name `admin_action` with `props.admin_email` (ADMIN-06) |

### 7.3 Post state machine
`open` → `chosen` → `delivered`
`open` or `chosen` → `withdrawn` (owner cancels)
`any` → `removed` (admin only)
`chosen` → `closed` (14 days after choice with no delivery; not counted as a handoff; see DEC-19)
`expired` → `open` (owner taps `Volver a publicar`, POST-09, DEC-37)

**Posts never expire (DEC-36).** An `open` post stays open until the owner chooses someone, withdraws it, or an admin removes it. `expired` is a legacy status: posts created before DEC-36 may have it and nothing produces it now. The owner can reopen it (POST-09) or an admin can remove it.

Only the transitions above are legal. All transitions go through one module (`postStateMachine`) with unit tests. UI never writes status directly.

### 7.4 Response state machine
`active` → `chosen` | `not_chosen` | `withdrawn`
A response is `not_chosen` when another response is chosen on the same post. A user may have at most one `active` response per post.

### 7.5 Rules shared by Regalo and Pido (single rule set)
- Max **7 active responses** per post. If one is withdrawn, the slot reopens.
- Posts **never expire** (DEC-36). They leave the feed only when the poster chooses someone, withdraws the post, or an admin removes it.
- The **poster chooses** the response. Not first-come, first-served.
- Responders show **name and district** (from their profile) before sending a response.
- A user needs a **WhatsApp number on their profile** to post or respond.
- **48 hours after the first response**, if the post is still `open`, the poster gets one nudge notification.

---

## 8. Functional requirements

### 8.1 Authentication and onboarding (AUTH, PROF)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| AUTH-01 | P0 | Sign in with **Google** (OpenID Connect), basic scopes only (`openid`, `email`, `profile`). No passwords. Landing CTAs: see LAND-01. | **Given** a signed-out user **When** they start Google from the landing (`Regístrate con Google` or `¿Ya tienes cuenta? Inicia sesión`) and complete consent **Then** they land signed in. No scope beyond openid/email/profile is ever requested. |
| AUTH-02 | P0 | **Invite code gate** for new accounts when `INVITE_REQUIRED=true`. Existing accounts are not asked again. **Exception (DEC-30):** a new Google user whose email is in `ADMIN_EMAILS` **and** Google `email_verified` is true **skips** the invite step so the first admin can sign up and create invite codes in `/admin`. Unverified allowlisted emails still need a code. Everyone else still needs a code. | **Given** a new Google user and an active code **When** they enter the correct code **Then** the account is created. A wrong or inactive code shows `Código inválido` and creates nothing. **Given** `INVITE_REQUIRED=true` and a verified Google email in `ADMIN_EMAILS` **When** they complete Google sign-in **Then** the account is created with no invite prompt. **Given** an allowlisted email with `email_verified=false` **When** invite is required **Then** they still see the invite step. **Given** a non-admin new user **When** invite is required **Then** they are sent to the invite step. With `INVITE_REQUIRED=false` the step is skipped for everyone. |
| AUTH-03 | P0 | Sessions via signed, HttpOnly, Secure, SameSite=Lax cookie, 30-day lifetime. Logout clears it. | A request without a valid session to any write endpoint returns 401. |
| AUTH-04 | P0 | **Admin check.** *Phase 0 (M8):* admin = signed-in user whose **current** Google email is in `ADMIN_EMAILS` **and** Google `email_verified` is true, checked against the database user and the allowlist **on every admin request**. Unverified emails may sign in but are never admin. Admin status is never read from the session token. `ADMIN_EMAILS` is a Worker **secret**, not a value in `wrangler.toml`. *From M10:* the end-user app has **no admin role and no admin routes**; all admin work happens in the admin portal (ADMIN-04). | *M8:* **Given** an admin whose email is removed from `ADMIN_EMAILS` **When** they call any `/api/admin/*` route with their existing session **Then** 403, with no re-login needed. **Given** an allowlisted email with `email_verified=false` **Then** not admin (no invite bypass). `wrangler.toml` contains no email. *M10:* `/admin` and `/api/admin/*` on the end-user host return **404**; end-user code imports nothing from the admin code (checked in CI). |
| AUTH-05 | P0 | **Invite a neighbor (share).** For **signed-in** users, the ☰ menu includes `Invitar a alguien`. It opens WhatsApp (`https://wa.me/?text=…`) with this fixed Spanish message: `¡Hola! Te invito a Barrio, una app para regalar y pedir cosas en tu comunidad, sin precio. Entra aquí: {link}`. The link is `{APP_BASE_URL}/entrar?codigo={CODE}` where `{CODE}` is the **current active** invite code (newest active row), returned **only to signed-in users**. If `INVITE_REQUIRED=false`, the link is `{APP_BASE_URL}/entrar` (no `codigo`). If invites are required and there is **no** active code, **hide** the menu item. `/entrar?codigo=…` **pre-fills** the invite-code step (`/invitar`). No per-person codes and no share tracking. | **Given** a signed-in user and an active invite code **When** they open ☰ **Then** `Invitar a alguien` links to `wa.me` whose text includes `/entrar?codigo=` and that code. **Given** `/entrar?codigo=FOO` **When** the invite step is shown **Then** the code field is pre-filled with `FOO`. **Given** `INVITE_REQUIRED=true` and no active code **When** they open ☰ **Then** `Invitar a alguien` is absent. |
| PROF-01 | P0 | Onboarding after first sign-in: display name (prefilled from Google, editable), **WhatsApp number (required)**, district (default `Barranco`). **No barrio** (DEC-31). | **Given** an incomplete profile **When** the user tries to post or respond **Then** they are sent to complete the profile and returned to the same screen. |
| PROF-02 | P0 | WhatsApp number validated as a Peruvian mobile: `+51` followed by 9 digits starting with 9. Stored as E.164. **Not verified in V1.** | `987654321` and `+51987654321` are accepted and stored as `+51987654321`. `12345` is rejected with a clear message. |
| PROF-03 | P0 | User can edit name, number and district at any time. **No barrio** (DEC-31). | Changes appear on the user's future posts and responses (district is copied onto new posts at creation). |
| PROF-04 | P0 | **Account deletion** from the profile. Deletes name, number, push subscriptions and the Google link; withdraws open posts; renames the user on completed handoffs to `Ex vecino`. | After deletion the user cannot sign in with the old account and no personal data remains in `users`. |

### 8.2 Posts and feed (POST)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| POST-01 | P0 | Create a **Regalo**: title, description, **1 to 3 photos (required)**. No category field (DEC-28). District comes from the profile at creation (DEC-31). | A submission without a photo is rejected. Photos are resized on the device before upload (max 1600px longest side). A valid submission appears in the feed immediately. DB `posts.category` is set to the fixed default `Otros`. |
| POST-02 | P0 | Create a **Pido**: title, description, optional single reference photo. No category field (DEC-28). | A Pido can be created with no photo. |
| POST-03 | P0 | Post detail screen: photos, title, description, district, poster's name, status, age, and the actions allowed to this viewer. **No category** (DEC-28). | Own posts show `Ver ofertas` / `Ver interesados`. Posts of others show the response button (RESP-01). Closed states show a status label instead. |
| POST-04 | P0 | Feed with two tabs: `Donaciones` and `Pedidos` (DEC-34). Newest first. Default filter: the viewer's district. **No category chips** (DEC-28). Only `open` posts are listed. Each **card shows only:** first photo (placeholder if a Pedido has none), title, **district name** (e.g. Barranco; DEC-31), poster's **first name**, and age as `hace X min` / `hace X h` / `hace 1 día` / `hace X días`. | A `chosen`, `delivered`, `expired`, `withdrawn` or `removed` post is not in the feed. Card has no category and no barrio. |
| POST-05 | P0 | Owner can **withdraw** a post while `open` or `chosen`. | The status becomes `withdrawn`, the post leaves the feed, and active responses become `not_chosen`. |
| POST-06 | P0 | Posts **never expire** (DEC-36, replaces the 7-day expiry). An `open` post stays in the feed until the owner chooses someone (RESP-07), withdraws it (POST-05), or an admin removes it. | **Given** an open post with no choice, created any time ago **Then** it is still `open`, in the feed and in search. New posts store `expires_at` NULL. No scheduled job changes a post to `expired`. |
| POST-07 | P1 | `Mis publicaciones` list (all statuses). | Shows the user's posts with status. |
| POST-09 | P0 | **Reopen an expired post** (DEC-37). On their own `expired` post the owner sees a primary `Volver a publicar` button. Tapping it reopens the post: status `open`, no expiry date, same post and photos, original date kept. Active responses come back with it. | **Given** the owner on their expired post **When** they tap `Volver a publicar` **Then** the post is `open`, in the feed, shows `Retirar publicación`, and event `post_reopened` is recorded. Other users see no button and get 403 from the API. An open, chosen, withdrawn or removed post cannot be reopened (409). |
| POST-08 | — | **Retired (DEC-28).** Was: fixed category list required on create. ID kept for traceability. Categories are removed from the product UI; the DB column remains with a fixed default. | N/A — do not build category chips, form fields, card labels, detail labels, public-page category, or search hints that mention category. |

### 8.3 Responses and choosing (RESP)

Responding is **"Me interesa"** on a Regalo and **"Yo tengo"** on a Pido. One engine, two labels.

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| RESP-01 | P0 | Show a **filled primary** response button without scrolling at 375px width on someone else's open post. Tap opens a bottom sheet. | The sheet contains an editable note (max 140), the responder's **name and district** as the poster will see them, and a confirm button. **Pido** note is pre-filled with `Hola, yo tengo esto y te lo regalo.` The sheet includes an optional `Añadir foto` action on Pido only. |
| RESP-02 | P0 | On confirm, the response is added to the post, the button becomes `Ya ofreciste` (Pido) / `Ya te interesó` (Regalo), and the poster is notified (NOTIF-03). | One active response per user per post (second attempt is blocked). |
| RESP-03 | P0 | A responder can **withdraw** their response. | The response becomes `withdrawn`, the slot reopens, the button returns to its original state. |
| RESP-04 | P0 | If the viewer's profile has no WhatsApp number, tapping the button sends them through PROF-01 and back to the same post. | After completing the profile the user lands on the same post with the sheet open. |
| RESP-05 | P0 | **Cap of 7.** When 7 active responses exist, other users see `Ya hay 7 ofertas` (Pido) / `Ya hay 7 interesados` (Regalo) instead of the button. | Withdrawing one reopens the button for others. |
| RESP-06 | P0 | On own post the owner sees `Ver ofertas` / `Ver interesados`, never the response button. On `delivered`/`chosen`/`expired`/`withdrawn` posts the button is replaced by `Ya resuelto` or `Venció`. | |
| RESP-07 | P0 | **Choose.** The owner sees the list of active responses (name, district, note, photo if any, time), taps `Elegir` on one, and confirms. | Post becomes `chosen`, the chosen response becomes `chosen`, all other active responses become `not_chosen`, the chosen user is notified. The choice cannot be changed in V1 (the owner may withdraw the post). |

### 8.4 Handoff (HAND)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| HAND-01 | P0 | After a choice, **both parties** see a handoff screen for that post with the other person's **name and a `Escribir por WhatsApp` button** that opens `https://wa.me/<number>?text=<prefilled>`. | The prefilled text names the post: `Hola {nombre}, te escribo por «{título}» en Barrio. ¿Coordinamos el recojo?` |
| HAND-02 | P0 | **Number reveal rule:** a WhatsApp number is revealed **only** to the two parties of a `chosen` or `delivered` post, never in feed, detail of an open post, response list, public pages or logs. | A user who is not poster or chosen responder cannot retrieve the number through any API (tested). The number is not present in API payloads for open posts or response lists. |
| HAND-03 | P0 | The **giver** taps `Entregado` to complete the handoff. | Post becomes `delivered` with `delivered_at`. Event `handoff_delivered` is recorded. Only the giver may do it. |
| HAND-04 | P1 | The receiver can tap `Lo recibí` (optional). | Stored as `received_confirmed_at`. Not required for the handoff to count. |
| HAND-05 | P0 | The handoff screen shows a safety tip: `Coordina el recojo en un lugar público y de día.` | Visible on the handoff screen. |
| DISC-01 | P1 | After `Entregado`, ask the giver one question: `¿Cómo lo habrías hecho sin Barrio?` Options: `Por el grupo de WhatsApp`, `No lo habría hecho`, `De otra forma`. | Answer stored on the post. Dismissible. Used to test H3. |

### 8.5 Notifications (NOTIF)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| NOTIF-01 | P0 | **In-app inbox** (bell icon with unread count). Each notification links to its post. | Opening a notification marks it read. |
| NOTIF-02 | P0 | **Web push** subscription offered after the user's first post or response (not on first load). Works as a PWA; on iOS push requires adding the app to the home screen. | If push is denied or unsupported, the inbox still works. No error is shown to the user. |
| NOTIF-03 | P0 | Three notification types, delivered to inbox and push: (1) `Nueva oferta` / `Nuevo interesado` on my post, (2) `Te eligieron` for the chosen responder, (3) `Recordatorio` nudge to the poster 48h after the first response if the post is still `open`. | Each fires once per event. No other notification types exist in V1. |
| NOTIF-04 | P0 | **Nudge job:** runs on a schedule, sends at most one nudge per post. | A post with a first response 48h ago and status `open` yields exactly one nudge, even if the job runs repeatedly. |

### 8.6 Public pages and sharing (PUB)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| PUB-01 | P0 | Each post has a **public read-only page** at `/p/{id}`, viewable without sign-in. Shows title, photos, description, **district**, **poster's first name**, and status. **No category** (DEC-28). **No barrio** (DEC-31). | Shows no WhatsApp number, no email, no responder list. Closed posts show their status. |
| PUB-02 | P0 | Public pages are **server-rendered** with Open Graph tags (title, first photo, short description) so WhatsApp previews work. | The HTML response contains correct `og:title`, `og:image`, `og:description` without running JavaScript. |
| PUB-03 | P0 | `Compartir en WhatsApp` button on post detail opens `https://wa.me/?text=<title + link>`. | Event `share_clicked` recorded. |
| PUB-04 | P0 | Acting on a public page (responding, posting) requires sign-in and returns the user to that page. | After Google sign-in and any needed invite/profile steps, the user returns to `/p/{id}`. |

### 8.7 Safety and reports (SAFE)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| SAFE-01 | P0 | `Reportar` on every post and response with reasons: `Artículo prohibido`, `Estafa o engaño`, `Comportamiento inapropiado`, `Otro` plus optional text. On **post detail**, `Reportar` sits **below** the main response button (`Me interesa` / `Yo tengo`), not above it. | A report is stored and appears in the admin view. The reporter sees a confirmation. On post detail, `Reportar` appears after the primary respond CTA. |
| SAFE-02 | P0 | **Prohibited-items list** shown at post creation and in the Terms. Draft list: weapons, drugs and alcohol, medicines, live animals, stolen or illegal items, perishable or opened food. | The list is visible before submit on both post types. Mica reviews the final list (OQ-07). |
| SAFE-03 | P0 | Admin can **remove** a post. | Post becomes `removed` (through `postStateMachine`) and leaves feed and public page (public page shows `Esta publicación ya no está disponible`). |
| SAFE-04 | P0 | **Rate limits:** per user, max 10 posts/day and 30 responses/day; per IP, sensible limits on auth endpoints. | Exceeding returns a friendly Spanish message. |
| SAFE-05 | P0 | **CORS (M8):** the API answers cross-origin requests with credentials **only** for the app's own origin (`APP_BASE_URL`; plus the Vite dev origin when not in production). It never reflects an arbitrary `Origin`. | A request with `Origin: https://evil.example` gets no `Access-Control-Allow-Origin` header. A request from `APP_BASE_URL` gets it, with credentials allowed. Tested. |

### 8.8 Admin (ADMIN)

*Phase 0 (as built):* the admin screen is `/admin` in the end-user app, backed by `/api/admin/*` in the same Worker. *From M10 (before Phase 1):* it becomes the **admin portal**, a separate app (Worker `barrio-admin`) on its **own URL**, built from the same repo and sharing the same database. See section 11.4 for hostnames and DEC-21 and DEC-22 for why and when. ADMIN-01 to ADMIN-03 are built; ADMIN-04 to ADMIN-06 are M10.

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| ADMIN-01 | P0 | Admin home (Phase 0: `/admin`; from M10: the admin portal's **own URL**, section 11.4). Home shows **open reports** (with the reported post, reason, text, reporter's display name, date) and a **posts list** (filter by status) with a `Quitar publicación` action. An admin can mark a report `resolved`. | Removing a post sets it to `removed` (SAFE-03) and marks its open reports `resolved`. **No WhatsApp number or email of any user is shown** (see OQ-10). |
| ADMIN-02 | P0 | Admin can create, activate and deactivate invite codes. | A deactivated code is rejected at AUTH-02 in the end-user app. |
| ADMIN-03 | P0 | Admin metrics page showing the Phase gate numbers: accounts, CH/wk, 48h response rate, median post-form time, inflation check, DISC-01 answers. | Numbers match section 10 definitions on seed data (tested). Metric queries live in `worker/lib/metrics.ts`, shared code, not in the admin UI. |
| ADMIN-04 | P0 (M10) | **Access control, two layers, fail closed.** (1) The `barrio-admin` Worker is protected by **Cloudflare Access** (Zero Trust free plan) at the Worker level, so its `workers.dev`, preview and custom-domain URLs are all covered. The Access policy allows only the admin emails. (2) The admin Worker **also** verifies identity on every request: it validates the `Cf-Access-Jwt-Assertion` JWT (signature against the team's public keys, `aud` = `ACCESS_AUD`, not expired) and checks the email against `ADMIN_EMAILS`. `ctx.access` may be used only where it is confirmed to be present (it is not passed in some setups, e.g. behind static assets). | **Given** no Access token **Then** 403. **Given** a valid token whose email is not in `ADMIN_EMAILS` **Then** 403. **Given** a token with the wrong `aud`, a bad signature, or an expired time **Then** 403. **Given** a valid token for a listed email **Then** 200. Tested with a locally signed test key; checked once on the deployed URL from a private window. |
| ADMIN-05 | P0 (M10) | **Isolation from the end-user app.** **Now (before M10):** Perfil has **no link** to `/admin` (admins open the URL directly; the separate portal is M10). **From M10:** the admin portal sends `X-Robots-Tag: noindex` and serves a `robots.txt` that disallows everything. The end-user session cookie is **host-only** (no `Domain` attribute), so it is never sent to the admin host, and the admin portal never accepts it. | **Now:** Perfil UI has no `Ir a admin` / `/admin` link (tested). **M10:** Response headers and `robots.txt` checked in tests. The end-user `Set-Cookie` has no `Domain` attribute. A request to the admin API with a valid end-user session cookie and no Access token gets 403. |
| ADMIN-06 | P0 (M10) | **Audit trail.** Every admin write (remove post, resolve report, invite code change) records one `admin_action` event with the admin email, the action and the target id. | Each admin write creates exactly one event. A failed write creates none. |

### 8.9 Legal (LEGAL)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| LEGAL-01 | P0 | Spanish `Términos de uso` and `Política de privacidad` pages, linked from the sign-in screen, the footer and the Google consent screen. | Both URLs resolve publicly. Privacy policy states what is stored (name, email via Google, WhatsApp number, photos), why, and how to delete it. |

### 8.10 App shell and navigation (NAV, SRCH, LAND)

| ID | Pri | Requirement | Acceptance criteria |
|---|---|---|---|
| NAV-01 | P0 | **Header menu (☰).** A menu button in the app header opens a panel with `Términos`, `Privacidad` and `Salir` when signed in; when signed out, only `Términos` and `Privacidad`. Signed-in menu may also include `Invitar a alguien` (AUTH-05). | The panel closes on **Escape** or a tap outside. The control is labelled `Menú` for screen readers. Menu items and the button meet the **44px** tap-target minimum. |
| NAV-02 | P0 | **Responsive shell.** Below **768px**: the four primary destinations (`Inicio`, `Busca`, `Publica`, `Perfil`) are a **bottom tab bar**. From **768px**: the same four items appear in a **left sidebar**; main content stays centred. | No horizontal scroll at 375px, 768px or 1280px. The four destinations match on mobile and desktop. |
| NAV-03 | P0 | **Brand home link.** The `Barrio` wordmark in the **mobile header** and the **desktop sidebar** is a link to Inicio (`/app`). | Screen-reader name is `Barrio, ir a Inicio`. **Given** the user is on Perfil, Publica or Busca **When** they activate the wordmark **Then** they land on Inicio (`/app`). |
| SRCH-01 | P0 | **Busca:** `GET /api/search?q=` returns open posts whose **title or description** contains the query (case-insensitive), in the viewer's **own district** by default, **max 50** results. Signed-in only. Each **result card** shows a small type tag `Donación` or `Pedido` (Parkside tokens; DEC-34). Inicio feed cards stay unchanged (the Donaciones / Pedidos tab already names the type). | Signed-out → **401**. Results never include WhatsApp numbers (or emails). Empty or whitespace `q` returns an empty list (200). **Given** a search that returns both types **When** the results render **Then** a Pedido card shows the tag `Pedido` and a Donación card shows the tag `Donación`. |
| LAND-01 | P0 | **`/entrar` landing** with a hero image. Headline: `Lo que sobra en una casa o depa, le falta a otro`. Lede: `Barrio es una app para tu comunidad: publicas lo que ya no usas, o pides lo que necesitas. Sin precio.` Section title: `Una lista de donaciones`. **When Google is configured:** primary filled button `Regístrate con Google`; below it, secondary text link `¿Ya tienes cuenta? Inicia sesión`. Both start the **same** Google OAuth and preserve `?codigo=` (AUTH-05 stash) and the return path (`next`). **When stub auth is on** (`DEV_STUB_AUTH`, never production): button label `Continuar (prueba local)`. No WhatsApp explanation note on the landing. | **Given** Google is configured **When** a signed-out user opens `/entrar` **Then** both CTAs are visible and point at the Google start URL. **Given** stub auth only **When** they open `/entrar` **Then** they see `Continuar (prueba local)`. Terms and Privacy remain linked. |

---

## 9. Non-functional requirements

| Area | Requirement |
|---|---|
| Devices | **Mobile-first at 375px**; also usable on **desktop from 768px** (NAV-02). Android Chrome (last 2 versions) and iOS Safari 16.4+. Works on slow 4G. |
| Performance | Feed loads usable content in under **3s on 4G** on a mid-range Android. Photos resized client-side before upload; images served in web-appropriate sizes. |
| Accessibility | Body text at least 16px, tap targets at least 44px, WCAG AA color contrast, plain-language Spanish. Designed so staff with limited tech comfort can complete a post and a response. |
| Security | Authorization checked server-side on **every** write and on every read of private data. Secrets in Cloudflare environment variables only, set per Worker (the end-user app never holds admin secrets and the reverse). No personal data in URLs or logs. Upload validation: image types only, size limit. Tests required (section 12.3). |
| Admin isolation | From M10: admin portal on its own URL, behind Cloudflare Access plus an in-Worker identity check (ADMIN-04, ADMIN-05). A bug in the end-user app must not expose admin actions, and the reverse. Until then: AUTH-04 (M8 version) and SAFE-05. |
| Public repo | The repo is public. Nothing personal or secret goes in any committed file, including `wrangler.toml` (emails, IDs of real people, keys). |
| Privacy | Collect only: Google name and email, WhatsApp number, district, photos the user uploads. Numbers revealed per HAND-02 only. Account deletion per PROF-04. |
| Cost | Run on **Cloudflare free plans**. Confirm free-plan limits for Workers, D1, R2 and Cron Triggers during setup (OQ-03). Must work within them for the pilot. |
| Reliability | Scheduled jobs (nudge) are idempotent. |
| Language | All UI copy in `es-PE`, kept in one copy file per app (`src/copy/es-PE.ts`; from M10 also `admin/src/copy/es-PE.ts`), never hard-coded in components. |

---

## 10. Analytics and metric definitions (ANLY-01)

Record these events (table `events`): `user_signed_up` (with `via_invite`), `post_form_opened` (type), `post_created` (type), `response_created`, `response_withdrawn`, `response_chosen`, `handoff_delivered`, `handoff_received_confirmed`, `post_expired` (legacy, not recorded since DEC-36), `post_reopened` (POST-09), `nudge_sent`, `share_clicked`, `public_page_viewed`, `report_created`, `disc_answered`, and from the admin portal `admin_action` (ADMIN-06; excluded from all user metrics).

**Definitions (ADMIN-03 computes these):**
- **Signed-up accounts:** count of users with `deleted_at` null.
- **CH/wk (north star):** posts whose `delivered_at` falls in the ISO week (America/Lima).
- **48h response rate:** posts created in the period that have at least one response created within 48h of `created_at`, divided by posts created in the period (excluding those withdrawn or removed within 48h).
- **Median post time:** median of (`post_created` time minus `post_form_opened` time) for the same user session.
- **Inflation check:** share of `delivered` posts with `received_confirmed_at`.

---

## 11. Technical architecture

Defaults, matching the code as built. A coding agent may propose a different option within Cloudflare, but must record it as an ADR (see `AGENTS.md`) and get Mica's approval first.

### 11.1 Stack

| Layer | Choice | Notes |
|---|---|---|
| End-user app | Worker **`barrio`** (`wrangler.toml`, entry `worker/index.ts`): **Hono** API, server-rendered public pages (`/p/*`), static React PWA from `dist/`, Cron Triggers | As built |
| Admin portal (M10) | Worker **`barrio-admin`** (`wrangler.admin.toml`, entry `worker/admin/index.ts`): Hono admin API + a small React app built from `admin/` into `dist-admin/` | Separate URL, behind **Cloudflare Access** (ADMIN-04). Same repo, same `package.json` |
| Frontend | React + Vite, mobile-first. Only the end-user app is a PWA | Service worker in the end-user app only |
| Database | **One D1 database** (`barrio`, binding `DB`), bound to both Workers from M10 | Migrations only in `migrations/`, applied once, before deploying either Worker. Local dev: both Workers share one local state (`--persist-to`) |
| Photos | **Cloudflare R2** (`barrio-photos`), bound to `barrio` | Client-side resize before upload |
| End-user auth | Google OIDC in `worker/auth/google.ts`, signed host-only cookie sessions in `worker/session.ts` | No password storage. No SMS, no Twilio |
| Admin auth | Phase 0: AUTH-04 (M8 version). From M10: **Cloudflare Access** (Zero Trust free plan, up to 50 users) + JWT and allowlist check in `barrio-admin` | No admin login screen to build |
| Notifications | **Web Push (VAPID)** + in-app inbox | iOS needs the PWA installed |
| Jobs | **Cron Triggers** on `barrio` only | 48h nudge, idempotent (no expiry job since DEC-36) |
| Source control and CI | **GitHub** (public repo) + GitHub Actions (`.github/workflows/ci.yml`: type-check, unit tests, build, Playwright e2e) | M10 adds the admin build and tests to CI. Deploys stay manual (`npm run deploy`, and `npm run deploy:admin` from M10) |
| Dev environment | **Cursor** | Rules in `AGENTS.md`; prompts in `docs/cursor-prompts.md` |

### 11.2 Repository layout

```
AGENTS.md  README.md
design/parkside.tokens.json   Parkside source (DEC-17)
docs/                         SRD, decisions, handoff, feature plan, setup, ADRs
migrations/                   D1 migrations: the only place, used by both Workers
scripts/                      seed.sql; build-tokens.mjs (M9)
worker/                       end-user Worker "barrio": index.ts, routes/, auth/, session.ts
worker/domain/ db/ lib/       shared code: state machines, queries, metrics, rules
worker/admin/                 M10: admin Worker "barrio-admin" (entry, admin routes, Access check)
src/                          end-user React PWA (pages, components, copy, styles/tokens.css)
admin/                        M10: admin React app (own index.html, own copy file)
wrangler.toml                 Worker "barrio"
wrangler.admin.toml           M10: Worker "barrio-admin"
```

**Boundary rules (from M10, checked in CI by a test that scans imports):**
- `worker/admin/**` may import `worker/domain`, `worker/db` and `worker/lib`. Never `worker/index.ts`, `worker/routes`, `worker/auth` or `worker/session.ts`.
- End-user Worker code never imports `worker/admin/**`.
- `admin/**` may import `src/styles/**` (tokens) and nothing else from `src/`. `src/**` never imports `admin/**`.
- All status changes, including admin removal, go through `postStateMachine` in `worker/domain`.

### 11.3 Visual identity (M9 + DEC-25)

**DEC-17 / DEC-25:** Barrio uses the **Parkside design system** for **color, spacing and radius**. The source is `design/parkside.tokens.json`. **Light theme only** in V1 (DEC-23). **Fonts (DEC-25):** **Source Serif 4** for **all text** (stand-in for paid Editor); set the families in `design/parkside.tokens.json` so `npm run tokens` keeps them. This **replaces** the EB Garamond + Work Sans font choice from DEC-17.

M9 (done) generated tokens and renamed CSS variables. Ongoing rules:
1. `scripts/build-tokens.mjs` generates the Parkside block of `src/styles/tokens.css` from the JSON (light values only). Barrio-only layout tokens (`--tap-min`, `--shell-max`, `--shell-sidebar`, `--line-tight`, `--line-normal`, `--space-3`, `--space-5`, `--space-8`, and any landing-only aliases that map to Parkside colors) stay in a hand-kept block of the same file.
2. Components use Parkside variable names (table below). No hard-coded hex or pixel sizes in components.
3. Self-host **Source Serif 4** WOFF2 (weights 400 and 600; latin + latin-ext), `font-display: swap`. No Google Fonts links.

| Current variable | Parkside variable | Notes |
|---|---|---|
| `--color-surface` | `--color-surface` | New value |
| `--color-surface-elevated` | `--color-surface-raised` | Cards, sheets, inputs |
| `--color-ink`, `--color-ink-muted` | same names | New values |
| `--color-brand` | `--color-primary` | Primary buttons, links, active tab |
| `--color-on-brand` | `--color-on-primary` | |
| `--color-brand-soft` | `--color-moss` | Background only, `ink` text on it |
| `--color-border` | `--color-line` | Inputs and controls use `--color-line-strong` |
| `--color-danger` | `--color-danger` | |
| `--color-focus` | `--color-primary` | Focus ring |
| `--font-sans` / `--font-display` | **Source Serif 4** for both (DEC-25) | One family for UI and headings; Editor later if licensed |
| `--text-xs`, `-sm`, `-md`, `-lg` | `label` 12px, `body-small` 14px, `body` 16px, `heading-3` 18px | Same sizes |
| `--text-xl` (20px) | `heading-3` (18px) | Small change |
| `--text-2xl`, `--text-3xl` | `heading-2` 24px, `heading-1` 32px | 30 to 32px |
| `--radius-sm`, `-md`, `-lg`, `-full` | `--radius-sm` 6px, `-md` 12px, `-lg` 24px, `-pill` | 8 to 6px, 16 to 24px |
| `--space-1`, `-2`, `-4`, `-6`, `-10` | same names | Same values |

Parkside rules that apply to Barrio:
- **Fonts (DEC-25):** Source Serif 4 for all text. Self-host WOFF2 subsets (Latin + Latin-ext, with Spanish accents and `¿ ¡ ñ`), weights 400 and 600 only, `font-display: swap`, system serif fallbacks. Fonts must not break the 3s-on-4G budget (section 9).
- **One primary action per view**, as a filled `primary` button with `on-primary` text. Secondary actions use `bark`; destructive actions use `danger`.
- **Contrast:** `leaf`, `clay` and `olive` are under 4.5:1 on light surfaces, so use them only for text of 24px or more, icons, or decoration. Body and small text use `ink`, `ink-muted`, `primary`, `bark` or `robin-deep`. `moss` and `robin` are backgrounds only, with `ink` text.
- **Status colors:** `warning` and `danger` are for text or icons, never fills with white text unless contrast is verified.
- **Gaps in Parkside:** it has no logo, icons or components. Keep Barrio's existing components and icons and restyle them through tokens; do not add new ones. The wordmark stays plain text until OQ-08 (name validation).
- **M9 exit (met):** before and after screenshots at 375px; contrast spot-checked; no hard-coded hex or pixel sizes added.

### 11.4 Hostnames and URLs

| App | Now (`workers.dev`) | With a custom domain (OQ-04) |
|---|---|---|
| End-user app | `barrio.<account>.workers.dev` | `<domain>` (to be decided) |
| Admin portal (M10) | `barrio-admin.<account>.workers.dev` | `admin.<domain>` |

- Only the end-user URL is shared with neighbors and used in `Compartir en WhatsApp` links and Open Graph tags. It comes from `APP_BASE_URL`, never hard-coded.
- Google sign-in callback (as built): `<APP_BASE_URL>/api/auth/google/callback`.
- Local ports: `barrio` 8787, `barrio-admin` 8788, Vite dev server default.
- The admin URL is never published. Hiding it is **not** the security; Cloudflare Access and ADMIN-04 are.
- Moving to a custom domain needs no code change: add a Custom Domain to each Worker, update `APP_BASE_URL`, and add the new redirect URI in Google. Worker-level Access follows the admin Worker to its new hostname.

---

## 12. Quality and verification

### 12.1 Definition of done (per requirement)
1. Acceptance criteria pass in automated tests.
2. CI is green on the PR.
3. Copy is in the copy file and reads naturally in Peruvian Spanish.
4. No scope beyond the requirement was added.
5. Changed behavior is reflected in `docs/SRD.md` (with a changelog line) if the requirement itself changed.

### 12.2 E2E tests (Playwright, run in GitHub Actions)
The **core loop** must have e2e coverage: (1) sign in with a test user, (2) create Regalo with photo, (3) another user responds, (4) owner chooses, (5) both see the WhatsApp link, (6) giver marks `Entregado`. Plus the same for Pido, and these rule tests: cap of 7 and slot reopening, withdraw, posts never expire (DEC-36), owner reopens an expired post (POST-09), 48h nudge fires once, public page shows no number. **AUTH-05:** menu `Invitar a alguien` → `wa.me` with code; `/entrar?codigo=` prefills invite; item hidden when invites required and no active code.

**Admin smoke test (M10):** with a simulated Access identity (a locally signed test JWT, or Wrangler's local Access simulation), an admin removes a post in the admin portal and the post disappears from the end-user feed and public page; an `admin_action` event exists.

### 12.3 Authorization tests (required)
- A signed-out user cannot write anything.
- User A cannot edit, withdraw or choose on user B's post.
- A user who is not a party to a handoff cannot get the other person's number.
- *M8:* an admin removed from `ADMIN_EMAILS` gets 403 on `/api/admin/*` with their existing session (AUTH-04). A foreign `Origin` gets no CORS allow header (SAFE-05).
- *M10:* end-user host: `/admin` and `/api/admin/*` return 404 (AUTH-04). Admin host: no token, wrong `aud`, bad signature, expired token, or an email not in `ADMIN_EMAILS` all get 403; a valid end-user session cookie alone gets 403 (ADMIN-04, ADMIN-05).
- Admin API responses never include a WhatsApp number or email of a user (ADMIN-01).
- Public pages and open-post APIs never include a number or email.

### 12.4 Test data
A **seed script** creates a test district, test users, posts in every status and responses at the cap. E2E tests use it.

---

## 13. Build plan (vertical slices for agents)

Each slice ends in something Mica can open and use. Do them in order. One slice = one branch = one PR. Ready-to-paste prompts for M8 to M10 are in `docs/cursor-prompts.md`.

| Slice | Requirement IDs | Exit criteria | Status |
|---|---|---|---|
| M0 Foundation | (none) | Repo, Cloudflare project, CI, seed script, tokens file, copy file, app shell | Done (PR #3) |
| M1 Identity | AUTH-01 to AUTH-04, PROF-01 to PROF-04, LEGAL-01 | Sign in with Google, invite gate, profile, deletion | Done (PR #4) |
| M2 Posts and feed | POST-01 to POST-08 | Create Regalo and Pido, feed, detail, withdraw, expiry job | Done (PR #5) |
| M3 Responses and handoff | RESP-01 to RESP-07, HAND-01 to HAND-05 | Full loop works end to end; core e2e green | Done (PR #6) |
| M4 Notifications | NOTIF-01 to NOTIF-04 | Inbox, push, nudge job | Done (PR #7) |
| M5 Public and sharing | PUB-01 to PUB-04 | Public pages with working WhatsApp preview; share button | Done (PR #8) |
| M6 Safety and admin | SAFE-01 to SAFE-04, ADMIN-01 to ADMIN-03, ANLY-01, DISC-01 | Reports, removal, rate limits, metrics page at `/admin` | Done (PR #9) |
| M7 Launch readiness | (none) | CI, authorization e2e, PWA install prompt | Done (PR #10) |
| **M8 Pre-launch hardening** | AUTH-04 (M8 version), SAFE-05, sections 12.2 and 12.3 | Admin check reads the current allowlist on every request; `ADMIN_EMAILS` moved out of `wrangler.toml` into a secret; CORS limited to the app's own origin; **core-loop e2e for Regalo and Pido** (post, respond, choose, WhatsApp link, `Entregado`) plus the rule tests in 12.2; the 12.3 cases not yet covered (choose on someone else's post; non-party cannot get the number) | Done (PR #12) |
| **M9 Parkside restyle** | DEC-17, DEC-23, section 11.3 | Tokens generated from `design/parkside.tokens.json`; variables renamed per 11.3; fonts self-hosted; screenshots before and after in the PR | Done (PR #13) |
| Phase 0 launch | (none) | Launch checklist (section 16) done | **Next** |
| **M10 Admin portal split** | AUTH-04 (M10 version), ADMIN-01 to ADMIN-06 | `barrio-admin` deployed on its own URL behind Access; ADMIN-04 tests green; `/admin` and `/api/admin/*` gone from `barrio` (404); admin link removed from Profile; audit events; `users.is_admin` dropped; admin smoke test green; boundary test in CI | Before Phase 1 (gate item) |

---

## 14. Risks and open questions

Moved to [`docs/assumptions-and-questions.md`](./assumptions-and-questions.md). IDs (`R-*`, `OQ-*`) unchanged.

## 15. Decision log

Moved to [`docs/decisions.md`](./decisions.md). IDs (`DEC-*`) unchanged.

## 16. Phase 0 launch checklist

- [x] M0 to M9 merged (including M8 AUTH-04/SAFE-05/core-loop API e2e and M9 Parkside)
- [x] Terms and Privacy pages live (LEGAL-01)
- [x] Real `database_id` and `APP_BASE_URL` in `wrangler.toml` (launch-config PR #14)
- [ ] Google OAuth consent screen set to **In production** with basic scopes and a Privacy Policy URL (OQ-04)
- [ ] Production secrets set on `barrio` (`SESSION_SECRET`, `GOOGLE_CLIENT_*`, `ADMIN_EMAILS`); run `db:migrate:remote` then `deploy` (`docs/phase0-launch.md`)
- [ ] Invite code created and ready to post in the building WhatsApp group
- [ ] Mica + 2 friendly neighbors have 5 to 8 real Regalos and 2 to 3 Pidos ready to post before the invite goes out (DEC-18)
- [ ] Fonts and feed checked on a mid-range Android over 4G (Parkside fonts must not break the 3s budget)
- [ ] Asked building staff whether they have a Google account (R-05)
- [ ] Admin metrics page checked against hand-counted seed data
- [ ] Plan for weekly check-ins and 5+ user conversations during the 3 weeks (discovery, not only dashboards)
- [ ] Phase gate review date on the calendar (end of week 3)

### Before opening Phase 1 (Barranco)
- [ ] Phase 0 gate passed (section 6)
- [ ] M10 admin portal split merged and deployed (`docs/m10-admin-portal-setup.md`)
- [ ] Admin portal: Access policy lists only admin emails; opening the admin URL in a private window asks for login; the old `/admin` returns 404; the admin URL is not in any WhatsApp group, page or share link
- [ ] Phone verification decided (OQ-06); `INVITE_REQUIRED=false`
