import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { FolderKanban, Users, DollarSign, TrendingUp, Activity, Globe } from 'lucide-react'
import KPICard from '@/components/ui/KPICard'
import { KPICardSkeleton, ChartSkeleton } from '@/components/ui/Skeletons'
import useStore from '@/store/useStore'

const PIE_COLORS = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#34D399']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-secondary border border-surface-border rounded-xl px-4 py-3 shadow-card">
      <p className="text-xs font-semibold text-text-primary mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-text-muted">{p.name}:</span>
          <span className="text-text-primary font-medium">{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-secondary border border-surface-border rounded-xl px-3 py-2 shadow-card text-xs">
      <p className="font-semibold text-text-primary">{payload[0].name}</p>
      <p className="text-text-muted">{payload[0].value} project{payload[0].value > 1 ? 's' : ''}</p>
    </div>
  )
}

export default function Dashboard() {
  const { kpi, kpiLoading, fetchKPI, timeline, timelineLoading, fetchTimeline, analysis, fetchAnalysis } = useStore()

  useEffect(() => {
    fetchKPI()
    fetchTimeline()
    fetchAnalysis()
  }, [])

  const kpiCards = kpi ? [
    { title: 'Total Projects', value: kpi.total_projects, icon: FolderKanban, color: 'indigo', trend: 12, subtitle: `${kpi.active_projects} currently active` },
    { title: 'Total Funds Allocated', value: `₹${(kpi.total_funds / 100000).toFixed(1)}L`, icon: DollarSign, color: 'emerald', trend: 8, subtitle: 'Across all projects' },
    { title: 'Lives Impacted', value: kpi.total_beneficiaries >= 1000 ? `${(kpi.total_beneficiaries / 1000).toFixed(0)}K+` : kpi.total_beneficiaries, icon: Users, color: 'purple', trend: 23, subtitle: 'Total beneficiaries reached' },
    { title: 'Avg Impact Score', value: `${kpi.avg_impact_score}/10`, icon: TrendingUp, color: 'amber', trend: 5, subtitle: 'Across all domains' },
  ] : []

  const pieData = analysis?.domain_distribution?.map((d) => ({ name: d.domain, value: d.count })) || []

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Overview</h2>
            <p className="text-sm text-text-secondary mt-1">Track and measure social impact across all projects</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-status-active-bg border border-status-active/20">
            <Activity size={12} className="text-status-active animate-pulse" />
            <span className="text-xs font-medium text-status-active">Live Data</span>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiLoading
          ? Array(4).fill(0).map((_, i) => <KPICardSkeleton key={i} />)
          : kpiCards.map((card, i) => <KPICard key={card.title} {...card} index={i} />)
        }
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="lg:col-span-2 chart-container"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Impact Over Time</h3>
              <p className="text-xs text-text-muted">Monthly impact score & beneficiaries (2024)</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-indigo" /><span className="text-[10px] text-text-muted">Impact</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-purple" /><span className="text-[10px] text-text-muted">Beneficiaries</span></div>
            </div>
          </div>
          {timelineLoading
            ? <div className="skeleton rounded-xl h-56" />
            : (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={timeline} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="impactGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="benGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1F2D45" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="impact" stroke="#6366F1" strokeWidth={2} fill="url(#impactGrad)" name="Impact" dot={{ r: 3, fill: '#6366F1', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                  <Area type="monotone" dataKey="beneficiaries" stroke="#8B5CF6" strokeWidth={2} fill="url(#benGrad)" name="Beneficiaries" dot={{ r: 3, fill: '#8B5CF6', strokeWidth: 0 }} activeDot={{ r: 5 }} />
                </AreaChart>
              </ResponsiveContainer>
            )
          }
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="chart-container"
        >
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-text-primary">Domain Distribution</h3>
            <p className="text-xs text-text-muted">Projects per impact domain</p>
          </div>
          {!analysis
            ? <div className="skeleton rounded-xl h-56" />
            : (
              <div className="flex flex-col items-center gap-4">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                      {pieData.map((entry, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="w-full grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {pieData.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-[10px] text-text-muted truncate">{d.name}</span>
                      <span className="text-[10px] font-semibold text-text-primary ml-auto">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          }
        </motion.div>
      </div>

      {/* Quick Insights Strip */}
      {analysis?.smart_insights && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Globe size={15} className="text-brand-indigo" />
              <h3 className="text-sm font-semibold text-text-primary">AI Quick Insights</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {analysis.smart_insights.slice(0, 3).map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="flex items-start gap-2.5 bg-surface-hover rounded-xl p-3.5 border border-surface-border"
                >
                  <span className="text-base leading-none mt-0.5">{insight.split(' ')[0]}</span>
                  <p className="text-xs text-text-secondary leading-relaxed">{insight.slice(insight.indexOf(' ') + 1)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
