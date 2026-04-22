export function KPICardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-8 w-8 rounded-xl" />
      </div>
      <div className="skeleton h-7 w-32 rounded" />
      <div className="skeleton h-3 w-20 rounded" />
    </div>
  )
}

export function ChartSkeleton({ height = 280 }) {
  return (
    <div className="card p-5 space-y-4">
      <div className="skeleton h-4 w-36 rounded" />
      <div className="skeleton rounded-xl" style={{ height }} />
    </div>
  )
}

export function TableRowSkeleton() {
  return (
    <tr className="border-b border-surface-border">
      {[40, 24, 20, 16, 20, 12].map((w, i) => (
        <td key={i} className="px-4 py-3.5">
          <div className={`skeleton h-3 rounded`} style={{ width: `${w}%` }} />
        </td>
      ))}
    </tr>
  )
}

export function InsightCardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-3 w-28 rounded" />
      <div className="skeleton h-8 w-48 rounded" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-3/4 rounded" />
    </div>
  )
}
