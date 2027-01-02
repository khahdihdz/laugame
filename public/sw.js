/* Lẩu Game — service worker cho menu chơi trực tiếp + PWA.
   Không cache /admin, /api/ hay dữ liệu đăng nhập. */
const VERSION = "laugame-pwa-v35";
const STATIC_CACHE = VERSION + "-static";
const PAGE_CACHE = VERSION + "-pages";
const PRECACHE = [
  "/play",
  "/offline",
  "/manifest.webmanifest",
  "/logo.png",
  "/icon.svg",
  "/play/co-ty-phu-3d/index.html",
  "/play/nhay-qua-may/index.html",
  "/play/jackal-2d/index.html",
  "/images/games/co-ty-phu-3d/icon.svg",
  "/images/games/nhay-qua-may/icon.svg",
  "/images/games/jackal-2d/icon.svg",
  "/images/games/co-ty-phu-3d/thumbnail.svg?v=2",
  "/images/games/nhay-qua-may/thumbnail.svg?v=2",
  "/images/games/jackal-2d/thumbnail.svg?v=2",
  "/images/games/co-dau-giay-9/icon.svg?v=3",
  "/images/games/co-dau-giay-9/thumbnail.svg?v=4",
  "/images/games/plants-vs-zombies-fusion/icon.svg",
  "/images/games/plants-vs-zombies-fusion/thumbnail.svg",
  "/images/games/the-breeze-in-the-night/icon.svg",
  "/images/games/the-breeze-in-the-night/thumbnail.svg",
  "/images/games/norikas-case/icon.svg",
  "/images/games/norikas-case/thumbnail.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

function isExcluded(url) {
  return (
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/auth")
  );
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin || isExcluded(url)) {
    return;
  }

  // Điều hướng trang: network-first, mất mạng thì dùng bản đã lưu hoặc trang offline.
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(PAGE_CACHE).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(event.request, { ignoreSearch: true });
          if (cached) return cached;
          const menu = await caches.match("/play");
          if (url.pathname.startsWith("/play") && menu) return menu;
          return caches.match("/offline");
        }),
    );
    return;
  }

  // File game + tài nguyên tĩnh: cache-first, đồng thời cập nhật nền (stale-while-revalidate).
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
