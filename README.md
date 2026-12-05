# TaskFlow

A full-stack, team-based task management SaaS built step by step as a learning project.

**Stack:** React (Vite) + Tailwind CSS · Node.js · Express · MongoDB + Mongoose · JWT auth

## Design target

TaskFlow is built toward a specific SaaS dashboard UI:

- Fixed left **sidebar** (Overview, Projects, Tasks, Calendar, Analytics, Documents, Messages, Team, Settings) + upgrade card + user card
- Top bar with page title, search, filter, `+ Add Task`, notifications, avatar
- **Stat cards** — Total Task, In Progress, Completed + Task Completion donut chart
- **Kanban board** with 4 columns: `To Do`, `In Progress`, `In Review`, `Done`
- Right rail: Today's Tasks, Upcoming (with priority chips)
- Lower section: Task Timeline (activity feed), Team Workload (progress bars), Priority Overview
- Light theme, white cards, rounded-xl corners, soft shadows, purple primary accent, pastel tag chips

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

## Data model (target)

**User** — name, email, passwordHash, avatar

**Workspace** — name, owner, members (userId + role: owner / admin / member)

**Task**
- title, description
- `status`: `todo` | `in_progress` | `in_review` | `done`
- `priority`: `low` | `medium` | `high`
- dueDate, createdAt, updatedAt
- `tags`: array of `{ name, color }`
- `assignee`: User reference
- `workspace`: Workspace reference
- `createdBy`: User reference

**ActivityLog** — workspaceId, userId, action, targetTaskId, timestamp (powers the Task Timeline feed)

## Progress

- [x] **Phase 1** — Project initialization (Express server, Vite React app, Git + GitHub)
- [ ] **Phase 2** — Express fundamentals (routes, in-memory CRUD, Postman)
- [ ] **Phase 3** — MongoDB + Mongoose (User, Workspace, Task, ActivityLog models)
- [ ] **Phase 4** — JWT authentication, workspace membership, role checks
- [ ] **Phase 5** — React Router + Axios + AuthContext, Login / Register pages
- [ ] **Phase 6** — Task CRUD UI, filters, search, sort, pagination
- [ ] **Phase 7** — Dashboard, Kanban board (4 cols), Team Workload, Activity Timeline, Tailwind styling to match design target
- [ ] **Phase 8** — Testing & deployment (Render + Vercel + MongoDB Atlas)

## Features (planned)

**Auth & teams**
- Register, login, JWT-protected routes
- Create / join workspaces, invite members
- Role-based permissions (owner / admin / member)

**Tasks**
- CRUD with 4 statuses and 3 priority levels
- Due dates, tags, assignee
- Search, filter, sort, pagination
- List, Grid, and Kanban views
- Activity log per task

**Dashboard**
- Stat cards + Task Completion donut
- Today's / Upcoming task widgets
- Team Workload bars
- Priority Overview tiles

**UI**
- Responsive SaaS-style interface matching the design target above

## Author

Suman Kumar · [sumankr0087](https://github.com/sumankr0087)
