import { describe, expect, it } from 'vitest'
import { CHECKLIST, EMPTY_JOURNEY, ROVERS, appNeedingAction, buildMission, daysUntil, formatDistance, hireReadiness, missionStatus, nextCareerItem, parseApps, traverse, weekLog } from './journey'
import { LADDERS, blocksCorrect, buildDrillSet, currentLadder, dueDrills, ladderProgress, nextWrite } from './ladders'
import { dayKey } from './dates'
import { takeTurns } from './goals'
import SPACE from '../data/space.json'

const now = new Date('2027-01-13T15:00:00')
const day = dayKey(now)
const empty = { challenges: {}, labs: {}, drills: {}, interviews: [], projects: {}, activities: {}, exams: [] }
const ctx = (over = {}) => ({ practice: empty, stats: { days: {} }, journey: EMPTY_JOURNEY, now, due: { due: 3, newToday: 10 }, lesson: { id: 'hash-maps', name: 'Hash maps' }, ...over })
const cleared = (ladder, due = '2027-02-01T00:00:00Z') => Object.fromEntries(ladder.drills.map((d) => [d.id, { solved: '2027-01-01T00:00:00Z', card: { due, reps: 1, stability: 5, state: 2 } }]))

describe('rover', () => {
  it('measures the drive between two finished missions', () => {
    expect(traverse(0)).toMatchObject({ last: null, next: { id: 'sojourner' }, ratio: 0, left: 100 })
    const t = traverse(4000)
    expect(t.last.id).toBe('zhurong')
    expect(t.next.id).toBe('spirit')
    expect(t.ratio).toBeCloseTo((4000 - 1921) / (7730 - 1921))
    expect(traverse(60000)).toMatchObject({ next: null, ratio: 1, left: 0 })
  })
  it('lists rovers in order of distance', () => {
    expect(ROVERS.map((r) => r.meters)).toEqual([...ROVERS.map((r) => r.meters)].sort((a, b) => a - b))
  })
  it('formats distance', () => {
    expect([formatDistance(0), formatDistance(999), formatDistance(1921), formatDistance(45160)]).toEqual(['0 m', '999 m', '1.92 km', '45.2 km'])
  })
})

describe('applications', () => {
  it('counts calendar days', () => {
    expect(daysUntil('2027-01-13', now)).toBe(0)
    expect(daysUntil('2027-01-14', now)).toBe(1)
    expect(daysUntil('2027-01-12', now)).toBe(-1)
    expect(daysUntil('2027-03-15', new Date('2027-03-13T23:30:00'))).toBe(2)
    expect(daysUntil('', now)).toBeNull()
  })
  it('puts the closest open deadline first and skips closed ones', () => {
    const apps = [
      { id: 'a', status: 'saved', deadline: '2027-03-01' },
      { id: 'b', status: 'saved', deadline: '2027-01-20' },
      { id: 'c', status: 'saved', deadline: '2027-01-01' }
    ]
    expect(appNeedingAction(apps, now)).toMatchObject({ kind: 'apply', app: { id: 'b' }, days: 7 })
  })
  it('suggests one follow-up after two quiet weeks', () => {
    const quiet = { id: 'q', status: 'applied', applied: '2026-12-20' }
    expect(appNeedingAction([quiet], now)).toMatchObject({ kind: 'nudge', app: quiet, days: 24 })
    expect(appNeedingAction([{ ...quiet, nudged: '2027-01-05' }], now)).toBeNull()
    expect(appNeedingAction([{ ...quiet, applied: '2027-01-10' }], now)).toBeNull()
  })
  it('reads a pasted list', () => {
    expect(parseApps('Acme, Software Intern, https://acme.dev/jobs/1\n\nOrbit Co | Flight software\nPlain')).toEqual([
      { company: 'Acme', role: 'Software Intern', url: 'https://acme.dev/jobs/1' },
      { company: 'Orbit Co', role: 'Flight software', url: '' },
      { company: 'Plain', role: '', url: '' }
    ])
  })
})

describe('hire readiness', () => {
  it('starts at zero and reaches 100 only with everything done', () => {
    expect(hireReadiness(ctx()).score).toBe(0)
    const checklist = Object.fromEntries(CHECKLIST.flatMap((s) => s.items).filter((i) => !i.count).map((i) => [i.id, day]))
    const { score, stages } = hireReadiness(ctx({ journey: { ...EMPTY_JOURNEY, checklist } }))
    expect(score).toBeGreaterThan(50)
    expect(score).toBeLessThan(100)
    expect(stages.find((s) => s.id === 'prove').value).toBe(1)
  })
  it('counts sent applications, not saved ones', () => {
    const apps = [{ id: '1', status: 'saved', space: true }, { id: '2', status: 'applied', space: true }, { id: '3', status: 'closed' }]
    const items = hireReadiness(ctx({ journey: { ...EMPTY_JOURNEY, apps } })).stages.find((s) => s.id === 'apply').items
    expect(items.find((i) => i.item.id === 'a-ten').have).toBe(2)
  })
  it('suggests an open item, and nothing once all are ticked', () => {
    expect(nextCareerItem(ctx())).toBeTruthy()
    const checklist = Object.fromEntries(CHECKLIST.flatMap((s) => s.items).map((i) => [i.id, day]))
    expect(nextCareerItem(ctx({ journey: { ...EMPTY_JOURNEY, checklist } }))).toBeNull()
  })
  it('has unique item ids', () => {
    const ids = CHECKLIST.flatMap((s) => s.items.map((i) => i.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('daily mission', () => {
  it('has the steps for its length and links each one', () => {
    const kinds = (m) => buildMission(m, ctx()).steps.map((s) => s.kind)
    expect(kinds(10)).toEqual(['drills', 'recall'])
    expect(kinds(20)).toEqual(['drills', 'recall', 'code', 'career'])
    expect(kinds(40)).toEqual(['drills', 'recall', 'lesson', 'code', 'career'])
    expect(buildMission(40, ctx()).steps.every((s) => s.to.startsWith('/') && s.title)).toBe(true)
  })
  it('starts a lesson when there is nothing to recall', () => {
    expect(buildMission(10, ctx({ due: { due: 0, newToday: 0 } })).steps.map((s) => s.kind)).toEqual(['drills', 'lesson'])
    expect(buildMission(10, ctx({ due: { due: 0, newToday: 0 }, lesson: null })).steps.map((s) => s.kind)).toEqual(['drills'])
  })
  it('tracks each step from the day log and finishes', () => {
    const c = ctx()
    const mission = buildMission(20, c)
    expect(missionStatus(mission, c)).toMatchObject({ count: 0, done: false, next: { kind: 'drills' } })
    const some = ctx({ stats: { days: { [day]: { drills: 5 } } } })
    expect(missionStatus(mission, some)).toMatchObject({ count: 1, next: { kind: 'recall' } })
    const all = ctx({ stats: { days: { [day]: { drills: 5, reviews: 8, solves: 1 } } }, journey: { ...EMPTY_JOURNEY, careerDay: day } })
    expect(missionStatus(mission, all)).toMatchObject({ count: 4, done: true, next: null })
  })
  it('keeps finished steps when the length changes', () => {
    const short = buildMission(10, ctx())
    const after = ctx({ stats: { days: { [day]: { drills: 5, reviews: 8 } } } })
    const long = buildMission(20, after, short)
    expect(missionStatus(long, after)).toMatchObject({ count: 2, next: { kind: 'code' } })
    expect(buildMission(20, after, { ...short, day: '2027-01-12' }).steps[0].goal).toBe(10)
  })
  it('swaps in a lesson from new goals, but not one already done', () => {
    const first = buildMission(40, ctx({ goals: 'swe-internship' }))
    const changed = { goals: 'ccna', lesson: { id: 'subnetting', name: 'Subnetting', path: 'CCNA 200-301' } }
    const lesson = (m) => m.steps.find((s) => s.kind === 'lesson')
    expect(lesson(buildMission(40, ctx(changed), first))).toMatchObject({ ref: 'subnetting', note: 'CCNA 200-301' })
    expect(lesson(buildMission(40, ctx({ ...changed, stats: { days: { [day]: { checks: 3 } } } }), first)).ref).toBe('hash-maps')
  })
  it('takes turns between goals, one a day', () => {
    const on = (d) => takeTurns(['swe', 'ccna', 'math'], new Date(2027, 0, d, 22))
    expect(new Set([on(1), on(2), on(3)]).size).toBe(3)
    expect(on(4)).toBe(on(1))
    expect(takeTurns([])).toBeNull()
  })
  it('draws the week from Monday', () => {
    const week = weekLog({ missionDays: { [day]: true } }, { days: { '2027-01-11': { xp: 20 } } }, now)
    expect(week.map((d) => d.letter).join('')).toBe('MTWTFSS')
    expect(week[0]).toMatchObject({ key: '2027-01-11', active: true, mission: false })
    expect(week[2]).toMatchObject({ today: true, mission: true })
    expect(week[3].future).toBe(true)
  })
})

describe('ladders', () => {
  it('every ladder has drills of each step and at least two problems to write', () => {
    for (const l of LADDERS) {
      expect(l.write.length, l.id).toBeGreaterThanOrEqual(2)
      expect(new Set(l.drills.map((d) => d.kind)).size, l.id).toBeGreaterThanOrEqual(3)
    }
  })
  it('gives five new drills, then mixes in redos', () => {
    expect(buildDrillSet(empty, { now })).toHaveLength(5)
    const practice = { ...empty, drills: cleared(LADDERS[0], '2027-01-01T00:00:00Z') }
    expect(currentLadder(practice).id).toBe(LADDERS[1].id)
    expect(dueDrills(practice, now)).toHaveLength(LADDERS[0].drills.length)
    const set = buildDrillSet(practice, { now })
    expect(set.map((d) => d.ladder)).toEqual([LADDERS[0].id, LADDERS[0].id, LADDERS[1].id, LADDERS[1].id, LADDERS[1].id])
  })
  it('offers a written problem from the ladder just cleared', () => {
    const practice = { ...empty, drills: cleared(LADDERS[2]) }
    expect(nextWrite(practice).ladder.id).toBe(LADDERS[2].id)
    expect(ladderProgress(LADDERS[2], practice)).toMatchObject({ drillsDone: true, done: false, written: 0 })
  })
  it('accepts any working order and rejects the rest', () => {
    const drill = LADDERS.flatMap((l) => l.drills).find((d) => d.kind === 'blocks')
    expect(blocksCorrect(drill, drill.lines)).toBe(true)
    expect(blocksCorrect(drill, [...drill.lines].reverse())).toBe(false)
  })
})

describe('space targets', () => {
  it('has a link, asks and a readable date for each', () => {
    for (const t of SPACE.targets) {
      expect(t.url).toMatch(/^https:\/\//)
      expect(t.asks.length).toBeGreaterThan(0)
      expect(t.dueText).toBeTruthy()
      if (t.due) expect(t.due).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})
