# Maple Code rebranding report (MAPLE-CODE-00)

This report records how the T3 Code fork in `mapleaiorg/code` was rebranded as Maple Code, what was
verified, and what is still open. The milestone is a rebrand only: it adds no Maple Runtime,
Hermon or Wish Code integration.

Maple Code is an independent, unofficial fork derived from the open-source T3 Code project. It is
not affiliated with, endorsed by, or maintained by T3 Tools, Inc. The original source code is
distributed under the MIT License.

## Baseline

| Item              | Value                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Repository        | `mapleaiorg/code` (origin `https://github.com/mapleaiorg/code.git`)                                                                 |
| Upstream commit   | `678a906edc4dffa27ba40d05a512410366dd550f`, "fix(ssh): reconnect replaces a remote server stuck shutting down (#49678)", 2026-12-05 |
| Work branch       | `maple-code/rebrand-00` (local commits only, not pushed)                                                                            |
| Toolchain         | pnpm 12.14.0, Node 26.14.0 locally (repository pins 26.13.1), Vite+                                                                 |
| Inherited version | 0.1.14 (kept; see [Version](#version))                                                                                              |

## Logo

| Item            | Value                                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Source          | `~/ClaudeProjects/hermon-design/hermon-logo/SVG/MapleAI-M-logo.svg`                                      |
| SHA-256         | `a30cd339f31713c59e90ac06b1e2b61de451ab6a6cf8f297ffdb325ae61b7aec`                                       |
| Description     | The red (`#ed1c24`) two-triangle MapleAI "M" symbol, checked visually against `4x/MapleAI-M-logo@4x.png` |
| Repository copy | `assets/brand/mapleai-symbol-original.svg` (byte-identical)                                              |

The design folder also has the full "MapleAI Intelligence Inc." wordmark (`mapleai-logo-big.svg`).
The symbol was chosen because application icons, favicons and the sidebar need a mark that stays
legible at 16 pixels. Derived files: `assets/brand/mapleai-symbol.svg` (tight view box) and
`assets/brand/maple-code-wordmark-{light,dark}.svg` (symbol with the "Maple Code" name).

## Asset pipeline

The Icon Composer projects in `assets/{prod,dev,nightly}/app-icon.icon` now hold a single
`Assets/mark.svg` layer with the symbol on a solid fill: white for production, slate `#1E293B` for
development and indigo `#1E1B4B` for nightly, so the channels stay distinguishable in the Dock.

| Command                       | Output                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------- |
| `vp run icons:export`         | iOS, Linux, Windows and web icons, plus `apps/web/public` copies                |
| `vp run icons:export:macos`   | Classic macOS icons, rendered by the new `scripts/export-macos-icons.ts`        |
| `vp run icons:export:android` | Android adaptive foreground, monochrome mark, notification icon and backgrounds |
| `vp run icons:check`          | Verifies that all 33 generated assets match their sources                       |

All three exports were run and `icons:check` passes. Generated files were renamed from the upstream
`t3-black-*`/`black-*`/`blueprint-*` names to `maple-code-*` and `dev-*`; `scripts/lib/brand-assets.ts`
lists them. The macOS icon is derived by script because `ictool` cannot produce the
"macOS pre-Tahoe" preset; a native Icon Composer export can replace it.

## What changed

### Identity and isolation

| Surface              | Upstream                                    | Maple Code                                           |
| -------------------- | ------------------------------------------- | ---------------------------------------------------- |
| Product name         | T3 Code                                     | Maple Code                                           |
| macOS app bundle     | `T3 Code (Beta).app`                        | `Maple Code.app`                                     |
| Bundle identifier    | `com.t3tools.t3code`                        | `org.mapleai.code`                                   |
| URL schemes          | `t3code`, `t3code-dev`, `t3code-preview`    | `maple-code`, `maple-code-dev`, `maple-code-preview` |
| CLI command          | `t3`                                        | `maple-code`                                         |
| Home state directory | `~/.t3`                                     | `~/.maple-code`                                      |
| Electron user data   | `t3code-v2`, `t3code-dev`                   | `maple-code`, `maple-code-dev`                       |
| Desktop CLI link     | `~/.local/bin/t3`                           | `~/.local/bin/maple-code`                            |
| Background service   | `t3` service names                          | `maple-code`                                         |
| Managed policy paths | `T3Code`, `T3Tools`                         | `MapleCode`, `MapleAI`                               |
| Linux package        | `t3code`, `com.t3tools.t3code.metainfo.xml` | `maple-code`, `org.mapleai.code.metainfo.xml`        |
| Mobile (Expo) ids    | `com.t3tools.t3code(.dev/.preview)`         | `org.mapleai.code(.dev/.preview)`                    |

Maple Code never reads `~/.t3`, the T3 Code Electron profile, or its keychain entries. The desktop
app no longer imports a legacy V1 profile, because there is no earlier Maple Code profile and
importing another application's data would break isolation.

### Hosted services, telemetry and updates

MapleAI operates none of the upstream hosted services, so each one is off unless a build
configures its own:

- **Product analytics:** the PostHog key and host defaults were removed. Analytics stay off unless
  `T3CODE_TELEMETRY_HOST` and `T3CODE_TELEMETRY_KEY` are set.
- **Desktop auto-update:** local builds ship without an update feed (`app-update.yml`), so the
  updater is disabled. The release workflows that would publish a feed are parked.
- **Mobile over-the-air updates:** the upstream Expo project id and owner were removed from
  `apps/mobile/app.config.ts`. Updates turn on only with `T3CODE_EAS_PROJECT_ID`.
- **Hosted web app, Clerk and relay:** the defaults now use reserved `.invalid` placeholders
  (`app.maple-code.invalid`, `clerk.maple-code.invalid`, `relay.maple-code.invalid`). Remote Connect
  and hosted pairing links are hidden while the hosted app is unconfigured. The upstream Clerk
  publishable key in `apps/mobile-nitro` was removed.
- **Install scripts and links:** `t3.codes` URLs point to the GitHub repository, its releases, or
  the raw install scripts in `scripts/`.
- **Workflows:** 17 workflows that publish to npm, GitHub Releases, AUR, Expo/EAS, Cloudflare or
  Vercel moved to `.github/workflows-disabled/` with a README. CI and repository-hygiene workflows
  stay active.

### User-facing text

Replacement was classified, not global. Product names, CLI references, URLs, paths and identities
were rewritten by rule-based passes that skipped license files, vendored and third-party code,
fixtures and binaries, then reviewed by hand. Specific fixes covered things the passes missed,
such as URL-scheme regular expressions and line-wrapped JSX text.

- Web, desktop and mobile UI strings, including all GT translation catalogs. Translations were
  migrated to the new keys rather than reset; the strings added for the About attribution row are
  English in every locale for now.
- The web sidebar and standalone pages use the new `MapleCodeMark` component; the mobile title bar
  and work log use the React Native equivalent.
- DMG backgrounds (latest and nightly) show the symbol and "Drag Maple Code into Applications."
- **About:** Settings → About now has an "Upstream project" row with the attribution statement and
  a link to the upstream source.
- README, AGENTS.md, CONTRIBUTING.md, SECURITY.md, `.github/SECURITY.md`, issue templates, the triage
  playbook and the user docs.
- Relay account emails (brand, icon and data-folder name), and the marketing site's legal pages,
  which now carry short factual Maple Code notices instead of T3 Tools' legal documents.

### License and attribution

`LICENSE` is unchanged, including "Copyright (c) 2026 T3 Tools Inc." Third-party notices are
unchanged. The README, CONTRIBUTING.md and the About screen carry the attribution statement. The T3
trademark policy moved to `docs/upstream/TRADEMARK.md` with a note that it is a historical upstream
document.

### Brand regression check

`pnpm run brand:check` (`scripts/check-brand.ts`) scans every tracked text file for the upstream
product, company and service names, domain, repository, bundle id and wordmark component. It fails
with `file:line` for each unexpected hit. Its allowlist, with a reason for every entry, covers the
license, historical upstream docs, third-party code, test data and fixtures, parked workflows, the
experimental `mobile-nitro` app, protocol identifiers and attribution lines. It runs in the CI
`check` job after the i18n check.

## Compatibility exceptions

These identifiers keep their upstream names on purpose. Renaming them would touch wire formats,
stored data or the whole dependency graph, which this milestone does not attempt.

| Identifier                                                   | Why it stays                                                                                       |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `@t3tools/*` workspace scope                                 | Internal package names; renaming means the whole graph and lockfile                                |
| Server workspace package name `t3`                           | Effect derives deterministic service keys from it; renaming broke 17 keys. Its bin is `maple-code` |
| `T3CODE_*` and `T3_*` environment variables                  | Configuration interface used by scripts, docs and policies                                         |
| `t3code:` storage keys, IndexedDB names, partitions          | Persistent client identifiers                                                                      |
| MCP server name `t3-code`, `t3_*` tool names                 | Wire identifiers that agents and provider configs use                                              |
| `t3.json` project file and its schema URL                    | Project file format shared with upstream                                                           |
| `/.well-known/t3/*` endpoints, `T3-Mode-Limit` header        | Remote protocol between clients and servers                                                        |
| Worktree branch prefix `t3/`                                 | Recognized by existing worktree and cleanup logic                                                  |
| CLI release archive executable `t3`                          | Archive layout read by the self-update and install code                                            |
| D-Bus names `com.t3tools.*`, GNOME uuid `snap-shot@t3.codes` | Protocol identifiers between the app and its desktop helpers                                       |
| Native module names and podspec authorship (`T3*`)           | Native build identities and factual authorship                                                     |
| "T3 Chat" references                                         | A real third-party product, only shown when Remote Connect is configured                           |
| Desktop and server version 0.1.14                            | See below                                                                                          |

### Version

The inherited version is 0.1.14. The code compares server and client versions in many places
(remote compatibility, migrations, pinned runtimes), so moving to 0.1.0 could disable features or
trigger downgrade paths. The version stays at 0.1.14 until a first Maple Code release defines its
own versioning.

## Verification

Run on macOS 27.2 (Apple Silicon), Node 26.14.

| Check                                              | Result                                                  |
| -------------------------------------------------- | ------------------------------------------------------- |
| `vp run typecheck`, `vp lint`, `vp run knip:check` | Pass                                                    |
| `pnpm run i18n:check`                              | Pass                                                    |
| `pnpm run brand:check`                             | Pass: no unexpected T3 branding in 34,860 tracked files |
| `vp run icons:check`                               | Pass (33 assets)                                        |
| Desktop, mobile, ssh, client-runtime tests         | Pass                                                    |
| Server tests                                       | Pass, apart from the environment failures below         |

Full server suite: 6,044 passed, 14 failed, 32 skipped (6,090 tests in 527 files). The failures are
in 11 files, and none is a rebrand regression:

- Six files depend on macOS's `/var` → `/private/var` symlink in the default temporary directory (invocation,
  triage, SpawnWorker, ClaudeSkills, UsageService, WorkflowRuntime). With `TMPDIR` set to a
  directory under `/private/tmp`, all 72 tests in those files pass.
- GitVcsDriver checkpoint bulk staging cases also fail on the unmodified upstream commit with Apple
  Git on this machine.
- ServerBrowser and ServerBrowserPage need the Playwright headless shell, which is not
  installed here.
- Two are timing-sensitive: a GitVcsDriverCore background-lane ordering case and a
  ClaudeAgentSdkQueryRunner detached-process timeout.

Rebrand regressions the tests caught, all fixed: the service launcher looked for a `maple-code`
runtime executable instead of the archive's `t3`; the Windows task name collided with T3 Code's;
the systemd cgroup check and npm global-install detection used the old names; the Codex,
Muse and Kiro replay fixtures recorded the old client name and runtime instructions (names
updated only); the embedded triage playbook drifted from `.github/triage/PLAYBOOK.md`. The welcome screen's
telemetry notice was corrected and the web Mobile app row, which linked to upstream store listings,
was removed. Additional exceptions: the runtime executable `t3`, and the Tailscale service name
`svc:t3` in managed-limit tests.

Desktop build: `release/Maple-Code-0.1.14-arm64.dmg` (233,844,211 bytes, SHA-256
`b9848d7634d853a5e00065c7c95ed6bbe35949080f7d00cc0b6d2a5fb1bf98db`), built from the final
commit. It contains `Maple Code.app` with bundle id `org.mapleai.code`, URL schemes `maple-code`
and `maple-code-dev`, and no `app-update.yml`. It is ad-hoc signed only (no Team ID), and `spctl`
rejects it. The DMG is a local build artifact and is not committed.
Screenshots in `.github/readme/` were captured from the built server and the desktop app.

## Limitations

- **Not released.** The branch was merged into `main` on `mapleaiorg/code`, but nothing was released
  or published. There is no npm package, app store
  listing, update feed or website for Maple Code.
- **Unsigned build.** The macOS DMG is not code-signed or notarized. Gatekeeper warns on first
  open.
- **Remote Connect and hosted links.** They need a relay and sign-in service that MapleAI does not
  run. Copied thread and prompt links point at the `app.maple-code.invalid` placeholder and do not
  open until a hosted app is configured. LAN, Tailscale and direct pairing work.
- **Mobile.** Neither mobile app was built in this milestone. `apps/mobile` is rebranded (names,
  ids, schemes, icons). `apps/mobile-nitro`, an experimental app, has the Maple symbol in its app icon,
  navigation-bar mark and widget mark, but still uses `com.t3tools.nitrotrial` bundle ids, Kotlin
  packages and some upstream names; it is not built or distributed.
- **Marketing site.** `apps/marketing` is not deployed. Its legal pages, ownership and contact
  details were replaced, but it still carries upstream product copy (download flow, store links and
  a user count) that must be rewritten before any publication.
- **macOS icon** is produced by script rather than Icon Composer's native "macOS pre-Tahoe" export.
- **Untranslated strings.** The few strings added in this milestone are English in other locales.
