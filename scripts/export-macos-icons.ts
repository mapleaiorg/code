#!/usr/bin/env node

// Icon Composer's CLI has no "macOS pre-Tahoe" preset, so the classic macOS icon is derived from the
// full-bleed iOS export written by `icons:export`: an 824px rounded body inset 100px on a 1024px
// transparent canvas, with a soft drop shadow. Run `icons:export` first.

import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Schema from "effect/Schema";
import sharp from "sharp";

import { BRAND_ASSET_PATHS } from "./lib/brand-assets.ts";

const CANVAS = 1024;
const BODY = 824;
const INSET = (CANVAS - BODY) / 2;
// Apple's classic macOS icon grid rounds the 824px body with a ~185px corner radius.
const CORNER_RADIUS = 185;

const VARIANTS = [
  [BRAND_ASSET_PATHS.developmentIosIconPng, BRAND_ASSET_PATHS.developmentDesktopIconPng],
  [BRAND_ASSET_PATHS.nightlyIosIconPng, BRAND_ASSET_PATHS.nightlyMacIconPng],
  [BRAND_ASSET_PATHS.productionIosIconPng, BRAND_ASSET_PATHS.productionMacIconPng],
] as const;

export class MacIconRenderError extends Schema.TaggedError<MacIconRenderError>()(
  "MacIconRenderError",
  { source: Schema.String, cause: Schema.Defect() },
) {}

const roundedMask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${BODY}" height="${BODY}"><rect width="${BODY}" height="${BODY}" rx="${CORNER_RADIUS}" fill="#fff"/></svg>`,
);
const shadow = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS}" height="${CANVAS}"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter></defs><rect x="${INSET}" y="${INSET + 12}" width="${BODY}" height="${BODY}" rx="${CORNER_RADIUS}" fill="#000" fill-opacity="0.32" filter="url(#s)"/></svg>`,
);

const renderMacIcon = (source: string) =>
  Effect.tryPromise({
    try: async () => {
      const body = await sharp(source)
        .resize(BODY, BODY)
        .composite([{ input: roundedMask, blend: "dest-in" }])
        .png()
        .toBuffer();
      return sharp(shadow)
        .composite([{ input: body, left: INSET, top: INSET }])
        .png()
        .toBuffer();
    },
    catch: (cause) => new MacIconRenderError({ source, cause }),
  });

const exportMacIcons = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const repositoryRoot = path.resolve(import.meta.dirname, "..");
  for (const [iosSource, macTarget] of VARIANTS) {
    const contents = yield* renderMacIcon(path.join(repositoryRoot, iosSource));
    yield* fs.writeFile(path.join(repositoryRoot, macTarget), contents);
    yield* Console.log(`wrote ${macTarget}`);
  }
});

if (import.meta.main) {
  exportMacIcons.pipe(Effect.provide(NodeServices.layer), NodeRuntime.runMain);
}
