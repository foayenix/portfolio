import { STATUS, type Status } from '@/data/projects'

/**
 * How far a build got, said in one word wherever the build is named.
 *
 * The accent is spent on `live` alone, because that is the only status a
 * visitor can act on without asking me for anything. Every other status is
 * neutral: they are facts, not failures, and colouring them differently would
 * turn the scale into a ranking.
 */
export default function StatusTag({
  status,
  size = 'sm',
}: {
  status: Status
  size?: 'sm' | 'md'
}) {
  const live = status === 'live'
  const pad = size === 'md' ? 'px-3 py-1 text-[1rem]' : 'px-2.5 py-0.5 text-[0.875rem]'

  return (
    <span
      className={`ui inline-block whitespace-nowrap rounded-full ${pad} ${
        live
          ? 'bg-[var(--brass-deep)] text-[var(--on-brass)]'
          : 'border border-[var(--ink-2)] text-[var(--ink-2)]'
      }`}
    >
      {STATUS[status].label}
    </span>
  )
}
