import { useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, Plus, RotateCcw, X } from 'lucide-react'
import { useChoiceKeys } from '../../hooks/useHotkeys'
import { highlight } from '../../lib/highlight'
import { DRILL_KINDS, blocksCorrect } from '../../lib/ladders'
import { shuffle } from '../../lib/random'
import { feedbackCorrect, feedbackWrong } from '../../lib/juice'
import { sfx } from '../../lib/sfx'
import { haptic } from '../../lib/haptics'

const indentOf = (line) => line.length - line.trimStart().length

/** One line of highlighted code. */
function Line({ text }) {
  return <span dangerouslySetInnerHTML={{ __html: highlight(text || ' ', 'python') }} />
}

function Code({ code, children }) {
  return (
    <div className="drill-code" role="group" aria-label="Code">
      {code.split('\n').map((line, i) => (children ? children(line, i) : <div key={i} className="drill-line"><span className="drill-ln" aria-hidden="true">{i + 1}</span><Line text={line} /></div>))}
    </div>
  )
}

function Options({ drill, picked, onPick, mono = true }) {
  const options = useMemo(() => shuffle([drill.answer, ...drill.wrong]), [drill])
  return (
    <div className={`drill-options${options.some((o) => o.length > 18) ? ' wide' : ''}`}>
      {options.map((option) => {
        const state = !picked ? '' : option === drill.answer ? ' is-right' : option === picked ? ' is-wrong' : ' is-dim'
        return (
          <button key={option} type="button" className={`drill-option${mono ? ' mono' : ''}${state}`} disabled={Boolean(picked)} onClick={(e) => onPick(option, e.currentTarget)}>
            {option}
          </button>
        )
      })}
    </div>
  )
}

function Trace({ drill, picked, onPick }) {
  return <><Code code={drill.code} /><Options drill={drill} picked={picked} onPick={onPick} /></>
}

function Blank({ drill, picked, onPick }) {
  return (
    <>
      <Code code={drill.code}>
        {(line, i) => {
          const [before, after] = line.split('____')
          return (
            <div key={i} className="drill-line">
              <span className="drill-ln" aria-hidden="true">{i + 1}</span>
              {after === undefined ? <Line text={line} /> : (
                <>
                  <Line text={before} />
                  <span className={`drill-gap${picked ? (picked === drill.answer ? ' is-right' : ' is-wrong') : ''}`}>{picked || <span className="sr-only">blank</span>}</span>
                  <Line text={after} />
                </>
              )}
            </div>
          )
        }}
      </Code>
      <p className="drill-output"><span>Should print</span><code>{drill.output}</code></p>
      <Options drill={drill} picked={picked} onPick={onPick} />
    </>
  )
}

function Bug({ drill, picked, onPick }) {
  return (
    <>
      <Code code={drill.code}>
        {(line, i) => {
          const state = picked === null ? '' : i === drill.line ? ' is-bug' : i === picked ? ' is-wrong' : ' is-dim'
          return (
            <button key={i} type="button" className={`drill-line tappable${state}`} disabled={picked !== null} onClick={(e) => onPick(i, e.currentTarget)} aria-label={`Line ${i + 1}: ${line.trim()}`}>
              <span className="drill-ln" aria-hidden="true">{i + 1}</span>
              <Line text={line} />
            </button>
          )
        }}
      </Code>
      <p className="drill-output"><span>Should print</span><code>{drill.output}</code></p>
      {picked !== null && <div className="drill-fix"><span className="drill-fix-label">Fix</span><Line text={drill.fix.trim()} /></div>}
    </>
  )
}

/** Tap lines into place. Indentation is given, one line does not belong. */
function Blocks({ drill, onCheck, settled }) {
  const pool = useMemo(() => shuffle([...drill.lines, ...drill.extra].map((text, id) => ({ id, text }))), [drill])
  const [order, setOrder] = useState([])
  const [wrongAt, setWrongAt] = useState(null)
  const byId = useMemo(() => new Map(pool.map((b) => [b.id, b])), [pool])
  const left = pool.filter((b) => !order.includes(b.id))
  const full = order.length === drill.lines.length
  const ref = useRef(null)

  const add = (id) => {
    setWrongAt(null)
    setOrder((o) => [...o, id])
    sfx.tap()
    haptic.tap()
  }
  const remove = (id) => {
    setWrongAt(null)
    setOrder((o) => o.filter((x) => x !== id))
    sfx.tap()
  }
  const check = () => {
    const lines = order.map((id) => byId.get(id).text)
    const right = blocksCorrect(drill, lines)
    if (!right) {
      const miss = lines.findIndex((line, i) => line !== drill.lines[i])
      setWrongAt(miss)
    }
    onCheck(right, ref.current)
  }

  return (
    <>
      <div className={`drill-code drill-build${settled ? ' is-right' : ''}`} ref={ref} aria-label="Your program">
        {order.length === 0 && <p className="drill-build-empty">Tap the lines in the order they should run.</p>}
        {order.map((id, i) => (
          <button key={id} type="button" className={`drill-line tappable${wrongAt === i ? ' is-wrong' : ''}`} disabled={settled} onClick={() => remove(id)} aria-label={`Remove: ${byId.get(id).text.trim()}`}>
            <span className="drill-ln" aria-hidden="true">{i + 1}</span>
            <Line text={byId.get(id).text} />
          </button>
        ))}
      </div>
      {!settled && (
        <>
          <div className="drill-pool" aria-label="Lines to use">
            {left.map((b) => (
              <button key={b.id} type="button" className="drill-block" disabled={full} onClick={() => add(b.id)}>
                <span className="drill-block-in" style={{ '--in': indentOf(b.text) / 4 }}><Line text={b.text.trim()} /></span>
                <Plus size={14} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="row between drill-build-actions">
            <span className="xsmall subtle">{order.length} of {drill.lines.length} lines. {drill.extra.length ? 'One line is a trap.' : ''}</span>
            <div className="row">
              {order.length > 0 && <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setOrder([]); setWrongAt(null) }}><RotateCcw size={14} /> Clear</button>}
              <button type="button" className="btn btn-sm btn-primary" disabled={!full} onClick={check}>Run it</button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

/**
 * One drill. Calls onDone({ correct }) when the learner moves on. A build drill can be tried
 * again until it works; the others show the answer and the reason after one tap.
 */
export default function DrillCard({ drill, given, combo = 0, onDone }) {
  const [picked, setPicked] = useState(null)
  const [missed, setMissed] = useState(false)
  const [settled, setSettled] = useState(false)
  const nextRef = useRef(null)
  const rootRef = useRef(null)
  useChoiceKeys(rootRef, '.drill-option, .drill-kind-bug button.drill-line, .drill-block', { submit: '.drill-next, .drill-build-actions .btn-primary' })

  const settle = (right, el) => {
    if (right) feedbackCorrect(el, { combo })
    else feedbackWrong(el)
    if (!right) setMissed(true)
    if (right || drill.kind !== 'blocks') {
      setSettled(true)
      setTimeout(() => nextRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 80)
    }
  }
  const pick = (value, el) => {
    if (picked !== null) return
    setPicked(value)
    settle(drill.kind === 'bug' ? value === drill.line : value === drill.answer, el)
  }
  const correct = settled && !missed

  return (
    <div className={`drill drill-kind-${drill.kind}`} ref={rootRef}>
      <div className="drill-kind">{DRILL_KINDS[drill.kind]}</div>
      <h1 className="drill-prompt">{drill.prompt}</h1>
      {given && <p className="small muted drill-given">{given}</p>}
      {drill.kind === 'trace' && <Trace drill={drill} picked={picked} onPick={pick} />}
      {drill.kind === 'blank' && <Blank drill={drill} picked={picked} onPick={pick} />}
      {drill.kind === 'bug' && <Bug drill={drill} picked={picked} onPick={pick} />}
      {drill.kind === 'blocks' && <Blocks drill={drill} settled={settled} onCheck={settle} />}
      {drill.kind === 'blocks' && missed && !settled && (
        <div className="drill-verdict bad" role="status">
          <X size={18} /><span>Not yet. The highlighted line does not belong there. Tap it to take it out.</span>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => onDone({ correct: false })}>Skip</button>
        </div>
      )}
      {settled && (
        <div className={`drill-verdict ${correct || drill.kind === 'blocks' ? 'good' : 'bad'} rise`} role="status">
          {correct || drill.kind === 'blocks' ? <Check size={18} /> : <X size={18} />}
          <span>{drill.why}</span>
        </div>
      )}
      {settled && (
        <button ref={nextRef} type="button" className="btn btn-primary btn-lg drill-next" autoFocus onClick={() => onDone({ correct })}>
          Next <ArrowRight size={18} />
        </button>
      )}
    </div>
  )
}
