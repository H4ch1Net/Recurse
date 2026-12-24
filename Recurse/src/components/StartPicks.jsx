import { Check } from 'lucide-react'
import { COLLECTIONS } from '../lib/collections'
import { MISSION_LENGTHS } from '../lib/journey'
import { sfx } from '../lib/sfx'
import PathIcon from './PathIcon'

const FOCUS = [
  { id: 'swe-internship', title: 'A software engineering job', note: 'Pass the screens, build proof, get hired' },
  { id: 'space-robotics-software', title: 'Space and rover software', note: 'Flight code, sensors, state machines' }
]

/** The two goals this app is built around. */
export function FocusPick({ goals, onToggle }) {
  return (
    <div className="focus-pick">
      {FOCUS.map((f) => {
        const collection = COLLECTIONS.find((c) => c.id === f.id)
        const on = goals.includes(f.id)
        return (
          <button key={f.id} type="button" className="focus-option" aria-pressed={on} onClick={() => onToggle(f.id)}>
            {collection && <PathIcon collection={collection} size="lg" />}
            <span className="grow"><span className="focus-title">{f.title}</span><span className="small subtle">{f.note}</span></span>
            <span className="focus-check" aria-hidden="true">{on && <Check size={16} strokeWidth={3} />}</span>
          </button>
        )
      })}
    </div>
  )
}

export function MinutesPick({ value, onChange }) {
  return (
    <div className="minutes-pick" role="radiogroup" aria-label="Minutes a day">
      {MISSION_LENGTHS.map((l) => (
        <button key={l.minutes} type="button" role="radio" aria-checked={value === l.minutes} onClick={() => { sfx.tap(); onChange(l.minutes) }}>
          <b>{l.minutes}</b><span>minutes</span>
        </button>
      ))}
    </div>
  )
}
