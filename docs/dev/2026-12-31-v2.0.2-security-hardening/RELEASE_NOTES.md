# WitNote v2.0.2 (Security Hardening Release)

> **发布时间**：2026-12-30T22:43:25Z（北京时间 2026-12-31 06:43:25）  
> **GitHub Release**：[https://github.com/hooosberg/WitNote/releases/tag/v2.0.2](https://github.com/hooosberg/WitNote/releases/tag/v2.0.2)（`Latest`）  
> **Tag / Commit**：`v2.0.2` → `d4cea89`

This release hardens local vault filesystem isolation, HTML/PDF/DOCX rendering and export sanitization, and Electron navigation/window security across the open-source Electron desktop app.

## Security Fixes & Hardening
- **Vault path & symlink isolation**: Locked `fs:*` IPC handlers, directory listing, file watching, `readFileBuffer`, and the `local-file://` protocol to the configured vault root with `realpath` symlink-escape checks and an allowed image extension whitelist.
- **HTML, DOCX, PDF & KaTeX sanitization**: Sanitized `mammoth` DOCX HTML, `marked` PDF export HTML, and KaTeX output (`trust: false`), resolving local image paths before running `DOMPurify`.
- **Print window & navigation hardening**: Sandboxed the PDF `printWindow` (`javascript: false`, deny navigation/popups, escape `<title>`), restricted image downloads to `http`/`https`, and guarded `mainWindow` `will-navigate`.
- **Ollama input validation & repo hygiene**: Validated Ollama model names and tightened `scripts/check-security.sh` secret scan patterns.

## Downloads & Verified Assets
| Platform | Architecture | Installer | Size (Bytes) | HTTP |
| :--- | :--- | :--- | ---: | :---: |
| macOS (Apple Silicon) | `arm64` | `WitNote-2.0.2.dmg` *(Developer ID signed & notarized)* | `141,255,956` | `200` |
| Windows | `x64` | `WitNote-2.0.2-setup-x64.exe` | `110,510,194` | `200` |
| Windows | `arm64` | `WitNote-2.0.2-setup-arm64.exe` | `113,521,756` | `200` |
| Linux (AppImage) | `x86_64` | `WitNote-2.0.2-x86_64.AppImage` | `166,499,912` | `200` |
| Linux (Debian/Ubuntu) | `amd64` | `WitNote-2.0.2-amd64.deb` | `97,026,642` | `200` |
| Checksums | — | `SHA256SUMS.txt` | `460` | `200` |

## SHA-256 Checksums
```text
4c636ab95c8c4b25214cdf5bc8d2c660fbfef1ef096a821fd75f434f4c1010c6  WitNote-2.0.2.dmg
ce1f841ad3d851c1ab609d5f31b65b4808874be2e3c5c2d27b0f0bcfd9b9ec18  WitNote-2.0.2-setup-x64.exe
105ad5b1b3fb78dc4d12dab0fdf87436a5991554462181d281c91205996b1ee6  WitNote-2.0.2-setup-arm64.exe
4e73db5a9e152c47358c69d01413f0e23ba23ebcd2c26b78a4b941549f3ddc59  WitNote-2.0.2-x86_64.AppImage
05affc7dfca202c8cb5e82d733de76bbf6d2bfbe9b90ab1db033adb2be27cd4a  WitNote-2.0.2-amd64.deb
```

## Also Included Since v2.0.1
- Added Arabic translation (PR #20).
- Clarified v2.0.1 open-source Electron scope and cross-links in README.
