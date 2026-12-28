import { useEffect, useEffectEvent } from 'react'

const isTyping = (target) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

/**
 * Bind single-key shortcuts. Keys are matched against event.key (letters lowercased).
 * Handlers are skipped while typing in a field unless the binding sets allowInInput,
 * and while a dialog is open. A binding is a function or { handler, allowInInput }.
 * A handler that returns false lets the event continue normally.
 */
export function useHotkeys(bindings, enabled = true) {
  const onKey = useEffectEvent((event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return
    if (document.querySelector('[role="dialog"]')) return
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    const binding = bindings[key]
    if (!binding) return
    const handler = typeof binding === 'function' ? binding : binding.handler
    if (isTyping(event.target) && !binding.allowInInput) return
    if (handler(event) !== false) event.preventDefault()
  })
  useEffect(() => {
    if (!enabled) return
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled])
}

/**
 * Answer with the keyboard: 1 to 9 (and A to F with letters) press the matching button that
 * `selector` finds inside `ref`. Enter presses `submit`, unless a button already has focus.
 * Listens before the app-wide shortcuts, so C picks answer C instead of opening Career.
 */
export function useChoiceKeys(ref, selector, { letters = false, submit = null } = {}) {
  const onKey = useEffectEvent((event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || event.defaultPrevented) return
    if (isTyping(event.target) || document.querySelector('[role="dialog"]')) return
    const root = ref.current
    if (!root) return
    let button = null
    if (event.key === 'Enter') {
      if (submit && !event.target.closest?.('button, a, summary')) button = root.querySelector(submit)
    } else if (/^[1-9]$/.test(event.key)) button = root.querySelectorAll(selector)[Number(event.key) - 1]
    else if (letters && /^[a-f]$/i.test(event.key)) button = root.querySelectorAll(selector)[event.key.toLowerCase().charCodeAt(0) - 97]
    if (!button) return
    // A key that matches an answer is spent even after answering, so it never opens a page.
    event.preventDefault()
    event.stopPropagation()
    if (!button.disabled) button.click()
  })
  useEffect(() => {
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [])
}
