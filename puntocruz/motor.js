/* Punto Cruz Studio: motor de patrón (imagen → cuadrícula), hilo, símbolos y dibujo de la cuadrícula. Sin dependencias. */
(function () {
  "use strict";
  const DMC = window.DMC.map(([codigo, nombre, hex]) => ({ codigo, nombre, hex: "#" + hex, lab: lab(hexRGB(hex)) }));
  const porCodigo = {}; DMC.forEach(d => { porCodigo[d.codigo] = d; });

  /* ---------- Color ---------- */
  function hexRGB(h) { h = String(h).replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function lab([r, g, b]) {
    const f = c => { c /= 255; return c > 0.04045 ? Math.pow((c + 0.055) / 1.055, 2.4) : c / 12.92; };
    const R = f(r), G = f(g), B = f(b);
    let x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047, y = R * 0.2126 + G * 0.7152 + B * 0.0722, z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
    const h = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
    x = h(x); y = h(y); z = h(z);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  }
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  function dmcCercano(l, excluir) { let m = null, md = Infinity; for (const d of DMC) { if (excluir && excluir.has(d.codigo)) continue; const x = d2(l, d.lab); if (x < md) { md = x; m = d; } } return m; }
  function dmcParecidos(hex, n) { const l = lab(hexRGB(hex)); return DMC.slice().sort((a, b) => d2(l, a.lab) - d2(l, b.lab)).slice(0, n || 12); }
  const luminancia = hex => { const [r, g, b] = hexRGB(hex); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };

  /* ---------- Cuadrícula en texto: '.' vacío, '0'.. índice de paleta ---------- */
  const VACIO = 255;
  const aTexto = g => { let s = ""; for (let i = 0; i < g.length; i++) s += g[i] === VACIO ? "." : String.fromCharCode(48 + g[i]); return s; };
  const deTexto = s => { const g = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) g[i] = s[i] === "." ? VACIO : s.charCodeAt(i) - 48; return g; };

  /* ---------- Imagen → píxeles al tamaño de la cuadrícula ---------- */
  function reducir(img, w, h) {
    let src = img, sw = img.naturalWidth || img.width, sh = img.naturalHeight || img.height;
    while (sw / 2 >= w * 2 && sh / 2 >= h * 2) {
      const c = document.createElement("canvas"); c.width = Math.round(sw / 2); c.height = Math.round(sh / 2);
      const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, c.width, c.height); src = c; sw = c.width; sh = c.height;
    }
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, w, h);
    return x.getImageData(0, 0, w, h).data;
  }

  /* ---------- k-medias en Lab (semilla fija: mismo resultado cada vez) ---------- */
  function kmedias(puntos, k, iter) {
    let s = 12345; const azar = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    const n = puntos.length; if (!n) return [];
    const cent = [puntos[Math.floor(azar() * n)].slice()], dist = new Float64Array(n).fill(Infinity);
    while (cent.length < k) {
      let tot = 0; const ult = cent[cent.length - 1];
      for (let i = 0; i < n; i++) { const d = d2(puntos[i], ult); if (d < dist[i]) dist[i] = d; tot += dist[i]; }
      if (tot === 0) break;
      let r = azar() * tot, j = 0; for (; j < n - 1; j++) { r -= dist[j]; if (r <= 0) break; }
      cent.push(puntos[j].slice());
    }
    const asig = new Int32Array(n);
    for (let it = 0; it < (iter || 10); it++) {
      const suma = cent.map(() => [0, 0, 0, 0]);
      for (let i = 0; i < n; i++) { let m = 0, md = Infinity; for (let c = 0; c < cent.length; c++) { const d = d2(puntos[i], cent[c]); if (d < md) { md = d; m = c; } } asig[i] = m; const S = suma[m]; S[0] += puntos[i][0]; S[1] += puntos[i][1]; S[2] += puntos[i][2]; S[3]++; }
      let mov = 0; suma.forEach((S, c) => { if (S[3]) { const nv = [S[0] / S[3], S[1] / S[3], S[2] / S[3]]; mov += d2(nv, cent[c]); cent[c] = nv; } });
      if (mov < 0.5) break;
    }
    return cent;
  }

  /* ---------- Generar patrón ---------- */
  function generar(img, op) {
    const w = Math.max(5, Math.round(op.ancho)), iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
    const h = Math.max(5, Math.round(w * ih / iw));
    const px = reducir(img, w, h), n = w * h, labs = new Array(n), opaco = new Uint8Array(n);
    for (let i = 0; i < n; i++) { opaco[i] = px[i * 4 + 3] >= 128 ? 1 : 0; labs[i] = lab([px[i * 4], px[i * 4 + 1], px[i * 4 + 2]]); }
    // muestra para k-medias (hasta 12 000 puntos)
    const idx = []; for (let i = 0; i < n; i++) if (opaco[i]) idx.push(i);
    const paso = Math.max(1, Math.floor(idx.length / 12000)), muestra = []; for (let i = 0; i < idx.length; i += paso) muestra.push(labs[idx[i]]);
    const k = Math.max(2, Math.min(op.maxColores || 12, 60));
    const cent = kmedias(muestra, k, 12);
    // cada centro → hilo DMC más cercano, sin repetir
    const usados = new Map(); cent.forEach(c => { const d = dmcCercano(c); if (!usados.has(d.codigo)) usados.set(d.codigo, d); });
    let pal = [...usados.values()];
    const grid = new Uint8Array(n);
    const asignar = () => { for (let i = 0; i < n; i++) { if (!opaco[i]) { grid[i] = VACIO; continue; } let m = 0, md = Infinity; for (let c = 0; c < pal.length; c++) { const d = d2(labs[i], pal[c].lab); if (d < md) { md = d; m = c; } } grid[i] = m; } };
    asignar();
    if (op.limpiar) limpiarSueltas(grid, w, h);
    if (op.sinFondo) quitarFondo(grid, w, h);
    // quitar colores sin uso y ordenar por cantidad
    const cuenta = new Array(pal.length).fill(0); for (let i = 0; i < n; i++) if (grid[i] !== VACIO) cuenta[grid[i]]++;
    const orden = pal.map((p, i) => i).filter(i => cuenta[i] > 0).sort((a, b) => cuenta[b] - cuenta[a]), nuevo = new Array(pal.length);
    orden.forEach((v, i) => { nuevo[v] = i; });
    for (let i = 0; i < n; i++) if (grid[i] !== VACIO) grid[i] = nuevo[grid[i]];
    pal = orden.map(i => pal[i]);
    return { w, h, grid: aTexto(grid), paleta: pal.map(p => ({ dmc: p.codigo, nombre: p.nombre, hex: p.hex })) };
  }
  function limpiarSueltas(g, w, h) {
    const copia = g.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const v = copia[y * w + x]; if (v === VACIO) continue;
      const vec = {}; let igual = 0, tot = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const u = copia[Y * w + X]; tot++; if (u === v) igual++; else vec[u] = (vec[u] || 0) + 1; }
      if (igual === 0 && tot >= 5) { let m = null, mc = 0; for (const k in vec) if (vec[k] > mc) { mc = vec[k]; m = +k; } if (m !== null && mc >= 4) g[y * w + x] = m; }
    }
  }
  function quitarFondo(g, w, h) {
    const c = {}; const ver = i => { if (g[i] !== VACIO) c[g[i]] = (c[g[i]] || 0) + 1; };
    for (let x = 0; x < w; x++) { ver(x); ver((h - 1) * w + x); } for (let y = 0; y < h; y++) { ver(y * w); ver(y * w + w - 1); }
    let f = null, m = 0; for (const k in c) if (c[k] > m) { m = c[k]; f = +k; } if (f === null) return;
    // relleno desde los bordes: solo el fondo conectado al borde
    const pila = []; const empuja = i => { if (g[i] === f) { g[i] = VACIO; pila.push(i); } };
    for (let x = 0; x < w; x++) { empuja(x); empuja((h - 1) * w + x); } for (let y = 0; y < h; y++) { empuja(y * w); empuja(y * w + w - 1); }
    while (pila.length) { const i = pila.pop(), x = i % w, y = (i - x) / w; if (x > 0) empuja(i - 1); if (x < w - 1) empuja(i + 1); if (y > 0) empuja(i - w); if (y < h - 1) empuja(i + w); }
  }

  /* ---------- Datos del patrón ---------- */
  function conteo(p) { const c = new Array(p.paleta.length).fill(0); for (let i = 0; i < p.grid.length; i++) { const ch = p.grid.charCodeAt(i); if (ch !== 46) c[ch - 48]++; } return c; }
  function meta(p, pph) {
    const c = conteo(p), total = c.reduce((a, b) => a + b, 0), aida = p.aida || 14;
    const cm = [p.w / aida * 2.54, p.h / aida * 2.54], col = p.paleta.length;
    const dif = col <= 8 && total <= 4000 ? 1 : col <= 20 && total <= 15000 ? 2 : 3;
    return { total, cm, colores: col, dificultad: dif, horas: total / (pph || 100), conteo: c };
  }
  /* Hilo: una cruz completa usa 2 diagonales por delante y 2 tramos por detrás ≈ (2√2 + 2) lados de cuadro, más 20 % de margen para inicios y remates.
     Madeja DMC de 8 m con 6 hebras: con H hebras rinde 8 × 6 / H metros de hebra para bordar. */
  function hilo(p, hebras) {
    const lado = 2.54 / (p.aida || 14), porPuntada = (2 * Math.SQRT2 + 2) * lado / 100 * 1.2, rinde = 8 * 6 / (hebras || 2);
    return conteo(p).map((n, i) => { const m = n * porPuntada; return { i, n, m, madejas: n ? Math.max(1, Math.ceil(m / rinde)) : 0 }; });
  }

  /* ---------- Símbolos: formas dibujadas (no dependen de fuentes) y luego letras ---------- */
  const FORMAS = ["circulo", "cuadrado", "triangulo", "rombo", "mas", "equis", "circuloV", "cuadradoV", "trianguloV", "romboV", "trianguloAb", "medioCuadrado", "barraH", "barraV", "punto", "estrella"];
  const LETRAS = "ABCDEFGHJKLMNPRSTUVWXYZ2345678".split("");
  const NSIMB = FORMAS.length + LETRAS.length;
  function simbolo(ctx, i, cx, cy, t, color) {
    ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineWidth = Math.max(1, t * 0.12); ctx.lineJoin = "round";
    const r = t * 0.32, f = FORMAS[i % NSIMB] || null;
    ctx.beginPath();
    if (f === "circulo") { ctx.arc(cx, cy, r, 0, 7); ctx.fill(); }
    else if (f === "cuadrado") { ctx.fillRect(cx - r * 0.9, cy - r * 0.9, r * 1.8, r * 1.8); }
    else if (f === "triangulo" || f === "trianguloV") { ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy + r * 0.8); ctx.lineTo(cx - r, cy + r * 0.8); ctx.closePath(); f === "triangulo" ? ctx.fill() : ctx.stroke(); }
    else if (f === "rombo" || f === "romboV") { ctx.moveTo(cx, cy - r * 1.1); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r * 1.1); ctx.lineTo(cx - r, cy); ctx.closePath(); f === "rombo" ? ctx.fill() : ctx.stroke(); }
    else if (f === "mas") { ctx.lineWidth = Math.max(1, t * 0.16); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke(); }
    else if (f === "equis") { ctx.lineWidth = Math.max(1, t * 0.16); ctx.moveTo(cx - r * 0.8, cy - r * 0.8); ctx.lineTo(cx + r * 0.8, cy + r * 0.8); ctx.moveTo(cx + r * 0.8, cy - r * 0.8); ctx.lineTo(cx - r * 0.8, cy + r * 0.8); ctx.stroke(); }
    else if (f === "circuloV") { ctx.arc(cx, cy, r * 0.9, 0, 7); ctx.stroke(); }
    else if (f === "cuadradoV") { ctx.strokeRect(cx - r * 0.85, cy - r * 0.85, r * 1.7, r * 1.7); }
    else if (f === "trianguloAb") { ctx.moveTo(cx, cy + r); ctx.lineTo(cx + r, cy - r * 0.8); ctx.lineTo(cx - r, cy - r * 0.8); ctx.closePath(); ctx.fill(); }
    else if (f === "medioCuadrado") { ctx.strokeRect(cx - r * 0.85, cy - r * 0.85, r * 1.7, r * 1.7); ctx.fillRect(cx - r * 0.85, cy - r * 0.85, r * 0.85, r * 1.7); }
    else if (f === "barraH") { ctx.fillRect(cx - r, cy - r * 0.3, r * 2, r * 0.6); }
    else if (f === "barraV") { ctx.fillRect(cx - r * 0.3, cy - r, r * 0.6, r * 2); }
    else if (f === "punto") { ctx.arc(cx, cy, r * 0.45, 0, 7); ctx.fill(); }
    else if (f === "estrella") { for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r * 1.05; ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } ctx.closePath(); ctx.fill(); }
    else { const L = LETRAS[(i - FORMAS.length) % LETRAS.length]; ctx.font = "700 " + Math.round(t * 0.72) + "px Arial, Helvetica, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(L, cx, cy + t * 0.04); }
    ctx.restore();
  }
  function simboloURL(i, hex, conColor, t) {
    t = t || 28; const c = document.createElement("canvas"); c.width = c.height = t; const x = c.getContext("2d");
    x.fillStyle = conColor ? hex : "#fff"; x.fillRect(0, 0, t, t); x.strokeStyle = "#555"; x.strokeRect(0.5, 0.5, t - 1, t - 1);
    simbolo(x, i, t / 2, t / 2, t, conColor ? (luminancia(hex) > 0.55 ? "#000" : "#fff") : "#000"); return c.toDataURL();
  }

  /* ---------- Dibujar una región de la cuadrícula ---------- */
  // op: { x0, y0, cols, filas, t (px por celda), modo: 'color'|'simbolo'|'ambos', hecho (string '0'/'1'), resalta (índice o -1), cursor [x,y], marcasCentro }
  function dibujar(ctx, p, op) {
    const { x0, y0, cols, filas, t } = op, W = p.w, modo = op.modo || "ambos";
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, cols * t, filas * t);
    const colores = p.paleta.map(c => c.hex), tinta = p.paleta.map(c => luminancia(c.hex) > 0.55 ? "#111" : "#fff");
    for (let y = 0; y < filas; y++) { const Y = y0 + y; if (Y >= p.h) break;
      for (let x = 0; x < cols; x++) { const X = x0 + x; if (X >= W) break;
        const ch = p.grid.charCodeAt(Y * W + X); if (ch === 46) continue; const v = ch - 48, px = x * t, py = y * t;
        const apagado = op.resalta >= 0 && v !== op.resalta, hecho = op.hecho && op.hecho.charCodeAt(Y * W + X) === 49;
        if (modo !== "simbolo") { ctx.globalAlpha = apagado ? 0.18 : 1; ctx.fillStyle = colores[v]; ctx.fillRect(px, py, t, t); ctx.globalAlpha = 1; }
        if (modo !== "color" && t >= 9 && !hecho) simbolo(ctx, v, px + t / 2, py + t / 2, t, apagado ? "rgba(0,0,0,.2)" : (modo === "simbolo" ? "#111" : tinta[v]));
        if (hecho) { ctx.fillStyle = "rgba(40,40,40,.55)"; ctx.fillRect(px, py, t, t); if (t >= 8) { ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1, t / 10); ctx.beginPath(); ctx.moveTo(px + t * 0.22, py + t * 0.22); ctx.lineTo(px + t * 0.78, py + t * 0.78); ctx.moveTo(px + t * 0.78, py + t * 0.22); ctx.lineTo(px + t * 0.22, py + t * 0.78); ctx.stroke(); } }
      } }
    // líneas: finas cada 1, gruesas cada 10
    const ancho = Math.min(cols, W - x0) * t, alto = Math.min(filas, p.h - y0) * t;
    if (t >= 5) { ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = 0; x <= cols && x0 + x <= W; x++) { const X = Math.round(x * t) + 0.5; ctx.moveTo(X, 0); ctx.lineTo(X, alto); }
      for (let y = 0; y <= filas && y0 + y <= p.h; y++) { const Y = Math.round(y * t) + 0.5; ctx.moveTo(0, Y); ctx.lineTo(ancho, Y); } ctx.stroke(); }
    ctx.strokeStyle = "rgba(0,0,0,.75)"; ctx.lineWidth = Math.max(1.5, t / 8); ctx.beginPath();
    for (let x = 0; x <= cols && x0 + x <= W; x++) if ((x0 + x) % 10 === 0 || x0 + x === W) { const X = Math.round(x * t); ctx.moveTo(X, 0); ctx.lineTo(X, alto); }
    for (let y = 0; y <= filas && y0 + y <= p.h; y++) if ((y0 + y) % 10 === 0 || y0 + y === p.h) { const Y = Math.round(y * t); ctx.moveTo(0, Y); ctx.lineTo(ancho, Y); }
    ctx.stroke();
    if (op.marcasCentro !== false) { // flechas de centro
      ctx.fillStyle = "#B3261E"; const cx = (Math.floor(W / 2) - x0) * t, cy = (Math.floor(p.h / 2) - y0) * t, s = Math.max(5, t * 0.45);
      if (cx >= 0 && cx <= cols * t) { ctx.beginPath(); ctx.moveTo(cx - s, 0); ctx.lineTo(cx + s, 0); ctx.lineTo(cx, s * 1.2); ctx.fill(); }
      if (cy >= 0 && cy <= filas * t) { ctx.beginPath(); ctx.moveTo(0, cy - s); ctx.lineTo(0, cy + s); ctx.lineTo(s * 1.2, cy); ctx.fill(); }
    }
    if (op.cursor) { const [cx, cy] = op.cursor; ctx.strokeStyle = "#1565C0"; ctx.lineWidth = Math.max(2, t / 6); ctx.strokeRect((cx - x0) * t + 1, (cy - y0) * t + 1, t - 2, t - 2); }
  }
  function miniatura(p, maxPx, hecho) {
    const t = Math.max(1, Math.floor((maxPx || 240) / Math.max(p.w, p.h))), c = document.createElement("canvas"); c.width = p.w * t; c.height = p.h * t;
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < p.grid.length; i++) { const ch = p.grid.charCodeAt(i); if (ch === 46) continue; x.fillStyle = p.paleta[ch - 48].hex; x.fillRect((i % p.w) * t, Math.floor(i / p.w) * t, t, t); if (hecho && hecho.charCodeAt(i) === 49) { x.fillStyle = "rgba(40,40,40,.45)"; x.fillRect((i % p.w) * t, Math.floor(i / p.w) * t, t, t); } }
    return c;
  }

  /* ---------- Muestras ---------- */
  function desdeDibujo(filas, mapa) {
    const h = filas.length, w = Math.max(...filas.map(f => f.length)), cods = Object.values(mapa), letras = Object.keys(mapa);
    let g = ""; for (const f of filas) for (let x = 0; x < w; x++) { const ch = f[x] || "."; const k = letras.indexOf(ch); g += k < 0 ? "." : String.fromCharCode(48 + k); }
    return { w, h, grid: g, paleta: cods.map(c => ({ dmc: c, nombre: porCodigo[c].nombre, hex: porCodigo[c].hex })) };
  }

  window.PC = { DMC, porCodigo, VACIO, aTexto, deTexto, generar, conteo, meta, hilo, simbolo, simboloURL, NSIMB, dibujar, miniatura, dmcParecidos, luminancia, desdeDibujo, lab, hexRGB };
})();
