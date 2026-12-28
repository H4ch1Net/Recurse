import { useMemo, useRef, useState } from 'react'
import { Plus, RotateCcw } from 'lucide-react'
import { useChoiceKeys } from '../hooks/useHotkeys'
import { highlight } from '../lib/highlight'
import { shuffle } from '../lib/random'
import { sfx } from '../lib/sfx'
import { haptic } from '../lib/haptics'
import { solutionLines } from '../lib/blocks'

/** Put a whole solution together from shuffled lines, then hand it to the editor to be tested. */
export default function BlockBuilder({ code, language, onUse, onCancel }) {
  const pool = useMemo(() => shuffle(solutionLines(code).map((text, id) => ({ id, text }))), [code])
  const [order, setOrder] = useState([])
  const byId = useMemo(() => new Map(pool.map((b) => [b.id, b])), [pool])
  const line = (text) => <span dangerouslySetInnerHTML={{ __html: highlight(text, language) }} />
  const step = Math.min(...pool.map((b) => b.text.length - b.text.trimStart().length).filter(Boolean), 4)
  const full = order.length === pool.length
  const ref = useRef(null)
  useChoiceKeys(ref, '.drill-block', { submit: '.drill-build-actions .btn-primary' })
  return (
    <div className="block-builder" ref={ref}>
      <div className="drill-code drill-build" aria-label="Your program">
        {!order.length && <p className="drill-build-empty">Tap the lines in the order they should run. The tests decide if it works.</p>}
        {order.map((id, i) => (
          <button key={id} type="button" className="drill-line tappable" onClick={() => { setOrder((o) => o.filter((x) => x !== id)); sfx.tap() }} aria-label={`Remove: ${byId.get(id).text.trim()}`}>
            <span className="drill-ln" aria-hidden="true">{i + 1}</span>{line(byId.get(id).text)}
          </button>
        ))}
      </div>
      <div className="drill-pool" aria-label="Lines to use">
        {pool.filter((b) => !order.includes(b.id)).map((b) => (
          <button key={b.id} type="button" className="drill-block" onClick={() => { setOrder((o) => [...o, b.id]); sfx.tap(); haptic.tap() }}>
            <span className="drill-block-in" style={{ '--in': (b.text.length - b.text.trimStart().length) / step }}>{line(b.text.trim())}</span>
            <Plus size={14} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="row between wrap drill-build-actions">
        <button type="button" className="btn btn-sm btn-ghost" onClick={onCancel}>Back to typing</button>
        <div className="row">
          {order.length > 0 && <button type="button" className="btn btn-sm btn-ghost" onClick={() => setOrder([])}><RotateCcw size={14} /> Clear</button>}
          <button type="button" className="btn btn-sm btn-primary" disabled={!full} onClick={() => onUse(`${order.map((id) => byId.get(id).text).join('\n')}\n`)}>{full ? 'Put it in the editor' : `${order.length} of ${pool.length} lines`}</button>
        </div>
      </div>
    </div>
  )
}
