<p align="center">
  <img src="./assets/prod/maple-code-web-icon-192x192.png" width="80" height="80" alt="Maple Code logo" />
</p>

<h1 align="center">Maple Code</h1>

<p align="center"><strong>One Workspace. Many Agents.</strong><br />The open-source agentic coding workspace. A MapleAI project.</p>

<p align="center">
  <a href="https://github.com/mapleaiorg/code/releases"><strong>Releases</strong></a> ·
  <a href="./docs/README.md">Docs</a> ·
  <a href="https://github.com/mapleaiorg/code/issues">Issues</a>
</p>

<p align="center">
  <img src="./.github/readme/maple-code-workspace.webp" width="100%" alt="The Maple Code workspace with a project open" />
</p>

> Maple Code is an independent, unofficial fork derived from the open-source T3 Code project. It is not affiliated with, endorsed by, or maintained by T3 Tools, Inc. The original source code is distributed under the MIT License.

Maple Code runs the coding agents on your machine and gives them one fast interface. It works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, Maple Code can control it.

## What you get

- **Your subscriptions.** Maple Code does not resell tokens. It drives the agents you are already signed in to.
- **Every agent in one place.** Change models in the middle of a thread. Let Claude hand a task to Codex.
- **Desktop and web.** One server, and every client shows the same threads.
- **Remote ready.** Run agents on any machine and connect over your local network or Tailscale.
- **Git built in.** Each thread can work in its own worktree. Review the diff, then commit, push, and open a pull request.

## Status

Maple Code is at its first rebranded milestone. There are no signed or notarized builds, no published npm package, and no app store listings yet. Build it from source. [The rebranding report](./docs/MAPLE-CODE-REBRANDING-REPORT.md) lists what works today and what is still open.

## Install from source

You need Node.js 26.13 (see `engines` in `package.json`) and pnpm through Corepack.

```bash
git clone https://github.com/mapleaiorg/code.git maple-code
```

```bash
cd maple-code && pnpm install
```

Run the desktop app in development:

```bash
pnpm run dev:desktop
```

Build an unsigned macOS Apple Silicon DMG, written to `release/`:

```bash
pnpm run dist:desktop:dmg:arm64
```

The DMG is not signed or notarized, so macOS warns the first time you open the app. Open it with Control-click and **Open** only if you built it yourself.

### Command line

The server package provides the `maple-code` command. Run `maple-code` to start the server and open the web app, and `maple-code --help` to list the subcommands.

### Sign in to an agent

Maple Code needs one agent that is installed and signed in. For example, install [Claude Code](https://claude.com/product/claude-code) and run `claude auth login`, or install [Codex CLI](https://developers.openai.com/codex/cli) and run `codex login`. [Provider setup](./docs/user/install.md#providers) has the steps for each agent.

## Screenshots

These were captured from this branch's own builds: the web app served by the built `maple-code` server, and the unsigned macOS desktop app.

| Settings → About, with the upstream attribution                                                                                   | Desktop app on macOS                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| <img src="./.github/readme/maple-code-about.webp" alt="Maple Code settings, About page, with the upstream project attribution" /> | <img src="./.github/readme/maple-code-desktop.webp" alt="The Maple Code desktop app on macOS showing chat settings" /> |

## Your data

Maple Code keeps its state in `~/.maple-code`, and the desktop app uses its own application identifier, `org.mapleai.code`, and URL scheme, `maple-code://`. It never reads or writes the data of a T3 Code install, so the two can run side by side.

## Privacy and telemetry

Maple Code sends no product analytics by default. The analytics client stays off unless a build supplies its own ingest host and key. MapleAI does not operate a hosted web app, a pairing relay, or an update feed, so those upstream services are disabled in this fork: Remote Connect needs a relay you host yourself, and desktop builds do not update themselves. The agents you run still talk to their own providers under those providers' terms.

## Documentation

- [Install and first run](./docs/user/install.md)
- [Remote access from another machine](./docs/user/remote-access.md)
- [Permission modes](./docs/user/permission-modes.md)
- [Source control](./docs/user/source-control.md)
- [Connect outside agents over MCP](./docs/user/outside-agents.md)
- [FAQ](./docs/user/faq.md)
- [Development runbook](./docs/operations/00_development.md#first-checkout) and [architecture overview](./docs/internals/01_architecture.md)

[All docs](./docs/README.md) has the full list.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before you report a bug or open a pull request. Report security issues as [SECURITY.md](./SECURITY.md) describes.

## License and attribution

The source code is licensed under the [MIT License](./LICENSE). The original notice, "Copyright (c) 2026 T3 Tools Inc.", is preserved, and MapleAI's modifications are released under the same license.

Maple Code is derived from [T3 Code](https://github.com/pingdotgg/t3code). The MIT License covers the source code only, so Maple Code does not use the T3 Code name, wordmark, logos or icons as its branding. Upstream's trademark policy is kept for reference in [docs/upstream/TRADEMARK.md](./docs/upstream/TRADEMARK.md).
