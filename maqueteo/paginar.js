/* Maqueteo Pro · armado del libro en páginas (vista previa = impresión) */
(function () {
  "use strict";
  const MQ = window.MQ;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Tipografías disponibles para el libro */
  const FUENTES = {
    ebg: { nombre: "EB Garamond", css: '"EB Garamond", Garamond, "Times New Roman", serif', docx: "EB Garamond" },
    georgia: { nombre: "Georgia", css: "Georgia, serif", docx: "Georgia" },
    palatino: { nombre: "Palatino", css: '"Palatino Linotype", "Book Antiqua", Palatino, serif', docx: "Palatino Linotype" },
    times: { nombre: "Times New Roman", css: '"Times New Roman", Times, serif', docx: "Times New Roman" },
    atk: { nombre: "Atkinson Hyperlegible", css: "Atkinson, sans-serif", docx: "Atkinson Hyperlegible" },
    dis: { nombre: "OpenDyslexic", css: "OpenDyslexic, sans-serif", docx: "OpenDyslexic" },
    sabon: { nombre: "Sabon (si la tienes instalada)", css: '"Sabon Next LT", "Sabon LT", Sabon, "EB Garamond", Garamond, serif', docx: "Sabon Next LT" },
    sans: { nombre: "Arial / Helvetica", css: "Arial, Helvetica, sans-serif", docx: "Arial" }
  };
  let subidas = []; // [{id, nombre}]
  function fuente(id) {
    if (FUENTES[id]) return FUENTES[id];
    const u = subidas.find(x => "u:" + x.id === id);
    if (u) return { nombre: u.nombre, css: '"mq-u-' + u.id + '", serif', docx: u.nombre };
    return FUENTES.ebg;
  }

  /* Etiquetas del libro según su idioma (no el de la interfaz) */
  const LB = {
    es: { indice: "Índice", notas: "Notas", notaAutor: "Nota del autor:", fandom: "Fandom", relaciones: "Relaciones", personajes: "Personajes", resumen: "Resumen", enlace: "Enlace original", notasObra: "Notas de la obra", inicio: "Al inicio del capítulo", fin: "Al final del capítulo",
      figura: "Figura", indiceImg: "Índice de imágenes", apendice: "Apéndice", notasAutor: "Notas del autor", coleccion: "Notas y resúmenes de la obra original, ordenados por capítulo.", notasIniC: "Notas", notasFinC: "Notas finales",
      pub1: "Publicado por primera vez en", pub2: "Terminado en", serie: "Serie", basado: "Basado en", relacion: "Relación", clasif: "Clasificación", palabras: "Palabras", visitas: "Visitas", kudos: "Kudos",
      maquetado: "Maquetado por", encuadernado: "Impreso y encuadernado a mano por", personal: "Solo para uso personal. Prohibida su venta." },
    en: { indice: "Contents", notas: "Notes", notaAutor: "Author’s note:", fandom: "Fandom", relaciones: "Relationships", personajes: "Characters", resumen: "Summary", enlace: "Original link", notasObra: "Work notes", inicio: "At the beginning of the chapter", fin: "At the end of the chapter",
      figura: "Figure", indiceImg: "List of figures", apendice: "Appendix", notasAutor: "Author’s Notes", coleccion: "A collection of notes and summaries from the original work, by chapter.", notasIniC: "Notes", notasFinC: "End Notes",
      pub1: "First published in", pub2: "Completed in", serie: "Series", basado: "Based on", relacion: "Relationship", clasif: "Rating", palabras: "Words", visitas: "Hits", kudos: "Kudos",
      maquetado: "Typeset by", encuadernado: "Printed and handbound by", personal: "For personal use only. Not for resale." },
    pt: { indice: "Sumário", notas: "Notas", notaAutor: "Nota do autor:", fandom: "Fandom", relaciones: "Relacionamentos", personajes: "Personagens", resumen: "Resumo", enlace: "Link original", notasObra: "Notas da obra", inicio: "No início do capítulo", fin: "No fim do capítulo",
      figura: "Figura", indiceImg: "Lista de figuras", apendice: "Apêndice", notasAutor: "Notas do autor", coleccion: "Notas e resumos da obra original, organizados por capítulo.", notasIniC: "Notas", notasFinC: "Notas finais",
      pub1: "Publicado pela primeira vez em", pub2: "Concluído em", serie: "Série", basado: "Baseado em", relacion: "Relacionamento", clasif: "Classificação", palabras: "Palavras", visitas: "Visitas", kudos: "Kudos",
      maquetado: "Diagramado por", encuadernado: "Impresso e encadernado à mão por", personal: "Somente para uso pessoal. Proibida a venda." }
  };

  /* Ornamentos para separar escenas (dibujos propios, SVG) */
  const ORNAMENTOS = {
    rombos: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 20"><g fill="#222"><path d="M20 10l6-6 6 6-6 6z"/><path d="M54 10l6-7 6 7-6 7z"/><path d="M88 10l6-6 6 6-6 6z"/></g></svg>',
    filete: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 20"><g fill="none" stroke="#222" stroke-width="1.6" stroke-linecap="round"><path d="M8 10h36c6 0 8-6 13-6s5 6 3 7"/><path d="M112 10H76c-6 0-8 6-13 6s-5-6-3-7"/></g><circle cx="60" cy="10" r="2.6" fill="#222"/></svg>',
    estrellas: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 20"><g stroke="#222" stroke-width="1.6" stroke-linecap="round"><path d="M30 4v12M24.8 7l10.4 6M24.8 13l10.4-6"/><path d="M60 4v12M54.8 7l10.4 6M54.8 13l10.4-6"/><path d="M90 4v12M84.8 7l10.4 6M84.8 13l10.4-6"/></g></svg>',
    hoja: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 20"><g fill="#222"><path d="M60 2c7 3 9 10 0 16-9-6-7-13 0-16z"/></g><g fill="none" stroke="#222" stroke-width="1.3" stroke-linecap="round"><path d="M20 10h28M72 10h28"/></g></svg>'
  };
  const svgUrl = s => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);

  /* ---------- Formato por defecto ---------- */
  const TAMANOS = { A5: [148, 210], A4: [210, 297], Carta: [215.9, 279.4], MediaCarta: [139.7, 215.9], "6x9": [152.4, 228.6], B5: [176, 250] };
  const FORMATO_BASE = {
    tamano: "A5", ancho: 148, alto: 210, mSup: 25.4, mInf: 17.8, mInt: 19, mExt: 19,
    cuerpo: 10.5, interlinea: 1.5, sangria: 7.6, justificar: true, guiones: true,
    fCuerpo: "ebg", fTitulos: "ebg", fCapitulos: "ebg", fNotas: "ebg", fFolio: "ebg", fCapital: "ebg",
    capital: false, capLineas: 3, capSep: 1.5,
    notas: "capitulo", notasEstilo: "A",
    sep: "rombos", sepImagen: "", sepOrient: "h", sepTam: 22,
    cortesia: true, mediaPortada: true, portada: true, interior: true, indice: true, apendice: true, cortesiaFinal: true,
    numeros: "centro", folio: true, capImpar: true, papel: "blanco", multiplo: 0,
    limpiar: true, tipografia: true, hp: false, terminos: "", idiomaLibro: "es", estilo: "moderno", indiceImg: true
  };
  /* Estilo clásico de encuadernación: valores que cambia al elegirlo (el resto queda como está) */
  const ESTILO_CLASICO = {
    mSup: 12.7, mInf: 17.8, mInt: 28, mExt: 12.7,
    cuerpo: 10.5, interlinea: 1.15, sangria: 5.1, justificar: true,
    fCuerpo: "sabon", fTitulos: "sabon", fCapitulos: "sabon", fNotas: "sabon", fFolio: "sabon",
    notas: "apendice", sep: "tres", cortesia: false, mediaPortada: true, portada: true, interior: true, indice: false, apendice: true, cortesiaFinal: false,
    numeros: "centro", folio: false, capImpar: false
  };
  const romano = n => { let r = "", x = n; [[1000, "m"], [900, "cm"], [500, "d"], [400, "cd"], [100, "c"], [90, "xc"], [50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]].forEach(([v, l]) => { while (x >= v) { r += l; x -= v; } }); return r; };
  /* Líneas de la página de publicación (estilo clásico) */
  function lineasPublicacion(meta, lb, f) {
    const L = [];
    if (meta.anio) L.push(lb.pub1 + " " + meta.anio + (meta.completado && meta.completado !== meta.anio ? ". " + lb.pub2 + " " + meta.completado : ""));
    if (meta.serie) L.push(lb.serie + ": " + meta.serie);
    L.push("");
    if (meta.fandom) L.push(lb.basado + " " + meta.fandom);
    if (meta.relaciones) L.push(lb.relacion + ": " + meta.relaciones);
    if (meta.clasificacion) L.push(lb.clasif + ": " + meta.clasificacion);
    const st = [[lb.palabras, meta.palabrasOrig], [lb.visitas, meta.visitas], [lb.kudos, meta.kudos]].filter(([, v]) => v).map(([k, v]) => k + ": " + v);
    if (st.length) L.push(st.join(" · "));
    L.push("");
    if (meta.enlace) L.push(meta.enlace);
    if (meta.maquetado) L.push(lb.maquetado + " " + meta.maquetado);
    if (meta.encuadernado) L.push(lb.encuadernado + " " + meta.encuadernado);
    L.push("", lb.personal);
    while (L.length && !L[0]) L.shift();
    return L.filter((x, i) => x || (i > 0 && L[i - 1]));
  }

  /* ---------- HTML de párrafos ---------- */
  function runsHTML(runs) {
    return runs.map(r => { let h = esc(r.t).replace(/\uE010(\d+)\uE011/g, '<sup class="mq-fn-ref">$1</sup>'); if (r.i) h = "<i>" + h + "</i>"; if (r.b) h = "<b>" + h + "</b>"; return h; }).join("");
  }
  function tokens(runs) { // palabras con su estilo
    const out = [];
    for (const r of runs) for (const w of r.t.split(/(?<=\s)/)) if (w) out.push({ t: w, i: r.i, b: r.b });
    return out;
  }
  function tokHTML(tk, a, b) {
    const runs = []; for (let k = a; k < b; k++) { const x = tk[k], u = runs[runs.length - 1]; if (u && u.i === x.i && u.b === x.b) u.t += x.t; else runs.push({ t: x.t, i: x.i, b: x.b }); }
    if (runs.length) runs[runs.length - 1].t = runs[runs.length - 1].t.replace(/\s+$/, "");
    return runsHTML(runs);
  }

  /* ---------- Variables CSS del libro ---------- */
  function estiloLibro(f) {
    const v = {
      "--w": f.ancho + "mm", "--h": f.alto + "mm", "--ms": f.mSup + "mm", "--mi": f.mInf + "mm", "--mint": f.mInt + "mm", "--mext": f.mExt + "mm",
      "--tam": f.cuerpo + "pt", "--il": f.interlinea, "--sangria": f.sangria + "mm",
      "--f-cuerpo": fuente(f.fCuerpo).css, "--f-tit": fuente(f.fTitulos).css, "--f-cap": fuente(f.fCapitulos).css, "--f-notas": fuente(f.fNotas).css,
      "--f-folio": fuente(f.fFolio).css, "--f-capital": fuente(f.fCapital).css,
      "--cap-tam": (f.capLineas * f.interlinea * 0.86) + "em", "--cap-sep": f.capSep + "mm",
      "--sep-ancho": (f.sepOrient === "v" ? "auto" : f.sepTam + "mm"), "--sep-alto": (f.sepOrient === "v" ? f.sepTam + "mm" : "auto"),
      "--alineado": f.justificar ? "justify" : "left", "--guiones": f.guiones ? "auto" : "manual"
    };
    return Object.entries(v).map(([k, x]) => k + ":" + String(x).replace(/"/g, "'")).join(";");
  }
  const claseLibro = f => "mq-libro" + (f.papel === "crema" ? " mq-crema" : "") + (f.estilo === "clasico" ? " mq-clasico" : "");

  function separadorHTML(f) {
    if (f.sep === "asteriscos") return '<p class="mq-sep">*&#8195;*&#8195;*</p>';
    if (f.sep === "tres") return '<p class="mq-sep">***</p>';
    const src = f.sep === "imagen" && f.sepImagen ? f.sepImagen : svgUrl(ORNAMENTOS[f.sep] || ORNAMENTOS.rombos);
    return '<p class="mq-sep"><img src="' + src + '" alt=""></p>';
  }

  /* ---------- Armado ---------- */
  async function paginar(libro, f, op) {
    op = op || {};
    const lb = LB[f.idiomaLibro] || LB.es, meta = libro.meta || {};
    const host = document.createElement("div");
    host.className = claseLibro(f); host.setAttribute("style", estiloLibro(f) + ";position:absolute;left:-10000px;top:0;visibility:hidden;contain:layout style");
    host.setAttribute("aria-hidden", "true");
    host.innerHTML = '<div class="mq-pagina recto"><div class="mq-cont mq-texto" id="mq-medidor"></div></div>';
    document.body.appendChild(host);
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    const caja = host.querySelector("#mq-medidor");
    const desborda = () => caja.scrollHeight > caja.clientHeight + 0.5;
    const paginas = []; let actual = [];
    let tipoActual = "cuerpo", cabActual = true, centrarActual = false;
    const cl = f.estilo === "clasico";
    const cerrar = (forzar) => {
      const fn = caja.querySelector(".mq-fns");
      if (actual.length || forzar || fn) paginas.push({ html: actual.join("") + (fn ? fn.outerHTML : ""), tipo: tipoActual, cab: cabActual, centrar: centrarActual, pie: !!fn });
      actual = []; caja.innerHTML = ""; caja.classList.remove("mq-con-pie"); cabActual = true;
    };
    const blanca = () => paginas.push({ html: "", tipo: "blanco", cab: false });
    const aRecto = () => { if (paginas.length % 2 === 1) blanca(); };
    let ultimoRespiro = performance.now(), hechos = 0, totalBloques = libro.capitulos.reduce((s, c) => s + c.bloques.length, 0) || 1;
    const respirar = async () => { if (performance.now() - ultimoRespiro > 40) { if (op.progreso) op.progreso(Math.min(0.99, hechos / totalBloques)); await new Promise(r => setTimeout(r, 0)); ultimoRespiro = performance.now(); if (op.cancelado && op.cancelado()) throw new Error("cancelado"); } };

    // Las notas al pie de la página van en .mq-fns, siempre al final de la caja
    const meter = html => { const fn = caja.querySelector(".mq-fns"); if (fn) { fn.insertAdjacentHTML("beforebegin", html); return fn.previousElementSibling; } caja.insertAdjacentHTML("beforeend", html); return caja.lastElementChild; };
    function agregar(html) {
      const el = meter(html);
      if (!desborda()) { actual.push(html); return true; }
      el.remove();
      return false;
    }
    function ponerPie(html) { // nota al pie en la página actual; false si no cabe
      let fn = caja.querySelector(".mq-fns"), nuevo = false;
      if (!fn) { caja.insertAdjacentHTML("beforeend", '<div class="mq-fns"></div>'); fn = caja.lastElementChild; caja.classList.add("mq-con-pie"); nuevo = true; }
      fn.insertAdjacentHTML("beforeend", html); const el = fn.lastElementChild;
      if (!desborda()) return true;
      el.remove(); if (nuevo) { fn.remove(); caja.classList.remove("mq-con-pie"); }
      return false;
    }
    const pieHTML = (n, partes) => partes.map(([et, lista], k) => lista.map((r, j) => '<p class="mq-fn-p">' + (k === 0 && j === 0 ? '<sup class="mq-fn-n">' + n + "</sup> " : "") + (j === 0 && et ? "<i>" + esc(et) + ".</i> " : "") + runsHTML(r) + "</p>").join("")).join("");
    function agregarFijo(html) { // bloque no divisible
      if (agregar(html)) return;
      if (!actual.length) { actual.push(html); cerrar(); return; } // no cabe ni en página vacía
      cerrar(); if (!agregar(html)) { actual.push(html); cerrar(); }
    }
    function agregarParrafo(runs, clase) {
      const html = '<p class="' + clase + '">' + runsHTML(runs) + "</p>";
      if (agregar(html)) return;
      const tk = tokens(runs);
      let resto = 0, cls = clase;
      while (resto < tk.length) {
        const completo = '<p class="' + cls + '">' + tokHTML(tk, resto, tk.length) + "</p>";
        if (agregar(completo)) return;
        // búsqueda binaria de cuántas palabras caben
        let lo = 0, hi = tk.length - resto, mejor = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1; if (mid === 0) { lo = 1; continue; }
          const el = meter('<p class="' + cls + ' mq-partido">' + tokHTML(tk, resto, resto + mid) + "</p>");
          const ok = !desborda(); el.remove();
          if (ok) { mejor = mid; lo = mid + 1; } else hi = mid - 1;
        }
        if (mejor === 0) { if (!actual.length) { actual.push(completo); cerrar(); return; } cerrar(); continue; }
        actual.push('<p class="' + cls + ' mq-partido">' + tokHTML(tk, resto, resto + mejor) + "</p>");
        resto += mejor; cerrar();
        cls = cls.replace(/\bmq-capital\b/, "") + " mq-sigue";
      }
    }
    function pagUnica(html, tipo) { // página de portada: contenido centrado, sin cabecera ni número
      paginas.push({ html, tipo: tipo || "front", cab: false, fija: true });
    }
    const notaBloques = (lista, titulo) => {
      if (!lista || !lista.length) return;
      if (f.notasEstilo === "B") {
        agregarFijo('<div class="mq-nota-linea mq-nb"></div>');
        agregarFijo('<p class="mq-nota-b mq-nota-et">' + esc(titulo || lb.notaAutor) + "</p>");
        lista.forEach(r => agregarParrafo(r, "mq-nota-b"));
        agregarFijo('<div class="mq-nota-linea mq-nb"></div>');
      } else {
        agregarFijo('<div class="mq-nota-linea"></div>');
        lista.forEach(r => agregarParrafo(r, "mq-nota-a"));
        agregarFijo('<div class="mq-nota-linea"></div>');
      }
    };

    try {
      /* Páginas preliminares */
      const conTitulo = libro.capitulos.filter(c => c.titulo || c.etiqueta);
      const enCap = ["capitulo", "final", "pie"].includes(f.notas);
      const hayImgs = f.indiceImg && libro.capitulos.some(c => c.bloques.some(b => b.t === "img" && (libro.imagenes || {})[b.id] && libro.imagenes[b.id].titulo));
      const indiceImagenes = () => {
        if (!hayImgs) return;
        aRecto(); tipoActual = "toc"; cabActual = false;
        agregarFijo('<div class="' + (cl ? "mq-c-cap" : "mq-toc-tit") + '">' + esc(lb.indiceImg) + "</div>");
        let n = 0; libro.capitulos.forEach(c => c.bloques.forEach(b => { if (b.t !== "img") return; const im = (libro.imagenes || {})[b.id]; if (!im) return; n++; if (im.titulo) agregarFijo('<p class="mq-toc"><span class="mq-toc-n">' + esc(lb.figura + " " + n + ". " + im.titulo) + '</span><span class="mq-toc-p">{{F' + n + "}}</span></p>"); }));
        cerrar();
      };
      const hayApendice = f.apendice && f.notas === "apendice" && (libro.capitulos.some(c => c.notasIni.length || c.notasFin.length || c.resumen.length) || meta.notasObra);
      if (cl) {
        // Estilo clásico: anteportada, portada, publicación, cita; el capítulo 1 empieza en página impar
        if (f.cortesia) { blanca(); blanca(); }
        if (f.mediaPortada) { aRecto(); pagUnica('<div class="mq-c-media">' + esc(meta.titulo || "") + "</div>"); }
        if (f.portada) { aRecto(); pagUnica('<div class="mq-c-portada"><div class="mq-c-tit">' + esc(meta.titulo || "") + "</div>" + (meta.subtitulo ? '<div class="mq-c-subt">' + esc(meta.subtitulo) + "</div>" : "") + '<div class="mq-c-aut">' + esc(meta.autor || "") + "</div></div>"); }
        if (f.interior) {
          if (paginas.length % 2 === 0) blanca(); // la publicación va al dorso de la portada
          tipoActual = "front"; cabActual = false; centrarActual = true;
          lineasPublicacion(meta, lb, f).forEach(l => agregarFijo(l ? '<p class="mq-c-pub">' + esc(l) + "</p>" : '<p class="mq-c-pub">&nbsp;</p>'));
          if (meta.resumen) { agregarFijo('<p class="mq-c-pub">&nbsp;</p>'); agregarFijo('<p class="mq-c-pub">***</p>'); agregarFijo('<p class="mq-c-pub">&nbsp;</p>'); String(meta.resumen).split(/\n\n+/).forEach(x => agregarParrafo([{ t: x, i: false, b: false }], "mq-c-pub")); }
          cerrar(); centrarActual = false;
        }
        if (meta.notasObra && enCap && f.interior) { aRecto(); tipoActual = "front"; cabActual = false; agregarFijo('<p class="mq-c-ap-tit">' + esc(lb.notasObra) + "</p>"); String(meta.notasObra).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-c-ap-p")); cerrar(); }
        if (meta.cita) { aRecto(); pagUnica('<div class="mq-c-cita">' + String(meta.cita).split(/\n+/).map(esc).join("<br>") + "</div>"); }
      } else {
      if (f.cortesia) { blanca(); blanca(); }
      if (f.mediaPortada) { aRecto(); pagUnica('<div class="mq-media">' + esc(meta.titulo || "") + "</div>"); }
      if (f.portada) {
        aRecto();
        pagUnica('<div class="mq-portada"><div class="mq-p-tit">' + esc(meta.titulo || "") + "</div>" + (meta.subtitulo ? '<div class="mq-p-sub">' + esc(meta.subtitulo) + "</div>" : "") +
          '<div class="mq-p-aut">' + esc(meta.autor || "") + "</div>" + (meta.anio ? '<div class="mq-p-anio">' + esc(meta.anio) + "</div>" : "") + "</div>");
      }
      if (f.interior) {
        const campos = [["fandom", lb.fandom], ["relaciones", lb.relaciones], ["personajes", lb.personajes]].filter(([k]) => meta[k]);
        const hay = campos.length || meta.resumen || meta.enlace || (meta.notasObra && enCap);
        if (hay) {
          aRecto(); tipoActual = "front"; cabActual = false;
          agregarFijo('<div class="mq-int-tit">' + esc(meta.titulo || "") + "</div>");
          campos.forEach(([k, et]) => agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(et) + "</span><br>" + esc(meta[k]) + "</p>"));
          if (meta.resumen) { agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(lb.resumen) + "</span></p>"); String(meta.resumen).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-int-p")); }
          if (meta.notasObra && enCap) { agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(lb.notasObra) + "</span></p>"); String(meta.notasObra).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-int-p")); }
          if (meta.enlace) agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(lb.enlace) + '</span><br><span class="mq-url">' + esc(meta.enlace) + "</span></p>");
          cerrar();
        }
      }
      if (f.indice && (conTitulo.length > 1 || hayApendice)) {
        aRecto(); tipoActual = "toc"; cabActual = false;
        agregarFijo('<div class="mq-toc-tit">' + esc(lb.indice) + "</div>");
        libro.capitulos.forEach((c, i) => { if (c.titulo || c.etiqueta) agregarFijo('<p class="mq-toc"><span class="mq-toc-n">' + esc([c.etiqueta, c.titulo].filter(Boolean).join(". ")) + '</span><span class="mq-toc-p">{{P' + i + "}}</span></p>"); });
        if (hayApendice) agregarFijo('<p class="mq-toc"><span class="mq-toc-n">' + esc(lb.notas) + '</span><span class="mq-toc-p">{{PA}}</span></p>');
        cerrar();
      }
      }
      indiceImagenes();

      /* Capítulos */
      const inicio = [];
      tipoActual = "cuerpo";
      const imgs = libro.imagenes || {}, figuras = []; let nPieTotal = 0;
      const txtW = f.ancho - f.mInt - f.mExt, txtH = f.alto - f.mSup - f.mInf;
      const figuraHTML = (b, n) => {
        const im = imgs[b.id]; if (!im) return "";
        const ratio = (im.h || 1) / (im.w || 1); let w = txtW * Math.min(100, Math.max(10, im.ancho || 100)) / 100, h = w * ratio;
        const maxH = txtH * (im.titulo ? 0.8 : 0.88); if (h > maxH) { h = maxH; w = h / ratio; }
        return '<figure class="mq-fig"><img alt="' + esc(im.desc || im.titulo || "") + '" src="' + im.src + '" style="width:' + w.toFixed(2) + "mm;height:" + h.toFixed(2) + 'mm">' + (im.titulo ? "<figcaption>" + esc(lb.figura + " " + n + ". " + im.titulo) + "</figcaption>" : "") + "</figure>";
      };
      for (let ci = 0; ci < libro.capitulos.length; ci++) {
        const c = libro.capitulos[ci];
        if (actual.length) cerrar();
        if (f.capImpar || (cl && ci === 0)) aRecto();
        inicio[ci] = paginas.length; cabActual = false;
        // Notas al pie: resumen y notas iniciales llaman desde el título; las finales, desde el último párrafo
        const alPie = f.notas === "pie", hayIni = c.resumen.length || c.notasIni.length;
        let nPie = nPieTotal, marcaCab = "", iniFuera = false;
        if (alPie && hayIni) {
          const fn = pieHTML(++nPie, [[c.resumen.length ? lb.resumen : "", c.resumen], [c.notasIni.length ? lb.notas : "", c.notasIni]].filter(([, l]) => l.length));
          if (ponerPie(fn)) marcaCab = '<sup class="mq-fn-ref">' + nPie + "</sup>"; else { iniFuera = true; nPie--; }
        }
        const cabHTML = cl ? '<div class="mq-c-cap">' + (esc([c.etiqueta, c.titulo].filter(Boolean).join(": ")) || "&nbsp;") + marcaCab + "</div>"
          : (c.titulo || c.etiqueta) ? '<div class="mq-cap-cab">' + (c.etiqueta ? '<div class="mq-cap-et">' + esc(c.etiqueta) + (c.titulo ? "" : marcaCab) + "</div>" : "") + (c.titulo ? '<div class="mq-cap-tit">' + esc(c.titulo) + marcaCab + "</div>" : "") + "</div>"
          : '<div class="mq-cap-cab mq-sin-tit">' + marcaCab + "</div>";
        if (marcaCab && !agregar(cabHTML)) { caja.innerHTML = ""; caja.classList.remove("mq-con-pie"); marcaCab = ""; iniFuera = true; nPie--; agregarFijo(cabHTML.replace(/<sup class="mq-fn-ref">\d+<\/sup>/, "")); }
        else if (!marcaCab) agregarFijo(cabHTML);
        if (f.notas === "capitulo" || iniFuera) { if (c.resumen.length) notaBloques(c.resumen, lb.resumen); if (c.notasIni.length) notaBloques(c.notasIni); }
        let primero = true, finFuera = alPie && c.notasFin.length > 0;
        const ultimoP = alPie && c.notasFin.length ? [...c.bloques].reverse().find(x => x.t === "p") : null;
        for (const b of c.bloques) {
          if (b.t === "sep") { agregarFijo(separadorHTML(f)); primero = true; }
          else if (b.t === "img") {
            const n = figuras.length + 1, h = figuraHTML(b, n);
            if (h) { agregarFijo(h); const im = imgs[b.id]; figuras.push({ n, titulo: im.titulo || "", pag: actual.length ? paginas.length : paginas.length - 1 }); }
            primero = true;
          } else {
            let runs = b.runs;
            if (b === ultimoP) {
              const fn = pieHTML(nPie + 1, [["", c.notasFin]]);
              let ok = ponerPie(fn); if (!ok && actual.length) { cerrar(); ok = ponerPie(fn); }
              if (ok) { nPie++; finFuera = false; runs = [{ t: "\uE010" + nPie + "\uE011", i: false, b: false }].concat(runs); }
            }
            agregarParrafo(runs, primero ? ("mq-pp" + (f.capital && b === c.bloques.find(x => x.t === "p") ? " mq-capital" : "")) : "mq-p"); primero = false;
          }
          hechos++; await respirar();
        }
        if (f.notas === "final") { if (c.resumen.length) notaBloques(c.resumen, lb.resumen); if (c.notasIni.length) notaBloques(c.notasIni); }
        if ((f.notas === "capitulo" || f.notas === "final" || finFuera) && c.notasFin.length) notaBloques(c.notasFin);
        nPieTotal = nPie;
        cerrar();
      }
      /* Apéndice de notas */
      let inicioAp = -1, inicioApTit = -1;
      if (hayApendice && cl) {
        aRecto(); inicioApTit = paginas.length; pagUnica('<div class="mq-c-media">' + esc(lb.apendice) + "</div>"); blanca();
        inicioAp = paginas.length; cabActual = false;
        agregarFijo('<div class="mq-c-cap">' + esc(lb.notasAutor) + "</div>"); agregarFijo('<p class="mq-c-sub">' + esc(lb.coleccion) + "</p>");
        if (meta.notasObra) { agregarFijo('<p class="mq-c-ap-tit">' + esc(lb.notasObra) + "</p>"); String(meta.notasObra).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-c-ap-p")); }
        libro.capitulos.forEach(c => {
          if (!(c.notasIni.length || c.notasFin.length || c.resumen.length)) return;
          agregarFijo('<p class="mq-c-ap-tit">' + esc([c.etiqueta, c.titulo].filter(Boolean).join(": ")) + "</p>");
          [[c.resumen, lb.resumen], [c.notasIni, lb.notasIniC], [c.notasFin, lb.notasFinC]].forEach(([l, et]) => { if (!l.length) return; agregarFijo('<p class="mq-c-ap-sub">' + esc(et) + "</p>"); l.forEach(r => agregarParrafo(r, "mq-c-ap-p")); });
        });
        cerrar();
      } else if (hayApendice) {
        if (f.capImpar) aRecto();
        inicioAp = paginas.length; cabActual = false;
        agregarFijo('<div class="mq-cap-cab"><div class="mq-cap-tit">' + esc(lb.notas) + "</div></div>");
        if (meta.notasObra) { agregarFijo('<p class="mq-ap-tit">' + esc(lb.notasObra) + "</p>"); String(meta.notasObra).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-ap-p")); }
        libro.capitulos.forEach(c => {
          if (!(c.notasIni.length || c.notasFin.length || c.resumen.length)) return;
          agregarFijo('<p class="mq-ap-tit">' + esc([c.etiqueta, c.titulo].filter(Boolean).join(". ")) + "</p>");
          if (c.resumen.length) { agregarFijo('<p class="mq-ap-sub">' + esc(lb.resumen) + "</p>"); c.resumen.forEach(r => agregarParrafo(r, "mq-ap-p")); }
          if (c.notasIni.length) { agregarFijo('<p class="mq-ap-sub">' + esc(lb.inicio) + "</p>"); c.notasIni.forEach(r => agregarParrafo(r, "mq-ap-p")); }
          if (c.notasFin.length) { agregarFijo('<p class="mq-ap-sub">' + esc(lb.fin) + "</p>"); c.notasFin.forEach(r => agregarParrafo(r, "mq-ap-p")); }
        });
        cerrar();
      }
      if (f.cortesiaFinal) { if (paginas.length % 2 === 1) blanca(); blanca(); blanca(); }
      if (cl && paginas.length % 2 === 1) blanca();
      const relleno = +f.multiplo || 0;
      if (relleno > 1) while (paginas.length % relleno) blanca();

      /* Números del índice */
      const num = i => cl ? (inicioAp >= 0 && i >= inicioAp ? romano(i - inicioAp + 1) : String(i - (inicio[0] || 0) + 1)) : String(i + 1);
      if (cl) paginas.forEach((p, i) => { if (i >= (inicio[0] || 0) && i !== inicioApTit) p.num = num(i); });
      paginas.forEach(p => { if (p.tipo === "toc") p.html = p.html.replace(/\{\{P(\d+)\}\}/g, (m, i) => inicio[+i] != null ? num(inicio[+i]) : "").replace("{{PA}}", inicioAp >= 0 ? num(inicioAp) : "").replace(/\{\{F(\d+)\}\}/g, (m, k) => { const fg = figuras[+k - 1]; return fg ? num(fg.pag) : ""; }); });
      if (op.progreso) op.progreso(1);
      return { paginas, inicio, inicioAp, inicioApTit, total: paginas.length };
    } finally { host.remove(); }
  }

  /* ---------- Una página lista para mostrar o imprimir ---------- */
  function paginaHTML(p, idx, f, meta) {
    const n = idx + 1, recto = n % 2 === 1;
    const conNum = p.tipo === "cuerpo";
    const cab = f.folio && p.tipo === "cuerpo" && p.cab ? '<div class="mq-cab">' + esc(recto ? (meta.titulo || "") : (meta.autor || "")) + "</div>" : "";
    const pie = conNum ? '<div class="mq-pie ' + (f.numeros === "exterior" ? (recto ? "der" : "izq") : "") + '">' + (p.num || n) + "</div>" : "";
    const cuerpo = p.fija ? '<div class="mq-cont mq-fija">' + p.html + "</div>" : '<div class="mq-cont mq-texto' + (p.centrar ? " mq-centrar" : "") + '">' + p.html + "</div>";
    return '<div class="mq-pagina ' + (recto ? "recto" : "verso") + " mq-t-" + p.tipo + '" data-n="' + n + '">' + cab + cuerpo + pie + "</div>";
  }

  /* ---------- Impresión (Guardar como PDF) ---------- */
  function imprimir(res, f, meta) {
    let cont = document.getElementById("mq-print"); if (cont) cont.remove();
    cont = document.createElement("div"); cont.id = "mq-print"; cont.className = claseLibro(f); cont.setAttribute("style", estiloLibro(f));
    cont.innerHTML = res.paginas.map((p, i) => paginaHTML(p, i, f, meta)).join("");
    document.body.appendChild(cont);
    let st = document.getElementById("mq-print-css"); if (!st) { st = document.createElement("style"); st.id = "mq-print-css"; document.head.appendChild(st); }
    st.textContent = "@page{size:" + f.ancho + "mm " + f.alto + "mm;margin:0}";
    document.documentElement.classList.add("mq-imprimiendo");
    const fin = () => { document.documentElement.classList.remove("mq-imprimiendo"); cont.remove(); window.removeEventListener("afterprint", fin); };
    window.addEventListener("afterprint", fin);
    const listo = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    return listo.then(() => new Promise(r => setTimeout(r, 120))).then(() => { window.print(); setTimeout(() => { if (document.getElementById("mq-print")) fin(); }, 1500); });
  }

  /* Estimación rápida de páginas sin armar el libro */
  function estimarPaginas(palabras, f) {
    const anchoMm = f.ancho - f.mInt - f.mExt, altoMm = f.alto - f.mSup - f.mInf, ptMm = 0.3528;
    const lineas = Math.max(1, Math.floor(altoMm / (f.cuerpo * ptMm * f.interlinea)));
    const caracteres = anchoMm / (f.cuerpo * ptMm * 0.47);
    const palPorLinea = Math.max(1, caracteres / 5.9);
    return Math.ceil(palabras / (palPorLinea * lineas * 0.93));
  }

  Object.assign(MQ, { FUENTES, fuente, LB, ORNAMENTOS, svgUrl, TAMANOS, FORMATO_BASE, ESTILO_CLASICO, romano, lineasPublicacion, paginar, paginaHTML, imprimir, estimarPaginas, estiloLibro, claseLibro, runsHTML,
    setSubidas(l) { subidas = l || []; } });
})();
