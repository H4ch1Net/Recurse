import { useEffect, useMemo } from 'react'
import { useApp } from '../state/context'
import { dueSummary } from '../lib/session'
import { COLLECTIONS, nextTopic } from '../lib/collections'
import { buildMission, missionStatus } from '../lib/journey'
import { dayKey } from '../lib/dates'

// With several goals, lessons come from the software engineering path first.
const FOCUS = ['space-robotics-software', 'swe-internship']

/** Everything today's plan is built from. */
function useMissionContext() {
  const { packs, packMap, progress, settings, stats, summaries, practice, journey, user, now } = useApp()
  return useMemo(() => {
    const goals = user.goals?.length ? user.goals : ['swe-internship']
    const path = [...COLLECTIONS].sort((a, b) => FOCUS.indexOf(b.id) - FOCUS.indexOf(a.id)).find((c) => goals.includes(c.id))
    const next = path ? nextTopic(path, packMap, summaries) : null
    return {
      practice,
      stats,
      journey,
      now,
      due: dueSummary(packs, progress, settings, stats, now),
      lesson: next ? { id: next.pack.id, name: next.pack.name } : null
    }
  }, [packs, packMap, progress, settings, stats, summaries, practice, journey, user.goals, now])
}

/**
 * Today's mission with live progress. The plan is made on the first look each day and kept;
 * changing the length makes a new one. `create` is for the home screen, which owns the plan.
 */
export function useMission({ create = false } = {}) {
  const { settings, journey, updateJourney } = useApp()
  const ctx = useMissionContext()
  const today = dayKey(ctx.now)
  const stored = journey.mission?.day === today ? journey.mission : null
  const minutes = settings.missionMinutes || 20
  const stale = !stored || (stored.minutes !== minutes && !stored.doneAt)

  const mission = useMemo(() => (stale && create ? buildMission(minutes, ctx, stored) : stored), [stale, create, minutes, ctx, stored])
  useEffect(() => {
    if (create && stale) updateJourney({ mission: buildMission(minutes, ctx, stored) })
    // Only a new day or a new length makes a new plan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [create, stale, minutes, today])

  const status = useMemo(() => missionStatus(mission, ctx), [mission, ctx])
  return { mission, ...status, minutes, today }
}
