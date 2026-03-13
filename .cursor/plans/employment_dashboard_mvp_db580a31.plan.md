---
name: Employment Dashboard MVP
overview: Build an Israeli National Employment Dashboard with a Pentagon-style UI, featuring real-time labor market indicators, job postings analytics, forecasting models, and an AI-powered chat interface - using FastAPI backend, Vue/TypeScript frontend, and PostgreSQL database.
todos:
  - id: setup-project
    content: "Initialize project structure: backend (FastAPI), frontend (Vite+Vue+TS), Docker Compose with PostgreSQL and Redis"
    status: completed
  - id: setup-database
    content: Design and create database schema with dimension and fact tables for all indicators
    status: completed
  - id: backend-foundation
    content: "Implement FastAPI foundation: routes structure, auth middleware, database connection, Pydantic schemas"
    status: completed
  - id: frontend-foundation
    content: Setup Vue frontend with TailwindCSS RTL, i18n (HE/EN), routing, and API client
    status: completed
  - id: etl-cbs
    content: Build ETL connector for CBS (למ"ס) API - unemployment, wages, labor participation data
    status: completed
  - id: etl-datagov
    content: Build ETL connector for data.gov.il CKAN API - business registrations and local authority data
    status: completed
  - id: etl-adzuna
    content: Build ETL connector for Adzuna job postings API with deduplication
    status: completed
  - id: pentagon-ui
    content: Implement Pentagon-style navigation component with five segments
    status: completed
  - id: dashboard-national
    content: Build national summary dashboard with KPI cards and trend charts
    status: completed
  - id: dashboard-regional
    content: Build regional view with interactive map (Leaflet) and heat overlay
    status: completed
  - id: ml-forecasting
    content: Implement Prophet-based forecasting models for unemployment predictions
    status: completed
  - id: ai-chat
    content: Build AI chat interface for natural language data queries
    status: completed
  - id: alerts-system
    content: Implement real-time alerts for significant indicator changes
    status: completed
  - id: accessibility
    content: Ensure WCAG 2.1 compliance and full RTL support across all components
    status: completed
isProject: false
---

# Israeli National Employment Dashboard - Development Plan

## Architecture Overview

```mermaid
graph TB
    subgraph Frontend [Frontend - Vue/TypeScript]
        UI[Pentagon UI]
        Charts[Charts - Plotly/Recharts]
        Maps[Maps - Leaflet]
        Chat[AI Chat Interface]
        i18n[RTL/i18n Support]
    end
    
    subgraph Backend [Backend - FastAPI]
        API[REST API]
        Auth[Auth - JWT/OAuth2]
        Cache[Redis Cache]
        WS[WebSocket - Alerts]
    end
    
    subgraph DataLayer [Data Layer]
        ETL[ETL Pipeline - Prefect]
        DB[(PostgreSQL/TimescaleDB)]
        ML[ML Models - Prophet/LSTM]
    end
    
    subgraph DataSources [External Data Sources]
        CBS[CBS API - Official Stats]
        DataGov[data.gov.il - CKAN API]
        Adzuna[Adzuna Job API]
        PyTrends[Google Trends]
        GitHub[GitHub/StackOverflow API]
    end
    
    Frontend --> Backend
    Backend --> DataLayer
    ETL --> DataSources
    ETL --> DB
    API --> DB
    ML --> DB
```



## Tech Stack

- **Backend**: Python 3.11+, FastAPI, SQLAlchemy, Pydantic, Prefect (ETL)
- **Frontend**: Vue 18, TypeScript, Vite, TailwindCSS, Recharts/Plotly, Leaflet, Vue-i18next
- **Database**: PostgreSQL with TimescaleDB extension for time-series data
- **Cache**: Redis for API response caching
- **ML/Analytics**: Prophet, scikit-learn, pandas, numpy
- **AI Chat**: OpenAI API or local LLM integration
- **DevOps**: Docker, Docker Compose

## Project Structure

```
dashboard/
├── backend/
│   ├── app/
│   │   ├── api/          # FastAPI routes
│   │   ├── core/         # Config, security, dependencies
│   │   ├── models/       # SQLAlchemy models
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── services/     # Business logic
│   │   └── etl/          # Data ingestion pipelines
│   ├── ml/               # Forecasting models
│   ├── tests/
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/   # Vue components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # API client
│   │   ├── i18n/         # Translations
│   │   └── styles/       # Tailwind config
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Phase 1: Foundation Setup

### Database Schema (Core Tables)

- `dim_regions` - Geographic dimensions (districts, cities)
- `dim_industries` - Industry classification (NACE codes)
- `dim_occupations` - Occupation classification (ISCO codes)
- `dim_skills` - Skills taxonomy
- `fact_unemployment` - Unemployment rates time-series
- `fact_job_postings` - Job postings from Adzuna/scraped sources
- `fact_labor_participation` - Labor force participation data
- `fact_wages` - Wage statistics
- `fact_google_trends` - Search trend data
- `fact_business_openings` - Business registration data

### Backend Foundation

- FastAPI project setup with proper structure
- Database connection with SQLAlchemy async
- JWT authentication middleware
- CORS and security headers
- OpenAPI documentation

### Frontend Foundation

- Vite + Vue + TypeScript setup
- TailwindCSS with RTL support
- i18n configuration (Hebrew/English)
- Basic routing structure
- API client with axios/fetch

## Phase 2: ETL Pipeline Development

### Data Connectors to Implement

1. **CBS (למ"ס) API** - Unemployment, participation, wages (monthly/quarterly)
2. **data.gov.il CKAN** - Business registrations, local authority data (weekly/monthly)
3. **Adzuna Job API** - Job postings (hourly/daily)
4. **PyTrends** - Google search trends for employment terms (daily)
5. **GitHub/StackOverflow** - Tech skills demand (weekly)

### ETL Key Components

- Prefect flows for scheduled data ingestion
- Data normalization (ISCO/NACE mapping, date standardization)
- Deduplication logic for job postings
- Change data capture logging
- Error handling and retry mechanisms

## Phase 3: Core Dashboard UI (Pentagon Design)

### Pentagon Navigation Component

Five segments representing:

1. **Core Metrics** (מדדי ליבה) - Unemployment, participation, wages
2. **Supply/Demand** (היצע וביקוש) - Job postings, job seekers ratio
3. **Fast Pulse** (דופק מהיר) - Google trends, business activity
4. **Analytics/Forecasting** (אנליטיקה וחיזוי) - ML predictions, scenarios
5. **Interactive Features** (פיצ'רים אינטראקטיביים) - Chat, hot jobs, recommendations

### Dashboard Views

- **National Summary** - KPI cards, trend charts, time range selector
- **Industry View** - Breakdown by sector with drill-down
- **Regional View** - Interactive map with heat overlay
- **Skills Board** - Tech skills demand visualization

## Phase 4: Analytics and Forecasting

### Indicators to Calculate

- Unemployment rate, participation rate
- Job posting volume and "recruitment friction" index
- Supply/demand ratio by region and industry
- Wage percentiles and trends

### ML Models

- **Prophet** - Time-series forecasting for unemployment
- **Anomaly Detection** - Spike detection in job postings/search trends
- **Scenario Generation** - Optimistic/base/pessimistic projections

## Phase 5: Interactive Features

### AI Chat Assistant

- Natural language interface for data queries
- Integration with backend API for dynamic responses
- Example queries: "מה שיעור האבטלה בתל אביב?", "מהן המשרות החמות?"

### Hot Jobs Index

- Algorithm to detect trending occupations
- Real-time ranking by demand growth

### Learning Recommendations

- Gap analysis between supply and demand
- Course recommendations from external sources (Coursera, CampusIL)

### Flexibility Index

- Percentage of remote/hybrid jobs by industry

## Data Sources Summary (from specification images)


| Source               | Data Type                           | Frequency         | Access Method            |
| -------------------- | ----------------------------------- | ----------------- | ------------------------ |
| CBS (למ"ס)           | Unemployment, wages, participation  | Monthly-Quarterly | HTTP API with User-Agent |
| Employment Service   | Job seekers, training participation | Monthly           | PDF/CSV scraping         |
| data.gov.il          | Business registrations, local data  | Weekly-Monthly    | CKAN API                 |
| Adzuna               | Job postings                        | Hourly-Daily      | REST API (rate limited)  |
| Google Trends        | Search trends                       | Daily             | pytrends library         |
| GitHub/StackOverflow | Tech skills trends                  | Weekly-Monthly    | REST APIs                |


## Key Implementation Notes

- All APIs require rate limiting and caching to avoid quota issues
- CBS data covers businesses with 5+ employees only - supplement with Adzuna
- Google Mobility Reports discontinued in 2022 - use alternatives
- WCAG 2.1 accessibility compliance required throughout
- Full RTL support with Vue-i18next

