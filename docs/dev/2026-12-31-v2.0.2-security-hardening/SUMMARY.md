# WitNote v2.0.2 开发周期收官总结

> 周期编号：`2026-12-31-v2.0.2-security-hardening`  
> 维护者：[@hooosberg](https://github.com/hooosberg)  
> 完结日期：2026-12-31  
> 周期状态：✅ **已发布上线并完成全量线上资产验收**

---

## 本周期目标与完成情况

| 分类 | 内容 | 结果 |
| :--- | :--- | :--- |
| **安全加固** | Vault 路径与符号链接逃逸防护、`local-file://` 协议白名单、DOCX/PDF/KaTeX 输出净化、`printWindow` 沙盒化、`will-navigate` 护栏、Ollama 模型名校验 | ✅ 已合并（`d4cea89`） |
| **扫描卫生** | 移除 `scripts/check-security.sh` 旧字面量并扩充私钥/令牌特征规则 | ✅ 扫描通过 |
| **三端发包** | macOS `arm64` DMG（Developer ID 签名 + `.app`/`.dmg` 双重公证）、Windows `x64`/`arm64` 安装包、Linux `x86_64` AppImage / `amd64` deb | ✅ 5 件套 SHA-256 全通 |
| **线上验收** | `v2.0.2` 已设为 `Latest`（`isDraft=false`, `isPrerelease=false`），6 资产 `uploaded`、HTTP `200`、字节大小与 Digest 全部一致 | ✅ 通过 |

---

## 关键交付物与日志

- [`SECURITY.md`](./SECURITY.md)：本次 4 大类安全修复与防护加固明细
- [`RELEASE_NOTES.md`](./RELEASE_NOTES.md)：与 GitHub Release `v2.0.2` 对齐的发布说明与 SHA-256 清单
- 线上发布页：[WitNote v2.0.2](https://github.com/hooosberg/WitNote/releases/tag/v2.0.2)

## 维护边界说明

- 本仓库（`hooosberg/WitNote`）仅维护 **开源 Electron 版**，当前版本线为 `v2.0.x`（最新为 `v2.0.2`）。
- 苹果 App Store 原生 Swift/SwiftUI 版独立开发、独立发版，版本号与开源 Electron 版相互独立（历史上 `v2.1.0` 标签 `dc16f76` 仅用于 README 展示文档更新，不代表本仓库 Electron 二进制版本号）。
- 本轮发布未修改任何仓库 Issue 状态。

## 后续注意事项

- 本地 `dist-electron/main.js` 若出现重新打包导致的 Rollup 变量名差异（无功能变更），无需为此追加冗余提交；
- 若需调整 macOS 自动化公证流程，建议继续优先使用 App Store Connect API Key（`.p8`）或 Keychain profile，切勿向仓库提交任何凭据。
