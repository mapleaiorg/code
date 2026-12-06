# Disabled release and deployment workflows

GitHub Actions only runs workflows in `.github/workflows/`. The workflows in this folder were
inherited from the upstream T3 Code project and publish releases, packages, app-store builds, or
deploy hosted services (npm, GitHub Releases, AUR, Expo/EAS, Cloudflare, Vercel, Apple
notarization). They are parked here so that nothing is published from the Maple Code repository
until MapleAI configures its own release infrastructure and secrets and explicitly authorizes
publishing.

To re-enable one, review it for upstream names, namespaces, domains and secrets, update it for
Maple Code, and move it back to `.github/workflows/`.
