/* 앱 설치용 기본 동작 (화면 파일만 저장, 검사 자료는 항상 인터넷으로) */
/* 같은 주소(chosh3844-art.github.io)의 다른 앱 저장 공간은 건드리지 않도록 이 앱 이름으로 시작하는 것만 정리 */
var PREFIX = 'hji-inspect-';
var CACHE = PREFIX + 'v1';
var FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) return;   // 구글 쪽 요청은 건드리지 않음
  if (u.pathname.indexOf(self.registration.scope.replace(location.origin, '')) !== 0) return;   // 이 앱 폴더 밖 요청은 건드리지 않음
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});
