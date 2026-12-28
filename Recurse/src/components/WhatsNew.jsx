import { useState } from 'react'
import { useApp } from '../state/context'
import { COLLECTIONS } from '../lib/collections'
import { goalSubjects } from '../lib/goals'
import { APP_VERSION } from '../lib/journey'
import { sfx } from '../lib/sfx'
import GoalPicker from './GoalPicker'
import Modal from './Modal'
import { MinutesPick } from './StartPicks'

/** Shown once to someone who used an older version. Their progress carries over untouched. */
export default function WhatsNew() {
  const { journey, updateJourney, user, updateUser, settings, updateSettings, packMap } = useApp()
  const [goals, setGoals] = useState(() => [...new Set(['swe-internship', ...(user.goals || [])])])
  const [minutes, setMinutes] = useState(settings.missionMinutes || 20)
  if ((journey.seen || 0) >= APP_VERSION) return null
  const done = () => {
    updateUser({ goals, interests: goalSubjects(goals, COLLECTIONS, packMap) })
    updateSettings({ missionMinutes: minutes })
    updateJourney({ seen: APP_VERSION })
  }
  return (
    <Modal sticky title="Recurse is new" description="Less reading, more doing. Your cards, labs and streak are all still here." onClose={() => updateJourney({ seen: APP_VERSION })} actions={<button type="button" className="btn btn-primary btn-lg" onClick={done}>Show me today’s mission</button>}>
      <div className="stack-lg">
        <h3 className="panel-title">What are you going for? Pick any.</h3>
        <GoalPicker compact showTaglines={false} selected={goals} onToggle={(id) => { sfx.tap(); setGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id])) }} />
        <h3 className="panel-title">How long do you have most days?</h3>
        <MinutesPick value={minutes} onChange={setMinutes} />
      </div>
    </Modal>
  )
}
