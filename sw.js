const CACHE_VERSION = "deutschkarte-v244";
const FONT_CACHE_VERSION = "deutschkarte-fonts-v1";
const FONT_CACHE_LIMIT = 30;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css",
  "./theme-init.js",
  "./boot-guard.js",
  "./custom-select.js",
  "./tts-cache.js",
  "./tts-engine.js",
  "./state-utils.js",
  "./grammar-srs.js",
  "./grammar-round.js",
  "./dict-search.js",
  "./app.js",
  "./ai-tutor.js",
  "./sync.js",
  "./manifest.json",
  "./data/index.js",
  "./data/lesson_01.js",
  "./data/lesson_02.js",
  "./data/lesson_03.js",
  "./data/lesson_04.js",
  "./data/lesson_05.js",
  "./data/lesson_06.js",
  "./data/lesson_07.js",
  "./data/lesson_08.js",
  "./data/lesson_09.js",
  "./data/lesson_10.js",
  "./data/lesson_11.js",
  "./data/lesson_12.js",
  "./data/lesson_13.js",
  "./data/lesson_14.js",
  "./data/lesson_15.js",
  "./data/grammar.js",
  "./data/grammar-drills.js",
  "./data/example-chunks.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

function isValidAssetResponse(request, url, response) {
  if (!response || !response.ok || response.type !== "basic" || response.redirected) {
    return false;
  }
  const ct = (response.headers.get("content-type") || "").toLowerCase();
  const path = url.pathname.toLowerCase();
  if (path.endsWith(".js") || path.endsWith(".mjs")) {
    return ct.includes("javascript") || ct.includes("ecmascript");
  }
  if (path.endsWith(".css")) {
    return ct.includes("text/css");
  }
  if (path.endsWith(".json") || path.endsWith("manifest.json")) {
    return ct.includes("json");
  }
  if (path.endsWith(".svg") || path.endsWith(".png")) {
    return ct.includes("image/");
  }
  if (request.mode === "navigate" || path.endsWith(".html") || path.endsWith("/")) {
    return ct.includes("text/html");
  }
  return true;
}

async function trimCacheLimit(cache, maxEntries) {
  const keys = await cache.keys();
  if (keys.length <= maxEntries) {
    return;
  }
  const excess = keys.length - maxEntries;
  await Promise.all(keys.slice(0, excess).map((k) => cache.delete(k)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) =>
      Promise.all(
        PRECACHE_URLS.map(async (url) => {
          const req = new Request(url, { cache: "reload" });
          const resp = await fetch(req);
          if (!isValidAssetResponse(req, new URL(req.url), resp)) {
            throw new Error(`Invalid precache asset: ${url}`);
          }
          await cache.put(req, resp);
        })
      )
    )
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_VERSION && key !== FONT_CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      ),
      self.clients.claim()
    ])
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return;
  }

  // Runtime cache for Google Fonts (isolated from app precache)
  if (
    url.origin === "https://fonts.googleapis.com" ||
    url.origin === "https://fonts.gstatic.com"
  ) {
    event.respondWith(
      caches.open(FONT_CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then(async (response) => {
            if (response && response.ok && !response.redirected) {
              await cache.put(request, response.clone());
              await trimCacheLimit(cache, FONT_CACHE_LIMIT);
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || networkPromise;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) {
    return;
  }

  // Stale-while-revalidate for local app assets: instant startup + background refresh
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: true });
      const networkPromise = fetch(request)
        .then(async (response) => {
          if (isValidAssetResponse(request, url, response)) {
            await cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }

      const networkResponse = await networkPromise;
      if (networkResponse) {
        return networkResponse;
      }
      if (request.mode === "navigate") {
        const fallbackHtml = await cache.match("./index.html");
        if (fallbackHtml) {
          return fallbackHtml;
        }
      }
      return Response.error();
    })
  );
});
