import { Link } from 'react-router-dom'
import { ArrowRight, Check, Flag } from 'lucide-react'
import { useMission } from '../hooks/useMission'

/** After a mission step is finished anywhere in the app: what comes next, one tap away. */
export default function MissionNext() {
  const { steps, next, done, count } = useMission()
  if (!steps.length || count === 0) return null
  return (
    <Link to={done ? '/' : next.to} className={`mission-next${done ? ' done' : ''}`}>
      <span className="mission-next-icon" aria-hidden="true">{done ? <Flag size={18} /> : <Check size={18} />}</span>
      <span className="grow">
        <span className="mission-next-label">{done ? 'Mission complete' : `Mission ${count} of ${steps.length}`}</span>
        <span className="mission-next-title">{done ? 'See your rover' : `Next: ${next.title}`}</span>
      </span>
      <ArrowRight size={18} />
    </Link>
  )
}
