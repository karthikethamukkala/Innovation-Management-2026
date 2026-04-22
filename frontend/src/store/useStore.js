import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { api } from '@/api/client'

const useStore = create(
  persist(
    (set, get) => ({
      // ── Theme ──────────────────────────────────────────
      theme: 'dark',
      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark'
        set({ theme: next })
        document.documentElement.classList.toggle('dark', next === 'dark')
        document.documentElement.classList.toggle('light', next === 'light')
      },
      initTheme: () => {
        const t = get().theme
        document.documentElement.classList.toggle('dark', t === 'dark')
        document.documentElement.classList.toggle('light', t === 'light')
      },

      // ── Navigation ─────────────────────────────────────
      activePage: 'dashboard',
      sidebarCollapsed: false,
      setActivePage: (page) => set({ activePage: page }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      // ── Settings ───────────────────────────────────────
      settingsOpen: false,
      toggleSettings: () => set((s) => ({ settingsOpen: !s.settingsOpen })),
      preferences: {
        notificationsEnabled: true,
        autoRefresh: false,
        compactMode: false,
        animationsEnabled: true,
      },
      updatePreference: (key, value) =>
        set((s) => ({ preferences: { ...s.preferences, [key]: value } })),

      // ── Global search ──────────────────────────────────
      searchQuery: '',
      setSearchQuery: (q) => set({ searchQuery: q }),

      // ── Projects ───────────────────────────────────────
      projects: [],
      projectsLoading: false,
      projectsError: null,
      projectFilters: { domain: '', status: '', search: '', priority: '', minImpact: 0, maxImpact: 10 },
      selectedProject: null,

      setProjectFilters: (filters) =>
        set((s) => ({ projectFilters: { ...s.projectFilters, ...filters } })),
      setSelectedProject: (project) => set({ selectedProject: project }),

      fetchProjects: async (params = {}) => {
        set({ projectsLoading: true, projectsError: null })
        try {
          const data = await api.getProjects(params)
          set({ projects: data.projects, projectsLoading: false })
        } catch {
          set({ projectsError: 'Failed to load projects', projectsLoading: false })
        }
      },

      // ── Analytics ──────────────────────────────────────
      analysis: null,
      analysisLoading: false,
      fetchAnalysis: async () => {
        set({ analysisLoading: true })
        try {
          const data = await api.getAnalysis()
          set({ analysis: data, analysisLoading: false })
        } catch {
          set({ analysisLoading: false })
        }
      },

      // ── KPI ────────────────────────────────────────────
      kpi: null,
      kpiLoading: false,
      fetchKPI: async () => {
        set({ kpiLoading: true })
        try {
          const data = await api.getKPI()
          set({ kpi: data, kpiLoading: false })
        } catch {
          set({ kpiLoading: false })
        }
      },

      // ── Timeline ───────────────────────────────────────
      timeline: [],
      timelineLoading: false,
      fetchTimeline: async () => {
        set({ timelineLoading: true })
        try {
          const data = await api.getTimeline()
          set({ timeline: data.timeline, timelineLoading: false })
        } catch {
          set({ timelineLoading: false })
        }
      },

      // ── Insights ───────────────────────────────────────
      insights: null,
      insightsLoading: false,
      fetchInsights: async () => {
        set({ insightsLoading: true })
        try {
          const data = await api.getInsights()
          set({ insights: data, insightsLoading: false })
        } catch {
          set({ insightsLoading: false })
        }
      },

      // ── Domains ────────────────────────────────────────
      domains: [],
      fetchDomains: async () => {
        try {
          const data = await api.getDomains()
          set({ domains: data.domains })
        } catch {}
      },

      // ── Notifications ──────────────────────────────────
      notifications: [
        { id: 1, text: 'Flood Relief project marked as Completed', time: '2m ago', read: false, type: 'success' },
        { id: 2, text: 'New impact score recorded for Clean Water Initiative', time: '1h ago', read: false, type: 'info' },
        { id: 3, text: 'Women Entrepreneurship Hub reached 3,000 beneficiaries', time: '3h ago', read: true, type: 'success' },
        { id: 4, text: 'Urban Tree Plantation paused — action required', time: '1d ago', read: true, type: 'warning' },
      ],
      markNotificationsRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
    }),
    {
      name: 'ssit-store',
      partialState: ['theme', 'preferences', 'sidebarCollapsed'],
    }
  )
)

export default useStore
