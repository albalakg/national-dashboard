---
name: Employment Dashboard Architecture
overview: Build an Israeli National Employment Dashboard using Node.js/Express/TypeScript backend, Vue 3/Pinia/TypeScript frontend, PostgreSQL/TimescaleDB database, and a separate Python microservice for ML forecasting.
todos:
  - id: setup-monorepo
    content: Initialize project structure with backend/, frontend/, ml-service/ directories and Docker Compose
    status: pending
  - id: backend-foundation
    content: Setup Node.js/Express/TypeScript with Prisma, Zod validation, and folder structure
    status: pending
  - id: database-schema
    content: Create PostgreSQL/TimescaleDB schema with dimension and fact tables using Prisma migrations
    status: pending
  - id: frontend-foundation
    content: Setup Vue 3/Vite/Pinia/TailwindCSS with vue-i18n RTL support
    status: pending
  - id: etl-connectors
    content: Build Node.js ETL connectors for CBS, data.gov.il, Adzuna, Google Trends with node-cron scheduler
    status: pending
  - id: api-routes
    content: Implement REST API routes for indicators, regions, jobs, and forecasts
    status: pending
  - id: pentagon-ui
    content: Build Pentagon-style navigation component in Vue 3
    status: pending
  - id: dashboard-views
    content: Create dashboard views with ECharts/Plotly charts and Vue Leaflet maps
    status: pending
  - id: ml-microservice
    content: Setup Python FastAPI microservice with Prophet forecasting
    status: pending
  - id: ai-chat
    content: Build AI chat interface with OpenAI integration
    status: pending
  - id: realtime-alerts
    content: Implement Socket.io for real-time indicator alerts
    status: pending
  - id: accessibility-rtl
    content: Ensure WCAG 2.1 compliance and full Hebrew RTL support
    status: pending
isProject: false
---

# Israeli National Employment Dashboard - Architecture Plan

## Architecture Overview

```mermaid
graph TB
    subgraph Frontend_Vue [Frontend - Vue 3 / TypeScript]
        UI[Pentagon UI Component]
        Charts[Charts - ECharts/Plotly]
        Maps[Maps - Vue Leaflet]
        Chat[AI Chat Interface]
        i18n[vue-i18n RTL/Hebrew]
        Store[Pinia State Store]
    end
    
    subgraph Backend_Node [Backend - Node.js / Express]
        API[REST API Routes]
        Auth[Auth - JWT/Passport]
        Cache[Redis Cache Layer]
        WS[Socket.io - Alerts]
        ETL[ETL Jobs - node-cron]
    end
    
    subgraph ML_Service [Python ML Microservice]
        Prophet[Prophet Forecasting]
        Anomaly[Anomaly Detection]
        FastAPIml[FastAPI Endpoints]
    end
    
    subgraph DataLayer [Data Layer]
        DB[(PostgreSQL/TimescaleDB)]
        Redis[(Redis)]
    end
    
    subgraph DataSources [External Data Sources]
        CBS[CBS API]
        DataGov[data.gov.il]
        Adzuna[Adzuna Jobs]
        Trends[Google Trends]
    end
    
    Frontend_Vue --> Backend_Node
    Backend_Node --> ML_Service
    Backend_Node --> DataLayer
    ETL --> DataSources
    ETL --> DB
    API --> DB
    ML_Service --> DB
```



## Tech Stack

### Backend (Node.js)

- **Runtime**: Node.js 20 LTS + TypeScript 5.x
- **Framework**: Express.js with strict TypeScript
- **ORM**: Prisma (excellent TS support, migrations) or TypeORM (better TimescaleDB integration)
- **Validation**: Zod for schema validation
- **Auth**: Passport.js + JWT
- **Cache**: ioredis for Redis
- **WebSocket**: Socket.io for real-time alerts
- **ETL Scheduler**: node-cron + custom pipeline logic
- **HTTP Client**: Axios for external API calls

### Frontend (Vue 3)

- **Framework**: Vue 3.4+ with Composition API
- **Build Tool**: Vite 5.x
- **State Management**: Pinia
- **Router**: Vue Router 4
- **UI/Styling**: TailwindCSS 3.x with RTL plugin
- **Charts**: Apache ECharts (vue-echarts) or Plotly.js
- **Maps**: @vue-leaflet/vue-leaflet
- **i18n**: vue-i18n v11 + @vueuse/core for RTL direction
- **HTTP Client**: Axios with typed API client
- **Form Validation**: VeeValidate + Zod

### ML Microservice (Python)

- **Framework**: FastAPI
- **Forecasting**: Prophet, scikit-learn
- **Data Processing**: pandas, numpy
- **Communication**: REST API called by Node.js backend

### Database

- **Primary**: PostgreSQL 16 with TimescaleDB extension
- **Cache**: Redis 7.x
- **Migrations**: Prisma Migrate or TypeORM migrations

### DevOps

- Docker + Docker Compose for all services
- Environment-based configuration

---

## Project Structure

```
dashboard/
├── backend/                    # Node.js Express API
│   ├── src/
│   │   ├── api/
│   │   │   ├── routes/         # Express route handlers
│   │   │   │   ├── indicators.routes.ts
│   │   │   │   ├── regions.routes.ts
│   │   │   │   ├── jobs.routes.ts
│   │   │   │   ├── forecasts.routes.ts
│   │   │   │   └── chat.routes.ts
│   │   │   ├── middleware/     # Auth, validation, error handling
│   │   │   └── index.ts
│   │   ├── services/           # Business logic layer
│   │   │   ├── indicators.service.ts
│   │   │   ├── ml-client.service.ts    # Calls Python ML service
│   │   │   └── chat.service.ts
│   │   ├── etl/                # Data ingestion pipelines
│   │   │   ├── scheduler.ts    # node-cron setup
│   │   │   ├── connectors/
│   │   │   │   ├── cbs.connector.ts
│   │   │   │   ├── datagov.connector.ts
│   │   │   │   ├── adzuna.connector.ts
│   │   │   │   └── trends.connector.ts
│   │   │   └── transformers/   # Data normalization
│   │   ├── db/
│   │   │   ├── prisma/         # Prisma schema & migrations
│   │   │   └── repositories/   # Data access layer
│   │   ├── config/             # Environment config
│   │   ├── types/              # TypeScript interfaces
│   │   └── app.ts              # Express app setup
│   ├── tests/
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # Vue 3 SPA
│   ├── src/
│   │   ├── components/
│   │   │   ├── pentagon/       # Pentagon navigation
│   │   │   ├── charts/         # Chart wrapper components
│   │   │   ├── maps/           # Leaflet map components
│   │   │   ├── chat/           # AI chat interface
│   │   │   └── common/         # Shared UI components
│   │   ├── views/              # Page components
│   │   │   ├── DashboardView.vue
│   │   │   ├── RegionalView.vue
│   │   │   ├── IndustryView.vue
│   │   │   ├── ForecastView.vue
│   │   │   └── ChatView.vue
│   │   ├── stores/             # Pinia stores
│   │   │   ├── indicators.store.ts
│   │   │   ├── regions.store.ts
│   │   │   ├── jobs.store.ts
│   │   │   └── user.store.ts
│   │   ├── composables/        # Vue composables
│   │   │   ├── useIndicators.ts
│   │   │   ├── useRTL.ts
│   │   │   └── useWebSocket.ts
│   │   ├── services/           # API client
│   │   │   └── api.client.ts
│   │   ├── i18n/
│   │   │   ├── locales/
│   │   │   │   ├── he.json
│   │   │   │   └── en.json
│   │   │   └── index.ts
│   │   ├── router/
│   │   ├── assets/
│   │   └── App.vue
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── ml-service/                 # Python ML microservice
│   ├── app/
│   │   ├── api/
│   │   │   └── forecasts.py
│   │   ├── models/
│   │   │   ├── prophet_model.py
│   │   │   └── anomaly_detector.py
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Database Schema

Same dimensional model as original plan:

**Dimension Tables:**

- `dim_regions` - Districts, cities, coordinates
- `dim_industries` - NACE industry codes
- `dim_occupations` - ISCO occupation codes  
- `dim_skills` - Skills taxonomy

**Fact Tables (TimescaleDB hypertables):**

- `fact_unemployment` - Unemployment rates time-series
- `fact_job_postings` - Job postings from Adzuna
- `fact_labor_participation` - Labor force data
- `fact_wages` - Wage statistics
- `fact_google_trends` - Search trend data
- `fact_business_openings` - Business registrations

---

## Key Implementation Details

### Backend API Structure

Express routes with Zod validation:

```typescript
// Example: GET /api/indicators/unemployment
router.get('/unemployment', 
  validate(getUnemploymentSchema),
  asyncHandler(indicatorsController.getUnemployment)
);
```

### ML Service Integration

Node.js backend calls Python ML service via HTTP:

```typescript
// ml-client.service.ts
async getForecast(indicator: string, horizon: number) {
  const response = await axios.post(`${ML_SERVICE_URL}/forecast`, {
    indicator, horizon
  });
  return response.data;
}
```

### Vue 3 Pinia Store Pattern

```typescript
// stores/indicators.store.ts
export const useIndicatorsStore = defineStore('indicators', () => {
  const unemployment = ref<UnemploymentData[]>([]);
  const loading = ref(false);
  
  async function fetchUnemployment(params: DateRange) {
    loading.value = true;
    unemployment.value = await api.getUnemployment(params);
    loading.value = false;
  }
  
  return { unemployment, loading, fetchUnemployment };
});
```

### RTL/i18n Setup

```typescript
// i18n/index.ts
import { createI18n } from 'vue-i18n';
import he from './locales/he.json';
import en from './locales/en.json';

export const i18n = createI18n({
  locale: 'he',
  fallbackLocale: 'en',
  messages: { he, en }
});
```

---

## Service Communication Flow

```mermaid
sequenceDiagram
    participant Vue as Vue 3 Frontend
    participant Node as Node.js Backend
    participant Redis as Redis Cache
    participant DB as PostgreSQL
    participant ML as Python ML Service
    
    Vue->>Node: GET /api/forecasts/unemployment
    Node->>Redis: Check cache
    alt Cache hit
        Redis-->>Node: Cached forecast
    else Cache miss
        Node->>ML: POST /forecast
        ML->>DB: Query historical data
        DB-->>ML: Time series data
        ML-->>Node: Forecast results
        Node->>Redis: Store in cache
    end
    Node-->>Vue: Forecast response
```



---

## Development Phases

### Phase 1: Foundation

- Initialize monorepo structure
- Setup Node.js/Express backend with TypeScript
- Setup Vue 3/Vite/Pinia frontend
- Docker Compose with PostgreSQL/TimescaleDB + Redis
- Database schema and Prisma setup

### Phase 2: Core Backend

- REST API routes for all indicators
- JWT authentication
- Redis caching layer
- ETL connectors (CBS, data.gov.il, Adzuna, Google Trends)
- node-cron scheduler for data ingestion

### Phase 3: Frontend Dashboard

- Pentagon navigation component
- Chart components with ECharts/Plotly
- Interactive map with Vue Leaflet
- i18n with Hebrew RTL support
- Pinia stores and API integration

### Phase 4: ML Service

- FastAPI Python microservice
- Prophet forecasting models
- Anomaly detection
- Integration with Node.js backend

### Phase 5: Advanced Features

- AI chat interface (OpenAI integration)
- Real-time alerts with Socket.io
- Hot Jobs index algorithm
- Learning recommendations

### Phase 6: Polish

- WCAG 2.1 accessibility audit
- Performance optimization
- Error handling and monitoring
- Documentation

