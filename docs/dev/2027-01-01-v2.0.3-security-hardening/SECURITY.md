# WitNote v2.0.3 安全加固记录

- **发布日期**：2027-01-01（GitHub Release 上线：2027-01-01T22:49:58Z / 北京时间 2027-01-02 06:49:58）
- **Commit / Tag**：`327f4ff1db8eb816fabc4d564b449e4338bf6c98` / `v2.0.3` · [GitHub Release](https://github.com/hooosberg/WitNote/releases/tag/v2.0.3)
- **适用版本**：WitNote 开源 Electron 版 `v2.0.3`（建议所有用户升级）

## 加固概要

1. **Vault 路径与符号链接边界校验加固**
   - 重写路径边界校验逻辑，强化跨路径与符号链接校验并保留 macOS 系统目录兼容，避免合法笔记误拦。

2. **内部工作区状态访问保护**
   - 为内部工作区状态目录及读写/清理操作补齐统一的路径与符号链接校验。

> 注：涉及未公开协调披露的细节暂不在此处展开；待协调结案后再同步补充相关编号与致谢。

## 验证记录

- `bash scripts/check-security.sh`：✅ 通过
- `npx tsc --noEmit -p tsconfig.node.json && npx tsc --noEmit -p tsconfig.json`：✅ 零错误
- 本地安全回归测试：✅ `8/8` 全部通过
- macOS `WitNote-2.0.3.dmg`（`135M`）：✅ Developer ID 签名、Apple 双重公证（`Accepted`）、`stapler validate` & `spctl` 通过
- Linux `WitNote-2.0.3-amd64.deb`（`86M`，Ubuntu `24.04` 原生 `fpm` + GNU `ar` 封装，规避 macOS BSD `ar` 生成 `96B` 空归档缺陷）：✅ `dpkg-deb -I` 验收通过，真实 Linux `ext4` 上 `resources/app.asar` 安全回归验证 **`14/14` 全部通过**
