import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Code, RotateCcw, X, Zap } from 'lucide-react'
import { useApp } from '../state/context'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { buildDrillSet, getLadder, ladderProgress } from '../lib/ladders'
import { getChallenge } from '../lib/challenges'
import { feedbackComplete, floatText } from '../lib/juice'
import DrillCard from '../components/drills/DrillCard'
import MissionNext from '../components/MissionNext'

/** A full-screen set of drills. A missed one comes back at the end of the set. */
export default function DrillRun() {
  const [params] = useSearchParams()
  const ladderId = params.get('ladder')
  const { practice, recordDrill, stats } = useApp()
  const navigate = useNavigate()
  useDocumentTitle('Drills')
  const [queue, setQueue] = useState(() => buildDrillSet(practice, { ladderId }).map((drill) => ({ drill, again: false })))
  const [index, setIndex] = useState(0)
  const [combo, setCombo] = useState(0)
  const [right, setRight] = useState(0)
  const [xpBefore] = useState(stats.xp || 0)
  const barRef = useRef(null)
  const total = queue.length
  const item = queue[index]
  const finished = index >= total

  useEffect(() => {
    if (!finished || !total) return
    const id = setTimeout(() => feedbackComplete({ big: right === total }), 200)
    return () => clearTimeout(id)
    // Once, when the last drill is done.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const onDone = ({ correct }) => {
    if (!item.again) {
      const xp = recordDrill(item.drill.id, { firstTry: correct })
      floatText(barRef.current, `+${xp} m`, { tone: correct ? 'good' : 'accent' })
      if (correct) setRight((n) => n + 1)
      else setQueue((q) => [...q, { drill: item.drill, again: true }])
    }
    setCombo((c) => (correct ? c + 1 : 0))
    setIndex((i) => i + 1)
    window.scrollTo(0, 0)
  }

  const close = () => navigate(ladderId ? `/drills/${ladderId}` : '/')
  const firstTries = queue.filter((q) => !q.again).length

  if (!total) {
    return (
      <main className="run"><div className="run-end">
        <h1 className="mission-title">Nothing to drill right now</h1>
        <p className="muted">Every ladder is clear and nothing is due. Write some code instead.</p>
        <Link to="/practice?tab=challenges" className="btn btn-primary btn-lg"><Code size={18} /> Coding problems</Link>
      </div></main>
    )
  }

  if (finished) {
    const ladder = getLadder(ladderId || queue[firstTries - 1].drill.ladder)
    const climb = ladderProgress(ladder, practice)
    const write = climb.drillsDone ? getChallenge(ladder.write.find((id) => !practice.challenges?.[id])) : null
    return (
      <main className="run"><div className="run-end rise">
        <p className="run-end-num">{right}<span>/{firstTries}</span></p>
        <h1 className="mission-title">{right === firstTries ? 'All right first time' : right >= firstTries / 2 ? 'Good set' : 'That is how it sticks'}</h1>
        <p className="muted">{right === firstTries ? 'These come back in a few days, just before they fade.' : 'The ones you missed come back tomorrow.'} Rover: +{Math.max(0, (stats.xp || 0) - xpBefore)} m.</p>
        <MissionNext />
        {write && <Link to={`/practice/challenge/${write.id}`} className="btn btn-lg"><Code size={18} /> Now write it: {write.title}</Link>}
        <div className="row wrap run-end-actions">
          {!climb.drillsDone && <button type="button" className="btn btn-lg" onClick={() => { setQueue(buildDrillSet(practice, { ladderId }).map((drill) => ({ drill, again: false }))); setIndex(0); setRight(0); setCombo(0) }}><RotateCcw size={16} /> Five more</button>}
          <Link to={`/drills/${ladder.id}`} className="btn btn-lg btn-ghost">{ladder.title} <ArrowRight size={16} /></Link>
        </div>
      </div></main>
    )
  }

  const ladder = getLadder(item.drill.ladder)
  return (
    <main className="run">
      <header className="run-head" ref={barRef}>
        <button type="button" className="icon-btn" onClick={close} aria-label="Leave the set"><X size={20} /></button>
        <div className="run-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index} aria-label="Progress">
          {queue.map((q, i) => <span key={i} className={i < index ? 'done' : i === index ? 'now' : ''} />)}
        </div>
        <span className={`run-combo${combo > 1 ? ' on' : ''}`} aria-label={`${combo} in a row`}><Zap size={15} /> {combo}</span>
      </header>
      <p className="run-ladder">{ladder.title}{item.again ? ' · one more try' : ''}</p>
      <DrillCard key={`${index}:${item.drill.id}`} drill={item.drill} given={ladder.given} combo={combo} onDone={onDone} />
    </main>
  )
}
