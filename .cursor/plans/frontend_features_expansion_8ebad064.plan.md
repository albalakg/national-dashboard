---
name: Frontend Features Expansion
overview: "Make the toolbar and sidebar sticky, then build two new views: Jobs/Hot Jobs View (job postings with trending occupations) and Skills Board (tech skills demand visualization)."
todos:
  - id: sticky-layout
    content: Make toolbar and sidebar sticky with proper positioning
    status: completed
  - id: jobs-store-api
    content: Create jobs store, API client, and mock data
    status: completed
  - id: jobs-components
    content: Build JobCard, HotJobsRanking, JobFilters components
    status: completed
  - id: jobs-view
    content: Create JobsView page with job listings and hot jobs
    status: completed
  - id: skills-store-api
    content: Create skills store, API client, and mock data
    status: completed
  - id: skills-components
    content: Build SkillsRadar, SkillTrendCard, SkillsGapAnalysis components
    status: completed
  - id: skills-view
    content: Create SkillsView page with skills visualization
    status: completed
  - id: router-nav-i18n
    content: Update router, sidebar navigation, and i18n translations
    status: completed
isProject: false
---

# Frontend Features Expansion

## 1. Sticky Toolbar and Sidebar

Update `[frontend/src/components/layout/AppLayout.vue](frontend/src/components/layout/AppLayout.vue)` and related layout components:

**AppHeader** - Add `sticky top-0 z-50`:

```vue
<header class="sticky top-0 z-50 bg-white border-b border-dashboard-border px-6 py-4">
```

**AppSidebar** - Add `sticky top-[header-height] h-[calc(100vh-header-height)]`:

```vue
<aside class="sticky top-[72px] h-[calc(100vh-72px)] w-64 bg-white border-e border-dashboard-border overflow-y-auto">
```

**AppLayout** - Adjust flex container to work with sticky elements.

---

## 2. Jobs/Hot Jobs View

New page at `/jobs` showing job postings with trending occupations index.

### Components

- `[frontend/src/views/JobsView.vue](frontend/src/views/JobsView.vue)` - Main page
- `[frontend/src/components/jobs/JobCard.vue](frontend/src/components/jobs/JobCard.vue)` - Individual job listing card
- `[frontend/src/components/jobs/HotJobsRanking.vue](frontend/src/components/jobs/HotJobsRanking.vue)` - Trending occupations sidebar
- `[frontend/src/components/jobs/JobFilters.vue](frontend/src/components/jobs/JobFilters.vue)` - Filter panel (region, industry, remote)

### Store

- `[frontend/src/stores/jobs.store.ts](frontend/src/stores/jobs.store.ts)` - Pinia store for job postings and hot jobs data

### API/Mock Data

- `[frontend/src/services/api/jobs.api.ts](frontend/src/services/api/jobs.api.ts)` - API client
- `[frontend/src/services/mock/jobs.mock.ts](frontend/src/services/mock/jobs.mock.ts)` - Mock data (job postings, hot jobs ranking)

### Features

- Job listings with company, location, salary range, posted date
- Hot Jobs index showing top trending occupations by demand growth
- Filters: region, industry, remote/hybrid options
- Pagination or infinite scroll

---

## 3. Skills Board View

New page at `/skills` showing tech skills demand visualization.

### Components

- `[frontend/src/views/SkillsView.vue](frontend/src/views/SkillsView.vue)` - Main page
- `[frontend/src/components/skills/SkillsRadar.vue](frontend/src/components/skills/SkillsRadar.vue)` - Radar chart for skill categories
- `[frontend/src/components/skills/SkillTrendCard.vue](frontend/src/components/skills/SkillTrendCard.vue)` - Individual skill with trend
- `[frontend/src/components/skills/SkillsGapAnalysis.vue](frontend/src/components/skills/SkillsGapAnalysis.vue)` - Supply vs demand visualization

### Store

- `[frontend/src/stores/skills.store.ts](frontend/src/stores/skills.store.ts)` - Pinia store for skills data

### API/Mock Data

- `[frontend/src/services/api/skills.api.ts](frontend/src/services/api/skills.api.ts)` - API client
- `[frontend/src/services/mock/skills.mock.ts](frontend/src/services/mock/skills.mock.ts)` - Mock data (skills demand, trends)

### Features

- Skills radar chart showing demand by category (Frontend, Backend, DevOps, Data, etc.)
- Top skills by demand growth with sparkline trends
- Gap analysis: skills in demand vs available workforce
- Filter by tech domain

---

## 4. Router and Navigation Updates

### Router

Update `[frontend/src/router/index.ts](frontend/src/router/index.ts)`:

```typescript
{ path: '/jobs', name: 'jobs', component: () => import('@/views/JobsView.vue') },
{ path: '/skills', name: 'skills', component: () => import('@/views/SkillsView.vue') },
```

### Sidebar Navigation

Update `[frontend/src/components/layout/AppSidebar.vue](frontend/src/components/layout/AppSidebar.vue)` to add Jobs and Skills nav items.

---

## 5. i18n Translations

Update `[frontend/src/i18n/locales/en.json](frontend/src/i18n/locales/en.json)` and `[frontend/src/i18n/locales/he.json](frontend/src/i18n/locales/he.json)`:

**English:**

```json
"nav": { ..., "jobs": "Jobs", "skills": "Skills" },
"jobs": {
  "title": "Job Postings",
  "hotJobs": "Hot Jobs",
  "filters": "Filters",
  "remote": "Remote",
  "hybrid": "Hybrid",
  "onsite": "On-site",
  "salary": "Salary",
  "posted": "Posted",
  "viewJob": "View Job"
},
"skills": {
  "title": "Skills Board",
  "demand": "Demand",
  "trend": "Trend",
  "gap": "Gap Analysis",
  "supplyVsDemand": "Supply vs Demand"
}
```

**Hebrew:**

```json
"nav": { ..., "jobs": "משרות", "skills": "מיומנויות" },
"jobs": {
  "title": "משרות פתוחות",
  "hotJobs": "משרות חמות",
  ...
},
"skills": {
  "title": "לוח מיומנויות",
  ...
}
```

---

## 6. Store Exports

Update `[frontend/src/stores/index.ts](frontend/src/stores/index.ts)` to export new stores.

---

## File Summary

**Modified files:**

- `frontend/src/components/layout/AppLayout.vue` - Sticky layout fixes
- `frontend/src/components/layout/AppHeader.vue` - Sticky header
- `frontend/src/components/layout/AppSidebar.vue` - Sticky sidebar + new nav items
- `frontend/src/router/index.ts` - New routes
- `frontend/src/stores/index.ts` - Export new stores
- `frontend/src/i18n/locales/en.json` - New translations
- `frontend/src/i18n/locales/he.json` - New translations

**New files:**

- `frontend/src/views/JobsView.vue`
- `frontend/src/views/SkillsView.vue`
- `frontend/src/components/jobs/JobCard.vue`
- `frontend/src/components/jobs/HotJobsRanking.vue`
- `frontend/src/components/jobs/JobFilters.vue`
- `frontend/src/components/jobs/index.ts`
- `frontend/src/components/skills/SkillsRadar.vue`
- `frontend/src/components/skills/SkillTrendCard.vue`
- `frontend/src/components/skills/SkillsGapAnalysis.vue`
- `frontend/src/components/skills/index.ts`
- `frontend/src/stores/jobs.store.ts`
- `frontend/src/stores/skills.store.ts`
- `frontend/src/services/api/jobs.api.ts`
- `frontend/src/services/api/skills.api.ts`
- `frontend/src/services/mock/jobs.mock.ts`
- `frontend/src/services/mock/skills.mock.ts`

