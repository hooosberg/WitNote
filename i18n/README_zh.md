<p align="center">
  <img src="../src/icon/app-icon.png" alt="WitNote 智简笔记图标" width="88" height="88">
</p>

<h1 align="center">WitNote 智简笔记（开源冻结版 v2.0.2）</h1>

<p align="center">
  基于 Electron / TypeScript 的本地优先 Markdown 编辑器：纯 <code>.md</code> 文件、本地 Ollama 与自备 API。
  <br>
  <strong>MIT 开源历史代码库（已冻结功能迭代）。</strong>后续活跃版本已转向闭源原生 Swift App Store 版。
</p>

<p align="center">
  <a href="../README.md">English</a> ·
  <a href="README_zh.md"><strong>简体中文</strong></a> ·
  <a href="README_zh-TW.md">繁體中文</a> ·
  <a href="README_ja.md">日本語</a> ·
  <a href="README_ko.md">한국어</a> ·
  <a href="README_es.md">Español</a> ·
  <a href="README_de.md">Deutsch</a> ·
  <a href="README_fr.md">Français</a>
</p>

<p align="center">
  <a href="https://github.com/hooosberg/WitNote/releases/tag/v2.0.2">下载 v2.0.2（macOS · Windows · Linux）</a> ·
  <a href="../LICENSE">MIT 协议</a> ·
  <a href="../SECURITY.md">安全政策</a> ·
  <a href="../PRIVACY.md">隐私说明</a> ·
  <a href="../CHANGELOG.md">更新日志</a>
</p>

---

## 仓库范围说明

本仓库保留的是 **WitNote 早期 MIT 开源 Electron / TypeScript 代码库（`v2.0.2`）**，供参考学习、跨平台桌面端使用与自行编译。

- **功能已冻结**：Electron 分支不再计划新功能迭代。
- **安全状态**：`v2.0.2` 已修复仓库路径校验与 HTML/PDF 导出风险（对应公告 [`GHSA-7xgp-vmfq-9q25`](https://github.com/hooosberg/WitNote/security/advisories/GHSA-7xgp-vmfq-9q25)）。仍在使用 `v2.0.1` 或更早版本的用户请尽快升级至 `v2.0.2`。
- **独立的商业原生版**：持续更新的 **v2.1+ 原生 Swift & Apple MLX 版本**（iPhone / iPad / Mac）为闭源软件，通过 [Apple App Store](https://apps.apple.com/app/id6756833873) 发行（[说明页](https://hooosberg.com/apps/witnote/)），不从本仓库源码构建。

## 安装包下载（`v2.0.2`）

预编译安装包与 `SHA256SUMS.txt` 校验文件位于 [GitHub Releases](https://github.com/hooosberg/WitNote/releases/tag/v2.0.2)：

| 平台 | 文件 | 说明 |
| :--- | :--- | :--- |
| **macOS（Apple Silicon）** | `WitNote-2.0.2.dmg` | Developer ID 签名并公证；支持 Ollama、BYOK API 与 WebLLM |
| **Windows（x64 / ARM64）** | `WitNote-2.0.2-setup-x64.exe` / `WitNote-2.0.2-setup-arm64.exe` | 支持 Ollama 与 BYOK API（`DISABLE_WEBLLM=true`） |
| **Linux（x64）** | `WitNote-2.0.2-x86_64.AppImage` / `WitNote-2.0.2-amd64.deb` | 支持 Ollama 与 BYOK API（`DISABLE_WEBLLM=true`） |

在 Windows / Linux 上如需完全离线 AI，请安装 [Ollama](https://ollama.com) 并在设置中填入本地服务地址。

## 这份代码能做什么

- 直接打开本地 `.md` / `.txt` 文件夹，无账号、无云端数据库、无遥测。
- 双栏 Markdown 编辑、GFM 实时预览、公式与代码高亮、基础 PDF / HTML 导出。
- 接入本地 Ollama 或自备 OpenAI 兼容 API Key。

## 这里不包含什么

- 不再提供活跃功能路线图。
- 不包含 App Store 原生版的 Swift 架构、Apple MLX 引擎或 1942 机械打字机界面。
- Windows 与 Linux 构建未内置 WebLLM。

## 从源码运行

需要 Node.js 18+。

```bash
git clone https://github.com/hooosberg/WitNote.git
cd WitNote
npm install
npm run dev
```

打包脚本见 `package.json`（`build:mac:dmg`、`build:win`、`build:linux`）。

## 相关开源项目

- **[Tedcub](https://github.com/hooosberg/tedcub)**（MIT）— 持续维护的 macOS & Windows 本地优先 AI 桌面工作台。
- **[SOP.md](https://github.com/hooosberg/SOP.md)**（MIT）— 面向 AI 智能体的纯文本工作流契约与衰减路由规范。
- **[AgentLimb](https://github.com/hooosberg/AgentLimb)**（MIT）— 本地 Chrome 扩展与 MCP 桥接。
- 更多软件与文章：[hooosberg.com](https://hooosberg.com/)

## 协议与安全

本仓库基于 [MIT 协议](../LICENSE) 开源。漏洞私密反馈见 [SECURITY.md](../SECURITY.md)，纯本地数据边界见 [PRIVACY.md](../PRIVACY.md)。
