import { useState } from 'react'
import { Download, X } from 'lucide-react'
import { useInstall } from '../hooks/useInstall'
import { useApp } from '../state/context'

/** Offers the home-screen app. Hidden once installed or dismissed. */
export default function InstallCard({ always = false }) {
  const { installed, canPrompt, install, ios, phone } = useInstall()
  const { journey, updateJourney } = useApp()
  const [busy, setBusy] = useState(false)
  if (installed) return always ? <p className="small muted">Installed. You are using the app now.</p> : null
  if (!always && (journey.installDismissed || (!canPrompt && !phone))) return null
  const how = ios
    ? 'Tap Share, then Add to Home Screen.'
    : canPrompt ? 'Opens full screen and works offline.' : 'Open the browser menu, then tap Install app or Add to Home screen.'
  return (
    <aside className="install-card">
      <span className="install-icon" aria-hidden="true"><Download size={18} /></span>
      <div className="grow">
        <div className="list-title">Put Recurse on your home screen</div>
        <div className="xsmall subtle">{how}</div>
      </div>
      {canPrompt && <button type="button" className="btn btn-sm btn-primary" disabled={busy} onClick={async () => { setBusy(true); await install(); setBusy(false) }}>Install</button>}
      {!always && <button type="button" className="icon-btn" aria-label="Hide this" onClick={() => updateJourney({ installDismissed: true })}><X size={16} /></button>}
    </aside>
  )
}
