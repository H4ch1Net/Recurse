import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenText, Check, ChevronDown, CircleCheck, CircleX, FlaskConical, Lightbulb, TriangleAlert, X } from 'lucide-react'
import { useApp } from '../state/context'
import { useChoiceKeys } from '../hooks/useHotkeys'
import { shuffle } from '../lib/random'
import { visualList } from '../lib/visuals'
import { topicOf } from '../lib/progress'
import { feedbackComplete, feedbackCorrect, feedbackWrong } from '../lib/juice'
import { challengesForTopic, labsForTopic } from '../lib/practice'
import Activity from '../activities/Activity'
import Visual from './visuals/Visual'
import SectionContent from './SectionContent'
import MissionNext from './MissionNext'
import { Inline } from './RichText'

/** The question, asked before anything is explained. */
function Ask({ check, picked, onPick }) {
  const order = useMemo(() => shuffle(check.choices.map((_, i) => i)), [check])
  const answered = picked !== null
  return (
    <>
      <p className="quick-q"><Inline text={check.question} /></p>
      <div className="choices">
        {order.map((original, i) => {
          const state = !answered ? '' : original === check.answer ? ' is-correct' : original === picked ? ' is-wrong' : ' is-dim'
          return (
            <button key={original} type="button" className={`choice${state}`} disabled={answered} onClick={(e) => onPick(original, e.currentTarget)}>
              <span className="choice-key">{String.fromCharCode(65 + i)}</span>
              <span className="choice-text"><Inline text={check.choices[original]} /></span>
              {answered && original === check.answer && <CircleCheck size={18} className="choice-icon good-text" />}
              {answered && original === picked && original !== check.answer && <CircleX size={18} className="choice-icon bad-text" />}
            </button>
          )
        })}
      </div>
    </>
  )
}

/**
 * A lesson as a run of questions. Each step asks first, then shows the one idea that answers
 * it, a picture, and something to try. The full text is one tap away and never required.
 */
export default function QuickLesson({ pack, lesson, onFull }) {
  const { progress, passCheck, reachSection, markLessonRead, recordActivity } = useApp()
  const navigate = useNavigate()
  const topic = topicOf(progress, pack.id)
  const total = lesson.sections.length
  const [index, setIndex] = useState(() => {
    const open = lesson.sections.findIndex((s, i) => s.check && !topic.checks?.[i])
    return topic.lessonRead || open < 0 ? 0 : open
  })
  const [picked, setPicked] = useState(null)
  const [right, setRight] = useState(0)
  const [asked, setAsked] = useState(0)
  const [combo, setCombo] = useState(0)
  const section = lesson.sections[index]
  const done = index >= total
  const ref = useRef(null)
  useChoiceKeys(ref, '.quick-ask .choice', { letters: true, submit: '.quick-answer > .drill-next' })

  if (done) {
    const next = [...challengesForTopic(pack.id).map((c) => ({ to: `/practice/challenge/${c.id}`, title: c.title })), ...labsForTopic(pack.id).map((l) => ({ to: `/practice/lab/${l.id}`, title: l.title }))]
    return (
      <div className="run-end rise">
        <p className="run-end-num">{right}<span>/{asked}</span></p>
        <h1 className="mission-title">{pack.name}: done</h1>
        <p className="muted">{pack.questions.length} cards will keep it fresh, a few at a time.</p>
        <MissionNext />
        <div className="row wrap run-end-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate(`/study/topic/${pack.id}`)}>Practice the cards <ArrowRight size={18} /></button>
          {next[0] && <Link to={next[0].to} className="btn btn-lg">{next[0].title}</Link>}
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onFull}><BookOpenText size={14} /> Read the full lesson</button>
      </div>
    )
  }

  const answered = picked !== null || !section.check
  const correct = section.check && picked === section.check.answer
  const visuals = visualList(section)
  const choose = (value, el) => {
    setPicked(value)
    setAsked((n) => n + 1)
    if (value === section.check.answer) {
      feedbackCorrect(el, { combo })
      setCombo((c) => c + 1)
      setRight((n) => n + 1)
      passCheck(pack.id, index)
    } else {
      feedbackWrong(el)
      setCombo(0)
    }
  }
  const go = () => {
    // A miss still moves on: the explanation was just read, and the cards ask again later.
    if (!correct && section.check) passCheck(pack.id, index)
    reachSection(pack.id, Math.min(total, index + 2))
    if (index + 1 >= total) {
      markLessonRead(pack.id)
      feedbackComplete({ big: true })
    }
    setPicked(null)
    setIndex((i) => i + 1)
    window.scrollTo(0, 0)
  }

  return (
    <div className="quick" key={index} ref={ref}>
      <header className="run-head">
        <Link to={`/topic/${pack.id}`} className="icon-btn" aria-label={`Leave ${pack.name}`}><X size={20} /></Link>
        <div className="run-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index} aria-label="Lesson progress">
          {lesson.sections.map((s, i) => <button key={i} type="button" className={i < index ? 'done' : i === index ? 'now' : ''} onClick={() => { setPicked(null); setIndex(i) }} aria-label={`Step ${i + 1}: ${s.title}`} />)}
        </div>
        <span className="xsmall subtle tabular">{index + 1}/{total}</span>
      </header>
      <p className="run-ladder">{pack.name}</p>
      <h1 className="quick-title"><Inline text={section.title} /></h1>
      {section.check && (
        <>
          {!answered && <p className="xsmall subtle quick-guess">Take a guess first. Being wrong here helps you remember.</p>}
          <div className="quick-ask"><Ask check={section.check} picked={picked} onPick={choose} /></div>
        </>
      )}
      {answered && (
        <div className="quick-answer rise">
          {section.check && (
            <div className={`drill-verdict ${correct ? 'good' : 'bad'}`} role="status">
              {correct ? <Check size={18} /> : <X size={18} />}
              <span><Inline text={section.check.explanation} /></span>
            </div>
          )}
          {section.key && <p className="lesson-key"><Inline text={section.key} /></p>}
          {visuals[0] && <Visual spec={visuals[0]} />}
          {section.activity && (
            <div className="quick-activity">
              <div className="eyebrow"><FlaskConical size={12} /> Try it</div>
              <Activity spec={section.activity} done={Boolean(topic.activities?.[index])} onComplete={(result) => recordActivity(pack.id, index, result)} />
            </div>
          )}
          <details className="lesson-deeper quick-more">
            <summary><BookOpenText size={15} /> Explain it in full <ChevronDown size={15} className="lesson-deeper-chevron" /></summary>
            <SectionContent pack={pack} section={section} />
            {section.tip && <div className="callout"><Lightbulb size={16} /><span><Inline text={section.tip} /></span></div>}
            {section.pitfall && <div className="callout warn pitfall"><TriangleAlert size={16} /><span><strong>Common mistake.</strong> <Inline text={section.pitfall} /></span></div>}
          </details>
          <button type="button" className="btn btn-primary btn-lg drill-next" onClick={go}>{index + 1 >= total ? 'Finish' : 'Next'} <ArrowRight size={18} /></button>
        </div>
      )}
    </div>
  )
}
