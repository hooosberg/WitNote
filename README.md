<p align="center">
  <img src="src/icon/app-icon.png" alt="WitNote App Icon" width="88" height="88">
</p>

<h1 align="center">WitNote (Legacy Open-Source v2.0.2)</h1>

<p align="center">
  Local-first Electron/TypeScript Markdown editor with plain <code>.md</code> files, local Ollama, and BYOK API support.
  <br>
  <strong>Maintenance-frozen MIT codebase.</strong> Active development moved to the closed-source native Swift App Store edition.
</p>

<p align="center">
  <a href="README.md"><strong>English</strong></a> ·
  <a href="i18n/README_zh.md">简体中文</a> ·
  <a href="i18n/README_zh-TW.md">繁體中文</a> ·
  <a href="i18n/README_ja.md">日本語</a> ·
  <a href="i18n/README_ko.md">한국어</a> ·
  <a href="i18n/README_es.md">Español</a> ·
  <a href="i18n/README_de.md">Deutsch</a> ·
  <a href="i18n/README_fr.md">Français</a>
</p>

<p align="center">
  <a href="https://github.com/hooosberg/WitNote/releases/tag/v2.0.2">Download v2.0.2 (macOS · Windows · Linux)</a> ·
  <a href="LICENSE">MIT License</a> ·
  <a href="SECURITY.md">Security Policy</a> ·
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## Repository Scope

This repository preserves the **MIT-licensed Electron / TypeScript codebase (`v2.0.2`)** of WitNote for reference, cross-platform desktop use, and self-building.

- **Feature development is frozen.** No new features are planned for this Electron line.
- **Security status:** `v2.0.2` includes the vault-path and HTML/PDF export hardening patch addressing [`GHSA-7xgp-vmfq-9q25`](https://github.com/hooosberg/WitNote/security/advisories/GHSA-7xgp-vmfq-9q25). Users on `v2.0.1` or earlier should upgrade to `v2.0.2`.
- **Separate commercial edition:** Ongoing development (`v2.1+`, native Swift & Apple MLX for iPhone, iPad, and Mac) is closed-source and distributed on the [Apple App Store](https://apps.apple.com/app/id6756833873) ([notes](https://hooosberg.com/en/apps/witnote/)). That edition is separate from this repository and is not built from the code here.

## Downloads (`v2.0.2`)

Pre-built installers from this repository are available on [GitHub Releases](https://github.com/hooosberg/WitNote/releases/tag/v2.0.2) (with `SHA256SUMS.txt`):

| Platform | File | Notes |
| :--- | :--- | :--- |
| **macOS (Apple Silicon)** | `WitNote-2.0.2.dmg` | Developer ID signed & notarized; Ollama, BYOK API, and WebLLM |
| **Windows (x64 / ARM64)** | `WitNote-2.0.2-setup-x64.exe` / `WitNote-2.0.2-setup-arm64.exe` | Ollama & BYOK API (`DISABLE_WEBLLM=true`) |
| **Linux (x64)** | `WitNote-2.0.2-x86_64.AppImage` / `WitNote-2.0.2-amd64.deb` | Ollama & BYOK API (`DISABLE_WEBLLM=true`) |

For offline AI on Windows or Linux, install [Ollama](https://ollama.com) and point WitNote settings at your local server.

## What This Codebase Does

- Opens plain local `.md` and `.txt` folders directly with no account, cloud sync database, or telemetry.
- Dual-pane Markdown editor with live GFM preview, math rendering, code highlighting, and basic PDF/HTML export.
- Connects to a local Ollama instance or your own OpenAI-compatible API key.

## What Is Not Here

- No active roadmap or feature updates.
- Does not include the native Swift architecture, Apple MLX engine, or 1942 typewriter UI from the App Store edition.
- Windows and Linux builds do not bundle WebLLM.

## Build From Source

Requires Node.js 18+.

```bash
git clone https://github.com/hooosberg/WitNote.git
cd WitNote
npm install
npm run dev
```

For packaging scripts, see `package.json` (`build:mac:dmg`, `build:win`, `build:linux`).

## Related Projects

- **[Tedcub](https://github.com/hooosberg/tedcub)** (MIT) — Actively maintained local-first desktop AI workspace for macOS & Windows.
- **[SOP.md](https://github.com/hooosberg/SOP.md)** (MIT) — Plain-text workflow contract and routing log specification for AI agents.
- **[AgentLimb](https://github.com/hooosberg/AgentLimb)** (MIT) — Local Chrome extension and MCP bridge.
- More apps and write-ups: [hooosberg.com](https://hooosberg.com/en/)

## License & Security

Released under the [MIT License](LICENSE). See [SECURITY.md](SECURITY.md) to report vulnerabilities privately and [PRIVACY.md](PRIVACY.md) for local-only data boundaries.
