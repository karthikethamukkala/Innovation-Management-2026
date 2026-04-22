# 🌍 Smart Social Innovation Tracker (SSIT)

> **Production-level SaaS** — AI-powered platform to track, analyze, and amplify social impact projects.

---

## 🚀 Quick Start

### 1. Start Backend (FastAPI)
```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
> API runs at: **http://localhost:8000**  
> Docs at: **http://localhost:8000/docs**

### 2. Start Frontend (React + Vite)
```bash
cd frontend
npm install        # first time only
npm run dev
```
> App runs at: **http://localhost:5173**

---

## 🏗️ Project Structure

```
smart-social-tracker/
│
├── backend/
│   ├── main.py              # FastAPI app — all endpoints + dataset
│   └── requirements.txt     # Python dependencies
│
└── frontend/
    ├── index.html
    ├── vite.config.js       # Vite + API proxy config
    ├── tailwind.config.js   # Full custom design system
    ├── postcss.config.js
    ├── package.json
    └── src/
        ├── main.jsx         # React entry point
        ├── App.jsx          # SPA routing via Zustand
        ├── index.css        # Global styles + Tailwind layers
        │
        ├── api/
        │   └── client.js    # Axios client + all API methods
        │
        ├── store/
        │   └── useStore.js  # Zustand global state
        │
        ├── components/
        │   ├── layout/
        │   │   ├── Sidebar.jsx    # Collapsible animated sidebar
        │   │   ├── Navbar.jsx     # Search, notifications, avatar
        │   │   └── Layout.jsx     # Page wrapper + transitions
        │   └── ui/
        │       ├── KPICard.jsx    # Animated metric card
        │       ├── StatusBadge.jsx
        │       ├── ProjectModal.jsx  # Full project detail modal
        │       └── Skeletons.jsx    # Loading skeleton components
        │
        └── pages/
            ├── Dashboard.jsx  # KPI + Area + Pie charts
            ├── Projects.jsx   # Table & Grid views + filters
            ├── Insights.jsx   # AI analytics + Radar + Bar charts
            └── About.jsx      # Product info, team, tech stack
```

---

## 🧠 Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/projects` | All projects (filter: domain, status, search) |
| GET | `/projects/{id}` | Single project detail |
| GET | `/analyze` | AI analysis — top project, domain, efficiency |
| GET | `/timeline` | Monthly impact timeline data |
| GET | `/domains` | Unique domain list |
| GET | `/stats/kpi` | Aggregated KPI stats |

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#0B0F19` |
| Card surface | `#121826` |
| Primary | Indigo `#6366F1` |
| Accent | Purple `#8B5CF6` |
| Success | `#10B981` |
| Warning | `#F59E0B` |
| Font | Inter |

---

## 📊 Features

### Dashboard
- **4 animated KPI cards** — Projects, Funds, Beneficiaries, Impact Score
- **Area chart** — Impact + beneficiaries over time (Recharts)
- **Pie chart** — Domain distribution with tooltips
- **AI Quick Insights strip**

### Projects
- **Table view** — sortable, filterable, searchable
- **Grid card view** — with progress bars
- **Multi-filter** — by domain, status, live search
- **Click-to-modal** — animated project detail panel

### Insights (AI)
- **4 AI insight cards** — Top Project, Best Domain, Efficiency, Avg Score
- **Bar chart** — Projects per domain
- **Radar chart** — Domain coverage
- **Status breakdown** — Active / Completed / Paused
- **Smart recommendations list**

### About
- Hero with CTA buttons
- Animated stats strip
- Vision section
- 6 feature cards
- Team cards
- Tech stack tags

---

## 🔧 Tech Stack

**Frontend**: React 18 · Vite · Tailwind CSS · Framer Motion · Recharts · Zustand · Axios · Lucide React  
**Backend**: Python · FastAPI · Uvicorn · Pydantic

---

## ✅ Quality Checklist

- [x] Dark mode first (default)
- [x] Collapsible sidebar with animated active indicator
- [x] Real-time search in navbar + projects page
- [x] Loading skeletons on all data-fetched sections
- [x] Animated page transitions
- [x] Animated modal with milestone progress bar
- [x] Responsive layout (mobile + desktop)
- [x] Custom scrollbar styling
- [x] CORS configured for cross-origin API calls
- [x] All API endpoints returning 200 ✔
