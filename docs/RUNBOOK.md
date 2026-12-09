# Runbook — staging (5.4), launch (5.5), rollback

Step by step for putting the new site (theme `nobil-v2`) on IONOS. **(U)** = the user / owner does it, because it needs a login,
a password or a decision. Everything else can be done by Claude in a session, once access exists.
Background for every setting: `docs/MIGRATION.md` §6–§8. Test results: `docs/QA.md`.

## 0. What you get from the repo

```bash
npm run release
```
→ `release/<date>-<commit>/` (git-ignored):

| File | What it is |
|---|---|
| `nobil-v2-<version>.zip` | the theme, for Design → Themes → Installieren → Theme hochladen. Built fresh: CSS/JS, fonts, images, videos, ACF field groups (`acf-json/`), generated art |
| `nobil-import.zip` | the same content import as one WordPress plugin (hosts without SSH or unzip, e.g. IONOS) |
| `nobil-content.zip` | the content import: `tools/wp/content.json` + `import-content.php` + `import-runner.php` + the 50 images/videos it uses |
| `SHA256SUMS.txt`, `release.json` | checksums, commit, sizes. A folder ending in `-dirty` was built with uncommitted changes. Do not ship it |

Checks after every install (from this Mac; staging needs `AUTH=user:password` of the folder protection, never written to the repo):

```bash
BASE=https://staging.nobil-solar.de EXPECT=staging AUTH='…' node tools/qa/smoke.mjs
```
```bash
BASE=https://staging.nobil-solar.de AUTH='…' node tools/consent-audit.mjs
```
```bash
PW_DIR=~/pw BASE=https://staging.nobil-solar.de AUTH='…' SEND=0 node tools/qa/interactions.mjs
```
```bash
PW_DIR=~/pw BASE=https://staging.nobil-solar.de sh tools/qa/lighthouse.sh
```

## 1. Before staging: what is needed (U)

- [ ] IONOS: subdomain `staging.nobil-solar.de` (or similar) with its own folder, **its own database**, HTTPS certificate.
- [ ] Access: IONOS login stays with the owner. For the work: SFTP (or the IONOS file manager), phpMyAdmin, and if the plan has it **SSH**
  (with SSH, WP-CLI runs the import; without SSH, `import-runner.php` does the same job in wp-admin).
- [ ] Folder protection for staging (IONOS „Verzeichnisschutz") — user + password, shared with Claude only for the smoke test.
- [ ] Decisions that change the launch: TelSender keep/drop (Q30), Datenschutz TODOs from the lawyer (Q24), WhatsApp number (Q28).

> *Public case study:* the account-specific log of the real hosting (contract, users, server names, staging access) was removed.
> What stayed is the procedure. Connection data for the deploy script lives in `.env` (see `.env.example`).

## 2. Staging (5.4)

1. **Copy of the live site** (U, or Claude with access): on nobil-solar.de, WPvivid (installed) → Backup → „Datenbank + Dateien“ →
   download. On staging: install WordPress 6.8.3, install WPvivid, upload the backup, restore. WPvivid replaces the domain
   (`nobil-solar.de` → `staging.nobil-solar.de`). Alternative: UpdraftPlus Migrator (paid) or a manual DB export + search-replace.
2. **Staging must not act like the live site:**
   - `wp-config.php`: `define( 'WP_ENVIRONMENT_TYPE', 'staging' );` (shows open content = launch guard, allows the import).
   - Einstellungen → Lesen: „Suchmaschinen davon abhalten …“ ✓ + folder protection on.
   - **TelSender: deactivate** (it would post staging enquiries into the owners' Telegram).
   - CF7 mails go to info@example.com. That is fine for the test, but tell the office that „QA …“ enquiries are tests.
3. **Theme:** Design → Themes → Theme hochladen → `nobil-v2-<version>.zip` → aktivieren (this creates the three CF7 forms).
   ACF loads the field groups from the theme's `acf-json/`; ACF → Feldgruppen shows „Synchronisierung verfügbar“ only if they
   were changed in the database. Normally there is nothing to do.
4. **Content import:**
   - With SSH: upload and unzip `nobil-content.zip` next to WordPress, then:
     ```bash
     wp eval-file nobil-content/tools/wp/import-content.php nobil-content/tools/wp/content.json
     ```
   - Without SSH (IONOS): Plugins → Installieren → Plugin hochladen → `nobil-import.zip` → aktivieren → Werkzeuge → Nobil-Import →
     „Import starten“ (if the host stops it, start again — idempotent) → deactivate + **delete** the plugin. (Alternative with a file
     manager that unzips: `nobil-content.zip` into `wp-content/nobil-content/` + `import-runner.php` into `wp-content/mu-plugins/`.)
   - Then WP Fastest Cache → Clear Cache (visitors otherwise keep the old cached pages).
   - The import **creates** the new page `/notstrom/` (Leistung, no live equivalent) and fills „Nobil – Einstellungen → Leistungen“
     with 7 entries (Notstrom = menus only). If the site has its own menu „Footer · Leistungen“, add „Notstrom“ there by hand
     (Design → Menüs, after Energiemanagement) — the mega menu and the mobile menu come from the settings.
5. **Forms:** created on theme activation. Sender = `wordpress@example.com` also on staging — **IONOS refuses mail from
   `wordpress@staging.…`** (CF7 „mail_sent_ng“; theme fixed 2026-11-15, the three staging forms edited by hand in CF7). With WP-CLI:
   `wp eval 'nobil_cf7_sync( true );'`.
6. **Settings** (MIGRATION §8 launch steps): **CleanTalk deactivated + deleted** (owners 2026-11-20 — reCAPTCHA protects the forms; Datenschutz without CleanTalk), reCAPTCHA v3 keys
   into CF7 → Integration, Click-to-Chat GA/GTM events off, Zeitzone Berlin, Headers plugin Permissions-Policy (YouTube; step 10).
7. **Checks:** smoke test (`EXPECT=staging`), consent audit (now with reCAPTCHA: Google only after consent + focus), interactions
   (`SEND=0`), Lighthouse (HTTPS + HTTP/2 + caching now real), one real enquiry + one Systemberechnung with a photo (mail arrives,
   SPF/DKIM ok, CleanTalk does not block it), the real-device checklist in QA.md (Q31).
8. **PHP 8.2** (owner plan): switch staging to 8.2 in the IONOS panel, click through wp-admin once, rerun the smoke test.
9. **Acceptance (U):** owners look at staging (they see the open content in place) and answer what is still open.

## 3. Launch (5.5)

Pick a quiet time (evening/weekend). Nothing in the live editor until the switch is done.

1. **Full backup (must have):** WPvivid backup of database + files, **downloaded** to this Mac; plus an IONOS database export
   (phpMyAdmin → Export) as a second copy. Note the time.
2. **Upload theme** `nobil-v2-<version>.zip` (same file that passed staging, check `SHA256SUMS.txt`). Not active yet.
3. **Settings on live** as on staging (§2 step 6) — CleanTalk **deactivate + delete**, reCAPTCHA keys, Click-to-Chat, Zeitzone, headers plugin
   Permissions-Policy, **TelSender: deactivate** (owners 2026-11-20). `WP_ENVIRONMENT_TYPE` stays **unset** (production: open content hidden).
   Löschfrist: the theme deletes stored enquiries + Dachfotos older than 12 months once a day (`inc/retention.php`) — on live the first
   run removes every CFDB7 entry older than a year (owners agreed); export first only if they want an archive.
4. **Activate the theme** (Design → Themes). The CF7 forms are created.
5. **Content import on live:** like §2 step 4. With WP-CLI add the extra argument `launch`:
   ```bash
   wp eval-file nobil-content/tools/wp/import-content.php nobil-content/tools/wp/content.json launch
   ```
   Without SSH: the runner asks to confirm the backup. Then remove the runner + folder. Then `wp eval 'nobil_cf7_sync( true );'`.
6. **Indexing on:** Einstellungen → Lesen: the box is **not** ticked. Yoast → Tools: nothing to do (the import rebuilt the indexables).
7. **Caches:** WP Fastest Cache → „Cache löschen“ (and minify off if it rewrites our CSS/JS — check the smoke test).
8. **Checks:** `BASE=https://nobil-solar.de EXPECT=production node tools/qa/smoke.mjs` (must be ✓ — includes the launch guard and
   the Datenschutz TODO check), consent audit, one real enquiry, phone check (Safari iOS + Chrome Android).
9. **After:** Search Console → submit the sitemap, check „Seiten“ after a few days. Watch enquiries (CFDB7 „Anfragen“) for 48 h.

**Launch as done (2026-11-20, release `ec2f114`) — what differed:**
- Step 0 added: CFDB7 → each form → „Export CSV“ (all downloads are named `cfdb7-<date>.csv` → rename per form at once) into an archive
  folder outside the repo, before the retention cron runs. `uploads/cfdb7_uploads/` was empty on live.
- WPvivid backup only (171 MB; user skipped the IONOS export). CleanTalk deactivated, **not deleted** (user). PHP switched to **8.4** in
  IONOS → Hosting → PHP → nobil-solar.de (the old theme kept answering 200 on 8.4 before the switch).
- Headers plugin settings live at `options-general.php?page=headers-security-advanced-hsts-wp-plugin` (field `hsts_pp`). Click-to-Chat
  → Other settings → Analytics: untick `g_an`, `gtm`, `fb_pixel`.
- The import's first run was cut off by IONOS (blank result, no log) → run „Import starten“ again (idempotent) → „OK: Import done.“
- No WP-CLI: the CF7 sender was already `wordpress@example.com` on all forms (check each form's Mail tab instead of `nobil_cf7_sync`).
- WordPress' plugin „Delete“ opens a browser confirm() — accept it (with Claude in Chrome: override `window.confirm` first).
- **Rollback now also means PHP:** the old theme `nobil` ran on 8.1; it answered 200 on 8.4, but if it misbehaves, set PHP back to 8.1 in IONOS.

## 4. Rollback

- **Quick (1 minute):** Design → Themes → activate **`nobil`** (the old theme). The old theme reads its own ACF fields, which
  the import never touched. The page builder content, menus and images of the old site are unchanged.
- **What stays changed after the quick rollback** (harmless, but not the old state): Yoast titles/descriptions of pages, posts and
  projects; site title „Nobil Solar“; the 8 Ratgeber texts (cleaned: links, tables; the previous text is kept in the post meta `_nobil_old_content`); project slugs + their 301s; the three extra CF7
  forms; the new media files; CleanTalk / headers / time-zone settings.
- **Exact old state:** restore the WPvivid backup from §3 step 1 (database + files), then clear the cache.
- **When to roll back:** the smoke test shows ✗ on pages or forms and it cannot be fixed within ~30 min, or enquiries stop arriving.
  A cosmetic issue alone is not a reason. Fix it in the next release instead.

## 5. Later releases

**Google Ads on (`docs/ADS.md` §4):** the release with the Ads preparation changes nothing for visitors until an Ads ID is entered
under wp-admin → Nobil → Tracking. Order on Ads day: Datenschutz §7b (page 422) → ID + labels → WPFC clear → consent audit + test lead.

**Theme upload = `npm run release` → `npm run deploy:theme`** (since 2026-12-04, `tools/deploy/push-theme.mjs`): SFTP with the key
the key and SFTP user from `.env` (`DEPLOY_SSH_KEY`, `DEPLOY_SFTP_USER` — an account that sees only `/wp-content/themes`). Uploads the newest
`release/*/nobil-v2-*-novideo.zip` to `nobil-v2.new`, then swaps folders; the previous release stays as `nobil-v2.prev`
(`npm run deploy:theme -- --rollback` swaps it back). ~2 min. No browser, no password. A lost key: IONOS → Hosting → SFTP & SSH → that
user → delete, then make a new user + key (`.ssh/authorized_keys` in the themes folder, uploaded with interactive `sftp`).
Fallback without the key: upload the theme zip over the installed theme (WordPress asks „Ersetzen“). Run the content import only if
`content.json` changed. The import overwrites the nb_* fields with the prototype content, so edits the owners made in wp-admin to
those fields would be replaced. Once the owners edit in wp-admin, decide per release whether to import or to make the change in
wp-admin. Smoke test after every release.
After every theme upload: WP Fastest Cache → Clear Cache → **„Clear Cache and Minified CSS/JS“** (plain „Clear All Cache“ keeps
the old combined CSS in `wp-content/cache/wpfc-minified/` — release 2026-11-27). Then the smoke test.
Uploading through Claude in Chrome: the file tool takes at most 10 MB (2026-11-27: an 8.7 MB zip never reached the extension in 4 tries — the user uploads by hand) — drop the unused `nobil-v2/assets/video/` from a copy of the theme zip
(`zip -d <copy>.zip 'nobil-v2/assets/video/*'`; the hero video lives in the media library).
