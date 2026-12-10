# CleanOcean – Volunteering Platform

CleanOcean is a **frontend-only** React demonstration for discovering and
suggesting ocean, river, lake, and beach cleanup events and sharing cleanup
experiences. It promotes community-driven environmental action; it does **not**
provide a backend, verified event listings, volunteer registration, production
authentication, payments, or external uploads.

## Original project and attribution

- **Original repository:** [`Mizbanausheen/Volunteering-platform`](https://github.com/Mizbanausheen/Volunteering-platform)
- **Original project / team attribution:** **Mizba Nausheen**, repository owner
  **Mizbanausheen**, and the original CleanOcean contributors. The original
  repository's initial commit records `Mizba Nausheen` as its author.
- **Original application name:** CleanOcean; original npm package name:
  `clean-ocean-frontend`.
- Original components, pages, routes, styles, public assets, and app assets are
  preserved. In particular, `src/assets/{cleanriver,ocean,river,river1,river3}.jpg`
  and `public/{favicon.ico,logo192.png,logo512.png}` remain byte-for-byte
  copies of the originals. The `src/logo.svg` asset is also retained.
- An unrelated personal internship PDF in `src/assets` was **not** copied.
  `desktop.ini`, `.git`, `node_modules`, generated `build` output, `dist`, test
  coverage, and caches are not project source. No secrets were added.
- **No separate `LICENSE` or `LICENCE` file was present in the original
  repository**, so none has been invented here. That absence is not a claim
  that no copyright or other licensing applies. Any intent to redistribute
  should first clarify licensing with the original team.

This cleaned version keeps the original intent, components, routes, and assets;
it corrects defects rather than replacing the app with a different product.

## Requirements and quick start

Use a current Node.js LTS release supported by React Scripts 5 and
React Router 7 (Node 20+; verification for this cleaned version used Node
22.15.0). No backend service, database, API key, environment secret, or
`.env` file is required.

```bash
npm install
npm start
```

Open the local address printed by Create React App (normally
<http://localhost:3000>).

### Production build

```bash
npm run build
```

The production bundle is written to `build/`, not `dist/`. Serve that directory
with any static web server. Client-side routes require the server to fall back
to `index.html`. Build output should not be committed.

### Tests

```bash
CI=true npm test -- --watchAll=false
```

PowerShell equivalent:

```powershell
$env:CI = "true"
npm test -- --watchAll=false
Remove-Item Env:CI
```

The test suite uses Jest through React Scripts, React Testing Library, and
`jest-dom`. `CI=true` disables watch mode; `--watchAll=false` is also passed
explicitly.

### Complete local verification

```bash
npm install
npm run build
CI=true npm test -- --watchAll=false
```

The original `App.test.js` CRA template test (which looked for “Learn React”)
was replaced with a smoke test for the actual CleanOcean home page and Report
Pollution action. Added tests cover:

- pure progress calculation: zero totals, malformed values, `NaN`, negative
  values, clamping to 0–100, and numeric-safe rendering inputs;
- event-id generation: empty lists, gaps, duplicates, numeric/string ids,
  malformed entries, repeated additions, and no collisions;
- safe JSON parsing; SHA-256 known vectors; password hashing; registration
  fields; no plaintext-password persistence; async register/login/logout;
  invalid data; malformed localStorage; legacy plaintext removal; and session
  cleanup;
- `SuggestEvent` async `FileReader`, real data-URL image previews, complete
  submission, time, event defaults, zero volunteers, and no invented stats;
- `ShareExperience` local sharing, media rendering, object-URL creation, and
  revocation on unmount (including unsubmitted media);
- original `App` smoke rendering.

## Implemented features

### Home (`/`)

- Original CleanOcean hero, cleanup photography, How It Works cards, mission
  section, footer layout, and accurate implemented-feature summaries.
- **Report Pollution** navigates to **Suggest Event**. It does not claim a
  pollution-reporting backend. The accompanying copy clarifies that Report
  Pollution currently helps start a cleanup suggestion, not file a verified
  pollution report.
- No invented visitor counts, volunteer counts, trash totals, event totals,
  contact details, verified impact figures, social links, or external URLs.
  Social-media icons are explicitly marked as placeholders, not links.
- Invented statistics and unimplemented claims in the original sample content
  were removed or corrected. Original CleanOcean mission language remains, but
  this README and the UI distinguish local demonstration capabilities from
  real-world verification.

### Events (`/events`, `/event/:id`, `/suggest-event`; login required)

- Browse original **sample** events plus events suggested in the current
  session. Sample events are marked as samples; their details and remote images
  are not verified. No event data is persisted to localStorage or a backend.
- Event fields include `id`, `name`, `date`, `time`, `location`, `description`,
  `image`, `volunteers`, `trashCollected`, `totalTrash`, and optional
  `suggestedBy`. Missing fields render safely.
- Event `id`s are allocated with `nextEventId`, scanning ids currently in use
  and choosing an unused numeric id; they do not depend on `events.length` and
  cannot collide on non-contiguous lists or repeated additions. Caller ids are
  replaced by `addEvent`.
- **Progress:** `calculateProgress(trashCollected, totalTrash)` returns a
  finite percentage clamped from 0 to 100. `NaN`, missing/malformed numbers,
  negative progress, `totalTrash <= 0`, and division-by-zero cases become 0;
  results above 100 are clamped to 100. Displayed numeric values are NaN-safe.
- **Add defaults:** `DEFAULT_EVENT_FIELDS` supplies empty text, zero
  `volunteers`, zero `trashCollected`, zero `totalTrash`, empty image/time, and
  other empty defaults; `addEvent` merges supplied event data and allocates the
  id. `SuggestEvent` starts each form empty and submits `volunteers: 0`,
  `trashCollected: 0`, `totalTrash: 0`, no invented random volunteers, and the
  first real uploaded image as `image`.
- **Suggest Event form:** controlled fields for event `name`, `location`, `date`,
  `time`, `description`, and multiple images; at least one image is required.
  The `time` field accepts a human-readable range such as
  `9:00 AM - 12:00 PM`. Date uses a browser date input.
- **Images:** `readFileAsDataURL` wraps `FileReader.readAsDataURL` in a real
  promise; every selected image is awaited with `Promise.all`; failures are
  reported; read successful files produce `data:` URLs; rendered previews use
  those actual data URLs. Nothing is sent to an external image service. A
  preview is generated only for a file actually read.
- Event details safely match string/numeric route ids, show “Event not found”
  when appropriate, avoid broken default-user images, render optional
  `suggestedBy`, and provide fallbacks. Sample vs session-suggested origin is
  not falsely presented as verified.
- **Not implemented:** actual volunteer registration/joining, capacity,
  contributions, verified attendance, organizer workflows, event editing or
  deletion, persistence, notifications, verified rewards, rankings, teams, or
  pollution-report intake. The original leaderboard layout remains, but no
  invented people, points, badges earned, or verified rankings are shown.
  Badge names on Events are definitions only. **Join Event** opens details; a
  separate Join Event action honestly reports that joining is not implemented.
  **Report Pollution** does not create a verified report.

### Share Experience (`/share-experience`; login required)

- Controlled `name` + `story`, photo/video selection, local rendering of shared
  entries, stable React keys, and reset after submission.
- Submissions require non-blank name and story. Each submission receives an
  in-session id. Entries are prepended in page-session state.
- **Local only:** no entries, files, object URLs, or media are uploaded or
  written to localStorage/sessionStorage or any backend. Data exists only while
  the page remains mounted in the current browser session; reload, navigation
  unmount, or app restart clears it. There is no persistence, verification,
  moderation, public feed, remote sharing, or social-post integration.
- `URL.createObjectURL` is used only for local photo/video previews. Every
  created object URL is tracked; object URLs for shared, pending, submitted, or
  unsubmitted media are revoked with `URL.revokeObjectURL` on unmount. No URL is
  revoked while it is still rendered.

### Authentication (`/login`, `/register`; `AuthContext`)

This is an honestly completed **frontend-only localStorage demo**, not a secure
or production authentication system. There is **no backend**, server-side
identity check, password reset, email verification, OAuth, multi-user account
system, session expiry, CSRF protection, rate limiting, encryption at rest, or
production authorization. `ProtectedRoute` only checks for locally stored
session data; it is not security.

**Registration fields preserved:**

- `name`
- `email`
- `password`
- `phone` (10 digits in current validation)
- `age`
- `address`

`password` is accepted transiently by the form and `register`, but is **not**
stored. Persisted registration data in localStorage key **`registeredUser`**
contains the other fields (currently `name`, `email`, `phone`, `age`, `address`)
and **`passwordHash`**, not `password`. Other supplied fields can be retained;
plaintext `password` is explicitly removed. The current implementation stores a
single registered account record; registering again overwrites it. `age` is
stored as a number after validation.

**Validation:**

- registration requires a name, syntactically valid email, password, phone,
  age, and address;
- password must contain at least 8 characters in this cleaned version;
- phone must contain exactly 10 digits;
- age must be an integer of at least 18; `NaN`, malformed, blank, fractional,
  and too-young values are rejected; `parseInt(... ) < 18`-style `NaN` checks
  are not relied upon;
- login requires syntactically valid email + non-empty password;
- invalid registration/login input returns failure rather than throwing;
- `Register.handleSubmit` awaits `register`, `Login.handleSubmit` awaits
  `login`, `AuthContext.register` is `async`, and `AuthContext.login` is
  `async`.

**Password hashing:** `hashPassword` uses browser **Web Crypto**
`crypto.subtle.digest("SHA-256", ...)` over UTF-8 bytes and returns lowercase
hex. Passwords are not plaintext. **SHA-256 here does not mean production
security.** It is an unsalted, single-pass hash; anyone who can read or modify
localStorage can inspect, remove, replace, or attack stored data; weak passwords
can be guessed; local scripts can read form or in-memory values; and transport,
server verification, secure deployment, and account security are outside this
app. A secure `http(s)`/localhost context may be required for Web Crypto. If
Web Crypto SHA-256 is unavailable, registration/login fail safely; no plaintext
fallback is used. No claim of production-grade security is made.

**Safe parsing and storage:** `safeJsonParse(raw, fallback)` returns the
fallback on malformed/empty/missing JSON and never throws a JSON parse error.
Stored session/registered-user reads use it. Malformed session or registered
user JSON is treated as absent. localStorage reads/writes/removes are guarded;
storage quota, privacy-mode, or unavailable-storage errors do not create a
plaintext fallback. Defensive reads remove any legacy `password` property; a
legacy password-only account cannot be migrated to SHA-256 and must register
again. No real secrets are committed.

**Session:** localStorage key **`user`** contains only session data such as
`{ "email": "..." }`, not a password. Login writes it; logout removes `user`
but does not delete `registeredUser`. Login rejects malformed or
plaintext-password-only legacy records unless `passwordHash` verification
succeeds. Registered passwords are checked by comparing SHA-256 hashes in this
browser, not by sending credentials to a server. Existing session `user` data
is read safely at provider startup.

**Login form:** controlled `email` + `password`; client validation; async
submit; pending state; inline field errors and result message; honest “Invalid
credentials. Please register first.” failure; successful login navigates home.
Registration links use React Router `Link`. No claim of production security is
made. Registration uses validation, async submit, pending state, inline errors,
and navigation to Login on success. Original registration fields remain.
Optional **location:** user-invoked “Detect Location” or initial detection
requests browser geolocation; if granted, coordinates are sent to
`https://nominatim.openstreetmap.org/reverse` for reverse geocoding. Failure
never blocks manual address entry. No location value is stored except the
resulting/entered `address` in `registeredUser`. A “Detect Location” retry no
longer reloads and discards form fields.

## Chatbot (AquaBot)

- Original floating `Chatbot` component and styling are retained on every
  route.
- **Local rule-based responses only**; no external AI/model/backend, generated
  content, verified fact retrieval, or contribution checking. Unknown questions
  receive an honest fallback.
- Knowledge-base keys are lowercase and unique; duplicated `how can i suggest
  an event`, `how can i share my experience`, `how can i check my
  contributions`, `how can i report an event`, `who created cleanocean`, and
  related original duplicates are removed. `how can i report pollution` is
  added; original `how can i report an event` remains. Queries are trimmed and
  lowercased. `hello`, `thank you`, feature-help, environmental-education,
  volunteering, reporting, rewards, updates, schedule, donation, team, and
  unimplemented-feature keys are covered without presenting unimplemented
  features as available.
- Explicitly **not implemented**, and stated as such in relevant responses:
  donation; Create Team; create educational content; rewards; badges earned;
  contributions/points/leaderboard verification; verified recognition or
  gifts; actual volunteer registration/joining; event coordination; team
  invitations/rosters; verified recurring schedule; newsletter; social-media
  integration; verified social-media sharing; standalone articles/curriculum;
  external updates; pollution-report intake; contribution tracking; and other
  unimplemented capabilities. A separate article/video/teaching workflow is
  not added. Share Experience supports only local cleanup-story text plus
  photo/video sharing.
- Original CleanOcean protection/environment-education answers are retained
  where accurate. Facts are phrased as general guidance; app capabilities are
  distinguished from real-world verification. Original source attribution is
  included for “who created CleanOcean.”

## Project structure and routes

```text
CleanOcean/
├── public/                 # original public assets + app metadata
├── src/
│   ├── assets/             # original app images (unrelated personal PDF omitted)
│   ├── components/
│   │   ├── Chatbot.js      # local rule-based AquaBot + styles
│   │   └── Navbar.js       # navigation + logout
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Events.js
│   │   ├── EventDetails.js
│   │   ├── SuggestEvent.js
│   │   └── ShareExperience.js
│   ├── utils/
│   │   ├── authStorage.js   # safe storage, validation, SHA-256, async user building
│   │   ├── eventIds.js      # collision-free ids
│   │   └── eventProgress.js # clamped NaN-safe progress + safe numbers
│   ├── App.js               # original router/layout + routes
│   ├── AuthContext.js       # localStorage demo auth
│   ├── EventContext.js      # sample + session events + addEvent
│   └── ProtectedRoute.js    # client-side route check only
├── package.json
├── package-lock.json
└── README.md
```

**Original routes preserved:**

| Route | Element | Access |
| --- | --- | --- |
| `/` | `Home` | Public |
| `/login` | `Login` | Public |
| `/register` | `Register` | Public |
| `/events` | `Events` | `ProtectedRoute` |
| `/suggest-event` | `SuggestEvent` | `ProtectedRoute` |
| `/share-experience` | `ShareExperience` | `ProtectedRoute` |
| `/event/:id` | `EventDetails` | `ProtectedRoute` |

**Components preserved:** original `Navbar`, `Chatbot`, page components,
`AuthProvider`, `EventProvider`, `ProtectedRoute`, `App`, CSS, router, and app
assets. No original component, route, page, or app asset was removed merely
because it was unused; only the explicitly excluded unrelated personal PDF and
OS file were omitted.

### Technology

- React **19**
- React Scripts / Create React App **5** (`react-scripts@5.0.1`)
- React Router DOM **7** (`react-router-dom@^7.9.4`)
- `react-icons`
- JavaScript / JSX / CSS
- Browser `localStorage`; no backend
- Jest + React Testing Library tests
- Existing `axios`, `web-vitals`, `reportWebVitals`, and test utility
  dependencies retained; no backend API layer was added.

A Jest `moduleNameMapper` entry in `package.json` maps `react-router-dom` and
`react-router/dom` to their installed React Router 7 distributions. This is
**test resolver compatibility for React Scripts 5 + React Router 7**, not an
app feature or runtime rewrite. No dependency versions were changed.

## Sample data and honesty corrections

### Included sample data

Events starts with **three original sample events** (`Dadar beach Cleanup`,
`Kapra Lake Cleanup`, `Musi River cleanup`) from the original repository. They
are labeled as samples, not verified listings. Original event names, locations,
dates, times, numeric fields, and remote image URLs are not independently
verified; some dates are historical relative to later calendar dates and some
images may require internet access. Sample `volunteers`, `trashCollected`, and
`totalTrash` values are demonstration data, not real measured results. Newly
suggested events are session-only and start with zeros; they are not verified
or announced publicly. Share Experience starts empty. Registration/events do
not seed real people or invent random volunteers.

### Corrections made relative to the original

- Fixed the broken/inconsistent CleanOcean heading/logo text; removed mojibake,
  broken placeholders, stray markers, accidental syntax/JSX problems, and
  invalid chatbot structure/content where present; removed duplicate object
  keys; made React keys stable; corrected app/public metadata.
- Original `App.test.js` tested unrelated Create React App output; replaced it
  with an actual app smoke test.
- `addEvent` no longer assigns `id = prev.length + 1`; ids are
  collision-checked. `addEvent` supplies safe event defaults; no `Math.random`
  volunteer count is generated; `SuggestEvent` no longer uses a fake
  `volunteers` count, placeholder trash totals invented by the cleaned version,
  or fake event data; it preserves supplied real inputs. `totalTrash` remains
  zero for a new suggestion unless a real value is supplied programmatically;
  no trash quantity is invented. `trashCollected` and `volunteers` default to
  zero.
- Original `SuggestEvent` callback `FileReader` + `setTimeout` race was replaced
  with awaited `FileReader` promises; actual data URLs are previewed; `images`
  and `image` are populated only after reads succeed; controlled fields reset;
  an event `time` field was added because rendered event details require it;
  `description`, `location`, `name`, `date`, `image`, `time`, and event defaults
  are handled. An image is not shown until it exists.
- Original `Events` `trashCollected / totalTrash` rendering was replaced with
  `calculateProgress`, clamped and NaN-safe; `NaN`, `Infinity`, invalid,
  missing, zero-total, negative, and over-100 cases cannot invalidate progress;
  safe number rendering replaces raw `NaN`; `volunteers` missing/malformed
  values render as zero. Sample vs verified status is explicit; invented
  leaderboard people, points, rewards, contributions, and “Earn More Badges”
  claims were removed. The leaderboard section layout remains with an honest
  no-verified-data message.
- `EventDetails` no longer relies on unchecked `parseInt`, rendered values,
  image sources, `suggestedBy`, names, emails, or `profilePic`; event lookup
  supports numeric/string ids; `suggestedBy` fallbacks are honest; broken
  `/images/default-user.png` is not requested; “Event not found” remains;
  trash/volunteer values are safe; Join Event is not falsely described as
  implemented. Sample status is shown when known.
- `ShareExperience` no longer has stale state updates, lost reset/form state,
  non-trimmed blank checks, generated-then-discarded media, colliding numeric
  keys, untracked object URLs, or a local-only misconception; it remains
  honestly session-local. Object URLs are revoked on unmount. No localStorage
  persistence was falsely added.
- Authentication no longer uses `JSON.parse(localStorage...)` without a catch;
  no `password` field is stored; existing plaintext-password properties are
  removed when read if encountered; passwords are hashed with Web Crypto
  SHA-256; `passwordHash` replaces `password`; session data contains no
  credentials; `register` and `login` are async; `Login.handleSubmit` awaits
  `login`; `Register.handleSubmit` awaits `register`; validation rejects
  malformed data and `NaN`/invalid age; registration fields are retained;
  registration no longer relies on an `alert` inside `AuthContext`; Login
  links/router usage are valid; Detect Location no longer reloads and erases
  fields. No production security claim is made.
- Home **Report Pollution** is wired; broken heading is fixed; invented
  statistics, unverified claims, invented contact details, `href="#"` external
  placeholders, invented social links, and unimplemented feature claims are
  removed or explicitly marked; implemented features are listed accurately;
  original photos/layout remain. **Report Pollution** currently routes to
  Suggest Event, not to an invented reporting service.
- Chatbot duplicate keys and broken/misleading responses are corrected.
  Donation, Create Team, educational-content creation, contributions,
  verified rewards, verified leaderboard, verified recurring events, verified
  social/newsletter updates, actual volunteer registration/joining, pollution
  reporting, and other unimplemented features are honestly stated rather than
  claimed. Original relevant questions are answered accurately where the app
  supports them. CleanOcean source attribution is retained.
- `desktop.ini`, unrelated personal internship PDF, generated caches, build
  artifacts, `node_modules`, and other non-project files are excluded. No
  secrets were added. No `LICENSE` was invented because none was present.

## Verification performed

The cleaned repository was verified with:

```bash
npm install
npm run build
CI=true npm test -- --watchAll=false
```

**Latest local run:** production build compiled successfully; **7 test suites
and 52 tests passed**. The final source tree was verified with `npm install`,
`npm run build`, and `CI=true npm test -- --watchAll=false`. No original source
file was modified; no `git push`, GitHub change, deployment, backend
integration, external event verification, production security audit, or
external-link verification was performed. Build/test output may print upstream
dependency deprecation notices, `npm audit` findings, stale Browserslist /
`caniuse-lite`, `baseline-browser-mapping`, or other non-fatal warnings. The
`npm install` output reports upstream advisories; none are hidden or claimed
fixed. No `npm audit fix`, forced dependency upgrade, or breaking package
migration was performed. On Windows, one earlier test process printed all tests
as passed but exited with a transient platform shutdown error; it was **not**
counted as a passing verification, an immediate rerun passed, and the final
clean run passed. Generated `node_modules`, `build`, and test/build caches are
removed from the delivered source tree.

### Not verified / not claimed

- Real-world event accuracy, event availability, verified sample attendance or
  trash measurements, remote image availability, sample organizer identity, or
  source-license permission beyond preserving original attribution.
- Production-grade security, privacy compliance, encrypted storage, safe
  retention policy, server-side validation/authorization, CSRF/XSS/session
  hardening, secure deployment, account recovery, multi-user isolation, or
  audited password handling. SHA-256 in localStorage is not production
  security.
- Backend persistence, real uploads, external APIs, pollution reporting
  workflows, volunteer joining, team creation, contributions, rewards,
  notifications, moderation, sharing reach, educational publishing, donation,
  or any other unimplemented feature.
- Real-browser end-to-end testing, cross-browser/mobile verification,
  accessibility conformance, screen-reader testing, network-failure recovery
  beyond tested safe paths, Nominatim availability/privacy terms, Web Crypto
  availability in insecure browser contexts, or production hosting.
- Full upstream vulnerability remediation, dependency freshness, package
  rebuilds from source, or verification of original claims in the original
  repository. The `npm install` output may list known upstream advisories; none
  are hidden or represented as fixed here.
- The original README's feature list was corrected; it is not evidence that
  every originally mentioned feature exists. No commits, pushes, pull requests,
  GitHub changes, or changes to `Mizbanausheen-in` were made.
