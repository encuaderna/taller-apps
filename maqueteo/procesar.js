/* Maqueteo Pro · procesamiento del texto: limpieza, metadatos, capítulos, tipografía.
   Funciona en el navegador y en Node (para pruebas). Sin dependencias. */
(function (raiz) {
  "use strict";
  const ESTADISTICA = /^(stats|published|updated|completed|words|chapters|comments|kudos|bookmarks|hits)$/;
  // Marcas internas de estilo (zona de uso privado de Unicode)
  const IA = "\uE000", IC = "\uE001", BA = "\uE002", BC = "\uE003";

  /* ---------- Líneas de plataforma que se descartan ---------- */
  const BASURA = new Set([
    "chapter text", "work text:", "work text", "actions", "kudos", "kudos ♥", "bookmark", "comments", "share", "mark for later", "chapter index",
    "entire work", "next chapter →", "next chapter", "← previous chapter", "previous chapter", "download", "hide comments", "top of work",
    "(see the end of the chapter for more notes.)", "(see the end of the chapter for notes.)", "see the end of the chapter for more notes",
    "(see the end of the work for more notes.)", "(see the end of the work for notes.)", "see the end of the work for more notes",
    "works inspired by this one:", "chapter management", "edit chapter", "delete chapter", "add chapter", "post draft",
    "hide creator's style", "show creator's style", "subscribe", "↑ top", "full-page index", "skip to content", "reply", "thread",
    "please drop by the archive and comment to let the creator know if you enjoyed their work!",
    "please drop by the archive and comment to let the author know if you enjoyed their work!"
  ]);
  const CLAVES = /^(rating|archive warnings?|categor(?:y|ies)|fandoms?|relationships?|characters?|additional tags|language|series|collections?|stats|published|updated|completed|words|chapters|comments|kudos|bookmarks|hits)\s*:\s*(.*)$/i;
  const CAMPO = { fandom: "fandom", fandoms: "fandom", relationship: "relaciones", relationships: "relaciones", character: "personajes", characters: "personajes", "additional tags": "etiquetas", language: "idioma", series: "serie", published: "publicado", rating: "clasificacion", "archive warning": "advertencias", "archive warnings": "advertencias" };
  const CAP = /^(?:#{1,3}\s*)?((?:chapter|cap[ií]tulo|cap\.|part|parte|book|libro|livro)\s+(?:[0-9]+|[ivxlcdm]+\b|one|two|three|four|five|six|seven|eight|nine|ten|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|um|dois|três|quatro)|prologue|pr[oó]logo|epilogue|ep[ií]logo|interlude|interludio|afterword)\b\s*[:.\-–—]?\s*(.*)$/i;
  const MD = /^#{1,2}\s+(\S.{0,90})$/;
  const SERIE = /^(?:«\s*previous work\s*)?part\s+\d+\s+of\s/i; // «Part 2 of …» de una serie, no un capítulo
  const esCap = l => CAP.test(l) && !SERIE.test(l);
  const IMG = /^\[(?:imagen|image|imagem)\s*:\s*([\w-]+)\s*\]$/i; // marca de imagen insertada desde la app
  const SEP = /^(?:(?:\*\s*)+|(?:[-–—]\s*)+|(?:~\s*)+|\.{1,3}|…|\.::\.|✶|(?:=\s*){3,}|(?:_\s*){3,}|(?:·\s*){3,}|(?:•\s*){3,}|(?:#\s*){3,}|—{2,}|o0o|oOo|0o0|xXx|xxx|⁂|❦|§|(?=[^\p{L}\p{N}]*[*~=+#•·◇◆♦❖✧✦☆★♥♡❤°'’])[^\p{L}\p{N}"“”«»()¿?¡!,;:]{3,40})$/iu;

  function canonUrl(s) {
    return String(s || "").replace(/(?:https?:\/\/)?(?:www\.)?archiveofourown\.org\/works\/(\d+)(?:\/chapters\/(\d+))?[^\s)]*/gi, (m, w, c) => "https://archiveofourown.org/works/" + w + (c ? "/chapters/" + c : ""));
  }

  /* ---------- Marcas de cursiva/negrita ---------- */
  function marcar(s) {
    return s.replace(/\*\*\*(\S(?:[^*]*?\S)?)\*\*\*/g, BA + IA + "$1" + IC + BC)
      .replace(/\*\*(\S(?:[^*]*?\S)?)\*\*/g, BA + "$1" + BC)
      .replace(/(^|[^\w*])\*(\S(?:[^*]*?\S)?)\*(?=$|[^\w*])/g, "$1" + IA + "$2" + IC)
      .replace(/(^|[^\w])_(\S(?:[^_]*?\S)?)_(?=$|[^\w])/g, "$1" + IA + "$2" + IC);
  }
  function aRuns(s) {
    const runs = []; let i = false, b = false, buf = "";
    for (const ch of s) {
      if (ch === IA || ch === IC || ch === BA || ch === BC) {
        if (buf) runs.push({ t: buf, i, b }); buf = "";
        if (ch === IA) i = true; else if (ch === IC) i = false; else if (ch === BA) b = true; else b = false;
      } else buf += ch;
    }
    if (buf) runs.push({ t: buf, i, b });
    return runs;
  }
  const sinMarcas = s => s.replace(/[\uE000-\uE003]/g, "");

  /* ---------- Tipografía ---------- */
  function tipografia(s) {
    const M = "[\\uE000-\\uE003]*";
    s = s.replace(/\. \. \./g, "…").replace(/\.{3,}/g, "…");
    s = s.replace(/\s*---?\s*/g, m => (/^\s|\s$/.test(m) ? " — " : "—"));
    s = s.replace(/(\S) - (?=\S)/g, "$1 — ");
    s = s.replace(new RegExp("^(" + M + ")[-–]\\s?(?=" + M + "[\\p{L}¿¡“\"])", "u"), "$1—");
    s = s.replace(/ — ([,.;:!?)])/g, " —$1");
    // comillas dobles y simples
    s = s.replace(new RegExp('(^|[\\s(\\[{—–' + "\\uE000\\uE002" + '])"', "g"), "$1“").replace(/"/g, "”");
    s = s.replace(new RegExp("(^|[\\s(\\[{—–\\uE000\\uE002“])'", "g"), "$1‘").replace(/'/g, "’");
    // puntuación junto a la cursiva entra en ella
    s = s.replace(/\uE001([?!]+)/g, "$1\uE001").replace(/([¿¡]+)\uE000/g, "\uE000$1");
    return s.replace(/[ \t]{2,}/g, " ").trim();
  }

  /* ---------- Correcciones de términos ---------- */
  const HP = [["walpurga", "Walburga"], ["godrick|godric", "Godric"], ["merlin", "Merlin"], ["animagus", "Animagus"], ["muggle-born|muggle born|muggleborn", "Muggle-born"],
    ["muggle", "Muggle"], ["squib", "Squib"], ["death eaters", "Death Eaters"], ["marauder's map|marauder’s map", "Marauder's Map"], ["marauders", "Marauders"], ["marauder's|marauder’s", "Marauder's"],
    ["mudblood", "Mudblood"], ["half blood|halfblood", "half-blood"], ["pure blood|pureblood", "pure-blood"], ["half breed|halfbreed", "half-breed"], ["house elf", "house-elf"],
    ["hogwarts", "Hogwarts"], ["diagon alley", "Diagon Alley"], ["azkaban", "Azkaban"], ["elder wand", "Elder Wand"], ["golden snitch", "Golden Snitch"], ["expelliarmus", "Expelliarmus"],
    ["stupefy", "Stupefy"], ["expecto patronum", "Expecto Patronum"], ["gryffindor", "Gryffindor"], ["slytherin", "Slytherin"], ["ravenclaw", "Ravenclaw"], ["hufflepuff", "Hufflepuff"],
    ["dementor", "Dementor"], ["horcrux", "Horcrux"], ["pensieve", "Pensieve"], ["patronus", "Patronus"], ["sorting hat", "Sorting Hat"], ["quaffle", "Quaffle"], ["bludger", "Bludger"],
    ["boggart", "Boggart"], ["dumbledore's army|dumbledore’s army", "Dumbledore's Army"], ["dumbledore", "Dumbledore"], ["severus snape", "Severus Snape"], ["mcgonagall", "McGonagall"],
    ["order of the phoenix", "Order of the Phoenix"], ["chamber of secrets", "Chamber of Secrets"], ["forbidden forest", "Forbidden Forest"], ["ministry of magic", "Ministry of Magic"],
    ["veela", "Veela"], ["acromantula", "Acromantula"], ["blood traitor", "Blood Traitor"], ["dark lord", "Dark Lord"]];
  function compilarTerminos(lista) {
    return (lista || []).filter(x => x && x[0] && x[1]).map(([o, c]) => {
      const alt = String(o).split("|").map(z => z.trim()).filter(Boolean).map(z => z.replace(/[.*+?^${}()[\]\\]/g, "\\$&").replace(/['’]/g, "['’]").replace(/ /g, "\\s+"));
      return [new RegExp("(?<![\\p{L}\\-])(?:" + alt.join("|") + ")(?![\\p{L}])", "giu"), c];
    });
  }
  function leerTerminos(txt) { // "original = corrección" por línea
    return String(txt || "").split(/\n/).map(l => l.split("=")).filter(p => p.length === 2).map(p => [p[0].trim(), p[1].trim()]).filter(p => p[0] && p[1]);
  }

  /* ---------- Procesamiento principal ---------- */
  function procesar(texto, op) {
    op = Object.assign({ limpiar: true, tipografia: true, terminos: [], revision: false }, op || {});
    const reglas = compilarTerminos(op.terminos);
    let lineas = String(texto || "").replace(/\r\n?/g, "\n").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\u00A0/g, " ").split("\n");
    const meta = {}; let enlace = "";
    const limpiarL = l => l.replace(/[ \t]+$/g, "");
    lineas = lineas.map(limpiarL);

    /* 1. Cabecera de metadatos (solo en las primeras líneas) */
    let i = 0, finCab = -1;
    const limiteCab = Math.min(lineas.length, 400);
    const posPrimerCap = lineas.findIndex(l => esCap(l.trim()) || /^(chapter text|work text:?)$/i.test(l.trim()));
    if (op.limpiar) {
      let clave = null;
      for (i = 0; i < limiteCab && (posPrimerCap < 0 || i < posPrimerCap); i++) {
        const l = lineas[i].trim();
        const po = l.match(/posted originally on the archive of our own at\s+(\S+)/i); if (po) { enlace = canonUrl(po[1]); lineas[i] = ""; continue; }
        const m = l.match(CLAVES);
        if (m) { clave = m[1].toLowerCase(); finCab = i; const v = m[2].trim(); if (/^(stats|published|updated|completed|words|chapters|comments|kudos|bookmarks|hits)$/.test(clave)) { parseStats(l, meta); clave = "stats"; } else if (CAMPO[clave]) meta[CAMPO[clave]] = v; lineas[i] = ""; continue; }
        if (clave && l && !/^(summary|notes)\s*:?$/i.test(l) && i - finCab <= 6 && /^\s/.test(lineas[i]) ) { if (CAMPO[clave]) meta[CAMPO[clave]] = (meta[CAMPO[clave]] ? meta[CAMPO[clave]] + ", " : "") + l; if (clave === "stats") parseStats(l, meta); finCab = i; lineas[i] = ""; continue; }
        if (clave && l && !/^(summary|notes)\s*:?$/i.test(l) && i - finCab === 1 && clave !== "stats" && !/[.!?]$/.test(l) && l.length < 200) { if (CAMPO[clave]) meta[CAMPO[clave]] = (meta[CAMPO[clave]] ? meta[CAMPO[clave]] + ", " : "") + l; finCab = i; lineas[i] = ""; continue; }
        if (l) clave = null;
      }
      // Título y autoría justo después de la cabecera, resumen y notas de la obra
      if (finCab >= 0) {
        let j = finCab + 1; while (j < lineas.length && !lineas[j].trim()) j++;
        const cand = [];
        while (j < lineas.length && cand.length < 3) { const l = lineas[j].trim(); if (!l) { j++; continue; } if (/^(summary|notes)\s*:?$/i.test(l) || esCap(l)) break; cand.push(j); j++; }
        if (cand.length) { meta.titulo = lineas[cand[0]].trim(); lineas[cand[0]] = ""; }
        if (cand.length > 1) { let a = lineas[cand[1]].trim(); if (/^by$/i.test(a) && cand[2] != null) { a = lineas[cand[2]].trim(); lineas[cand[2]] = ""; } meta.autor = a.replace(/^by\s+/i, ""); lineas[cand[1]] = ""; }
      }
    }
    // Resumen y notas de la obra antes del primer capítulo
    const bloqueEtiquetado = (desde, hasta) => {
      const out = { resumen: [], notas: [] }; let modo = null;
      for (let k = desde; k < hasta; k++) {
        const l = lineas[k].trim();
        if (/^summary\s*:?$/i.test(l)) { modo = "resumen"; lineas[k] = ""; continue; }
        if (/^(notes|chapter notes|author'?s note)\s*:?$/i.test(l)) { modo = "notas"; lineas[k] = ""; continue; }
        if (modo) { out[modo].push(lineas[k]); lineas[k] = ""; }
      }
      return out;
    };
    const primerCap = lineas.findIndex(l => esCap(l.trim()) || MD.test(l.trim()) || /^(chapter text|work text:?)$/i.test(l.trim()));
    if (op.limpiar) {
      const hastaObra = primerCap >= 0 ? primerCap : Math.min(lineas.length, 80);
      const tieneEtiq = lineas.slice(0, hastaObra).some(l => /^(summary|notes)\s*:?$/i.test(l.trim()));
      if (tieneEtiq) { const ob = bloqueEtiquetado(0, hastaObra); if (ob.resumen.length) meta.resumen = parrafos(ob.resumen).join("\n\n"); if (ob.notas.length) meta.notasObra = parrafos(ob.notas).join("\n\n"); }
    }

    /* 2. Capítulos */
    const caps = []; let actual = { etiqueta: "", titulo: "", lineas: [] };
    for (let k = 0; k < lineas.length; k++) {
      const raw = lineas[k], l = raw.trim();
      if (op.limpiar) {
        if (BASURA.has(l.toLowerCase()) && !/^chapter text$/i.test(l)) continue;
        if (/^(chapter|cap[ií]tulo)\s+\d+\s+of\s+\d+$/i.test(l) || /^chapters?:\s*\d+\s*\/\s*[\d?]+$/i.test(l)) continue;
        const po = l.match(/posted originally on the archive of our own at\s+(\S+)/i); if (po) { enlace = enlace || canonUrl(po[1]); continue; }
      }
      const mc = l.length <= 120 && !SERIE.test(l) ? l.match(CAP) : null, mm = !mc && l.length <= 94 ? l.match(MD) : null;
      if (mc || mm) {
        if (actual.lineas.some(x => x.trim()) || actual.etiqueta || actual.titulo) caps.push(actual);
        if (mc) { const etiq = l.replace(/^#{1,3}\s*/, "").slice(0, l.replace(/^#{1,3}\s*/, "").length - mc[2].length).replace(/\s*[:.\-–—]\s*$/, "").trim(); actual = { etiqueta: etiq, titulo: mc[2].trim(), lineas: [] }; }
        else actual = { etiqueta: "", titulo: mm[1].trim(), lineas: [] };
        continue;
      }
      actual.lineas.push(raw);
    }
    if (actual.lineas.some(x => x.trim()) || actual.etiqueta || actual.titulo) caps.push(actual);

    /* 3. Por capítulo: notas, párrafos, tipografía */
    let palabras = 0; const revision = [];
    const proc = s => {
      let t = s;
      if (op.limpiar) t = canonUrl(t);
      t = marcar(t);
      if (op.tipografia) t = tipografia(t);
      for (const [re, c] of reglas) t = t.replace(re, c);
      return t;
    };
    const capitulos = caps.map((c, ci) => {
      let ls = c.lineas.slice(), notasIni = [], notasFin = [], resumen = [];
      if (op.limpiar) {
        // inicio: Summary:/Notes: antes de "Chapter Text"
        let k = 0; while (k < ls.length && !ls[k].trim()) k++;
        const marcaTexto = ls.findIndex(x => /^chapter text$/i.test(x.trim()));
        const etiqueta = x => /^(summary|notes|chapter notes|chapter summary|author'?s note)\s*:?$/i.test(x.trim());
        if (k < ls.length && etiqueta(ls[k])) {
          const hasta = marcaTexto > k ? marcaTexto : (() => { let z = k + 1; while (z < ls.length && !ls[z].trim()) z++; while (z < ls.length && ls[z].trim()) z++; return z; })();
          let modo = null;
          for (let z = k; z < hasta; z++) { const x = ls[z].trim(); if (/^(summary|chapter summary)\s*:?$/i.test(x)) modo = resumen; else if (etiqueta(ls[z])) modo = notasIni; else if (modo) modo.push(ls[z]); ls[z] = ""; }
        }
        // final: Notes: o Chapter End Notes
        for (let z = ls.length - 1; z > 0; z--) {
          const x = ls[z].trim();
          if (/^(notes|chapter end notes|end notes|end of chapter notes)\s*:?$/i.test(x)) { notasFin = ls.slice(z + 1); ls = ls.slice(0, z); break; }
        }
        ls = ls.filter(x => !BASURA.has(x.trim().toLowerCase()));
      }
      const pars = parrafos(ls);
      const bloques = [];
      for (const p of pars) {
        const mi = p.trim().match(IMG); if (mi) { bloques.push({ t: "img", id: mi[1] }); continue; }
        if (SEP.test(p.trim())) { bloques.push({ t: "sep" }); if (op.revision) revision.push({ c: ci, orig: p, nuevo: "⁂" }); continue; }
        const nuevo = proc(p);
        palabras += sinMarcas(nuevo).split(/\s+/).filter(Boolean).length;
        bloques.push({ t: "p", runs: aRuns(nuevo) });
        if (op.revision) revision.push({ c: ci, orig: p, nuevo: nuevo.replace(/[\uE002\uE003]/g, "**").replace(/[\uE000\uE001]/g, "*"), runs: aRuns(nuevo) });
      }
      const aR = arr => parrafos(arr).map(p => aRuns(proc(p)));
      return { etiqueta: proc(c.etiqueta).replace(/[\uE000-\uE003]/g, ""), titulo: sinMarcas(proc(c.titulo)), bloques, notasIni: aR(notasIni), notasFin: aR(notasFin), resumen: aR(resumen) };
    }).filter(c => c.bloques.length || c.titulo || c.etiqueta);
    if (!capitulos.length) capitulos.push({ etiqueta: "", titulo: "", bloques: [], notasIni: [], notasFin: [], resumen: [] });
    if (enlace) meta.enlace = enlace;
    ["resumen", "notasObra"].forEach(k => { if (meta[k]) meta[k] = sinMarcas(proc(meta[k])); });
    const conTitulo = capitulos.filter(c => c.titulo || c.etiqueta).length;
    return { meta, capitulos, stats: { palabras, capitulos: conTitulo }, revision };
  }
  function parseStats(v, meta) {
    const p = v.match(/published:\s*(\d{4})/i); if (p) meta.anio = p[1];
    const w = v.match(/words:\s*([\d,.]+)/i); if (w) meta.palabrasOrig = w[1];
    const c = v.match(/completed:\s*(\d{4})/i); if (c) meta.completado = c[1];
    const h = v.match(/hits:\s*([\d,.]+)/i); if (h) meta.visitas = h[1];
    const k = v.match(/kudos:\s*([\d,.]+)/i); if (k) meta.kudos = k[1];
  }
  /* Une líneas en párrafos: si el texto usa líneas en blanco entre párrafos, une los saltos simples */
  function parrafos(ls) {
    const no = ls.filter(l => l.trim()).length, blancos = ls.filter(l => !l.trim()).length;
    const porBloque = blancos >= Math.max(2, no * 0.25);
    const out = [];
    if (!porBloque) { for (const l of ls) if (l.trim()) out.push(l.trim()); return out; }
    let buf = "";
    for (const l of ls) {
      const x = l.trim();
      if (!x) { if (buf) out.push(buf); buf = ""; continue; }
      if (SEP.test(x)) { if (buf) out.push(buf); out.push(x); buf = ""; continue; }
      if (!buf) buf = x;
      else if (/\p{L}-$/u.test(buf) && /^\p{Ll}/u.test(x)) buf = buf.slice(0, -1) + x;
      else buf += " " + x;
    }
    if (buf) out.push(buf);
    return out;
  }

  /* ---------- HTML pegado → texto con marcas ---------- */
  function htmlATexto(html) {
    if (typeof DOMParser === "undefined") return "";
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script,style,noscript,template,head").forEach(n => n.remove());
    // Une cursivas o negritas pegadas entre sí (<b>a</b><b>b</b> → <b>ab</b>), que algunos editores dejan partidas
    const igual = (a, b) => { const g = x => ({ EM: "I", STRONG: "B" }[x.tagName] || x.tagName); return g(a) === g(b); };
    doc.querySelectorAll("i,em,b,strong").forEach(n => {
      if (!n.parentNode) return;
      let sig = n.nextSibling;
      while (sig && sig.nodeType === 1 && /^(I|EM|B|STRONG)$/.test(sig.tagName) && igual(n, sig)) { while (sig.firstChild) n.appendChild(sig.firstChild); const x = sig.nextSibling; sig.remove(); sig = x; }
    });
    const bloque = /^(P|DIV|H[1-6]|LI|BLOCKQUOTE|SECTION|ARTICLE|TR|DD|DT|PRE|UL|OL|TABLE|HEADER|FOOTER)$/;
    const envolver = (txt, m) => { const x = txt.match(/^(\s*)([\s\S]*?)(\s*)$/); return x[2] ? x[1] + m + x[2] + m + x[3] : txt; };
    function rec(n, est) {
      let out = "";
      for (const h of n.childNodes) {
        if (h.nodeType === 3) { out += h.nodeValue.replace(/\s+/g, " "); continue; }
        if (h.nodeType !== 1) continue;
        const tg = h.tagName, st = (h.getAttribute("style") || "").toLowerCase();
        if (tg === "BR") { out += "\n"; continue; }
        if (tg === "HR") { out += "\n\n* * *\n\n"; continue; }
        if (tg === "IMG") continue;
        const it = (tg === "I" || tg === "EM" || /font-style:\s*italic/.test(st)) && !est.i, bd = (tg === "B" || tg === "STRONG" || /font-weight:\s*(bold|[6-9]00)/.test(st)) && !est.b;
        const esB = bloque.test(tg);
        let dentro = rec(h, { i: est.i || it, b: est.b || bd });
        if (esB) { if (it) dentro = dentro.split(/\n\n+/).map(z => envolver(z, "*")).join("\n\n"); if (bd) dentro = dentro.split(/\n\n+/).map(z => envolver(z, "**")).join("\n\n"); out += "\n\n" + dentro + "\n\n"; }
        else { if (it && !/\n/.test(dentro)) dentro = envolver(dentro, "*"); if (bd && !/\n/.test(dentro)) dentro = envolver(dentro, "**"); out += dentro; }
      }
      return out;
    }
    return rec(doc.body, { i: false, b: false }).replace(/[ \t]+\n/g, "\n").replace(/\n[ \t]+/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  const MQ = { procesar, tipografia, marcar, aRuns, sinMarcas, parrafos, htmlATexto, canonUrl, HP, leerTerminos, compilarTerminos };
  if (typeof module !== "undefined" && module.exports) module.exports = MQ;
  raiz.MQ = Object.assign(raiz.MQ || {}, MQ);
})(typeof window !== "undefined" ? window : globalThis);
