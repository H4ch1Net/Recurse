// @vitest-environment jsdom
// Every main screen mounts for a brand-new visitor and for someone with old saved progress.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { COLLECTIONS } from './lib/collections'
import { KEYS, migrateStorage } from './lib/storage'

globalThis.IS_REACT_ACT_ENVIRONMENT = true
window.matchMedia = (query) => ({ matches: query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} })
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }
globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} }

let root
let host
let errors

async function open(path) {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => root.render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>))
  await vi.waitFor(async () => {
    await act(() => new Promise((r) => setTimeout(r, 20)))
    expect(host.querySelector('.page-loading, .activity-loading')).toBeNull()
    expect(document.querySelector('h1, h2')).toBeTruthy()
  }, { timeout: 15000 })
}

const text = () => document.body.textContent
const find = (label) => [...document.querySelectorAll('button, a')].find((b) => b.textContent.trim().startsWith(label))
const press = (key) => act(async () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })))
const click = (el) => act(async () => el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })))

function returning() {
  localStorage.setItem(KEYS.version, '2')
  localStorage.setItem(KEYS.user, JSON.stringify({ name: '', goals: ['ccna'], interests: [], onboardingComplete: true, createdAt: '2026-01-01T00:00:00Z' }))
  localStorage.setItem(KEYS.settings, JSON.stringify({ theme: 'light', lessonFlow: 'steps', dailyGoal: 20 }))
  localStorage.setItem(KEYS.stats, JSON.stringify({ xp: 2500, totalReviews: 40, totalCorrect: 30, days: { '2026-10-01': { reviews: 40, xp: 400 } } }))
  localStorage.setItem(KEYS.practice, JSON.stringify({ labs: {}, challenges: { fizzbuzz: { solved: '2026-10-01T00:00:00Z', last: '2026-10-01T00:00:00Z', count: 1, languages: ['javascript'] } } }))
  migrateStorage()
}

beforeEach(() => {
  localStorage.clear()
  errors = vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(async () => {
  await act(async () => root?.unmount())
  host?.remove()
  const real = errors.mock.calls.filter(([m]) => !/not implemented|act\(/i.test(String(m)))
  errors.mockRestore()
  expect(real).toEqual([])
})

describe('first run', () => {
  it('goes from two taps to a mission', async () => {
    await open('/')
    expect(text()).toMatch(/What are you going for/)
    await click(find('Next'))
    await click(find('Start my first mission'))
    expect(text()).toMatch(/Today’s mission/)
    expect(document.querySelectorAll('.mission-step')).toHaveLength(4)
    expect(document.querySelector('.modal')).toBeNull()
  })

  it('shows every path up front and uses the ones picked', async () => {
    await open('/')
    expect(document.querySelector('details')).toBeNull()
    expect([...document.querySelectorAll('.goal-option')].map((b) => b.textContent)).toEqual(expect.arrayContaining(COLLECTIONS.map((c) => c.name)))
    expect(document.querySelectorAll('.goal-option')).toHaveLength(COLLECTIONS.length)
    await click(find('CCNA 200-301'))
    await click(find('Next'))
    await click(find('Start my first mission'))
    expect(document.querySelectorAll('.path-chips a')).toHaveLength(2)
  })
})

describe('someone with progress from the last version', () => {
  it('keeps it, and is introduced to the new version once', async () => {
    returning()
    await open('/')
    expect(text()).toMatch(/Recurse is new/)
    expect(document.querySelectorAll('.modal .goal-option')).toHaveLength(COLLECTIONS.length)
    expect([...document.querySelectorAll('.modal .goal-option[aria-pressed="true"]')].map((b) => b.textContent)).toEqual(['Software Engineering Internship', 'CCNA 200-301'])
    await click(find('Show me today'))
    expect(document.querySelector('.modal')).toBeNull()
    expect(host.querySelector('.traverse-distance').textContent).toBe('2.50 km')
    await act(() => new Promise((r) => setTimeout(r, 700)))
    expect(JSON.parse(localStorage.getItem(KEYS.user)).goals).toEqual(['swe-internship', 'ccna'])
    expect(JSON.parse(localStorage.getItem(KEYS.practice)).challenges.fizzbuzz.count).toBe(1)
    expect(JSON.parse(localStorage.getItem(KEYS.settings)).lessonFlow).toBe('quick')
  })

  it('changes goals on the Path tab without the list folding away', async () => {
    returning()
    await open('/paths?change')
    await click(document.querySelector('.goal-option[aria-pressed="true"]'))
    expect(document.querySelector('.goal-chooser').open).toBe(true)
    expect(document.querySelectorAll('.goal-option[aria-pressed="true"]')).toHaveLength(0)
  })

  const routes = ['/practice', '/practice?tab=challenges', '/practice?tab=labs', '/practice?tab=activities', '/practice?tab=quizzes', '/drills', '/drills/maps', '/drills/run', '/career', '/career?view=apps', '/career?view=space', '/stats', '/stats?tab=topics', '/settings', '/paths', '/path/swe-internship', '/path/space-robotics-software', '/library', '/topic/embedded-systems', '/topic/swe-hash-maps/lesson', '/topic/swe-hash-maps/lesson?view=full', '/practice/challenge/rover-commands', '/practice/interview', '/project/rover-simulator', '/portfolio']
  it.each(routes)('%s opens', async (route) => {
    returning()
    await open(route)
    expect(text()).not.toMatch(/Something went wrong|\u2014/)
  }, 20000)
})

describe('a set of drills', () => {
  it('runs to the end', async () => {
    returning()
    await open('/drills/run?ladder=loops')
    for (let i = 0; i < 12 && !text().match(/Rover: \+/); i++) {
      if (document.querySelector('.drill-build')) await click(document.querySelector('.drill-block')).then(() => click(document.querySelector('.run-head .icon-btn')))
      if (!document.querySelector('.drill')) break
      await click(document.querySelector('.drill-option, button.drill-line'))
      await click(document.querySelector('.drill-next'))
    }
    await act(() => new Promise((r) => setTimeout(r, 700)))
    expect(Object.keys(JSON.parse(localStorage.getItem(KEYS.practice)).drills).length).toBeGreaterThan(1)
  })
})

describe('keyboard only', () => {
  it('answers a drill with a number and goes on with Enter', async () => {
    returning()
    await open('/drills/run?ladder=loops')
    await press('1')
    expect(document.querySelector('.drill-option:disabled, .drill-line:disabled')).toBeTruthy()
    await press('Enter')
    expect(document.querySelector('.drill-verdict')).toBeNull()
  })

  it('picks answer C in a quick lesson instead of opening Career', async () => {
    returning()
    await open('/topic/swe-hash-maps/lesson')
    await press('c')
    expect(document.querySelector('.quick-answer')).toBeTruthy()
    await press('c')
    const title = document.querySelector('.quick-title').textContent
    await press('Enter')
    expect(document.querySelector('.quick-title').textContent).not.toBe(title)
  })
})

describe('a quick lesson', () => {
  it('asks first, explains after, and moves on', async () => {
    returning()
    await open('/topic/swe-hash-maps/lesson')
    expect(document.querySelector('.quick-answer')).toBeNull()
    await click(document.querySelector('.choice'))
    expect(document.querySelector('.quick-answer')).toBeTruthy()
    const title = document.querySelector('.quick-title').textContent
    await click(document.querySelector('.drill-next'))
    expect(document.querySelector('.quick-title').textContent).not.toBe(title)
  })
})
