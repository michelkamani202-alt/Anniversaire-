/* Service worker : permet d'ouvrir la surprise hors connexion.
   Réseau d'abord (pour recevoir les mises à jour), copie locale si le réseau est absent ou trop lent. */
const PREFIXE = "surprise-anniversaire-";
const CACHE = PREFIXE + "v8";
const BASE = ["./", "index.html", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "icone-maskable-512.png"];

const POLICES = ["great-vibes-400", "dancing-script-700", "baloo-2-700", "outfit-300", "outfit-400", "outfit-600"].map(n => "police-" + n + ".woff2");

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)
    // Une police manquante ne doit pas empêcher l'installation.
    .then(() => Promise.all(POLICES.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  // On ne supprime que nos anciens caches : d'autres sites peuvent partager le même domaine.
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const q = e.request;
  if (q.method !== "GET" || new URL(q.url).origin !== location.origin || q.headers.has("range")) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Les polices ne changent pas : la copie locale suffit, sans attendre le réseau.
    if (q.url.endsWith(".woff2")) { const deja = await cache.match(q); if (deja) return deja; }
    const reseau = fetch(q);
    // La réponse part tout de suite ; la copie locale se fait en parallèle (important pour les gros fichiers).
    e.waitUntil(reseau.then(r => r.status === 200 ? cache.put(q, r.clone()) : null).catch(() => {}));
    const copie = () => cache.match(q, { ignoreSearch: true });
    try {
      const delai = new Promise((_, non) => setTimeout(non, 4000));
      return await Promise.race([reseau, delai]);
    } catch (err) {
      return (await copie()) || reseau;
    }
  })());
});
