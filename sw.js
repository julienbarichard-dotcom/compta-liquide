// Rien n'est gardé en cache : l'app est toujours à jour. Sans réseau, un message clair au lieu de l'erreur du navigateur.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).catch(function () {
    return new Response('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="background:#2B2D2F;color:#F2F2EE;font:18px sans-serif;padding:24px"><p>Pas de connexion internet. Réessaie dans un moment.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
