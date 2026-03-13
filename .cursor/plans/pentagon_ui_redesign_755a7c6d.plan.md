---
name: Pentagon UI Redesign
overview: Transform the Employment Dashboard from a conventional UI to a unique high-tech Pentagon design system featuring glassmorphism, glow effects, pentagon-shaped navigation, and a distinctive dark/light theme with electric cyan and vibrant purple accents.
todos:
  - id: design-tokens
    content: Update tailwind.config.js with Pentagon design system colors, dark mode, and animation utilities
    status: pending
  - id: theme-system
    content: Create useTheme.ts composable and integrate dark/light mode toggle
    status: pending
  - id: main-css
    content: Add glassmorphism classes, animations, tech-grid background, and reduced-motion support to main.css
    status: pending
  - id: pentagon-nav
    content: Create PentagonNav.vue and PentagonSegment.vue components with SVG-based interactive navigation
    status: pending
  - id: layout-update
    content: Restructure AppLayout.vue and AppHeader.vue with glassmorphic styling and pentagon nav integration
    status: pending
  - id: kpi-redesign
    content: Redesign KpiCard.vue with angular borders, glow effects, and gradient accents
    status: pending
  - id: chart-styling
    content: Add tech-frame styling to chart components (LineChart, BarChart, PieChart)
    status: pending
  - id: component-polish
    content: Update remaining components (buttons, inputs, modals) with Pentagon design system
    status: pending
isProject: false
---

# Pentagon UI Redesign Plan

## Current State

The app uses a conventional layout with:

- Standard header + sidebar navigation
- Light theme only (white/gray palette)
- Basic Tailwind styling without distinctive character
- No glassmorphism, glow effects, or pentagon geometry

## Design Transformation

### 1. Design Foundation

**New Design Tokens** ([tailwind.config.js](frontend/tailwind.config.js))

Extend Tailwind with the Pentagon design system colors:

```css
/* Dark Mode (default) */
--bg-primary: #0a0e1a;
--bg-secondary: #1a1f2e;
--bg-tertiary: #252a3d;
--accent-primary: #00d4ff;    /* Electric cyan */
--accent-secondary: #7c3aed;  /* Vibrant purple */
--accent-glow: rgba(0, 212, 255, 0.3);

/* Light Mode */
--bg-primary: #ffffff;
--bg-secondary: #f8fafc;
--accent-primary: #0066cc;
--accent-secondary: #6d28d9;
```

Add animation utilities for micro-interactions (pulse, glow, scale transforms).

---

### 2. Pentagon Navigation Hub

**New Component**: `frontend/src/components/pentagon/PentagonNav.vue`

Replace the sidebar with a central pentagon navigation hub:

```
        Dashboard
          /\
         /  \
   Regional    Industry
        |      |
    Skills ---- Jobs
```

Implementation approach:

- SVG-based pentagon with 5 clickable segments
- Each segment has hover glow effect with `--accent-primary`
- Active segment highlighted with gradient fill
- Positioned as floating navigation (can be toggled)
- Smooth 300ms rotation/pulse animations on interaction
- Keyboard navigable with visible focus states

---

### 3. Layout Restructuring

**Update** [AppLayout.vue](frontend/src/components/layout/AppLayout.vue):

```
+------------------------------------------+
|  Header (glassmorphism bar)              |
+------------------------------------------+
|                                          |
|     [Pentagon Nav]     [Content Area]    |
|     (floating/dock)    (main dashboard)  |
|                                          |
+------------------------------------------+
```

- Header: Glassmorphic sticky bar with blur backdrop
- Pentagon nav: Collapsible floating element (left side or overlay)
- Content: Full-width with subtle gradient background
- Add animated background grid/mesh pattern for tech aesthetic

---

### 4. Component Redesign

**Glassmorphic Cards** ([main.css](frontend/src/assets/styles/main.css)):

```css
.card-glass {
  background: rgba(26, 31, 46, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
}
```

**KPI Cards** ([KpiCard.vue](frontend/src/components/common/KpiCard.vue)):

- Angular/beveled borders (clip-path for pentagon corners)
- Gradient accent on left edge
- Glow pulse animation when data updates
- Icon with neon outline

**Chart Containers**:

- Tech-frame styling with corner accents
- Subtle scan-line animation on load
- Glow border on hover

**Buttons**:

- Gradient backgrounds (`accent-primary` to `accent-secondary`)
- Scale transform on hover (1.02)
- Glowing focus ring

**Inputs**:

- Dark background with subtle border
- Cyan glow on focus (`box-shadow: 0 0 0 3px var(--accent-glow)`)

---

### 5. Theme System

**New file**: `frontend/src/composables/useTheme.ts`

- Store theme preference in localStorage
- CSS custom properties for easy switching
- `prefers-color-scheme` media query support
- Theme toggle in header

**Update** [App.vue](frontend/src/App.vue):

- Apply theme class to root element
- Default to dark mode for high-tech aesthetic

---

### 6. Micro-Animations

**Add to** [main.css](frontend/src/assets/styles/main.css):

```css
/* Data pulse animation */
@keyframes data-pulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--accent-glow); }
  50% { box-shadow: 0 0 20px 5px var(--accent-glow); }
}

/* Tech grid background */
.bg-tech-grid {
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

### 7. File Changes Summary


| File                  | Action                                    |
| --------------------- | ----------------------------------------- |
| `tailwind.config.js`  | Add dark mode, design tokens, animations  |
| `main.css`            | Pentagon theme, glassmorphism, animations |
| `App.vue`             | Theme provider, dark mode default         |
| `AppLayout.vue`       | New layout structure                      |
| `AppHeader.vue`       | Glassmorphic styling, theme toggle        |
| `AppSidebar.vue`      | Remove (replaced by pentagon nav)         |
| `PentagonNav.vue`     | **New** - Pentagon navigation hub         |
| `PentagonSegment.vue` | **New** - Individual nav segment          |
| `KpiCard.vue`         | Angular styling, glow effects             |
| `useTheme.ts`         | **New** - Theme composable                |
| All chart components  | Tech-frame styling                        |


---

### 8. Accessibility Preserved

- WCAG AAA contrast (7:1) for body text in both themes
- Visible focus indicators with glow effect
- `prefers-reduced-motion` disables animations
- Keyboard navigation for pentagon segments
- RTL layout support maintained

---

## Visual Mockup (Conceptual)

```
Dark mode dashboard:

+-- Glassmorphic Header (blur, subtle cyan border) --+
|  Employment Dashboard        [EN|HE] [Theme] [🔔]  |
+----------------------------------------------------+
|                                                    |
|  [Pentagon]     +-- KPI Cards (beveled glass) --+  |
|    ◠    ◠      |  📊 Unemployment    📈 Jobs    |  |
|   /      \     |     3.8%  ↓-0.2%      12,450   |  |
|  ◠--------◠   +--------------------------------+  |
|   \      /     |                                |  |
|    ◠    ◠      |  [Line Chart - Tech Frame]    |  |
|    ▔▔▔▔▔       |  ═══════════════════════════  |  |
|                |                                |  |
+----------------------------------------------------+
```

