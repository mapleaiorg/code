import type { APIRoute } from "astro";

import { ANDROID_PLAY_STORE_URL, GITHUB_REPOSITORY_URL, IOS_APP_STORE_URL } from "../lib/site";
import { absoluteUrl, SITE_TAGLINE } from "../lib/seo";

// https://llmstxt.org: a plain index that tells AI agents which domain and links are official.
export const GET: APIRoute = () => {
  const body = `# Maple Code

> ${SITE_TAGLINE}. Maple Code is free, MIT-licensed, and maintained by MapleAI as an independent, unofficial fork of the open-source T3 Code project. It runs Claude Code, Codex, Grok Build, Muse Code, OpenCode, Antigravity, and other coding agents from one desktop, web, and mobile app.

The source code and any releases are at ${GITHUB_REPOSITORY_URL}. There is no published npm package or app store listing yet.

## Official links

- [Documentation](${absoluteUrl("/docs")}): the user guide; its own index for agents is ${absoluteUrl("/docs/llms.txt")}
- [Download Maple Code](${absoluteUrl("/download")}): macOS, Windows, and Linux installers
- [Web app](https://app.maple-code.invalid): connect to a Maple Code server from a browser
- [Source code](${GITHUB_REPOSITORY_URL}): the MIT-licensed repository
- [Releases](${GITHUB_REPOSITORY_URL}/releases): release builds and changelogs
- [npm package](https://www.npmjs.com/package/t3): run \`npx maple-code@latest\`
- [iOS app](${IOS_APP_STORE_URL})
- [Android app](${ANDROID_PLAY_STORE_URL})

## Policies

- [Security policy](${absoluteUrl("/security-policy")})
- [Privacy policy](${absoluteUrl("/privacy-policy")})
- [Terms of service](${absoluteUrl("/terms-of-service")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
