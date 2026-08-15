self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// 네트워크 내용을 캐시하지 않습니다.
// 설치 가능 상태를 유지하기 위한 최소 서비스워커입니다.
self.addEventListener("fetch", () => {});
