# MiniDock · 小程序坞

MiniDock（小程序坞）是 [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) **v2.2.3** 的精简分支，只保留「小程序（Mini Apps）」板块，用来聚合各种 AI 的网页版。基于上游代码（MIT 协议），非 Cherry 官方发行版。

> **MiniDock** is a mini-apps-only fork of Cherry Studio v2.2.3 (MIT). The desktop app boots straight into the Mini Apps module; chat, assistants, agents, knowledge base, paintings, translate, code, files, notes, marketplace and scheduled tasks are removed from the UI **and from the main process**.

## 保留的能力

- **小程序板块**：小程序安装（本地包/内置/在线）、启动、卸载、更新、固定到侧边栏、多标签与会话保活
- **启动台**：只放「添加到启动台」的常用小程序，支持拖拽排序；需要时在「小程序」页随时添加/移除
- **小程序沙箱运行时**：独立分区、受限协议、权限审核（网络、存储、文件、剪贴板、通知）与调用审计
- **网页登录态**：每个小程序跑在自己的持久化分区里，Cookie / localStorage 由 Chromium 保存，关掉再打开仍是登录状态；宿主不接触账号密码。要整体搬走请直接复制 `%APPDATA%\CherryStudio`，应用内不再提供备份
- **必要设置**：通用、外观、通知、数据（本地数据目录/缓存/日志保留/重置）、关于、设置内搜索
- **桌面外壳**：标签栏、侧边栏（只含小程序）、窗口分离、多语言、主题、自动更新

## 已移除

| 层 | 移除内容 |
| --- | --- |
| 渲染层 | 聊天/助手、Agent、知识库、画板、翻译、代码、文件、笔记、市场、定时任务；供应商/模型设置与默认模型选择；对应的路由、页面、组件、hooks、i18n 引用 |
| 备份 | 本地备份/恢复、自动备份、WebDAV / S3 / 坚果云；备份设置页与相关 IPC 一并移除（网页小程序的登录态本来就不在备份里） |
| 主进程 | `src/main/ai` 整栈（AI 服务与流式管理、agent runtime、agent session、MCP、技能、本地模型、渠道、可观测性）、`features/{apiGateway,browser,knowledge,fileProcessing}`、远程接入、计算机使用、代码 CLI、诊断上传、术语/话题命名、模型同步与供应商注册表更新 |
| IPC / Data API | 上述能力的 IPC handlers、服务注册与专属 Data API 端点；保留的路由若被误调用会直接返回「not available in this build」 |
| 小程序宿主 AI | 小程序 manifest 的 `ai.*` 方法与 `ai` 权限命名空间；需要 AI 的小程序请直接在自己的网页里调用模型服务 |
| 其他 | 相关单元测试、共享测试辅助、语音/截图等既有遗留入口 |

**仍然保留**：Electron 桌面外壳、SQLite 数据层与迁移、文件与通知服务，以及小程序运行时本身。历史聊天/知识库数据表仍然留在 schema 里（没有代码再读写它们），这样已有的数据目录可以原样打开、不会被迁移拦住。

## 目录结构

```
src/
  main/                 Electron 主进程
    features/miniApp/   小程序安装器、沙箱运行时、权限能力
    data/               SQLite schema、数据服务、Data API handlers
    services/           窗口、更新、通知、文件等系统服务
    core/               生命周期、窗口、调度、安全
  preload/              IPC 桥
  renderer/             渲染层（仅 miniApps + 必要 settings）
    pages/miniApps/     小程序列表、详情、安装面板、显示设置
    pages/settings/     通用、外观、通知、数据、关于
    components/MiniApp/ 小程序 WebView 容器、权限/更新弹窗
    layouts / route     标签页外壳、路由
  shared/               共享类型、数据 API 契约、IPC schema
packages/               内部包（ui、aiCore、provider-registry 等）
```

## 开发与构建

环境要求：Node.js ≥ 24.12、pnpm 12.6。

```bash
pnpm install

# 类型检查
pnpm typecheck:web     # 渲染层
pnpm typecheck:node    # 主进程 / preload / shared

# 构建
npx electron-vite build
```

启动开发模式（已在 Windows + Node 24 + pnpm 12 上验证）：

```bash
# 1. 依赖装完后先确认 electron 二进制存在（pnpm 12 默认不跑依赖的 postinstall）
node node_modules/electron/install.js

# 2. 如果上一步下载/解压异常，可手工补齐：
#    解压 electron-v<version>-<platform>-<arch>.zip 到 node_modules/electron/dist，
#    再写入 electron 可执行文件名（Windows 为 electron.exe）
node -e "require('fs').writeFileSync('node_modules/electron/path.txt','electron.exe')"

# 3. 启动
npx electron-vite dev
```

说明：

- `better-sqlite3` v13 使用 N-API 预编译（`node_modules/better-sqlite3/prebuilds/win32-x64.node`），**不需要** `electron-rebuild`
- 不要直接跑 `pnpm dev`：它还会执行 `prepare:system-speech`、`rebuild:electron`、`download:binaries`，分别用于语音、原生模块重编译和 CLI 工具（mise/bun/uv/rg），小程序运行都不需要；跳过还能避免这些步骤的下载失败
- 启动日志里的 `BinaryManager ... version marker missing` 属于上述未下载的 CLI 工具，不影响小程序
- 开发模式使用独立数据目录 `%APPDATA%\CherryStudioDev`（macOS 为 `~/Library/Application Support/CherryStudioDev`）；已有旧数据目录时会恢复上次打开的标签，删除该目录即可从「小程序」页干净启动

## macOS 构建

Release 同时提供 macOS 包（`MiniDock-<version>-<arch>.dmg` / `.zip`）：

- `x64`：Intel / 黑苹果
- `arm64`：Apple Silicon

构建由 GitHub Actions 在对应的 macOS runner 上完成，未签名、未公证。首次打开如果被 Gatekeeper 拦住：

```bash
xattr -cr /Applications/MiniDock.app
open /Applications/MiniDock.app
```

macOS 首次启动同样会尝试接管旧的 `~/Library/Application Support/CherryStudio` 配置（小程序列表与登录态）。

## 当前状态

- `typecheck:web`、`typecheck:node`、`electron-vite build` 均通过
- 主进程只注册桌面外壳、数据层与小程序运行时需要的服务；AI/Agent/MCP/知识库服务不再初始化
- 精简时删除了被移除功能的专属测试，`pnpm test` 不再作为完整门禁
- 上游的 `.github/workflows` 依赖 Cherry 官方仓库的 secrets/runner，在本仓库大概率不可用
- `pnpm-workspace.yaml` 中设置 `minimumReleaseAge: 0`：上游 lockfile 含比 pnpm 默认窗口更新的包，否则无法安装

## 后续可做

主进程 AI 栈已经拆除；剩下的主要是数据层里的历史表和数据服务（聊天、知识库、供应商等）。它们只占仓库体积，不参与小程序运行时。若要继续瘦身，可以按「表 → 数据服务 → Data API schema → 迁移兼容」的顺序整组删除，并保留已有数据目录的只读兼容。

## 许可证与致谢

基于 [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) v2.2.3，遵循 [LICENSE](./LICENSE)（MIT）。本项目非 Cherry 官方发行版，与 CherryHQ 无隶属关系；原项目的版权与许可声明予以保留。
