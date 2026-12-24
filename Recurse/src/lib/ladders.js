// Pattern ladders: short tap-to-answer code drills (trace, fill, fix, build) that lead up to
// writing whole solutions. Content lives in src/data/ladders.json and every drill is run by
// scripts/validate-drills.mjs, so an answer marked right really is right.
import DATA from '../data/ladders.json'
import { getChallenge } from './challenges'
import { isDue } from './memory'

export const LADDERS = DATA.map((ladder, order) => ({
  ...ladder,
  order,
  write: ladder.write.filter((id) => getChallenge(id))
}))

const BY_ID = new Map(LADDERS.map((l) => [l.id, l]))
const DRILLS = new Map(LADDERS.flatMap((l) => l.drills.map((d) => [d.id, { ...d, ladder: l.id }])))

export const DRILL_TOTAL = DRILLS.size
export const DRILL_KINDS = { trace: 'Trace it', blank: 'Fill the gap', bug: 'Find the bug', blocks: 'Build it' }

export const getLadder = (id) => BY_ID.get(id) || null
export const getDrill = (id) => DRILLS.get(id) || null

/** How far up one ladder the learner is: drills cleared, then problems written. */
export function ladderProgress(ladder, practice) {
  const cleared = ladder.drills.filter((d) => practice?.drills?.[d.id]).length
  const written = ladder.write.filter((id) => practice?.challenges?.[id]).length
  const total = ladder.drills.length + ladder.write.length
  return {
    cleared,
    drills: ladder.drills.length,
    written,
    writes: ladder.write.length,
    value: total ? (cleared + written) / total : 0,
    drillsDone: cleared === ladder.drills.length,
    done: cleared === ladder.drills.length && written >= Math.min(2, ladder.write.length)
  }
}

/** The ladder to work on now: the first one with drills left. */
export function currentLadder(practice) {
  return LADDERS.find((l) => !ladderProgress(l, practice).drillsDone) || null
}

/** Drills whose spaced redo is due, most overdue first. */
export function dueDrills(practice, now = new Date()) {
  return Object.entries(practice?.drills || {})
    .filter(([id, entry]) => DRILLS.has(id) && entry.card && isDue(entry.card, now))
    .sort((a, b) => new Date(a[1].card.due) - new Date(b[1].card.due))
    .map(([id]) => DRILLS.get(id))
}

/**
 * A short set: up to two redos, then new drills from the current ladder in order.
 * With `ladderId`, only that ladder: new drills first, or all of it again once cleared.
 */
export function buildDrillSet(practice, { size = 5, ladderId = null, now = new Date() } = {}) {
  if (ladderId) {
    const ladder = getLadder(ladderId)
    if (!ladder) return []
    const fresh = ladder.drills.filter((d) => !practice?.drills?.[d.id])
    return (fresh.length ? fresh : ladder.drills).slice(0, fresh.length ? size : ladder.drills.length).map((d) => getDrill(d.id))
  }
  const ladder = currentLadder(practice)
  const due = dueDrills(practice, now)
  const fresh = ladder ? ladder.drills.filter((d) => !practice?.drills?.[d.id]).map((d) => getDrill(d.id)) : []
  const redos = due.slice(0, fresh.length ? 2 : size)
  return [...redos, ...fresh.slice(0, size - redos.length)]
}

/** The next problem to write: from the ladders whose drills are cleared, else a first warm-up. */
export function nextWrite(practice) {
  for (const ladder of LADDERS) {
    const p = ladderProgress(ladder, practice)
    const id = ladder.write.find((w) => !practice?.challenges?.[w])
    if (p.drillsDone && id && p.written < 2) return { ladder, challenge: getChallenge(id) }
  }
  for (const ladder of LADDERS) {
    const id = ladder.write.find((w) => !practice?.challenges?.[w])
    if (id) return { ladder, challenge: getChallenge(id) }
  }
  return null
}

/** Is this order of lines a working program? Compares text, so identical lines are interchangeable. */
export function blocksCorrect(drill, lines) {
  const text = lines.join('\n')
  return text === drill.lines.join('\n') || (drill.accept || []).some((order) => order.join('\n') === text)
}
