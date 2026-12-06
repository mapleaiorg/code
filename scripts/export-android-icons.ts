#!/usr/bin/env node

// Android masks a 72dp safe area inside 108dp; full-bleed backgrounds and a separate mark avoid double silhouettes/cropping.

import * as NodeRuntime from "@effect/platform-node/NodeRuntime";
import * as NodeServices from "@effect/platform-node/NodeServices";
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Schema from "effect/Schema";
import sharp from "sharp";

const ADAPTIVE_CANVAS = 432;
const NOTIFICATION_CANVAS = 96;
// Bounding box of the MapleAI symbol polygons in assets/*/app-icon.icon/Assets/mark.svg.
const MARK = { x: 0.44, y: 0.8, width: 52.52, height: 52.53 };
const MARK_FRACTION = 0.46;
const NOTIFICATION_MARK_FRACTION = 0.8;
const SVG_DENSITY = 300;
const OUTPUT_DIRECTORY = "apps/mobile/assets";
// Match the solid fills in assets/{dev,nightly}/app-icon.icon/icon.json.
const BACKGROUND_COLORS = { dev: "#1E293B", nightly: "#1E1B4B" } as const;

export class AndroidIconRenderError extends Schema.TaggedError<AndroidIconRenderError>()(
  "AndroidIconRenderError",
  { layer: Schema.String, cause: Schema.Defect() },
) {}

const markTransform = (size: number, fraction: number) => {
  const scale = (size * fraction) / Math.max(MARK.width, MARK.height);
  const tx = (size - MARK.width * scale) / 2 - MARK.x * scale;
  const ty = (size - MARK.height * scale) / 2 - MARK.y * scale;
  return `translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${scale.toFixed(4)})`;
};

const canvasSvg = (size: number, inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">${inner}</svg>`;

const rasterize = (layer: string, svg: string, size: number) =>
  Effect.tryPromise({
    try: () =>
      sharp(Buffer.from(svg), { density: SVG_DENSITY }).resize(size, size).png().toBuffer(),
    catch: (cause) => new AndroidIconRenderError({ layer, cause }),
  });

const readMarkPolygons = Effect.fn("androidIcons.readMarkPolygons")(function* (
  repositoryRoot: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const source = yield* fs.readFileString(
    path.join(repositoryRoot, "assets", "prod", "app-icon.icon", "Assets", "mark.svg"),
  );
  return (source.match(/<polygon[^>]*\/>/g) ?? []).join("");
});

const renderMark = (polygons: string, size: number, fraction: number, fill: string) =>
  rasterize(
    `mark-${fill}-${size}`,
    canvasSvg(
      size,
      `<g transform="${markTransform(size, fraction)}" fill="${fill}" fill-rule="evenodd">${polygons}</g>`,
    ),
    size,
  );

const renderSolid = (color: string, size: number) =>
  rasterize(
    `background-${color}`,
    canvasSvg(size, `<rect width="${size}" height="${size}" fill="${color}"/>`),
    size,
  );

const exportAndroidIcons = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const repositoryRoot = path.resolve(import.meta.dirname, "..");
  const polygons = yield* readMarkPolygons(repositoryRoot);
  const outputs = [
    [
      "android-icon-foreground.png",
      yield* renderMark(polygons, ADAPTIVE_CANVAS, MARK_FRACTION, "#ed1c24"),
    ],
    // Themed icons and notifications use only the alpha channel.
    [
      "android-icon-mark.png",
      yield* renderMark(polygons, ADAPTIVE_CANVAS, MARK_FRACTION, "#ffffff"),
    ],
    [
      "android-notification-icon.png",
      yield* renderMark(polygons, NOTIFICATION_CANVAS, NOTIFICATION_MARK_FRACTION, "#ffffff"),
    ],
    ["android-icon-background-dev.png", yield* renderSolid(BACKGROUND_COLORS.dev, ADAPTIVE_CANVAS)],
    [
      "android-icon-background-nightly.png",
      yield* renderSolid(BACKGROUND_COLORS.nightly, ADAPTIVE_CANVAS),
    ],
  ] as const;
  for (const [name, contents] of outputs) {
    yield* fs.writeFile(path.join(repositoryRoot, OUTPUT_DIRECTORY, name), contents);
    yield* Console.log(`wrote ${OUTPUT_DIRECTORY}/${name}`);
  }
});

if (import.meta.main) {
  exportAndroidIcons.pipe(Effect.provide(NodeServices.layer), NodeRuntime.runMain);
}
