import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts'
import { Brain, Zap, Target, Award, TrendingUp, BarChart2, Lightbulb, Sparkles } from 'lucide-react'
import useStore from '@/store/useStore'
import { InsightCardSkeleton, ChartSkeleton } from '@/components/ui/Skeletons'
import StatusBadge from '@/components/ui/StatusBadge'

const DOMAIN_COLORS = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#34D399']

const BarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-secondary border border-surface-border rounded-xl px-3 py-2.5 shadow-card text-xs">
      <p className="font-semibold text-text-primary mb-1">{label}</p>
      <p className="text-text-secondary">{payload[0].value} project{payload[0].value > 1 ? 's' : ''}</p>
    </div>
  )
}

function InsightCard({ icon: Icon, label, value, sub, color = '#6366F1', index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="card card-hover p-5 flex flex-col gap-3"
      style={{ borderColor: `${color}20` }}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{label}</p>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon size={16} style={{ color }} />
        </div>
      </div>
      <div>
        <p className="text-xl font-bold text-text-primary leading-tight">{value}</p>
        {sub && <p className="text-xs text-text-muted mt-1">{sub}</p>}
      </div>
    </motion.div>
  )
}

export default function Insights() {
  const { analysis, analysisLoading, fetchAnalysis } = useStore()

  useEffect(() => {
    fetchAnalysis()
  }, [])

  const barData = analysis?.domain_distribution?.map((d, i) => ({
    domain: d.domain.length > 10 ? d.domain.slice(0, 10) + '…' : d.domain,
    full: d.domain,
    count: d.count,
    color: DOMAIN_COLORS[i % DOMAIN_COLORS.length],
  })) || []

  const radarData = analysis?.domain_distribution?.map((d) => ({
    subject: d.domain.length > 9 ? d.domain.slice(0, 9) : d.domain,
    value: d.count,
  })) || []

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-glow">
            <Brain size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-text-primary">AI Insights</h2>
            <p className="text-sm text-text-secondary">Intelligent analysis of your social impact portfolio</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20">
            <Sparkles size={12} className="text-brand-purple-light" />
            <span className="text-xs font-medium text-brand-purple-light">AI Powered</span>
          </div>
        </div>
      </motion.div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analysisLoading ? (
          Array(4).fill(0).map((_, i) => <InsightCardSkeleton key={i} />)
        ) : analysis ? (
          <>
            <InsightCard index={0} icon={Award}     label="Top Project"       value={analysis.top_project.name}       sub={`Score: ${analysis.top_project.impact_score}/10`}    color="#6366F1" />
            <InsightCard index={1} icon={Target}    label="Best Domain"       value={analysis.best_domain}             sub={`Most active sector`}                                color="#8B5CF6" />
            <InsightCard index={2} icon={Zap}       label="Efficiency Score"  value={`${analysis.efficiency_score}`}  sub={`Beneficiaries per ₹1,000`}                          color="#10B981" />
            <InsightCard index={3} icon={TrendingUp} label="Avg Impact Score" value={`${analysis.avg_impact_score}/10`} sub={`Across ${analysis.total_projects} projects`}       color="#F59E0B" />
          </>
        ) : null}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="chart-container"
        >
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <BarChart2 size={15} className="text-brand-indigo" />
              <h3 className="text-sm font-semibold text-text-primary">Projects by Domain</h3>
            </div>
            <p className="text-xs text-text-muted mt-1">Distribution across impact sectors</p>
          </div>
          {analysisLoading
            ? <div className="skeleton rounded-xl h-52" />
            : (
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={barData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2D45" vertical={false} />
                  <XAxis dataKey="domain" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)' }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )
          }
        </motion.div>

        {/* Radar Chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="chart-container"
        >
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <Target size={15} className="text-brand-purple" />
              <h3 className="text-sm font-semibold text-text-primary">Domain Coverage Radar</h3>
            </div>
            <p className="text-xs text-text-muted mt-1">Visual balance across all impact areas</p>
          </div>
          {analysisLoading
            ? <div className="skeleton rounded-xl h-52" />
            : (
              <ResponsiveContainer width="100%" height={210}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#1F2D45" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748B' }} />
                  <Radar name="Projects" dataKey="value" stroke="#6366F1" fill="#6366F1" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            )
          }
        </motion.div>
      </div>

      {/* Status Breakdown */}
      {analysis?.status_breakdown && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="card p-5"
        >
          <div className="flex items-center gap-2 mb-5">
            <BarChart2 size={15} className="text-brand-indigo" />
            <h3 className="text-sm font-semibold text-text-primary">Status Breakdown</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Active', count: analysis.status_breakdown.active, color: '#10B981', bg: '#064E3B' },
              { label: 'Completed', count: analysis.status_breakdown.completed, color: '#6366F1', bg: '#1E1B4B' },
              { label: 'Paused', count: analysis.status_breakdown.paused, color: '#F59E0B', bg: '#451A03' },
            ].map(({ label, count, color, bg }, i) => (
              <motion.div key={label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55 + i * 0.07 }}
                className="rounded-2xl p-4 text-center" style={{ background: `${bg}90`, border: `1px solid ${color}30` }}>
                <p className="text-3xl font-bold" style={{ color }}>{count}</p>
                <p className="text-xs font-medium mt-1" style={{ color: `${color}cc` }}>{label}</p>
                <p className="text-[10px] text-text-muted mt-0.5">
                  {Math.round((count / analysis.total_projects) * 100)}% of total
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Smart Insights List */}
      {analysis?.smart_insights && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="card p-5"
        >
          <div className="flex items-center gap-2 mb-5">
            <Lightbulb size={15} className="text-brand-purple" />
            <h3 className="text-sm font-semibold text-text-primary">Smart Recommendations</h3>
          </div>
          <div className="space-y-3">
            {analysis.smart_insights.map((insight, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + i * 0.07 }}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-hover border border-surface-border hover:border-brand-indigo/20 transition-colors"
              >
                <div className="w-6 h-6 rounded-lg bg-brand-indigo/10 flex items-center justify-center mt-0.5 shrink-0">
                  <span className="text-xs">{insight[0]}</span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">{insight.slice(insight.indexOf(' ') + 1)}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
