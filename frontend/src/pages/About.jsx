import { motion } from 'framer-motion'
import { Globe, Target, Zap, Heart, Users, BarChart2, Shield, ArrowRight } from 'lucide-react'
import useStore from '@/store/useStore'

const FEATURES = [
  { icon: BarChart2, title: 'Real-Time Analytics', desc: 'Track project KPIs, impact scores, and fund utilization in real-time with beautiful interactive charts.', color: '#6366F1' },
  { icon: Target,    title: 'AI-Driven Insights', desc: 'Machine-learning powered analysis surfaces the most impactful projects and recommends optimization strategies.', color: '#8B5CF6' },
  { icon: Users,     title: 'Beneficiary Tracking', desc: 'Monitor how many lives are being changed across every project, domain, and geographic region.', color: '#10B981' },
  { icon: Shield,    title: 'Transparent Governance', desc: 'End-to-end visibility into fund allocation and milestone completion ensures accountability at every level.', color: '#F59E0B' },
  { icon: Zap,       title: 'Efficiency Scoring', desc: 'Proprietary efficiency metrics help funders understand true ROI — not just spend, but lives transformed.', color: '#EF4444' },
  { icon: Heart,     title: 'Impact-First Philosophy', desc: 'Every feature is designed around maximizing social good — from dashboard design to data export.', color: '#EC4899' },
]

const STATS = [
  { value: '10+', label: 'Active Projects' },
  { value: '₹12.5L', label: 'Funds Tracked' },
  { value: '9.2', label: 'Avg Impact Score' },
  { value: '9.01L+', label: 'Lives Impacted' },
]

const TEAM = [
  { name: 'Amara Singh', role: 'Platform Lead', emoji: '👩‍💻' },
  { name: 'Ravi Kumar', role: 'Data Engineer', emoji: '👨‍🔬' },
  { name: 'Priya Mehta', role: 'Product Design', emoji: '👩‍🎨' },
  { name: 'Arjun Das', role: 'Backend Dev', emoji: '👨‍💻' },
]

export default function About() {
  const { setActivePage } = useStore()

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="card p-10 text-center relative overflow-hidden">
          {/* Glow bg */}
          <div className="absolute inset-0 bg-gradient-radial from-brand-indigo/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-brand-indigo/50 to-transparent" />

          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }}
            className="w-16 h-16 rounded-2xl bg-gradient-brand mx-auto mb-6 flex items-center justify-center shadow-glow"
          >
            <Globe size={28} className="text-white" />
          </motion.div>

          <h2 className="text-4xl font-bold text-text-primary mb-3">
            Smart Social{' '}
            <span className="text-gradient">Innovation Tracker</span>
          </h2>
          <p className="text-base text-text-secondary max-w-2xl mx-auto leading-relaxed mb-8">
            SSIT is an AI-powered SaaS platform built to track, analyze, and amplify the real-world impact
            of social innovation projects — giving nonprofits, impact funds, and governments the clarity
            they need to do more good.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button onClick={() => setActivePage('dashboard')}
              className="btn-primary px-6 py-2.5 text-sm font-semibold"
            >
              View Dashboard <ArrowRight size={14} />
            </button>
            <button onClick={() => setActivePage('projects')}
              className="btn-ghost px-6 py-2.5 text-sm border border-surface-border rounded-xl"
            >
              Browse Projects
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ value, label }, i) => (
            <motion.div key={label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.07 }}
              className="card p-5 text-center card-hover"
            >
              <p className="text-3xl font-bold text-gradient mb-1">{value}</p>
              <p className="text-xs text-text-muted">{label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Vision */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="card p-8"
      >
        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-2xl bg-brand-purple/15 flex items-center justify-center shrink-0 mt-1">
            <Target size={22} className="text-brand-purple-light" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-text-primary mb-3">Our Vision</h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              Social impact work is powerful — but it's often invisible. Donors can't see where money goes.
              Governments can't measure what's working. Communities can't tell their story at scale.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              SSIT changes this. We believe that <span className="text-text-primary font-medium">data transparency + AI intelligence</span> can
              unlock a new era of accountable, efficient, and scalable social innovation.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              From rural water initiatives to urban digital literacy programs — every project deserves a dashboard
              that makes its impact undeniable.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Features */}
      <div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-6">
          <h3 className="text-xl font-bold text-text-primary">Platform Features</h3>
          <p className="text-sm text-text-secondary mt-1">Everything you need to manage social impact at scale</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08 }}
              className="card card-hover p-5 flex flex-col gap-3"
              style={{ borderColor: `${color}15` }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
                <Icon size={18} style={{ color }} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-text-primary mb-1">{title}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-text-primary">Core Team</h3>
          <p className="text-sm text-text-secondary mt-1">The people building a more impactful world</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TEAM.map(({ name, role, emoji }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.07 }}
              className="card card-hover p-5 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-brand mx-auto mb-3 flex items-center justify-center text-xl shadow-glow-sm">
                {emoji}
              </div>
              <p className="text-sm font-semibold text-text-primary">{name}</p>
              <p className="text-xs text-text-muted mt-0.5">{role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Built With</h3>
          <div className="flex flex-wrap gap-2">
            {['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Zustand', 'FastAPI', 'Python 3.12', 'Uvicorn', 'Axios'].map((t) => (
              <span key={t} className="text-xs font-medium px-3 py-1.5 bg-surface-hover border border-surface-border rounded-full text-text-secondary hover:text-brand-indigo-light hover:border-brand-indigo/30 transition-colors cursor-default">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Footer note */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
        className="text-center py-4 border-t border-surface-border"
      >
        <p className="text-xs text-text-muted">
          SSIT v1.0.0 — Smart Social Innovation Tracker · Built for impact, designed for clarity
        </p>
      </motion.div>
    </div>
  )
}
