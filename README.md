# VisitorOS — Visitor Registration & Status Board

A responsive React + TypeScript visitor management dashboard built against the supplied **Frontend Coding Assignment — Visitor Registration Wizard with Status Board**.

## Features

- Three-step visitor registration wizard with per-step validation.
- Visitor name validation (required, minimum 3 characters).
- Contact validation (10-digit Indian mobile number, optional `+91` prefix).
- Purpose dropdown and searchable host picker with a no-results state.
- Back/edit navigation preserves all entered fields.
- Review screen with section-level Edit actions.
- In-memory visit state with browser persistence for the status board.
- Guarded state machine: `PENDING → APPROVED | DENIED`, `APPROVED → CHECKED_IN`, `CHECKED_IN → CHECKED_OUT`.
- Contextual row actions only; denied and checked-out visits have no actions.
- Stretch goal: All / Pending / On premises filters with live counts.
- Responsive layout, accessible labels, empty search state, and toast feedback.

## Stack and design decisions

- **React 19 + TypeScript + Vite** for a typed, component-driven frontend.
- **Zustand** for shared wizard/visit state. State stays in memory, matching the assignment requirement; refreshing resets the mock session.
- **React Hook Form + Zod** for field-level validation and keeping validation close to each wizard step.
- **CSS** for a lightweight, responsive visual system without a component-library dependency.
- State transitions are centralized and checked against an explicit transition map. UI buttons are rendered from the current state, and the store independently rejects illegal transitions.

The assignment explicitly calls for mock data and no backend/authentication. This project intentionally does not add either.

## Requirements

- Node.js 20.19+ (Node 22 recommended)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173**.

## Production build

```bash
npm run build
npm run preview
```

Vite writes the optimized static build to `dist/`.

## Project structure

```text
src/
  App.tsx                  Dashboard, wizard, status board and workflow UI
  main.tsx                 React entry point
  styles.css               Responsive design system and component styles
  types.ts                 Visit, host, state and draft types
  lib/validation.ts        Zod schemas
  store/useVisitorStore.ts Zustand store, seed data and transition guard
```

## Demo data

Hosts: Manish R (`EMP-77`), Sricharan (`EMP-31`), Dheeraj S (`EMP-52`). The board starts with representative sample visits, including the assignment's Priya Sharma record. New registrations are inserted at the top as `PENDING`.

## Preview

Run `npm run dev` and visit **http://localhost:5173**. A public hosted preview is not included because no deployment account or hosting target was provided.
