# 安全漏洞与防护加固记录（v2.0.2）

> **发布日期**：2026-12-31  
> **适用范围**：仅限 WitNote **开源 Electron 版**（`hooosberg/WitNote`），与苹果商店原生 Swift/SwiftUI 版无代码复用。  
> **对应提交**：`d4cea89`（Tag: `v2.0.2`）

---

## 1. 本地 Vault 路径穿越、符号链接逃逸与 `local-file://` 协议越权防护

- **风险级别**：高危
- **影响面**：`electron/main.ts`（`fs:*` IPC 处理器、目录读取、文件监听、`readFileBuffer` 及自定义 `local-file://` 协议处理器）
- **问题原因**：
  - 渲染进程传入的目标路径缺乏统一的 Vault 根目录边界校验与符号链接真实路径（`realpath`）解析，存在相对路径 `..` 穿越或借助 Vault 内符号链接越界读写的风险；
  - `local-file://` 协议缺乏严格的图片扩展名白名单与边界校验。
- **修复方案**：
  - 新增 `isPathWithin()`、`getRealPathOrResolved()`、`assertNoSymlinkEscape()`、`resolveVaultPath()`，将全部 `fs:*` 读写删改、目录监听与 `readFileBuffer` 锁定在当前已配置的 Vault 根目录内，并对路径中任意层级做空字节拦截与 `realpath` 逃逸检测（对尚不存在的目标文件逐级回溯至最近存在父目录校验）；
  - 新增 `resolveLocalImageUrl()`，对 `local-file://` 请求剥离查询参数/锚点、执行 `decodeURIComponent` 与空字节检测、兼容 Windows 盘符路径格式，强制校验证实路径位于 Vault 之内且扩展名属于图片白名单（`.jpg`、`.jpeg`、`.png`、`.gif`、`.webp`、`.svg`、`.bmp`、`.ico`、`.avif`）。

## 2. DOCX / PDF 导出、LaTeX 公式与本地图片预览 HTML 净化

- **风险级别**：高危（XSS → 潜在 IPC 滥用链路）
- **影响面**：`src/components/Editor.tsx`、`src/components/viewers/DocxViewer.tsx`、`src/hooks/useFileSystem.ts`
- **问题原因**：
  - `mammoth` 转换 `.docx` 后的 HTML 与 `marked.parse()` 导出 PDF 的 HTML 未经过 `DOMPurify` 净化；
  - KaTeX 公式渲染曾开启 `trust: true`，且异常回退分支直接拼接原始公式字符串；
  - Markdown 预览图片路径替换若发生在 `DOMPurify` 之后，存在属性注入与路径穿越风险。
- **修复方案**：
  - `DocxViewer.tsx`：`mammoth.convertToHtml()` 输出后执行 `DOMPurify.sanitize(result.value, { ALLOW_DATA_ATTR: false })`；
  - `useFileSystem.ts`：PDF 导出流程对 `marked.parse()` 结果先执行 `DOMPurify.sanitize(rawHtml, { ALLOW_DATA_ATTR: false })`；
  - `Editor.tsx`：
    - KaTeX 渲染强制 `trust: false`，报错回退经 `escapeHtmlText()` 转义；
    - 新增 `normalizePosixPath()`、`encodeLocalFileUrl()`、`resolveImagePaths()`，将相对图片路径解析与 Vault 边界检查**前置到 `DOMPurify.sanitize()` 之前**（越界图片置空 `src`），确保最终进入 DOM 的 HTML 均经过统一净化。

## 3. 打印窗口沙盒化、图片下载协议限制与主窗口导航护栏

- **风险级别**：中—高危
- **影响面**：`electron/main.ts`（PDF `printWindow`、图片下载、主窗口 `mainWindow`）
- **修复方案**：
  - PDF 渲染临时 `printWindow` 启用 `sandbox: true` 与 `javascript: false`，监听 `will-navigate` 阻断跳转并拒绝弹窗，同时使用 `escapeHtml()` 转义 `<title>`；
  - 图片下载仅放行 `http:` / `https:` 协议；
  - 主窗口 `mainWindow` 增加 `will-navigate` 拦截，防止意外跳转到 `javascript:` / `data:` / 非应用本地 `file://` 地址。

## 4. Ollama 模型名输入校验与安全扫描脚本 hygiene

- **风险级别**：中危 / 工程卫生
- **影响面**：`electron/main.ts`、`scripts/check-security.sh`
- **修复方案**：
  - 新增 `isSafeOllamaModelName()`，在调用本地子进程前严格校验 Ollama 模型名称格式；
  - 清理 `scripts/check-security.sh` 中残留的硬编码旧口令字面量，并扩充敏感特征规则（增加 `RSA` / `EC` / `OPENSSH` 私钥头、GitHub Fine-grained PAT 与 AWS Access Key ID 前缀特征）。

---

## 验证记录

- `bash scripts/check-security.sh`：✅ 通过；
- `npx tsc` & `npx vite build`：✅ 零错误；
- 跨端产物 `SHA256SUMS.txt` 5 件套校验：✅ 全量 `OK`；
- macOS Developer ID 签名、`.app` + `.dmg` 双重 Apple 公证与 `spctl` 验收：✅ `accepted / source=Notarized Developer ID`。
