<<<<<<< HEAD
# CampusLoop — Frontend Demo

A frontend-only Next.js application for the CampusLoop campus recycling concept.

## Tech stack
- Next.js 15 + React 19
- TypeScript
- Tailwind CSS 4
- Recharts
- Lucide React
- React Context API + LocalStorage (demo persistence)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

For a production build:
```bash
npm run build
```

## Project structure
```text
src/
├── app/                 # Explicit route files (dashboard, admin, volunteer)
├── components/
│   ├── views/           # One UI module per dashboard page
│   ├── Shell.tsx        # Shared sidebar/header layout
│   ├── Widgets.tsx      # Shared stats and status widgets
│   └── WorkspacePage.tsx# Route-to-view composition
├── hooks/
│   └── useWorkspace.ts  # Shared page state and actions
├── lib/
│   ├── data.ts          # Demo seed data
│   └── store.tsx        # Context store and LocalStorage persistence
└── types/               # Shared TypeScript types
```

## Routes
- `/dashboard`
- `/dashboard/submit`
- `/dashboard/rewards`
- `/dashboard/history`
- `/volunteer`
- `/admin/students`
- `/admin/rewards`
- `/admin/finance`
- `/admin/analytics`
- `/admin/settings`

## Important limitation
This project intentionally has no backend, server API, or database. Data is stored in the current browser using LocalStorage. It does not synchronize between different users or devices. All financial and impact figures are demonstration data and must not be presented as verified operational results.
=======
# CampusLoop
>>>>>>> 692276ca38574c297525b32f64b9439d846cd40c
