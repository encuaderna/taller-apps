/* Maqueteo Pro · abrir la fic desde un archivo: EPUB, HTML, MOBI, AZW3, PDF o texto.
   Todo se lee en el navegador. El resultado es texto con el mismo formato que al pegar desde la web,
   así el resto de la app (capítulos, notas, cursivas) funciona igual. */
(function () {
  "use strict";
  const MQ = window.MQ;

  /* ---------- ZIP (para EPUB) ---------- */
  async function inflar(datos) {
    if (typeof DecompressionStream === "undefined") throw new Error("sin-descompresion");
    const s = new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function leerZip(buf) {
    const u = new Uint8Array(buf), dv = new DataView(buf), dec = new TextDecoder();
    let e = -1; for (let i = u.length - 22; i >= Math.max(0, u.length - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error("zip");
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
    const ent = {};
    for (let k = 0; k < n; k++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const met = dv.getUint16(p + 10, true), tam = dv.getUint32(p + 20, true), ln = dv.getUint16(p + 28, true), lx = dv.getUint16(p + 30, true), lc = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const nombre = dec.decode(u.subarray(p + 46, p + 46 + ln));
      ent[nombre] = { met, tam, off };
      p += 46 + ln + lx + lc;
    }
    return {
      nombres: Object.keys(ent),
      async leer(nombre) {
        const x = ent[nombre] || ent[decodeURIComponent(nombre)]; if (!x) return null;
        const ini = x.off + 30 + dv.getUint16(x.off + 26, true) + dv.getUint16(x.off + 28, true), d = u.subarray(ini, ini + x.tam);
        return x.met === 0 ? d.slice() : inflar(d);
      }
    };
  }
  const resolver = (base, rel) => { const b = base.split("/").slice(0, -1); for (const s of rel.split("#")[0].split("/")) { if (s === "..") b.pop(); else if (s && s !== ".") b.push(s); } return b.join("/"); };

  async function epubDocs(buf, imagen) {
    const z = await leerZip(buf), dec = new TextDecoder();
    const cont = await z.leer("META-INF/container.xml"); if (!cont) throw new Error("epub");
    const opfRuta = (dec.decode(cont).match(/full-path="([^"]+)"/) || [])[1];
    const opf = new DOMParser().parseFromString(dec.decode(await z.leer(opfRuta)), "application/xml");
    const man = {}; opf.querySelectorAll("manifest > item").forEach(i => { man[i.getAttribute("id")] = { href: resolver(opfRuta, i.getAttribute("href")), tipo: i.getAttribute("media-type") || "" }; });
    const docs = [];
    for (const r of opf.querySelectorAll("spine > itemref")) {
      const it = man[r.getAttribute("idref")]; if (!it || !/html/.test(it.tipo)) continue;
      const datos = await z.leer(it.href); if (!datos) continue;
      const doc = new DOMParser().parseFromString(dec.decode(datos), "text/html");
      if (doc.body && !txt(doc.body) && docs.length === 0) continue; // portada sin texto
      for (const im of doc.querySelectorAll("img, image")) {
        const src = im.getAttribute("src") || im.getAttribute("href") || im.getAttribute("xlink:href") || "";
        const ruta = resolver(it.href, src), bytes = ruta && await z.leer(ruta);
        const id = bytes ? await imagen(bytes, im.getAttribute("alt") || "") : null;
        const marca = doc.createElement("p"); marca.textContent = id ? "\uE020" + id + "\uE021" : "";
        (im.closest("svg") || im).replaceWith(marca);
      }
      docs.push(doc);
    }
    return docs;
  }

  /* ---------- MOBI / AZW3 (Palm database) ---------- */
  function palmdoc(d) {
    const out = new Uint8Array(d.length * 9); let o = 0;
    for (let i = 0; i < d.length;) {
      const c = d[i++];
      if (c >= 1 && c <= 8) { for (let k = 0; k < c && i < d.length; k++) out[o++] = d[i++]; }
      else if (c < 0x80) out[o++] = c;
      else if (c >= 0xC0) { out[o++] = 0x20; out[o++] = c ^ 0x80; }
      else { const c2 = d[i++], x = (c << 8) | c2, dist = (x >> 3) & 0x7FF, n = (x & 7) + 3; for (let k = 0; k < n; k++) { out[o] = out[o - dist]; o++; } }
    }
    return out.subarray(0, o);
  }
  function finRegistro(d, flags) {
    let tam = d.length;
    const entrada = t => { let r = 0, b = 0; while (t > 0) { const v = d[t - 1]; r |= (v & 0x7F) << b; b += 7; t--; if ((v & 0x80) || b >= 28) break; } return r; };
    for (let f = flags >> 1; f; f >>= 1) if (f & 1) tam -= entrada(tam);
    if (flags & 1) tam -= (d[tam - 1] & 3) + 1;
    return d.subarray(0, Math.max(0, tam));
  }
  async function mobiDocs(buf, imagen) {
    const u = new Uint8Array(buf), dv = new DataView(buf);
    const nReg = dv.getUint16(76), off = i => dv.getUint32(78 + i * 8), reg = i => u.subarray(off(i), i + 1 < nReg ? off(i + 1) : u.length);
    const cabecera = base => {
      const r = reg(base), v = new DataView(r.buffer, r.byteOffset, r.byteLength);
      const h = { comp: v.getUint16(0), nTexto: v.getUint16(8), cifrado: v.getUint16(12), enc: 1252, flags: 0, img: -1, version: 0, exth: {} };
      if (r.length > 24 && String.fromCharCode(r[16], r[17], r[18], r[19]) === "MOBI") {
        const lh = v.getUint32(20); h.enc = v.getUint32(28); h.version = v.getUint32(36); h.img = v.getUint32(0x6C);
        if (lh >= 0xE4 && r.length > 0xF4) h.flags = v.getUint16(0xF2);
        if (v.getUint32(0x80) & 0x40) {
          let p = 16 + lh;
          if (String.fromCharCode(r[p], r[p + 1], r[p + 2], r[p + 3]) === "EXTH") { const n = v.getUint32(p + 8); p += 12; for (let k = 0; k < n && p + 8 <= r.length; k++) { const tipo = v.getUint32(p), l = v.getUint32(p + 4); h.exth[tipo] = r.subarray(p + 8, p + l); p += l; } }
        }
      }
      return h;
    };
    let base = 0, h = cabecera(0);
    const lim = h.exth[121]; if (lim && lim.length >= 4) { const k8 = new DataView(lim.buffer, lim.byteOffset, 4).getUint32(0); if (k8 > 0 && k8 < nReg && k8 !== 0xFFFFFFFF) { base = k8; h = cabecera(k8); h.img = cabecera(0).img; } }
    if (h.cifrado) throw new Error("drm");
    if (h.comp === 17480) throw new Error("huff");
    const partes = []; let total = 0;
    for (let i = 1; i <= h.nTexto; i++) { let d = finRegistro(reg(base + i), h.flags); if (h.comp === 2) d = palmdoc(d); partes.push(d); total += d.length; }
    const todo = new Uint8Array(total); let o = 0; for (const p of partes) { todo.set(p, o); o += p.length; }
    let html = new TextDecoder(h.enc === 65001 ? "utf-8" : "windows-1252").decode(todo);
    // Imágenes: recindex (MOBI 6) o kindle:embed (KF8)
    const ids = {};
    const img = async n => {
      if (h.img < 0 || h.img === 0xFFFFFFFF) return null;
      const i = h.img + n; if (i >= nReg) return null;
      if (ids[i] !== undefined) return ids[i];
      const d = reg(i); ids[i] = (d[0] === 0xFF && d[1] === 0xD8) || (d[0] === 0x89 && d[1] === 0x50) || (d[0] === 0x47 && d[1] === 0x49) ? await imagen(d.slice(), "") : null;
      return ids[i];
    };
    const reemplazos = [];
    html.replace(/<img\b[^>]*?(?:recindex="(\d+)"|src="kindle:embed:([0-9A-Va-v]{4})[^"]*")[^>]*>/gi, (m, r, k) => { reemplazos.push([m, r ? parseInt(r, 10) - 1 : parseInt(k, 32) - 1]); return m; });
    for (const [m, n] of reemplazos) { const id = await img(n); html = html.replace(m, id ? "<p>\uE020" + id + "\uE021</p>" : ""); }
    html = html.replace(/<\/?mbp:[^>]*>/gi, " ")
      .replace(/<p\b[^>]*>\s*<font size="([5-7])"[^>]*>\s*<b>([\s\S]*?)<\/b>\s*<\/font>\s*<\/p>/gi, (m, n, x) => (n === "7" ? "<h1>" : "<h2>") + x + (n === "7" ? "</h1>" : "</h2>"));
    return [new DOMParser().parseFromString(html, "text/html")];
  }

  /* ---------- Documento HTML (AO3 o cualquier otro) → texto como al pegar ---------- */
  const ETQ = { "summary": "Summary:", "notes": "Notes:", "chapter summary": "Summary:", "chapter notes": "Notes:", "chapter end notes": "Notes:", "end notes": "Notes:", "author's note": "Notes:", "author’s note": "Notes:" };
  const FIN = /^(chapter end notes|end notes)$/i;
  const CLAVE = /^(rating|archive warnings?|categor(?:y|ies)|fandoms?|relationships?|characters?|additional tags|language|series|collections?|stats)\s*:$/i;
  const OMITIR = /^works inspired by this one:?$|^(table of )?contents$/i;
  const soloEnlaces = n => { const as = [...n.querySelectorAll("a")]; if (!as.length) return false; const tl = as.map(txt).join(""), tn = txt(n).replace(/[\s·|,.]/g, ""); return tl.replace(/[\s·|,.]/g, "") === tn && as.every(a => /^(#|kindle:|filepos)/i.test(a.getAttribute("href") || "") || a.hasAttribute("filepos")); };
  const RUIDO = /^\(?\s*see the (end|beginning) of the (chapter|work) for (more )?notes\.?\s*\)?$|drop by the archive and comment|^works inspired by this one:?$|^preface$|^afterword$/i;
  const BLOQUE = /^(P|DIV|H[1-6]|UL|OL|LI|BLOCKQUOTE|TABLE|PRE|HR|DL|DT|DD|SECTION|ARTICLE|HEADER|FOOTER|FIGURE|CENTER|MAIN|ASIDE|NAV|BODY|FORM|ADDRESS)$/;
  const txt = n => (n.textContent || "").replace(/\s+/g, " ").trim();
  function piezas(docs) {
    const out = [];
    const rec = el => {
      for (const n of el.children) {
        const tg = n.tagName.toUpperCase(), cls = (n.getAttribute("class") || "").toLowerCase(), id = (n.id || "").toLowerCase();
        if (/^(SCRIPT|STYLE|HEAD|NOSCRIPT|TEMPLATE|LINK|META|TITLE)$/.test(tg) || id === "toc" || id === "children" || /endnote-link/.test(cls)) continue;
        const x = txt(n);
        if (tg === "DL") { if (n.querySelector("dt") && /rating|fandom|archive warning|stats|relationship|characters?/i.test(txt(n.querySelector("dt")) + " " + (n.textContent || "").slice(0, 400))) out.push({ k: "meta", n }); continue; }
        if (/^H[1-6]$/.test(tg)) { if (!x || RUIDO.test(x)) continue; if (OMITIR.test(x)) { out.push({ k: "toc" }); continue; } out.push({ k: tg === "H1" ? "h1" : "cap", x, nivel: +tg[1] }); continue; }
        if (/byline/.test(cls) || (tg !== "BLOCKQUOTE" && /^by\s+\S/i.test(x) && x.length < 120 && n.querySelector("a[rel=author]"))) { out.push({ k: "by", x: x.replace(/^by\s+/i, ""), n }); continue; }
        if (tg === "BLOCKQUOTE") { out.push({ k: "bq", n }); continue; }
        const contenedor = [...n.children].some(c => BLOQUE.test(c.tagName.toUpperCase()));
        if (contenedor && tg !== "P" && tg !== "UL" && tg !== "OL" && tg !== "TABLE") { rec(n); continue; }
        if (tg === "HR") { out.push({ k: "cont", n }); continue; }
        if (x && ETQ[x.replace(/:$/, "").toLowerCase()] && x.length < 30) { out.push({ k: "etq", x: x.replace(/:$/, ""), fin: FIN.test(x.replace(/:$/, "")) }); continue; }
        if (x && CLAVE.test(x) && x.length < 30) { out.push({ k: "clave", x: x.replace(/\s*:$/, "") }); continue; }
        if (x && OMITIR.test(x)) { out.push({ k: "omitir" }); continue; }
        if (x && RUIDO.test(x)) continue;
        if (soloEnlaces(n)) continue;
        if (/posted originally on the archive of our own/i.test(x) && x.length < 400 && ![...n.children].some(c => /^(DIV|DL|BLOCKQUOTE|H[1-6]|UL|OL|TABLE|SECTION)$/.test(c.tagName.toUpperCase()))) { const a = n.querySelector("a[href*='/works/']"); if (a) out.push({ k: "enlace", x: a.getAttribute("href") }); continue; }
        if (x || n.querySelector("img")) out.push({ k: "cont", n });
      }
    };
    docs.forEach(d => d.body && rec(d.body));
    return out;
  }
  const aTexto = n => MQ.htmlATexto(n.outerHTML).replace(/\uE020([\w-]+)\uE021/g, (m, id) => "\n\n[imagen: " + id + "]\n\n").replace(/\n{3,}/g, "\n\n").trim();
  function armar(docs) {
    const ps = piezas(docs), pre = [], caps = [];
    let cap = null, esperando = null, hayMeta = false, titulo = false, nivelCap = 0;
    const nuevo = (x) => { cap = { tit: x, ini: [], cuerpo: [], fin: [] }; caps.push(cap); };
    // nivel de encabezado que marca capítulos: el menor nivel (h2..h6) que se repite, o el que coincide con «Chapter N»
    const capsNiv = ps.filter(p => p.k === "cap"); const capRe = /^(chapter|cap[ií]tulo|part|parte)\s+\d+/i;
    const conNum = capsNiv.find(p => capRe.test(p.x)); nivelCap = conNum ? conNum.nivel : (capsNiv.length ? Math.min(...capsNiv.map(p => p.nivel)) : 0);
    let enToc = false;
    for (const p of ps) {
      if (p.k === "toc") { enToc = true; continue; }
      if (p.k === "omitir") { esperando = { a: [], etq: "" }; continue; }
      if (p.k === "clave") { esperando = { a: pre, clave: p.x }; continue; }
      if (p.k === "cont" && !caps.length && titulo && !pre.some(l => /^by /.test(l)) && /^by\s+\S.{0,80}$/i.test(txt(p.n))) { pre.push(txt(p.n), ""); continue; }
      if (p.k === "meta") {
        hayMeta = true;
        const dts = p.n.querySelectorAll("dt");
        dts.forEach(dt => { let dd = dt.nextElementSibling; while (dd && dd.tagName.toUpperCase() !== "DD") dd = dd.nextElementSibling; if (!dd) return; const k = txt(dt).replace(/:$/, ""); if (/works inspired/i.test(k)) return; pre.push(k + ": " + txt(dd)); });
        continue;
      }
      if (p.k === "enlace") { pre.push("Posted originally on the Archive of Our Own at " + p.x); continue; }
      if (p.k === "h1" && !titulo && !caps.length) { pre.push("", p.x); titulo = true; continue; }
      if (p.k === "by" && !caps.length) { pre.push("by " + p.x, ""); continue; }
      if (p.k === "cap" || (p.k === "h1" && titulo)) {
        enToc = false;
        if (p.k === "cap" && p.nivel > nivelCap) { (cap ? cap.cuerpo : pre).push("**" + p.x + "**"); continue; }
        nuevo(p.x); esperando = null; continue;
      }
      if (p.k === "etq") {
        if (!caps.length && !p.fin && (hayMeta || titulo)) esperando = { a: pre, etq: ETQ[p.x.toLowerCase()] };
        else { if (!cap) nuevo(""); esperando = { a: p.fin || cap.cuerpo.length ? cap.fin : cap.ini, etq: p.fin || cap.cuerpo.length ? "Notes:" : ETQ[p.x.toLowerCase()] }; }
        continue;
      }
      if (p.k === "bq" && esperando && esperando.clave) { pre.push(esperando.clave + ": " + txt(p.n)); esperando = null; continue; }
      if (p.k === "bq" && esperando) { if (!(cap && esperando.a === cap.fin && cap.fin.length)) esperando.a.push(esperando.etq, ""); esperando.a.push(aTexto(p.n), ""); esperando = null; continue; }
      esperando = null;
      if (enToc) continue;
      if (!p.n) { if (p.x) (cap ? cap.cuerpo : pre).push("**" + p.x + "**"); continue; }
      if (!cap) nuevo("");
      if (cap.fin.length && p.k === "cont") { cap.fin.push(aTexto(p.n)); continue; }
      cap.cuerpo.push(aTexto(p.n));
    }
    // notas finales de la obra (Afterword): quedan en el último capítulo
    const out = pre.slice();
    const varios = caps.filter(c => c.tit).length > 0;
    caps.forEach((c, i) => {
      if (!c.cuerpo.length && !c.ini.length && !c.fin.length && !c.tit) return;
      out.push("");
      if (c.tit) out.push(capRe.test(c.tit) || /^(prologue|epilogue|pr[oó]logo|ep[ií]logo)/i.test(c.tit) ? c.tit : "## " + c.tit);
      else if (!varios && i === 0) out.push("Work Text:");
      if (c.ini.length) out.push("", ...c.ini, "Chapter Text");
      out.push("", c.cuerpo.join("\n\n"));
      if (c.fin.length) out.push("", ...c.fin);
    });
    return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  }

  /* ---------- PDF (con pdf.js, solo texto) ---------- */
  let pdfjs = null;
  async function pdfTexto(buf, progreso) {
    if (!pdfjs) { pdfjs = await import("./vendor/pdfjs/pdf.min.mjs"); pdfjs.GlobalWorkerOptions.workerSrc = new URL("vendor/pdfjs/pdf.worker.min.mjs", location.href).href; }
    const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, fontExtraProperties: true }).promise;
    const paginas = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const pg = await doc.getPage(n), tc = await pg.getTextContent();
      let fuentes = {};
      try { await pg.getOperatorList(); for (const it of tc.items) if (it.fontName && !(it.fontName in fuentes)) { let inf = { i: false, b: false }; try { const f = pg.commonObjs.get(it.fontName); if (f) { const nom = String(f.name || ""); inf = { i: !!f.italic || /italic|oblique/i.test(nom), b: !!(f.bold || f.black) || /bold|black|heavy|semibold/i.test(nom) }; } } catch (e) { /* sin datos de la fuente */ } fuentes[it.fontName] = inf; } } catch (e) { fuentes = {}; }
      const lineas = [];
      for (const it of tc.items) {
        if (!it.str && !it.hasEOL) continue;
        const y = Math.round(it.transform[5] * 2) / 2, x = it.transform[4], alto = Math.abs(it.transform[3]) || it.height || 10, inf = fuentes[it.fontName] || {};
        let l = lineas.find(z => Math.abs(z.y - y) < alto * 0.4);
        if (!l) { l = { y, x, alto, partes: [] }; lineas.push(l); }
        l.x = Math.min(l.x, x); l.alto = Math.max(l.alto, alto);
        l.partes.push({ x, t: it.str, i: !!inf.i, b: !!inf.b });
      }
      lineas.sort((a, b) => b.y - a.y);
      lineas.forEach(l => { l.partes.sort((a, b) => a.x - b.x); l.texto = l.partes.map(q => q.t).join("").replace(/\s+/g, " ").trim(); });
      paginas.push(lineas.filter(l => l.texto));
      if (progreso) progreso(n / doc.numPages);
    }
    // Cabeceras y pies repetidos (o números de página)
    const clave = l => l.texto.replace(/\d+/g, "#");
    const cuenta = {}; paginas.forEach(ls => [ls[0], ls[ls.length - 1]].filter(Boolean).forEach(l => { cuenta[clave(l)] = (cuenta[clave(l)] || 0) + 1; }));
    const ruido = l => /^\d{1,4}$/.test(l.texto) || (paginas.length > 3 && cuenta[clave(l)] > paginas.length * 0.5);
    const todas = []; paginas.forEach(ls => ls.forEach((l, i) => { if ((i === 0 || i === ls.length - 1) && ruido(l)) return; todas.push(l); }));
    if (!todas.length) return "";
    const altos = todas.map(l => l.alto).sort((a, b) => a - b), altoN = altos[Math.floor(altos.length / 2)];
    const xs = todas.filter(l => Math.abs(l.alto - altoN) < 1).map(l => l.x).sort((a, b) => a - b), x0 = xs[Math.floor(xs.length * 0.1)] || 0;
    const gaps = []; for (let i = 1; i < todas.length; i++) { const g = todas[i - 1].y - todas[i].y; if (g > 0 && g < altoN * 4) gaps.push(g); }
    gaps.sort((a, b) => a - b); const gapN = gaps[Math.floor(gaps.length * 0.3)] || altoN * 1.2;
    const conMarcas = l => {
      let s = "";
      for (const q of l.partes) { let t = q.t; if (!t.trim()) { s += t; continue; } const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/); t = m[2]; if (q.i) t = "*" + t + "*"; if (q.b) t = "**" + t + "**"; s += m[1] + t + m[3]; }
      return s.replace(/\*\*\s*\*\*/g, " ").replace(/(?<!\*)\*\s*\*(?!\*)/g, " ").replace(/\s+/g, " ").trim();
    };
    const out = []; let par = "";
    const cerrar = () => { if (par) out.push(par); par = ""; };
    for (let i = 0; i < todas.length; i++) {
      const l = todas[i], prev = todas[i - 1], t = conMarcas(l);
      const grande = l.alto > altoN * 1.25;
      const salto = !prev || prev.y - l.y > gapN * 1.45 || prev.y - l.y < 0;
      const sangria = l.x > x0 + altoN * 0.8 && !grande;
      if (grande) { cerrar(); const pl = MQ.sinMarcas ? t.replace(/\*+/g, "") : t; if (out.length && out[out.length - 1].startsWith("## ") && prev && prev.alto > altoN * 1.25 && prev.y - l.y < l.alto * 2) out[out.length - 1] += " " + pl; else out.push(/^(chapter|cap[ií]tulo)\s+\d+/i.test(pl) ? pl : "## " + pl); continue; }
      if (salto || sangria || /^(summary|notes|chapter (summary|notes|end notes)|end notes)\s*:?$/i.test(l.texto) || ETQ[(prev && prev.texto || "").replace(/:$/, "").toLowerCase()]) cerrar();
      if (!par) par = t;
      else if (/\p{L}-$/u.test(par) && /^\p{Ll}/u.test(t)) par = par.slice(0, -1) + t;
      else par += " " + t;
    }
    cerrar();
    for (let i = 0; i < out.length; i++) if (/^works inspired by this one:?$/i.test(out[i].replace(/^#+\s*/, ""))) { out.splice(i, 2); i--; }
    for (let i = 0; i < out.length; i++) {
      if (!/^(chapter|cap[ií]tulo)\s+\d+/i.test(out[i])) continue;
      let j = i + 1, hubo = false;
      while (j + 1 < out.length && /^(chapter )?(summary|notes)\s*:?$/i.test(out[j])) { j += 2; hubo = true; }
      if (hubo) out.splice(j, 0, "Chapter Text");
    }
    let res = out.filter(x => !RUIDO.test(x.replace(/\*/g, "").replace(/^#+\s*/, "").trim()) && !OMITIR.test(x.replace(/^#+\s*/, "").trim()));
    const primero = res.findIndex(x => /^(chapter|cap[ií]tulo)\s+\d+/i.test(x));
    if (primero > 0) res = res.map((x, i) => i < primero ? x.replace(/^##\s+/, "") : x);
    return res.join("\n\n")
      .replace(/^(Rating|Archive Warnings?|Categor(?:y|ies)|Fandoms?|Relationships?|Characters?|Additional Tags|Language|Series|Collections?|Stats):\s*\n\n/gim, "$1: ")
      .replace(/ (Archive Warnings?|Categor(?:y|ies)|Fandoms?|Relationships?|Characters?|Additional Tags|Language|Series|Collections?|Stats):$/gim, "\n$1:")
      .replace(/^(Rating|Archive Warnings?|Categor(?:y|ies)|Fandoms?|Relationships?|Characters?|Additional Tags|Language|Series|Collections?|Stats):\s*\n\n/gim, "$1: ")
      .replace(/Words:\s*\n\n(\d)/g, "Words: $1")
      .replace(/^(Chapter \d+[^\n]*)\n\n/gm, "$1\n") + "\n";
  }

  /* ---------- Entrada ---------- */
  const EXT = { epub: "epub", html: "html", htm: "html", xhtml: "html", mobi: "mobi", azw3: "mobi", azw: "mobi", prc: "mobi", pdf: "pdf", txt: "txt", md: "txt" };
  async function abrir(archivo, imagen, progreso) {
    const buf = await archivo.arrayBuffer(), u = new Uint8Array(buf.slice(0, 80));
    let tipo = EXT[(archivo.name.split(".").pop() || "").toLowerCase()];
    const magia = String.fromCharCode(...u.subarray(0, 4)), pdb = String.fromCharCode(...u.subarray(60, 68));
    if (magia === "%PDF") tipo = "pdf"; else if (pdb === "BOOKMOBI" || pdb === "TEXtREAd") tipo = "mobi"; else if (u[0] === 0x50 && u[1] === 0x4B) tipo = "epub";
    if (!tipo) tipo = "html";
    let texto = "", avisos = [];
    if (tipo === "pdf") { texto = await pdfTexto(buf, progreso); avisos.push("pdf"); }
    else if (tipo === "txt") texto = new TextDecoder().decode(buf);
    else {
      const docs = tipo === "epub" ? await epubDocs(buf, imagen) : tipo === "mobi" ? await mobiDocs(buf, imagen) : [new DOMParser().parseFromString(new TextDecoder().decode(buf), "text/html")];
      texto = armar(docs);
      if (tipo === "mobi") avisos.push("mobi");
    }
    if (!texto.trim()) throw new Error("vacio");
    return { tipo, texto, avisos };
  }
  Object.assign(MQ, { abrirArchivo: abrir, _armarHTML: armar, _leerZip: leerZip });
})();
