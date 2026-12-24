import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BookOpen, Check, ChevronLeft, Code, Play } from 'lucide-react'
import { useApp } from '../state/context'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { DRILL_KINDS, LADDERS, currentLadder, dueDrills, getLadder, ladderProgress } from '../lib/ladders'
import { getChallenge } from '../lib/challenges'
import CodeBlock from '../components/CodeBlock'

function Rungs({ ladder, practice }) {
  return (
    <span className="rungs" aria-hidden="true">
      {ladder.drills.map((d) => <i key={d.id} className={practice.drills?.[d.id] ? 'on' : ''} />)}
      {ladder.write.map((id) => <i key={id} className={`write${practice.challenges?.[id] ? ' on' : ''}`} />)}
    </span>
  )
}

export function LadderList({ practice }) {
  const now = currentLadder(practice)
  return (
    <ol className="ladder-list">
      {LADDERS.map((ladder) => {
        const p = ladderProgress(ladder, practice)
        return (
          <li key={ladder.id}>
            <Link to={`/drills/${ladder.id}`} className={`ladder-row${p.done ? ' done' : ''}${now?.id === ladder.id ? ' now' : ''}`}>
              <span className="ladder-num" aria-hidden="true">{p.done ? <Check size={16} strokeWidth={3} /> : ladder.order + 1}</span>
              <span className="grow">
                <span className="list-title">{ladder.title}</span>
                <Rungs ladder={ladder} practice={practice} />
              </span>
              <span className="xsmall subtle tabular">{p.cleared + p.written}/{p.drills + p.writes}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

/** Every pattern ladder, in order. */
export default function Drills() {
  useDocumentTitle('Pattern drills')
  const { practice, now } = useApp()
  const due = dueDrills(practice, now).length
  return (
    <div className="page narrow">
      <Link to="/practice" className="back-link small"><ChevronLeft size={16} /> Train</Link>
      <div className="page-head">
        <div>
          <h1 className="page-title">Pattern drills</h1>
          <p className="page-sub">Read a little code, fill a gap, find a bug, build it. Then write it yourself.</p>
        </div>
        <Link to="/drills/run" className="btn btn-primary btn-lg"><Play size={18} fill="currentColor" /> {due ? `Drill, ${due} due` : 'Drill'}</Link>
      </div>
      <LadderList practice={practice} />
    </div>
  )
}

/** One ladder: when to use the pattern, its shape, the drills and the problems to write. */
export function LadderPage() {
  const { ladderId } = useParams()
  const ladder = getLadder(ladderId)
  const { practice, packMap } = useApp()
  useDocumentTitle(ladder?.title || 'Drills')
  if (!ladder) return <Navigate to="/drills" replace />
  const p = ladderProgress(ladder, practice)
  const pack = packMap.get(ladder.pack)
  return (
    <div className="page narrow ladder-page">
      <Link to="/drills" className="back-link small"><ChevronLeft size={16} /> Pattern drills</Link>
      <h1 className="page-title">{ladder.title}</h1>
      <dl className="ladder-facts">
        <div><dt>Use it when</dt><dd>{ladder.when}</dd></div>
        <div><dt>The idea</dt><dd>{ladder.idea}</dd></div>
      </dl>
      <Link to={`/drills/run?ladder=${ladder.id}`} className="btn btn-primary btn-go"><Play size={20} fill="currentColor" /> {p.cleared === 0 ? 'Start' : p.drillsDone ? 'Run them again' : `Next ${Math.min(5, p.drills - p.cleared)} drills`}</Link>

      <section>
        <div className="section-head"><h2 className="section-title">Drills</h2><span className="callno">{p.cleared} / {p.drills}</span></div>
        <ul className="ladder-drills">
          {ladder.drills.map((d) => (
            <li key={d.id} className={practice.drills?.[d.id] ? 'done' : ''}>
              <span className="ladder-dot" aria-hidden="true">{practice.drills?.[d.id] && <Check size={12} strokeWidth={3} />}</span>
              <span className="xsmall subtle">{DRILL_KINDS[d.kind]}</span>
              <span className="small">{d.prompt}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="section-head"><h2 className="section-title">Now write it yourself</h2><span className="callno">{p.written} / {p.writes}</span></div>
        <div className="list">
          {ladder.write.map((id) => {
            const c = getChallenge(id)
            const entry = practice.challenges?.[id]
            return (
              <Link key={id} to={`/practice/challenge/${id}`} className="list-row">
                <Code size={16} className="subtle" />
                <div className="grow"><div className="list-title">{c.title}</div><div className="xsmall subtle">{c.pattern}</div></div>
                {entry ? <span className="stamp good">Solved</span> : <span className={`chip ${c.difficulty === 'easy' ? 'good' : c.difficulty === 'hard' ? 'bad' : 'outline'}`}>{c.difficulty}</span>}
              </Link>
            )
          })}
        </div>
      </section>

      <details className="ladder-shape">
        <summary>Show the shape of the code</summary>
        <CodeBlock code={ladder.template} language="python" />
      </details>
      {pack && <Link to={`/topic/${pack.id}/lesson`} className="small ladder-lesson"><BookOpen size={14} /> Lesson: {pack.name} <ArrowRight size={14} /></Link>}
    </div>
  )
}
