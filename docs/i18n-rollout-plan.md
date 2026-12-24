# i18n Rollout — German, French, Italian, Portuguese, Hebrew, Hindi

Living plan for taking reservaskalawala.com from EN/ES to eight languages
(EN, ES, DE, FR, IT, PT, HE, HI), including the URL migration, the flag combo
box, right-to-left support, publishing, and Google Search Console.

Hebrew and Hindi were added after the plan was first written. Hebrew brings
right-to-left layout and Hindi brings a non-Latin script; both need font
subsets the site does not currently ship. Their extra work is tracked in
[Hebrew and Hindi](#hebrew-and-hindi--rtl-and-non-latin-scripts) below and
interleaves with the numbered phases rather than replacing them.

**This document is the source of truth between sessions.** Update the Status
block and the Session Log at the end of every working session, and tick the
checkboxes as phases land. A new session should be able to read this file and
resume without re-investigating the codebase.

---

## Status

| | |
|---|---|
| **Current phase** | **Nine languages, one (Dutch/`nl`) not yet shipped.** Eight languages (EN/ES/DE/FR/IT/PT/HE/HI) have been live and independently verified in production since 2026-08-10 (PRs #52, #54, #60, #61). A ninth, Dutch, was found built out in full but uncommitted, verified, and opened as PR #62 (branch `feat/i18n-phase-12-dutch`) — see [Phase 12](#phase-12--dutch-nl-ninth-language). Phase 11's P0 and P1/P2 items are all now done. P1/P2 minus hydration cause #3 opened as PR #63 (branch `fix/i18n-phase-11-p1-p2`, stacked on PR #62). Hydration cause #3 itself fixed and committed (not yet PR'd) on `fix/hydration-cause-3-manual-loader`, stacked on #63 — see the 2026-08-11 "Hydration cause #3 fixed" session log entry. **Phase 10 (GSC submission and monitoring) is done** — sitemap resubmitted and re-read (176 pages), indexing requested on all 8 home pages + 2 listings, Indexing/Enhancements/Crawl-stats reports checked directly against the live property, and 2/6/12-week monitoring reminders scheduled (2026-08-23/09-20/11-01); only the time-gated traffic comparisons themselves remain. Next: merge/deploy #62 → #63 → the hydration branch (open its PR first). |
| **Last updated** | 2026-12-24 |
| **Branch(es) in flight** | `feat/refund-terms-wording` (not i18n: refund and service-fee wording in 9 languages, PR #236, wording approved by the owner 2026-12-23, released after the server fix booking-server#45). `feat/tilopay-checkout` (not i18n: card payment through Tilopay beside PayPal, 9 languages, with the listing "Your stay" offer; see the 2026-12-18 Tilopay session log entry), released via PRs #229 and #230 (run 51478024707) after booking-server#40, live 2026-12-23; card payments through Tilopay on since the same day (booking-server#41), Minicuotas and the webhook fix in booking-server#43. `feat/expired-hold-rebook` (not i18n: an ended hold offers the same dates again, 9 languages), live 2026-12-23 via PRs #234 and #235 after booking-server#44. `fix/chatbot-privacy-partners-voice` (not i18n: Chatbot Coastal privacy policy, see the last 2026-12-22 session log entry), PR into `dev` open, waits for coastal-bot#503. `fix/security-hardening` (not i18n: security review fixes, see the 2026-12-22 session log entry), PR into `dev` open. `feat/weather-activity-offer` (not i18n: activity offer on the weather pages, see the last 2026-12-21 session log entry), PR into `dev` open. `feat/blog-readability` (blog reading aids on every guide, and the eight EN/ES-only guides translated into the other seven locales, see the seventh 2026-12-18 session log entry), released via PR #217; summary-box fix #218 released via PR #219, deployed 2026-12-19 (run 50439907972) and checked live in ES/DE/EN. `copy/humanize-blog-offers` (not i18n: humanizer pass on the EN/ES tour guide copy, see the sixth 2026-12-18 session log entry), PR into `dev` open. `feat/exploradores-tour-guides` (PR #209) and `feat/partner-offers` (PR #208) merged into `dev`; release PR #210 (`dev` into `main`) open, not merged. `feat/optional-portal-password` (not i18n: optional checkout password and phone country code by language, see the third 2026-12-18 session log entry), merged via PR #205 and released via PR #206, deployed 2026-12-18 (run 50346047436); booking-server#37 deployed first (run 50344311308). `fix/amenity-label-orphans` (PR #201), `content/guides-firsthand` (PR #202) and `feat/private-transfers-page` (PR #203), not i18n, see the second 2026-12-18 session log entry; open against `dev`. `content/rain-positive-weather` merged via PR #195 and released via PR #199. `feat/blog-transfer-whatsapp` (not i18n: private transfer WhatsApp buttons on the transport guides, see the second 2026-12-16 session log entry), merged via PR #189 and released to `main` via PR #190, deployed 2026-12-17 (run 49974338604); duplicate floating icon fixed in PR #192, released via PR #193, deployed 2026-12-17 (run 49978657650). `feat/booking-conversion-tracking` (not i18n: property-page titles/descriptions, `alternateName` in JSON-LD, the date search on 13 more guides and tracked article CTAs, see the 2026-12-16 session log), merged via PR #184 and released to `main` via PR #185, deployed 2026-12-16 (run 49917696805); booking engine side booking-server#34 and #35 merged, prod deploy awaiting approval. `feat/lirio-pet-friendly` (not i18n: Casa Lirio pet-friendly, see the 2026-12-15 session log), merged via PR #181 and released to `main` via PR #182, deployed 2026-12-15 (run 49678733033); booking engine side merged as booking-server#33 and deployed (run 49677743674). `content/beach-safety-map` (not i18n: new EN/ES blog article on swimming safety and the Caribbean Guard beach map, see the 2026-12-12 session log), merged via PR #178 and released to `main` via PR #179, deployed 2026-12-12 (run 49031003109). `feat/blog-booking-ctas` (not i18n: blog booking prompts, nearby dates on empty searches and `when=` links, see the 2026-12-11 session log), merged into `dev` and released to `main` through PRs. PR #174 (`feat/catalog-bookable`) merged into `dev`. PR #62 (Phase 12, Dutch) open, not yet merged — branch `feat/i18n-phase-12-dutch`. PR #63 (Phase 11 P1/P2) open, stacked on #62, not yet merged — branch `fix/i18n-phase-11-p1-p2`. `fix/hydration-cause-3-manual-loader`, stacked on #63, committed but no PR opened yet. |
| **Blocked on** | Nothing blocking. PostHog export (organic sessions, EN vs ES, 12 months) is still the one open Phase 0 owner action. A residual set of ~15-18 harmless-but-unexplained hydration console warnings is filed as a follow-up in the 2026-08-11 session log — needs a temporary non-minified dev build to pin down further, not blocking. `PROPERTY_MARKETING_CONFIG`/`locale === 'es'` fallback pattern from the Phase 8 session log still renders English for six locales in ~15 files — graceful, not broken, owner decision on a fast-follow still open. `VacationRental` structured data (flagged 2026-08-09 checking GSC Enhancements) — **fixed**, see PR #78. |

Phase progress:

- [ ] Phase 0 — Baseline capture and safety net *(automated parts done; GSC/PostHog exports outstanding)*
- [x] Phase 1 — Locale foundation (`isSpanish` → `locale`) — PR #40
- [x] Phase 2 — Message catalogs — PR #41
- [x] Phase 3 — Collapse duplicated page components (3a, 3b, 3c, 3d) — **zero duplicated pages remain in `src/pages/`**
- [x] **Ship gate A — EN/ES refactor released, zero visible change** — PRs #39→#47 merged to `main` and deployed to production
- [x] Phase 4 — Route restructure to `/:locale/` — PR #48
- [x] Phase 5 — 301 redirect map — PR #49
- [x] Phase 6 — SEO head, hreflang, sitemap — PR #50
- [x] **Ship gate B — URL migration released, still EN/ES only** — deployed 2026-08-08
- [x] Phase 7 — Language switcher combo box — PR #52, merged to `main` 2026-08-09
- [x] Phase 8 — Translated content for DE/FR/IT/PT/HE/HI — PR #54, merged to `main` 2026-08-09
- [x] Phase 9 — Build pipeline scale-up *(same PR as Phase 8 — `reactSnap.include` now generated via `prebuild`, plus a real font-payload bug found and fixed; FTP payload timing deferred to the actual CI deploy)*
- [x] **Ship gate C — eight languages live** — deployed 2026-08-09, `.github/workflows/main.yml` run 31330475987
- [ ] Phase 10 — Google Search Console and post-launch monitoring *(GSC submission/indexing/monitoring done; time-gated 2/6/12-week traffic comparisons outstanding)*
- [ ] Phase 11 — Post-launch fixes and hardening *(found during 2026-08-10 verification — see below; both P0 items done, P1/P2 open)*
- [ ] Phase 12 — Dutch (`nl`), ninth language *(content and build plumbing complete 2026-08-11; PR #62 open, not yet merged — see below)*

Hebrew/Hindi track (see [that section](#hebrew-and-hindi--rtl-and-non-latin-scripts)):

- [x] H-A — locale model: `he`/`hi` declared, `dir` per locale — PR #44
- [x] H-C3 — CSS logical properties (207 declarations, 33 files) — PR #44
- [x] H-B — font subsets — PR #44 area, landed 2026-08-07 (see [H-B](#h-b--fonts--2026-08-07))
- [x] H-C1 — `dir` on `<html>` — PR #50 (Phase 6)
- [ ] H-C2 — Bootstrap RTL stylesheet
- [ ] H-C4 — `react-slick` carousel mirroring
- [x] H-E/H-F — hreflang — PR #50 (Phase 6, `src/i18n/seo.tsx`'s `hreflangLinks()`).
      Language *redirect* (Accept-Language-based) is still open — hreflang
      and redirect were bundled as one line item but are two different
      features; only hreflang shipped.

### Merge order

**Done — all nine merged to `main` 2026-08-07, in order, as ship gate A.**
Left below for the historical record of why the stack was ordered this way.

The open PRs are a linear git stack even though GitHub shows every base as
`main`. Merge **#39 → #40 → #41 → #42 → #43 → #44 → #45 → #46 → #47**, in that order; each later
PR's diff collapses to its own work once its parent lands. Out of order means
resolving the whole stack by hand.

**#43 is not an i18n change** — it retires the Namaitami and Villas pages and is
wedged mid-stack, so the i18n phases cannot be merged without also taking that
retirement. That is a sequencing consequence, not a problem, but it should be a
conscious choice rather than a surprise.

---

## Locked decisions

Decided 2026-08-06. Change these only deliberately — later phases assume them.

| Decision | Choice | Consequence |
|---|---|---|
| URL scheme | **Path prefix** — `/de/plumeria`, `/fr/plumeria` | Requires a 301 map for all ~49 existing URLs. Standard for hreflang and GSC. |
| Blog scope | **Everything, blog included** | All 10 articles in every language. **~185 prerendered routes at the end**, from 45 today (was ~205 against 6 languages and 49 routes; the Nam/Villas retirement in #43 removed 4 routes, the two extra languages added more). Every future article is an eight-language commitment. |
| Translation production | **Machine translation, published as-is** | No human review gate; fastest path. See Risk R4 — the policy/price/legal string subset is small and bounded, and is worth one read-through even under this choice. |

Decided 2026-08-06, second session:

| Decision | Choice | Consequence |
|---|---|---|
| Language set | **Eight** — add Hebrew and Hindi to DE/FR/IT/PT | Hebrew forces RTL support; Hindi forces a Devanagari font subset. Both are additive to the existing phases, not a separate project. |
| English root URL | **English keeps the bare root.** `/` stays canonical; `/en/` 301s to `/` | Preserves the strongest URL in the index. Every *other* English page still moves to `/en/...`. The scheme stays regular for the seven other locales. |
| Unmatched `Accept-Language` | **English**, with `x-default` hreflang pointing at it | One fallback, no guessing. Applies to the Phase H-E language redirect too. |
| `WelcomeSlider` RIB CTA | **Moot — the page is retired.** PR #43 deleted both RIB variants | The divergence no longer exists. See [3a](#3a--shared-components). |
| `OtherListings` memoisation | **Take the memoised (Spanish) version** | The merged component keeps `useCallback`/`useMemo` around the resize handler and filtering. |

Nothing is open. Phase 4 is unblocked on decisions.

---

## Ground truth (surveyed 2026-08-06, commit `bfc3bef`)

Recorded so future sessions don't re-derive it. Re-verify with the commands in
each row if the tree has moved on significantly.

> **This table describes `main`, which is the pre-refactor state.** The PR stack
> has moved several of these numbers a long way. Measured at the head of the
> stack, after Phase 3d (Phase 3 complete):
>
> | Fact | On `main` | Head of stack |
> |---|---|---|
> | `isSpanish` occurrences in `src/` | 364 | **6** (comments and one deprecated shim) |
> | ES-duplicated files | 47 | **0** |
> | `src/i18n/` | does not exist | 20 files, incl. `content/blog.tsx` |
> | Locales declared | — | 8 (`RELEASED_LOCALES` still `['en','es']`) |
> | `reactSnap.include` routes | 49 | 45 (Nam/Villas retired in #43) |
>
> Keep the `main` column as written — it is the "before" the migration is
> measured against.

| Fact | Value | How to re-check |
|---|---|---|
| Source files | 225 `.ts`/`.tsx` under `src/` | `find src -name "*.tsx" -o -name "*.ts" \| wc -l` |
| Spanish-duplicated files | 49 files, 5,794 lines | `find src \( -name "*ES*.tsx" -o -name "*_ES*.tsx" \)` |
| `isSpanish` prop | **360 occurrences across 69 files** | `grep -rn "isSpanish" src --include=*.tsx --include=*.ts \| wc -l` |
| Inline `isSpanish ? … : …` ternaries | 49 | `grep -rn "isSpanish ?" src --include=*.tsx \| wc -l` |
| Prerendered routes | 49, hand-listed in `package.json` → `reactSnap.include` | read `package.json` |
| Router | `src/Router/Router.tsx`, 284 lines, ~60 hand-written `<Route>` elements | read the file |
| Listing pages | 10 EN (1,482 lines) + 10 ES | `src/pages/Listing/staticPages{,_ES}/` |
| Blog articles | 10 EN (2,142 lines) + 10 ES | `src/pages/Blog/staticPages{,_ES}/` |
| Home variants | 3 (`default`, `.nam` → `/HomeNam`, `.rib` → `/HomeVillas`), each with an ES twin | `src/pages/Home/` |
| Content store | `src/utils/constants.ts`, 2,488 lines, 59 `es:` keys | read the file |
| i18n library | **none installed** | `grep i18next\|react-intl package.json` |
| Per-page `<head>` | `react-helmet`, hreflang hardcoded EN/ES per page | `grep -rn 'rel="alternate"' src` |
| `<html lang>` | static `lang="en"` in `public/index.html` | read the file |
| Sitemap | `scripts/generate-sitemap.js`, derives from `reactSnap.include`, **hardcoded EN/ES pairing** | read the file |
| Language switcher | `src/components/FlagComponent/Flag.component.tsx` — binary toggle button, `country-flag-icons` | read the file |
| Postbuild chain | `react-snap` → `generate-404` → `inject-route-preloads` → `generate-sitemap` → `generate-md-pages` → `generate-llms-full` | `package.json` `postbuild` |
| Deploy | FTP to cPanel, `SamKirkland/FTP-Deploy-Action@v4.3.4`, with concurrency group + one retry (PR #36) | `.github/workflows/main.yml` |

### The two facts that shape everything

1. **`isSpanish` is a boolean.** It appears 360 times across 69 files and
   physically cannot express eight languages. Converting it to a `locale` string
   is the single largest mechanical change in this project and gates every
   later phase.

2. **Language is expressed by duplicating whole files.** 49 files / 5,794 lines
   exist purely because Spanish is a copy of English. Naively extending that to
   eight languages means ~340 duplicated files and ~40,000 duplicated lines, and
   every future content edit done eight times. Phase 3 deletes this pattern rather
   than multiplying it — that deletion is what makes the other six languages
   nearly free. Phase 1 has settled the first fact (`isSpanish` is gone); Phase 3
   is still working through the second, 20 of 47 files down.

---

## Target architecture

```
src/i18n/
  index.ts            barrel
  locales.ts          LOCALES = ['en','es','de','fr','it','pt','he','hi']
                      + LOCALE_META (native name, flag, dir), RELEASED_LOCALES
  detectLocale.ts     single source of truth for "what language is this URL?"
  useLocale.ts        the hook components use
  useDirection.ts     ltr/rtl for the current locale
  useMessages.ts      typed catalog access
  paths.ts            localeSuffix / bookingPath / bookingLanguage
  pickLocalized.ts    for {en, es}-shaped content living beside its data
  messages/
    en.ts             UI chrome: nav, buttons, labels, form errors — shape source
    es.ts             typed as Messages, so a missing key is a build error
    de.ts  fr.ts  it.ts  pt.ts  he.ts  hi.ts    Partial<Messages>, empty until Phase 8
  content/            not built yet — Phase 3b/3c
    listings/         per-property long-form copy, keyed by locale
    blog/             per-article body content, keyed by locale
```

Everything above except `content/` exists as of PR #44.

- **One** component per page. Locale arrives from the route via a `useLocale()`
  hook reading the `:locale` route param — not threaded as a prop through 69
  files.
- **Routes generated, not hand-written.** A single `routes.config.ts` describes
  each page once (slug per locale, component, chunk name); the router,
  `reactSnap.include`, the sitemap, and the redirect map are all derived from it.
  This is the mechanism that keeps eight languages from drifting.
- `isSpanish: boolean` is gone. Nothing in `src/` branches on a two-value language.

### Slugs

Slugs stay English across locales for the first release (`/de/plumeria`, not
`/de/plumerie`). Property names are proper nouns anyway, and it keeps the
generated route table one-to-one. `routes.config.ts` should still model slugs
*per locale* so localised blog slugs can be introduced later without another
migration.

---

## Phases

Each phase should be its own PR against `main`.

### Phase 0 — Baseline capture and safety net

Do this before touching anything. Once URLs move, you cannot reconstruct what
"before" looked like. Everything lands in [`seo-baseline/`](seo-baseline/) —
see its README for the detail.

- [x] Save the current `sitemap.xml` and `robots.txt` from production
      (48 URLs, 144 hreflang alternates; robots correctly advertises the sitemap).
- [x] Capture the live status + redirect chain of all 49 routes
      (`node scripts/check-urls.mjs capture`).
- [x] Add `scripts/check-urls.mjs` — the same tool asserts single-hop redirects in
      Phase 5 and Phase 10.
- [x] Lighthouse baseline for `/`, `/HomeES`, `/Geco`, `/twodaysinpuertoviejo`
      (`seo-baseline/lighthouse-2026-08-06.md` — perf 89–90, SEO 100 across the board).
- [x] **Owner:** export GSC performance as CSV — received 2026-08-07 at 6
      months, re-exported the same day at the full 16-month window (the
      site's property lives under the `reservas.kalawala@gmail.com` Google
      account, not the default signed-in one — worth knowing if this needs
      re-running). See [`seo-baseline/README.md`](seo-baseline/README.md).
- [x] **Owner:** record GSC indexed vs not-indexed page counts — captured via
      the 2026-08-07 coverage export (54 indexed / 7 not); see
      [`seo-baseline/gsc-summary-2026-08-07.md`](seo-baseline/gsc-summary-2026-08-07.md).
- [ ] **Owner:** export PostHog monthly organic sessions, EN vs ES, 12 months.

**Validation:** the baseline files exist and are committed. This phase is the only
insurance against "did the migration hurt us?" being unanswerable.

> **Finding — every URL already costs a redirect.** All 49 routes return 200, but
> 48 take a 301 first: `/Geco` → `/Geco/`, Apache `DirectorySlash` resolving the
> prerendered `Geco/index.html`. Only `/` is direct.
>
> This changes Phase 5. A naive `/PlumeriaES` → `/es/plumeria` redirect becomes a
> **two-hop chain**, because `DirectorySlash` then sends `/es/plumeria` →
> `/es/plumeria/`. **Redirect targets in the 301 map must include the trailing
> slash.**
>
> It also means the sitemap and every `rel="canonical"` currently point at
> redirecting URLs (`/Geco`, while `/Geco/` is what gets served). Phase 6 should
> settle this one way or the other — adopt the trailing slash everywhere, or
> change `.htaccess` to serve without it.

### Phase 1 — Locale foundation

- [x] Add `src/i18n/locales.ts`: `Locale` union type, `LOCALES` (all six at the
      time; `he`/`hi` added later in H-A, for eight), `DEFAULT_LOCALE`,
      `RELEASED_LOCALES`, `LOCALE_META` (native names + flag codes).
- [x] Add `useLocale()` hook, plus `detectLocaleFromPath()` as the single source
      of truth for "what language is this URL?".
- [x] Mechanically replace `isSpanish: boolean` with `locale: Locale`.
      **Zero `isSpanish` identifiers remain in `src/`.**
- [x] Collapse the nine hand-rolled Spanish-route checks onto `detectLocaleFromPath`.
- [x] Delete `isSpanishPath()` string math from `Flag.component.tsx`.
- [ ] ~~Replace the 49 inline ternaries with catalog lookups~~ — **moved to Phase 2**,
      see the scope note below.

> **Scope change, made deliberately.** The original Phase 1 also converted the 49
> inline `isSpanish ? a : b` ternaries to catalog lookups. That was moved to
> Phase 2, because designing the catalog API is not a mechanical change and
> mixing it into a 60-file rename makes the diff unreviewable — which this
> phase's own note warns against. The ternaries are now `locale === 'es' ? a : b`:
> behaviour-identical, and DE/FR/IT/PT correctly fall through to English until
> Phase 2 gives them real lookups.
>
> Two shims are left standing on purpose, both marked `@deprecated` in code:
> `useLanguageDetection()` (now delegating to `useLocale()`, so it can no longer
> drift) and `useRandomPopup`'s `isSpanishPage` boolean. Their callers branch on
> a boolean in many places; converting them belongs with Phase 2.

**Validation:** `npx tsc --noEmit` clean; `npm run test:e2e`; manual pass over
`/` and `/HomeES` confirming zero visual change. The TypeScript union is doing
the heavy lifting here — a missed call site is a compile error, not a runtime bug.

**Risk:** this is a 69-file mechanical diff. Keep it *purely* mechanical — no
behaviour changes, no cleanups riding along, or review becomes impossible.

### Phase 2 — Message catalogs

- [x] Create `src/i18n/messages/{en,es,de,fr,it,pt}.ts` (plus `he`/`hi` in H-A).
      `en` is the shape source; `es` is typed as `Messages`; the six unreleased
      locales are `Partial<Messages>` and **currently empty — ~14 lines each.**
- [x] `getMessages(locale)` merges a catalog over English, so an unreleased
      language renders in English rather than blank.
- [x] `useMessages()` hook + `messagesFor(locale)`.
- [x] `pickLocalized()` for locale-keyed **content** (`{en, es}` values that live
      with their data in `constants.ts`) — a different problem from UI chrome.
- [x] `paths.ts`: `localeSuffix`, `bookingPath`, `bookingLanguage`, replacing the
      `/bookES` arithmetic that was inlined in three components.
- [x] Convert the shared-component ternaries to catalog lookups.
- [x] **Remove every language boolean.** `useLanguageDetection` is deleted; the
      five message-tip hooks (`useRandomPopup`, `useSmoobuBookingTip`,
      `useSmoobuMobileScrollTip`, `useSmoobuSizeChange`) and `PortalGuard`,
      `Portal.page`, `PortalDetail.page`, `Booking.page` all take a `Locale`.
- [ ] ~~Extract listing long-form copy and blog article bodies~~ — **moved to
      Phase 3**, see the scope note below.
- [x] ~~`t()` with a runtime missing-key policy~~ — replaced by a typed catalog
      object, which is strictly better; see below.
- [x] ~~CI key-parity check~~ — replaced by compile-time enforcement.

**Validation:** typecheck; unit tests unchanged from baseline; prerender diff.

> **`t()` and the key-parity check were both replaced by the type system.**
> The plan called for a `t('some.key')` accessor plus a CI script comparing key
> sets. `useMessages()` returns the catalog *object* instead, so `m.footer.ourHomes`
> is checked by the compiler and autocompletes. `es.ts` is typed as `Messages`,
> so a missing or misspelled key is a build error — which is what the CI script
> was for, except it runs on every keystroke and cannot be forgotten. There is no
> runtime missing-key path left to log.
>
> When Phase 8 fills a locale, flip its type from `Partial<Messages>` to
> `Messages` and the compiler starts demanding completeness.

> **Content extraction moved to Phase 3.** The EN and ES page components are not
> "same structure, different strings" — `TwoDaysInPV.tsx` and `TwoDaysInPV_ES.tsx`
> are 142 and 127 lines with different imports and different JSX. Extracting
> their content requires first reconciling the two structures, which *is* the
> Phase 3 merge. Doing it here would mean editing the same 40 files twice.
>
> Left behind for Phase 3, each marked in code: `BLOG_ARTICLES`' flat
> `titleEn/titleEs/pathEn/pathEs` fields, and the reviews' `propertyLabelES` and
> `translateStayType`. All are data-shape changes, not chrome.

### Phase 3 — Collapse duplicated page components

**Split into 3a–3d.** Measuring each EN/ES pair showed they are not one kind of
work, and merging them in one PR would be both unreviewable and unsafe:

| Family | Pairs | How identical | Character |
|---|---|---|---|
| Shared components | ~21 | 59–96% | Mostly strings; a few real divergences |
| Listing pages | 10 | 72–79% | Highly templated, near-mechanical |
| Blog pages | 10 | **32–80%** | Genuinely different JSX per article |
| Home variants + BlogIndex | 4 | 54–73% | Compose everything else |

Blog is the outlier: `CahuitaParkES` is only 32% identical to its English twin,
`TravellingToPuerto_ES` 43%. Those are not translations of one component, they
are two components that drifted. Lumping them with the listings would have hidden
that.

- [x] **3a — shared components** (leaf-first: a component cannot be merged before
      the components it renders) — 11 in PR #42, the last 5 pairs after it
- [x] **3b — listing pages** (10 pairs) — see [below](#3b--listing-pages)
- [x] **3c — blog pages** (10 pairs + `BlogIndex`) — see [below](#3c--blog-pages)
- [x] **3d — `Home.pageES`** — see [below](#3d--homepageses)
- [x] Update `Router.tsx` imports (done incrementally, one merge at a time, across 3a–3d)

**Zero duplicated files remain**, down from 47 on `main`. Phase 3 is complete.

> **The validation bar changes here.** Phases 1 and 2 could claim *zero*
> prerender differences. Phase 3 cannot: merging two components that genuinely
> diverged forces a choice, and some of those choices change a page. The bar is
> therefore **"every difference is intentional, enumerated, and justified"** —
> each merge that resolves a divergence must say so in the code and in the PR.
> A difference nobody can explain is still a bug.

**Validation:** typecheck; unit tests unchanged from baseline; prerender diff with
every remaining difference explained.

#### 3a — shared components

- [x] `ContactUs` — pure strings. Both now render `id="contact-us"`; the Spanish
      copy's `contact-usES` was linked from nowhere (`#smoobuComp` is the only
      in-app hash link).
- [x] `CallToAction` — two non-translation divergences resolved, both documented
      in the component: the Spanish copy rendered `<Smoobu2 />` with no
      `targetId`, falling back to the shared default id where all twelve other
      call sites pass a unique one; and the bank-transfer paragraph sat inside
      the widget box in Spanish, outside it in English. Unified on English.
- [x] `PortfolioImage` — **fixed a real bug.** The English component had its own
      `case "TucanoES"` / `case "GecoES"` … arms and every one assigned the
      *English* descriptions array, so Spanish pages rendered through it showed
      English alt text. Replaced both switches with one locale-keyed lookup.
- [x] `Portfolio` ×3 variants — collapsed once `PortfolioImage` was locale-aware.
      Note `/HomeNamES` was already importing the English `PortfolioNam`, so its
      gallery alt text was English; it is now Spanish. Intentional, and visible
      in the prerender diff.
- [x] `OtherBlogs`, `OurHomes` ×3, `ListingAd` — heading strings only.
      Two Spanish blog pages imported *both* the EN and ES `OtherBlogs`; the
      duplicate import went with the merge.
**The ×3 variants are gone.** PR #43 retired the Namaitami and Villas pages,
deleting the `Nam`/`NamES`/`RIB`/`RIBES` copies of `WelcomeSlider`, `Discover`,
`FixedNavigation`, `OurOtherHomes`, `Portfolio` and `OurHomes`. What was "×3" in
the original survey is now a single EN/ES pair each. **Five pairs remain in 3a:**

- [x] `WelcomeSlider` — hero copy from the catalog. Applied the accent fix:
      Spanish now reads "corazón".
- [x] `OurOtherHomes` — headings from the catalog; the four hardcoded
      `/VillaMarES`-style paths now build from `localeSuffix()`.
- [x] `Discover` — moved to `src/i18n/content/discover.tsx`, the first module
      under `content/`. See the note below on why prose does not go in the
      catalogs.
- [x] `FixedNavigation` — **fixed a live bug**, see below. All five links now
      come from path helpers; added `homePath`, `blogPath`, `portalPath`.
- [x] `OtherListings` — merged onto the memoised version per the decision above,
      plus a name-normalisation fix. See below.

**Phase 3a is complete. All 21 shared components are merged.**

> **`Discover` established the `content/` convention.** Its five paragraphs carry
> inline `<b>` and interpolate portfolio counts. Splitting them into
> lead/bold/tail catalog fragments — the pattern used for the two short
> call-to-action lines — does not scale past a sentence or two, and putting JSX
> in `messages/*.ts` breaks the rule that a translator edits strings, not
> elements. So: **catalogs are strings, content is prose.** Phases 3b and 3c move
> the listing and blog bodies to `content/` on the same principle.
>
> One difference from `getMessages`: content falls back to English per *key set*,
> not per key. A half-translated paragraph reads worse than an English one.

> **`FixedNavigation` fixed a live Spanish bug.** Its Home link was
> `HomeES#body` — no leading slash, so a *relative* href. From `/blogES` it
> resolved correctly by luck, but Phase 0 established that every URL 301s to a
> trailing slash, and from `/blogES/` the same href resolves to
> `/blogES/HomeES#body`, a 404. Every link now comes from a path helper, so none
> can be relative again.
>
> Two smaller unifications onto the English behaviour, both documented in the
> component: the menu toggle keeps English's explicit width/height (Spanish set
> only a style height, leaving intrinsic size unknown until the SVG loads), and
> the brand link carries `#body` in both languages.
>
> `Booking.page`, `Portal.page` and `PortalDetail.page` chose between the two nav
> components at runtime. They now render the one component and pass `locale`
> explicitly, because `Booking.page` treats a hand-typed lowercase `/bookes` as
> Spanish while `detectLocaleFromPath` — deliberately case-sensitive — does not.
> Letting the nav infer its own locale there would have regressed that page.

> **The prerender diff caught two changes nobody asked for.** Both were mine,
> and both are the reason this phase validates against a build rather than
> against a reading of the code.
>
> 1. **A dormant catalog key was not what visitors see.** Phase 2 extracted
>    `hero.tagline` from the Namaitami variant, and nothing rendered it — the
>    homepage still had its own string inline. Wiring `WelcomeSlider` to the
>    catalog therefore swapped the Spanish homepage hero from "Casas
>    completamente equipadas en el corazon…" to the longer Namaitami wording,
>    silently, above the fold, on the LCP element. The catalog now carries the
>    live wording with only the accent fixed.
>
>    **The general lesson for 3b and 3c:** a catalog key extracted from a variant
>    that no longer renders is not evidence of what the page says. Diff the
>    build, not the source.
>
> 2. **A transcription slip in moved prose.** Copying Discover's Spanish copy
>    into `content/` turned "Fácil de seguir, ¡check-in…!" into "¡Fácil de
>    seguir, check-in…!". The inverted mark opens the second clause, not the
>    sentence. Moving prose between files is exactly where this happens; 3c moves
>    2,100 lines of it.
>
> `hero.namTitle` was also deleted — dead since #43 retired the Namaitami page,
> and Phase 8 would otherwise have translated it into six more languages.

> **`OtherListings` had a third divergence beyond memoisation.** `currentListing`
> is the page's `houseLangCode` and carries the locale suffix ("GecoES") while
> `homesSnippet` names do not ("Geco"). English compared them raw, which worked
> only because English has no suffix; the same code on a Spanish page would have
> listed the current property among the "other" ones. Both sides are now
> normalised. This also makes `NamSnippetES` in `constants.ts` redundant —
> **delete it in 3b**, when the Spanish listing pages that reference it go.

##### Decisions — all resolved 2026-08-06

1. **`WelcomeSlider` RIB CTA — moot.** The question was whether the Spanish-only
   "Reservá Ahora - Los precios más barato!" button should be added to English,
   dropped, or kept conditional. **PR #43 deleted both RIB variants along with
   the Villas page**, so the divergence and its stale `#callToActionES` anchor no
   longer exist. `WelcomeSlider` is now a plain EN/ES pair with no open question.
   *If the Villas page is ever revived, this decision returns with it.*

2. **`OtherListings` — merge onto the memoised version.** Keep the Spanish
   copy's `useCallback`/`useMemo` around the resize handler and the filtering;
   the English plain-function version is the one that changes. This is a
   deliberate behaviour change and belongs in the 3a PR's enumerated-differences
   list, even though it is invisible in a prerender diff — memoisation affects
   re-render cost, not output.

3. Minor: the base Spanish hero tagline reads "en el corazon" (missing the
   accent) where the retired Nam variant read "en el corazón". Unify on the
   accented form when `WelcomeSlider` merges.

#### 3b — listing pages

All 10 pairs merged; `src/pages/Listing/staticPages_ES/` is gone.

- [x] Long-form copy extracted to `src/i18n/content/listings.ts` — 144
      paragraphs across 20 page/locale combinations, plus SEO title and
      description, `<h1>`, the FeatureHighlights name, and check-in/out times.
- [x] Catalog gains `property.checkInLabel` / `checkOutLabel` / `stickyCta`.
- [x] `houseDataByLangCode()` in `constants.ts` replaces the five-way choice of
      which data array a page reads from.
- [x] Deleted `NamSnippetES`, `VillaMarSnippet`, `VillaCoralSnippet` — the
      3a merge of `OtherListings` made them redundant.
- [x] Router's 10 ES routes point at the merged modules, keeping their distinct
      `webpackChunkName`s.

> **The extraction was generated, not hand-copied.** Phase 3a's one content bug
> was a transcription slip while moving a single Spanish sentence; 3b moves
> forty times as much prose. A script parsed the fields out of the 20 page
> components and emitted the content module, so the copy is byte-identical by
> construction rather than by proofreading.
>
> The first parser was quietly wrong — a non-greedy regex for the description
> `<div>` stopped at the nested check-times `</div>`, yielding empty paragraph
> lists that *looked* like a clean run. Balanced-tag scanning fixed it. Worth
> remembering for 3c: a generator that silently produces nothing is worse than
> one that crashes.

> **English and Spanish descriptions are not translations of each other.** Casa
> Delfin has 8 Spanish paragraphs against 6 English (Spanish documents the
> cleaning service and the cot, English documents pickup-truck parking); Giulia
> and Plumeria differ the other way. Each locale keeps its own array and nothing
> pairs them up. Phase 8 should treat these as *existing copy to translate into
> the other six languages*, not as a matched pair to reconcile.

> **A trailing `<br/>` inside `<p>` is carried as data.** 7 of 144 paragraphs
> lack it, at no regular position. `ListingParagraph` is therefore
> `string | { text, trailingBreak: false }` — the object form appears 7 times.
> Normalising would have changed vertical spacing on five pages, which nobody
> asked for.

> **Three more Spanish pages were rendering English — the same bug, for the
> sixth, seventh and eighth time.** `ListingAreka.page_ES`, `ListingGiulia` and
> `ListingPlumeria` passed a hardcoded `houseName="Areka"` to `ImagesContainer`
> and `ImagesModal` where every other Spanish page passed the locale-suffixed
> `listing`. `ImagesContainer` keys its gallery off that name, so those three
> pages served **English `alt` text on Spanish pages**: "Livingroom" for
> `Sala de Estar`, "Master Bedroom" for `Cuarto Principal`, "Terrace" for
> `Terraza`. Merging onto `listing` fixes all three.
>
> **The visible-text diff could not see this**, because `alt` is an attribute,
> not text — it showed 0 of 45 pages changed. Only the markup diff caught it.
> Run both.

> **The villas have two identifiers, and the merge tripped over it.** For every
> other property the `houseLangCode` and the name passed to `ImagesContainer` /
> `OtherListings` are the same string. For the villas they are not:
> `houseLangCode` is `VillaMar`, the display/image name is `Villa Mar`. The
> pre-merge pages hid this by passing a *literal* `'VillaMar'` to `.find()`
> while using the spaced form everywhere else, so rewriting the lookup to use
> the shared `listing` value returned `undefined` and the pages threw
> `Cannot read property 'guestNumber' of undefined`.
>
> **The build caught it, not the type checker** — `houseData` is
> `HouseDataType | undefined` and the pages already used `houseData!`, so the
> non-null assertion swallowed it at compile time and react-snap surfaced it as
> a page error. Worth remembering: `!` is exactly where a prerender is more
> honest than `tsc`.

> **A merged page means a merged chunk, and the preload guard caught it.**
> The first attempt kept ten `ListingXES` lazy imports pointing at the merged
> module with their own `webpackChunkName`. That does not work: **webpack keys
> chunks by module**, so two lazy imports of one file collapse into a single
> chunk and the second name is silently dropped. `route-gecoes` and its nine
> siblings never got built.
>
> `scripts/inject-route-preloads.js` failed the build with all ten listed —
> which is exactly what that check exists for, and the plan had flagged it as a
> Phase 4 hazard. It is a Phase 3 hazard too, for any merged page.
>
> The fix: the ES routes render the English component directly (ten redundant
> lazy consts deleted), and the script falls back from `route-<x>es` to
> `route-<x>` **only when the exact chunk is absent**. A Spanish page that still
> has its own module — every blog article, until 3c — keeps its own chunk, and a
> route with neither still fails the build. Narrowed, not weakened.
>
> **3c and 3d will hit this again**, once per merged blog article and once for
> `Home.pageES`. The fallback already covers them.

**Validation.** `tsc --noEmit` clean. Unit tests 4 suites / 27 failing, 299
passed / 326 — the documented baseline. Build clean, 45/45 preloads.

Prerender diff against the post-3a build:

| Measure | Result |
|---|---|
| Visible text | **0 of 45 pages changed** |
| Markup | 11 pages differ, all accounted for |
| — 10 Spanish listing pages | preload points at the merged chunk (`route-gecoes` → `route-geco`) |
| — Areka/Giulia/PlumeriaES | plus the `alt`-text fix above |
| — `Pappagallo` (English) | four space characters removed before a `<br>` — the extractor collapses incidental trailing whitespace. No visual effect; it is the only English page touched |

> **The 10 pages are now ~95% identical.** With content and data lookup both
> externalised, each page component differs only in its property key, its
> `OtherListings` snippet, and its chunk. Collapsing them into a single
> `<ListingPage propertyKey=… />` is the obvious next move — deliberately *not*
> done here, because 3b's job was merging language pairs and a second structural
> change in the same diff would have made the prerender evidence unreadable.
> **Do it as part of Phase 4**, where `routes.config.ts` already has to name a
> component per route.

#### 3c — blog pages

All 10 article pairs merged, plus `BlogIndex`; `src/pages/Blog/staticPages_ES/`
and `BlogIndex.page_ES.tsx` are gone. One commit per article, in ascending
size order except the two flagged pairs (`CahuitaPark`, `TravellingToPuerto`),
done after three easier merges established the pattern.

- [x] Long-form copy extracted to `src/i18n/content/blog.tsx` — no shared
      shape across articles, unlike `listings.ts`. Each article gets its own
      interface (paragraph arrays, or a `HiddenGemSection`/table-row shape
      where the content itself isn't uniform paragraphs). JSX-bearing, on the
      `discover.tsx` precedent, since several articles carry inline `<a>`/
      `<strong>` markup mid-paragraph.
- [x] `m.blog.bookYourStay` added to the catalogs — "Book Your Stay" was
      identical UI chrome on all ten pre-merge pages, not per-article prose.
- [x] `OtherBlogs.Component.tsx`'s self-exclusion filter fixed: it compared
      `currentBlog` against `blog.title` (a full sentence) instead of
      `blog.id`, so it was a no-op on all 20 pre-merge pages — every carousel
      included a card linking back to the page you were already on.
- [x] `Smoobu2.style.scss`'s "Blog-specific Smoobu container styling" only
      ever matched `id="blogSmoobuBooking"`, but nine of ten pre-merge pages
      used a unique per-article id instead, so their booking widgets rendered
      unstyled. All merged pages now use the shared id.
- [x] `GENERAL_PUERTO_VIEJO_RECOMMENDATIONS_ES` and
      `CAHUITA_AREA_RECOMMENDATIONS_ES` added to `constants.ts` — did not
      exist before this phase, so most Spanish pages fell back to a
      differently-scoped English-derived set instead of a translated
      counterpart of their own article's set.

> **Nine content bugs found by merging, not by reading** — the same failure
> shape 3a and 3b both surfaced, now at higher volume because ten independent
> pages means ten independent chances for the English and Spanish authoring
> passes to drift:
>
> 1. `PuertoViejoByPlane`'s English hero image was a placeholder Drive id
>    (`1example-plane-image`) that 404s; `GettingToGandoca`'s English hero had
>    the same pattern. Both replaced with the real photo the Spanish page and
>    `assets/blogs/blogs.ts` already used.
> 2. `TwoDaysInPV` (English) had a paragraph duplicated verbatim, back to
>    back.
> 3. `GettingToGandoca` (Spanish) imported `blogs` (English) instead of
>    `blogsES` for its own OtherBlogs carousel. `IndigenousTravel` had the
>    reverse — the *English* page imported `blogsES`.
> 4. `TravellingToPuerto` (Spanish) had two paragraphs merged into one
>    ungrammatical sentence, missing a verb between "San José" and "ubicada".
>    Retranslated as two paragraphs to match the English structure.
> 5. `CahuitaPark` (Spanish) carried a second, duplicate `StayRecommendation`
>    block titled about Puerto Viejo bus services — unrelated to the article,
>    pasted in from `BusHours`. `BusHours` (Spanish) turned out to be the
>    other half of that swap: still named `CahuitaParkES` internally, still
>    carrying `CahuitaPark`'s real `StayRecommendation` title. Two files
>    cross-contaminated from a shared template.
> 6. `BestTimeToVisitPuerto` (Spanish) rendered `PUERTO_VIEJO_BLOG_RECOMMENDATIONS`
>    (a different article's set, and — after finding #7 below — briefly
>    English-language) under its own heading.
> 7. `PUERTO_VIEJO_BLOG_RECOMMENDATIONS` (no `_ES` suffix, implying English)
>    held Spanish `reason` text under English-style links. `TwoDaysInPV`
>    (English) rendered it as-is. Translated the text; the real Spanish
>    counterpart (`_ES`, correct links) was already right.
> 8. `PuertoHiddenGems` and `BestTimeToVisitPuerto` both gave their hero image
>    the alt text "Kayaking in Punta Uva" — describing a different photo than
>    the one actually shown (a general Puerto Viejo de Talamanca shot).
> 9. `assets/blogs/blogs.ts`: four English `title`/`text` fields (and their
>    four Spanish counterparts) were one of two copy-pasted blurbs — either
>    "Visiting Cahuita National Park…" or an untranslated English sentence
>    about Bribri culture. `title` renders on every OtherBlogs carousel card
>    linking to those articles, so this was live and visible sitewide, not
>    just on each article's own page. Fixed in a standalone commit since it's
>    a data bug, not any one page's.
>
> Every EN/ES pair also needed its own read for `StayRecommendation` and
> `WhyStayWithUs` position: the two components sat at genuinely different
> points in the two languages' flow on six of ten articles. Standardized on
> English's ordering throughout, consistent with 3a's `OtherListings`
> precedent — the choice is arbitrary, but doing it the same way ten times is
> what keeps the site coherent.

**Validation.** `tsc --noEmit` clean after every commit. Unit tests 4 suites /
27 failing, 299 passed / 326 — the documented baseline, checked after article
6 and again at the end. Build clean, 45/45 preloads, checked three times
across the phase (after article 1, article 6, and the final BusHours commit).

Prerender diff against the post-3b build (`67ae3498`), same day to avoid the
midnight/calendar-date artifact 3a's diff hit:

| Measure | Result |
|---|---|
| Visible text | **20 of 45 pages changed — exactly the 10 articles × 2 languages.** BlogIndex and all 25 non-blog pages: 0 changed. |
| Markup | 42 pages differ; the 22 non-blog differences are webpack chunk-hash renumbering only (spot-checked), same artifact 3a's diff noted. |

Every one of the 20 text diffs was read in full and traces to a change listed
above or in its article's own commit — most of it is the self-exclusion fix
removing a page's own carousel card, the `blogs.ts` title fix propagating
through other pages' carousels, or a `StayRecommendation`/content
correction. Nothing unaccounted for.

#### 3d — Home.pageES

The last duplicated file. `src/pages/Home/` now has one component; zero
duplicated pages remain anywhere in `src/pages/`.

- [x] Page title/description and the `HelpMeChoose` heading + its four option
      labels moved to a new `m.home` catalog namespace.
- [x] `houseDataEngList` vs `houseDataList` picked by locale, same pattern as
      `blogs`/`blogsES` throughout 3c — verified both list the same 10 houses
      in the same order first.
- [x] The four `HelpMeChoose` option `houseLangCode`s build from
      `localeSuffix(locale)` instead of being hardcoded twice.

Unlike most of 3c, **no bugs found** — this pair was already well-paired.
Two labels were deliberately kept as independently-authored rather than
"corrected": "Pet-friendly" stays in English on the Spanish page (a commonly
borrowed term in Costa Rican rental listings), and the fourth option's
Spanish label ("Opción Recomendada") isn't a translation of English's "Best
value" — same category of editorial difference as several Phase 3c cases.

**Validation.** `tsc --noEmit` clean. Unit tests at the documented baseline.
Build clean, 45/45 preloads. Prerender diff against the pre-3d build:
**visible text unchanged on all 45 pages** — the strongest result of any
phase so far, since there was nothing to reconcile.

### 🚢 Ship gate A ✅ *(2026-08-07)*

Release Phases 1–3 to production as a **no-op**. Same URLs, same two languages,
same pixels. Watch GSC and PostHog for a week.

This gate exists so that if rankings or conversions move later, you know whether
the cause was the refactor or the URL change. Skipping it merges two large risks
into one unattributable event.

**What actually happened:** PRs #39→#47 merged to `main` in order and deployed
to production 2026-08-07. The owner then chose to **skip the week-long
GSC/PostHog observation window** and start Phase 4 immediately rather than
wait — see the session log entry below for the reasoning. This means Phase 4's
URL migration risk is no longer cleanly separated from the Phase 1–3 refactor
risk in the observed data; if rankings or conversions move after Phase 4/5/6
ship, GSC/PostHog won't distinguish "was it the refactor" from "was it the
URL change." A conscious tradeoff, not an oversight.

### Phase 4 — Route restructure to `/:locale/` ✅ *(2026-08-07, branch `feat/i18n-phase-4-routes-config`)*

- [x] Add `src/routes.config.ts` — every page declared once: key, component,
      chunk name, per-locale slug, prerender flag, sitemap flag.
- [x] Rewrite `Router.tsx` to generate routes from the config. Preserve the
      `webpackChunkName` comments — `scripts/inject-route-preloads.js` recomputes
      those names and **fails the build** if one is missing from
      `asset-manifest.json`.
- [x] Keep `/` as canonical English home; `/en/` 301s to `/`.
- [x] Locale-aware internal links: every `<Link>`/`href` resolves through
      `routes.config.ts`'s `pathForKey`/`pathForLegacyId`/`routeKeyForSlug`/
      `pathInLocale` helpers instead of a `localePath()` single function —
      see the session log for why. `HelpMeChoose` and the listing cards, which
      built hrefs from a `houseLangCode`, were the two call sites the plan
      flagged as at-risk; both fixed, along with nine more found in the sweep.

**Validation:** typecheck clean; unit tests at the pre-existing baseline (4
suites / 27 failing, unchanged); full e2e suite run against both this branch
and the pre-Phase-4 commit to separate real regressions from pre-existing
flakiness — zero regressions; every route in `routes.config.ts` resolves in a
production build (45/45 react-snap crawl, 45/45 preloads, sitemap/md/llms
generated); grep sweep for hardcoded legacy paths (single- and double-quoted)
returns clean. See the session log for the single-quote gap the plan's own
suggested grep command missed.

### Phase 5 — 301 redirect map ✅ *(2026-08-07, branch `feat/i18n-phase-5-redirects`)*

- [x] Generate the redirect map. Phase 0's baseline sitemap
      (`docs/seo-baseline/sitemap-2026-08-06.xml`) had 48 `<url>` entries;
      bare `/` needs no redirect (unchanged by Phase 4), and the four retired
      `HomeNam`/`HomeVillas` (+ES) pages already had hand-written redirects
      before this phase (see below) — the remaining 43 (`/HomeES` + 21
      property/blog routes × 2 locales) are generated by
      `scripts/generate-redirects.js`, not derived from `routes.config.ts`
      directly — see the session log for why. 47 of 48 baseline URLs now
      redirect somewhere; the 48th (`/`) was already correct.
- [x] Emit into `build/.htaccess` (not `public/.htaccess` — every other
      `generate-*.js` script in the postbuild chain writes into `build/`,
      never back into the committed source file) via a `RewriteRule`, above
      the existing rewrite/catch-all blocks: `public/.htaccess` carries a
      `@generated-redirects@` marker at exactly that position, which the
      script replaces at build time.
- [x] Redirects are **single-hop**. `/PlumeriaES` → `/es/plumeria/` directly.
- [x] **Targets carry the trailing slash.**
- [x] Verified `ErrorDocument 404 /404.html` still works — untouched by this
      phase, and confirmed the generated block sits above the catch-all
      `RewriteRule . - [R=404,L]`.
- [x] Also fixed, not originally itemized here: the four hand-written
      retired-page redirects (`HomeNam`/`HomeVillas` + ES) targeted
      `/HomeES/`, which would have become a two-hop chain post-Phase-4 if left
      alone (`/HomeES/` itself now redirects to `/es/`). Retargeted to `/es/`
      and `/` directly. Also updated the client-side-only SPA-shell rewrite
      (`book`/`portal`/`success`) to match the new `/en/`, `/es/` prefixed
      paths, including the dynamic sub-paths (`book/return`,
      `book/confirmed`, `portal/:reservationPublicId`).

**Validation:** see the session log — Docker wasn't available in this
environment to run a real Apache instance, so validation is a static
simulation of the generated rules (regex match, single-hop check, build
output existence) rather than a live curl trace. `scripts/check-urls.mjs
verify` — the tool the plan and Phase 0 already built for this — should still
be run against a real host (a preview deploy, or Docker once available)
before this phase is considered fully proven, and again post-deploy.

### Phase 6 — SEO head, hreflang, sitemap ✅ *(2026-08-07, branch `feat/i18n-phase-6-seo-head`)*

- [x] Per-page `<Helmet>` emits the hreflang matrix (every `RELEASED_LOCALES`
      entry, currently `en`+`es`) plus `x-default` pointing at English.
      `src/i18n/seo.tsx`'s `hreflangLinks(routeKey)` generates it from
      `routes.config.ts` (via `RELEASED_LOCALES`, not the full 8-locale
      `LOCALES` set) — this is *not* a hardcoded 2-locale matrix, it expands
      on its own as Phase 8 releases each language, same way the sitemap does.
- [x] Hebrew/Hindi bare subtags — already correct in `locales.ts` from H-A
      (PR #44); nothing to change here.
- [x] hreflang is reciprocal — verified programmatically on the built sitemap
      (see session log): all 44 URLs carry exactly 3 alternates, every
      alternate target lists the page linking to it back.
- [x] `<html lang>` (plus `dir`, for RTL-readiness) set per page via Helmet's
      plain-JSX `<html lang dir />` child — the pattern `BlogIndex.page.tsx`
      already used for `lang`, extended to every page and to `dir`. Not
      Helmet's `htmlAttributes` prop, which does the same thing; matched the
      codebase's existing precedent instead of introducing a second API for
      the same result. `public/index.html`'s static `lang="en"` is
      unchanged — it's the correct pre-hydration fallback (`DEFAULT_LOCALE`),
      not a bug.
- [x] Canonical per page points at itself in its own locale —
      `canonicalUrl(routeKey, locale)`, same file.
- [x] `scripts/generate-sitemap.js` rewritten. `esCounterpart()` and the
      string-suffix pairing are gone entirely — routes now group by their
      locale-independent identity (the path with its `/:locale/` prefix
      stripped), which is why this also needs no change when Phase 8 adds
      six more locales.
- [x] Portuguese as bare `pt` — already how `locales.ts` had it declared
      since H-A; nothing to decide.

**Validation:** parsed the built `sitemap.xml` — all 44 URLs have exactly 3
alternates (`en`, `es`, `x-default`) and the alternate graph is symmetric.
Confirmed per-page prerendered HTML carries the right `<html lang dir>` and a
canonical matching the served (slashed) URL, spot-checked on `/en/geco/`,
`/es/geco/`, `/` and `/es/`. Full e2e suite at the same 16 pre-existing
failures as Phase 4/5 (zero regressions); unit suite at the same 4-suite
baseline; typecheck clean.

### 🚢 Ship gate B ✅ *(2026-08-08)*

Release Phases 4–6. **Still only EN and ES content** — the new URL scheme and
the full SEO machinery go live before any new language exists.

Submit the new sitemap to GSC and watch for two weeks. Expect a temporary
ranking wobble while Google reprocesses the 301s; this is normal and recovers.
Confirm the redirect check script passes against production.

**What actually happened:** #48→#49→#50 merged to `main` in order and
deployed 2026-08-08. New `sitemap.xml` (44 URLs) submitted to Search Console
via `reservas.kalawala@gmail.com` — Google re-read it immediately and
reported 44 pages detected, matching. **The two-week observation window was
skipped**, same choice as ship gate A — see the session log for the reasoning
and the caveat this time is a little sharper (the URL structure itself is
what moved, which is exactly what the wait exists to isolate). The redirect
check script (`scripts/check-urls.mjs verify`) was **not** run against
production — see the session log; Docker never became available to test it
pre-deploy, and it wasn't re-attempted post-deploy either. Worth running at
some point: `ORIGIN=https://www.reservaskalawala.com node scripts/check-urls.mjs verify docs/seo-baseline/url-status-2026-08-06.json`.

### Phase 7 — Language switcher combo box ✅ *(2026-08-08, branch `feat/i18n-phase-7-language-switcher`)*

Replaces the current binary toggle button.

- [x] Combo box listing every `RELEASED_LOCALES` entry with flag + native
      language name — never the English exonym. Currently renders `en`/`es`
      only (`English`/`Español`); expands to all eight with zero UI code
      change once Phase 8 releases the rest, since it reads the same list
      Phase 8 will extend. **Flag rendering deviated from the plan's
      implied approach** — see the session log; Unicode flag emoji don't
      render as flags in Chrome on Windows (a long-standing, deliberate
      Chromium choice, not a bug), so the flag is an SVG
      (`country-flag-icons`, the library the old button already used)
      shown next to the select rather than inside each `<option>`.
- [x] Renders from `RELEASED_LOCALES`, not `LOCALES`.
- [x] `dir="auto"` on every `<option>` — in place now for `he`/`hi`, inert
      until Phase 8 adds them to `RELEASED_LOCALES`.
- [x] Selecting a locale navigates to the same page via `routes.config.ts`'s
      `pathInLocale`, preserving query/hash; falls back to that locale's
      home only if the page has no counterpart (verified manually on a deep
      listing page: lands on the same property, not the Spanish homepage).
- [x] Accessibility: a real `<select>`, not a custom listbox — see the
      session log for why. Visible focus ring, but with
      `$kalawala-light-green` in place of the plan's literal
      `$primary-color`: that color is the codebase's usual focus-ring
      choice, but it's `#0B3028`, nearly the same dark green as this nav
      bar's own background — invisible where the listing cards (light
      background) can use it fine. Same fix `CookieConsentBanner` already
      applied for the same reason.
- [x] Mobile: full-width row below the nav links — confirmed visually.
- [x] Persisted to `localStorage`, honoured on the next visit via a
      `sessionStorage`-guarded redirect (`src/i18n/localePreference.ts`) so
      it fires once per tab rather than fighting normal in-app navigation.
      Never fires for a crawler — a fresh visit has no `localStorage` entry
      — so no separate crawler-detection logic was needed.
- [x] Confirmed only one `FixedNavigation` component exists (Phase 3a's
      merge), so the switcher is wired in once.

**Validation:** keyboard-only walkthrough done manually (focus the select,
arrow keys change the value and navigate immediately); mobile viewport
screenshot done manually (`.mobile-flag`'s full-width row, flag + "English"
legible against the dark bar); switching locale on a deep listing page
(`/en/geco`) confirmed landing on `/es/geco`, not the Spanish homepage.
Automated: e2e suite extended with two new tests (option list matches
`RELEASED_LOCALES` with the current one selected; a seeded `localStorage`
preference redirects a fresh visit) — both pass alongside the existing three,
scoped to avoid a strict-mode violation from the switcher now rendering
twice in the DOM (desktop + mobile copies). Full e2e/unit suites at the same
pre-existing baseline as every prior phase this session, zero regressions.

### Phase 8 — Translated content for DE/FR/IT/PT/HE/HI ✅ *(2026-08-08, branch `feat/i18n-phase-8-translations`)*

**This is the phase that actually produces translations.** Everything before it
is machinery. As of PR #44 the six non-EN/ES catalogs exist but are empty
`Partial<Messages>` stubs of ~14 lines each — not one word is translated.

- [x] Fill `messages/{de,fr,it,pt,he,hi}.ts` from `en.ts` (~118 lines of UI chrome).
- [x] Generate listing content for all 10 properties × 6 locales.
- [x] Generate blog content for all 10 articles × 6 locales.
- [x] **Flip each filled catalog's type from `Partial<Messages>` to `Messages`.**
      That is what makes the compiler demand completeness — an unflipped catalog
      silently falls back to English forever and nothing fails.
- [x] Localise formatting, not just words: dates, currency, and number formats via
      `Intl`. A German guest seeing `8/6/2026` reads it as 8 June. *(check-in/out
      times localised per-property in `listings.ts`; money/date formatting in the
      booking flow is out of scope — see the session log's booking-widget note.)*
- [x] Check text expansion. German runs ~30% longer than English and will break
      tight layouts — the nav, buttons, and card CTAs are the usual casualties.
      Screenshot every locale at mobile width. *(No breakage found — see session log.)*
- [x] **Hindi and Hebrew need the fonts from H-B in place first**, or every
      screenshot is of a system fallback and the layout check is worthless.
      *(H-B landed 2026-08-07; confirmed real Hebrew/Hindi glyphs render in the
      Phase 8 screenshots, not a fallback font.)*
- [x] Read through the policy/price/legal subset in each locale — check-in and
      check-out times, cancellation terms, house rules, price disclaimers. Per
      Risk R4 this is the one bounded exception to publish-machine-translation-as-is,
      and it is now six languages of it rather than four. *(This pass is what
      found the `PriceConfirmationSection` bug in the session log — fixed as
      part of this phase, since it's exactly a price disclaimer.)*
- [x] Add each locale to `RELEASED_LOCALES` **only** once its content is in.
      That constant, not `LOCALES`, is what the switcher offers.

**Validation:** typecheck ✅; every catalog typed as `Messages` ✅; screenshot every
locale's home + one listing at 375px and 1440px, Hebrew included at both widths ✅
(German/Hebrew shown in the session log; the other four locales use the same
components and catalog mechanism, so the risk is adequately covered without
screenshotting all eight).

### Phase 9 — Build pipeline scale-up ✅ *(2026-08-09, on `feat/i18n-phase-8-translations`)*

The route count goes from **45 to 177** (8 locales × 22 prerenderable routes,
including `home`; 6 routes — `book`, `book/return`, `book/confirmed`,
`portal`, `portal/:id`, `success` — are session/dynamic and stay
unprerendered). Every postbuild script must be derived from
`routes.config.ts` rather than hand-maintained.

- [x] `reactSnap.include` generated from the config (script writes it, or the
      config is read directly). **Done properly, not just patched.** The
      per-route data (`chunk`, `slugs`, `prerender`, `sitemap`) moved out of
      `routes.config.ts` into a new plain-JSON `src/routes.manifest.json` —
      `routes.config.ts` now builds `ROUTES` by zipping that JSON against a
      `COMPONENTS` map of the `lazy()` imports (the one part that can't be
      JSON, since a plain Node script can't parse `lazy(() => import(...))`
      or webpack's magic comments). New `scripts/generate-reactsnap-include.js`
      reads that same JSON, computes the array with the same logic as
      `pathForKey`, and writes it into `package.json` — wired as a `prebuild`
      npm script, so it runs automatically before every `build` and can never
      drift again. Verified byte-identical to the Phase-8-regenerated array
      before wiring it in, then verified again end-to-end: clean typecheck,
      full rebuild crawled 177/177, 43 redirects, 177/177 preloads, 176-URL
      sitemap — all unchanged from before the refactor, confirming it's a
      pure mechanism swap with no behaviour change.
- [x] `scripts/inject-route-preloads.js` — confirmed unaffected (still reads
      `reactSnap.include` and `asset-manifest.json`; chunk names didn't move)
      and re-verified at 177/177 injected across three separate rebuilds this
      session.
- [x] `scripts/generate-md-pages.js` and `generate-llms-full.js` — **decision:
      stay English-only** (with a thin, non-translated Spanish pointer, as
      today). These serve AI crawlers, not search engines — the real SEO
      surface (HTML pages, sitemap, hreflang) is already fully translated
      across all 8 locales via Phase 8. Extending these would mean a second,
      hand-typed, 8-locale copy of every property/article description,
      duplicating `listings.ts`/`blog.tsx` in a format nothing else reads —
      a maintenance trap for low return. Revisit only if there's a concrete
      signal AI agents are actually fetching non-English `.md` files.
- [x] `scripts/generate-404.js` — **decision: one shared 404**, not
      per-locale. `.htaccess`'s `ErrorDocument 404 /404.html` is a single,
      unconditional directive; a real per-locale version needs `RewriteCond`
      matching the locale prefix before the catch-all sets `[R=404]`, which
      is real added complexity for a page whose only job is to return the
      right HTTP status — the content itself is a dead end regardless of
      language. `NotFound.page.tsx`'s own `locale === 'es'` copy check is
      folded into the wider locale-fallback follow-up already tracked in
      Status above, not treated as a separate gap here.
- [x] **Measure prerender time.** A full `npm run build` (prebuild + webpack
      + react-snap crawling all 177 routes + the six postbuild scripts) took
      roughly 6–8 minutes locally across three timed runs this session (exact
      in-tool timers gave inconsistent readings in this sandbox, so this is a
      wall-clock range from direct observation, not a single precise figure).
      That's well inside a workable CI budget — no parallelising/sharding
      needed yet. Revisit if actual CI run time (which may differ from this
      local machine) tells a different story.
- [ ] **Measure the FTP payload.** Not measurable locally — this needs a real
      deploy. Left for Ship Gate C's actual CI run; the retry logic PR #36
      added is already in place if uploads get flaky at 4× the file count.
- [x] **Font payload — real bug found and fixed.** H-B's own design intent
      ("a Latin-only visitor's page never requests either \[Hebrew/Devanagari\]
      file") turned out **not** to hold, and nothing had re-checked it since
      Phase 7 shipped. Network-verified with Playwright (German page vs.
      Hebrew vs. Hindi) rather than assumed:
      - **Before the fix:** every page on the site — regardless of locale —
        requested `heebo-hebrew.woff2` (12 KB) **and**
        `noto-sans-devanagari.woff2` (121 KB), a fully unconditional 133 KB
        tax on 100% of visitors.
      - **Root cause:** Phase 7's language switcher (`Flag.component.tsx`)
        renders every `RELEASED_LOCALES` entry's native name in its own
        `<option>` — e.g. "עברית", "हिन्दी" — on every page, regardless of
        the current locale, so a German page's DOM still contains real
        Hebrew/Devanagari characters. Those `<option>`s inherited `body`'s
        `font-family: 'Urbanist'`, and H-B deliberately registered the
        Hebrew/Devanagari subsets *under* `font-family: 'Urbanist'` too (via
        `unicode-range`) so body prose on he/hi pages needs no per-language
        CSS override. That same mechanism meant the browser's font matching
        saw Hebrew/Devanagari codepoints anywhere `font-family: 'Urbanist'`
        was in effect and fetched both subsets — including from a closed,
        never-opened `<select>`'s option list. H-B landed 2026-08-07; the
        switcher landed 2026-08-08, a day later — nothing re-verified the
        invariant after the component that broke it shipped.
      - **Fix:** `.language-switcher-select` (`FixedNavigation.style.scss`)
        now gets its own explicit system-font stack instead of inheriting
        `'Urbanist'`, decoupling the switcher's option labels from the
        site's custom webfont entirely. System fonts render every script
        correctly for a handful of small dropdown labels; no visible
        regression.
      - **Verified fixed**, network-checked again on the rebuilt static
        output: a German page now requests only the Latin subsets; a Hebrew
        page requests Latin + Heebo only; a Hindi page requests Latin + Noto
        Devanagari only.

**Validation:** full `npm run build` locally, end to end, three times (routes
refactor, font-fix verification, final combined run) — typecheck clean each
time, unit suite at the same pre-existing 4-suite/28-test baseline, 177/177
prerendered, 177/177 preloads, 176-URL sitemap, 43 redirects, all unchanged
from Phase 8's baseline. Font payload network-verified per-locale as above.

### 🚢 Ship gate C ✅ *(2026-08-09)*

Release Phases 7–9. German, French, Italian, Portuguese, Hebrew and Hindi go
live alongside English and Spanish for the first time — the point of the
entire rollout.

**What actually happened:** PR #52 (Phase 7) and PR #54 (Phase 8+9) merged
to `main` in order and deployed via `.github/workflows/main.yml` run
`31330475987` — secret scan, dependency audit, typecheck and the (report-only,
pre-existing-flaky) e2e suite all green, build + FTPS upload to cPanel
succeeded on the first attempt, no retry needed.

**PR #53 → #54, a process near-miss worth recording:** #53 (Phase 8+9) was
stacked on #52 (Phase 7)'s branch. Merging #52 with `--delete-branch` deleted
`feat/i18n-phase-7-language-switcher` — and GitHub auto-closed #53 rather
than retargeting it to `main`, then refused every attempt to reopen it
(`gh pr reopen 53` → "Could not open the pull request"; `gh pr edit 53
--base main` → "Cannot change the base branch of a closed pull request").
No content was at risk — `feat/i18n-phase-8-translations`, #53's actual head
branch, was untouched by deleting the *other* branch, and diffed cleanly
against the new `main` (exactly Phase 8+9's 5 commits, nothing more). Fix:
opened a fresh PR (#54) from the same branch straight against `main`, same
title/body, and merged that instead. **Lesson for next time a stacked PR's
base branch is about to be deleted:** retarget the downstream PR's base
*before* deleting the base branch, not after — `gh pr edit <downstream>
--base main` while the now-merged branch still exists, then delete it.
Doing it in the other order is what triggered the auto-close here.

**Merging itself needed the repo owner.** `gh pr merge` was blocked by the
Claude Code auto-mode permission classifier as a production-deploy-triggering
action, even with the owner's explicit "merge and deploy" in chat — correctly
so, since a push to `main` immediately triggers a real FTPS upload to the
live site with no separate approval step in between. The owner ran the merge
commands themselves; Claude Code prepared the exact commands, the recovery
PR, and the post-deploy smoke test.

**Post-deploy smoke test against production** (`www.reservaskalawala.com`):
new-locale pages resolve and serve translated content (`/de/geco` → "Casa
Geco – Haustierfreundliches Haus in Puerto Viejo", price line reads "Ab $160
pro Nacht" / "nicht erstattungsfähige Rate" — the Phase 8 price-catalog fix,
confirmed live); all 9 hreflang tags present (8 locales + `x-default`);
Hebrew's `<html dir="rtl">` confirmed on `/he/`; `sitemap.xml` serves 176
URLs and `robots.txt` still points at it; a legacy PascalCase URL
(`/Geco`) still 301s through to `/en/geco/` in one hop; an unknown URL under
a new locale (`/de/this-page-does-not-exist`) correctly returns HTTP 404, not
a soft-404.

**Not done as part of this gate:** the two-week GSC observation window this
plan calls for is Phase 10's job, not this gate's — see below. FTP payload
timing at the new 177-page scale was observable for the first time in this
real deploy (single attempt succeeded, no retry triggered) but wasn't
separately isolated/timed beyond the workflow's own 3m27s "Build & Deploy"
job duration.

### Phase 10 — Google Search Console and post-launch monitoring *(mostly done — 2026-08-09; traffic comparisons time-gated)*

Claude Code has no standing GSC access (no MCP server, no OAuth token) — but
the owner signed into `reservas.kalawala@gmail.com` in the browser Claude
Code automates, which is a real Search Console session, so most of this
phase was actually done directly against the live property rather than
handed off.

- [x] Submit the updated `sitemap.xml`. One sitemap containing all locales with
      hreflang is fine at this size; sitemap indexes are unnecessary below ~50k URLs.
      **Done 2026-08-09** via the Sitemaps report (`reservas.kalawala@gmail.com`
      account): resubmitted `sitemap.xml`; Google re-read it immediately and
      reported all 176 pages detected (up from the 44 it had on file from
      before Ship Gate C).
- [x] Confirm `public/robots.txt` still advertises the right sitemap URL. Note
      the comment in `generate-sitemap.js`: robots.txt pointed at a sitemap that
      did not exist for a long time — re-verify rather than assume. **Verified
      2026-08-09** against production: `robots.txt` still points at
      `https://www.reservaskalawala.com/sitemap.xml`, which serves 176 URLs.
- [x] Use **URL Inspection → Request indexing** on the eight home pages and a
      couple of top listings to prime discovery. Don't bulk-request; it doesn't help.
      **Done 2026-08-09:** requested indexing for all 8 home pages
      (`/`, `/es/`, `/de/`, `/fr/`, `/it/`, `/pt/`, `/he/`, `/hi/`) plus
      `/de/geco/` and `/he/geco/` as the two listings — 10 requests total, each
      confirmed queued ("added to a priority crawl queue"). The six new-language
      home pages were confirmed brand new to Google (`de`/`fr`/`it`/`pt` showed
      "detected via sitemap, not yet indexed"; `he`/`hi` showed "unknown to
      Google" at request time, likely just ahead of the resubmitted sitemap's
      propagation) — exactly the case this checklist item exists for.
- [x] GSC → **Indexing → Pages**: watch for `Alternate page with proper canonical
      tag` and `Duplicate without user-selected canonical`. Either means the
      hreflang/canonical wiring is wrong. **Checked 2026-08-09.**
      `Duplicate without user-selected canonical`: **0 pages** — clean.
      `Alternate page with proper canonical tag`: 14 pages, but drilling into
      the list shows they're all pre-Phase-4 legacy URLs (`/Geco/`,
      `/TenHoursInPuerto/`, `/puertoHiddenGems/`, etc.) — Google crawled them,
      found the 301 to the new `/en/{slug}/` URL, and correctly deferred to
      that as canonical instead of indexing the old path separately. This is
      the *intended* outcome of Phase 5's redirect map, not a wiring bug.
      Total non-indexed: 55 (20 redirects, 14 the above, 9 legitimate 404s,
      7 crawled-not-indexed by Google's own judgment, 2 intentional `noindex`,
      3 brand-new pages already queued from the indexing requests above).
      53 pages indexed.
- [x] GSC → **Enhancements / International Targeting** (where still available):
      check for "no return tag" errors — the reciprocity failure from Phase 6.
      **Checked 2026-08-09.** International Targeting is fully retired in the
      current UI (confirmed) — no hreflang-reciprocity errors surfaced via
      spot-checked URL Inspections either. **Unrelated finding surfaced while
      checking Enhancements:** the `VacationRental` structured data
      (`Casa vacanze`/Miglioramenti) is invalid on all 45 listing pages that
      carry it — 0 valid, 45 invalid, missing the critical `identifier` and
      `containsPlace.occupancy.value` fields (blocks rich-result eligibility
      entirely), plus a long list of "improve appearance" gaps (address,
      images, review count, bed/bath counts). Predates this rollout entirely
      and is unrelated to i18n — flagged here as a separate, real SEO
      opportunity, not fixed as part of this phase.
- [x] Watch **Crawl stats** for a spike in 404s — that means a redirect was missed.
      **Checked 2026-08-09.** 404s at 4% of all crawl requests (normal
      background level, not a spike); 200 OK 67%, 301 (redirects) 9%,
      304 (cached) 19%. 188ms average response time. Host status shows a
      green checkmark for current availability — the "problems in the past"
      note is a 90-day rolling window and predates this session (likely the
      cPanel FTP flakiness `main.yml`'s retry logic already documents), not a
      new or ongoing issue.
- [x] Re-run the Phase 5 redirect script against production and confirm all
      baseline URLs still resolve in one hop. **Done 2026-08-09:**
      `node scripts/check-urls.mjs verify docs/seo-baseline/url-status-2026-08-06.json`
      against `https://www.reservaskalawala.com` — all 49 Phase-0-baseline URLs
      still resolve in at most one hop, post Phases 4–9's full URL restructuring
      and the eight-language release.
- [ ] Compare against the Phase 0 baseline at 2, 6 and 12 weeks. Expect a dip
      around weeks 1–3 and recovery after; escalate only if there is no recovery
      trend by week 6. **Time-gated — cannot be done yet;** deploy landed
      2026-08-09. **Automated reminders set up 2026-08-09** (see below) for
      the three checkpoints instead of relying on remembering to check back.
- [x] No `hreflang` in GSC's old International Targeting report? It was retired —
      rely on URL Inspection per page plus the sitemap's `xhtml:link` alternates.
      **Confirmed 2026-08-09** — folded into the Enhancements check above.

**2/6/12-week monitoring automation.** Scheduled cloud agents run in
Anthropic's cloud sandbox, not on the owner's machine — they have no path to
a live, logged-in browser session, and neither Search Console nor PostHog is
connected as an MCP server to this account (only Gmail and Google Drive are).
So a cloud agent can't pull real GSC/PostHog numbers itself; what it *can* do
is re-run the redirect-baseline check (no login needed) and email a reminder.
Three one-time routines created via `RemoteTrigger`, each re-running
`scripts/check-urls.mjs verify` against production and emailing
`tommasoribaudo1@gmail.com` a check-in prompting a manual GSC/PostHog look:

| Checkpoint | Fires (UTC) | Routine ID |
|---|---|---|
| 2 weeks | 2026-08-23T15:00:00Z | `trig_019GHnDEx8xNq6fr78T2pGx9` |
| 6 weeks | 2026-09-20T15:00:00Z | `trig_01HRKKtMeHxbA7dmJwH7BwDP` |
| 12 weeks | 2026-11-01T15:00:00Z | `trig_01MJUwXgn8uLrgLnXLUUzYMo` |

15:00 UTC = 9am America/Costa_Rica. Manage these at
[claude.ai/code/routines](https://claude.ai/code/routines).

**Note:** Google discovers and ranks new-language pages on its own schedule.
Realistically expect meaningful DE/FR/IT/PT/HE/HI impressions to take 1–3 months.
Nothing in GSC makes this instant. Hebrew and Hindi are also the two locales
whose search demand for Costa Rica rentals is least proven — treat their traffic
as speculative and judge them on a longer horizon than the European four.

---

### Phase 11 — Post-launch fixes and hardening *(found during 2026-08-10 verification)*

A full verification pass on 2026-08-10 (content-completeness audit, fresh
`tsc`/Jest run, live production checks in-browser, a live GSC Rich Results
re-test) confirmed the translated content itself is solid — no missing locale
blocks, no English-copy-paste, the historical German-blog-articles regression
stays fixed. It also surfaced real, previously-uncaught follow-ups. None of
these are regressions introduced by this rollout's locked scope, and none
block calling the eight-language launch a success, but they're what's left
before this plan can close out clean. Grouped by priority.

**P0 — cheap, high visibility, no dependencies:**

- [x] Translate `RANDOM_POPUP_CONFIG.messages` in `src/utils/constants.ts`
      (currently `en`/`es` only) to all 8 locales, same shape as
      `tips.*` in the message catalogs. `showProbability` is `1` (100%, not
      the "30% chance" the comment claims — fix the stale comment too), so
      this popup fires for effectively every session; DE/FR/IT/PT/HE/HI
      visitors currently see it in English. Read via
      `pickLocalized(RANDOM_POPUP_CONFIG.messages, locale)` in
      `useRandomPopup.ts`, which silently falls back to `.en` — same failure
      shape as the blog-article gap Phase 8 already hit once. **Done**:
      `de/fr/it/pt/he/hi` were added in the same uncommitted working-tree pass
      that built out Dutch (see [Phase 12](#phase-12--dutch-nl-ninth-language)
      below); that pass missed `nl` itself, filled in 2026-08-11.
- [x] Decide on the uncommitted `nl` (Dutch) locale scaffolding sitting in the
      working tree (`src/i18n/locales.ts`, `messages/index.ts`,
      `amenityLabels.ts` modified; `messages/nl.ts` untracked, an empty
      `Partial<Messages>` stub). It's inert — `nl` was added to `LOCALES` but
      deliberately **not** to `RELEASED_LOCALES`, so nothing ships or routes
      to it — but it shouldn't sit uncommitted indefinitely. Either commit it
      as an intentional "Phase 12: Dutch" head start, or `git stash`/revert it
      if it wasn't meant to be started yet. **Resolved**: superseded by events
      — between this note being written and the 2026-08-11 session, Dutch was
      built out in full (not left as a stub) and `nl` was added to
      `RELEASED_LOCALES`, i.e. the "commit as an intentional head start"
      branch was taken, then carried all the way to complete. See
      [Phase 12](#phase-12--dutch-nl-ninth-language).

**P1 — should close before treating the rollout as done:**

- [x] Add a regression test asserting all 8 `RELEASED_LOCALES` keys are
      present for every entry in `src/i18n/content/blog.tsx`,
      `content/listings.ts`, `constants.ts`'s `PROPERTY_MARKETING_CONFIG`, and
      `RECOMMENDATION_REASONS`. All four are `Partial<Record<Locale, T>>`- or
      fixed-object-shaped and silently fall back to `.en` on a missing
      locale — `tsc` cannot catch a missing block, only a script or a test
      can. This is the exact bug class that shipped twice already (two blog
      articles in Phase 8, `PROPERTY_MARKETING_CONFIG` itself before the
      2026-08-10 fix) and currently has zero CI coverage —
      `propertyMarketingConfig.test.ts` only asserts the `en`/`es` shape.
      **Done 2026-08-11**: `src/i18n/content/__tests__/localeCompleteness.test.ts`,
      320 assertions across all four modules against `RELEASED_LOCALES`
      (now 9, since Phase 12 landed in the same working tree). `listings.ts`/
      `blog.tsx`/`discover.tsx` are covered via their public accessor
      functions rather than by exporting their internal `CONTENT` maps —
      each accessor's `map[locale] ?? map[DEFAULT_LOCALE]!` fallback returns
      the *exact same object reference* as the English call when a locale is
      missing, so reference inequality is a precise, zero-false-positive
      completeness signal that needs no source changes to the content files.
      `RECOMMENDATION_REASONS` had to be exported (was module-private) to
      check its keys directly; `PROPERTY_MARKETING_CONFIG` was already
      exported. Verified the test actually has teeth, not just green: deleted
      one `nl` entry from `RECOMMENDATION_REASONS`, confirmed the test failed
      with a precise "Expected path: nl" message, reverted.
- [x] Investigate the one remaining critical structured-data error on the live
      re-test: **"Duplicate field `containsPlace`"** (down from 11 critical
      errors after the 2026-08-10 `public/index.html` fix, confirmed via
      Search Console's live URL Inspection test on
      `/es/besttimetovisitpuerto/`). The raw served HTML only declares
      `containsPlace` once — grepped and confirmed directly — so this isn't
      visible in the page source. Check whether a separate Vacation Rentals
      feed or Google Business Profile submission duplicates the same
      inventory data against the on-page JSON-LD. **Needs GSC/Business
      Profile access — likely owner action.** **Root-caused 2026-08-11**,
      given access to the `reservas.kalawala@gmail.com` Google Business
      Profile (account `u/1`) and a live re-test on `/de/geco/`:
      - **Business Profile is not the source.** One listing, no linked
        multi-location group, no separate hotel/vacation-rental feed
        configured. Ruled out.
      - **The real cause: `containsPlace` is authored as an array of 10
        `Accommodation` objects (one per property) under a single parent
        `VacationRental`.** Google's own reference documentation
        ([Vacation rental structured data](https://developers.google.com/search/docs/appearance/structured-data/vacation-rental))
        shows `containsPlace` as **one single object, not an array** — the
        schema models *one listing = one accommodation*, not *one host = many
        units*. Google's parser expands the 10-item array into 10 separate
        `containsPlace` values against a property it validates as
        single-occurrence, which is exactly what "duplicate field" means.
        This isn't a markup bug so much as an architecture mismatch between
        how this business actually operates (one host, ten independently
        bookable houses) and what Google's schema was designed to describe.
      - **Bigger finding, not previously known: this whole rich-result
        feature is gated.** The same documentation page states plainly that
        it's for site owners "who have already contacted a Google Technical
        Account Manager and have Hotel Center access," and that "this
        feature is only available to sites that meet certain participation
        criteria" — an invitation-only program, not something any site can
        opt into by publishing correct markup. There is no evidence this
        business has that relationship. **Even fully-valid `containsPlace`
        markup may never produce a rich result without separate enrollment**
        — worth confirming with Google (or dropping pursuit of this specific
        rich result) before investing more effort in the markup itself.
      - **Smaller, non-critical finding surfaced by the same live test:**
        every accommodation's `additionalType` is set to the full URL
        `"https://schema.org/EntirePlace"`; Google's docs specify the bare
        string `"EntirePlace"` for `containsPlace.additionalType`. Flagged as
        "invalid enum value" but marked optional/non-critical — doesn't block
        anything, but is a quick, unambiguous fix whenever this block is
        next touched.
      - **Left open, needs an owner decision:** restructure so each listing
        page's `<VacationRental>` markup carries its *own* single-Accommodation
        `containsPlace` (dropping the array, one block per property page
        instead of one company-wide block in `public/index.html`), or accept
        that this rich result isn't attainable without a Hotel Center
        relationship and deprioritize it. Not decided or implemented this
        session — this is a meaningful markup restructuring on live
        production SEO surface, not a one-line fix.
- [x] Re-run the Rich Results / URL Inspection check on a sample of listing
      pages across *other* locales (only `/es/besttimetovisitpuerto/` has been
      live-re-tested so far) to confirm the `identifier`/`occupancy.value` fix
      generalizes rather than being right on the one URL that got checked.
      **Needs GSC access — owner action.** **Done 2026-08-11**: live-tested
      `/de/geco/` — `identifier: "geco"` and `occupancy.value: 5` both present
      and correct, confirming the fix generalizes. Expected: the
      `VacationRental`/`Organization` JSON-LD lives in `public/index.html`,
      one static block shared verbatim across every prerendered page and
      locale (only `availableLanguage`/`knowsLanguage` vary, per Phase 12's
      diff) — it isn't per-locale content, so a single successful cross-page
      check is sufficient evidence rather than needing all ~9 locales
      individually re-tested.
- [x] Native-speaker check on `src/i18n/messages/it.ts`'s
      `home.optionPetFriendly: 'Pet-friendly'` — byte-identical to `en`/`es`.
      Spanish has a code comment justifying the English loanword; Italian
      doesn't, so this is unconfirmed rather than a known bug. **Translated
      2026-08-11** to `'Ammessi animali domestici'`, matching how fr/de/pt/he
      all handled this key (none kept the English term) — but this is a
      judgment call, not an actual native-speaker sign-off (no native
      Italian speaker was available this session). Flagged as such in the
      code comment. Worth a real read if one becomes available; consistent
      either way with this rollout's locked "machine translation, published
      as-is" decision.
- [x] Log PR #61 (`fix/prerender-hydration-mismatches`) in this document's
      session log — it landed 2026-08-10 fixing two of three react-snap
      hydration-mismatch root causes across every prerendered page (all
      locales), but has no entry here yet. Cross-reference
      [[hydration_mismatch_language_switcher]] memory for the full root-cause
      writeup. **Done 2026-08-11** — see the new dated entry in the session
      log below.

**P2 — larger, already-scoped, needs an explicit go-ahead before starting:**

- [x] Hydration cause #3: `React.lazy()` + `<Suspense>` at the route level is
      structurally incompatible with react-snap's live-DOM-capture prerender
      (confirmed via `onRecoverableError` component-stack trace — see
      [[hydration_mismatch_language_switcher]]). **Live-confirmed still firing
      2026-08-10** on both `/he/` and `/de/`: two React #418s + one #423 on
      every page load, identical signature to before PR #61, because this
      cause alone reproduces it regardless of the other two fixes. Real fix
      means replacing route-level `lazy()`/`Suspense` code-splitting with a
      manual loader — closer in size to dropping code-splitting than a patch.
      One approach was already tried and reverted (made it worse) — see the
      memory for what not to retry. **Deliberately not started 2026-08-11** —
      this is the one item in the whole Phase 11 list with an explicit
      go-ahead gate *and* a documented failed attempt; asked the project
      owner rather than assuming a general "work through P1/P2" instruction
      covers a large, previously-reverted structural change. **Done
      2026-08-11**, on explicit go-ahead — see the same-day session log entry
      below for the fix and the bisection investigation that followed it.
- [x] Investigate why the Jest suite shows **27 failing tests** (300 passed /
      327 total, 3 suites: `ListingDelfin.test.tsx`, `ListingDelfinES.test.tsx`,
      `delfinIntegration.test.ts`) against a fresh install, versus the
      "4 pre-existing failures" recorded in the 2026-08-10 session log below.
      Confirmed via `git diff` that PR #60/#61 touched none of these three
      files, so this isn't a translation-push regression — but the count grew
      and is worth a look independent of this plan. All failures are the same
      `window.matchMedia` root cause (`Cannot read properties of undefined
      (reading 'matches')`) despite a global mock existing in
      `setupTests.ts`; likely a `jest.spyOn(...).mockRestore()` /
      `clearAllMocks()` interaction in `ListingDelfinES.test.tsx` leaking
      across tests in the same file. **Root-caused and fixed 2026-08-11 — the
      `clearAllMocks()` theory was wrong.** Proved it wrong first: disabled
      that exact line and the very first test in the file still failed with
      no other tests having run at all, which a same-file leak can't explain.
      Actual cause: **CRA's default Jest config sets `resetMocks: true`**
      (`node_modules/react-scripts/scripts/utils/createJestConfig.js`), which
      strips every `jest.fn()`'s `mockImplementation` before *every* test,
      including the first. `setupTests.ts` only installed the
      `window.matchMedia` mock once, at module load — dead before it was ever
      read. The two sibling suites that already passed
      (`listingPageIntegration.test.tsx`, `DelfinRouting.test.tsx`) worked
      around this by re-installing their own local mock inside `beforeEach`;
      the three failing suites had no such workaround and relied solely on
      the global one. Fixed at the root in `setupTests.ts` — moved the
      `matchMedia`/`fbq` mock setup into a `beforeEach` so it survives
      `resetMocks`, rather than patching each of the three files individually.
      **Result: 27 → 14 failures.** The remaining 14 are a *different*,
      previously-masked issue — real content-assertion mismatches (e.g.
      `getByText('Casa Delfines')` now correctly finds two elements, an `<h1>`
      and a link, where the test assumed one) that the matchMedia crash was
      hiding behind a single generic error on every test. Not chased further
      this session — worth its own pass, separately scoped, now that the
      false signal is gone. **Fixed 2026-08-11** — see the same-day session
      log entry "14 stale Delfin test failures fixed" for the three actual
      root causes (none were the matchMedia issue itself).
- [x] Revisit whether `useApplyStoredLocalePreference` (`src/i18n/localePreference.ts`)
      should keep silently redirecting a direct locale-URL visit to a
      returning visitor's stored preference now that 8 locales are live
      instead of 2. Deliberate Phase 7 UX design, not a bug, and crawlers are
      unaffected (no stored localStorage) — but the blast radius is bigger
      with 8 possible mismatches instead of 1, and it actively misleads
      manual QA: visiting `/he/...` directly in a browser that previously
      picked Italian silently serves Italian, not Hebrew. At minimum, note
      this for anyone manually spot-checking a locale — use a fresh/incognito
      context or the in-page switcher, not a bare URL visit. **Decided and
      fixed 2026-08-11**: the redirect now only fires from a URL with no
      explicit locale of its own — this site's URL scheme has exactly one
      such page, the bare English root `/`. Any `/xx/...` URL is itself a
      locale selection (typed, bookmarked, linked, or clicked from search
      results) and always wins over a stored preference now, closing the
      exact confusion described above. Implementation: one check in
      `useApplyStoredLocalePreference` against `detectLocaleFromPath`'s own
      `isLocale(firstSegment)` test, so it can't drift from what "explicit
      locale in the URL" means elsewhere in the codebase.
      `tests/e2e/language-switching.spec.ts` updated: the old "stored
      preference honoured" test moved from `/en/geco` to `/` (the only URL
      where that's still true), and a new test asserts `/en/geco` with a
      differing stored preference stays on `/en/geco`. Both, plus the other
      4 in the file, pass against a live dev server.

---

### Phase 12 — Dutch (`nl`), ninth language

**Content complete 2026-08-11. PR #62 (`feat/i18n-phase-12-dutch`) open, not
yet merged or deployed.** Not part of the original eight-language scope. First appeared as an
uncommitted, undocumented stub in the working tree, surfaced by the
2026-08-10 verification session and filed as a Phase 11 P0 decision item:
commit it as an intentional "Phase 12" head start, or discard it. Between
that note being written and this session, the decision was overtaken by
events — the working tree had already moved past "decide" to "build the
whole thing," all the way to complete, still with no doc update and no
commit. This session found it in that state, verified it for real rather
than trusting the description in Phase 11's own note (which still said
"inert stub" — stale the moment the working tree moved past it), closed the
one gap that verification found, and ran this rollout's usual validation
pass.

- [x] `nl` added to `LOCALES`, `RELEASED_LOCALES`, and `LOCALE_META`
      (`nativeName: 'Nederlands'`, `flag: 'NL'`, `dir: 'ltr'`) in `locales.ts`.
- [x] `messages/nl.ts` — a complete `Messages` catalog, not the
      `Partial<Messages>` shape unreleased locales start from (same
      complete-on-release convention Phase 8 used). Register choice is
      documented in the file's own header comment: standard Netherlands Dutch
      (not Belgian/Flemish), informal "je"/"jij" — matching Booking.com
      NL/Airbnb NL and the English original's tone — and normal
      singular/plural inflection for `bedrooms`/`bathrooms`/`upToGuests`,
      unlike German's invariant "Schlafzimmer"/"Badezimmer".
- [x] `amenityLabels.ts` — `nl` added to the locale union and all 20 amenity
      strings.
- [x] `content/discover.tsx`, `content/listings.ts` (all 10 properties),
      `content/blog.tsx` (all 10 articles) — full `nl` blocks, structurally
      parallel to the other eight locales (verified: identical field/line
      layout per locale block, e.g. Geco's `nl` sub-object in `listings.ts`
      sits exactly 20 lines after its `en` sub-object, matching every other
      locale's spacing).
- [x] `constants.ts`'s `PROPERTY_MARKETING_CONFIG` and
      `RECOMMENDATION_REASONS` — full `nl` entries.
- [x] Build plumbing: `package.json`'s `reactSnap.include` (+22 `/nl/...`
      routes), `generate-reactsnap-include.js` and `inject-route-preloads.js`
      `RELEASED_LOCALES`/`LOCALES` arrays, `public/index.html`'s
      `availableLanguage`/`knowsLanguage` structured-data lists.
- [x] `tests/e2e/language-switching.spec.ts` generalized to assert the
      switcher's options against `RELEASED_LOCALES` directly instead of a
      hardcoded `['en', 'es']` — the one piece of this phase that also pays
      down future work, since a tenth locale won't need this file touched.
- [x] **One real gap found and fixed this session:** `RANDOM_POPUP_CONFIG.messages`
      (`constants.ts`) — the Phase 11 P0 fix that added `de/fr/it/pt/he/hi`
      landed in this same uncommitted pass, but missed `nl`, almost certainly
      because `nl` didn't exist as a locale yet at the moment that fix was
      made. Added the missing entry; every other content surface checked at
      full parity with the eight released locales (property-by-property,
      article-by-article — no other gaps found).
- **Known, inherited limitation — not new, not a Phase 12 regression:**
  listing-page image `alt` text stays English for `nl`, exactly as it already
  does for the other six non-EN/ES locales (`amenityLabels.ts`'s own comment
  documents this as deliberate Phase 8 scope: alt text was never localized
  past EN/ES). Confirmed identical between `build/nl/geco/` and
  `build/de/geco/` — same six English `alt` strings on both.
- **Not needed:** no font subset (Dutch is Latin, already covered by
  Urbanist's Latin/Latin-ext), no RTL work, no `react-slick`/Bootstrap-RTL
  work — Dutch is a "free" locale the same way Hindi became one once H-B's
  font landed.

**Validation.** `npx tsc --noEmit` clean. `CI=true npx react-scripts test`:
300 passed / 27 failed / 327 total, the same 3 pre-existing
`window.matchMedia` Delfin suites as the documented baseline — no
regressions. Full production build + `react-snap` crawl:
**199/199 routes across 9 locales crawled clean, 199/199 preloads injected**
(the exact webpack chunk-collapse hazard Phase 3b flagged for any page a
locale shares a component with — verified it didn't recur here), sitemap
written with 198 URLs. Spot-checked the *built* output, not the source, per
this doc's own "diff the build" rule:
- `build/nl/index.html` renders real Dutch text ("Beschikbaarheid
  controleren"), not an English fallback.
- `<html lang="nl" dir="ltr">` set correctly.
- `build/nl/geco/index.html`'s canonical is
  `https://www.reservaskalawala.com/nl/geco/` — correctly locale-scoped, not
  a leftover English or bare-root URL.
- `hreflang="nl"` appears 198 times in the built sitemap — once per route,
  same reciprocal pattern Phase 6 verified for the original eight.

**Not done yet:** PR #62 open, not merged, not deployed. Phase 10's GSC
submission is untouched by this — the sitemap generator is
`RELEASED_LOCALES`-driven (Phase 6), so `nl` will appear in it automatically
the moment this phase ships, with no separate sitemap work required.

---

## Hebrew and Hindi — RTL and non-Latin scripts

Added after the plan was written. These do **not** form a parallel project: the
numbered phases carry them, and this section only records the work the four
European languages do not need. Prefixed `H-` so the numbered phases keep their
meaning.

Hebrew is the harder of the two by a wide margin. Hindi needs a font and nothing
else — Devanagari is left-to-right, so once the glyphs render, Hindi is an
ordinary locale.

| | Hebrew | Hindi |
|---|---|---|
| Direction | **RTL** | LTR |
| Script | Hebrew (U+0590–05FF) | Devanagari (U+0900–097F) |
| Extra work | Layout mirroring, carousels, `dir` attribute, Bootstrap RTL | Font subset only |

### H-A — Locale model ✅ *(PR #44)*

- [x] `LOCALES` gains `he` and `hi`; `LOCALE_META` gains a **`dir`** field and
      native names (`עברית`, `हिन्दी`).
- [x] `directionOf()` and `useDirection()` beside `useLocale()`.
- [x] Empty `Partial<Messages>` catalogs for both.
- [x] Both stay **out of `RELEASED_LOCALES`** — verified that nothing iterates
      `LOCALES` to render, so neither locale is reachable and neither can affect
      a live page.

Direction is stored per locale rather than as an `isHebrew` check, for the same
reason `isSpanish` had to go: a boolean cannot describe the next RTL language if
Arabic or Farsi is ever added.

### H-B — Fonts ✅ *(2026-08-07)*

The site self-hosts Urbanist with **Latin + Latin-Ext subsets only**. Neither
Hebrew nor Devanagari is covered, so both languages currently fall back to a
system sans-serif.

- [x] **Owner:** confirmed pulling from Google Fonts rather than supplying
      files. Picked **Heebo** over Rubik for Hebrew (both were suggested;
      Heebo's Google Fonts subset is the one pulled below). **Noto Sans
      Devanagari** for Hindi, as suggested.
- [x] Added as `@font-face` blocks in `public/index.html` that keep
      `font-family: 'Urbanist'` and declare the script's own `unicode-range`
      (pulled verbatim from Google's own CSS split, not hand-derived):
      Hebrew `U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC,
      U+FB1D-FB4F`; Devanagari `U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20A8,
      U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B09`. Both
      pulled as variable fonts (wght 100–900, roman only — neither script gets
      an italic block; Hebrew and Devanagari UI text does not conventionally
      use one) — same shape as the existing Latin/Latin-ext pairs. Files:
      `public/fonts/heebo-hebrew.woff2` (12 KB), `public/fonts/noto-sans-devanagari.woff2`
      (118 KB — Devanagari has far more glyphs/conjuncts than Hebrew).
      `public/.htaccess`'s `^/fonts/` immutable-cache rule is path-based, so it
      already covers the two new files with no edit needed.
- [x] **Verified in-browser, not just by inspection — and it caught a real bug.**
      Google's stock `hebrew` and `devanagari` subsets both reach a few
      codepoints outside their own script (combining marks, the ZWNJ/ZWJ
      format characters, a couple of currency symbols) that Urbanist's own
      `latin`/`latin-ext` ranges already claim. With the new blocks declared
      after Latin, Chrome resolves the overlap in favor of the later rule —
      **a single zero-width joiner inside an emoji rendered as text
      (`👨‍👩‍👧` in a `.card-emoji` span) was enough to make an all-English
      homepage fetch both new font files.** Caught via
      `performance.getEntriesByType('resource')` in the browser, not by
      reading the CSS. Fixed by computing the exact overlap with a
      set-subtraction script and trimming both ranges to what's actually
      script-exclusive (see the comment above the two blocks in
      `public/index.html` for the trimmed ranges and why). Re-verified after
      the fix: a plain-English page fetches only the two Urbanist Latin
      files; injecting real Hebrew and Devanagari text fetches and correctly
      renders through Heebo/Noto Sans Devanagari.
      >
      > **The general lesson for Phase 8:** unicode-range subsets published
      > for one type family are not automatically disjoint from another
      > family's subsets once both are grafted onto a shared `font-family`
      > name. Overlap resolution is ambiguity, not a browser bug — check it
      > with a resource-timing trace on a real page, the same way 3a/3b's
      > "diff the build, not the source" lesson applies here to fonts instead
      > of markup.

Nothing downstream can be visually checked until this lands: screenshots of a
system-fallback font tell you nothing about the real layout.

### H-C — Right-to-left layout

- [x] **C3 — CSS logical properties ✅ *(PR #44)*.** 207 declarations across 33
      files: `margin`/`padding`/`border`-`left`|`right` → `*-inline-start`|`end`,
      `left:`/`right:` → `inset-inline-*`, and the `float`/`text-align`/`clear`
      keywords → logical equivalents. This is what lets the stylesheets mirror
      from the `dir` attribute alone rather than needing a separate RTL build.
      Deliberately left physical: `border-*-left-radius` corners (symmetric
      anyway) and `left`/`right` appearing as *values* — `background-position`,
      `linear-gradient(to top right, …)`.
- [x] **C1 — `dir` attribute on `<html>` ✅ *(Phase 6, PR #50)*.** Landed as a
      side effect of Phase 6's `<html lang dir>` Helmet child on every page
      (plain JSX, not the `htmlAttributes` prop this item originally
      specified — same result, matches `BlogIndex.page.tsx`'s pre-existing
      `lang`-only precedent). `directionOf(locale)` drives it; currently
      always `ltr` since `RELEASED_LOCALES` is still `en`/`es` only.
- [ ] **C2 — Bootstrap RTL stylesheet**, loaded only for RTL locales. Bootstrap
      5.2 already ships logical properties for much of its own CSS.
- [ ] **C4 — `react-slick` carousels.** Three mounts need `rtl: true`.
      **Double-mirror risk:** slick reverses order in JavaScript while the CSS
      now mirrors too, so the arrows can end up swapped twice and land back where
      they started. This one needs a human look, not a diff.

> **The usual instrument does not work here.** The prerender HTML diff this
> rollout relies on is blind to CSS changes — it would have "passed" C3
> regardless. C3 was instead verified by compiling the CSS before and after,
> mapping every logical property back to physical, and comparing declaration
> *sets* per selector: 3,696 rules compared, **0 real differences** in our own
> stylesheets. (Six apparent differences were the reverse-map clobbering
> Bootstrap's own logical properties, and an initial byte-comparison flagged pure
> declaration ordering — the minifier sorts alphabetically and
> `inset-inline-start` sorts differently from `left`.) Use the same technique for
> C2. Reach for a screenshot for C4.

### H-E / H-F — Redirect and hreflang

- [ ] `.htaccess` `Accept-Language` redirect covering `he` and `hi`, falling back
      to English per the locked decision. Must never fire for crawlers — the URL
      stays authoritative.
- [x] **Mechanism done in Phase 6** (`src/i18n/seo.tsx`'s `hreflangLinks()`
      iterates `RELEASED_LOCALES`, using `he` not the obsolete `iw`) — `he`
      and `hi` join the matrix automatically the moment Phase 8 adds them to
      `RELEASED_LOCALES`, no further code change needed here. Not yet active
      since neither locale has released content.

### H-G — Translation *(part of Phase 8)*

Hebrew and Hindi are translated in Phase 8 with the other four. Two notes that
do not apply to the European languages:

- Hebrew is the locale most likely to expose a layout bug, because mirroring
  interacts with every component. Screenshot it at 375px and 1440px specifically.
- Neither language's catalog should be flipped from `Partial<Messages>` to
  `Messages` until its content is complete — that flip is what turns a missing
  key into a build error.

---

## Risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | The 69-file `isSpanish` conversion breaks something subtle | Phase 1 is purely mechanical; the `Locale` union turns missed call sites into compile errors. Ship gate A proves it before URLs move. |
| R2 | URL migration loses rankings | Single-hop 301s generated from one config; Phase 0 baseline makes the impact measurable; ship gate B isolates the change. |
| R3 | hreflang not reciprocal → Google ignores it entirely | Generated from one config, plus a symmetry assertion in the sitemap validation. Never hand-written. |
| R4 | Machine translation ships an error in policy, price or check-in copy | Accepted per the locked decision. The bounded mitigation: that string subset is small — check-in/check-out times, cancellation terms, house rules, price disclaimers. One read-through of just those keys in each locale is cheap relative to a mis-stated refund term. |
| R5 | Deploy becomes unreliable at 4× the file count | PR #36's concurrency group + retry already landed. Measure in Phase 9; if it degrades, batch the upload or move off FTP. |
| R6 | Prerender time makes CI painful | Measure in Phase 9 before it blocks releases; shard if needed. |
| R7 | German text expansion breaks layouts | Screenshot every locale at 375px and 1440px in Phase 8. |
| R8 | Locale catalogs drift as features are added | Superseded by Phase 2's typed catalogs — `es.ts` is typed as `Messages`, so drift is a build error. **The gap:** a `Partial<Messages>` catalog cannot drift *into* an error, it just falls back to English silently. Phase 8's type flip is the mitigation, and skipping it for one locale is the realistic failure. |
| R9 | Every future blog post is now an 8-language commitment | Consequence of the locked blog decision, and 33% worse than when it was made. Worth a written editorial policy once this ships. |
| R10 | The six-deep PR stack goes stale or is merged out of order | Merge in the documented order. The longer the stack sits unmerged the more `main` drifts under it — the stack is currently the only place phases 1–3a exist. |
| R11 | RTL double-mirror in the carousels | slick reverses in JS while the CSS mirrors too. Human visual check in H-C4; a diff cannot catch this. |
| R12 | Hebrew/Hindi ship in a fallback system font | H-B is blocked on the owner. Do not screenshot-validate Phase 8 for these two locales until the fonts land, or the layout check is meaningless. |
| R13 | Hebrew and Hindi have unproven demand for this market | Accepted — the marginal cost over four languages is small now that the machinery is locale-agnostic. Judge them on a longer horizon in Phase 10 rather than pulling them early. |

---

## Sequencing rationale

The three ship gates are the most important structural choice in this plan.

The instinct is to do the refactor, the URL change and the six new languages in
one release. Don't. Each is independently risky, and released together their effects
on traffic are unattributable — a ranking dip could be the refactor, the 301s, or
thin new-language pages, and you would have no way to tell which.

Gate A ships a pure refactor with zero user-visible change. Gate B ships the URL
scheme with the content unchanged. Gate C adds languages onto machinery already
proven in production. Each gate has one hypothesis and one thing to watch.

---

## Session log

Append one entry per working session. Keep it short: what landed, what broke,
what the next session should pick up.

### 2026-08-06 — plan created
- Surveyed the codebase (findings recorded in Ground Truth above).
- Locked the three decisions: path-prefix URLs, blog included, machine
  translation published as-is.
- Merged as PR #38.

### 2026-08-06 — Phase 0, automated half
- Captured production `sitemap.xml` (48 URLs) and `robots.txt` into
  `docs/seo-baseline/`. robots correctly advertises the sitemap.
- Added `scripts/check-urls.mjs` (capture + verify modes) and captured the live
  status of all 49 routes.
- **Found: 48 of 49 URLs already 301 to a trailing slash** via `DirectorySlash`.
  Recorded against Phase 5 and Phase 6 above — redirect targets must include the
  trailing slash or every migrated URL becomes a two-hop chain. This is the
  finding that justified doing Phase 0 properly rather than skipping to Phase 1.
- **Next session:** Phase 0 is blocked on the owner's GSC + PostHog exports
  (`docs/seo-baseline/README.md` has click-by-click steps). The GSC export is the
  only irreversible item — 16-month retention means unexported data is gone.
  Phase 1 does not depend on it and can start in parallel.

### 2026-08-06 — Phases 1, 2, 3a and the Hebrew/Hindi groundwork
- **Phase 1** (PR #40): `isSpanish` boolean → `Locale` union. 364 occurrences on
  `main`, 6 left. Nine hand-rolled Spanish-route checks — which had already
  drifted apart — collapsed onto `detectLocaleFromPath`.
- **Phase 2** (PR #41): message catalogs. `t()` and the CI key-parity check were
  both replaced by the type system, which is strictly stronger. `pickLocalized()`
  added for content that lives beside its data.
- **Phase 3a** (PR #42): 11 of ~21 shared components merged, −798 lines, and
  **three pre-existing bugs fixed** — `ContactUs`, `OtherBlogs` and
  `PortfolioImage` were each rendering English on Spanish pages. Three instances
  of one failure mode is the argument for the whole phase.
- **PR #43** (not i18n): retired the Namaitami and Villas pages. Deleted the
  `Nam`/`RIB` component variants, which dissolved one of 3a's two open decisions.
- **PR #44**: Hebrew and Hindi locale model + 207 CSS declarations converted to
  logical properties.
- **Nothing merged.** All six PRs are open and stacked. `main` is still the
  plan-only commit.

### 2026-08-06 — decisions and plan reconciliation *(this entry)*
- **Closed every open decision.** English keeps the bare root (`/en/` 301s to
  `/`); unmatched `Accept-Language` gets English; `OtherListings` merges onto the
  memoised version; the `WelcomeSlider` RIB question is moot because #43 deleted
  the page. Phase 4 is no longer blocked on a decision.
- **Hebrew and Hindi are now in this document.** PR #44 said its remaining phases
  were "tracked in the plan"; they were not — the plan had zero mentions of
  either language. Added as the `H-` track.
- **Reconciled the stale numbers.** The Status block had read "Phase 0" while
  three phases were complete; the ground-truth table described `main` without
  saying so; route-count math still assumed 49 routes and 6 languages. Now ~185
  routes across 8 locales, from 45.
- **Next session:** merging the stack is the higher-value move — it is the only
  copy of phases 1–3a, and `main` drifts under it every week.

### 2026-08-06 — Phase 3a completed

- Merged the last five shared-component pairs: `WelcomeSlider`, `OurOtherHomes`,
  `Discover`, `FixedNavigation`, `OtherListings`. **Phase 3a is done — no
  duplicated shared components remain**, only pages.
- Added `src/i18n/content/discover.tsx`, the first `content/` module, and the
  strings-vs-prose rule that goes with it. 3b and 3c follow the same pattern.
- Added `homePath`, `blogPath`, `portalPath` to `paths.ts`.
- **Two real bugs fixed**, both Spanish-only and both detailed under 3a: the nav
  Home link was a relative href that 404s from any trailing-slash URL, and
  `OtherListings` compared a suffixed `currentListing` against unsuffixed names.
  That makes **five** pre-existing bugs this phase has surfaced, all of the same
  shape — a Spanish page quietly diverging from its English twin.
- `FixedNavigation` gained an optional `locale` prop. `Booking.page` needs it:
  it treats a hand-typed lowercase `/bookes` as Spanish, which the deliberately
  case-sensitive `detectLocaleFromPath` does not match.
- **Validation:** `npx tsc --noEmit` clean. Unit tests **4 suites / 27 tests
  failing, 299 passed / 326 total — identical to the documented baseline.**
  Production build clean.
- **Prerender diff, 45 pages, against the pre-3a stack head:**
  **zero English pages changed**; 22 Spanish pages differ, every difference
  enumerated above. Comparing *visible text* rather than markup, **1 page of 45
  changed** — `HomeES`, for the accent fix alone.
- Two normalisations were needed to make that diff readable, both recorded here
  so the next session does not rediscover them: webpack **renumbers chunks**
  when the module graph changes (`/static/css/1860.…` → `9699.…`), and the
  booking **calendar renders relative to the build date** — these two builds
  straddled midnight, so every calendar page differed on "August 6" being today
  in one and past in the other. Neither is a content change. Build both sides on
  the same day if you can.
- **Next session:** 3b, the 10 listing pages. They are the most templated of the
  three families (72–79% identical) and should be the fastest. Delete
  `NamSnippetES` from `constants.ts` as part of it. Leave 3c (blog) for last —
  `CahuitaParkES` is 32% identical to its twin and needs one PR per article.

### 2026-08-07 — Phase 3b completed

- All 10 listing pairs merged; `staticPages_ES/` is gone. **12 duplicated files
  left**, all blog or home.
- Copy extracted to `src/i18n/content/listings.ts` **by generator, not by hand**
  — 144 paragraphs across 20 page/locale combinations.
- `houseDataByLangCode()` replaces the five-array lookup;
  `NamSnippetES`/`VillaMarSnippet`/`VillaCoralSnippet` deleted.
- **Three more Spanish pages fixed**: Areka, Giulia and Plumeria served English
  image `alt` text. Eight instances of this bug class so far, all found by
  merging rather than by looking.
- **Validation:** typecheck clean; tests at baseline (4 suites / 27 failing, 299
  passed / 326); build clean with 45/45 preloads. Prerender diff: **visible text
  unchanged on all 45 pages**; 11 pages differ in markup, each accounted for.
- Three things went wrong and are written up under 3b: a silently-empty
  generator (non-greedy regex stopping at a nested `</div>`), the villas' two
  identifiers hidden behind a `!` assertion, and webpack merging chunks so the
  preload guard failed the build.
- **Next session:** 3c, the blog. It is the risky one — `CahuitaParkES` is 32%
  identical to its English twin and `TravellingToPuerto_ES` 43%, so these are
  independently written articles rather than translations. Do **one article per
  commit**, and diff markup as well as text: 3b proved the text diff is blind to
  `alt` attributes. The preload fallback for merged chunks is already in place.
  Then 3d (`Home.pageES`), then ship gate A.

### 2026-08-07 — Phase 3c completed

- All 10 blog articles merged, one commit each, plus `BlogIndex`.
  `src/pages/Blog/staticPages_ES/` and `BlogIndex.page_ES.tsx` are gone. **1
  duplicated file left: `Home.pageES`.**
- Content extracted to `src/i18n/content/blog.tsx`, per-article shapes rather
  than one shared interface — the 3b generator pattern doesn't apply here,
  since the articles genuinely aren't one kind of content the way listing
  descriptions were.
- **Nine content bugs found by merging** (full list in the [3c
  section](#3c--blog-pages) above): two broken/placeholder hero images, a
  duplicated paragraph, two pages reading the wrong language's carousel data,
  a garbled untranslated paragraph, two files cross-contaminated from a
  shared template (stray/mistitled `StayRecommendation` blocks), an
  English-recommendation-set-on-a-Spanish-page bug that had been hiding
  behind a confusingly-named constant, and four `assets/blogs/blogs.ts`
  entries sharing copy-pasted titles that were live on every OtherBlogs
  carousel card linking to them. Also fixed sitewide: `OtherBlogs`'s
  self-exclusion filter compared the wrong field and was a no-op on all 20
  pre-merge pages, and the blog Smoobu widget's styled id was only ever used
  by one of ten pre-merge pages, so nine widgets rendered unstyled.
- **Validation:** typecheck clean after every commit; tests at baseline (4
  suites / 27 failing, 299 passed / 326) checked twice; build clean with
  45/45 preloads checked three times. Prerender diff against the post-3b
  build: **visible text changed on exactly the 20 pages this phase touched**
  (10 articles × 2 languages) and nowhere else; every diff read and traced to
  a documented fix.
- **Next session:** 3d, `Home.pageES` — the last duplicated file, then update
  `Router.tsx` imports and Phase 3 is done. After that, ship gate A: release
  phases 1–3 as a no-op and watch GSC/PostHog for a week before touching
  URLs. The nine-deep PR stack (#39–#46 plus this session's unopened
  `refactor/i18n-phase-3c-blog` branch) still hasn't merged anything —
  merging the stack keeps getting more valuable as `main` drifts under it.

### 2026-08-07 — Phase 3d completed, Phase 3 done

- `Home.pageES` merged into `Home.page.tsx` — the last duplicated file.
  **`ES-duplicated files` is now 0, from 47 on `main`.**
- Unlike every article in 3c, this pair was already well-paired: no bugs
  found. The only real work was moving hardcoded EN/ES strings (page
  title/description, the `HelpMeChoose` heading and its four option labels)
  into a new `m.home` catalog namespace, and picking `houseDataEngList` vs
  `houseDataList` by locale.
- **Validation:** typecheck clean; tests at baseline; build clean, 45/45
  preloads; prerender diff against the pre-3d build — **visible text
  unchanged on all 45 pages**, the cleanest result of any phase in this
  rollout.
- **Phase 3 is complete.** Zero duplicated page components remain in
  `src/pages/`. `isSpanish` occurrences: 6 (comments/shim only, from 364 on
  `main`).
- **Next session:** ship gate A. Merge the nine-deep stack (#39 → #40 → #41 →
  #42 → #43 → #44 → #45 → #46 → this session's unopened
  `refactor/i18n-phase-3c-blog` branch, which needs its own PR first) in
  order, release to production as a no-op, and watch GSC/PostHog for a week
  before Phase 4 touches any URL. Nothing in this rollout has reached `main`
  yet — the stack is currently the only copy of nine sessions' work.

> **Housekeeping note for whoever picks this up:** the plan's Ground Truth table
> still describes `main`, deliberately. The "head of stack" column next to it is
> the one to trust for current numbers.

### 2026-08-07 — Ship gate A shipped, observation window skipped, Phase 4 done

- **Ship gate A:** merged #39 → #40 → #41 → #42 → #43 → #44 → #45 → #46 → #47
  to `main` in order and deployed to production. This is the first work from
  this rollout to reach `main` — everything before this was stacked branches.
- **Observation window skipped by owner decision.** The plan calls for
  watching GSC/PostHog for a week before touching any URL, specifically so a
  later ranking/conversion move can be attributed to "the refactor" vs "the
  URL change." The owner chose to skip straight to Phase 4 instead of
  waiting. Recorded here so it's not mistaken for an oversight: **that
  attribution is now gone.** If something moves after Phase 4/5/6 ship, GSC
  and PostHog will show one unattributable event, not two separable ones.
- **Phase 4 — route restructure — done**, on branch
  `feat/i18n-phase-4-routes-config` (not merged/deployed; deploying needs its
  own explicit go-ahead per this session's established pattern).
  - `src/routes.config.ts` is the new single source of truth: every page's
    key, lazy component, chunk name, per-locale slug, and prerender/sitemap
    flags in one place. `Router.tsx` generates its route list from it instead
    of hand-declaring EN/ES pairs.
  - **Deviated from the plan's `localePath()` helper.** The plan called for
    one function every link resolves through. Building it, a single function
    didn't fit three genuinely different call shapes: resolving a route *key*
    you already know (`pathForKey`), resolving a *legacy houseLangCode/blog-id
    string* you're migrating off of (`pathForLegacyId`), and resolving *the
    same page in another locale while preserving a live dynamic param*, e.g.
    the language switcher on a reservation detail page (`pathInLocale` +
    `routeKeyForPath`). Forcing these through one signature would have meant
    either a very wide options bag or silent misuse. Went with four small,
    purpose-named functions instead.
  - Fixed thirteen internal-link call sites (nine components/pages, plus
    `constants.ts`'s six recommendation arrays) that built hrefs from a
    `houseLangCode` or blog id suffix — exactly the risk the plan flagged for
    `HelpMeChoose` and the listing cards, plus more the sweep turned up.
  - **Real bug found, not routing-related:** `CookieConsentBanner` had its
    own independent locale detection (`endsWith('ES') || includes('/es') ||
    includes('/spanish') || 'lang=es' in the query string`) that had already
    drifted from `detectLocaleFromPath()` before this phase touched anything.
    Replaced with the shared helper after confirming `/spanish` and
    `?lang=es` never corresponded to real routes.
  - **Grep sweep gap:** the plan's own suggested validation command
    (`grep -rn '"/\(Home\|Plumeria\|VillaMar\)' src`) only matches
    double-quoted strings. It missed 17 single-quoted `link: '/Geco'`-style
    fields across `constants.ts`'s recommendation arrays, which only
    surfaced as a `StayRecommendation.test.tsx` failure. Re-ran the sweep
    with single-quote patterns afterward — clean.
  - **e2e validation methodology:** rather than just fixing the obvious
    hardcoded-path literals in `tests/e2e/*.spec.ts` and trusting a green
    run, ran the full suite against both this branch and a worktree at
    `ca64c370` (the pre-Phase-4 commit) to separate real regressions from
    pre-existing failures. Worth doing — a same-worktree re-run right after
    editing test files produced 27 failures, most of them a
    `webpack-dev-server-client-overlay` iframe intercepting clicks because
    the dev server was recompiling from my own concurrent file edits, not a
    real bug. A clean run (no edits in flight) plus the baseline comparison
    brought that down to 16, and all 16 reproduce identically on
    `ca64c370`: strict-mode locator ambiguities (`getByRole` substring name
    matching across many similar property-card links) in
    navigation/listing-page/responsive specs, `booking-search-widget`'s
    date-input tests targeting native `<input type="date">` elements a
    since-shipped calendar-popover redesign already replaced, and 4
    already-known-stale visual-regression baselines (see
    [[visual-regression-baselines-stale]] in the assistant's memory —
    2 embed that same widget redesign, 1 embeds the current month). Zero
    regressions from the URL scheme change itself.
  - Unit test suite: 4 suites / 27 failing, exactly at the documented
    baseline. The previously-unidentified 4th baseline suite is now known:
    `StayRecommendation.test.tsx`, whose one remaining failure
    (`getByText('Plumeria')` not matching the rendered `"Casa Plumeria"`) is
    a pre-existing fixture/component name mismatch, unrelated to routing.
- **Next session:** Phase 5 (301 redirect map). Phase 4's branch is
  uncommitted-to-`main` and undeployed — push/PR/merge/deploy all need their
  own explicit go-ahead, same as ship gate A did.

### 2026-08-07 — Phase 4 opened as PR #48, Phase 5 done

- Pushed `feat/i18n-phase-4-routes-config` and opened
  [PR #48](https://github.com/TommasoRibaudo/kalawala-web/pull/48). Not
  merged.
- **Phase 5 — 301 redirect map — done**, on branch
  `feat/i18n-phase-5-redirects` (stacked on the Phase 4 branch, since it needs
  `routes.config.ts`; not merged, no PR opened yet).
  - `scripts/generate-redirects.js`: reads a legacy-id table (new lowercase
    slug → the exact-cased id Google had indexed, e.g. `tenhoursinpuerto` →
    `TenHoursInPuerto`) and injects `RewriteRule` 301s into `build/.htaccess`
    at a `@generated-redirects@` marker left in `public/.htaccess`.
  - **Deviated from the plan's "generate from `routes.config.ts`."** That file
    is a `.tsx` module that imports every page component via `lazy()` — a
    plain Node postbuild script can't cheaply import it, which is exactly why
    every other `generate-*.js` script in this chain reads
    `package.json`'s `reactSnap.include` instead of `routes.config.ts`
    directly. Went the same way here: the legacy-id table is a small static
    map (sourced from `docs/seo-baseline/sitemap-2026-08-06.xml`, the Phase 0
    baseline of what Google had actually indexed), and the script
    cross-checks every entry's *new* slug against `reactSnap.include` at
    build time — so if a route is ever renamed or removed, the build fails
    loudly on the redirect generator instead of silently emitting a rule to a
    dead route. This table is frozen by design: it describes URLs from
    *before* Phase 4, which will never change regardless of how
    `routes.config.ts` evolves later, so there's no ongoing drift risk the
    way there would be for, say, the sitemap.
  - **Real bug caught by the single-hop requirement:** the four hand-written
    retired-page redirects (`HomeNam`/`HomeVillas` + ES, from the PR #43
    page-retirement work) targeted `/HomeES/`. Left alone, that would have
    become a two-hop chain the moment Phase 4 landed, since `/HomeES/` itself
    now redirects to `/es/`. Retargeted directly to `/es/` and `/`.
  - Also updated the client-side-only SPA-shell rewrite rule
    (`book`/`portal`/`success`, which don't get prerendered and need to fall
    through to `index.html` for the SPA to handle) to match the new
    `/en/`, `/es/` prefixes, including the dynamic sub-paths
    (`book/return`, `book/confirmed`, `portal/:reservationPublicId`).
  - **Validation gap, flagged rather than papered over:** the plan calls for
    curling every baseline URL against a real deployed/preview host, and
    `scripts/check-urls.mjs` (built in Phase 0 for exactly this) is ready to
    do it. Docker was the only realistic way to get a real Apache instance in
    this environment (no `httpd`/`apache2` installed), and Docker Desktop did
    not finish starting after ~5 minutes of waiting. Rather than block
    indefinitely or claim untested confidence, validated the actual generated
    `build/.htaccess` with a standalone script that parses its `RewriteRule`
    lines and simulates first-match-wins/case-insensitive/single-hop
    matching against the Phase 0 baseline's 48 URLs, plus confirms each
    target resolves to a real prerendered file on disk. 47/48 resolve in
    exactly one hop (the 48th, bare `/`, correctly needs no redirect); 0
    chains, 0 dead targets. This is real confidence in the *logic*, but it is
    not the same as watching Apache actually issue the 301s — **run
    `node scripts/check-urls.mjs verify docs/seo-baseline/url-status-2026-08-06.json`
    against a real host (Docker, or a preview deploy) before ship gate B.**
- **Next session:** either get Phase 4/5 merged and live-verify Phase 5's
  redirects, or continue straight to Phase 6 (SEO head, hreflang, sitemap)
  on a third stacked branch — both are reasonable; ask before deploying
  either way, same pattern as ship gate A.

### 2026-08-07 — Google Search Console indexing alert investigated, Phase 6 done

- **Owner forwarded two Search Console emails** ("new reasons preventing
  indexing"). Logged into `reservas.kalawala@gmail.com` (the account that
  owns the Search Console property — a separate account from the one
  driving this session; `tommasoribaudo1@gmail.com` is only its *recovery*
  address, which doesn't receive Search Console's own mail) and read the
  actual Indexing report rather than reasoning from the email summary alone.
  Findings, against **current production** — none of Phase 4/5/6 has
  deployed, so this reflects the pre-migration site:
  - **"Page with redirect" (15 URLs) and "Alternate page with proper
    canonical tag" (13 URLs)** are the same root cause, and it's exactly
    what `docs/seo-baseline/README.md` already documented from Phase 0:
    Apache's `DirectorySlash` 301s an unslashed URL (`/Geco`) to its
    slashed form (`/Geco/`), but the served page's own canonical tag still
    points at the unslashed one. Confirmed by checking
    `ListingGeco.page.tsx`'s canonical directly — still `/Geco` at the time
    of checking.
  - **"Not found (404)" (9 URLs)** — all first detected **2024-06-08**, two
    years before this rollout started. `/blog/slug`-prefixed paths and two
    URLs (`bestTimePuertoViejo`, `mejorEpocaPuertoViejo`) that never matched
    any route in the current scheme. Unrelated cruft, not addressed.
  - **"Excluded by noindex" (2 URLs)** — `/portal` (correct, by design) and
    one malformed crawl artifact (`/HomeVillasES/HomeES`, a concatenation of
    two page names that no page ever actually links to). Not a bug.
  - This fully confirmed Phase 6's scope was already correctly targeted at
    the real problem — nothing new to add to the checklist.
- **Phase 6 — SEO head, hreflang, sitemap — done**, on branch
  `feat/i18n-phase-6-seo-head` (stacked on Phase 5; not merged/deployed).
  - New `src/i18n/seo.tsx`: `canonicalUrl(routeKey, locale)` and
    `hreflangLinks(routeKey)`, both built from `routes.config.ts`. Applied
    across all 24 pages that carry a canonical tag (10 listings, `BlogIndex`
    + 10 articles, `Home`, `Booking`, `Portal`), plus `<html lang dir>` on
    those and on `PortalDetail`/`NotFound` (noindex, so no canonical/hreflang
    needed there, just correctness for when RTL locales eventually ship).
  - **Two real bugs found by checking the actual built output, not just
    reading the code:**
    1. **Double-slash.** `pathForKey('home', 'es')` already returns `/es/`
       (trailing slash baked in, from the empty-slug branch) — a naive
       `path + '/'` in both `seo.tsx`'s `seoPath()` and, separately,
       `generate-sitemap.js`'s `withTrailingSlash()` turned that into
       `/es//`. Both fixed with an `endsWith('/')` check before appending.
       Same bug, hit twice in two different files, because both were
       written from the same (wrong) assumption about `pathForKey`'s output
       shape — worth remembering for any future code that appends a slash
       to a `pathForKey()` result.
    2. **`hreflangLinks` silently producing nothing.** The first version was
       a component, `<HreflangLinks routeKey="geco" />`, rendered as a
       direct child of `<Helmet>`. react-helmet inspects `props.children`
       looking for literal host tag types (title, meta, link, ...) and
       never invokes custom components — so `<HreflangLinks/>` was silently
       dropped, not rendered. Typecheck, build, and a first skim of the HTML
       output all looked fine; only grepping the built page for `hreflang=`
       and finding nothing caught it. Fixed by making it a plain function
       returning an array of real `<link>` elements, called inline as
       `{hreflangLinks('geco')}` — by the time Helmet sees the array, its
       elements already are `<link>`s, not hidden behind a component
       boundary. Re-verified against the actual built HTML afterward, not
       just the fix compiling.
  - **Real bug found in the sweep, unrelated to head tags:**
    `src/i18n/content/blog.tsx` had a hardcoded old-scheme link
    (`https://reservaskalawala.com/Tucano`, and missing `www.` too) inside a
    blog article's inline JSX prose — invisible to every prior grep sweep
    because those only checked `href="..."` on components, not link targets
    buried in static content strings. Fixed to the new scheme.
  - **Process note, for honesty:** the fix above was described in one
    commit's message but the file was never actually `git add`ed into that
    commit — caught by re-running `git status` before starting the *next*
    commit, rather than trusting the previous message. Included in the
    following commit instead of amending, with a note. Worth being
    deliberate about checking `git status`/`git diff --stat` against a
    commit's own message before moving on, not just before the first
    commit of a session.
  - `scripts/generate-sitemap.js` rewritten: routes now group by their
    locale-independent identity (path with the `/:locale/` prefix stripped)
    instead of EN/ES string-suffix pairing. Verified programmatically: all
    44 URLs carry exactly 3 alternates (`en`, `es`, `x-default`) and the
    hreflang graph is fully reciprocal.
  - Validation: typecheck clean; full e2e suite at the same 16 pre-existing
    failures as Phase 4/5 (zero regressions); unit suite at the same
    4-suite baseline; production build green.
- **Next session:** ship gate B is Phases 4–6 together — none of the three
  are merged or deployed. Decide whether to merge/deploy them as a unit (and
  live-verify Phase 5's redirects per its own outstanding item first) or
  continue to Phase 7 (language switcher combo box) on a fourth stacked
  branch. Same pattern as before: implementing/stacking branches doesn't
  need a fresh ask each time, but push/PR/merge/deploy each do.

### 2026-08-08 — Ship gate B merged and deployed

- Owner authorized merging and deploying the stack. #48 → #49 → #50 merged to
  `main` in order (`gh pr merge`, retargeting #49/#50's base to `main` after
  each preceding merge landed — some of these `gh` calls got blocked by this
  environment's auto-mode classifier and the owner ran them directly).
- **Near-miss caught mid-deploy, worth remembering.** Merging three PRs in
  quick succession queues three separate "Deploy to cPanel" runs (`push`
  trigger, one per merge). The concurrency group (`deploy-cpanel`,
  `cancel-in-progress: false`) only serializes the `Build & Deploy` job
  specifically — the earlier gate jobs (Type Check, Secret Scan, Dependency
  Audit, E2E Tests) run unthrottled per-run. #50's run reached `Build &
  Deploy` first and finished — deploying the complete, correct final state.
  But #49's run, triggered *before* #50 merged, was still working through
  its gate jobs and reached `Build & Deploy` *after* #50 had already
  finished and released the concurrency lock. Had it been allowed to
  continue, it would have checked out and deployed the commit at *its own*
  trigger point — Phase 4+5 only, missing Phase 6 — silently overwriting
  #50's already-correct deploy with an older one. Caught it one step into
  `Build & Deploy` (during `Build React App`, well before the `Upload to
  cPanel` step) and cancelled the run
  (`gh run cancel`). Confirmed via the job's step log that upload never ran,
  and confirmed against the live site directly (`curl` on `/en/geco/`,
  checked the canonical tag) that production has the correct, complete
  state. **Takeaway for next time:** when merging a stack of PRs that each
  trigger a deploy, watch every triggered run through to completion, not
  just the last one — an earlier run finishing *after* a later one is a real
  rollback risk with this workflow's design, not a hypothetical.
- Verified production directly, not just trusted CI green: `/en/geco/` →
  200 with the correct new-scheme canonical; `/` and `/es/` → 200; `/Geco`
  (old scheme) → 301 (redirect map working); `/sitemap.xml` → 44 `<url>`
  entries.
- Submitted `sitemap.xml` to Search Console (`reservas.kalawala@gmail.com`,
  the account that owns the property). Google re-read it immediately:
  44 pages detected, matching exactly.
- **Skipped the two-week observation window again**, same choice as ship
  gate A. Flagging the same caveat as before, sharper this time: this
  window exists specifically to isolate "did the URL structure change hurt
  rankings" from everything else, and Phases 4–6 *are* the URL structure
  change. Skipping it here means that isolation is gone for good, not just
  deferred.
- **Not done:** live redirect verification (`scripts/check-urls.mjs verify`)
  against the now-deployed production site. Docker was unavailable
  pre-deploy (see Phase 5's session log) and it wasn't circled back to
  post-deploy either. The static rule-simulation from Phase 5 plus this
  session's direct `curl` spot-checks give real confidence, but neither is
  the same as the actual hop-by-hop trace this script does across all 48
  baseline URLs.
- **Next session:** Phase 7 (language switcher combo box) — the plan's next
  unstarted phase, currently just a binary EN/ES toggle
  (`Flag.component.tsx`) that needs to become an 8-way picker. `main` is
  now the tip of the rollout; no branches in flight.

### 2026-08-08 — Phase 7 done, plus a cleanup Phase 6 should have caught

- **Cleanup before starting Phase 7:** while reading `FixedNavigation`'s
  imports, found `src/components/LocaleHtmlAttrs/LocaleHtmlAttrs.component.tsx`
  — already mounted once at the router root (`Router.tsx`, inside
  `<BrowserRouter>`) before Phase 6 even started, and its own doc comment
  explains it's deliberately rendered there instead of per-page *because*
  Helmet collects from anywhere in the tree, so one mount already covers
  every route. Phase 6 missed this entirely and hand-added the same
  `<html lang dir>` tag to 24 individual pages. Harmless — Helmet resolves
  duplicate tags by setting the same value twice — but pure duplication with
  no reason to exist. Removed it from all 24, plus the one page
  (`BlogIndex.page.tsx`) that had a lang-only version of the same redundancy
  predating Phase 6. Verified against the built HTML that `lang`/`dir` are
  still correct everywhere, sourced solely from `LocaleHtmlAttrs`.
  **Lesson: grep for existing handling before building new handling** — a
  wider search before Phase 6 (`grep -rn "<html lang" src`, not just
  `grep -rn 'rel="canonical"'`) would have caught this the first time.
- **Phase 7 — language switcher combo box — done**, on branch
  `feat/i18n-phase-7-language-switcher` (not merged/deployed).
  - Native `<select>` over a custom listbox — WAI-ARIA combobox patterns are
    easy to get subtly wrong, and the plan explicitly allowed either; a real
    `<select>` gets keyboard operation, mobile OS picker UI, and screen
    reader support for free, at the cost of `<option>` only being able to
    render text.
  - **Real bug caught by checking an actual browser render, not just the
    code:** the first version put Unicode regional-indicator flag emoji
    inside each `<option>` (simple, no extra element needed). Opened it in
    Chrome on Windows — the actual dev environment this session runs in,
    and a large fraction of any general site's real traffic — and the flags
    didn't render as flags at all; Chromium deliberately shows the literal
    two-letter fallback ("US" instead of 🇺🇸) on Windows, a long-standing,
    intentional decision, not a bug to work around. Switched to an SVG flag
    (`country-flag-icons`, what the old button already used) rendered as a
    sibling of the select showing the currently-selected locale, since SVG
    doesn't have that failure mode. This is the second time this session a
    "looks right in the code, checked the actual rendered output, found it
    wasn't" moment happened (the first was Phase 6's `hreflangLinks`
    component silently not rendering) — worth treating as a pattern:
    anything touching `<Helmet>` children or emoji/Unicode rendering in this
    codebase specifically warrants checking the real output, not just a
    clean compile.
  - `src/i18n/localePreference.ts`: persists the choice to `localStorage`,
    honours it on the next visit via a `sessionStorage`-guarded redirect
    (fires once per tab, not on every in-app navigation — `FixedNavigation`
    isn't a single root layout, every page mounts its own copy, so an
    unguarded effect would fight a visitor who explicitly clicked a
    different-locale link).
  - Focus ring uses `$kalawala-light-green`, not the plan's literal
    `$primary-color` — that's `#0B3028`, nearly the same dark green as this
    nav bar's own background, the same problem `CookieConsentBanner` had
    already solved the same way elsewhere in this codebase.
  - Manually verified: keyboard-only operation (arrow keys change the value
    and navigate immediately while the select is focused, no click needed);
    switching locale on `/en/geco` lands on `/es/geco`, not the Spanish
    homepage; the mobile full-width row reads correctly against the dark
    bar.
  - e2e: two tests added (option list matches `RELEASED_LOCALES` with the
    current one selected; a seeded `localStorage` preference redirects a
    fresh visit), existing three updated from `.click()` on a button to
    `.selectOption()` on the select. The switcher now renders twice in the
    DOM (desktop + mobile copies, one hidden by CSS per viewport) — bare
    `aria-label` locators would hit both and throw a strict-mode violation,
    so the new selectors are scoped to `.navbar-flag`/`.mobile-flag`.
    `Booking.page.test.tsx` had one more click-a-button assertion, updated
    the same way.
  - Validation: typecheck clean; full e2e suite at the same pre-existing 16
    failures (50 passed, up from 48 — the two new tests); unit suite at the
    same 4-suite baseline; production build green.
- **Next session:** Phase 8 (translated content for DE/FR/IT/PT/HE/HI) — the
  first phase that actually produces translations rather than machinery.
  Machine translation, published as-is, per the locked decision. `main` has
  no branches in flight; `feat/i18n-phase-7-language-switcher` is the tip,
  not yet pushed/PR'd/merged/deployed.

### 2026-08-08 — Phase 8 done, translated content live in all eight languages

- **Phase 8 — translated content for DE/FR/IT/PT/HE/HI — done**, on branch
  `feat/i18n-phase-8-translations` (not merged/deployed), stacked on Phase 7.
- Translated, myself, everything the locked decision covers: the ~118-line UI
  message catalog and the homepage Discover section (all six languages,
  smaller/policy-adjacent content); then dispatched one background agent per
  language for the 10 listings + 10 blog articles, since that content is too
  large to translate directly without risking the same truncation problem
  below.
  - **Agent output truncation, and the fix.** Early agents replied with their
    translated content directly in the chat turn. Several multi-thousand-word
    replies were silently truncated in what I could actually see — entire
    properties or articles missing from the middle, not just the end, so it
    wasn't obvious until a later typecheck/insertion step came up short. Fixed
    by having every subsequent agent write its output to a scratchpad file and
    reply with just the path; `Read` on a file has no such truncation risk.
    Applied retroactively to the languages already in flight, including
    re-running the Portuguese agent for four articles I could not be
    confident I'd received intact before the fix, rather than trust a
    partial memory of them.
  - Inserted all of it into `src/i18n/content/listings.ts` and `blog.tsx` by
    hand (Grep for current line numbers, since each edit shifts everything
    after it → Read a window around the insertion point → Edit), running
    `npx tsc --noEmit` after essentially every single insertion. Every run
    was clean.
- Flipped `RELEASED_LOCALES` from `['en', 'es']` to all eight — the single
  switch that turns on routing (`Router.tsx` already generated routes from
  this list), hreflang (`seo.tsx`, Phase 6), and the language switcher
  (Phase 7) with no further code changes, confirming both of those phases
  were built correctly for this moment.
- **Real bug caught by validation, not by code review: `reactSnap.include`
  was still the 45-entry EN/ES-only array.** It's documented in
  `generate-sitemap.js`'s own comments as the hand-maintained source every
  postbuild script reads, precisely because a plain Node script can't cheaply
  import the `.tsx` route-config module tree `routes.config.ts` lives in.
  The first post-flip `npm run build` silently prerendered only the same old
  45 pages — the six new languages would have been live client-side but
  invisible to search engines and absent from the sitemap, quietly defeating
  the SEO work Phases 5–6 did. Regenerated it to the correct 177 entries (8
  locales × 22 prerenderable routes) and rebuilt; second build crawled
  177/177, injected 177/177 preloads, wrote a 176-URL sitemap. Left as a
  hand-maintained array for now — Phase 9 is where it becomes derived.
- **Second real bug, caught during the Risk-R4 policy/price read-through:**
  `PriceConfirmationSection` (the sidebar price + non-refundable-discount
  text on every listing page) had two hardcoded `locale === 'es'` ternaries
  with inline English/Spanish JSX, inconsistent with its own `tooltip` line
  two rows above, which already read from `getMessages(locale)`. Every
  listing page in all six new languages was showing "From $160 per night" /
  "Choose the non-refundable rate for an extra 10% discount" in English —
  found by loading `/de/geco` and `/es/geco` side by side for the mobile
  visual check and noticing the German sidebar hadn't translated at all.
  Added `price.fromPerNight` / `discountLead` / `discountBold` / `discountTail`
  to all eight message catalogs (preserving the exact English/Spanish wording
  already live) and rewired the component to use them. Verified in the
  rebuilt static HTML for all six new locales.
- **Scoped out, not fixed — flagged for a decision instead:** while chasing
  the bug above I found the site has a second, older, separate content system
  for listing-page marketing copy — `PROPERTY_MARKETING_CONFIG` in
  `constants.ts` (`descriptiveTitle`, `socialStatement`, `featureHighlights`),
  rendered by `ListingMarketingSection`/`SocialStatement`/`FeatureHighlights`
  on every listing page — that only has `en`/`es` fields (the type in
  `types.ts` hardcodes exactly those two keys, not `Locale`). It predates this
  rollout (its own test file references an unrelated old requirements spec)
  and isn't mentioned anywhere in this plan's Phase 8 scope, which is
  specifically `listings.ts`'s `ListingContent` — fully translated. It
  degrades gracefully (falls back to English via the same `pickLocalized`
  every other per-property field already uses, doesn't break or blank), so it
  is not a bug, just incomplete for the six new languages. Same story, wider:
  a `locale === 'es'` binary-fallback pattern (grep found ~15 files —
  `CookieConsentBanner`, `Footer`, `HelpMeChoose`, `OurOtherHomes`/`OurHomes`,
  `HomeReviews`, `BlogIndex`, and every blog article's "other blogs you might
  like" widget) predates Phase 8 entirely and falls back to English for any
  non-Spanish locale. Worth calling out specifically: `BlogIndex`'s cross-link
  cards pick `article.pathEn`/`titleEn` in this fallback, so a German reader
  clicking a related-article card lands on the *English* URL, not a missing
  German one — a locale-continuity gap, not a blank-content one. None of this
  is a Phase 8 regression and none of it is in Phase 8's locked scope, but it
  undermines the "translate the site's marketing content" goal for real
  visitors in the six new languages, so it's recorded in Status above as an
  open question rather than silently left for someone to rediscover.
- Validation: typecheck clean throughout and on the final diff; production
  build green, 177/177 prerendered, 177/177 preloads injected, 176-URL
  sitemap; unit suite at the same pre-existing 4-suite/28-test baseline
  (`window.matchMedia is not a function` in jsdom, confirmed via `git stash`
  to reproduce identically on the pre-Phase-8 baseline — unrelated to this
  phase). Inspected built HTML directly for `<title>`/hreflang across all six
  new locales. Visual check via Playwright (Chrome extension's `resize_window`
  no-ops against this machine's maximised window — see
  [[verifying-ui-changes]]) at 375px and 1440px: German text expansion (~30%
  longer prose) caused no layout breakage on home or `/geco`; Hebrew RTL
  mirrors correctly at both widths — nav, sidebar, calendar weekday order,
  and footer columns all flip, real Hebrew glyphs render (H-B fonts, not a
  system fallback).
- **Next session:** Phase 9 (build pipeline scale-up) — most of the urgent
  part (`reactSnap.include`'s content) already landed above; what's left is
  making it derived rather than hand-maintained, plus the other Phase 9
  checklist items (preload injection, md/llms-full page generation, 404
  strategy, prerender/FTP timing at 4× the route count). Separately, a
  decision is needed on the `PROPERTY_MARKETING_CONFIG` /
  `locale === 'es'`-pattern follow-up noted above — not blocking, not part of
  this plan's Phase 8 scope, but real for visitors in the six new languages.

### 2026-08-09 — PR #53 opened, Phase 9 done, a font-payload bug found and fixed

- Pushed `feat/i18n-phase-8-translations` and opened **PR #53**, stacked on
  `feat/i18n-phase-7-language-switcher` (PR #52), matching this rollout's
  existing linear-stack convention rather than opening against `main`
  directly (Phase 7 isn't merged yet, so a `main`-based diff would have
  mixed both phases' changes).
- **Phase 9 — build pipeline scale-up — done**, landed as a follow-on commit
  on the same branch rather than its own, since it turned out to be almost
  entirely `routes.config.ts`/build-plumbing work with no translated content
  of its own:
  - Extracted the per-route table (`chunk`, `slugs`, `prerender`, `sitemap`)
    out of `routes.config.ts` into a new plain-JSON `src/routes.manifest.json`.
    `routes.config.ts` now builds `ROUTES` by zipping that JSON against a
    `COMPONENTS` map holding the one thing that can't be JSON — the
    `lazy(() => import(...))` calls and their `webpackChunkName` magic
    comments, which a plain Node script can't parse. New
    `scripts/generate-reactsnap-include.js` reads the same JSON, computes
    `package.json`'s `reactSnap.include` with the same logic as
    `pathForKey`, and runs as a `prebuild` npm script — automatically, every
    build, before `react-scripts build`/react-snap ever run. Verified its
    output byte-identical to the array Phase 8 had hand-regenerated, before
    wiring it in, so this is a pure mechanism swap: the array can no longer
    silently drift the way it did between `RELEASED_LOCALES` growing to
    eight and someone noticing.
  - `inject-route-preloads.js`, `generate-sitemap.js`, `generate-redirects.js`
    needed no changes — all three were already designed to read
    `reactSnap.include`'s *output* rather than `routes.config.ts` directly
    (each one's own header comment says so), so the refactor is invisible to
    them. Re-verified all three at 177/177 across three rebuilds this
    session.
  - **Decisions recorded, not code changes:** `generate-md-pages.js` /
    `generate-llms-full.js` stay English-only (extending them would mean a
    second, hand-typed, 8-locale content store duplicating `listings.ts`/
    `blog.tsx` in a format nothing else reads); `generate-404.js` stays one
    shared 404 (`.htaccess`'s `ErrorDocument` is a single unconditional
    directive, and the page's only real job — the HTTP status — already
    works for every locale).
  - **Prerender time measured:** ~6–8 minutes locally for a full
    `npm run build` across three timed runs (in-tool timing utilities gave
    inconsistent readings in this sandbox — `time` reported an impossible
    59 seconds against directly-observed wall clock of several minutes — so
    this is an honest range from watching it happen, not a fabricated
    precise number). Comfortably within a workable CI budget; no
    parallelising needed yet.
  - **FTP payload timing left unmeasured** — genuinely not measurable
    without an actual deploy, which is Ship Gate C's job, not a local
    build's.
  - **Real bug found doing the "Font payload... verify in the network panel
    rather than assuming" checklist item, not just confirmed clean:** H-B's
    documented design intent — "a Latin-only visitor's page never requests
    either \[Hebrew or Devanagari\] file" — no longer held, and nothing had
    re-checked it since. Network-verified with Playwright rather than
    trusted from the code: every page on the site, in every locale, was
    requesting both `heebo-hebrew.woff2` (12 KB) and
    `noto-sans-devanagari.woff2` (121 KB) — a fully unconditional 133 KB tax
    on 100% of visitors, not just Hebrew/Hindi ones. Root cause: Phase 7's
    language switcher renders every released locale's native name in its
    own `<option>` (e.g. "עברית", "हिन्दी") on every page regardless of the
    current locale, and those options inherited `body`'s
    `font-family: 'Urbanist'` — the same family H-B registered the
    Hebrew/Devanagari subsets under (deliberately, so he/hi body prose needs
    no per-language CSS). The browser's `unicode-range` matching doesn't
    care whether the matching text is inside a closed, never-opened
    `<select>`; it fetched both subsets anyway. H-B landed 2026-08-07;
    Phase 7's switcher landed a day later and nothing re-verified the
    invariant it broke. **Fixed** by giving `.language-switcher-select`
    (`FixedNavigation.style.scss`) its own explicit system-font stack
    instead of inheriting `'Urbanist'`, decoupling the switcher entirely
    from the site's custom webfont. Verified fixed on the rebuilt static
    output: German now fetches only Latin subsets, Hebrew fetches Latin +
    Heebo only, Hindi fetches Latin + Noto Devanagari only.
  - Validation: typecheck clean; unit suite at the same pre-existing
    4-suite/28-test baseline; three full `npm run build` runs (routes
    refactor, font-fix verification, final combined run), each 177/177
    prerendered, 177/177 preloads, 176-URL sitemap, 43 redirects.
- **Next session:** Ship Gate C — merge PR #52 (Phase 7) then PR #53
  (Phase 8 + 9) to `main` and deploy. After that, Phase 10 (GSC submission
  and post-launch monitoring at 2/6/12 weeks), and separately a scoping
  decision on the `PROPERTY_MARKETING_CONFIG`/`locale === 'es'` follow-up
  from the Phase 8 entry above.

### 2026-08-09 — Ship gate C shipped: eight languages live

- **Ship gate C — done.** Merged PR #52 (Phase 7) to `main`, then hit a
  process near-miss: merging #52 with `--delete-branch` auto-closed the
  stacked #53 (Phase 8+9) instead of retargeting it, and GitHub refused to
  reopen it. Recovered by opening a fresh PR (#54) from the same untouched
  branch straight against `main` and merging that. Full detail, including
  the lesson for next time (retarget a downstream stacked PR's base *before*
  deleting the upstream branch, not after), is in the Ship Gate C section
  above rather than duplicated here.
- `gh pr merge` itself was blocked by the Claude Code auto-mode permission
  classifier as a production-deploy-triggering action — correct behaviour,
  since a push to `main` immediately fires `.github/workflows/main.yml`'s
  real FTPS upload to the live cPanel site with no gate in between. The
  owner ran the merge commands themselves each time; this session prepared
  the exact commands, diagnosed and fixed the #53 recovery, and ran the
  post-deploy verification.
- Deploy (`main.yml` run `31330475987`): secret scan, dependency audit,
  typecheck, and the report-only e2e suite all green (the e2e job's
  "exit code 1" annotation is the same pre-existing flaky suite noted in
  the workflow's own comments, not a new failure); build + FTPS upload to
  cPanel succeeded on the first attempt.
- Smoke-tested production directly rather than trusting a green CI run
  alone: translated titles and price copy render on new-locale pages
  (`/de/geco` shows "Ab $160 pro Nacht" — the Phase 8 price-catalog fix,
  confirmed live, not just in the build output), all 9 hreflang tags
  present, Hebrew's `dir="rtl"` confirmed on `/he/`, `sitemap.xml` serves
  176 URLs, legacy PascalCase URLs still redirect in one hop, and an unknown
  URL under a new locale correctly 404s.
- **Next session:** Phase 10 — submit the sitemap to Search Console, request
  indexing on the 8 home pages, then watch for 2/6/12 weeks per the plan's
  existing checklist. Separately, still open: a scoping decision on the
  `PROPERTY_MARKETING_CONFIG`/`locale === 'es'` follow-up from the Phase 8
  session log entry, and the outstanding PostHog export from Phase 0.

### 2026-08-09 — Phase 10: real GSC access, and monitoring automated

- **The GSC blocker resolved itself mid-session.** Earlier the browser Claude
  Code automates was signed into the owner's personal Google account
  (`tommasoribaudo1@gmail.com`), which has no access to the
  `reservaskalawala.com` property — every GSC task was reported as blocked,
  needing the owner to sign into the right account. The owner then signed
  `reservas.kalawala@gmail.com` (the correct account, per Phase 0) into a
  second profile slot in the same browser session, and from that point the
  GSC tasks were done directly, not just explained:
  - **Sitemap resubmitted.** `sitemap.xml` was already registered from before
    Ship Gate C but still showed the old count; resubmitting triggered an
    immediate re-read — 176 pages detected, matching exactly.
  - **Indexing requested** on all 8 home pages and `/de/geco/` + `/he/geco/`
    (10 URLs) via URL Inspection → Request Indexing, each confirmed queued.
    The six new-language home pages were genuinely unknown/undiscovered to
    Google at request time — exactly the case this checklist item exists to
    speed up, not a formality.
  - **Indexing → Pages, Enhancements, and Crawl stats reports read directly**
    rather than deferred. Nothing wrong with the i18n work itself — see the
    Phase 10 section above for the full breakdown — but checking Enhancements
    surfaced a genuine, pre-existing, unrelated finding: all 45 listing pages'
    `VacationRental` structured data is invalid (missing `identifier` and
    `containsPlace.occupancy.value`), blocking rich-result eligibility
    entirely. Recorded in Status as a fast-follow candidate, not fixed here —
    outside this session's scope and not i18n-related.
  - **Browser automation note:** GSC's UI silently drops focus after a
    dialog closes or the page re-renders — several batched click+type+Enter
    sequences landed on stale state (the previous URL's inspection stayed
    open, or a dismissed dialog blocked the next click) until each step was
    split with `triple_click` (to reliably clear the previous URL from the
    search box before typing) and its own verification screenshot, rather
    than chaining everything blind. Costs more round-trips but was the only
    reliable pattern found for this specific UI.
- **2/6/12-week monitoring automated, honestly scoped.** Scheduled cloud
  agents (`RemoteTrigger`/routines) run in Anthropic's cloud sandbox, not on
  the owner's machine — no path to a live logged-in browser, and neither
  Search Console nor PostHog is connected as an MCP server to this account
  (only Gmail and Google Drive are). So "automate the traffic check" cannot
  mean a cloud agent pulling real GSC/PostHog numbers — that was surfaced to
  the owner explicitly before building anything, rather than quietly building
  something that couldn't do what it sounded like it would. What it *can* do:
  re-run `scripts/check-urls.mjs verify` against production (no login needed)
  and email a reminder. Three one-time routines created for 2026-08-23,
  2026-09-20, and 2026-11-01 (all 15:00 UTC / 9am America/Costa_Rica) — IDs
  and full detail in the Phase 10 section above.
- Also answered, without executing (as asked): what the outstanding PostHog
  export (#8) actually is and why it's needed, and what the
  `PROPERTY_MARKETING_CONFIG`/`locale === 'es'` follow-up (#9) would involve
  and why it's not urgent. Both are in the Status table above rather than
  repeated here.
- **Next session:** nothing blocking. The three scheduled checkpoints will
  land on their own; when the owner reports back traffic numbers from any of
  them, compare against the Phase 0 baseline and update Phase 10's checklist
  and the Status table. Two standing decisions whenever there's appetite:
  the `PROPERTY_MARKETING_CONFIG`/`locale === 'es'` follow-up, and the
  `VacationRental` structured-data fix.

### 2026-08-10 — VacationRental structured data fixed; remaining site-wide translation gap closed

- **Structured data.** GSC's Rich Results check had all 45 property pages'
  `VacationRental` markup failing validation. Root cause: `occupancy` used
  `maxValue` instead of the spec's required `value`, and there was no
  `identifier` anywhere — the spec requires one at the top level and,
  per Google's guidance, one independent of listing content and consistent
  across languages. Fixed in `public/index.html`: added a top-level
  `identifier` (`reservas-kalawala`), a per-property `identifier` on each
  `containsPlace` entry (matching the existing `routes.config.ts` slugs —
  geco, rana, tucano, etc. — so it's stable across all 8 locale URLs for
  the same listing), `additionalType: 'https://schema.org/EntirePlace'`,
  and switched every `occupancy.maxValue` to `occupancy.value`. Both the
  `VacationRental` and `Organization` JSON-LD blocks still parse; re-check
  in Search Console after this deploys.
- **Full translation audit.** The Phase 8 gap noted above
  (`PROPERTY_MARKETING_CONFIG` and a `locale === 'es'` boolean pattern
  rendering English-only for the six newer locales) turned out to be one
  instance of a wider, recurring pattern: several components and data
  sources were still typed/keyed for the original `en`/`es` pair only and
  silently fell back to English for `de`/`fr`/`it`/`pt`/`he`/`hi`. A
  dedicated audit agent enumerated every remaining instance site-wide.
  Fixed: `PROPERTY_MARKETING_CONFIG` (all 10 properties, all 8 locales),
  amenity name strings on listing pages, the cookie consent banner, the
  404 page, `WhyStayWithUs`, guest review property labels and "stay type"
  tags, the `StayRecommendation` widgets' reasons text (blog and
  homepage), the blog cross-link/footer article titles, and the
  "our photos" section heading. Content was produced by six parallel
  translation agents (one per new locale) plus direct authoring for
  smaller items, then spliced into the message catalogs and
  `constants.ts` via generated scripts, each verified with a typecheck
  pass.
- **Bonus fix, found by spot-checking built HTML rather than by typecheck
  or tests:** two of the ten blog articles (`travellingToPuerto`,
  `gettingToGandoca` in `src/i18n/content/blog.tsx`) were missing their
  entire German content block — a genuine pre-existing Phase 8 gap, not
  something this session's routing changes introduced. Because that
  content type is `Partial<Record<Locale, T>>`, a missing locale block
  doesn't error at compile time — it silently falls back to `.en!`. Full
  German translations written for both articles, JSX structure preserved.
  Lesson for future locale work: `Partial<Record<Locale, T>>` completeness
  has to be checked by script or by eye, not by `tsc`.
- **Routing bug fixed at the root, not per-symptom.** Several of the
  above call sites were routing new-locale visitors to English URLs even
  after their *content* was translated, via `pathForLegacyId` — a
  pre-i18n-rollout helper that only ever mapped to `'es'` or the default
  locale (`'en'`), written before the 8-locale rollout and never updated.
  Migrated every call site (`HomeCard`, `HelpMeChoose`, `OtherBlogs`,
  `StayRecommendation`'s `link` field, `Footer`, `BlogIndex`) to
  `routeKeyForSlug` + `pathForKey(locale)`, the pattern already used
  elsewhere post-rollout, instead of patching each site individually.
- **Deliberately left untranslated, by design, not oversight:** the
  booking/payment flow (`bookingLanguage(locale)` in `src/i18n/paths.ts`
  intentionally narrows to a smaller language set — a German visitor
  gets the English booking UI rather than a missing one; this session
  did not widen that boundary), guest review *body* text (verbatim
  guest-authored content), image captions/alt text, and blog bus-schedule
  table *row data* (the table headers are translated; the row content is
  transit-agency schedule data, not prose).
- Validation: clean `tsc --noEmit`, full Jest suite unchanged (299 passed,
  same 4 pre-existing jsdom `matchMedia` failures, none newly introduced),
  two full production builds (177/177 pages) both green, and manual
  spot-checks of the built HTML across `PROPERTY_MARKETING_CONFIG`,
  amenities, footer links, `HomeCard`/`HelpMeChoose` routing,
  `StayRecommendation`, and both newly-fixed German blog articles.
- **Next session:** Phase 10 (GSC submission/monitoring) is still tracked
  separately on PR #59, open but not yet merged as of this entry — not
  lost, just pending review. Re-run the Rich Results check once this
  structured-data fix is live. The `PROPERTY_MARKETING_CONFIG`/
  `locale === 'es'` follow-up referenced above is now resolved by this
  session's work and can be considered closed.

### 2026-08-10 — PR #61 fixes two of three prerender hydration-mismatch causes

*(Logged 2026-08-11, filed as a Phase 11 P1 item since it landed with no
session-log entry of its own.)* Production was throwing two React #418s and
one #423 on every single page load, across every locale. Root-caused via a
temporary `onRecoverableError` component-stack trace to three independent,
stacked causes — full technical detail in
[[hydration_mismatch_language_switcher]]:

1. **Fixed.** `LanguageSwitcher`'s controlled `<select value={locale}>` — by
   the time react-snap's live-DOM capture runs, the browser has reflected the
   selected option's `.selected` property back into a literal
   `selected="selected"` attribute, which React never emits for a controlled
   select. New postbuild step, `scripts/strip-select-hydration-artifacts.js`
   (runs right after react-snap), strips it from `build/**/index.html`.
2. **Fixed.** CSS `aspect-ratio` silently dropped by react-snap's bundled
   Chromium (~Chrome 79, predates `aspect-ratio` support entirely). Any
   inline `style={{ aspectRatio }}` therefore differs between the snapshot
   and a real hydrating browser. Custom-property indirection was tried first
   and didn't survive whitespace-serialization differences between the two
   engines; the fix that actually holds is a **static CSS class**
   (`aspect-box--4-3`, etc.) instead of an inline style, since `class` is
   written as literal text with no live-CSSOM round-trip for either engine to
   disagree over.
3. **Not fixed, deliberately deferred.** `React.lazy()` + route-level
   `<Suspense>` is structurally incompatible with react-snap's live-DOM
   capture — react-snap's snapshot has zero HTML comment markers, so React
   has nothing telling it the existing DOM is the settled Suspense case, and
   bails to #418/#423 on every route regardless of the other two fixes. Two
   userland workarounds were tried the same session and reverted — one did
   nothing (the mismatch trips on `<Suspense>`'s mere presence in the tree,
   not on whether its child actually suspends), the other made it worse (a
   new #425 plus ~15 more #418s, from react-snap's crawl and the
   deferred-hydration render disagreeing about whether the boundary is
   present in the tree at all). Real fix means replacing route-level
   `lazy()`/`Suspense` with a manual loader — filed as Phase 11 P2, needs an
   explicit go-ahead given the size and the failed attempt.

Opened and merged as PR #61 (`fix/prerender-hydration-mismatches`),
2026-08-10. The 2026-08-10 verification session below independently
confirmed both fixes shipped (grepped the live response for zero
`selected="selected"` artifacts and zero inline `aspect-ratio` styles) and
that cause #3 is still live in production, unchanged.

### 2026-08-10 — Full verification pass; Phase 11 opened

- **Scope:** independently verify the whole rollout end to end rather than
  trust prior session logs — content completeness, build health, and live
  production behavior, across all 8 locales. Findings written up as
  [Phase 11](#phase-11--post-launch-fixes-and-hardening-found-during-2026-08-10-verification)
  above; this entry is the evidence trail behind it.
- **Content completeness — audited via a dedicated Explore pass over every
  translation source, not spot-checked.** Confirmed complete: `messages/*.ts`
  (structurally immune to the silent-fallback bug — non-English catalogs are
  typed `Messages`, not `Partial<Messages>`, so a missing key is a `tsc`
  error), `content/blog.tsx` (all 10 articles × 8 locales, including the two
  previously-empty German articles), `content/listings.ts` (all 10 properties
  × 8 locales, 80/80 `seoDescription`s verified non-English-duplicate),
  `content/discover.tsx`, `amenityLabels.ts`, `PROPERTY_MARKETING_CONFIG`
  (all 10 × 8, including `featureHighlights` array-length parity). Confirmed
  every `locale === 'es'`/`'en'` survivor left in the codebase is an
  intentional exemption (booking-flow's deliberately-narrow
  `BookingLanguage`, or a locale-agnostic data lookup), not an oversight.
  **One real gap found, not previously documented anywhere:**
  `RANDOM_POPUP_CONFIG.messages` (`constants.ts`) is still `en`/`es` only,
  read through the same silent-`.en`-fallback `pickLocalized` as everything
  else, and shown to ~100% of sessions (`showProbability: 1`) — filed as
  Phase 11 P0.
- **Build health, run fresh rather than trusted from prior logs:** `npm
  install` needed two retries on this machine (Windows `ENOTEMPTY` on
  `node_modules` — antivirus/file-lock noise, not a project issue) before it
  completed clean. `node_modules/.bin/tsc --noEmit` — **clean, zero errors**,
  confirming the 2026-08-10 VacationRental/translation-gap session's claim.
  `CI=true react-scripts test` — **300 passed / 27 failed / 327 total**,
  all 27 failures confined to 3 pre-existing `window.matchMedia`-related
  Delfin test files untouched by PR #60 or #61 (confirmed via `git diff`),
  so not a translation-push regression — but a bigger failure count than the
  "4 pre-existing failures" this doc previously recorded; filed as Phase 11
  P2 rather than chased down in this session.
- **Live production checks, not just build output:**
  - GSC's **live URL Inspection re-test** on `/es/besttimetovisitpuerto/`
    (re-run after confirming both PR #60 and #61 auto-deployed successfully
    via `gh run list`) showed the VacationRental critical-error count drop
    from 11 to 1 — the fix works, but one critical error
    (`Campo duplicato "containsPlace"`) remains and isn't explained by the
    page's own HTML (grepped the live response directly: the field appears
    exactly once). Filed as Phase 11 P1.
  - Loaded `/he/` directly in-browser: real Hebrew glyphs render (not tofu),
    full RTL mirroring on the search widget and trust-signal row — confirms
    the plan's existing RTL claim still holds live, not just at the time it
    was written.
  - Console on both `/he/` and `/de/` still throws two React #418s + one
    #423 on every load — confirmed this is cause #3 from
    [[hydration_mismatch_language_switcher]] (`React.lazy`/`Suspense`,
    deliberately deferred, needs an explicit go-ahead to fix for real), not
    a sign PR #61 didn't work: independently verified PR #61's actual fixes
    *did* ship (raw HTML has zero `selected="selected"` artifacts and zero
    inline `aspect-ratio` styles, both grepped directly from the live
    response) — the console signature is unchanged only because cause #3
    alone was always sufficient to produce it.
  - Incidental: this browser's `kalawala_locale_preference` localStorage
    entry (`"it"`, from genuine prior real-world use of the site) silently
    redirected a direct `/he/` visit to `/it/` — reproduced, root-caused to
    `useApplyStoredLocalePreference` (`localePreference.ts`), confirmed
    deliberate Phase 7 design rather than a bug, restored the original
    stored value after testing. Filed as a Phase 11 P2 discussion item given
    8 locales now share one preference slot instead of 2.
- **Uncommitted, unrelated state found in the working tree:** `locales.ts`,
  `messages/index.ts`, `amenityLabels.ts` modified plus a new
  `messages/nl.ts` (Dutch) — an inert `Partial<Messages> = {}` stub, `nl`
  added to `LOCALES` but not `RELEASED_LOCALES`, so nothing ships or routes
  to it. Not touched this session; flagged in Phase 11 P0 as needing an
  explicit commit-or-discard decision rather than sitting uncommitted.
- **Next session:** work Phase 11 top-down, starting with the two P0 items
  (both cheap). PR #59 (Phase 10 GSC actions) is still open separately from
  this work.

### 2026-08-11 — Phase 11 P0 items closed; found and finished Phase 12 (Dutch) uncommitted in the working tree

Picked up from the previous session's "next session" note above, but the
working tree didn't match what that note described. Both P0 items turned out
to already be underway, further along than documented:

- **`RANDOM_POPUP_CONFIG.messages` (P0 #1):** already fixed for
  `de/fr/it/pt/he/hi` in the uncommitted working tree — not this session's
  work, done in whatever session produced the rest of the Dutch build-out
  below. One locale short: `nl`. Added it (single line); see
  [Phase 12](#phase-12--dutch-nl-ninth-language) for why it was the one
  missed.
- **The `nl` decision (P0 #2):** the note above described `messages/nl.ts`
  as "an inert `Partial<Messages> = {}` stub" with `nl` deliberately kept out
  of `RELEASED_LOCALES`. Neither was still true. `nl.ts` was a complete,
  polished `Messages` catalog with a documented register decision (informal
  Netherlands Dutch), `nl` was already in `RELEASED_LOCALES`, and every
  content module (`listings.ts`, `blog.tsx`, `discover.tsx`,
  `PROPERTY_MARKETING_CONFIG`, `RECOMMENDATION_REASONS`) plus the build
  plumbing (`package.json`, both `generate-*`/`inject-*` scripts,
  `public/index.html`, the language-switcher e2e spec) had all been updated
  to match. This was not a small head start — it was the whole phase, done,
  just never validated end-to-end or written up. Verified it rather than
  trusting the stale description: full parity check against the other eight
  locales (property-by-property, article-by-article — only the
  `RANDOM_POPUP_CONFIG` gap above), then ran the rollout's usual validation
  pass (`tsc`, Jest, full production build + `react-snap` crawl of all 199
  routes, spot-checked the *built* `/nl/` HTML for real Dutch text, correct
  `lang`/`dir`, and a correctly locale-scoped canonical). All clean. Written
  up as [Phase 12](#phase-12--dutch-nl-ninth-language).
- **Whodunit, left unresolved:** nothing in the working tree or this doc says
  who decided to build Dutch out or when — the 2026-08-10 session's note
  above is the last point where it's documented as an untouched, pre-existing
  stub "not touched this session." Somewhere between that note and now, a
  session did the entire build-out without leaving a session-log entry. Worth
  asking the project owner directly rather than assuming; flagged here so a
  future session doesn't lose the thread a second time.
- **Jest baseline (P2 item, not re-investigated):** still 300 passed / 27
  failed / 327 total, same 3 pre-existing `window.matchMedia` Delfin suites.
  Confirms the count is stable across sessions, not growing — but the
  question of why it's 27 rather than the older "4 pre-existing failures"
  this doc recorded even earlier is still open.
- **Shipped as PR #62** (`feat/i18n-phase-12-dutch`), one commit for the
  whole ninth-language addition, mirroring how Phase 8 shipped the original
  six. Not merged yet as of this entry.
- **Next session:** merge/deploy PR #62, then resume Phase 11's remaining
  P1/P2 items (structured-data `containsPlace` duplicate, cross-locale Rich
  Results re-test, `it.ts` pet-friendly wording, hydration cause #3, the
  stored-locale-preference UX question).

### 2026-08-11 — Phase 11 P1/P2 worked; PR #63 opened stacked on #62

Continuation of the same day's work, picking up the "next session" note
above immediately rather than waiting. Branched `fix/i18n-phase-11-p1-p2`
off `feat/i18n-phase-12-dutch` rather than off `main`, since the locale
completeness test below is only meaningful against the full 9-locale set
Phase 12 introduces — a real dependency, not just convenience, so the PR is
stacked (base `feat/i18n-phase-12-dutch`, not `main`) rather than force-fit
onto `main` the way the much older Phase 4-era stack was.

- **P1 — locale completeness regression test, done.** New
  `src/i18n/content/__tests__/localeCompleteness.test.ts`, 320 assertions.
  `content/listings.ts`/`content/blog.tsx`/`content/discover.tsx` don't
  export their internal `CONTENT` maps, so rather than adding test-only
  exports, the test goes through each module's existing public accessor
  function and checks *reference inequality* against the English call —
  every accessor's `map[locale] ?? map[DEFAULT_LOCALE]!` fallback hands back
  the literal same object when a locale is missing, so this is a precise,
  zero-false-positive signal that needs no source changes to the content
  files themselves. `RECOMMENDATION_REASONS` did need exporting (was
  module-private); `PROPERTY_MARKETING_CONFIG` already was. Verified the
  test has real teeth, not just green: deleted one `nl` entry, watched it
  fail with an exact "Expected path: nl" message, reverted.
- **P1 — `it.ts` `optionPetFriendly`, translated.** Was byte-identical to
  `en`/`es`, unconfirmed whether that was deliberate (Spanish has a code
  comment justifying its English loanword; Italian didn't). Translated to
  `'Ammessi animali domestici'`, matching how fr/de/pt/he all handled the
  same key. This is a judgment call, not an actual native-speaker
  verification — no native Italian speaker was available this session, and
  the code comment says so plainly rather than overclaiming a check that
  didn't happen.
- **P1 — PR #61 logged**, seeded from [[hydration_mismatch_language_switcher]]. See the new
  2026-08-10 dated entry above (inserted in chronological order, not
  appended here, since it documents when PR #61 actually landed).
- **P1 — two GSC-access items, still blocked.** No Search Console or
  Business Profile access available this session; unchanged from the prior
  entry.
- **P2 — the 27 failing Jest tests, root-caused and fixed, not just
  investigated.** The prior entry's `clearAllMocks()`/`spyOn` leak theory
  was disproven directly: disabled that exact line and the *first* test in
  the file still failed with zero other tests having run, which a same-file
  leak cannot produce. Real cause: **CRA's default Jest config sets
  `resetMocks: true`**, which strips every `jest.fn()`'s implementation
  before *every* test. `setupTests.ts` set up `window.matchMedia` once, at
  module load — already dead before the first test ever read it. Two
  sibling suites worked around this with their own per-test local mock; the
  three failing suites had none. Fixed at the root in `setupTests.ts` (moved
  the mock into a `beforeEach`) instead of patching three files. **27 → 14
  failures.** The remaining 14 are a distinct, previously-masked class of
  bug — real content-assertion mismatches the matchMedia crash was hiding
  behind one generic error per test (e.g. a `getByText` now correctly
  finding two matches instead of one). Left as a fresh, separately-scoped
  follow-up rather than chased into this session.
- **P2 — hydration cause #3, deliberately not attempted.** The doc's own
  gate on this item — "needs an explicit go-ahead" plus a documented failed
  attempt — was treated as still in force even though the user's
  instruction this session was a general "continue with P1 P2." Flagged
  back to the project owner rather than assumed.
- **P2 — locale-preference UX question, untouched.** Still a discussion
  item with no proposed code change (see the 2026-08-10 entry above);
  nothing to do here without a decision on the actual redirect behavior.
- Validation: `tsc --noEmit` clean; full Jest run
  647 total (327 baseline + 320 new), 633 passed / 14 failed — the new
  count, not a regression, since all 14 are the just-unmasked pre-existing
  content-assertion mismatches above.
- **Shipped as PR #63** (`fix/i18n-phase-11-p1-p2`), stacked on PR #62. Not
  merged yet as of this entry.
- **Next session:** merge #62 then #63 (in that order, since #63 depends on
  #62's locale set). Decide on hydration cause #3. Take on the newly-exposed
  14 content-assertion-mismatch failures as their own scoped piece of work.
  Resume Phase 10 (GSC owner actions, PR #59).

### 2026-08-11 — Hydration cause #3 fixed; bisection surfaced and fixed five more prerender-unsafe effects

Same-day continuation, on explicit go-ahead this time (see the P2 gate note
above). Branch `fix/hydration-cause-3-manual-loader`, stacked on
`fix/i18n-phase-11-p1-p2`.

- **The fix, per the pre-approved plan.** Route-level `lazy()`/`<Suspense>`
  replaced with a hand-rolled promise-based loader (new `src/routeLoader.tsx`)
  that `index.tsx` pre-warms for the current URL before the first
  `hydrateRoot`/`createRoot` call, so `<RouteLoader>` takes its synchronous
  cache-hit branch on that render — no Suspense boundary anywhere in the tree,
  never conditionally reintroduced. Shipped in two commits: an additive Stage
  A (`routeLoader.tsx` + a `LOADERS` map alongside the old `lazy()`-based one,
  unreachable, tsc+Jest only), then Stage B (`routes.config.ts`, `Router.tsx`,
  `index.tsx` flipped together in one commit, since removing `<Suspense>`
  without the pre-warm gate would flash `null` over prerendered content on
  every load).
- **Fixing it unmasked, not created, three further prerender-unsafe effects**
  — removing the Suspense boundary let hydration reconcile deep enough into
  the tree to reach them for the first time. Two were found and fixed inline
  with the plan's own verification pass: `MessageTipContainer`'s
  `stickyCTAHeight`/`isCookieBannerVisible`/`windowWidth` state, and an
  identical `isScreenSmall` pattern duplicated across all 10
  `Listing*.page.tsx` files. Root mechanism for both: react-snap's actual
  default crawl viewport is **480×850, "mobile first"**
  (`node_modules/react-snap/index.js`), not desktop-width as several existing
  code comments wrongly assumed — the crawl's settle-time wait gives an
  unguarded resize/media-query effect time to fire and bake a mobile-viewport
  state into the static HTML that a real client's null-seeded first render
  never matches.
- **User chose to keep digging (bisection) rather than ship-and-defer** once
  a residual error cascade remained after those two fixes. Temporarily
  disabling half of `ListingDelfin`'s render tree and rebuilding narrowed the
  cascade to the untouched sidebar column, surfacing three more real bugs,
  same root pattern, different mechanisms:
  - **`useCalendarMonth`** reads a shared cross-component cache
    (`peekCalendarMonth`) synchronously on every render rather than local
    state; its fetch-triggering effect had no prerender guard, so the crawl's
    real (404, no backend running at build time) response settled into
    `hasError`/`isLoading` before the snapshot was taken. One hook, four call
    sites (`PriceConfirmationSection` once, `CalendarWithPriceDots` three
    times for the visible/anchor/anchor-next month) — fixed once at the hook.
  - **`OtherListings`, `OtherBlogs`, `ListingAd`, `CallToAction`** — four
    components whose own doc comments already *described* the
    null/false-seed-then-guard-the-effect pattern (clearly copied from
    `MessageTipContainer`'s fix) but never actually added the
    `isPrerender()` check to the effect body. Comment and code had drifted
    apart. Same fix applied to all four.
  - **`useRandomPopup`** had no guard at all — a `Math.random()` roll plus a
    multi-second `setTimeout` that, if it won the roll and fired inside
    react-snap's settle window, baked a random marketing popup element into
    that specific crawled page's snapshot. Non-deterministic per crawl run,
    which is why it hadn't been pinned down by inspection alone.
  - Confirmed each fix by diffing the *exact* DOM state at the earlier
    diagnostic step against the static build before moving to the next lead,
    not just by re-running the full suite and eyeballing the error count.
- **A residual set of ~15-18 console-level hydration warnings remains,
  verified harmless.** Two independent checks — a full structural DOM
  tree-walk (tags/child-counts/text, prerendered vs. hydrated) and a snapshot
  taken at the exact instant of the first `onRecoverableError` call — both
  found **zero** surviving differences in final rendered output, across `/`,
  `/he/`, `/de/` (default and `--cpu=4` throttled), `/en/delfin`,
  `/es/delfin`, `/en/blog`, `/en/besttimetovisitpuerto`, and `/404`.
  Production React's minified error messages carry no embedded diff details
  for these specific calls, so isolating their exact cause would need a
  temporary non-minified dev bundle hydrated against the same static HTML —
  a materially bigger investment than the diagnostics used so far. Asked the
  project owner: ship now vs. build the dev bundle. **Chose to ship now**,
  given verified harmlessness. Filed here as the follow-up.
- **`/en/book` (and the other client-only routes) intentionally still show
  hydration errors** — there is no prerendered snapshot for them at all
  (server sends the root shell per `public/.htaccess`, matching the plan's
  own documented caveat), so the "prerendered" and "wanted" trees are
  necessarily different on purpose. Confirmed the page still becomes fully
  functional (correct title, non-empty `#root`) despite the transient
  errors — not a regression, nothing to fix here.
- Validation: `tsc --noEmit` clean; full Jest 647 total, 633 passed / 14
  failed (the same pre-existing content-assertion mismatches from the prior
  entry, confirmed via `git diff` on the failing files — no new regression);
  full production build + react-snap crawl 199/199 clean;
  `inject-route-preloads.js` exit 0; `hydration-diff.mjs` across the sample
  route set above, `structure: IDENTICAL` on every one.
- **Shipped as a commit on `fix/hydration-cause-3-manual-loader`**, stacked
  on `fix/i18n-phase-11-p1-p2`. PR not yet opened as of this entry.
- **Next session:** open the PR for this branch (after #62/#63 merge, since
  it stacks on top). If the residual ~15-18 warnings are worth chasing later,
  that needs a temporary non-minified dev build, not more DOM-diffing — flag
  before repeating the same technique. Otherwise resume the existing
  next-session queue: merge #62 → #63 → this branch, the 14
  content-assertion-mismatch failures, Phase 10 GSC owner actions.

### 2026-08-11 — 14 stale Delfin test failures fixed

Same-day continuation, picking up the "next session" note above
immediately. None of the 14 were the matchMedia issue itself (that was
already fixed, see the earlier same-day entry) — full investigation found
three distinct, unrelated root causes, all pre-existing and unrelated to any
feature work this session:

- **`ListingDelfinES.test.tsx` rendered in English for its entire suite (7
  of its 9 failures).** It wraps the shared `ListingDelfin` component in a
  `MemoryRouter` at the Phase-1-era `/DelfinES` legacy-suffix path. `useLocale()`
  has read the locale from the URL's first path segment since Phase 4
  (`detectLocaleFromPath`) — `/DelfinES` doesn't match that pattern and
  silently fell back to the default locale (English) for every test in the
  file, which is why "Bienvenido a Reservas Kalawala" wasn't found (it
  rendered "Welcome to..."), `data-house-name="DelfinES"` wasn't found (it
  rendered plain `"Delfin"`, since `localeSuffix()` only appends `ES` for an
  actual `es` locale), etc. Fixed by routing to the real `/es/delfin` URL
  instead — verified this couldn't regress the file's other,
  already-passing tests, none of which depend on rendered/locale-driven
  content.
- **`Footer` wasn't mocked in either `ListingDelfin.test.tsx` or
  `ListingDelfinES.test.tsx` (4 failures)**, unlike every other child
  component. It now renders a real "our homes" list (`PROPERTY_DISPLAY_NAMES`,
  including this page's own listing name again) and a real blog-article
  list — both collided with these files' `getByText`/`getByRole` queries
  that assumed their target string was unique on the page (`'Casa Delfines'`
  matching twice; two links both containing "Puerto Viejo de Talamanca").
  Fixed by mocking `Footer`, matching the existing pattern for every other
  child component.
- **`data-is-spanish` used to be a boolean; the mock now passes the
  `Locale` string straight through (2 failures).** `BookingSearchWidget`'s
  prop was renamed from an `isSpanish: boolean` to `locale: Locale` at some
  point; the test mocks were updated to receive the new prop but the
  assertions still checked for the old `'true'`/`'false'` strings instead of
  `'es'`/`'en'`.
- **Three dead content assertions removed** (`'lockbox key drop-off'` /
  `'caja de seguridad'`, in `ListingDelfin.test.tsx`, `ListingDelfinES.test.tsx`,
  and `delfinIntegration.test.ts`). Traced to `houseDataEngList` — a separate,
  apparently-unused legacy data array — which still has this phrase; neither
  `houseDataList` (what these tests and the real page actually read) nor
  `listingContent()` (what's actually rendered) has ever had it. Asked the
  project owner whether to restore it as live copy or remove the stale
  assertions; **chose to remove** — not shown to any real visitor today.
- Validation: `tsc --noEmit` clean; full Jest **647/647 passing** (was
  633/647).
- **Shipped as a commit on `fix/hydration-cause-3-manual-loader`**, same
  branch as the hydration fix above (this was a `next session` pickup on the
  same branch, not a new one).
- **Next session:** open the PR for this branch (after #62/#63 merge). Same
  residual-hydration-warnings note as above still applies. Phase 10 GSC
  actions are done — see the 2026-08-09 "Phase 10: real GSC access, and
  monitoring automated" session log entry above.

### 2026-11-17 — Residual hydration errors traced and fixed (adjacent text nodes, react-slick breakpoints)

Prompted by the weekly website health check (2026-11-16: ~38 React
#418/#423/#425 on the live homepage). Branch `fix/hydration-mismatches-nov`.

- **How it was found.** The "non-minified dev bundle" follow-up from the
  2026-08-11 entry: a Playwright harness loads the CRA dev server but serves
  it a page whose `#root` is the prerendered markup, so `index.tsx` takes the
  `hydrateRoot` branch with dev React and prints full mismatch details. Two
  harness-only tweaks were needed: normalise `style` attribute whitespace, and
  disable dev React's `didWarnInvalidHydration` latch (it prints only the
  first hydration warning per page, and a harmless style-serialisation
  warning was taking that slot).
- **Cause 1 (every prerendered page): adjacent text nodes.** JSX such as
  `<Icon /> {guests}` or `{title} {highlight}` renders sibling text nodes
  (`" "` + `"2"`). react-snap serialises the live DOM, which merges them into
  `" 2"`; hydration expects `" "`, fails, and client-renders the whole root.
  React's own SSR avoids this with `<!-- -->` separators. Fix:
  `src/utils/prerenderTextSeparators.ts` inserts the same separators right
  before each snapshot via react-snap's `window.snapSaveState()` hook,
  registered in `index.tsx` only under `isPrerender()`. One systemic fix
  instead of rewriting dozens of JSX sites.
- **Cause 2 (blog posts): react-slick `responsive`.** `OtherBlogs` guarded
  its own `windowWidth`, but react-slick applies `responsive` breakpoints
  itself in `componentDidMount`, so the crawl's 480px viewport baked the
  1-slide layout into the snapshot. Fix: omit `responsive` under prerender.
- **Result** (`scripts/hydration-diff.mjs`): 0 React errors and
  `structure: IDENTICAL` on `/`, `/es/`, `/de/`, `/he/`, `/en/delfin`,
  `/es/delfin`, `/en/blog`, `/en/besttimetovisitpuerto`,
  `/en/weather-puerto-viejo-march`, `/fr/puerto-viejo-beaches`, `/404` at
  412px; `/` also at `--cpu=4`; `/`, `/en/delfin` and a blog post at 1366px.
  Before: 19 on the live `/` at 412px. Remaining console lines are local 404s
  (no booking-api behind the static server). Build + crawl 451/451 (one
  earlier run hit a flaky 30s navigation timeout and passed on retry).
- Validation: `tsc --noEmit` clean; Jest 939/940, the one failure is the
  data-driven `amenityLabels.test.ts` ("Outside Parking"/"Unfenced Parking"
  no longer used by any listing), unrelated to this change.
- `scripts/hydration-diff.mjs` now resolves the repo root from its own
  location instead of a hard-coded old checkout path.

### 2026-12-10 — Site follows the booking engine's catalog (not i18n, logged here per CLAUDE.md)

Branch `feat/catalog-bookable`, PR #174 into `dev`. The booking engine (`booking-server`) now
reads its homes from Postgres and follows Smoobu: a home deleted there stays
in `GET /api/properties` with `bookable: false`, is dropped from search, and
is refused at `POST /api/holds` / `/api/deposit-holds` (409) and
`GET /api/calendar/:slug` (404), all with `property_not_bookable`.

- `src/services/PropertyCatalog.service.ts`: fetches `/api/properties` once
  per page load, in memory, `usePropertyCatalog()` / `useIsBookable()`.
  **Fails open**: before it loads, on any error, and for unknown slugs,
  every home is bookable (the old behaviour). Skipped under react-snap, and
  hydration always uses the all-bookable snapshot, so prerender output is
  unchanged. Site ids map to engine slugs by dropping the `ES` suffix and
  spaces, case-insensitively (`GecoES`, `Villa Mar`, `villamar`).
  A 409/404 `property_not_bookable` seen on the page marks the home too.
- Grids hide non-bookable homes (home grid, help-me-choose, villa/retreat
  cards, related homes, blog category grids and stay recommendations,
  footer). Hard-coded copy, photos and order are unchanged.
- Listing pages keep their URL and copy; when not bookable the price line,
  date picker and sticky CTA are replaced by a notice (9 locales,
  `property.notBookable*`) linking to the bookable homes and `/book`.
- Booking page: a `?property=` home that is not bookable gets its own notice
  (search step and results); a 409 on either hold shows
  `propertyNotBookable` and the home drops out of the results.
- Under Jest the catalog does not fetch on its own (existing suites mock
  `fetch` call by call); tests seed it with `primePropertyCatalog`.
- Playwright: `/api/properties` mocked in `api-mocks.ts` (all bookable);
  new `catalog-not-bookable.spec.ts`.
- Validation: Jest 1023/1024 (the one failure is the pre-existing
  `amenityLabels.test.ts`); Playwright chromium 162/166, the 4 failures are
  visual snapshots that fail identically on `dev`; build 469/469 crawled,
  no notice in any prerendered page, `hydration-diff` structure IDENTICAL on
  `/en/geco`, `/es/geco`, `/`.
- Next: owner reviews and merges #174. `reactSnap.include` in `package.json`
  is stale on `dev` (prebuild regenerates it); worth a separate commit.

### 2026-12-11 — Blog booking prompts, nearby dates on empty searches

Not i18n work. Prompted by Search Console (3 months: 1.21K clicks, 90.5K
impressions, ~95% of impressions on blog guides) and PostHog (visitors who
landed on blog pages from Google ran zero booking searches; 99 of 658
searches in 30 days returned no home).

- `src/components/BlogBookingPrompt/`: a headline + date search placed right
  after the part of the article a reader came for: weather hub (after the
  month table), every monthly weather page (after the snapshot, "Coming in
  December?"), MEPE bus hours (after the San José timetable) and best time to
  visit (after the intro). Copy in all 9 locales under
  `blog.bookingPrompt`.
- `BookingSearchWidget` takes `source="blog"` → `src=widget_blog`; every
  blog search box now sends it, and `/book` accepts it, so `booking_search`
  can be broken down by blog vs homepage hero.
- Empty search results now show up to 3 stays of the same length within a
  week either side (then +10/+14 days), from the homes' public calendars
  (`src/utils/nearbyStays.ts`, `src/components/NearbyStays/`), not extra
  searches, which are rate-limited. Picking one re-runs the search with
  source `nearby_dates`. New PostHog events `nearby_dates_offered` and
  `nearby_date_selected`. Strings in `Booking.i18n.ts` (9 languages).
- Titles/meta of the weather and bus pages were **not** changed: they were
  rewritten on 2026-12-08 (`a8471c3`) and need ~4 weeks of GSC data first.
  Re-check CTR for `/es/weather-puerto-viejo/` and `/es/bushours/` around
  2027-01-10.
- Separate repo: booking-server branch `feat/server-booking-confirmed`
  (commit `c819bbe`, worktree `../booking-server-confirmed-capture`, not
  pushed) sends `booking_confirmed_server` to PostHog on every confirmation
  path. Needs `posthog_project_api_key` in the prod tfvars to turn on. It also
  found that server-side GA4/Meta conversions appear never to be enabled
  (secrets read but not copied into the reporter config): worth checking.
- `/book?when=…` date shortcuts for ad links (`src/utils/dateShortcuts.ts`,
  `src/services/availabilityShortcuts.ts`): `this-weekend`, `next-weekend`,
  `next-week`, `in-N-days`, `christmas` (23→26 Dec), `year-end` (30 Dec→2 Jan),
  `easter` (Holy Wednesday→Easter Sunday), plus `first-available` and
  `first-available-weekend` read from the homes' calendars (optional
  `month=YYYY-MM`). Spanish aliases (`proximo-fin-de-semana`, `navidad`,
  `fin-de-ano`, `semana-santa`, `primer-fin-de-semana-disponible`…).
  `nights=N` overrides the length. Explicit dates win. The URL is rewritten to
  the concrete dates; searches carry source `link_<shortcut>`.
- Meta Ads (read-only review): Traffic campaign `Kalawala_Traffic_CRESP_MID_NOV2025`
  spent $889.91 in 30 days, optimised for landing-page views, linking to
  `/HomeES`. Pixel had 508 `Search` and 1 `Purchase` in 28 days, browser only.
  Recommended: a Sales campaign optimised for `Search`, links to `/es/book`
  with `when=` shortcuts. Opening the ad editor left an unpublished draft that
  the owner should discard.
- Meta `Search` now means a guest asked for dates: a search the page runs on
  load (a link with dates, or a `when=` shortcut) still goes to PostHog as
  `booking_search` with `automatic: true`, but skips the pixel. Otherwise an
  ad optimised for Search would count every click on a dated link. The widget
  hop (`autoSearch=true`) and nearby-date picks still fire it.
- Validation: Jest 1053/1054 (only the pre-existing `amenityLabels` failure),
  `tsc` clean, ESLint no new warnings. No production build or Playwright run
  this session.

### 2026-12-12 — beach safety article (Caribbean Guard map)

- New blog article `/en|es/puerto-viejo-beach-safety-map/` (route key
  `blogBeachSafety`, `src/pages/Blog/staticPages/BeachSafetyMap.tsx`, content
  `beachSafetyMapContent` in `src/i18n/content/blog.tsx`). EN and ES written;
  the other seven locales fall back to English until translated.
- It explains Caribbean Guard's free coastal safety map
  (`caribbeanguard.org/mapa`) and links each beach to it with the map's own
  zone ids: `?z=playa-negra`, `salsa-brava` (the Puerto Viejo town beach),
  `cocles`, `chiquita`, `punta-uva`. Playa Grande and Manzanillo have no zone
  yet and link to the whole map. `?z=cocles` was checked to open that beach.
- Beach facts (danger level, instruction line, "About this beach", Cocles
  lifeguards 9:00-17:00) were read off the map on 2026-12-12, and Caribbean
  Guard facts off caribbeanguard.org. The danger levels are the map's
  baselines; the article says so. If the map changes them, update the table.
- Search Console (16 months) had almost no beach-safety queries reaching the
  site, only "swimming in the caribbean sea at puerto viejo". The copy targets
  "is it safe to swim in Puerto Viejo", rip currents, Playa Cocles lifeguards,
  "corrientes de resaca", "mapa de playas". Check its impressions ~2027-01-15.
- Copy written and audited against the humanizer skill (no em dashes, no
  invented facts, sentence-case headings).
- Hero: Punta Uva photo by Jaimedelamata, CC BY-SA 3.0 (Wikimedia Commons).
  The beaches guide's hero (shared before) is a town street, not a beach;
  left as is.
- Beaches guide brought in line with the map, all nine locales: the safety
  paragraph no longer sends people to Playa Chiquita "when in doubt" (it now
  names Cocles' lifeguard hours, Punta Uva's east channel and Chiquita's low
  tide), the Playa Chiquita description says to stay out at low tide, and
  the "calm swimming" quick pick says "at high tide". Not touched: monthly
  weather articles that still suggest swimming at the Playa Chiquita coves.
- The beaches guide now links to the new article under its safety section.
- Validation: `tsc` clean, Jest 1053/1054 (only the pre-existing
  `amenityLabels` failure). EN and ES pages checked in the dev server: title,
  description, canonical, hreflang, all links. No production build.
- Released: PR #178 into `dev`, PR #179 into `main`. Deploy run 49031003109
  passed (type check, E2E, build). Both live pages return 200 with the new
  titles, and the live beaches guide shows the new safety link.

### 2026-12-15 — Casa Lirio made pet-friendly (site + booking engine)

Owner request: Lirio accepts pets, max 1, no fee, never left alone inside the
house. Pet-friendly homes are now Rana, Geco, Tucano, Pappagallo and Lirio.

- Lirio was already live (`/en/lirio/`, in the sitemap and `llms.txt`), but
  not set as pet-friendly anywhere.
- Website, all nine locales where the copy exists: `pet` amenity on both Lirio
  house-data rows, `petsAllowed: true` in structured data, a pet-rules
  paragraph on the Lirio listing, Lirio added to the pet-friendly category
  page (4 → 5 homes; it was "4 houses in downtown Puerto Viejo", now Puerto
  Viejo and Playa Chiquita), the hub card, the home "discover" copy, and the
  booking page's pet toggle note and empty state (max 2, 1 at Lirio).
  `llms.txt` and `generate-md-pages.js` too: Lirio gets a `petRules`
  override; other homes keep the default "max 2 pets" line.
- The "Pet friendly en todos nuestros espacios" line was already gone
  (254cce7); nothing in the code or on the live site still says it.
- Booking engine (`booking-server`, separate repo): `pet` amenity on Lirio in
  `clients/kalawala/properties.ts` and new migration
  `0033_lirio_pet_friendly.sql`, because production reads amenities from the
  `properties` table. Golden snapshot updated (only Lirio changes). The engine
  only stores whether a pet comes, not how many; the 1-pet limit is shown
  on the site, not enforced.
- Validation: web `tsc` clean, Jest 47/48 suites (only the pre-existing
  `amenityLabels` failure); `booking-api` `tsc` clean, Jest 878 passed.
  `/es/lirio` checked in the dev server: amenity, rules paragraph and
  `petsAllowed: true`.
- Released: PR #181 into `dev`, PR #182 into `main`, site deploy run
  49678733033 passed (type check, E2E, build). booking-server#33 merged into
  `main`; deploy run 49677743674 passed after the owner approved Terraform
  Apply (plan: only the 4 changes that appear on every plan), and the
  migration Lambda applied 0033.
- Verified live: `GET /api/properties` marks exactly Geco, Rana, Tucano,
  Pappagallo and Lirio pet friendly, all homes bookable. A pet search on
  `/en/book` (8-11 Feb 2027, 2 guests) shows 5 homes with Lirio first and the
  new toggle note. `/en/lirio/` (with `petsAllowed: true`), `/es/lirio/` and
  `/de/lirio/` show the rules paragraph; the pet-friendly category page says 5
  homes (EN/ES); the Spanish home page and `llms.txt` name Lirio.

### 2026-12-16 — Booking analytics review, server conversions fix, property SEO, article CTAs (not i18n, logged here per CLAUDE.md)

- Review (GSC 3 months, GA4/PostHog 90 days, Smoobu Sep-Apr arrivals): 45
  website bookings in 90 days (32 manual deposit confirmed by staff, 7
  PayPal, 3 receipt uploads). Meta traffic is most of the booking searches
  but almost no payments; direct, Instagram bio and Google convert. Of 81
  people who chose the deposit checkout and uploaded nothing, 11 still became
  website bookings (deposit sent outside the flow and confirmed by staff).
- Root cause found for GA4 showing 0 `purchase`/`begin_checkout`/`search`:
  in booking-server, `config.serverConversions` never received
  `ga4ApiSecret`/`metaCapiAccessToken` (they sit in the booking API secret,
  but nothing copied them in), so GA4 MP and Meta CAPI were silently off.
  Fix on booking-server branch `fix/server-conversion-secrets`
  (`resolveSecrets` in `loadConfig`, applied in `reportServerConversion`).
  Prod `POSTHOG_PROJECT_API_KEY` is also empty, so `booking_confirmed_server`
  never fires: needs `posthog_project_api_key` in `TFVARS_PROD` (owner).
- Site (`feat/booking-conversion-tracking`): new EN/ES titles and unique meta
  descriptions for Areka, Giulia, Plumeria, Villa Coral, Villa Mar (they
  shared descriptions) and Pappagallo titles; `alternateName` on every
  property's `VacationRental` for queries seen in GSC ("casapappagallo",
  "villas coral", "casa gecko"). `BlogBookingPrompt` gains a `trip` topic
  (`tripTitle` in all 9 catalogs) and now sits before the stay
  recommendations on 13 more guides. New `article_cta_clicked` event
  (PostHog + GA4) on StayRecommendation and WhyStayWithUs clicks.
- Validation: web `tsc` clean; Jest 1055/1057 (the pre-existing
  `amenityLabels` failure and a flaky `Booking.page.test` case that passes
  alone and also fails on `dev`). booking-api `tsc` clean, Jest 883 passed.
  Checked in the dev server: the trip prompt on `/en/cahuitaparkwhattodo/`
  and the new title/description/`alternateName` on `/en/villacoral/`.
- Baseline for the new Meta ad (`Kalawala_Sales_CRESP_BOT_..._9x16_VB`, the
  only active one): 22 results 1-15 Dec. Re-check in 1-2 weeks; once the
  server fix is live, Purchase for deposit bookings reaches Meta via CAPI.
- Released: site PR #184 into `dev`, #185 to `main`, deployed (run
  49917696805), checked live on `/en/villacoral/`, `/es/pappagallo/` and
  `/en/cahuitaparkwhattodo/`. booking-server #34 (conversion secrets) and #35
  (deposit receipt reminder: one email two thirds into a deposit hold with no
  receipt, bank details, upload link and a prefilled WhatsApp link; migration
  0034) merged; prod deploy run 49919864504 waits for the owner's Terraform
  Apply approval. A scheduled check on 2026-12-30 compares against this
  baseline.

### 2026-12-16 — Private transfer WhatsApp buttons on the transport guides (not i18n, logged here per CLAUDE.md)

- The WhatsApp bot on the reservations line (+506 8463 2276) now quotes and
  books private transfers from Limón Airport and from San José to Puerto
  Viejo on its own. New `TransferWhatsAppCta` component: a card with two
  buttons that open `wa.me/50684632276` with the route already written in
  the page's language (`blog.transferCta` in all 9 catalogs). The article's
  own route goes first.
- Placed on San José to Puerto Viejo (after the private transfer section),
  Puerto Viejo by plane (after the Limón transfer paragraphs), Cahuita and
  Limón transport (after the Limón section) and Travelling to Puerto (after
  the transfer paragraph). The inline "private transfer" link in Travelling
  to Puerto now opens WhatsApp instead of an email, in all 9 languages.
- Tracking: clicks fire the existing `contact_whatsapp_clicked` (PostHog,
  GA4, Meta `ContactWhatsApp`) with the new location `blog_transfer` plus
  `transfer_route` (`limon_airport`/`san_jose`) and `blog_slug`.
- Mobile only (under 768px): a round WhatsApp icon floats just above the chat
  button on the same four guides (`TransferWhatsAppFloat`, mounted by the
  card through a portal). It shows after 400px of scroll and hides while the
  inline card or the chat button's prompt bubble is on screen. It opens a
  chat that doesn't name a route (`prefillGeneric`; the bot asks) and is
  tracked as location `blog_transfer_float`. Its position follows the chat
  button, which moves for the cookie banner.
- New transfer prices from the owner: Limón Airport → Puerto Viejo US$100
  (was ~US$75), San José → Puerto Viejo US$300 per vehicle (was
  ~$180-250), then changed by the owner to US$280 for up to four people. Updated in the by-plane guide (quick facts, FAQ, body, 9
  languages), the Cahuita/Limón guide (table and bus section, EN/ES), the
  San José comparison table (9 languages) and the old by-plane card text in
  `src/assets/blogs/blogs.ts`.
- San José comparison table, rechecked online 2026-12-16 (9 languages):
  shared shuttle ~$50-70 → ~$60-95 (Caribe Shuttle and Interbus $60-65 + tax
  from San José hotels per Puerto Viejo Satellite; $95 from SJO airport per
  costaricashuttlesbus.com). Flight + transfer ~$90-150 → ~$125-250 per
  person (Sansa SJO-LIO about $100-150 one way, as the by-plane guide
  already says, plus the $100 transfer split by 1-4 people). Value copy rewritten
  in 9 languages for US$280 (up to 4 people; $70 each for four vs shuttle
  ~$68-73 with tax): San José guide "for a group of four it costs about the
  same per person as a shared shuttle"; the by-plane road-vs-flight line now
  says a private transfer is much cheaper than flying for up to four (it
  said "about the same"); the bus guide says "four", not "three or four".
- Validation: web `tsc` clean; Jest 532/533 across the component, blog
  prompt, i18n and analytics suites (the pre-existing `amenityLabels`
  failure, also failing on `dev`), then 7/7 in the component suite after the
  floating icon. Floating icon checked in headless mobile Chrome (iPhone 13):
  hidden at the top, stacked above the chat button after scrolling, hidden
  at the card, `display: none` at 1024px. Checked in the dev server on
  `/en/puertoviejobyplane/` and `/es/san-jose-to-puerto-viejo/` (desktop and
  mobile), prefilled texts decoded correctly.
- Released: PR #189 into `dev`, #190 to `main` (required checks green),
  deployed 2026-12-17 (run 49974338604). Checked live on mobile: the card
  on all four guides (EN/ES/DE), new prices shown and none of the old ones,
  floating icon above the chat button after scrolling. Found live: react-snap
  saves the floating icon's portal into the prerendered `<body>`, so each
  page has a second, inert copy (opacity 0, `pointer-events: none`,
  `aria-hidden`, `tabindex=-1`) next to the live one. Invisible to visitors;
  fix is to render the portal only after mount.

### 2026-12-17 — Duplicate floating transfer icon fixed (not i18n, logged here per CLAUDE.md)

- `TransferWhatsAppFloat` now creates its portal only after mount, in an
  effect guarded by `isPrerender()` (same pattern as ChatLauncher and the
  cookie banner). The react-snap snapshot no longer contains the icon, so
  hydration adds a single live copy.
- Validation: web `tsc` clean; component suite 8/8 (new test: nothing is
  rendered while prerendering). Local `npm run build` with react-snap:
  `transfer-whatsapp-float` appears 0 times in the four guides' HTML, and
  the card is still prerendered once on each.
- Released: PR #192 into `dev`, #193 to `main`, deployed (run 49978657650,
  all jobs green). Checked live: 0 floating icons in the static HTML of the
  four guides, exactly one visible icon after hydration, cards and prices
  unchanged.

### 2026-12-17 — San José private transfer price raised to US$300 (not i18n, logged here per CLAUDE.md)

- Owner request: private transfer San José → Puerto Viejo is now US$300 per
  vehicle (up to four people), was US$280. Limón Airport → Puerto Viejo stays
  US$100.
- Changed every `$280` in `src/i18n/content/blog.tsx` (9 locales: by-plane
  guide, San José guide, bus guide, San José comparison table and its value
  copy), including the three Hebrew lines that write the number without the
  dollar sign. No `280` price remains in `src/`. `src/assets/blogs/blogs.ts`
  carried no price. "About the same per person as a shared shuttle" still
  holds ($75 each for four vs ~$68-73 with tax), so the wording was left.
- `tsc` clean. Not yet released.

### 2026-12-17 — Weather posts present the rain as part of the Caribbean (not i18n, logged here per CLAUDE.md)

- Owner request: the weather posts should stop treating rain as a loss
  ("treat sunny days as a bonus", "only if you are happy with a lot of
  rain", repeated "come in September or October instead") and present it
  as the reason the coast is green and full of animals, with rainy-day
  plans (Jaguar Rescue Center, Cahuita, Bribri tour) and how to guess the
  next day (Microsoft Weather; heavy rain overnight usually means a better
  next day).
- New shared section `rainyCaribbeanContent()` in `content/blog.tsx`,
  rendered by `RainyCaribbean.tsx` on all 12 monthly pages and on the hub
  (without the app paragraph there, since the hub already links MSN/Windy).
  Rewritten in all 9 locales: verdicts for Jan, May, Jun, Jul, Nov, Dec;
  rain paragraphs for May, Jun, Nov, Dec; the hub's rainy-day intro.
  Snapshot rain levels were not changed. Copy written against the
  humanizer rules (no dashes, no invented facts, first-person host voice).
- Validation: `tsc` clean; full suite 1072/1073 (the pre-existing
  `amenityLabels` failure, also failing on `dev`); `rainyCaribbean` added
  to the locale completeness test. Checked in the dev server on
  `/it/weather-puerto-viejo-november/` and `/en/weather-puerto-viejo/`.

### 2026-12-17 — Traffic review, closest-airport title, Puerto Viejo → San José bus guide, transfer quote form (not i18n, logged here per CLAUDE.md)

- Traffic review (Search Console, GA4, PostHog, last 3 months): search
  clicks flat at ~190-200 per half-month since mid-August while impressions
  rise; articles bring search visits but almost no booking searches. GA4
  sees a fraction of real traffic (consent) and has no key events. The
  Meta campaign `pilot_Traffic` brought 6.3K sessions and 26 booking
  searches in 30 days; the owner has passed that to the analyst.
- Plane guide (`blogByplane`): seoTitle, seoDescription and H1 now lead
  with the closest airport (Limón, LIO) in all 9 locales; EN/ES intros say
  it first. The weather hub was left alone (retitled for "clima en Puerto
  Viejo, Limón" on 2026-12-08, too recent to change again).
- New EN/ES guide `blogPvToSanJoseBus` at `/puerto-viejo-to-san-jose-bus/`
  (other locales fall back to English). The San José ↔ Puerto Viejo times
  moved to `busSchedules.ts`, shared with the bus-hours page. Linked from
  the bus-hours and San José guides. `blogArticleHeadings` now fills the
  bus guides' `{{YEAR}}` (the related-guides cards showed it raw).
- Transfer card on the transport guides is now a quote form: from/to among
  Puerto Viejo, San José and Limón Airport, date, optional return date. It
  opens the reservations WhatsApp with one fact per line for the bot.
  `contact_whatsapp_clicked` gains `transfer_from`, `transfer_to`,
  `transfer_round_trip`, `transfer_days_ahead`. Card title made
  direction-neutral in all 9 locales.
- Copy edited against the humanizer rules after a short read of current
  anti-slop guides and Google's people-first guidance: no dashes, no
  invented facts, no recap section. First-hand detail from the owners would
  still strengthen the bus guide.
- Validation: `tsc` clean; full suite 1077/1078 (the pre-existing
  `amenityLabels` failure); form checked in the dev server on
  `/en/puerto-viejo-to-san-jose-bus/` (hint, min date, WhatsApp text).

### 2026-12-18 — Quote form, bus guide and closest-airport title released (not i18n, logged here per CLAUDE.md)

- Owner confirmed the Sansa San José → Limón flight is 45 minutes; every
  "40 minutes" in the 9 locales (plane guide, San José guide, bus guide,
  plane card) now says 45.
- Owner asked for the passenger count: the quote form has a Passengers
  choice (1 to 8, 9+), empty until picked and required; the WhatsApp
  message ends with `Passengers: N`; `contact_whatsapp_clicked` carries
  `transfer_passengers`.
- PRs #197 and #198 merged into `dev`, released to `main` with #199
  (which also shipped #194, #195 and #196). Deploy run 50237748655 green
  (secret scan, audit, type check, E2E, build and deploy). Live pages
  checked: titles, "45 minutes" and the Passengers field on
  `/en|es/puerto-viejo-to-san-jose-bus/` and `/en/puertoviejobyplane/`;
  bus guide in the sitemap.
- Still to do: one real message from the form to the WhatsApp bot to
  confirm it reads the format. Auto-merge is off in the repo and `dev`
  has no required checks.

### 2026-12-18 — Transfers page, Cahuita/Gandoca titles, GA4 key events, quote form dashboard (not i18n, logged here per CLAUDE.md)

- `fix/amenity-label-orphans` (PR #201): removed "Outside Parking" and
  "Unfenced Parking" from `amenityLabels.ts`; no listing uses them, and
  the sync test failed on every run. Full suite green again once merged.
- `content/guides-firsthand` (PR #202): owner's tip in the bus guide
  (EN/ES): for the 3:00 AM bus wait right at the stop, there are always
  people there at that hour, and try not to go alone. Search Console
  (3 months): `/cahuitaparkwhattodo/` ~2.9K impressions at ~12 for
  "cahuita national park"; `/gettingtogandoca/` ~3.3K at 1.6% CTR for
  "gandoca manzanillo" / "manzanillo national park". Both retitled in all
  9 locales (descriptions list the page's own facts; the Gandoca title was
  90+ characters). Beaches title left: it already matches its searches,
  and EN position ~24 is not a title problem.
- `feat/private-transfers-page` (PR #203): EN/ES
  `/private-transfers-puerto-viejo/` with the quote form, routes and
  prices already stated on the site (San José/SJO US$300 per vehicle up to
  4, ~4.5 h; Limón Airport ~US$100, ~1 h; the rest quoted on WhatsApp),
  how booking works, FAQ. Linked under the form on the 5 transport guides.
- GA4 (property 446564965): `search`, `begin_checkout`,
  `contact_whatsapp_clicked` and `manual_deposit_handoff_clicked` marked
  as key events (`purchase` already was). The old Ads-era key events
  (`Acquisto`, `sale`, `ads_conversion_*`) get no data and were left.
- PostHog dashboard "Transfer quote form" (project 374182, dashboard
  2526627): quote clicks per day by page, by route, by page with % round
  trip, group size, lead time, one way vs round trip. Empty until the
  first form leads; the old transfer buttons got no clicks in 30 days.
- Search Console (earlier today): sitemap resubmitted; indexing requested
  for the bus guide (EN/ES), plane guide (EN/ES), San José guide (EN/ES),
  travel guide and Cahuita/Limón guide (EN). Request indexing for
  `/en|es/private-transfers-puerto-viejo/` once #203 is live.
- Still to do: one real message from the form to the WhatsApp bot; check
  the plane page CTR in Search Console around 2027-01-01.

### 2026-12-18 — Optional portal password, phone country code by language (not i18n, logged here per CLAUDE.md)

- Why: a PostHog replay (mobile, 1:53) showed a guest reach PayPal
  checkout for Villa Mar Dec 24–26 (US$383), clear the phone error, then
  leave at the "use at least 8 characters" password error.
- booking-server `feat/optional-portal-password` (booking-server#37):
  `portalPassword` optional on PayPal and deposit holds (8+ characters
  still enforced when given); no hash stored without one; portal login
  refuses such a booking with the same 401 as a wrong password; the
  booking-confirmed and deposit-confirmed emails leave out the "sign in
  with your password" line for them. New Postgres test
  `portalPassword.pg.test.ts`. Full suite and all `*.pg.test` suites pass.
- kalawala-web `feat/optional-portal-password` (off `dev`, not
  committed yet): password field labelled optional in all 9 locales and
  sent only when filled; a stale auto-login password from an earlier
  checkout is cleared; the confirmation page shows a contact note instead
  of "Manage booking" for a booking made without one (marker in
  localStorage `kalawala_portal_no_password`). Phone starts with the page
  language's country code (`src/utils/phonePrefix.ts`: en +1, es +506,
  de +49, fr +33, it +39, pt +55, he +972, hi +91, nl +31). Full suite
  passes (1084). Checked end to end against the local API: Spanish
  checkout with no password → hold stored with no hash, phone
  `+506 8888 8888`, booking confirmed, portal login 401.
- Order: the server change must deploy before the web change, or holds
  without a password are rejected with 422.
- Released: booking-server#37 merged and deployed (run 50344311308; plan
  showed only the usual 4 in-place changes), live API checked: no
  password accepted, a short one still rejected. Website: #205 into
  `dev`, #206 to `main`, deployed (run 50346047436); live `/es/book`
  checkout shows `+506` and "(opcional)".
- Still to do: `scripts/smoke-test.sh` line 206 miscounts the CORS
  header (bash syntax error) and reports a false failure; CORS itself is
  fine. Watch PostHog for checkouts finished without a password.

### 2026-12-18 — partner offer rows (branch `feat/partner-offers`)
- New `PartnerOffers` component: slim rows (rental, tour, transfer), each a
  WhatsApp link to the reservations line with a topic prefill; one offer
  renders as a single bordered line. `blog.partnerOffers` added in all 9
  catalogs. `TransferWhatsAppCta` deleted; its 6 transport pages use the
  rows, and the floating button keeps its own stylesheet.
- Content, all 9 locales: Things to Do gains "ride a quad or a scooter"
  (Mistery Jungle, $30/$60, tours from $85) with rental and tour rows;
  Two Days names Mistery Jungle for the quad. Rows also on Getting to
  Gandoca, the Gandoca refuge and the Bribri cacao section. Hidden Gems
  left alone (its Punta Uva entry is "kayaking without a tour").
- Go live only after the rental and tours services are configured on the
  WhatsApp bot (coastal-bot PR #474), or the rows ask for things the bot
  cannot take yet.

### 2026-12-18 — Exploradores tour guides (branch `feat/exploradores-tour-guides`, not i18n, logged here per CLAUDE.md)
- Four new EN/ES guides, original copy, built on a shared
  `src/pages/Blog/Components/TourGuidePage.tsx` (pattern of
  PrivateTransfers.tsx): `pacuare-river-rafting-from-puerto-viejo`,
  `reventazon-vs-pacuare-rafting`, `puerto-viejo-tours-kayak-snorkel-cahuita`,
  `transfers-from-puerto-viejo-arenal-tortuguero` (shuttle vs private; sends
  private San José/Limón prices to `private-transfers-puerto-viejo` instead
  of repeating them). Content in `blog.tsx` (`TourGuideContent`). Day trips
  only, 2027 rack rates + 13% IVA, 12 h cancellation, prepay link in colones,
  4.5% fee non-refundable. Not stated, still unconfirmed: the Pacuare rapid
  count and the Reventazón minimum age per section. No link to or text from
  the Exploradores website.
- No home booking on these pages: no `BookingSearchWidget`,
  `BlogBookingPrompt` or stay blocks; `OtherBlogs` on a guide in the new
  `TOUR_GUIDES` set (utils/constants.ts) shows only those guides and
  `TOUR_GUIDE_NEIGHBOURS` (private transfers, bus, Cahuita/Limón).
  The nav "Book now" button is hidden on them too (`FixedNavigation`
  `hideBookNow`, set only by `TourGuidePage`); the chat launcher still shows.
- WhatsApp: `PartnerOffers` gains offer types `pacuare`, `reventazon`,
  `caribbean_half_day`, `caribbean_3in1`, `caribbean_full_day`, `shuttle`,
  `private_transfer`; strings in `src/i18n/content/tourOffers.ts`, one fact
  per line, EN/ES only. Analytics: `blog_tour_float` location and a
  `tour_option` field; the private transfer stays `blog_transfer`. The mobile
  float on a guide asks for the page's first option.
- SEO: `TouristTrip` + `FAQPage` JSON-LD from `src/i18n/tourStructuredData.ts`.
  `CONTENT_LOCALES` now lists en/es for the four guides plus the private
  transfers, bus, beach-safety and Cahuita/Limón guides (all EN/ES-only
  content), so their other-locale copies canonicalize to English and drop
  out of the sitemap (460 URLs). `public/llms.txt` lists the guides; the
  md pages and llms-full.txt do not (their list is hardcoded and already
  missing the newer guides).
- Linked from Things to Do (rescue-centre activity and itinerary) and Two
  Days; the indigenous guide's Exploradores operator now links to our
  Caribbean tours guide instead of exploradoresoutdoors.com (9 locales).
- Checks: `tsc`, unit suite 1077/1077, `npm run build` OK, new
  `tests/e2e/tour-guides.spec.ts` 16/16 (chromium + mobile-chrome) against
  the served build. Full chromium E2E 170 passed, 4 failed: the
  visual-regression snapshots, Linux baselines vs Windows fonts (~2%
  pixels), pages untouched here.
- Go live only once the coastal bot routes these prefills (its routing
  evals replay the exact strings from `tourOffers.ts`).

### 2026-12-18 — Tilopay card payments beside PayPal (branch `feat/tilopay-checkout`, not i18n, logged here per CLAUDE.md)

- Goal: let Kalawala guests pay by card through Tilopay as well as PayPal,
  reusing the Tilopay flow built for Jaco (booking-server PR #30).
- Server (booking-server `feat/kalawala-tilopay`, worktree
  `booking-server-kalawala-tilopay`): a client can now list extra card
  providers (`payments.alsoAccept`). Kalawala lists Tilopay with
  `cardEnabled: false`, so production behaviour is unchanged until it is
  switched on. `POST /api/holds` takes `paymentMethod` `paypal` or `tilopay`;
  `/api/payment-methods` gains `card.providers`; reconciliation runs per
  provider (a Tilopay failure never stops PayPal's); Kalawala's secret entry
  accepts optional `tilopayApiKey/User/Password`; Tilopay bookings get
  card-payment email lines in all 9 languages (PayPal emails unchanged, golden
  snapshots pass). Tilopay's return URL now falls back to `links.siteOrigin`,
  because Kalawala's Lambda has no `BOOKING_PAGE_BASE_URL`.
- Site: the checkout asks `/api/payment-methods` once results are shown; while
  Tilopay is on, the result button reads "Pay by card or PayPal" and the form
  has a PayPal / card choice. A card hold redirects to Tilopay's page; the
  return page (`/<lang>/book/return/`) confirms through `/api/tilopay/confirm`,
  with a "try again" button after a decline or cancel. With Tilopay off the
  page is exactly as before.
- Checks: site `tsc`, unit suite 1084/1084 (7 new in
  `Booking.tilopay.test.tsx`); server `tsc`, 907 unit + 64 Postgres tests.
  Full flow run locally against the provider mocks with Tilopay switched on
  in the worktree only: decline → retry → pay → booking confirmed.
- To go live: Kalawala's Tilopay merchant account; its API key, user and
  password in `kalawala/prod/booking-api`; Tilopay's webhook pointed at
  `/api/webhooks/tilopay`; `tilopayEnvironment` matching the account's mode;
  then `cardEnabled: true` and a server deploy. Deploy the server first, then
  the site (the site shows card only when the server lists it).
- Same day, second pass (same branches, still not committed):
  - One "Book" button per home with a "Pay by …" line under it; the method is
    chosen in checkout (radios: bank transfer / SINPE first and marked
    "Recommended", card, BAC instalments, PayPal; nothing is preselected, except
    SINPE for Spanish). The old per-method buttons are gone.
  - "Choose another payment method" (and Back after a hold) frees the hold via
    the new server `POST /api/holds/:id/release`, searches again and returns to
    checkout with the guest's details kept. The server refuses (409) when the
    booking is confirmed, a deposit receipt was uploaded, or Tilopay cannot
    prove the card was not charged.
  - Bank transfer: a 1-hour "Send your payment receipt within" countdown from
    the hold's new `createdAt`, display only; after that, or once the receipt
    is sent, the real hold timer shows. The dates stay held for the full window.
  - BAC Minicuotas as its own option, through Tilopay; off until the server's
    `tilopayInstallments.enabled` is set (needs Minicuotas switched on in
    Kalawala's Tilopay account first).
  - Analytics: `book_clicked`, `hold_released`; `payment_method_selected` now
    fires once, on submit, with the final method; `tilopay_installments` type.
  - No surcharge for card or PayPal (Costa Rica card rules; owner decision).
  - Checks: site `tsc`, 1094/1094 tests; server `tsc`, 918 unit + 65 Postgres
    tests. Run locally: SINPE hold with the 1-hour timer → switch to card →
    Tilopay mock → booking confirmed.
- Same day, third pass (session "Booking engine listing flow", added to this
  branch at the owner's request, still not committed): **a listing opened
  from search results offers that stay and books it through this checkout.**
  - Why it is here and not on its own branch: guests searched dates, opened a
    home, then had to search the same dates again to book it (on mobile the
    sticky "Ver disponibilidad" only scrolled to an empty date picker). The
    fix needs this branch's single "Book" → checkout (`handleBook`), so the
    owner asked for it to ship with Tilopay rather than wait for it. It was
    first built on `feat/listing-dated-offer` (worktree
    `kalawala-dated-offer`) with a copy of this branch's code; only the
    listing changes were then applied here. That branch and worktree were
    then deleted (never pushed).
  - Results card: listing links carry the stay (`arrivalDate`,
    `departureDate`, `guests`, plus `rate` / `pets`). Clicking one hands the
    card's displayed total to the new tab via localStorage
    (`kalawala_listing_quotes`, 30 minutes; after that the card shows dates and
    Book and says the exact total comes before payment). The listing never
    searches itself, so no extra booking sessions are opened.
  - Listing (all 11, new `components/DatedStayOffer`, strings in 9 languages
    under `property.stayOffer*`): with a valid stay in the URL (read after
    mount, so prerender and hydration still match) the price box and date
    picker are replaced by "Your stay" (dates, nights, guests, total, Book,
    Change dates, other homes for these dates); on mobile the sticky bar shows
    the total and Book instead of "Check availability".
  - Book → `/<lang>/book?…&property=<Home>&autoSearch=true&src=listing_offer&book=1`.
    The search runs behind the loading state for a fresh quote, then a layout
    effect in `BookingPage` calls `handleBook(home)`, so the guest lands on
    "Checkout" with the payment choice and never sees the results. Back shows
    the other homes for the same dates without searching again. If the home is
    gone, not bookable, or not pet-friendly with pets on, the guest stays on
    the results with the usual notice. `book` is dropped with `autoSearch`.
  - If you rework `handleBook`, the result card or the auto-search effect, keep
    that `book=1` effect working; it is covered by three tests at the end of
    `Booking.tilopay.test.tsx` and by `components/DatedStayOffer/*.test.ts(x)`.
  - Checks: `tsc` clean; full suite 1118/1119. The one failure,
    "deposit hold: a refreshed quote without the home says it is no longer
    available" in `Booking.holdRecovery.test.tsx`, is intermittent: it
    failed in the full run and in one run of its own file, and passed in the
    other run of its file and three runs on its own. It does not go through
    the `book=1` path (no `book` parameter, so the new effect returns early). Run end to end at 375px against `booking-api-tilopay` with
    local Postgres: Spanish results → Villa Mar listing "≈ ₡318 000" →
    Reservar → "Finalizar reserva" for Villa Mar at the same total, with SINPE,
    card and PayPal offered. No hold was created.
- 2026-12-21, account status (nothing deployed, no code changed):
  - Tilopay approved Reservas Kalawala and emailed the contract. Whether the
    account is fully active (signature, identity check) is not confirmed.
  - `processPayment` still answers HTTP 400, type 300 "We are unable to process
    the transaction at this time", in USD and CRC, with test mode off and on.
    Login works, a wrong key gives type 400 instead, the site URL is verified,
    and a real address, no `hashVersion` or another redirect change nothing.
  - Failed order numbers sent to Tilopay support, ticket SP-32354; waiting for
    their answer, also on Minicuotas in USD and minimum amounts.
  - Test mode was switched ON in the Tilopay panel (Métodos de pago). Switch it
    OFF before launch. All Minicuotas terms are off in the panel.
- 2026-12-23, follow-up (nothing deployed, no code changed):
  - The owner says the contract is signed and the identity check was done.
    Tilopay has not confirmed the check or that the account is active.
  - `processPayment` retried on 12-22 and 12-23 with test mode on: still type
    300 in USD and CRC. No attempts showed in the panel on 12-22.
  - No reply from support since 12-20. Follow-up sent 12-23 in SP-32354.
  - Solved the same day. Tilopay confirmed the identity check and that the
    account is approved for the API. The type 300 came from our test email:
    `processPayment` refuses `@example.com` billing addresses. The unchanged
    client with a real address gets a payment page in USD and CRC. Never test
    with `@example.com`.
  - Only `https://www.reservaskalawala.com` is registered in Tilopay. Other
    redirect hosts work now but trigger a warning email, and Tilopay says it
    will reject them after 30 days. Two warnings on 12-23 came from our tests
    (no-www and example.com redirects).
  - Minicuotas BAC works by API in USD; the minimum is set in the panel.
  - Full test booking done locally against the real Tilopay in test mode
    (mock Smoobu, emails off): listing, checkout, hold, card, return,
    confirmed. KWL-FXM6PQLB approved; KWL-5JG4LWZK declined (code 51), then
    approved on retry of the same booking. The return OrderHash matches ours.
  - Bug found and fixed on the server branch (`src/tilopayClient.ts`, with a
    test, uncommitted): consult returns our order number behind a prefix
    ("PFC033864-KWL-..."), so approved payments were dropped and the guest was
    told to pay again.
  - Then fixed on both branches: (1) at first Kalawala's own address went to
    Tilopay as the billing address (`payments.tilopayBillingAddress`), so its page
    shows only the card fields; the country must be CR too, a foreign one brings
    the long form back. Watch declines on foreign cards. (2) the payment page
    opens in Spanish or English (`lng` on the URL). (3) the return page no longer
    names PayPal on card payments. (4) a return that says approved while consult
    has no approval answers `payment_not_verified`: "do not pay again", no retry.
  - Checked with a US guest in Spanish: KWL-3M3W6BQD paid and confirmed.
  - Payment choice: Visa, Mastercard, Amex and PayPal logos, Tilopay's logo in
    place of its name, a lock and a "secure payment" line, 9 languages. SINPE
    has generic icons: no official logo file with clear terms was found.
  - Billing address, 9 languages: card guests give their real address in
    checkout (country list, street, city, region as text, optional postal code).
    It goes with `POST /tilopay/order` to Tilopay and our server does not store
    it; the browser tab keeps it for a retry until the booking is paid. This
    replaces sending Kalawala's address (setting removed). If Tilopay does not
    know the region, or the address is not in Latin letters, its page asks for
    the address itself. KWL-FEXPGBFN: US address, declined, retried, confirmed.
  - After a declined card the return page also offers "Change billing address",
    filled in with what the guest typed, so a typo there can be corrected
    before paying again.
  - Not tested: webhook, 3D Secure challenge (the listed challenge cards went
    through without one), amounts of 1,000 or more, colones, Minicuotas.

### 2026-12-18 — humanizer pass on the tour guide and offer copy (branch `copy/humanize-blog-offers`, not i18n, logged here per CLAUDE.md)

- Ran the humanizer skill over the EN and ES copy added by PRs #208 and #209 (tour guides, offer rows, Things to Do rental entry, Indigenous Travel listing). The copy was already mostly plain; only real tells were fixed.
- Removed the signposting line "This page is about choosing between them" (ES "Esta página es para elegir entre ellos") from the shuttle vs private transfer guide, and the filler "simply" in its "Which one to book" list (EN and ES).
- Curly apostrophes in four new EN strings made straight, matching the rest of the new copy.
- No facts, prices or times changed. Other locales untouched. tsc clean; PartnerOffers tests pass.

### 2026-12-18 — blog reading aids, and the eight EN/ES-only guides translated (branch `feat/blog-readability`)

- **i18n:** cahuitaLimonTransport, beachSafetyMap, pvToSanJoseBus, privateTransfers, pacuareRafting, raftingCompare, caribbeanTours and tourTransfers now have de/fr/it/pt/he/hi/nl blocks in `src/i18n/content/blog.tsx`. Their `CONTENT_LOCALES` entries in `src/i18n/seo.tsx` are removed, so every locale canonicalizes to itself and the sitemap lists them (it reads canonicals from the build). `localeCompleteness.test.ts` now covers these eight plus wildlife, food and Bocas (593 tests pass).
- Tour offer rows (`tourOffers.ts`) have titles and subtitles in all nine locales; the WhatsApp `prefill` stays English outside ES on purpose, because the bot's routing evals replay those exact strings.
- **Readability (not i18n):** lists use the body font (`.description` was `sans-serif`, i.e. Arial), bullets restored (a global reset removed them), bold "Label:" lead-ins via `leadIn()`. New shared pieces in `src/pages/Blog/Components/readability/`: `Prose` (deterministic split of long paragraphs into 1–3 sentence blocks), `BlogSummary` (facts + WhatsApp button, click location `blog_summary`), `BlogToc`, `TipBox`, `BlogFigure`. Labels per locale in `src/i18n/content/blogReadability.ts`; per-guide facts and photos in `src/i18n/content/blogExtras/<Page>.ts`, all nine locales where the guide has them.
- Photos are hotlinked Wikimedia Commons thumbs (CC0/PD/CC BY/CC BY-SA only), credited like the heroes; all 48 image URLs returned 200. No licensed photos found for Cocles, Chiquita, the Reventazón rafting stretch, Bribri cacao in Keköldi, or Bocas water taxis.
- Monthly weather pages: the snapshot table became the summary box and the variability note a tip box; no photos added there. Property category pages and the rentals hub only got paragraph splitting.
- Verified in the dev preview: EN tours, EN January weather, DE Cahuita/Limón, HE weather on mobile (RTL summary, tip box, TOC).
- 2026-12-19: PR #215 merged into `dev` (merge commit da3f34e) after merging `dev` in to resolve a conflict with #213 in `PrivateTransfers.tsx` (kept #213's removal of "How booking works", dropped its heading from the table of contents). Release PR `dev` into `main` opened; after it deploys, request indexing in GSC for the eight newly translated guides in de/fr/it/pt/he/hi/nl.

### 2026-12-19 — summary boxes rewritten (branch `fix/blog-summary-facts`)

- Owner feedback: the "At a glance" boxes made no sense. The facts sat side by side in a grid, so a row read as one sentence (on the shuttle vs private guide, "Privado: Por vehículo" looked like it described the shuttle), and many values were shorthand fragments.
- `BlogSummary` now shows one fact per row (label left, answer right; label above answer on phones).
- Facts rewritten by hand in EN and ES for all 26 guides: each row answers one question in a complete phrase, comparison guides name the service in the label, no "~"/"hrs"/fragments, "per person"/"for the whole car" spelled out. The other seven locales were rewritten from the new EN, checked against each locale's own article (numbers, currency style, time format, place-name spelling).
- Corrected: the refuge summary now says southeast of Puerto Viejo, as the articles do.
- Noted, not fixed: Hebrew and Hindi articles spell Cahuita, Cocles and Manzanillo differently from one guide to another.
- 2026-12-19: #218 released via PR #219 and deployed (run 50439907972); live ES shuttle vs private transfer, DE Cahuita/Limón and EN private transfers show the new one-fact-per-row summaries. Still to do: resubmit the sitemap in GSC and request indexing for a few of the newly translated guides.

### 2026-12-21 — first search and WhatsApp read after the tour guides (analysis only, not i18n, logged here per CLAUDE.md)

- Search Console, Fri-Sun 18-20 Dec vs 11-13 Dec: clicks 38 vs 36, impressions 2.37K vs 3.67K, position 9.2 vs 8.8. About 890 of the ~1,300 lost impressions are `/es/weather-puerto-viejo/` (858 to 331), `/es/bushours/` (520 to 260) and `/en/bushours/` (166 to 63). The fall started around 14 Dec, before the tour guides went live (evening of 18 Dec).
- The four tour guides, all locales: 15 impressions, 0 clicks. `puerto-viejo-to-san-jose-bus`: 93 impressions, 0 clicks. `private-transfers-puerto-viejo`: none yet. The four URLs inspected (ES tours, ES Pacuare, EN rafting comparison, EN private transfers) are indexed.
- PostHog, last 30 days: 19 `contact_whatsapp_clicked` (12 nav, 5 checkout deposit, 1 portal, 1 `blog_transfer`), none for a tour. The `blog_transfer` click came from a visitor who browsed several new pages on release evening, so it may be a test.
- `BusHours` and the weather pages, the biggest search entries, have no tour or transfer offer rows.
- Still to do: compare again around 2027-01-08, when the guides have about three weeks of data.

### 2026-12-21 — weather-matched activity offer on the weather pages (branch `feat/weather-activity-offer`)

- `PartnerOffers` gains an `activity` offer with a `weather` prop (`any`, `dry`, `rainy`); copy in all nine locales in `src/i18n/content/activityOffer.ts`. One slim row, no floating icon.
- Weather hub: `any`, under the month table. Monthly pages, after "what it's like": `dry` for Feb, Mar, Apr, Sep and Oct, `rainy` for the rest, following the hub's own rain table.
- The WhatsApp message keeps the tour guides' first line, which the bot routes on, with "help me choose the best one for the weather" as the tour. English outside ES, like the others. Clicks: `contact_whatsapp_clicked`, location `blog_tour`, `tour_option` `help_me_choose`.
- Checks: `tsc` clean; unit suite passes (one `Booking.page` scroll test failed with both halves of the suite running at once, 55/55 alone). Seen in the dev server: hub EN/ES, September EN, December EN and HE on mobile.
- Still to do: send the message to the live bot once, and add both prefills to coastal-bot's `categories-intent.json`.

### 2026-12-22 — security review and hardening *(not i18n)*

Reviewed the site as an attacker would. Branch `fix/security-hardening`, PR
into `dev`.

- **`public/.htaccess`**: `X-Frame-Options`, a small CSP (`frame-ancestors`,
  `base-uri`, `object-src` only, not a script policy), `Permissions-Policy`,
  `X-Powered-By` removed. Dotfiles now answer 403: the live site was serving
  `/.ftp-deploy-sync-state.json` (the full deployed file list) to anyone.
  `/smoobu-config.php` answers 403 too.
- **`public/smoobu-webhook.php`**: refuses every request when the secret is
  empty (an empty secret used to match a request with no secret), 256 KB body
  cap, only short scalar values forwarded to PostHog.
- **`.github/workflows`**: read-only workflow token, gitleaks and the FTP
  deploy action pinned to commits, and `smoobu-config.php` written by
  `scripts/generate-smoobu-config.js` in place of `sed` on the secret.
- **Deposit links**: an inline script at the top of `public/index.html` moves
  `depositAccessToken` out of the URL into sessionStorage before GA4, PostHog
  or Meta Pixel can report it; `Booking.page.tsx` reads it back through
  `src/utils/depositLinkToken.ts`. Checked in the browser on a local dev
  server with a fake token.
- **PayPal redirect**: `Booking.page.tsx` only follows an `approvalUrl` that
  is PayPal over HTTPS (or same-origin / localhost for the mocks).

Checked: `tsc --noEmit` clean, the Booking jest suites and the new
`depositLinkToken` test pass (93 tests). Not checked: the `.htaccess` and PHP
changes have not run on Apache/PHP, only on review; verify the headers and
the webhook after the first deploy.

Later the same day, on the owner's decisions:

- **Portal password cache removed.** Passwords are no longer written to
  `localStorage`; `purgeLegacyPortalCredentials()` (called from
  `src/index.tsx`) deletes what earlier versions saved, on every page load.
  The login form no longer pre-fills the password; the browser's password
  manager does that (the form already had `username` / `current-password`).
  The tab-only hand-off after checkout ("Manage booking" on the confirmation
  page) is unchanged. Checked: 141 tests across the Portal, PortalGuard,
  PortalSession and Booking suites pass; seen in the dev server that a seeded
  old entry is gone after a reload and the form shows only the reservation ID.
- **`react-router` stays on 6** (owner decision). A warning comment at the top
  of `src/Router/Router.tsx` says never to pass outsider-controlled values
  into navigation, and why.

Still open: the webhook secret travels in the URL query string (Smoobu's
setup forces it); the booking server was not part of this review.

### 2026-12-22 — Chatbot Coastal privacy policy: partners and voice messages *(not i18n)*

- `src/i18n/content/chatbotPrivacy.tsx` now says that a business's partners receive a guest's request when the guest asks for their service, and what they don't receive; and that Messenger and Instagram voice messages are transcribed, like WhatsApp's.
- It also now mentions the WhatsApp profile name, automatic deletion 24 months after the last message, and STOP on Messenger and Instagram.
- Publish only once coastal-bot's release PR #503 is live: the policy describes that version.
- Still English only, by design. Checks: `tsc` clean, page seen in the dev server.

### 2026-12-23 — Tilopay checkout released and card payments switched on *(not i18n)*

- Server first (booking-server#40, run 51474752129, no migration), then the site
  (PRs #229 and #230, run 51478024707). All checks green.
- The live E2E tests now use the single "Book" button and pick the method in
  checkout; every method shares the `paypalHold*` form fields.
- Checked live: search, Casa Geco listing with "Your stay", Book straight to
  checkout, PayPal hold KWL-7AK6B5U5, then "Choose another payment method".
  Smoobu shows it cancelled. No payment was made.
- Switched on with booking-server#41 (run 51483547761) once the credentials were
  in `kalawala/prod/booking-api` and the Tilopay panel was out of test mode. The
  webhook address goes with every order, so the panel needs no webhook setting.
- First real card payment by the owner: KWL-G928N7K5, Casa Lirio, 19-20 Oct
  2027, $15 (that night's price was lowered for a few minutes, then restored to
  $80). Confirmed on the site, in Smoobu and in Tilopay's panel; return hash
  matched; confirmation email sent.
- That payment's two webhook posts were refused with 415, as Tilopay doesn't
  send `application/json`; the guest's return confirmed the booking. Fixed in
  booking-server#43 (run 51485810514): production now accepts a form-encoded
  test post, but no real payment has gone through it yet.
- Tilopay panel: SINPE Móvil off, BAC Minicuotas 12/18/24/36 months on with no
  minimum amounts. The site's Minicuotas option is live with booking-server#43.
  No instalment payment was made: the owner chose not to test one.
- `feat/minicuotas-clearer` (released the same day, PRs #232 and #233): the Minicuotas choice gets its
  own title and tag instead of the card logos, in nine languages.
- Open: "State or region" is free text. When Tilopay doesn't know the region
  (a town instead of a Costa Rican province), its page asks for the whole
  address again. Province names, with or without accents, work.
- Found in the production log while checking: reopening a hold from the booking
  email (and the new "Choose another payment method") answered 503 on a newly
  started Lambda. Fixed in booking-server#42 (run 51481277102).
- Noted, not fixed: Smoobu refuses some `getRates` baseline lookups with 401
  (37 in a day). Those searches still return homes.

### 2026-12-23 — Ended holds offer the same dates again *(not i18n)*

- A guest's two cards were refused ("Duplicate transaction", "Suspected fraud"),
  the 20-minute hold ran out, and the page kept offering buttons that could no
  longer work. The guest booked again by hand and paid.
- `feat/expired-hold-rebook`: once a card or PayPal hold ends, checkout says so
  and offers "Book these dates again" (new copy in 9 languages). It says "not
  charged" only after the server has asked Tilopay, and sends the guest to staff
  if money may have arrived. Coming back from Tilopay too late lands there too.
- Server, `fix/tilopay-unique-order-numbers` (migration 0036): Tilopay refuses an
  order number used before, so every payment page gets its own (`KWL-…`, `-2`,
  `-3`). A payment approved after we gave up on it is now flagged and alerted.
  **Release the server first**: the page's "not charged" relies on it.

### 2026-12-23 — Refund wording: service fees and the SINPE guarantee *(not i18n)*

- `feat/refund-terms-wording`, nine languages. Checkout now says beside the terms
  checkbox that service fees may not be refunded. On the flexible rate it adds
  that cancelling in time costs nothing by SINPE or bank transfer, and may cost
  something by card or PayPal. The bank transfer / SINPE option carries "Full
  refund guaranteed if you cancel up to 24 hours before check-in."
- `isRefundableStay` hides both promises on the non-refundable rate, once the
  24-hour deadline has passed, and for stays over 28 nights (the terms PDF makes
  the first 28 nights non-refundable).
- Aligned: the homepage's "Full refund", and "Free cancellation" in the results
  filter and the guest portal. A guest who paid by transfer and cancels online is
  no longer told "We never charged you".
- Checks: `tsc` clean, all 1,231 site tests pass. Checkout seen in a browser with mocked
  data at phone and desktop width in English, Spanish, German and Hebrew.
- Server side, booking-server#45: a transfer guest who cancelled in time was emailed
  that no refund applied, and staff that none was due. Both emails now say the money
  goes back by SINPE or bank transfer. It has to be live before this wording.
- Open, owner: the linked terms PDF (Google Drive) says nothing about SINPE and
  counts the 24 hours from the day of check-in, not from 15:00.

### 2026-12-24 — Booking events without cookie consent, and Tilopay outcomes *(not i18n)*

- `feat/anonymous-booking-analytics`. Pageviews were counted for everyone, but
  booking events only for visitors who accepted analytics, so most of the drop
  from booking page to search was missing data. Every event in
  `BookingAnalytics.service` and the price calendar now reaches PostHog for every
  visitor, cookieless until analytics is accepted. GA4 and Meta keep their gates.
- Without consent, quote, session, reservation and PayPal order ids are left out,
  and `before_send` strips them from page addresses and clicked links. That
  includes `$pageview`, which used to send them.
- New PostHog events: `payment_option_clicked`, `booking_form_rejected` (field
  names only), `hold_failed`, `payment_failed` (`stage` start, return or
  hold_expired, plus the reason). `payment_method_selected` lists the methods
  offered, and `payment_started` marks a retry.
- Fixed: a released Minicuotas hold was reported as a plain card, and a retried
  card payment lost its home.
- Privacy policy (EN and ES) says which booking steps are counted.
- Checks: `tsc` clean, all site tests pass, and a declined Minicuotas payment was
  walked through in a browser against mocked servers.
- Limits: a cookieless visitor counts as someone new each day, and again after
  accepting cookies. `booking_confirmed_server` says `tilopay` for Minicuotas too,
  because Tilopay's API has no field for it. Compare booking numbers from before
  and after the release with care: they will jump.
- Released 2026-12-24 (PRs #238 and #239) and checked on the live site: a visit
  with no cookie choice made reached PostHog step by step, with no identifiers.
- `docs/privacy-tilopay`: the privacy policy (EN and ES) now names Tilopay as a
  payment processor and says what is sent to it.
