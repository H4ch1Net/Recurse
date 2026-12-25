import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, ExternalLink, Orbit, Plus, Trash2 } from 'lucide-react'
import { useApp } from '../state/context'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { APP_STATUSES, appNeedingAction, daysUntil, hireReadiness, parseApps } from '../lib/journey'
import { dayKey, formatDate } from '../lib/dates'
import { uid } from '../lib/random'
import { feedbackSuccess } from '../lib/juice'
import { sfx } from '../lib/sfx'
import SPACE from '../data/space.json'
import Modal from '../components/Modal'
import MissionNext from '../components/MissionNext'

const VIEWS = [['path', 'Checklist'], ['apps', 'Applications'], ['space', 'Space']]
const onDay = (day) => formatDate(`${day}T12:00:00`)

function Deadline({ day, now }) {
  const left = daysUntil(day, now)
  if (left === null) return null
  if (left < 0) return <span className="due-tag past">Closed {onDay(day)}</span>
  return <span className={`due-tag${left <= 7 ? ' soon' : ''}`}>{left === 0 ? 'Closes today' : left === 1 ? 'Closes tomorrow' : `${left} days left`}</span>
}

// ---- Checklist ------------------------------------------------------------------------

function Item({ row, onToggle }) {
  const { item, done, auto, have, need, value } = row
  const body = (
    <span className="grow">
      <span className="hire-title">{item.title}</span>
      {item.why && !done && <span className="hire-why">{item.why}</span>}
      {auto && !done && <span className="hire-meter"><i><b style={{ width: `${Math.round(value * 100)}%` }} /></i>{have} of {need}</span>}
    </span>
  )
  return (
    <li className={`hire-item${done ? ' done' : ''}`}>
      {auto ? (
        <span className="hire-box auto" title="Tracks itself" aria-hidden="true">{done && <Check size={15} strokeWidth={3} />}</span>
      ) : (
        <button type="button" className="hire-box" role="checkbox" aria-checked={done} aria-label={item.title} onClick={(e) => onToggle(item, !done, e.currentTarget)}>{done && <Check size={15} strokeWidth={3} />}</button>
      )}
      {body}
      {item.to && !done && <Link to={item.to} className="hire-go" aria-label={`Open: ${item.title}`}><ArrowRight size={16} /></Link>}
    </li>
  )
}

function PathView({ ready, onToggle }) {
  const firstOpen = ready.stages.find((s) => s.done < s.items.length)?.id
  return (
    <div className="hire-stages">
      {ready.stages.map((stage, i) => (
        <details key={stage.id} className="panel hire-stage" open={stage.id === firstOpen || undefined}>
          <summary>
            <span className="hire-num" aria-hidden="true">{stage.done === stage.items.length ? <Check size={16} strokeWidth={3} /> : i + 1}</span>
            <span className="grow">
              <span className="panel-title">{stage.title}</span>
              <span className="xsmall subtle">{stage.blurb}</span>
            </span>
            <span className="tabular small">{stage.done}/{stage.items.length}</span>
          </summary>
          <ul className="hire-items">{stage.items.map((row) => <Item key={row.item.id} row={row} onToggle={onToggle} />)}</ul>
        </details>
      ))}
    </div>
  )
}

// ---- Applications ---------------------------------------------------------------------

const BLANK = { company: '', role: '', url: '', status: 'saved', deadline: '', applied: '', notes: '', space: false }

function AppForm({ app, onSave, onDelete, onClose }) {
  const [draft, setDraft] = useState({ ...BLANK, ...app })
  const [confirm, setConfirm] = useState(false)
  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    if (draft.company.trim()) onSave({ ...draft, company: draft.company.trim(), role: draft.role.trim(), url: draft.url.trim() })
  }
  return (
    <Modal title={app?.id ? 'Edit application' : 'Add application'} onClose={onClose}>
      <form className="app-form" onSubmit={submit}>
        <label className="field"><span className="label">Company</span><input className="input" value={draft.company} onChange={set('company')} required maxLength={80} data-autofocus /></label>
        <label className="field"><span className="label">Role</span><input className="input" value={draft.role} onChange={set('role')} maxLength={120} /></label>
        <label className="field"><span className="label">Link</span><input className="input" type="url" value={draft.url} onChange={set('url')} placeholder="https://" /></label>
        <div className="app-form-row">
          <label className="field"><span className="label">Status</span>
            <select className="input" value={draft.status} onChange={set('status')}>{APP_STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select>
          </label>
          <label className="field"><span className="label">Closes</span><input className="input" type="date" value={draft.deadline} onChange={set('deadline')} /></label>
          {draft.status !== 'saved' && <label className="field"><span className="label">Applied on</span><input className="input" type="date" value={draft.applied} onChange={set('applied')} /></label>}
        </div>
        <label className="field"><span className="label">Notes</span><textarea className="textarea" rows={2} value={draft.notes} onChange={set('notes')} maxLength={1000} /></label>
        <label className="app-form-check"><input type="checkbox" checked={draft.space} onChange={set('space')} /> Space or robotics team</label>
        <div className="row between">
          {app?.id ? (
            <button type="button" className={`btn ${confirm ? 'btn-danger-solid' : 'btn-ghost'}`} onClick={() => (confirm ? onDelete(app.id) : setConfirm(true))}><Trash2 size={15} /> {confirm ? 'Delete it' : 'Delete'}</button>
          ) : <span />}
          <button type="submit" className="btn btn-primary">Save</button>
        </div>
      </form>
    </Modal>
  )
}

function PasteForm({ onAdd, onClose }) {
  const [text, setText] = useState('')
  const found = parseApps(text)
  return (
    <Modal title="Paste a list" description="One per line: company, role, link." onClose={onClose}>
      <textarea className="textarea" rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder={'Company, Software intern, https://...'} aria-label="Applications to add" data-autofocus />
      <div className="row between"><span className="small subtle">{found.length ? `${found.length} found` : ''}</span><button type="button" className="btn btn-primary" disabled={!found.length} onClick={() => onAdd(found)}>Add {found.length || ''}</button></div>
    </Modal>
  )
}

function AppsView({ journey, now, onAdvance, onEdit, onAdd, onPaste }) {
  const apps = journey.apps
  const action = appNeedingAction(apps, now)
  const sent = apps.filter((a) => a.status !== 'saved').length
  const talking = apps.filter((a) => ['assessment', 'interview', 'offer'].includes(a.status)).length
  const groups = APP_STATUSES.map((s) => ({ ...s, apps: apps.filter((a) => a.status === s.id).sort((a, b) => (a.deadline || '9').localeCompare(b.deadline || '9')) })).filter((g) => g.apps.length)
  return (
    <div className="stack-lg">
      <div className="row between wrap">
        <div className="app-counts"><span><b>{sent}</b> sent</span><span><b>{talking}</b> talking</span><span><b>{apps.length - sent}</b> to apply</span></div>
        <div className="row"><button type="button" className="btn" onClick={onPaste}>Paste a list</button><button type="button" className="btn btn-primary" onClick={onAdd}><Plus size={16} /> Add</button></div>
      </div>
      {action && (
        <div className="callout info">
          <span className="grow">{action.kind === 'apply'
            ? <><strong>{action.app.company}</strong> is next. {action.days === null ? 'No closing date on file.' : `It closes ${action.days === 0 ? 'today' : `in ${action.days} days`}.`}</>
            : <><strong>{action.app.company}</strong> has been quiet for {action.days} days. A short, polite email to the recruiter is normal.</>}</span>
          <button type="button" className="btn btn-sm" onClick={() => onAdvance(action.app, action.kind === 'apply' ? 'applied' : 'nudged')}>{action.kind === 'apply' ? 'I applied' : 'I followed up'}</button>
        </div>
      )}
      {!apps.length && <p className="muted empty-line">Nothing here yet. Add the roles you have already applied to, or start from the Space list.</p>}
      {groups.map((group) => (
        <section key={group.id}>
          <div className="section-head"><h2 className="section-title">{group.label}</h2><span className="callno">{group.apps.length}</span></div>
          <div className="list">
            {group.apps.map((app) => (
              <div key={app.id} className="list-row app-row">
                <button type="button" className="grow app-open" onClick={() => onEdit(app)}>
                  <span className="list-title">{app.company}{app.space && <Orbit size={13} aria-label="Space or robotics" />}</span>
                  <span className="xsmall subtle">{[app.role, app.applied && app.status !== 'saved' ? `applied ${onDay(app.applied)}` : ''].filter(Boolean).join(' · ') || 'Tap to add details'}</span>
                </button>
                {app.status === 'saved' && app.deadline && <Deadline day={app.deadline} now={now} />}
                {/^https?:\/\//i.test(app.url) && <a href={app.url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={`Open the ${app.company} posting`}><ExternalLink size={16} /></a>}
                {app.status === 'saved' && <button type="button" className="btn btn-sm" onClick={() => onAdvance(app, 'applied')}>I applied</button>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

// ---- Space ----------------------------------------------------------------------------

function SpaceView({ journey, now, onTrack }) {
  return (
    <div className="stack-lg">
      <Link to="/path/space-robotics-software" className="panel panel-link climb-panel">
        <div className="grow"><h2 className="panel-title">Space and rover software path</h2><p className="xsmall subtle">What these teams ask for, in order, with a rover simulator to build</p></div>
        <ArrowRight size={16} />
      </Link>
      <p className="muted">These are on site, so read them as what to aim for. Track one only if the location works for you.</p>
      <ul className="target-list">
        {SPACE.targets.map((t) => {
          const tracked = journey.apps.find((a) => a.targetId === t.id)
          return (
            <li key={t.id} className="panel target">
              <div className="row between wrap">
                <div><div className="eyebrow">{t.company}</div><h2 className="panel-title">{t.role}</h2></div>
                {t.due && <Deadline day={t.due} now={now} />}
              </div>
              <p className="small">{t.note}</p>
              <ul className="target-asks">{t.asks.map((a) => <li key={a}>{a}</li>)}{t.gpaText && <li>{t.gpaText}</li>}</ul>
              <p className="xsmall subtle">On site: {t.where} · {t.dueText}</p>
              <div className="row wrap">
                <a href={t.url} target="_blank" rel="noreferrer" className="btn btn-sm">Read the posting <ExternalLink size={14} /></a>
                {tracked ? <span className="stamp good">On your list</span> : <button type="button" className="btn btn-sm" onClick={(e) => onTrack(t, e.currentTarget)}><Plus size={14} /> Track it</button>}
              </div>
            </li>
          )
        })}
      </ul>
      <p className="xsmall subtle">Read from the employers’ own pages on {onDay(SPACE.checked)}. Check the posting before you apply. Most US space jobs need you to be a U.S. citizen or permanent resident, because of export rules.</p>
    </div>
  )
}

// ---- Page -----------------------------------------------------------------------------

export default function Career() {
  useDocumentTitle('Career')
  const { practice, stats, journey, updateJourney, now, toast } = useApp()
  const [params, setParams] = useSearchParams()
  const view = VIEWS.some(([id]) => id === params.get('view')) ? params.get('view') : 'path'
  const [editing, setEditing] = useState(null)
  const [pasting, setPasting] = useState(false)
  const ready = hireReadiness({ practice, stats, journey })
  const today = dayKey(now)

  const toggle = (item, on, el) => {
    updateJourney((j) => {
      const checklist = { ...j.checklist }
      if (on) checklist[item.id] = today
      else delete checklist[item.id]
      return { checklist }
    }, { career: on })
    if (on) feedbackSuccess(el)
    else sfx.tap()
  }
  const addApps = (list) => updateJourney((j) => ({ apps: [...list.map((a) => ({ ...BLANK, ...a, id: uid(), added: today })), ...j.apps] }), { career: true })
  const save = (app) => {
    const next = { ...app, applied: app.status !== 'saved' && !app.applied ? today : app.applied }
    if (app.id) updateJourney((j) => ({ apps: j.apps.map((a) => (a.id === app.id ? next : a)) }), { career: true })
    else addApps([next])
    setEditing(null)
  }
  const advance = (app, to) => {
    const patch = to === 'nudged' ? { nudged: today } : { status: 'applied', applied: today }
    updateJourney((j) => ({ apps: j.apps.map((a) => (a.id === app.id ? { ...a, ...patch } : a)) }), { career: true })
    feedbackSuccess(null)
    toast(to === 'nudged' ? `Followed up with ${app.company}` : `Applied to ${app.company}`, { tone: 'good' })
  }

  return (
    <div className="page career-page">
      <header className="career-head">
        <div>
          <h1 className="page-title">Get hired</h1>
          <p className="page-sub">{ready.score < 40 ? 'Apply while you learn. You do not need 100%.' : ready.score < 75 ? 'You are in range. Keep applications going out.' : 'You have the pieces. Send more, rehearse often.'}</p>
        </div>
        <div className="career-score"><b>{ready.score}</b><span>% ready</span></div>
      </header>
      <MissionNext />
      <div className="tabs" role="tablist" aria-label="Career sections">
        {VIEWS.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={view === id} onClick={() => setParams(id === 'path' ? {} : { view: id }, { replace: true })}>{label}{id === 'apps' && journey.apps.length > 0 && <span className="tab-count">{journey.apps.length}</span>}</button>)}
      </div>
      {view === 'path' && <PathView ready={ready} onToggle={toggle} />}
      {view === 'apps' && <AppsView journey={journey} now={now} onAdvance={advance} onEdit={setEditing} onAdd={() => setEditing({})} onPaste={() => setPasting(true)} />}
      {view === 'space' && <SpaceView journey={journey} now={now} onTrack={(t, el) => { addApps([{ company: t.company, role: t.role, url: t.url, deadline: t.due || '', space: true, targetId: t.id }]); feedbackSuccess(el) }} />}
      {editing && <AppForm app={editing} onSave={save} onDelete={(id) => { updateJourney((j) => ({ apps: j.apps.filter((a) => a.id !== id) })); setEditing(null) }} onClose={() => setEditing(null)} />}
      {pasting && <PasteForm onAdd={(list) => { addApps(list); setPasting(false); toast(`${list.length} added`, { tone: 'good' }) }} onClose={() => setPasting(false)} />}
    </div>
  )
}
