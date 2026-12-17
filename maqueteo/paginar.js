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
    es: { indice: "Índice", notas: "Notas", notaAutor: "Nota del autor:", fandom: "Fandom", relaciones: "Relaciones", personajes: "Personajes", resumen: "Resumen", enlace: "Enlace original", notasObra: "Notas de la obra", inicio: "Al inicio del capítulo", fin: "Al final del capítulo" },
    en: { indice: "Contents", notas: "Notes", notaAutor: "Author’s note:", fandom: "Fandom", relaciones: "Relationships", personajes: "Characters", resumen: "Summary", enlace: "Original link", notasObra: "Work notes", inicio: "At the beginning of the chapter", fin: "At the end of the chapter" },
    pt: { indice: "Sumário", notas: "Notas", notaAutor: "Nota do autor:", fandom: "Fandom", relaciones: "Relacionamentos", personajes: "Personagens", resumen: "Resumo", enlace: "Link original", notasObra: "Notas da obra", inicio: "No início do capítulo", fin: "No fim do capítulo" }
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
    limpiar: true, tipografia: true, hp: false, terminos: "", idiomaLibro: "es"
  };

  /* ---------- HTML de párrafos ---------- */
  function runsHTML(runs) {
    return runs.map(r => { let h = esc(r.t); if (r.i) h = "<i>" + h + "</i>"; if (r.b) h = "<b>" + h + "</b>"; return h; }).join("");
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
  const claseLibro = f => "mq-libro" + (f.papel === "crema" ? " mq-crema" : "");

  function separadorHTML(f) {
    if (f.sep === "asteriscos") return '<p class="mq-sep">*&#8195;*&#8195;*</p>';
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
    let tipoActual = "cuerpo", cabActual = true;
    const cerrar = (forzar) => { if (actual.length || forzar) paginas.push({ html: actual.join(""), tipo: tipoActual, cab: cabActual }); actual = []; caja.innerHTML = ""; cabActual = true; };
    const blanca = () => paginas.push({ html: "", tipo: "blanco", cab: false });
    const aRecto = () => { if (paginas.length % 2 === 1) blanca(); };
    let ultimoRespiro = performance.now(), hechos = 0, totalBloques = libro.capitulos.reduce((s, c) => s + c.bloques.length, 0) || 1;
    const respirar = async () => { if (performance.now() - ultimoRespiro > 40) { if (op.progreso) op.progreso(Math.min(0.99, hechos / totalBloques)); await new Promise(r => setTimeout(r, 0)); ultimoRespiro = performance.now(); if (op.cancelado && op.cancelado()) throw new Error("cancelado"); } };

    function agregar(html) {
      caja.insertAdjacentHTML("beforeend", html);
      if (!desborda()) { actual.push(html); return true; }
      caja.removeChild(caja.lastElementChild);
      return false;
    }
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
          caja.insertAdjacentHTML("beforeend", '<p class="' + cls + ' mq-partido">' + tokHTML(tk, resto, resto + mid) + "</p>");
          const ok = !desborda(); caja.removeChild(caja.lastElementChild);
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
      if (f.cortesia) { blanca(); blanca(); }
      if (f.mediaPortada) { aRecto(); pagUnica('<div class="mq-media">' + esc(meta.titulo || "") + "</div>"); }
      if (f.portada) {
        aRecto();
        pagUnica('<div class="mq-portada"><div class="mq-p-tit">' + esc(meta.titulo || "") + "</div>" + (meta.subtitulo ? '<div class="mq-p-sub">' + esc(meta.subtitulo) + "</div>" : "") +
          '<div class="mq-p-aut">' + esc(meta.autor || "") + "</div>" + (meta.anio ? '<div class="mq-p-anio">' + esc(meta.anio) + "</div>" : "") + "</div>");
      }
      if (f.interior) {
        const campos = [["fandom", lb.fandom], ["relaciones", lb.relaciones], ["personajes", lb.personajes]].filter(([k]) => meta[k]);
        const hay = campos.length || meta.resumen || meta.enlace || (meta.notasObra && f.notas === "capitulo");
        if (hay) {
          aRecto(); tipoActual = "front"; cabActual = false;
          agregarFijo('<div class="mq-int-tit">' + esc(meta.titulo || "") + "</div>");
          campos.forEach(([k, et]) => agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(et) + "</span><br>" + esc(meta[k]) + "</p>"));
          if (meta.resumen) { agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(lb.resumen) + "</span></p>"); String(meta.resumen).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-int-p")); }
          if (meta.notasObra && f.notas === "capitulo") { agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(lb.notasObra) + "</span></p>"); String(meta.notasObra).split(/\n\n+/).forEach(p => agregarParrafo([{ t: p, i: false, b: false }], "mq-int-p")); }
          if (meta.enlace) agregarFijo('<p class="mq-int"><span class="mq-int-et">' + esc(lb.enlace) + '</span><br><span class="mq-url">' + esc(meta.enlace) + "</span></p>");
          cerrar();
        }
      }
      const conTitulo = libro.capitulos.filter(c => c.titulo || c.etiqueta);
      const hayApendice = f.apendice && f.notas === "apendice" && (libro.capitulos.some(c => c.notasIni.length || c.notasFin.length || c.resumen.length) || meta.notasObra);
      if (f.indice && (conTitulo.length > 1 || hayApendice)) {
        aRecto(); tipoActual = "toc"; cabActual = false;
        agregarFijo('<div class="mq-toc-tit">' + esc(lb.indice) + "</div>");
        libro.capitulos.forEach((c, i) => { if (c.titulo || c.etiqueta) agregarFijo('<p class="mq-toc"><span class="mq-toc-n">' + esc([c.etiqueta, c.titulo].filter(Boolean).join(". ")) + '</span><span class="mq-toc-p">{{P' + i + "}}</span></p>"); });
        if (hayApendice) agregarFijo('<p class="mq-toc"><span class="mq-toc-n">' + esc(lb.notas) + '</span><span class="mq-toc-p">{{PA}}</span></p>');
        cerrar();
      }

      /* Capítulos */
      const inicio = [];
      tipoActual = "cuerpo";
      for (let ci = 0; ci < libro.capitulos.length; ci++) {
        const c = libro.capitulos[ci];
        if (actual.length) cerrar();
        if (f.capImpar) aRecto();
        inicio[ci] = paginas.length; cabActual = false;
        if (c.titulo || c.etiqueta) agregarFijo('<div class="mq-cap-cab">' + (c.etiqueta ? '<div class="mq-cap-et">' + esc(c.etiqueta) + "</div>" : "") + (c.titulo ? '<div class="mq-cap-tit">' + esc(c.titulo) + "</div>" : "") + "</div>");
        else agregarFijo('<div class="mq-cap-cab mq-sin-tit"></div>');
        if (f.notas === "capitulo") { if (c.resumen.length) notaBloques(c.resumen, lb.resumen); if (c.notasIni.length) notaBloques(c.notasIni); }
        let primero = true;
        for (const b of c.bloques) {
          if (b.t === "sep") { agregarFijo(separadorHTML(f)); primero = true; }
          else { agregarParrafo(b.runs, primero ? ("mq-pp" + (f.capital && b === c.bloques.find(x => x.t === "p") ? " mq-capital" : "")) : "mq-p"); primero = false; }
          hechos++; await respirar();
        }
        if (f.notas === "capitulo" && c.notasFin.length) notaBloques(c.notasFin);
        cerrar();
      }
      /* Apéndice de notas */
      let inicioAp = -1;
      if (hayApendice) {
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
      const relleno = +f.multiplo || 0;
      if (relleno > 1) while (paginas.length % relleno) blanca();

      /* Números del índice */
      const num = i => String(i + 1);
      paginas.forEach(p => { if (p.tipo === "toc") p.html = p.html.replace(/\{\{P(\d+)\}\}/g, (m, i) => inicio[+i] != null ? num(inicio[+i]) : "").replace("{{PA}}", inicioAp >= 0 ? num(inicioAp) : ""); });
      if (op.progreso) op.progreso(1);
      return { paginas, inicio, inicioAp, total: paginas.length };
    } finally { host.remove(); }
  }

  /* ---------- Una página lista para mostrar o imprimir ---------- */
  function paginaHTML(p, idx, f, meta) {
    const n = idx + 1, recto = n % 2 === 1;
    const conNum = p.tipo === "cuerpo";
    const cab = f.folio && p.tipo === "cuerpo" && p.cab ? '<div class="mq-cab">' + esc(recto ? (meta.titulo || "") : (meta.autor || "")) + "</div>" : "";
    const pie = conNum ? '<div class="mq-pie ' + (f.numeros === "exterior" ? (recto ? "der" : "izq") : "") + '">' + n + "</div>" : "";
    const cuerpo = p.fija ? '<div class="mq-cont mq-fija">' + p.html + "</div>" : '<div class="mq-cont mq-texto">' + p.html + "</div>";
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

  Object.assign(MQ, { FUENTES, fuente, LB, ORNAMENTOS, svgUrl, TAMANOS, FORMATO_BASE, paginar, paginaHTML, imprimir, estimarPaginas, estiloLibro, claseLibro, runsHTML,
    setSubidas(l) { subidas = l || []; } });
})();
