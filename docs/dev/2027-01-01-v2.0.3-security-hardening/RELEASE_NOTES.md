# WitNote v2.0.3 (Security Hardening Release)

> **发布时间**：2027-01-01T22:49:58Z（北京时间 2027-01-02 06:49:58）  
> **GitHub Release**：[https://github.com/hooosberg/WitNote/releases/tag/v2.0.3](https://github.com/hooosberg/WitNote/releases/tag/v2.0.3)（`Latest`）  
> **Tag / Commit**：`v2.0.3` → `327f4ff1db8eb816fabc4d564b449e4338bf6c98`

This maintenance release strengthens local vault path validation and internal workspace state checks in the open-source Electron desktop app. All users are recommended to update.

## Security Fixes & Hardening
- **Vault path & symlink boundary validation**: Strengthens path validation across vault operations while preserving macOS system symlink compatibility for legitimate notes.
- **Internal workspace state protection**: Adds consistent path and symlink checks across internal workspace state access and cleanup paths.

## Downloads & Verified Assets
| Platform | Architecture | Installer | Size (Bytes) | HTTP |
| :--- | :--- | :--- | ---: | :---: |
| macOS (Apple Silicon) | `arm64` | `WitNote-2.0.3.dmg` *(Developer ID signed & notarized)* | `141,264,407` | `200` |
| Windows | `x64` | `WitNote-2.0.3-setup-x64.exe` | `109,056,606` | `200` |
| Windows | `arm64` | `WitNote-2.0.3-setup-arm64.exe` | `111,627,416` | `200` |
| Linux (AppImage) | `x86_64` | `WitNote-2.0.3-x86_64.AppImage` | `151,773,049` | `200` |
| Linux (Debian/Ubuntu) | `amd64` | `WitNote-2.0.3-amd64.deb` *(built natively on Ubuntu 24.04)* | `90,234,076` | `200` |
| Checksums | — | `SHA256SUMS.txt` | `460` | `200` |

## SHA-256 Checksums
```text
478d8100c9b5df34797c3519f21c58c28a4f0c32a191c9d7ab321c75754c2f0a  WitNote-2.0.3.dmg
a8bf0896848e414a49a2bc32f55d3c88f7db222850956e067877d51b17cb15a9  WitNote-2.0.3-setup-x64.exe
a95e39e2d4c27cb509bff18620ce600c88f2b3595fbee854edf112ca19d33f7e  WitNote-2.0.3-setup-arm64.exe
b70c6de7c9ad66b3195a4b7ccbbe0481dca9c72dd89828715e2d4017638de57e  WitNote-2.0.3-x86_64.AppImage
0c9b04cfb4d2e4a4fe0cd1216084b50361f9f387189c93ec30713e177724eb96  WitNote-2.0.3-amd64.deb
134129f08033ece54db0d1183c02055106e39109deee778c5ad3cb836af0d7ab  SHA256SUMS.txt
```

## Verification Summary
- `bash scripts/check-security.sh`: passed
- `npx tsc --noEmit -p tsconfig.node.json && npx tsc --noEmit -p tsconfig.json`: zero errors
- macOS `WitNote-2.0.3.dmg`: Developer ID signed, Apple notarized (`Accepted`), `stapler validate` & `spctl` passed
- Ubuntu Linux (`6.8.0-155-generic`, ext4) shipped `WitNote-2.0.3-amd64.deb` (`resources/app.asar`) verification: **14/14 security regression checks passed**
