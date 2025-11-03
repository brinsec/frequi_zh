# FreqUI 文档

[English](index.en.md) | 简体中文

## 概述

FreqUI 是 [Freqtrade](https://github.com/freqtrade/freqtrade) 的基于 Web 的用户界面，Freqtrade 是一个开源的加密货币交易机器人。它提供了一个全面的仪表板，用于管理和监控您的交易策略。

## 架构

FreqUI 使用现代 Web 技术构建：

- **前端框架**：Vue 3 with TypeScript
- **构建工具**：Vite
- **UI 组件**：PrimeVue
- **样式**：Tailwind CSS 4
- **状态管理**：Pinia with persisted state plugin
- **图表**：ECharts 用于数据可视化
- **API 通信**：Axios 和 VueUse WebSockets

### 应用程序结构

应用程序遵循基于功能的组织：

```
src/
├── components/     # 可重用的 UI 组件
├── composables/    # Vue 组合式函数（useApi、useLoginInfo 等）
├── stores/         # Pinia 状态管理存储
│   ├── ftbot.ts           # 单个机器人管理
│   ├── ftbotwrapper.ts    # 多机器人聚合
│   ├── settings.ts        # UI 设置
│   ├── color.ts           # 主题颜色
│   └── layout.ts          # 布局配置
├── views/          # 基于功能的视图组件
├── router/         # Vue Router 配置
└── types/          # TypeScript 类型定义
```

## 主要功能

### 多机器人管理

- 同时连接和管理多个 Freqtrade 机器人实例
- 集中登录和身份验证
- 每个机器人的配置和监控

### 交易工作区

- 实时机器人状态和控制
- 实时交易监控和管理
- 手动交易执行
- 交易对列表管理
- 性能指标和分析

### 数据可视化

- 交互式蜡烛图
- 盈亏时间线
- 交易分布分析
- 跨机器人性能比较
- 基于 ECharts 的可视化

### 回测与分析

- 运行回测策略
- 查看历史回测结果
- 比较多个回测运行
- 详细的指标和统计

### 其他功能

- 市场数据下载
- 后台任务跟踪
- 机器人日志查看器
- 警报和通知系统
- 时区配置
- 主题自定义
- 响应式移动视图
- 可拖动的仪表板布局

## 开发设置

### 先决条件

- Node.js 22.x 或更高版本
- pnpm 包管理器
- 启用了 API 的正在运行的 Freqtrade 实例

### 安装

1. 克隆仓库：
   ```bash
   git clone https://github.com/freqtrade/frequi.git
   cd frequi
   ```

2. 安装依赖：
   ```bash
   pnpm install
   ```

3. 启动开发服务器：
   ```bash
   pnpm run dev
   ```

4. 在 `http://localhost:3000` 访问 UI

### 配置

#### Freqtrade API 设置

FreqUI 需要启用 API 的正在运行的 Freqtrade 实例。在您的 Freqtrade 配置中配置 CORS：

```json
{
  "api_server": {
    "enabled": true,
    "listen_ip_address": "0.0.0.0",
    "listen_port": 8080,
    "cors_origins": ["http://localhost:3000"]
  }
}
```

调整 `cors_origins` 以匹配您用于访问 FreqUI 的 URL。

## 部署

### Docker 部署

FreqUI 可以使用 Docker 部署：

```bash
docker compose up -d
```

这会在 3000 端口启动 FreqUI。更新到最新版本：

```bash
docker compose pull
docker compose up -d
```

### 生产构建

构建用于生产：

```bash
pnpm run build
```

构建产物将在 `dist/` 目录中。

## 测试

### 单元测试

```bash
pnpm run test:unit
```

### 端到端测试

```bash
pnpm run test:e2e
```

### 类型检查

```bash
pnpm run typecheck
```

## 贡献

### 代码风格

- 遵循现有的代码约定
- 使用 TypeScript 确保类型安全
- 遵循 Vue 3 Composition API 模式
- 使用 Pinia 进行状态管理
- 在适当的地方利用 VueUse 组合式函数

### 代码检查

在提交之前，运行：

```bash
pnpm run lint
```

### 文档

当进行影响文档的更改时：

1. 首先更新英文文档（`README.md`、`docs/index.en.md`）
2. 更新相应的中文文档
3. 确保所有链接保持有效
4. 测试代码示例

有关详细指南，请参阅主 README 中的"贡献文档"部分。

## 存储架构

应用程序使用 Pinia 存储进行状态管理：

- **ftbot**：管理单个机器人实例，处理 API 通信、WebSocket 连接和机器人特定状态
- **ftbotwrapper**：聚合多机器人状态，提供统一的接口来访问所有连接的机器人的数据
- **settings**：持久化 UI 首选项（时区、布局等）
- **color**：管理主题颜色和自定义
- **layout**：存储仪表板布局配置

有关可视化表示，请参阅 [FreqUI 存储图](FreqUI%20store%20diagram.drawio)。

## API 集成

FreqUI 通过以下方式与 Freqtrade 通信：

- **REST API**：用于机器人配置、交易管理和数据查询（使用 axios）
- **WebSockets**：用于机器人状态、交易和市场数据的实时更新（使用 VueUse）

`useApi` 和 `useLoginInfo` 组合式函数在整个应用程序中提供了对 API 功能的便捷访问。

## 许可证

FreqUI 根据 GNU General Public License v3.0 发布。有关详细信息，请参阅 [LICENSE](../LICENSE) 文件。

## 链接

- [Freqtrade 文档](https://www.freqtrade.io/)
- [Freqtrade GitHub](https://github.com/freqtrade/freqtrade)
- [FreqUI GitHub](https://github.com/freqtrade/frequi)
- [Freqtrade Discord](https://discord.gg/freqtrade)
