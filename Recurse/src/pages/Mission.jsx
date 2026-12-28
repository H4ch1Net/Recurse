import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Briefcase, Check, Code, Play, Repeat, Zap } from 'lucide-react'
import { useApp } from '../state/context'
import { useMission } from '../hooks/useMission'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useHotkeys } from '../hooks/useHotkeys'
import { currentStreak } from '../lib/gamification'
import { MISSION_LENGTHS, daysUntil, hireReadiness, weekLog } from '../lib/journey'
import { currentLadder, ladderProgress } from '../lib/ladders'
import { formatDate } from '../lib/dates'
import { feedbackComplete } from '../lib/juice'
import { sfx } from '../lib/sfx'
import SPACE from '../data/space.json'
import Traverse from '../components/Traverse'
import InstallCard from '../components/InstallCard'
import WhatsNew from '../components/WhatsNew'
import PathIcon from '../components/PathIcon'
import { COLLECTIONS } from '../lib/collections'
import { focusFirst } from '../lib/goals'

const ICONS = { drills: Zap, recall: Repeat, code: Code, career: Briefcase, lesson: BookOpen }

function Week({ days }) {
  const done = days.filter((d) => d.mission).length
  return (
    <div className="week" role="img" aria-label={`${done} missions finished this week`}>
      {days.map((d) => (
        <span key={d.key} className={`week-day${d.mission ? ' done' : d.active ? ' some' : ''}${d.today ? ' today' : ''}${d.future ? ' future' : ''}`}>
          <i>{d.mission && <Check size={13} strokeWidth={3} />}</i>
          <b>{d.letter}</b>
        </span>
      ))}
    </div>
  )
}

/** Home: today's mission, the rover, and how close you are to hired. */
export default function Mission() {
  useDocumentTitle('Mission')
  const { stats, practice, journey, user, updateSettings, updateJourney, now } = useApp()
  const { steps, next, done, count, mission, minutes, today } = useMission({ create: true })
  const navigate = useNavigate()
  useHotkeys({ r: () => next && navigate(next.to), Enter: () => { if (!next || document.activeElement !== document.body) return false; navigate(next.to) } })

  // Finishing the last step anywhere marks the day the next time this screen is seen.
  const celebrated = useRef(false)
  useEffect(() => {
    if (!done || !mission || mission.doneAt || celebrated.current) return
    celebrated.current = true
    updateJourney((j) => ({ mission: { ...j.mission, doneAt: new Date().toISOString() }, missionDays: { ...j.missionDays, [today]: true } }))
    const id = setTimeout(() => feedbackComplete({ big: true }), 350)
    return () => clearTimeout(id)
  }, [done, mission, today, updateJourney])

  const streak = currentStreak(stats, now)
  const week = weekLog(journey, stats, now)
  const ready = hireReadiness({ practice, stats, journey })
  const ladder = currentLadder(practice)
  const paths = focusFirst(COLLECTIONS).filter((c) => (user.goals || []).includes(c.id))
  const climb = ladder ? ladderProgress(ladder, practice) : null
  const deadline = SPACE.targets
    .filter((t) => t.due && !t.onSite && daysUntil(t.due, now) >= 0 && !journey.apps.some((a) => a.targetId === t.id && a.status !== 'saved'))
    .sort((a, b) => a.due.localeCompare(b.due))[0]

  return (
    <div className="page mission-page">
      <WhatsNew />
      <section className={`mission${done ? ' is-done' : ''}`} aria-labelledby="mission-title">
        <header className="mission-head">
          <div>
            <h1 id="mission-title" className="mission-title">{done ? 'Mission complete' : count ? 'Keep going' : 'Today’s mission'}</h1>
            <p className="mission-sub">{done ? 'Anything more today is a bonus.' : `${count} of ${steps.length} done`}</p>
          </div>
          <div className="mission-length" role="radiogroup" aria-label="Mission length">
            {MISSION_LENGTHS.map((l) => (
              <button key={l.minutes} type="button" role="radio" aria-checked={minutes === l.minutes} disabled={Boolean(mission?.doneAt)} onClick={() => { sfx.tap(); updateSettings({ missionMinutes: l.minutes }) }}>{l.minutes}<span>min</span></button>
            ))}
          </div>
        </header>
        <ol className="mission-steps">
          {steps.map((step, i) => {
            const Icon = ICONS[step.kind] || Zap
            const isNext = next && steps.indexOf(steps.find((s) => !s.done)) === i
            return (
              <li key={step.kind}>
                <Link to={step.to} className={`mission-step${step.done ? ' done' : ''}${isNext ? ' next' : ''}`}>
                  <span className="mission-step-icon" aria-hidden="true">{step.done ? <Check size={18} strokeWidth={3} /> : <Icon size={18} />}</span>
                  <span className="grow">
                    <span className="mission-step-title">{step.title}</span>
                    <span className="mission-step-note">{step.note}</span>
                  </span>
                  {step.done ? <span className="sr-only">Done</span> : <ArrowRight size={16} aria-hidden="true" />}
                </Link>
              </li>
            )
          })}
        </ol>
        {next ? (
          <Link to={next.to} className="btn btn-primary btn-go"><Play size={20} fill="currentColor" /> {count ? 'Next step' : 'Start'}</Link>
        ) : (
          <Link to="/drills" className="btn btn-go">Bonus drills</Link>
        )}
      </section>

      <div className="mission-side">
        <InstallCard />
        <section className="panel" aria-label="Your rover">
          <Traverse xp={stats.xp} />
          <Week days={week} />
          <p className="xsmall subtle">{streak > 1 ? `${streak} days in a row. ` : ''}Everything you do moves the rover. Miss a day and it waits for you.</p>
        </section>

        <Link to="/career" className="panel panel-link ready-panel">
          <div className="row between"><h2 className="panel-title">Hire readiness</h2><span className="ready-score">{ready.score}%</span></div>
          <div className="ready-stages">
            {ready.stages.map((s) => (
              <span key={s.id} className="ready-stage"><i><b style={{ width: `${Math.round(s.value * 100)}%` }} /></i><span>{s.title}</span></span>
            ))}
          </div>
        </Link>

        <section className="panel your-paths" aria-labelledby="your-paths">
          <div className="row between"><h2 className="panel-title" id="your-paths">{paths.length ? 'Your paths' : 'Pick a path'}</h2><Link to="/paths?change" className="btn btn-sm">{paths.length ? 'Change' : 'Choose'}</Link></div>
          {paths.length > 0 && (
            <div className="row wrap path-chips">
              {paths.map((c) => <Link key={c.id} to={`/path/${c.id}`} className="path-badge" style={{ '--hue': c.hue }}><PathIcon collection={c} size="sm" /> {c.name}</Link>)}
            </div>
          )}
        </section>

        {ladder && (
          <Link to={`/drills/${ladder.id}`} className="panel panel-link climb-panel">
            <div className="grow">
              <h2 className="panel-title">{ladder.title}</h2>
              <p className="xsmall subtle">{climb.cleared} of {climb.drills} drills, {climb.written} written from scratch</p>
            </div>
            <ArrowRight size={16} />
          </Link>
        )}

        {deadline && (
          <Link to="/career?view=space" className="panel panel-link climb-panel">
            <div className="grow">
              <h2 className="panel-title">{deadline.company}: {deadline.role}</h2>
              <p className="xsmall subtle">Closes in {daysUntil(deadline.due, now)} days, {formatDate(`${deadline.due}T12:00:00`)}</p>
            </div>
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  )
}
