"""Genera sw.js en la raíz con la lista de archivos a guardar para uso sin internet.
Uso: python3 herramientas/armar_sw.py   (desde la raíz del repositorio). Ejecutar después de cada cambio."""
import hashlib, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
incluir = [p for p in sorted(raiz.rglob("*")) if p.is_file() and not any(x.startswith(".") for x in p.relative_to(raiz).parts)
           and p.relative_to(raiz).parts[0] not in ("herramientas",) and p.name not in ("sw.js", "README.md", "LICENSE") and not p.name.endswith(".txt")]
h = hashlib.sha1()
for p in incluir: h.update(p.read_bytes())
ver = h.hexdigest()[:10]
lista = ",\n  ".join('"./' + str(p.relative_to(raiz)).replace("\\", "/") + '"' for p in incluir)
sw = f'''/* Generado por herramientas/armar_sw.py. Versión {ver} */
const CACHE = "taller-apps-{ver}";
const ARCHIVOS = ["./",
  {lista}];
self.addEventListener("install", e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, {{ cache: "reload" }})))).then(() => self.skipWaiting())); }});
self.addEventListener("activate", e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("taller-apps-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener("fetch", e => {{
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {{ ignoreSearch: true }}).then(r => r || fetch(e.request).then(resp => {{
    if (resp.ok) {{ const copia = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }}
    return resp;
  }})));
}});
'''
(raiz / "sw.js").write_text(sw, encoding="utf-8")
print("sw.js versión", ver, "·", len(incluir), "archivos")
