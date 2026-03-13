---
name: Base Frontend Implementation
overview: Setup Vue 3 frontend foundation with mock service layer, featuring 3 initial pages (Dashboard, Regional, Industry), TailwindCSS RTL support, Pinia stores, and dual-mode execution (standalone npm and Docker).
todos:
  - id: scaffold-project
    content: Create frontend folder structure, package.json, vite.config.ts, tailwind.config.js, tsconfig.json
    status: completed
  - id: setup-core
    content: Setup main.ts, App.vue, router/index.ts, and i18n with Hebrew/English locales
    status: completed
  - id: create-types
    content: Define TypeScript interfaces for indicators, regions, and API responses
    status: completed
  - id: mock-service
    content: Build mock service layer with data files (unemployment.json, regions.json, industries.json) and handlers
    status: completed
  - id: pinia-stores
    content: Create Pinia stores for indicators, regions, and UI state
    status: completed
  - id: common-components
    content: "Build common components: AppLayout, AppHeader, KpiCard, LoadingSpinner, LanguageToggle"
    status: completed
  - id: dashboard-view
    content: Implement DashboardView with KPI cards and unemployment trend chart
    status: completed
  - id: regional-view
    content: Implement RegionalView with regions table and comparison chart
    status: completed
  - id: industry-view
    content: Implement IndustryView with industry breakdown pie chart and table
    status: completed
  - id: docker-setup
    content: Create Dockerfile, nginx.conf, and .dockerignore for containerized deployment
    status: completed
isProject: false
---

# Base Frontend Implementation Plan

## Overview

Build the foundational Vue 3 frontend with a complete mock service layer, enabling development and testing without backend dependencies. The frontend will run both standalone (via npm) and in Docker.

## Architecture

```mermaid
graph TB
    subgraph FrontendApp [Vue 3 Frontend]
        Router[Vue Router]
        Views[Views/Pages]
        Components[Components]
        Stores[Pinia Stores]
        Composables[Composables]
    end
    
    subgraph ServiceLayer [Service Layer]
        ApiClient[API Client]
        MockService[Mock Service]
        RealService[Real Service - Future]
    end
    
    subgraph MockData [Mock Data Layer]
        MockIndicators[indicators.mock.ts]
        MockRegions[regions.mock.ts]
        MockJobs[jobs.mock.ts]
    end
    
    Views --> Stores
    Stores --> ApiClient
    ApiClient -->|USE_MOCK=true| MockService
    ApiClient -->|USE_MOCK=false| RealService
    MockService --> MockData
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/           # Shared components (Button, Card, Loader, etc.)
│   │   ├── charts/           # Chart wrapper components
│   │   └── layout/           # AppHeader, AppSidebar, Pentagon nav
│   ├── views/
│   │   ├── DashboardView.vue # National summary with KPI cards
│   │   ├── RegionalView.vue  # Map + regional breakdown
│   │   └── IndustryView.vue  # Industry breakdown charts
│   ├── stores/
│   │   ├── indicators.store.ts
│   │   ├── regions.store.ts
│   │   └── ui.store.ts       # Theme, language, sidebar state
│   ├── services/
│   │   ├── api/
│   │   │   ├── client.ts     # Base axios/fetch client
│   │   │   ├── indicators.api.ts
│   │   │   └── regions.api.ts
│   │   └── mock/
│   │       ├── index.ts      # Mock service router
│   │       ├── data/         # Static mock JSON data
│   │       │   ├── unemployment.json
│   │       │   ├── regions.json
│   │       │   └── industries.json
│   │       └── handlers/     # Mock response handlers
│   │           ├── indicators.mock.ts
│   │           └── regions.mock.ts
│   ├── composables/
│   │   ├── useIndicators.ts
│   │   ├── useRTL.ts
│   │   └── useTheme.ts
│   ├── i18n/
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── he.json       # Hebrew translations
│   │       └── en.json       # English translations
│   ├── router/
│   │   └── index.ts
│   ├── types/
│   │   ├── indicators.ts
│   │   ├── regions.ts
│   │   └── api.ts
│   ├── assets/
│   │   └── styles/
│   │       └── main.css      # Tailwind imports + custom styles
│   ├── App.vue
│   └── main.ts
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .env.example
├── .env.development
├── Dockerfile
└── README.md
```

## Initial Pages (3 Views)

### 1. Dashboard View (National Summary)
- 4 KPI cards: Unemployment rate, Job postings, Participation rate, Avg wage
- Line chart showing unemployment trend (last 12 months)
- Quick stats summary panel
- Language toggle (HE/EN)

### 2. Regional View
- Placeholder for future Leaflet map (static image for now)
- Table listing all regions with key metrics
- Region selector dropdown
- Bar chart comparing regions

### 3. Industry View
- Pie/donut chart showing employment by industry
- Table with industry breakdown
- Industry filter/search

## Mock Service Layer Design

The mock layer will simulate API delays and return realistic data:

```typescript
// services/mock/index.ts
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  if (USE_MOCK) {
    return mockHandler(endpoint, options);
  }
  return realApiCall(endpoint, options);
}
```

Mock data will include:
- 12 months of unemployment data by region
- 15 industry categories with employment numbers
- 7 regions (districts) with coordinates and stats
- Simulated loading delays (200-500ms)

## Key Files to Create

### Configuration Files
- `package.json` - Dependencies: vue, vue-router, pinia, vue-i18n, axios, tailwindcss, echarts, vue-echarts
- `vite.config.ts` - Dev server, proxy config, env variables
- `tailwind.config.js` - RTL plugin, custom theme colors
- `tsconfig.json` - TypeScript configuration
- `.env.example` / `.env.development` - `VITE_USE_MOCK=true`, `VITE_API_BASE_URL`

### Docker Files
- `Dockerfile` - Multi-stage build (node for build, nginx for serve)
- `.dockerignore` - Exclude node_modules, dist, etc.
- `nginx.conf` - SPA fallback routing

## Running the Application

### Standalone (npm)
```bash
cd frontend
npm install
npm run dev          # Development server at http://localhost:5173
npm run build        # Production build
npm run preview      # Preview production build
```

### Docker
```bash
docker build -t dash-frontend ./frontend
docker run -p 8080:80 dash-frontend
```

## Environment Configuration

| Variable | Development | Production |
|----------|-------------|------------|
| `VITE_USE_MOCK` | `true` | `false` |
| `VITE_API_BASE_URL` | `http://localhost:3000/api` | `/api` |

## Dependencies

```json
{
  "dependencies": {
    "vue": "^3.4",
    "vue-router": "^4.3",
    "pinia": "^2.1",
    "vue-i18n": "^9.10",
    "axios": "^1.6",
    "echarts": "^5.5",
    "vue-echarts": "^6.6"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0",
    "vite": "^5.2",
    "typescript": "^5.4",
    "tailwindcss": "^3.4",
    "tailwindcss-rtl": "^0.9",
    "postcss": "^8.4",
    "autoprefixer": "^10.4"
  }
}
```
