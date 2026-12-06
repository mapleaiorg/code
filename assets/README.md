# Brand icons

## Source logo

`brand/mapleai-symbol-original.svg` is an unmodified copy of the official MapleAI "M" symbol
(`MapleAI-M-logo.svg`, red `#ed1c24`). `brand/mapleai-symbol.svg` is the same symbol with a tight
view box, and `brand/maple-code-wordmark-{light,dark}.svg` pair it with the "Maple Code" name.
The report in `docs/MAPLE-CODE-REBRANDING-REPORT.md` records the source path and SHA-256.

## Application icons

The three Icon Composer projects are the source of truth for full application icons:

- `prod/app-icon.icon`: red symbol on white
- `dev/app-icon.icon`: red symbol on slate (`#1E293B`)
- `nightly/app-icon.icon`: red symbol on indigo (`#1E1B4B`)

Each project has one layer, `Assets/mark.svg`, which holds the symbol polygons. The background is
the project's solid fill in `icon.json`.

Run these from the repository root after changing a project:

1. `vp run icons:export` regenerates the tracked iOS, Linux, Windows, and web assets. The
   development web exports are also copied to `apps/web/public` for the browser favicon, web app
   manifest icons, and splash screen.
2. `vp run icons:export:macos` renders the classic macOS icons (see below).
3. `vp run icons:export:android` renders the Android launcher artwork (see below).

`vp run icons:check` verifies that the generated assets and public copies match their sources
without changing files.

Exporting requires Icon Composer 2 or newer on macOS. The script selects the newest compatible
exporter from Xcode or a standalone Icon Composer installation and pins design generation 26. Set
`ICON_COMPOSER_TOOL` to the full path of `Icon Composer.app/Contents/Executables/ictool` to override
automatic discovery.

## macOS exports

Icon Composer's command-line exporter does not expose the `macOS pre-Tahoe` preset, and a plain
command-line `macOS` export is full bleed. `vp run icons:export:macos`
(`scripts/export-macos-icons.ts`) builds each classic macOS icon from that variant's iOS export
instead: an 824×824 body with a 185-pixel corner radius, inset 100 pixels on every side of a
1024×1024 canvas, with a soft drop shadow. It writes:

- `dev/dev-macos-1024.png`
- `nightly/nightly-macos-1024.png`
- `prod/maple-code-macos-1024.png`

A native Icon Composer `macOS pre-Tahoe` export (Default appearance, 1024pt, 1×) to the same paths
is an acceptable replacement if you prefer Apple's own shadow. Do not edit the generated PNG or ICO
files by hand.

## Android launcher artwork

Android masks the central 72dp of a 108dp adaptive canvas, so the Icon Composer exports cannot be
used directly. `vp run icons:export:android` renders the artwork from the polygons in
`prod/app-icon.icon/Assets/mark.svg`:

- `apps/mobile/assets/android-icon-foreground.png`: the red symbol, sized for the safe zone
- `apps/mobile/assets/android-icon-mark.png` and `android-notification-icon.png`: white symbol for
  Android's monochrome themed icon and notifications
- `apps/mobile/assets/android-icon-background-dev.png` and `-nightly.png`: solid variant
  backgrounds. Production uses a solid color from `apps/mobile/app.config.ts`.
