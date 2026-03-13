# Employment Dashboard Frontend

Vue 3 frontend application for the Israeli National Employment Dashboard.

## Features

- Dashboard with KPI cards and unemployment trend chart
- Regional view with comparison table and bar chart
- Industry breakdown with pie chart and detailed table
- Hebrew/English language support with RTL
- Mock service layer for development without backend

## Tech Stack

- Vue 3.4+ with Composition API
- TypeScript 5.x
- Vite 5.x
- Pinia (state management)
- Vue Router 4
- TailwindCSS 3.x
- ECharts (via vue-echarts)
- vue-i18n (internationalization)

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The app will be available at http://localhost:5173

### Build

```bash
# Type check and build for production
npm run build

# Preview production build
npm run preview
```

## Docker

### Build Docker Image

```bash
docker build -t dash-frontend .
```

### Run Container

```bash
docker run -p 8080:80 dash-frontend
```

The app will be available at http://localhost:8080

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_USE_MOCK` | `true` | Use mock data instead of real API |
| `VITE_API_BASE_URL` | `http://localhost:3000/api` | Backend API base URL |

## Project Structure

```
src/
├── assets/styles/    # CSS and Tailwind styles
├── components/
│   ├── charts/       # ECharts wrapper components
│   ├── common/       # Shared UI components
│   └── layout/       # App layout components
├── composables/      # Vue composables
├── i18n/             # Internationalization
│   └── locales/      # HE/EN translation files
├── router/           # Vue Router configuration
├── services/
│   ├── api/          # API client layer
│   └── mock/         # Mock service layer
├── stores/           # Pinia stores
├── types/            # TypeScript interfaces
└── views/            # Page components
```
