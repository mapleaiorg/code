# CLI reference (`maple-code`)

The `maple-code` command runs and manages Maple Code servers, background services, remote access, threads, workflows, and diagnostics. Run `maple-code --help` or `maple-code <command> --help` for full flags.

See [Install Maple Code](./install.md#command-line) for installation (`curl -fsSL https://raw.githubusercontent.com/mapleaiorg/code/main/scripts/install.sh | sh`, `irm https://raw.githubusercontent.com/mapleaiorg/code/main/scripts/install.ps1 | iex`, or `npx maple-code@latest`).

## Running and connecting

| Command                  | Description                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `t3 [path]` / `t3 start` | Start a foreground server and open the web app (optionally in a project directory).                                                  |
| `maple-code serve`       | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                         |
| `maple-code app [path]`  | Open a directory as a project/thread in the running desktop app.                                                                     |
| `maple-code up`          | Interactive setup for remote access (Remote Connect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `maple-code connect`     | Manage Remote Connect (`maple-code connect`, `status`, `login`, `logout`, `link`, `unlink`).                                         |
| `maple-code status`      | Show how other devices can reach this host (`--json`).                                                                               |
| `maple-code pair`        | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                        |

## Background service and updates

| Command                                       | Description                                                                                                                                         |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `maple-code service`                          | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `maple-code update [version]`                 | Update `maple-code` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                            |
| `maple-code install` / `maple-code uninstall` | Install or remove the `maple-code` launcher and background service (keeps `~/.maple-code/userdata`).                                                |

## Threads, projects, and workflows

| Command               | Description                                                                                                                                                                                                   |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `maple-code thread`   | Script threads on the host (`start`, `send`, `show`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `maple-code project`  | Manage projects on the host (e.g. `maple-code project add <path> --track <folder>`).                                                                                                                          |
| `maple-code workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                        |

## Environments, auth, themes, and policy

| Command                  | Description                                                                                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `maple-code environment` | Link or manage peer environments (`maple-code environment link <addr> --pairing-code <code> --access <mode>`, `--from <file>`).                            |
| `maple-code auth`        | Manage pairing codes, sessions, and Remote Connect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`). |
| `maple-code theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                        |
| `maple-code policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).                  |

## Diagnostics and maintenance

| Command                    | Description                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `maple-code doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`).                                       |
| `maple-code browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `maple-code trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `maple-code triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the Maple Code triage playbook.            |
| `maple-code feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
