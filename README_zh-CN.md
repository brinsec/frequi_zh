# FreqUI

[English](README.md) | 简体中文

[![在 Visual Studio Code 中打开](https://img.shields.io/static/v1?logo=visualstudiocode&label=&message=Open%20in%20Visual%20Studio%20Code&labelColor=2c2c32&color=007acc&logoColor=007acc)](https://open.vscode.dev/freqtrade/frequi)
[![Freqtrade CI](https://github.com/freqtrade/frequi/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/freqtrade/frequi/actions/)

Freqtrade 用户界面，使用 [Vue.js](https://vuejs.org/) 和 [primevue](https://primevue.org/) 构建。

## 警告

本项目仍处于早期阶段（可视为 alpha 版本），尚不稳定，不建议用于生产环境。

## 运行此项目

使用 FreqUI 需要 [freqtrade](https://github.com/freqtrade/freqtrade) 已经设置并运行。
在较新版本（2021.2 及更新版本）中，freqUI 已内置于 freqtrade，因此除非您想修改 freqUI，否则不再需要手动设置 freqUI。
此终端用户设置的说明可在 [freqtrade API 文档](https://www.freqtrade.io/en/stable/rest-api/)中找到。

### 运行独立版本的 FreqUI

使用 Docker，您也可以运行预构建的 FreqUI Docker 镜像。

```bash
docker compose up -d
```

这将启动一个预构建的容器，FreqUI 运行在 3000 端口 - 默认为最新版本的 freqUI。
您可以使用 `docker compose pull` 更新到最新版本的 UI。

请注意：这是 FreqUI 的独立版本，仍然需要正确配置的 freqtrade 机器人。
您需要在 freqtrade 中正确配置 [CORS](https://www.freqtrade.io/en/stable/rest-api/#cors)，以允许 FreqUI 连接到 API。

## 开发者项目设置

它需要 [freqtrade](https://github.com/freqtrade/freqtrade) 在同一主机上运行，并在 `localhost:8080` 下启用 API。您可以使用 webpack 代理（端口可以在 `vue.config.js` 中更改）- 或直接连接到 API（推荐）。

您还必须根据 [freqtrade 文档](https://www.freqtrade.io/en/stable/rest-api/#cors)正确配置 freqtrade 的 CORS。
最有可能的是，正确的条目将是 `http://localhost:3000` 或 `http://127.0.0.1:3000` - 但 URL 必须与您用于访问 FreqUI 的 URL 匹配。
端口可能会有所不同，因此请检查您使用的 URL。

### 项目设置

```
pnpm install
```

### 编译并热重载以进行开发

```
pnpm run dev
```

### 编译并压缩用于生产

```
pnpm run build
```

### 检查和修复文件

```
pnpm run lint
```

### 构建并运行 Docker 版本

```
docker-compose build
docker-compose up -d

# 使用 http://localhost:3000/ 访问
```


### 自定义配置

请参阅[配置参考](https://cli.vuejs.org/config/)。

## 在没有 vscode 的情况下为 docker 设置项目（在开发容器内开发）

### 构建开发 Docker 镜像并以分离模式运行容器

```
cd .devcontainer
docker-compose up -d
```

### 进入 web-service 容器并启动服务

```
docker-compose exec web /bin/bash
```

然后

```
pnpm run dev
```

## 在 Linux 上为 vscode 和 docker 设置项目（在开发容器内开发）

目标是非常快速地拥有一个完整的、隔离的开发环境。

### 如果需要，安装缺少的工具

按照[入门](https://code.visualstudio.com/docs/remote/containers#_getting-started)部分操作。

### 构建您的开发容器

视图 > 命令面板 > 输入：Remote-Containers rebuild container

### 启动您的本地服务器

```
pnpm run dev
```

现在您拥有有用的 vscode 扩展、git 支持和项目的命令历史记录。

## 贡献文档

### 维护多语言文档

FreqUI 提供多语言文档支持。**英文文档是真实来源**，所有更新应首先在英文文档中进行。

#### 更新文档的工作流程

1. **更新英文文档**：对 `README.md` 或 `docs/index.en.md` 进行更改
2. **同步中文文档**：将相应的更改应用到 `README_zh-CN.md` 或 `docs/index.zh-CN.md`
3. **保持技术术语一致**：使用以下术语约定：
   - Freqtrade → Freqtrade（保持英文）
   - Bot → 机器人
   - API → API（保持英文）
   - Docker → Docker（保持英文）
   - Trading → 交易
   - Strategy → 策略
   - Backtesting → 回测

#### 验证文档

在提交之前，请确保：
- 相对链接在两种语言版本中均有效
- 代码示例在两种版本中保持相同
- 徽章和外部链接正常工作
- 运行 `pnpm run lint` 以检查 Markdown 格式
- 运行 `pnpm run docs:check` 以验证所有 i18n 文档文件是否存在

有关更多详细信息，请参阅 `docs/index.zh-CN.md` 中的文档指南。
