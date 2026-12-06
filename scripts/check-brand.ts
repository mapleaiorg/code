#!/usr/bin/env node
// @effect-diagnostics nodeBuiltinImport:off globalConsole:off - A one-shot CI check; synchronous Node APIs keep it small.
// Fails when inherited T3 Code branding shows up in a tracked file outside the documented allowlist.
// Maple Code is an unofficial fork of T3 Code, so factual attribution, the original MIT copyright
// notice and compatibility identifiers stay; see docs/MAPLE-CODE-REBRANDING-REPORT.md.
import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";

const root = NodePath.resolve(import.meta.dirname, "..");

const PATTERNS: ReadonlyArray<readonly [name: string, pattern: RegExp]> = [
  ["product name", /\bT3[ -]Code\b|\bT3 CODE\b/],
  ["remote service name", /\bT3 Connect\b/],
  ["company name", /\bT3 Tools\b/],
  ["upstream domain", /\bt3\.codes\b/],
  ["upstream repository", /\bpingdotgg\/t3code\b/],
  ["upstream bundle id", /\bcom\.t3tools\.(?:t3code|T3Code)\b/],
  ["upstream wordmark", /\bT3Wordmark\b/],
];

// Path prefixes (or exact files) where these names are expected, with the reason.
const ALLOWED_PATHS: ReadonlyArray<readonly [prefix: string, reason: string]> = [
  ["LICENSE", "original MIT copyright notice"],
  ["docs/upstream/", "historical upstream documents"],
  ["docs/MAPLE-CODE-REBRANDING-REPORT.md", "describes the rebrand"],
  ["scripts/check-brand.ts", "this check"],
  ["third-party-licenses/", "third-party notices"],
  ["patches/", "third-party dependency patches"],
  [".repos/", "vendored upstream sources"],
  [".github/workflows-disabled/", "parked upstream release workflows"],
  ["packaging/aur/", "upstream AUR packaging, not published"],
  ["apps/mobile-nitro/", "experimental mobile app, not built or distributed; rename deferred"],
  [".agents/skills/launch-video/", "upstream launch-video tooling"],
  [".agents/skills/test-t3-mobile/", "upstream mobile test tooling for mobile-nitro"],
  ["scripts/mobile-native-client.ts", "mobile-nitro development bundle ids"],
  [".github/scripts/asc-next-build-number.mjs", "mobile-nitro release tooling"],
  ["native/kde-snap-shot/", "D-Bus interface names (protocol identifiers)"],
  ["apps/desktop/gnome-extension/", "GNOME extension uuid (protocol identifier)"],
  ["apps/desktop/src/snapShot/linuxCaptureSession.ts", "D-Bus interface name"],
  ["packages/contracts/src/t3ProjectFile.ts", "t3.json schema URL (project file format)"],
  ["t3.json", "t3.json schema URL (project file format)"],
  ["apps/web/src/legalLinks.ts", "upstream source link for the About attribution"],
  ["docs/user/t3-json.md", "t3.json schema URL (project file format)"],
];

// Native module packaging metadata keeps upstream authorship and package groups.
const ALLOWED_PATH_PATTERNS: ReadonlyArray<readonly [pattern: RegExp, reason: string]> = [
  [/(^|\/)fixtures\//, "recorded test fixtures"],
  [/\.test\.[cm]?[jt]sx?$|\.browser\.test\.tsx?$|_tests\.rs$/, "test data"],
  [/^evals\/.*\.ndjson$/, "recorded eval cases"],
  [/^apps\/mobile\/modules\/[^/]+\/.*(\.podspec|build\.gradle|\.swift)$/, "native module metadata"],
];

// Lines that state attribution, the copyright notice, or coexistence with an upstream install.
const ALLOWED_LINE =
  /\b(unofficial|upstream|derived from|not affiliated|endorsed by|independent fork|copyright|original notice|T3 Code install|that project)\b/i;

const BINARY_EXTENSIONS =
  /\.(png|jpe?g|webp|gif|ico|icns|car|ttf|otf|woff2?|mp[34]|mov|wav|pdf|zip|gz|tgz|wasm|node|jar|keystore|sqlite|bin|a)$/i;

const tracked = NodeChildProcess.execFileSync("git", ["ls-files", "-z"], {
  cwd: root,
  encoding: "utf8",
  maxBuffer: 256 * 1024 * 1024,
})
  .split("\0")
  .filter(Boolean);

const allowedPath = (file: string) =>
  ALLOWED_PATHS.some(([prefix]) => file === prefix || file.startsWith(prefix)) ||
  ALLOWED_PATH_PATTERNS.some(([pattern]) => pattern.test(file));

const findings: Array<string> = [];
for (const file of tracked) {
  if (BINARY_EXTENSIONS.test(file) || allowedPath(file)) continue;
  const fullPath = NodePath.join(root, file);
  let text: string;
  try {
    if (!NodeFS.statSync(fullPath).isFile()) continue;
    text = NodeFS.readFileSync(fullPath, "utf8");
  } catch {
    continue;
  }
  if (text.includes("\0")) continue;
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (ALLOWED_LINE.test(line)) return;
    for (const [name, pattern] of PATTERNS) {
      if (pattern.test(line)) {
        findings.push(`${file}:${index + 1}: ${name}: ${line.trim().slice(0, 160)}`);
      }
    }
  });
}

if (findings.length > 0) {
  console.error(findings.join("\n"));
  console.error(
    `\n${findings.length} unexpected T3 branding occurrence(s). Use Maple Code branding, or, for` +
      " attribution or a compatibility identifier, add a documented entry to scripts/check-brand.ts.",
  );
  process.exitCode = 1;
} else {
  console.log(`No unexpected T3 branding in ${tracked.length} tracked files.`);
}
