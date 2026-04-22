import { motion } from 'framer-motion'
import clsx from 'clsx'

export default function KPICard({ title, value, subtitle, icon: Icon, color = 'indigo', trend, index = 0 }) {
  const colorMap = {
    indigo: {
      bg: 'bg-brand-indigo/10',
      icon: 'text-brand-indigo',
      border: 'border-brand-indigo/15',
      glow: 'shadow-glow-sm',
    },
    purple: {
      bg: 'bg-brand-purple/10',
      icon: 'text-brand-purple-light',
      border: 'border-brand-purple/15',
      glow: '',
    },
    emerald: {
      bg: 'bg-status-active-bg',
      icon: 'text-status-active',
      border: 'border-status-active/15',
      glow: '',
    },
    amber: {
      bg: 'bg-status-paused-bg',
      icon: 'text-status-paused',
      border: 'border-status-paused/15',
      glow: '',
    },
  }
  const c = colorMap[color] || colorMap.indigo

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={clsx('card card-hover p-5 flex flex-col gap-4 cursor-default border', c.border)}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{title}</p>
        <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center', c.bg, c.glow)}>
          <Icon size={17} className={c.icon} />
        </div>
      </div>

      <div>
        <p className="text-2xl font-bold text-text-primary tracking-tight">{value}</p>
        {subtitle && <p className="text-xs text-text-muted mt-1">{subtitle}</p>}
      </div>

      {trend !== undefined && (
        <div className="flex items-center gap-1.5">
          <span className={clsx('text-xs font-semibold', trend >= 0 ? 'text-status-active' : 'text-status-danger')}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
          <span className="text-[10px] text-text-muted">vs last month</span>
        </div>
      )}
    </motion.div>
  )
}
