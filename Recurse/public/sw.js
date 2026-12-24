// Recurse service worker.
// Navigations: network first, falling back to the cached app shell when offline.
// Hashed build assets: cache first (their names change whenever content changes).
// The build stamps VERSION and lists its files in precache.json, so after one online visit the
// whole app opens offline. Long lesson texts are cached as they are opened.
const VERSION = '__BUILD__'
const CACHE = `recurse-${VERSION}`
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/favicon.svg', '/pwa-192.png']

async function precache() {
  const cache = await caches.open(CACHE)
  await cache.addAll(SHELL)
  try {
    const files = await (await fetch('/precache.json', { cache: 'no-store' })).json()
    await Promise.allSettled(files.map((file) => cache.add(file)))
  } catch {
    // Offline or missing list: files are cached one by one as they are used.
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('recurse-') && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put('/index.html', copy))
          }
          return response
        })
        .catch(() => caches.match('/index.html'))
    )
    return
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached
      return fetch(request).then((response) => {
        // A missing file answered with the app's HTML must never be cached as a script.
        const html = (response.headers.get('content-type') || '').includes('text/html')
        if (response.ok && !html) {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copy))
        }
        return response
      })
    })
  )
})
