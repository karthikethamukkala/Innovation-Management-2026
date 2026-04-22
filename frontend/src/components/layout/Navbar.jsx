import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, Sun, Moon, User, X, Check } from 'lucide-react'
import useStore from '@/store/useStore'
import clsx from 'clsx'

export default function Navbar() {
  const { theme, toggleTheme, searchQuery, setSearchQuery, notifications, markNotificationsRead, setActivePage } = useStore()
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)
  const notifRef = useRef(null)
  const unread = notifications.filter((n) => !n.read).length

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const PAGE_TITLES = {
    dashboard: 'Dashboard',
    projects: 'Projects',
    insights: 'AI Insights',
    about: 'About',
  }
  const activePage = useStore((s) => s.activePage)

  return (
    <header className="h-[65px] flex items-center justify-between px-6 bg-bg-secondary/80 backdrop-blur-xl border-b border-surface-border sticky top-0 z-10">
      {/* Page title */}
      <div>
        <h1 className="text-base font-semibold text-text-primary">{PAGE_TITLES[activePage]}</h1>
        <p className="text-[11px] text-text-muted">Smart Social Innovation Tracker</p>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <motion.div
          animate={{ width: searchFocused ? 260 : 180 }}
          transition={{ duration: 0.25 }}
          className="relative"
        >
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search projects…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={clsx(
              'w-full bg-surface-hover border border-surface-border rounded-xl pl-8 pr-8 py-2 text-xs text-text-primary placeholder-text-muted',
              'focus:outline-none focus:border-brand-indigo/50 focus:ring-1 focus:ring-brand-indigo/20 transition-all'
            )}
          />
          <AnimatePresence>
            {searchQuery && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X size={12} />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all"
          title="Toggle theme"
        >
          <AnimatePresence mode="wait">
            {theme === 'dark'
              ? <motion.span key="sun" initial={{ rotate: -30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 30, opacity: 0 }}><Sun size={16} /></motion.span>
              : <motion.span key="moon" initial={{ rotate: 30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -30, opacity: 0 }}><Moon size={16} /></motion.span>
            }
          </AnimatePresence>
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen((o) => !o); markNotificationsRead() }}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all relative"
          >
            <Bell size={16} />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-indigo rounded-full ring-2 ring-bg-secondary" />
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-11 w-80 bg-bg-secondary border border-surface-border rounded-2xl shadow-card overflow-hidden z-50"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
                  <p className="text-sm font-semibold text-text-primary">Notifications</p>
                  <span className="text-xs text-brand-indigo">All caught up</span>
                </div>
                {notifications.map((n) => (
                  <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-surface-hover transition-colors border-b border-surface-border last:border-0">
                    <div className="w-7 h-7 rounded-full bg-brand-indigo/10 flex items-center justify-center mt-0.5 shrink-0">
                      <Check size={12} className="text-brand-indigo" />
                    </div>
                    <div>
                      <p className="text-xs text-text-primary leading-relaxed">{n.text}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <button className="flex items-center gap-2 hover:bg-surface-hover px-2 py-1.5 rounded-xl transition-all group">
          <div className="w-7 h-7 rounded-full bg-gradient-brand flex items-center justify-center">
            <User size={13} className="text-white" />
          </div>
          <div className="text-left hidden md:block">
            <p className="text-xs font-medium text-text-primary">Admin</p>
            <p className="text-[10px] text-text-muted">SSIT Platform</p>
          </div>
        </button>
      </div>
    </header>
  )
}
