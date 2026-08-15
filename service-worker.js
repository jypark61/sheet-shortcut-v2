self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// 최소 서비스워커: 앱 콘텐츠를 별도로 캐시하지 않습니다.
self.addEventListener("fetch", () => {});
