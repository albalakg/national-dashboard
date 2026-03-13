---
name: Complete Missing Features
overview: "Build all remaining features: Forecast View (ML predictions), AI Chat View (natural language queries), Regional Map (Leaflet integration), and Pentagon Navigation (5-segment radial component)."
todos:
  - id: forecast-feature
    content: Create ForecastView with chart, scenario selector, metrics, store, API, mock data, and types
    status: pending
  - id: chat-feature
    content: Create ChatView with message components, input, suggestions, store, API, mock data, and types
    status: pending
  - id: map-feature
    content: Create RegionalMap with Leaflet, GeoJSON, legend, and integrate into RegionalView
    status: pending
  - id: pentagon-feature
    content: Create PentagonNav with SVG segments, hover/click interactions, and layout toggle
    status: pending
  - id: router-nav-i18n
    content: Update router, sidebar navigation, and i18n translations for new features
    status: pending
isProject: false
---

# Complete Missing Features Plan

## Current State

The frontend has 5 working views (Dashboard, Regional, Industry, Jobs, Skills) with mock data. Missing features:

- Forecast View (route/view not implemented, i18n keys exist)
- AI Chat View (route/view not implemented, i18n keys exist)
- Regional Map (Leaflet placeholder in `RegionalView.vue`)
- Pentagon Navigation (using standard sidebar instead)

---

## 1. Forecast View

Create a new view at `/forecasts` for ML-powered unemployment predictions.

### Files to Create

- `[frontend/src/views/ForecastView.vue](frontend/src/views/ForecastView.vue)` - Main forecast page
- `[frontend/src/components/forecasts/ForecastChart.vue](frontend/src/components/forecasts/ForecastChart.vue)` - Line chart with confidence intervals
- `[frontend/src/components/forecasts/ScenarioSelector.vue](frontend/src/components/forecasts/ScenarioSelector.vue)` - Toggle optimistic/base/pessimistic
- `[frontend/src/components/forecasts/ForecastMetrics.vue](frontend/src/components/forecasts/ForecastMetrics.vue)` - Prediction accuracy metrics
- `[frontend/src/components/forecasts/index.ts](frontend/src/components/forecasts/index.ts)` - Barrel export
- `[frontend/src/stores/forecasts.store.ts](frontend/src/stores/forecasts.store.ts)` - Pinia store
- `[frontend/src/services/api/forecasts.api.ts](frontend/src/services/api/forecasts.api.ts)` - API client
- `[frontend/src/services/mock/handlers/forecasts.mock.ts](frontend/src/services/mock/handlers/forecasts.mock.ts)` - Mock data
- `[frontend/src/types/forecasts.ts](frontend/src/types/forecasts.ts)` - TypeScript types

### ForecastChart Features

- ECharts line chart with historical data + forecast projection
- Confidence interval bands (using `markArea`)
- Three scenario overlays (optimistic/base/pessimistic)
- Date range selector

---

## 2. AI Chat View

Create a chat interface at `/chat` for natural language data queries.

### Files to Create

- `[frontend/src/views/ChatView.vue](frontend/src/views/ChatView.vue)` - Main chat page
- `[frontend/src/components/chat/ChatMessage.vue](frontend/src/components/chat/ChatMessage.vue)` - Individual message bubble
- `[frontend/src/components/chat/ChatInput.vue](frontend/src/components/chat/ChatInput.vue)` - Message input with send button
- `[frontend/src/components/chat/ChatSuggestions.vue](frontend/src/components/chat/ChatSuggestions.vue)` - Suggested query chips
- `[frontend/src/components/chat/index.ts](frontend/src/components/chat/index.ts)` - Barrel export
- `[frontend/src/stores/chat.store.ts](frontend/src/stores/chat.store.ts)` - Pinia store for messages
- `[frontend/src/services/api/chat.api.ts](frontend/src/services/api/chat.api.ts)` - API client
- `[frontend/src/services/mock/handlers/chat.mock.ts](frontend/src/services/mock/handlers/chat.mock.ts)` - Mock responses
- `[frontend/src/types/chat.ts](frontend/src/types/chat.ts)` - TypeScript types

### Chat Features

- Message history with user/assistant bubbles
- Suggested queries in Hebrew: "מה שיעור האבטלה?", "מהן המשרות החמות?"
- Typing indicator during "API" response
- Auto-scroll to latest message
- RTL-aware message alignment

---

## 3. Regional Map (Leaflet Integration)

Replace the placeholder in `RegionalView.vue` with an interactive Leaflet map.

### Files to Create/Modify

- `[frontend/src/components/maps/RegionalMap.vue](frontend/src/components/maps/RegionalMap.vue)` - Leaflet map component
- `[frontend/src/components/maps/MapLegend.vue](frontend/src/components/maps/MapLegend.vue)` - Color legend
- `[frontend/src/components/maps/index.ts](frontend/src/components/maps/index.ts)` - Barrel export
- `[frontend/src/assets/geojson/israel-districts.json](frontend/src/assets/geojson/israel-districts.json)` - Israeli districts GeoJSON

### Modifications

- `[frontend/src/views/RegionalView.vue](frontend/src/views/RegionalView.vue)` - Replace map placeholder with `RegionalMap`

### Map Features

- Choropleth map showing unemployment by district
- Click on region to select/highlight
- Tooltip on hover showing stats
- Color scale from green (low unemployment) to red (high)
- Sync with existing region selector dropdown

### Dependencies

```bash
npm install @vue-leaflet/vue-leaflet leaflet
npm install -D @types/leaflet
```

---

## 4. Pentagon Navigation

Create a 5-segment radial navigation component.

### Files to Create

- `[frontend/src/components/pentagon/PentagonNav.vue](frontend/src/components/pentagon/PentagonNav.vue)` - Main SVG-based pentagon
- `[frontend/src/components/pentagon/PentagonSegment.vue](frontend/src/components/pentagon/PentagonSegment.vue)` - Individual segment
- `[frontend/src/components/pentagon/index.ts](frontend/src/components/pentagon/index.ts)` - Barrel export

### Pentagon Segments (from MVP plan)

1. **Core Metrics** (מדדי ליבה) - Dashboard, unemployment, wages
2. **Supply/Demand** (היצע וביקוש) - Jobs, job seekers ratio
3. **Fast Pulse** (דופק מהיר) - Industry trends, business activity
4. **Analytics** (אנליטיקה וחיזוי) - Forecasts, ML predictions
5. **Interactive** (פיצ'רים אינטראקטיביים) - Chat, hot jobs

### Modifications

- `[frontend/src/components/layout/AppLayout.vue](frontend/src/components/layout/AppLayout.vue)` - Add toggle between sidebar and pentagon mode
- `[frontend/src/stores/ui.store.ts](frontend/src/stores/ui.store.ts)` - Add `navMode: 'sidebar' | 'pentagon'`

### Pentagon Features

- SVG-based with CSS transitions
- Hover highlight on segments
- Click to navigate to section
- Active segment indicator
- Responsive scaling
- Accessible keyboard navigation

---

## 5. Router and i18n Updates

### Router Updates (`[frontend/src/router/index.ts](frontend/src/router/index.ts)`)

Add routes:

```typescript
{ path: '/forecasts', name: 'forecasts', component: () => import('@/views/ForecastView.vue') },
{ path: '/chat', name: 'chat', component: () => import('@/views/ChatView.vue') },
```

### Sidebar Updates (`[frontend/src/components/layout/AppSidebar.vue](frontend/src/components/layout/AppSidebar.vue)`)

Add nav items for Forecasts and Chat.

### i18n Updates

Add to `[frontend/src/i18n/locales/en.json](frontend/src/i18n/locales/en.json)` and `[frontend/src/i18n/locales/he.json](frontend/src/i18n/locales/he.json)`:

**English:**

```json
"forecasts": {
  "title": "Unemployment Forecasts",
  "scenario": "Scenario",
  "optimistic": "Optimistic",
  "base": "Base",
  "pessimistic": "Pessimistic",
  "confidence": "Confidence Interval",
  "horizon": "Forecast Horizon",
  "months": "months",
  "accuracy": "Model Accuracy"
},
"chat": {
  "title": "AI Assistant",
  "placeholder": "Ask about employment data...",
  "send": "Send",
  "suggestions": "Try asking:",
  "thinking": "Thinking..."
}
```

**Hebrew:**

```json
"forecasts": {
  "title": "תחזיות אבטלה",
  "scenario": "תרחיש",
  "optimistic": "אופטימי",
  "base": "בסיסי",
  "pessimistic": "פסימי",
  "confidence": "רווח בר-סמך",
  "horizon": "אופק התחזית",
  "months": "חודשים",
  "accuracy": "דיוק המודל"
},
"chat": {
  "title": "עוזר AI",
  "placeholder": "שאל על נתוני תעסוקה...",
  "send": "שלח",
  "suggestions": "נסה לשאול:",
  "thinking": "חושב..."
}
```

---

## 6. Store and Type Exports

Update `[frontend/src/stores/index.ts](frontend/src/stores/index.ts)`:

```typescript
export { useForecastsStore } from './forecasts.store'
export { useChatStore } from './chat.store'
```

Update `[frontend/src/types/index.ts](frontend/src/types/index.ts)`:

```typescript
export * from './forecasts'
export * from './chat'
```

Update `[frontend/src/services/mock/index.ts](frontend/src/services/mock/index.ts)`:

```typescript
export * from './handlers/forecasts.mock'
export * from './handlers/chat.mock'
```

---

## File Summary

### New Files (26 total)

**Forecasts (9 files):**

- `frontend/src/views/ForecastView.vue`
- `frontend/src/components/forecasts/ForecastChart.vue`
- `frontend/src/components/forecasts/ScenarioSelector.vue`
- `frontend/src/components/forecasts/ForecastMetrics.vue`
- `frontend/src/components/forecasts/index.ts`
- `frontend/src/stores/forecasts.store.ts`
- `frontend/src/services/api/forecasts.api.ts`
- `frontend/src/services/mock/handlers/forecasts.mock.ts`
- `frontend/src/types/forecasts.ts`

**Chat (9 files):**

- `frontend/src/views/ChatView.vue`
- `frontend/src/components/chat/ChatMessage.vue`
- `frontend/src/components/chat/ChatInput.vue`
- `frontend/src/components/chat/ChatSuggestions.vue`
- `frontend/src/components/chat/index.ts`
- `frontend/src/stores/chat.store.ts`
- `frontend/src/services/api/chat.api.ts`
- `frontend/src/services/mock/handlers/chat.mock.ts`
- `frontend/src/types/chat.ts`

**Maps (4 files):**

- `frontend/src/components/maps/RegionalMap.vue`
- `frontend/src/components/maps/MapLegend.vue`
- `frontend/src/components/maps/index.ts`
- `frontend/src/assets/geojson/israel-districts.json`

**Pentagon (3 files):**

- `frontend/src/components/pentagon/PentagonNav.vue`
- `frontend/src/components/pentagon/PentagonSegment.vue`
- `frontend/src/components/pentagon/index.ts`

### Modified Files (8 total)

- `frontend/src/router/index.ts` - Add forecasts and chat routes
- `frontend/src/components/layout/AppSidebar.vue` - Add new nav items
- `frontend/src/components/layout/AppLayout.vue` - Pentagon toggle
- `frontend/src/views/RegionalView.vue` - Replace map placeholder
- `frontend/src/stores/index.ts` - Export new stores
- `frontend/src/stores/ui.store.ts` - Add navMode state
- `frontend/src/types/index.ts` - Export new types
- `frontend/src/services/mock/index.ts` - Export new mocks
- `frontend/src/i18n/locales/en.json` - Add translations
- `frontend/src/i18n/locales/he.json` - Add translations

