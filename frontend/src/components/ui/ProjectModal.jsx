import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Users, DollarSign, BarChart2, Calendar, Tag, CheckSquare } from 'lucide-react'
import StatusBadge from './StatusBadge'

const DOMAIN_COLORS = {
  Health: '#10B981',
  Education: '#6366F1',
  Environment: '#34D399',
  Empowerment: '#A78BFA',
  'Disaster Relief': '#F59E0B',
  Agriculture: '#84CC16',
}

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  const progress = Math.round((project.completed_milestones / project.milestones) * 100)
  const domainColor = DOMAIN_COLORS[project.domain] || '#6366F1'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-bg-secondary border border-surface-border rounded-2xl shadow-card w-full max-w-xl overflow-hidden"
        >
          {/* Header */}
          <div className="relative p-6 pb-4 border-b border-surface-border" style={{ background: `linear-gradient(135deg, ${domainColor}10, transparent)` }}>
            <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-xl flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all">
              <X size={16} />
            </button>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${domainColor}20` }}>
                <span className="text-xl">🌍</span>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-text-primary leading-tight pr-8">{project.name}</h2>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <StatusBadge status={project.status} />
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${domainColor}20`, color: domainColor }}>
                    {project.domain}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            <p className="text-sm text-text-secondary leading-relaxed">{project.description}</p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: DollarSign, label: 'Total Funds', value: `₹${project.funds.toLocaleString()}`, color: '#10B981' },
                { icon: Users,      label: 'Beneficiaries', value: project.beneficiaries.toLocaleString(), color: '#6366F1' },
                { icon: BarChart2,  label: 'Impact Score', value: `${project.impact_score}/10`, color: '#A78BFA' },
                { icon: Calendar,   label: 'Start Date', value: new Date(project.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), color: '#F59E0B' },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="bg-surface-hover rounded-xl p-3.5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                    <Icon size={14} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-[10px] text-text-muted">{label}</p>
                    <p className="text-sm font-semibold text-text-primary">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <CheckSquare size={13} className="text-text-muted" />
                  <span className="text-xs text-text-secondary">Milestone Progress</span>
                </div>
                <span className="text-xs font-semibold text-text-primary">{project.completed_milestones}/{project.milestones}</span>
              </div>
              <div className="h-2 bg-surface-active rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
                  className="h-full rounded-full bg-gradient-brand"
                />
              </div>
              <p className="text-[10px] text-text-muted">{progress}% complete</p>
            </div>

            {/* Tags */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Tag size={12} className="text-text-muted" />
                <span className="text-xs text-text-muted">Tags</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="text-[10px] font-medium px-2.5 py-1 bg-surface-active text-text-secondary rounded-full border border-surface-border">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-surface-border">
              <p className="text-xs text-text-muted">Lead: <span className="text-text-primary font-medium">{project.lead}</span></p>
              <p className="text-[10px] text-text-muted font-mono">{project.id}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
