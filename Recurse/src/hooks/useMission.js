import { useEffect, useMemo } from 'react'
import { useApp } from '../state/context'
import { dueSummary } from '../lib/session'
import { COLLECTIONS, nextTopic } from '../lib/collections'
import { focusFirst, takeTurns } from '../lib/goals'
import { buildMission, missionStatus } from '../lib/journey'
import { dayKey } from '../lib/dates'

/** Everything today's plan is built from. */
function useMissionContext() {
  const { packs, packMap, progress, settings, stats, summaries, practice, journey, user, now } = useApp()
  return useMemo(() => {
    const goals = user.goals?.length ? user.goals : ['swe-internship']
    const open = focusFirst(COLLECTIONS).filter((c) => goals.includes(c.id)).map((c) => ({ path: c, next: nextTopic(c, packMap, summaries) })).filter((x) => x.next)
    const turn = takeTurns(open, now)
    return {
      practice,
      stats,
      journey,
      now,
      due: dueSummary(packs, progress, settings, stats, now),
      goals: [...goals].sort().join(),
      lesson: turn ? { id: turn.next.pack.id, name: turn.next.pack.name, path: open.length > 1 ? turn.path.name : null } : null
    }
  }, [packs, packMap, progress, settings, stats, summaries, practice, journey, user.goals, now])
}

/**
 * Today's mission with live progress. The plan is made on the first look each day and kept;
 * changing the length or your goals makes a new one that keeps what you already did. `create` is for the home screen, which owns the plan.
 */
export function useMission({ create = false } = {}) {
  const { settings, journey, updateJourney } = useApp()
  const ctx = useMissionContext()
  const today = dayKey(ctx.now)
  const stored = journey.mission?.day === today ? journey.mission : null
  const minutes = settings.missionMinutes || 20
  const stale = !stored || (!stored.doneAt && (stored.minutes !== minutes || (stored.goals !== undefined && stored.goals !== ctx.goals)))

  const mission = useMemo(() => (stale && create ? buildMission(minutes, ctx, stored) : stored), [stale, create, minutes, ctx, stored])
  useEffect(() => {
    if (create && stale) updateJourney({ mission: buildMission(minutes, ctx, stored) })
    // Only a new day, a new length or new goals make a new plan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [create, stale, minutes, today, ctx.goals])

  const status = useMemo(() => missionStatus(mission, ctx), [mission, ctx])
  return { mission, ...status, minutes, today }
}
