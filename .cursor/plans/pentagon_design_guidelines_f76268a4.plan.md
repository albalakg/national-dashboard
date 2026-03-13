---
name: Pentagon Design Guidelines
overview: Create a comprehensive design guidelines rule file that enforces Pentagon-style, high-tech UI/UX patterns while ensuring accessibility and readability for the Israeli Employment Dashboard.
todos:
  - id: create-rule
    content: Create .cursor/rules/design-guidelines.mdc with full design system specifications
    status: pending
  - id: verify-structure
    content: Ensure .cursor/rules/ directory exists before creating the file
    status: pending
isProject: false
---

# Pentagon Design Guidelines Rule

## Overview

Create a Cursor rule file at `.cursor/rules/design-guidelines.mdc` that will be applied when working with frontend UI files (`*.tsx`, `*.css`, `*.scss`). This rule will guide the agent to build consistent, accessible, high-tech Pentagon-style interfaces.

## Rule File Location

`[.cursor/rules/design-guidelines.mdc](.cursor/rules/design-guidelines.mdc)` (new file)

## Design System Elements to Include

### 1. Pentagon Visual Language

- **Geometric shapes**: Pentagon-based navigation, angular containers, beveled edges
- **Grid system**: 5-segment layouts reflecting the pentagon concept
- **Angular accents**: 72° and 108° angles (pentagon internal angles)

### 2. High-Tech Aesthetic

- **Glassmorphism**: Subtle blur effects with transparency
- **Glow effects**: Neon-style highlights on interactive elements
- **Gradient accents**: Linear gradients for depth and dimension
- **Micro-animations**: Smooth transitions, subtle pulses on data updates
- **Data visualization style**: HUD-inspired overlays, scan-line effects

### 3. Color System (Both Modes)

**Dark Mode:**

- Background: Deep navy/charcoal (`#0a0e1a`, `#1a1f2e`)
- Primary accent: Electric cyan (`#00d4ff`)
- Secondary accent: Vibrant purple (`#7c3aed`)
- Success/Warning/Error states

**Light Mode:**

- Background: Clean white/light gray (`#ffffff`, `#f8fafc`)
- Primary accent: Deep blue (`#0066cc`)
- Secondary accent: Rich purple (`#6d28d9`)
- Maintained contrast ratios for accessibility

### 4. Typography (Accessibility-First)

- **Minimum font sizes**: 16px body, 14px captions
- **Line height**: 1.5-1.75 for readability
- **Font stack**: Modern sans-serif (Inter, Rubik for Hebrew)
- **Contrast ratios**: WCAG AAA (7:1) for body text

### 5. Component Patterns

- Pentagon navigation hub
- KPI cards with angular borders
- Chart containers with tech-frame styling
- Form inputs with glowing focus states
- Buttons with gradient backgrounds and hover animations
- Modal/dialog patterns with backdrop blur

### 6. RTL & Accessibility

- Full RTL support for Hebrew
- Focus indicators visible in both themes
- Screen reader friendly
- Keyboard navigation patterns
- Motion-reduced alternatives

### 7. Spacing & Layout

- 8px base unit grid system
- Consistent padding/margin scales
- Responsive breakpoints

## Key Principles (Rule Content)

1. **Pentagon-first**: Use pentagon geometry as the primary visual motif
2. **High-tech, not cluttered**: Clean layouts despite futuristic styling
3. **Readable always**: Never sacrifice legibility for aesthetics
4. **Accessible by default**: WCAG 2.1 AA minimum compliance
5. **RTL-aware**: All layouts must work in both LTR and RTL

