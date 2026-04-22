import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, FolderKanban, Lightbulb, Info,
  ChevronLeft, ChevronRight, Zap, Globe
} from 'lucide-react'
import useStore from '@/store/useStore'
import clsx from 'clsx'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { id: 'projects',  label: 'Projects',  icon: FolderKanban,   badge: '10' },
  { id: 'insights',  label: 'Insights',  icon: Lightbulb,      badge: 'AI' },
  { id: 'about',     label: 'About',     icon: Info,           badge: null },
]

export default function Sidebar() {
  const { activePage, setActivePage, sidebarCollapsed, toggleSidebar } = useStore()

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-screen bg-bg-secondary border-r border-surface-border shrink-0 overflow-hidden z-20"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-border min-h-[65px]">
        <div className="w-8 h-8 rounded-xl bg-gradient-brand flex items-center justify-center shadow-glow-sm shrink-0">
          <Globe size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="text-sm font-bold text-text-primary whitespace-nowrap leading-tight">SSIT</p>
              <p className="text-[10px] text-text-muted whitespace-nowrap">Social Innovation Tracker</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-hidden">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[10px] font-semibold text-text-muted uppercase tracking-widest px-3 pb-2"
            >
              Navigation
            </motion.p>
          )}
        </AnimatePresence>

        {NAV_ITEMS.map((item, i) => {
          const active = activePage === item.id
          const Icon = item.icon
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setActivePage(item.id)}
              title={sidebarCollapsed ? item.label : undefined}
              className={clsx(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative',
                active
                  ? 'bg-brand-indigo/10 text-brand-indigo-light'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
              )}
            >
              {/* Active indicator */}
              {active && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-brand-indigo rounded-r-full"
                />
              )}

              <Icon
                size={18}
                className={clsx(
                  'shrink-0 transition-colors',
                  active ? 'text-brand-indigo' : 'text-text-muted group-hover:text-text-secondary'
                )}
              />

              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="flex-1 text-left whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {!sidebarCollapsed && item.badge && (
                <span className={clsx(
                  'text-[10px] font-bold px-1.5 py-0.5 rounded-full',
                  item.badge === 'AI'
                    ? 'bg-brand-purple/20 text-brand-purple-light'
                    : 'bg-surface-active text-text-muted'
                )}>
                  {item.badge}
                </span>
              )}
            </motion.button>
          )
        })}
      </nav>

      {/* Bottom: version + collapse */}
      <div className="px-2 py-3 border-t border-surface-border space-y-1">
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-indigo/5 border border-brand-indigo/10"
            >
              <Zap size={13} className="text-brand-indigo shrink-0" />
              <div>
                <p className="text-[10px] font-semibold text-brand-indigo-light">AI Powered</p>
                <p className="text-[9px] text-text-muted">Real-time analytics</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all duration-200"
        >
          {sidebarCollapsed
            ? <ChevronRight size={16} />
            : <><ChevronLeft size={16} /><span className="text-xs">Collapse</span></>
          }
        </button>
      </div>
    </motion.aside>
  )
}
