# WitNote v2.0.3 安全加固记录 (`GHSA-36jq-m986-89pq`)

- **发布日期**：2027-01-01
- **适用版本**：WitNote 开源 Electron 版 `v2.0.3`
- **关联通告**：`GHSA-36jq-m986-89pq`（CWE-59，感谢 `@uludagbughunter` 负责任披露）

## 根因与修复方案

1. **悬空与多跳符号链接绕过（`electron/main.ts`）**
   - `v2.0.2` 中的 `assertNoSymlinkEscape` 依赖 `existsSync()` 查找首个已存在祖先目录，无法识别目标尚不存在的悬空符号链接。
   - `v2.0.3` 重写 `assertNoSymlinkEscape`：从 `vaultRealRoot` 逐级使用 `lstatSync` 检查所有组件；遇到符号链接时通过 `readlinkSync` 解析目标并递归校验全部剩余路径组件（拦截直接悬空链接、中间目录悬空链接、多跳悬空链接 `hop1 -> linkdir/nonexistent` 及循环引用，上限 16 层）。
   - `resolveVaultPath` 将目标路径归一化到 `vaultRealRoot`，兼容 macOS `/var` → `/private/var` 系统符号链接前缀，避免误拦合法笔记。

2. **内部状态路径 IPC 校验补全（`electron/main.ts`）**
   - 新增 `assertNotSymlink()` 保护内部状态目录与文件（含悬空符号链接与指向 Vault 内的内部符号链接）。
   - 为 `ensureZenNoteDir`、`chat:load`、`chat:save`、`chat:deleteAll`、`vault:syncSettings`、`vault:loadSettings`、`vault:saveEngineConfig` 与 `vault:loadEngineConfig` 补齐 `resolveVaultPath` 与 `assertNotSymlink` 校验；`chat:deleteAll` 删除前逐项确认非符号链接且为普通文件。

## 验证记录

- `bash scripts/check-security.sh`：✅ 通过
- `npx tsc --noEmit -p tsconfig.node.json && npx tsc --noEmit -p tsconfig.json`：✅ 零错误
- 8 项本地符号链接 PoC 回归（含直接悬空、已存在文件、中间目录悬空、双跳悬空、循环引用、内部目录符号链接及 2 项合法路径）：✅ `8/8` 全部符合预期
- macOS `WitNote-2.0.3.dmg`（`135M`）：✅ Developer ID 签名、Apple 双重公证（`.app` `11dcd0cb-c562-4ac9-83f9-d8a17bdcdcd2` + `.dmg` `ec236d4a-583f-43dc-ab65-0f82eae63c6a` 均 `Accepted`）、`stapler validate` & `spctl` 通过
- Linux `WitNote-2.0.3-amd64.deb`（`86M`，Ubuntu `24.04` 原生 `fpm` + GNU `ar` 封装，规避 macOS BSD `ar` 生成 `96B` 空归档缺陷）：✅ `dpkg-deb -I` 验收通过；直接从交付包 `resources/app.asar` 提取 `dist-electron/main.js`（确认包内 `version=2.0.3` 及全部 IPC 调用点）并在真实 Linux `ext4` 上执行 14 项 `GHSA-36jq-m986-89pq` PoC 复测：**`14/14` 全部通过**，零越界写入/删除副作用
