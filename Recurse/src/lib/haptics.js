// Short vibrations on phones that support them. Off when the setting is off.
let on = true
export function configureHaptics(value) {
  on = value !== false
}
function buzz(pattern) {
  if (!on || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return
  try {
    navigator.vibrate(pattern)
  } catch {
    // Some browsers refuse before the first tap.
  }
}
export const haptic = {
  tap: () => buzz(8),
  good: () => buzz(18),
  bad: () => buzz([30, 40, 30]),
  big: () => buzz([20, 50, 20, 50, 60])
}
