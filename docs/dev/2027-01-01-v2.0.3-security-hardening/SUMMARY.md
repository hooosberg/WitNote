# WitNote v2.0.3 开发周期收官总结

> 周期编号：`2027-01-01-v2.0.3-security-hardening`  
> 维护者：[@hooosberg](https://github.com/hooosberg)  
> 发布日期：2027-01-01（Release 上线时间：2027-01-01T22:49:58Z / 北京时间 2027-01-02 06:49:58）  
> 周期状态：✅ **已发布上线**

---

## 本周期目标与完成情况

| 分类 | 内容 | 结果 |
| :--- | :--- | :--- |
| **安全加固** | 强化 Vault 路径与符号链接边界校验，补齐内部工作区状态访问保护 | ✅ 已合并（`327f4ff`） |
| **扫描卫生** | 调整 `v2.0.2` 安全文档措辞以避开密钥前缀字面量误报；`scripts/check-security.sh` 与 `tsc --noEmit` 零错误 | ✅ 扫描通过 |
| **三端发包与实测** | macOS `arm64` DMG（Developer ID + 双重 Apple 公证）、Windows `x64`/`arm64` 安装包、Linux `x86_64` AppImage / `amd64` deb（Ubuntu `24.04` 原生封装，真实 Linux `ext4` 上 `app.asar` 安全回归 `14/14` 通过） | ✅ 5 件套 SHA-256 全通 |
| **线上发布** | `v2.0.3` 已设为 `Latest`（`publishedAt: 2027-01-01T22:49:58Z`），6 个资产齐全且字节大小与 Digest 全部一致（总约 `576 MB`） | ✅ 通过 |

---

## 关键交付物与日志

- [`SECURITY.md`](./SECURITY.md)：`v2.0.3` 安全加固与验证摘要
- [`RELEASE_NOTES.md`](./RELEASE_NOTES.md)：与 GitHub Release `v2.0.3` 对齐的发布说明、字节大小与 SHA-256 清单
- 线上发布页：[WitNote v2.0.3](https://github.com/hooosberg/WitNote/releases/tag/v2.0.3)

## 本周期工程与发版经验

- **`.deb` 打包避坑**：在 macOS 上通过 BSD `ar` 封装 `.deb` 会产生空归档缺陷；以后统一在 Ubuntu `24.04` 环境原生构建并解包 `resources/app.asar` 在真实 `ext4` 上验证回归用例。
- **大包上传时段与并发**：晚间网络拥塞期间单路与多路上传易跌至数十 KB/s 并触发低速超时重传；改在早间非高峰时段采用 5 路并行 HTTP/1.1 上传，全部 5 个安装包（约 `576 MB`）`142` 秒首轮 `HTTP 201` 完成（峰值聚合约 `4.2 MB/s`）。

## 维护边界说明

- 本仓库（`hooosberg/WitNote`）仅维护 **开源 Electron 版**，当前版本线为 `v2.0.x`（最新为 `v2.0.3`）。
- 苹果 App Store 原生 Swift/SwiftUI 版独立开发、独立发版，版本号与开源 Electron 版相互独立。
