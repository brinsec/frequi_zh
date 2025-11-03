# FreqUI Documentation

English | [简体中文](index.zh-CN.md)

## Overview

FreqUI is the web-based user interface for [Freqtrade](https://github.com/freqtrade/freqtrade), an open-source cryptocurrency trading bot. It provides a comprehensive dashboard for managing and monitoring your trading strategies.

## Architecture

FreqUI is built with modern web technologies:

- **Frontend Framework**: Vue 3 with TypeScript
- **Build Tool**: Vite
- **UI Components**: PrimeVue
- **Styling**: Tailwind CSS 4
- **State Management**: Pinia with persisted state plugin
- **Charts**: ECharts for data visualization
- **API Communication**: Axios and VueUse WebSockets

### Application Structure

The application follows a feature-based organization:

```
src/
├── components/     # Reusable UI components
├── composables/    # Vue composables (useApi, useLoginInfo, etc.)
├── stores/         # Pinia stores for state management
│   ├── ftbot.ts           # Individual bot management
│   ├── ftbotwrapper.ts    # Multi-bot aggregation
│   ├── settings.ts        # UI settings
│   ├── color.ts           # Theme colors
│   └── layout.ts          # Layout configuration
├── views/          # Feature-based view components
├── router/         # Vue Router configuration
└── types/          # TypeScript type definitions
```

## Key Features

### Multi-Bot Management

- Connect and manage multiple Freqtrade bot instances simultaneously
- Centralized login and authentication
- Per-bot configuration and monitoring

### Trading Workspace

- Real-time bot status and controls
- Live trade monitoring and management
- Manual trade execution
- Pair list management
- Performance metrics and analytics

### Data Visualization

- Interactive candlestick charts
- Profit/loss timelines
- Trade distribution analysis
- Performance comparisons across bots
- ECharts-powered visualizations

### Backtesting & Analysis

- Run backtesting strategies
- View historical backtest results
- Compare multiple backtest runs
- Detailed metrics and statistics

### Additional Features

- Market data download
- Background job tracking
- Bot log viewer
- Alert and notification system
- Timezone configuration
- Theme customization
- Responsive mobile views
- Draggable dashboard layouts

## Development Setup

### Prerequisites

- Node.js 22.x or higher
- pnpm package manager
- A running Freqtrade instance with API enabled

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/freqtrade/frequi.git
   cd frequi
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm run dev
   ```

4. Access the UI at `http://localhost:3000`

### Configuration

#### Freqtrade API Setup

FreqUI requires a running Freqtrade instance with the API enabled. Configure CORS in your Freqtrade configuration:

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

Adjust the `cors_origins` to match the URL you use to access FreqUI.

## Deployment

### Docker Deployment

FreqUI can be deployed using Docker:

```bash
docker compose up -d
```

This starts FreqUI on port 3000. Update to the latest version:

```bash
docker compose pull
docker compose up -d
```

### Production Build

Build for production:

```bash
pnpm run build
```

The build artifacts will be in the `dist/` directory.

## Testing

### Unit Tests

```bash
pnpm run test:unit
```

### End-to-End Tests

```bash
pnpm run test:e2e
```

### Type Checking

```bash
pnpm run typecheck
```

## Contributing

### Code Style

- Follow the existing code conventions
- Use TypeScript for type safety
- Follow Vue 3 Composition API patterns
- Use Pinia for state management
- Leverage VueUse composables where appropriate

### Linting

Before committing, run:

```bash
pnpm run lint
```

### Documentation

When making changes that affect documentation:

1. Update the English documentation first (`README.md`, `docs/index.en.md`)
2. Update the corresponding Chinese documentation
3. Ensure all links remain valid
4. Test code examples

See the "Contributing to Documentation" section in the main README for detailed guidelines.

## Store Architecture

The application uses Pinia stores for state management:

- **ftbot**: Manages individual bot instances, handles API communication, WebSocket connections, and bot-specific state
- **ftbotwrapper**: Aggregates multi-bot state, provides unified interface for accessing data across all connected bots
- **settings**: Persists UI preferences (timezone, layout, etc.)
- **color**: Manages theme colors and customization
- **layout**: Stores dashboard layout configuration

For a visual representation, see the [FreqUI store diagram](FreqUI%20store%20diagram.drawio).

## API Integration

FreqUI communicates with Freqtrade via:

- **REST API**: For bot configuration, trade management, and data queries (using axios)
- **WebSockets**: For real-time updates of bot status, trades, and market data (using VueUse)

The `useApi` and `useLoginInfo` composables provide convenient access to API functionality throughout the application.

## License

FreqUI is released under the GNU General Public License v3.0. See the [LICENSE](../LICENSE) file for details.

## Links

- [Freqtrade Documentation](https://www.freqtrade.io/)
- [Freqtrade GitHub](https://github.com/freqtrade/freqtrade)
- [FreqUI GitHub](https://github.com/freqtrade/frequi)
- [Freqtrade Discord](https://discord.gg/freqtrade)
