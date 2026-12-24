import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useApp } from '../state/context'
import { COLLECTIONS } from '../lib/collections'
import { goalSubjects } from '../lib/goals'
import { APP_VERSION } from '../lib/journey'
import { sfx } from '../lib/sfx'
import { celebrate } from '../lib/juice'
import BrandMark from '../components/BrandMark'
import GoalPicker from '../components/GoalPicker'
import { FocusPick, MinutesPick } from '../components/StartPicks'

/** First run: say what you want, say how long you have, go. Two taps, no reading. */
export default function Onboarding() {
  const { updateUser, updateSettings, updateJourney, user, settings, packMap } = useApp()
  const [step, setStep] = useState(0)
  const [goals, setGoals] = useState(user.goals?.length ? user.goals : ['swe-internship'])
  const [minutes, setMinutes] = useState(settings.missionMinutes || 20)

  const toggle = (id) => {
    sfx.tap()
    setGoals((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]))
  }
  const finish = () => {
    updateSettings({ missionMinutes: minutes })
    updateJourney({ seen: APP_VERSION })
    updateUser({ goals, interests: goalSubjects(goals, COLLECTIONS, packMap), onboardingComplete: true, createdAt: user.createdAt || new Date().toISOString() })
    celebrate()
  }
  if (user.onboardingComplete) return <Navigate to="/" replace />

  return (
    <main className="start">
      <div className="start-inner">
        <div className="brand"><BrandMark size={32} /> <span className="wordmark">Recurse</span></div>
        {step === 0 ? (
          <div className="stack-lg rise" key="goal">
            <h1 className="start-title">What are you going for?</h1>
            <FocusPick goals={goals} onToggle={toggle} />
            <details className="start-more">
              <summary>Something else <ChevronDown size={16} /></summary>
              <GoalPicker selected={goals} onToggle={toggle} showTaglines={false} />
            </details>
            <button type="button" className="btn btn-primary btn-go" disabled={!goals.length} onClick={() => { sfx.tap(); setStep(1) }}>Next <ArrowRight size={20} /></button>
          </div>
        ) : (
          <div className="stack-lg rise" key="time">
            <h1 className="start-title">How long do you have most days?</h1>
            <MinutesPick value={minutes} onChange={setMinutes} />
            <p className="small subtle">You can change it any day, right on the mission.</p>
            <button type="button" className="btn btn-primary btn-go" onClick={finish}>Start my first mission</button>
            <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>Back</button>
          </div>
        )}
      </div>
    </main>
  )
}
