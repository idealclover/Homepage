importScripts('https://g.alicdn.com/kg/workbox/3.3.0/workbox-sw.js');
workbox.setConfig({ modulePathPrefix: 'https://g.alicdn.com/kg/workbox/3.3.0/' });
workbox.skipWaiting();
workbox.clientsClaim();

workbox.precaching.precacheAndRoute(
  [{ url: '/', revision: '__HOME_REVISION__' }],
  { ignoreUrlParametersMatching: [/utm_source/] }
);
workbox.routing.registerRoute(/\/(feed|admin|sitemap)\b/, workbox.strategies.networkOnly());
workbox.routing.registerRoute(/\.html(?:\?|$)/, workbox.strategies.networkFirst());
workbox.routing.registerRoute(
  /\.(?:png|jpe?g|svg|gif|ico)(?:\?|$)/i,
  workbox.strategies.staleWhileRevalidate({
    cacheName: 'img-cache-190505',
    plugins: [
      new workbox.expiration.Plugin({ maxEntries: 100, maxAgeSeconds: 7 * 24 * 60 * 60 }),
      new workbox.cacheableResponse.Plugin({ statuses: [0, 200] }),
    ],
  })
);
