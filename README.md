# 番茄钟 (Pomodoro)

轻量化跨平台桌面番茄钟客户端，基于 Tauri 2 + Vue 3 构建。

## 功能

- **标准番茄钟**：专注 25min / 短休 5min / 长休 15min，支持自定义时长
- **循环机制**：完成 4 轮专注后自动进入长休息（间隔可配置）
- **系统托盘**：最小化到托盘，后台计时，右键快捷操作
- **桌面通知**：阶段结束时系统原生通知 + 音效提醒
- **数据统计**：每日/每周番茄数量、专注时长趋势图
- **任务备注**：每次番茄可添加待办标签
- **双主题**：深色/浅色自动切换，跟随系统偏好
- **窗口置顶**：可配置窗口置顶模式

## 技术栈

- **前端**: Vue 3 + Pinia + Vue Router + TypeScript
- **后端**: Rust / Tauri 2
- **构建**: Vite + Tauri CLI

## 环境依赖

| 工具 | 版本要求 |
|------|---------|
| Node.js | ≥ 18.x |
| Rust | ≥ 1.70 (安装: https://rustup.rs) |
| Tauri CLI | `cargo install tauri-cli` |
| Windows | Visual Studio C++ Build Tools |
| macOS | Xcode Command Line Tools |
| Linux | `libwebkit2gtk-4.1-dev` 等 |

## 快速开始

```bash
# 安装前端依赖
npm install

# 开发模式（仅前端预览）
npm run dev

# 开发模式（完整桌面应用）
cargo tauri dev

# 生产构建
cargo tauri build
```

构建产物位于 `src-tauri/target/release/bundle/`。

## 项目结构

```
src/                  # Vue 3 前端
├── main.ts           # 入口
├── App.vue           # 根组件
├── router/           # 路由配置
├── stores/           # Pinia 状态管理
│   ├── timer.ts      # 计时核心
│   ├── settings.ts   # 用户配置（自动持久化）
│   └── statistics.ts # 番茄统计
├── composables/      # 可组合逻辑
│   ├── useTimer.ts   # 计时引擎（含页面隐藏补偿）
│   ├── useSound.ts   # Web Audio 音效
│   └── useTheme.ts   # 主题管理
├── components/       # UI 组件
│   ├── ProgressRing.vue
│   ├── TimerControls.vue
│   ├── ModeSelector.vue
│   ├── DurationEditor.vue
│   ├── StatsCards.vue
│   ├── TaskInput.vue
│   └── SettingsGroup.vue
├── views/            # 页面视图
├── types/            # TypeScript 类型
├── utils/            # 工具函数
└── assets/styles/    # CSS 变量与全局样式

src-tauri/            # Rust 后端
├── Cargo.toml
├── tauri.conf.json   # 窗口/打包配置
├── capabilities/     # 权限声明
└── src/
    ├── main.rs       # 入口
    ├── lib.rs        # 插件注册 + 窗口事件
    ├── tray.rs       # 系统托盘
    └── commands.rs   # Tauri 命令
```
