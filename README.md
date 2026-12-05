# TaskFlow

A full-stack task management system built step by step as a learning project.

**Stack:** React (Vite) · Node.js · Express · MongoDB (coming in Phase 3) · JWT auth (Phase 4)

## Project structure

```
taskflow/
├── backend/          Node.js + Express REST API (port 5000)
│   ├── server.js
│   └── package.json
└── frontend/         React + Vite SPA (port 5173)
    ├── src/
    └── package.json
```

## Getting started

**Prerequisites:** Node.js 18+ and npm.

### Backend

```powershell
cd backend
npm install
npm run dev
```

Runs on http://localhost:5000

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173

Run both in separate terminals during development.

## Progress

- [x] **Phase 1** — Project initialization (Express server, Vite React app)
- [ ] **Phase 2** — Express fundamentals (routes, in-memory CRUD)
- [ ] **Phase 3** — MongoDB + Mongoose
- [ ] **Phase 4** — JWT authentication
- [ ] **Phase 5** — React Router + Axios + Auth context
- [ ] **Phase 6** — Task management UI (list, create, edit, delete, filters)
- [ ] **Phase 7** — Dashboard, Kanban board, polish
- [ ] **Phase 8** — Testing & deployment

## Features (planned)

- User registration, login, JWT-protected routes
- Task CRUD with status (Pending / In Progress / Completed) and priority (Low / Medium / High)
- Due dates, search, filter, sort, pagination
- Dashboard stats, List / Grid / Kanban views
- Responsive SaaS-style UI

## Author

Suman Kumar · [sumankr0087](https://github.com/sumankr0087)
