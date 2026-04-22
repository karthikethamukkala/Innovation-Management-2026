import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, SortAsc, SortDesc, ChevronDown, Users, DollarSign, TrendingUp, LayoutGrid, List } from 'lucide-react'
import useStore from '@/store/useStore'
import StatusBadge from '@/components/ui/StatusBadge'
import ProjectModal from '@/components/ui/ProjectModal'
import { TableRowSkeleton } from '@/components/ui/Skeletons'
import clsx from 'clsx'

const DOMAIN_COLORS = {
  Health: '#10B981',
  Education: '#6366F1',
  Environment: '#34D399',
  Empowerment: '#A78BFA',
  'Disaster Relief': '#F59E0B',
  Agriculture: '#84CC16',
}

const STATUS_OPTIONS = ['', 'Active', 'Completed', 'Paused']
const SORT_FIELDS = [
  { label: 'Impact Score', key: 'impact_score' },
  { label: 'Funds', key: 'funds' },
  { label: 'Beneficiaries', key: 'beneficiaries' },
  { label: 'Name', key: 'name' },
  { label: 'Date', key: 'date' },
]

export default function Projects() {
  const { projects, projectsLoading, fetchProjects, domains, fetchDomains, searchQuery } = useStore()
  const [selectedProject, setSelectedProject] = useState(null)
  const [filterStatus, setFilterStatus] = useState('')
  const [filterDomain, setFilterDomain] = useState('')
  const [sortField, setSortField] = useState('impact_score')
  const [sortDir, setSortDir] = useState('desc')
  const [viewMode, setViewMode] = useState('table')
  const [localSearch, setLocalSearch] = useState('')

  useEffect(() => {
    fetchProjects()
    fetchDomains()
  }, [])

  useEffect(() => {
    setLocalSearch(searchQuery)
  }, [searchQuery])

  const filtered = useMemo(() => {
    let data = [...projects]
    const q = localSearch.toLowerCase()
    if (q) data = data.filter((p) => p.name.toLowerCase().includes(q) || p.domain.toLowerCase().includes(q) || p.lead?.toLowerCase().includes(q))
    if (filterStatus) data = data.filter((p) => p.status === filterStatus)
    if (filterDomain) data = data.filter((p) => p.domain === filterDomain)
    data.sort((a, b) => {
      const valA = a[sortField]
      const valB = b[sortField]
      if (typeof valA === 'string') return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA)
      return sortDir === 'asc' ? valA - valB : valB - valA
    })
    return data
  }, [projects, localSearch, filterStatus, filterDomain, sortField, sortDir])

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('desc') }
  }

  const SortIcon = sortDir === 'asc' ? SortAsc : SortDesc

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Projects</h2>
            <p className="text-sm text-text-secondary mt-1">{filtered.length} of {projects.length} projects shown</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setViewMode('table')} className={clsx('w-8 h-8 flex items-center justify-center rounded-lg transition-all', viewMode === 'table' ? 'bg-brand-indigo/20 text-brand-indigo' : 'text-text-muted hover:text-text-primary hover:bg-surface-hover')}>
              <List size={16} />
            </button>
            <button onClick={() => setViewMode('grid')} className={clsx('w-8 h-8 flex items-center justify-center rounded-lg transition-all', viewMode === 'grid' ? 'bg-brand-indigo/20 text-brand-indigo' : 'text-text-muted hover:text-text-primary hover:bg-surface-hover')}>
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Filter Bar */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="card p-4 flex flex-wrap items-center gap-3"
      >
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input type="text" placeholder="Search by name, domain, lead…" value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="input-base w-full pl-8 text-xs"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={13} className="text-text-muted" />

          {/* Status filter */}
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
            className="input-base text-xs py-2 cursor-pointer"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.filter(Boolean).map((s) => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* Domain filter */}
          <select value={filterDomain} onChange={(e) => setFilterDomain(e.target.value)}
            className="input-base text-xs py-2 cursor-pointer"
          >
            <option value="">All Domains</option>
            {domains.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>

          {/* Sort */}
          <select value={sortField} onChange={(e) => setSortField(e.target.value)}
            className="input-base text-xs py-2 cursor-pointer"
          >
            {SORT_FIELDS.map((f) => <option key={f.key} value={f.key}>{f.label}</option>)}
          </select>

          <button onClick={() => setSortDir((d) => d === 'asc' ? 'desc' : 'asc')}
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-surface-hover text-text-muted hover:text-text-primary transition-all"
          >
            <SortIcon size={14} />
          </button>
        </div>
      </motion.div>

      {/* Table View */}
      <AnimatePresence mode="wait">
        {viewMode === 'table' ? (
          <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-border">
                    {['Project Name', 'Domain', 'Status', 'Impact Score', 'Funds', 'Beneficiaries', ''].map((col, i) => (
                      <th key={i} className="px-4 py-3.5 text-left">
                        <span className="table-header">{col}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {projectsLoading
                    ? Array(6).fill(0).map((_, i) => <TableRowSkeleton key={i} />)
                    : filtered.map((project, i) => (
                      <motion.tr
                        key={project.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => setSelectedProject(project)}
                        className="border-b border-surface-border hover:bg-surface-hover transition-colors cursor-pointer group"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                              style={{ background: `${DOMAIN_COLORS[project.domain] || '#6366F1'}20` }}>
                              <span className="text-sm">🌍</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-text-primary group-hover:text-brand-indigo-light transition-colors">{project.name}</p>
                              <p className="text-[10px] text-text-muted">{project.lead}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                            style={{ background: `${DOMAIN_COLORS[project.domain] || '#6366F1'}18`, color: DOMAIN_COLORS[project.domain] || '#6366F1' }}>
                            {project.domain}
                          </span>
                        </td>
                        <td className="px-4 py-3.5"><StatusBadge status={project.status} size="xs" /></td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-surface-active rounded-full overflow-hidden w-16">
                              <div className="h-full bg-gradient-brand rounded-full" style={{ width: `${(project.impact_score / 10) * 100}%` }} />
                            </div>
                            <span className="text-xs font-semibold text-text-primary">{project.impact_score}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-xs text-text-secondary">₹{(project.funds / 1000).toFixed(0)}K</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-xs text-text-secondary">{project.beneficiaries.toLocaleString()}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="text-[10px] text-brand-indigo opacity-0 group-hover:opacity-100 transition-opacity font-medium">View →</span>
                        </td>
                      </motion.tr>
                    ))
                  }
                </tbody>
              </table>
              {!projectsLoading && filtered.length === 0 && (
                <div className="py-16 text-center">
                  <p className="text-text-muted text-sm">No projects match your filters.</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          /* Grid View */
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="card card-hover p-5 cursor-pointer group space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${DOMAIN_COLORS[project.domain] || '#6366F1'}20` }}>
                      <span className="text-lg">🌍</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary group-hover:text-brand-indigo-light transition-colors leading-tight">{project.name}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">{project.domain}</p>
                    </div>
                  </div>
                  <StatusBadge status={project.status} size="xs" />
                </div>

                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{project.description}</p>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: TrendingUp, val: `${project.impact_score}`, label: 'Score' },
                    { icon: DollarSign, val: `₹${(project.funds / 1000).toFixed(0)}K`, label: 'Funds' },
                    { icon: Users, val: `${(project.beneficiaries / 1000).toFixed(0)}K`, label: 'Reach' },
                  ].map(({ icon: Icon, val, label }) => (
                    <div key={label} className="bg-surface-hover rounded-lg p-2 text-center">
                      <p className="text-xs font-bold text-text-primary">{val}</p>
                      <p className="text-[9px] text-text-muted">{label}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] text-text-muted">Progress</span>
                    <span className="text-[10px] text-text-primary font-medium">{project.completed_milestones}/{project.milestones}</span>
                  </div>
                  <div className="h-1.5 bg-surface-active rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-brand rounded-full transition-all"
                      style={{ width: `${(project.completed_milestones / project.milestones) * 100}%` }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>
    </div>
  )
}
