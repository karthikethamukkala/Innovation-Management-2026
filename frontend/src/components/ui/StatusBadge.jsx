import clsx from 'clsx'

const DOT = { Active: '●', Completed: '✓', Paused: '⏸' }

export default function StatusBadge({ status, size = 'sm' }) {
  const map = {
    Active:    'badge-active',
    Completed: 'badge-completed',
    Paused:    'badge-paused',
  }
  return (
    <span className={clsx(map[status] || 'badge bg-surface-active text-text-muted', size === 'xs' && 'text-[10px] px-2 py-0.5')}>
      <span className="text-[8px]">{DOT[status] || '○'}</span>
      {status}
    </span>
  )
}
