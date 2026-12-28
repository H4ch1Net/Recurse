// The mission layer: one short daily plan, the rover's distance, and how close you are to
// being hired. Everything here is plain functions over stored state, so it is easy to test.
import { addDays, dayKey } from './dates'
import { buildDrillSet, currentLadder, LADDERS, ladderProgress, nextWrite } from './ladders'
import { getChallenge } from './challenges'
import { isDue } from './memory'

/** Bumped when a release is worth introducing to people who already use the app. */
export const APP_VERSION = 4

export const EMPTY_JOURNEY = { checklist: {}, apps: [], mission: null, missionDays: {}, snapshots: {}, careerDay: null, seen: 0 }

// ---- The rover: every point of XP is one meter -----------------------------------------

/** Finished missions only, so the numbers never go stale. Meters driven in total. */
export const ROVERS = [
  { id: 'sojourner', name: 'Sojourner', place: 'Mars', year: 1997, meters: 100 },
  { id: 'zhurong', name: 'Zhurong', place: 'Mars', year: 2021, meters: 1921 },
  { id: 'spirit', name: 'Spirit', place: 'Mars', year: 2004, meters: 7730 },
  { id: 'lunokhod1', name: 'Lunokhod 1', place: 'the Moon', year: 1970, meters: 10540 },
  { id: 'apollo17', name: 'the Apollo 17 rover', place: 'the Moon', year: 1972, meters: 35700 },
  { id: 'lunokhod2', name: 'Lunokhod 2', place: 'the Moon', year: 1973, meters: 39000 },
  { id: 'opportunity', name: 'Opportunity', place: 'Mars', year: 2004, meters: 45160 }
]

export function formatDistance(meters) {
  const m = Math.max(0, Math.round(meters || 0))
  return m < 1000 ? `${m} m` : `${(m / 1000).toFixed(m < 10000 ? 2 : 1)} km`
}

/** Where the rover is: the last rover passed, the next one, and how far along between them. */
export function traverse(xp = 0) {
  const meters = Math.max(0, xp)
  const passed = ROVERS.filter((r) => meters >= r.meters)
  const next = ROVERS.find((r) => meters < r.meters) || null
  const last = passed[passed.length - 1] || null
  const from = last?.meters || 0
  return { meters, passed, last, next, ratio: next ? (meters - from) / (next.meters - from) : 1, left: next ? next.meters - meters : 0 }
}

// ---- Applications ----------------------------------------------------------------------

export const APP_STATUSES = [
  { id: 'saved', label: 'To apply' },
  { id: 'applied', label: 'Applied' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'interview', label: 'Interview' },
  { id: 'offer', label: 'Offer' },
  { id: 'closed', label: 'Closed' }
]

export const FOLLOW_UP_DAYS = 14
const isSent = (app) => app.status !== 'saved'

/** Days until a yyyy-mm-dd date, counted in calendar days. Negative once it has passed. */
export function daysUntil(day, now = new Date()) {
  if (!day) return null
  const today = new Date(`${dayKey(now)}T12:00:00`)
  return Math.round((new Date(`${day}T12:00:00`) - today) / 86400000)
}

/** The application that most needs a move: a close deadline first, then a quiet one to nudge. */
export function appNeedingAction(apps = [], now = new Date()) {
  const open = apps
    .filter((a) => a.status === 'saved')
    .map((a) => ({ app: a, days: daysUntil(a.deadline, now) }))
    .filter((x) => x.days === null || x.days >= 0)
    .sort((a, b) => (a.days ?? 999) - (b.days ?? 999))
  if (open[0]) return { kind: 'apply', ...open[0] }
  const quiet = apps.find((a) => a.status === 'applied' && !a.nudged && a.applied && -daysUntil(a.applied, now) >= FOLLOW_UP_DAYS)
  return quiet ? { kind: 'nudge', app: quiet, days: -daysUntil(quiet.applied, now) } : null
}

/** One application per line: company, role, link. Tabs, commas and " | " all work. */
export function parseApps(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/\t|\s\|\s|,\s*/).map((p) => p.trim()).filter(Boolean)
      const url = parts.find((p) => /^https?:\/\//i.test(p)) || ''
      const words = parts.filter((p) => p !== url)
      return { company: words[0] || '', role: words.slice(1).join(', '), url }
    })
    .filter((a) => a.company)
}

// ---- The path to hired -----------------------------------------------------------------

const solvedAlone = (practice, difficulty) =>
  Object.entries(practice?.challenges || {}).filter(([id, e]) => !e.solutionUsed && getChallenge(id)?.difficulty === difficulty).length

const laddersCleared = (practice) => LADDERS.filter((l) => ladderProgress(l, practice).drillsDone).length
const mocksPassed = (practice, format) => (practice?.interviews || []).filter((i) => i.passed && (!format || i.format === format)).length
const sent = (journey) => (journey?.apps || []).filter(isSent).length

/**
 * What a hired intern has, in the order that helps. `count` items track themselves from what
 * you do in the app; the rest are ticked by hand.
 */
export const CHECKLIST = [
  {
    id: 'qualify',
    title: 'Qualify',
    blurb: 'Pass the coding screen.',
    items: [
      { id: 'q-ladders', title: 'Clear the first six pattern ladders', count: ({ practice }) => [Math.min(6, laddersCleared(practice)), 6], to: '/drills' },
      { id: 'q-easy', title: 'Solve 25 easy problems without the solution', count: ({ practice }) => [Math.min(25, solvedAlone(practice, 'easy')), 25], to: '/practice?tab=challenges' },
      { id: 'q-medium', title: 'Solve 15 medium problems without the solution', count: ({ practice }) => [Math.min(15, solvedAlone(practice, 'medium')), 15], to: '/practice?tab=challenges' },
      { id: 'q-aloud', title: 'Explain one solution out loud, with its Big-O, in two minutes', why: 'Interviewers grade the talking as much as the code.' },
      { id: 'q-git', title: 'Branch, open a pull request and fix a merge conflict', why: 'Every team works this way from day one.', to: '/practice/activity/git-sim' }
    ]
  },
  {
    id: 'prove',
    title: 'Prove it',
    blurb: 'One project that is clearly yours.',
    items: [
      { id: 'p-own', title: 'Build one small project with no AI, start to finish', why: 'It is the best answer to "walk me through your code".', to: '/project/rover-simulator' },
      { id: 'p-explain', title: 'Explain every file of your best project without opening it', why: 'If a file is a mystery, rewrite it or cut it.' },
      { id: 'p-readme', title: 'Give it a README with a picture, how to run it, and what you would change', why: 'Most reviewers only read the README.' },
      { id: 'p-live', title: 'Put a live demo link at the top', why: 'A link gets clicked. A repo often does not.' },
      { id: 'p-tests', title: 'Add tests that run on every push', why: 'Rare in student projects, so it stands out.', to: '/topic/swe-testing' }
    ]
  },
  {
    id: 'package',
    title: 'Package it',
    blurb: 'Make the first ten seconds count.',
    items: [
      { id: 'k-resume', title: 'One-page resume, projects above jobs that are not software', to: '/topic/swe-resume-portfolio' },
      { id: 'k-bullets', title: 'Every project bullet says what you built, with what, and a number', why: 'Only numbers you can back up.' },
      { id: 'k-github', title: 'Pin your three best repos and write a short profile', why: 'Hide or archive the unfinished ones.' },
      { id: 'k-linkedin', title: 'LinkedIn headline: software engineering intern, summer 2027' },
      { id: 'k-honest', title: 'Say plainly where AI helped, and what you decided yourself', why: 'You will be asked. A straight answer builds trust.' }
    ]
  },
  {
    id: 'apply',
    title: 'Apply',
    blurb: 'Start now. Nobody meets every line of a posting.',
    items: [
      { id: 'a-ten', title: 'Send 10 applications', count: ({ journey }) => [Math.min(10, sent(journey)), 10], to: '/career?view=apps' },
      { id: 'a-forty', title: 'Send 40 applications', count: ({ journey }) => [Math.min(40, sent(journey)), 40], to: '/career?view=apps' },
      { id: 'a-space', title: 'Compare yourself with what space teams ask for', why: 'Pick the one gap you can close this month. Apply where the location works.', to: '/career?view=space' },
      { id: 'a-people', title: 'Message 5 engineers about their work, not about a job', why: 'A referral gets a resume read. Ask one real question each.' },
      { id: 'a-events', title: 'Go to one hackathon, meetup or career fair', why: 'It is the fastest way to meet your first engineers.' }
    ]
  },
  {
    id: 'interview',
    title: 'Interview',
    blurb: 'Rehearse until it feels normal.',
    items: [
      { id: 'i-intro', title: 'A 60-second answer to "tell me about yourself"', to: '/topic/swe-behavioral-interviews' },
      { id: 'i-stories', title: 'Write five short stories: a bug, a conflict, a failure, a lead, a fast learn', why: 'Most behavioral questions fit one of the five.' },
      { id: 'i-code', title: 'Pass 3 coding mock interviews', count: ({ practice }) => [Math.min(3, mocksPassed(practice, 'coding')), 3], to: '/practice/interview' },
      { id: 'i-behave', title: 'Pass 1 behavioral mock interview', count: ({ practice }) => [Math.min(1, mocksPassed(practice, 'behavioral')), 1], to: '/practice/interview' },
      { id: 'i-questions', title: 'Have three questions ready for them', why: 'Ask what an intern shipped last summer.' }
    ]
  }
]

/** One checklist item's state: { done, have, need, auto }. */
export function itemState(item, ctx) {
  if (item.count) {
    const [have, need] = item.count(ctx)
    return { auto: true, have, need, done: have >= need, value: need ? have / need : 0 }
  }
  const done = Boolean(ctx.journey?.checklist?.[item.id])
  return { auto: false, have: Number(done), need: 1, done, value: Number(done) }
}

/** Readiness, 0 to 100, with one score per stage. Each stage is the average of its items. */
export function hireReadiness(ctx) {
  const stages = CHECKLIST.map((stage) => {
    const items = stage.items.map((item) => ({ item, ...itemState(item, ctx) }))
    return { id: stage.id, title: stage.title, blurb: stage.blurb, items, done: items.filter((i) => i.done).length, value: items.reduce((sum, i) => sum + i.value, 0) / items.length }
  })
  return { stages, score: Math.round((stages.reduce((sum, s) => sum + s.value, 0) / stages.length) * 100) }
}

/** The next hand-ticked item worth doing, from the stage that is furthest behind. */
export function nextCareerItem(ctx) {
  const { stages } = hireReadiness(ctx)
  return [...stages].sort((a, b) => a.value - b.value).flatMap((s) => s.items).find((i) => !i.auto && !i.done)?.item || null
}

// ---- The daily mission -----------------------------------------------------------------

export const MISSION_LENGTHS = [
  { minutes: 10, label: '10 min', steps: ['drills', 'recall'] },
  { minutes: 20, label: '20 min', steps: ['drills', 'recall', 'code', 'career'] },
  { minutes: 40, label: '40 min', steps: ['drills', 'recall', 'lesson', 'code', 'career'] }
]

const RECALL_CARDS = 8
const lessonStep = (lesson, log) => ({ kind: 'lesson', title: lesson.name, note: lesson.path || 'One new idea at a time', to: `/topic/${lesson.id}/lesson`, ref: lesson.id, goal: (log.checks || 0) + 3 })

/**
 * Today's plan. Built once a day and stored, so it does not shift under you while you work.
 * `prior` is an earlier plan for the same day: its steps are kept, so a longer or shorter
 * mission never asks for something already finished.
 * New goals swap in a lesson from them, unless today's lesson is already done.
 * ctx: { practice, stats, journey, now, goals, due: { due, newToday }, lesson: { id, name, path } | null }
 */
export function buildMission(minutes, ctx, prior = null) {
  const { practice, stats, journey, now, due, lesson } = ctx
  const plan = MISSION_LENGTHS.find((l) => l.minutes === minutes) || MISSION_LENGTHS[1]
  const day = dayKey(now)
  const log = stats?.days?.[day] || {}
  const steps = []
  for (const kind of plan.steps) {
    const kept = prior?.day === day && prior.steps.find((s) => s.kind === kind && !(s.kind === 'lesson' && prior.goals !== ctx.goals && (log.checks || 0) < s.goal))
    if (kept) {
      steps.push(kept)
      continue
    }
    if (kind === 'drills') {
      const set = buildDrillSet(practice, { now })
      const ladder = currentLadder(practice)
      if (set.length) steps.push({ kind, title: ladder ? ladder.title : 'Pattern review', note: `${set.length} quick drills`, to: '/drills/run', goal: (log.drills || 0) + set.length })
    }
    if (kind === 'recall') {
      const cards = Math.min(RECALL_CARDS, (due?.due || 0) + (due?.newToday || 0))
      if (cards > 0) steps.push({ kind, title: 'Recall', note: `${cards} cards you are about to forget`, to: `/study/review?n=${cards}`, goal: (log.reviews || 0) + cards })
      // Nothing to recall yet: learn the first thing instead.
      else if (lesson && !plan.steps.includes('lesson')) steps.push(lessonStep(lesson, log))
    }
    if (kind === 'lesson' && lesson) steps.push(lessonStep(lesson, log))
    if (kind === 'code') {
      const redo = Object.entries(practice?.challenges || {})
        .filter(([id, e]) => getChallenge(id) && e.card && isDue(e.card, now))
        .sort((a, b) => new Date(a[1].card.due) - new Date(b[1].card.due))[0]
      const challenge = redo ? getChallenge(redo[0]) : nextWrite(practice)?.challenge
      if (challenge) steps.push({ kind, title: challenge.title, note: redo ? 'Write it again from a blank page' : 'Write it yourself', to: `/practice/challenge/${challenge.id}`, ref: challenge.id })
    }
    if (kind === 'career') {
      const action = appNeedingAction(journey?.apps, now)
      const item = nextCareerItem(ctx)
      if (action) steps.push({ kind, title: action.kind === 'apply' ? `Apply: ${action.app.company}` : `Follow up: ${action.app.company}`, note: action.app.role || 'Your application list', to: '/career?view=apps' })
      else if (item) steps.push({ kind, title: item.title, note: 'One step toward hired', to: '/career', ref: item.id })
    }
  }
  return { day, minutes: plan.minutes, goals: ctx.goals, steps, doneAt: null }
}

/** Steps with a live `done`, the next open step, and whether the whole mission is finished. */
export function missionStatus(mission, { practice, stats, journey, now }) {
  if (!mission) return { steps: [], next: null, done: false, count: 0 }
  const day = dayKey(now)
  const log = stats?.days?.[day] || {}
  const isDone = (step) => {
    if (step.kind === 'drills') return (log.drills || 0) >= step.goal
    if (step.kind === 'recall') return (log.reviews || 0) >= step.goal
    if (step.kind === 'lesson') return (log.checks || 0) >= step.goal
    if (step.kind === 'code') return dayKey(practice?.challenges?.[step.ref]?.last || 0) === day || (log.solves || 0) > 0
    if (step.kind === 'career') return journey?.careerDay === day
    return false
  }
  const steps = mission.steps.map((step) => ({ ...step, done: isDone(step) }))
  const count = steps.filter((s) => s.done).length
  return { steps, next: steps.find((s) => !s.done) || null, done: steps.length > 0 && count === steps.length, count }
}

/** This week, Monday first: which days had a finished mission, and which had any study. */
export function weekLog(journey, stats, now = new Date()) {
  const monday = addDays(now, -((now.getDay() + 6) % 7))
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(monday, i)
    const key = dayKey(date)
    return {
      key,
      letter: 'MTWTFSS'[i],
      today: key === dayKey(now),
      future: key > dayKey(now),
      mission: Boolean(journey?.missionDays?.[key]),
      active: (stats?.days?.[key]?.xp || 0) > 0
    }
  })
}

/** A small daily record of readiness, so progress has a history to look back on. */
export function snapshot(ctx) {
  const { score, stages } = hireReadiness(ctx)
  return { score, ...Object.fromEntries(stages.map((s) => [s.id, Math.round(s.value * 100)])) }
}
