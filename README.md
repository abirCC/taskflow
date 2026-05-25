# 🚀 TaskFlow — Asana-inspired Task Manager

A fully functional, production-ready **React** task management app with dark theme UI.

## ✨ Features

- **Authentication** — Login/Signup with role-based access (Admin & Developer)
- **Dashboard** — Stats, project cards, recent tasks, team overview, overdue alerts
- **Projects** — Create, edit, delete projects with color/icon pickers
- **Kanban Board** — Drag-friendly columns per project section
- **Task Management** — Full CRUD: title, description, assignee, priority, status, due date, tags, estimated hours
- **Task Detail Panel** — Right drawer with comments, activity, file attachment preview
- **My Tasks** — Grouped by overdue / today / upcoming / no date / completed
- **Team** — Member cards with task stats and completion rates
- **Reporting** — Charts: status breakdown, priority distribution, project progress, team performance
- **Settings** — Profile editor, password change, color picker, data reset
- **Global Search** — Instant task + project search from topbar
- **Notifications** — Per-user notification bell with mark-read
- **Responsive** — Mobile, tablet, desktop layouts

## 🏗️ Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v7 | Client-side routing |
| Context API + useReducer | Global state management |
| Tailwind CSS v4 | Utility styling |
| React Icons | Icon library |
| LocalStorage | Data persistence |
| Vite | Build tool |

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@taskflow.io | admin123 |
| Developer | dev@taskflow.io | dev123 |
| Designer | casey@taskflow.io | casey123 |

Or use the **Quick Demo Access** buttons on the login page.

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/       # Layout, Sidebar, Topbar
│   ├── tasks/        # TaskDetail, TaskForm, TaskRow
│   ├── projects/     # KanbanBoard, ProjectForm
│   └── ui/           # Avatar, Badge, Modal, EmptyState, etc.
├── context/          # AppContext (global state + LocalStorage)
├── data/             # Seed/demo data
├── pages/            # Dashboard, Projects, MyTasks, Team, Reporting, Settings
└── utils/            # Helper functions
```

## 💾 LocalStorage Keys

All data is persisted under these keys:
- `tf_users` — User accounts
- `tf_projects` — Projects
- `tf_groups` — Task sections/groups per project
- `tf_tasks` — All tasks
- `tf_comments` — Task comments
- `tf_notifications` — Notifications per user
- `tf_currentUser` — Active session
- `tf_preferences` — UI preferences

## 🏗️ Build for Production

```bash
npm run build
```

Output goes to `dist/`. Can be served with any static host (Netlify, Vercel, GitHub Pages).
