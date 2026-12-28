import { MISSION_LENGTHS } from '../lib/journey'
import { sfx } from '../lib/sfx'

/** How long the daily mission should take. */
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
