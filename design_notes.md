# Design notes — Portal (landing page, login, API)

What was built and why: the decisions behind the shared login and backend of the learning modules, for anyone (or any Claude session) who extends it. **How to** run, deploy and maintain it is in `README.md`.

Built by Carlo (physics education group, Göttingen) with Claude, 2026-11-17, from the backend of the Pohl module (`../ilias-pohl-module/`, its `design_notes.md` section 6 has the data rules this keeps: events not snapshots, idempotent saves, UTC times). The landing page was `../index.html` before.


## 1 Status (2026-11-17)

Built and tested locally (API with curl, the whole flow in headless Chrome with both modules); not deployed. The codename scheme and the consent text are placeholders (section 6).


## 2 Decisions

| Decision | Why |
|---|---|
| **One login for all modules** (Carlo) | Before, each module had its own users and its own bridge page: a student registered twice, and nothing tied the two accounts together. All modules run on one origin, so one cookie with `Path=/` covers them. |
| **One backend in its own repository, at the server root** | The PHP and the schema were byte-identical copies in both modules and had to be kept in sync by hand; the login page and the landing page needed a home of their own anyway (the landing page wasn't under version control). The modules call `../api/` relative to their base href. |
| **Course key per semester (cohort), not per module** | The key keeps external users from creating tracked accounts; per semester it also stores the cohort with the account. Usernames are unique per cohort, so a repeating student starts a fresh account next year instead of finding last year's answers. |
| **Guests stay**: no key, or no consent, means guest | External users must be able to use the modules without being tracked. Guests get a generated id in the browser; nothing of theirs reaches the server. |
| **Free username plus a personal code (codename)** | The surveys identify students by a code built from personal facts (birth month, …). The modules' data must match the surveys without names. The code can't be the account's key: with ~10⁴ combinations, codes collide within a cohort of 150–200 (birthday problem), so the free username stays unique and the code is stored with it. |
| **The code is built in the browser; only the code is sent** | The facts it is made of (birth month, place, the mother's birth month) never reach the server. |
| **No password; the code confirms a login on a new device** (Carlo: no passwords stored) | The code doubles as a light PIN. Carlo's first idea was to show the stored code's meaning to a returning user ("Ihre Mutter ist im März geboren – sind Sie das?"); rejected because anyone typing a classmate's username would see their personal facts. Instead a new account reads back *what the student just typed*, and a login on a new device asks for the code again; the server only compares (`hash_equals`), never sends it. A wrong username and a wrong code give the same answer. |
| **Consent on account creation, stored with a time** (`users.consent_at`) | The data is research data matched to surveys. Without consent: no account, the guest way. |
| **Signed cookie, no session table** | `userId.issuedAt.HMAC(auth_secret)`, HttpOnly, SameSite=Lax, 200 days (a semester and a bit). `load` and `save` need it, so knowing a username no longer opens anyone's data, and usernames left the URLs (`?session_id=`, `/api/progress/{username}`). Changing `auth_secret` logs everyone out. |
| **The module asks `api/auth/me` on startup, before its tracking services exist** | The modules' services read their stored state once, keyed by the student id. An app initializer settles the id first (`Session.resolve()`); a `localStorage` hand-over from the login page wouldn't work locally, where login (:8000) and module (:4200) are different origins. Server unreachable: the module keeps the id it had, so answers are queued and sent later. |
| **Landing page cards go through the login page** unless logged in | Students should not end up as guests by accident; the login page offers the guest way right there. |
| **Same look as the modules** | Tokens, header, footer and buttons as in the modules (`assets/portal.css`, shared by both pages). The login is one narrow column with one step at a time; the main button is greyed out, never hidden, until the step is complete. |
| **Login step buttons are the modules' Weiter/Zurück** (Carlo, 2026-11-25) | White with a navy edge, a navy tint on hover, no shadow inside the step's box. They were light blue (`--uni-blau-3`) like the landing page's cards, but that text is 3.6:1 on white (4.1:1 dark), below 4.5:1, and the look differed from the modules the student goes on to. „Als Gast fortfahren“ stays the quiet grey way aside. |
| **Two designs, switchable: CVC (default) and M** (Carlo, 2026-11-30) | A coworker redrew the landing page in the university's look (`index_M_V2.html`, working name M): white header with the logo, breadcrumb band, Arial, left-aligned, hairlines, 2 px corners, filled navy for the way on, navy footer, light only. Students choose in a select beside the light/dark toggle, on every page of the portal and the modules. **Two independent attributes** on `<html>`: `data-design` (none = CVC, so all CSS written for CVC stays as it is) and `data-theme`; both in `localStorage` (`design`, `theme`), unprefixed, so the choice carries over between portal and modules. `assets/design.js` sets them before the first paint (the modules: `index.html` and `ThemeService`, the same rule). **M has no dark mode yet:** the toggle is greyed out, never hidden; the stored dark wish stays and applies again in CVC. **Each design has its own landing page** (Carlo): `index.html` (CVC) and `index-m.html` (M, with all eight Versuche, the Praktikum filter and the photos); a landing page sends a visitor of the other design to theirs before anything is drawn. Login and modules are one markup, restyled by `assets/design-m.css` (portal) and `styles_design_m.css` (modules). **CVC is the default.** The photos and the logo are files in `assets/m/` (the coworker's file had them as 800 kB of base64); the logo is scaled to 600 px. The cards go through the login like CVC's. |
| **A third design: Classic** (Carlo, 2026-11-30) | „Absolutely archaic, as if someone wrote their first web page 30 years ago": browser defaults wherever possible. Times on white, black text, `#0000ee` underlined links (purple once visited), the browser's own grey buttons, fields and select (`all: revert`), text across the full width, grooved rules where boxes were, no fills, corners or shadows; the university's blues are mapped to black. Light only. No landing page of its own: CVC's `index.html`, restyled (`assets/design-classic.css`); `design.js` therefore compares landing *files* (`landing: 'index.html'`), not design ids. **Links in a design's CSS sit in `:where([data-design=…]) a`**, at a plain `a`'s weight: written as `[data-design="m"] a` the rule outweighed every link drawn as a button (the guides' purple downloads showed navy text on purple, found 2026-11-30). The select has a fixed width in CVC and M (3.5–3.75 rem, the open list still shows „Classic“), so the longest name doesn't push the header around. |


## 3 The login flow

1. Course key + username → `auth/check` (wrong key: on the key field; invalid characters: on the username).
2. The code's parts as the surveys ask them (`login/codename.js`), with the resulting code shown live.
3. Known username → `auth/login`. New username → read-back of the answers as sentences ("Sie sind im Juli geboren.") and the code → consent → `auth/register` (409 if the name was taken meanwhile: back to step 1).
4. On to `next` (the module) or the landing page. Already logged in with `next`: straight on.


## 4 Data

Schema in `api/schema.sql`. `users` is global (cohort, username, codename, consent_at); `page_visits`, `question_attempts` and `effort_ratings` carry `module_id` in their unique keys. `effort_ratings` (2026-11-24) holds the modules' mental-effort pop-up: one row per unit and student (the first answer counts), rating 1–9 or NULL for „Keine Angabe“, `shown_at`/`answered_at` for the response time, `context` JSON with the way the unit was taken. `progress/save` takes them as `ratings`, `progress` returns the rated units as `ratedUnits`. It is a table of its own because a rating has no `is_correct`; mixed into `question_attempts` it would distort the analysis. `mark_events` (2026-11-27) holds the modules' marked passages („Markierungen“), of two kinds, `important` („Wichtig“) and `unclear` („Unklar“): one row per event, never an update, so it follows the rule of the other tables (events, not snapshots) although marks change: `create` (with the kind), `resolve`/`reopen` (an unclear mark set to „Geklärt“ and back) and `delete`; switching a mark's kind is a delete and a new mark. `progress` applies them in order to the current marks (created and not deleted, each with `resolvedAt`). `event_id` and `mark_id` are UUIDs made in the browser; the unique key is on `event_id`, so an event sent twice is stored once and a mark can be resolved more than once; `anchor` is the passage as text with its formulas as TeX, plus 30 characters of context and its position on the page. Only marked text is stored, no free-text notes (Carlo): free text could hold anything personal. The deletes are kept, which also shows what students take back. `save` answers `accepted` (the kinds it stores); a module keeps its marks queued until `marks` is listed there, so a module deployed before the portal loses none (the deploy-order trap of `effort_ratings` below). A module saves only when listed under `modules` in `config.php`; its `modules` row is created on its first save. `last_active` is set explicitly on save and login, not `ON UPDATE` (a failed login is no activity).


## 5 Pitfalls

- **`php -S` is single-threaded:** Chrome keeps an idle connection open and the next request hangs. Run it with `PHP_CLI_SERVER_WORKERS=4`.
- **Puppeteer and 401:** a page whose request got a 401 (a guest's `api/auth/me`) never reaches `networkidle0`; wait for `load` and the element.
- **The root `.htaccess` doesn't reach the modules:** their own `.htaccess` turns the rewrite engine on and replaces it below `/pohl/`. Direct requests to `api/*.php` are refused (403); only the routes reach the PHP.


## 6 Open items

- **Design M (2026-11-30):** `index_M_V2.html` only drew a landing page; M inside the login and the modules is extrapolated (Weiter filled navy and Zurück outlined, the compact header with the logo, the breadcrumb band on learning pages, the nav's current row as M's chosen filter). To be reviewed with its author on screenshots. Also open: whether the university logo may be used this way (corporate design), a dark M, and the coworker's untracked `index_M_V2.html` (the source of `index-m.html`; not deployed).

- **Codename scheme (before the first course use):** `login/codename.js` holds Carlo's example. Replace it with the surveys' scheme and wording, part by part. In the example, the first two letters of month names don't tell Juni/Juli and März/Mai apart.
- **Consent text:** placeholder in `login/index.html`; to be agreed with the data protection officer, with a link to a privacy notice, and a retention rule.
- **Guessing:** no rate limit on `auth/check` (course key) or on `auth/login` (code). The lock after 10 wrong codes was removed (2026-11-17), so with the key and a username, a code with ~10⁴ combinations can be tried through.
- **`effort_ratings` on the server:** create the table (`schema.sql`; `CREATE TABLE IF NOT EXISTS`, so running it again only adds it) and deploy `save.php` before the modules that send ratings: an older `save.php` ignores them and answers 200, so the modules would forget them as sent. Not tested against MySQL yet.
- **`mark_events` on the server (2026-11-27):** run `schema.sql` again (adds the table) and deploy `save.php`/`load.php`. Unlike the ratings, the order doesn't lose data: modules keep marks queued until `save` lists them under `accepted`. The ratings could use the same check (`accepted` includes `ratings`) instead of the deploy-order rule.
- **Consent text:** should mention the marked passages along with answers, visits and ratings.
- **First deploy:** order and steps in the README (*First-time server setup*): the portal and its `config.php` before the modules' next deploy, which removes their old `api/`.
