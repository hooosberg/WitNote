# WitNote 开源版 — 开发周期档案库 (Dev Sprints)

为了让每一次大版本升级、安全维护与功能重构都有清晰可追溯的脉络，并且每次开发互不干扰，本项目开发文档采用**周期化文件夹（Date-coded Sprints）**进行管理。

---

## 🗂️ 开发周期索引目录

| 周期编号 / 文件夹 | 周期版本 | 核心任务 | 状态 | 完结日期 |
| :--- | :--- | :--- | :--- | :--- |
| [`2027-01-01-v2.0.3-security-hardening/`](./2027-01-01-v2.0.3-security-hardening/) | **v2.0.3** | 1. 修复悬空与多跳符号链接绕过（`GHSA-36jq-m986-89pq`）<br>2. 补齐 `.zennote` / `chat:*` / `vault:*` IPC 符号链接校验<br>3. 三端重新打包、macOS 双重公证与 Ubuntu Linux 实盘 PoC 验证 | ✅ **已完结** | 2027-01-01 |
| [`2026-12-31-v2.0.2-security-hardening/`](./2026-12-31-v2.0.2-security-hardening/) | **v2.0.2** | 1. Vault 路径/符号链接逃逸隔离与 `local-file://` 白名单<br>2. DOCX/PDF/KaTeX 净化与图片路径解析前置 DOMPurify<br>3. `printWindow` 沙盒化、`will-navigate` 护栏、Ollama 校验<br>4. macOS 双重公证 + Win/Linux 5 件套发布与线上验收 | ✅ **已完结** | 2026-12-31 |
| [`2026-08-24-v2.0.1-build1/`](./2026-08-24-v2.0.1-build1/) | **v2.0.1 (Build 1)** | 1. 本地开源/闭源架构完全分离<br>2. Markdown XSS 高危漏洞彻底修复<br>3. 官网 URL 迁移与 15 个 Issues 全部清零<br>4. LaTeX 多行公式重构与外链默认浏览器打开<br>5. 精简 WebLLM，Windows/Linux 双架构发布 | ✅ **已完结** | 2026-08-24 |

---

## 📝 新开发周期建立规范

在开启下一次大版本或专项迭代时，请按如下步骤新建：

1. **命名规则**：`YYYY-MM-DD-v版本号-主题`（例如：`2026-09-01-v1.4.1-latex-enhancement`）
2. **周期内推荐包含文档**：
   - `ROADMAP.md`：本周期目标、技术方案设计与任务拆解
   - `SECURITY.md`：若涉及漏洞修复，记录攻击向量与 diff
   - `ISSUES_LOG.md`：本周期响应的社区反馈与关闭记录
3. **在根目录 `docs/dev/README.md`** 添加一条周期索引记录。
