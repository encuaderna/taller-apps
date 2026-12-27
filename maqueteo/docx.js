/* Maqueteo Pro · Word (.docx) y ZIP generados en el navegador, sin servidor */
(function (raiz) {
  "use strict";
  const MQ = raiz.MQ || (raiz.MQ = {});

  /* ---------- ZIP (sin compresión) ---------- */
  const TABLA = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = TABLA[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  const enc = new TextEncoder();
  function zip(archivos) { // [{nombre, datos: string|Uint8Array}]
    const partes = [], central = []; let off = 0;
    const d = new Date(), hora = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), fecha = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    for (const a of archivos) {
      const nom = enc.encode(a.nombre), dat = typeof a.datos === "string" ? enc.encode(a.datos) : a.datos, crc = crc32(dat);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, hora, true); h.setUint16(12, fecha, true);
      h.setUint32(14, crc, true); h.setUint32(18, dat.length, true); h.setUint32(22, dat.length, true); h.setUint16(26, nom.length, true); h.setUint16(28, 0, true);
      partes.push(new Uint8Array(h.buffer), nom, dat);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, hora, true); c.setUint16(14, fecha, true);
      c.setUint32(16, crc, true); c.setUint32(20, dat.length, true); c.setUint32(24, dat.length, true); c.setUint16(28, nom.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), nom);
      off += 30 + nom.length + dat.length;
    }
    const tamC = central.reduce((s, x) => s + x.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, archivos.length, true); e.setUint16(10, archivos.length, true); e.setUint32(12, tamC, true); e.setUint32(16, off, true);
    return new Blob([...partes, ...central, new Uint8Array(e.buffer)], { type: "application/zip" });
  }

  /* ---------- Word ---------- */
  const x = s => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uE000-\uE003]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const tw = mm => Math.round(mm * 56.6929);
  const emu = mm => Math.round(mm * 36000);
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  const fnt = n => '<w:rFonts w:ascii="' + x(n) + '" w:hAnsi="' + x(n) + '" w:cs="' + x(n) + '" w:eastAsia="' + x(n) + '"/>';

  function docx(libro, f, extra) {
    extra = extra || {};
    const meta = libro.meta || {}, lb = MQ.LB[f.idiomaLibro] || MQ.LB.es, F = id => MQ.fuente(id).docx;
    const sz = Math.round(f.cuerpo * 2), linea = Math.round(240 * f.interlinea);
    const anchoTxt = tw(f.ancho - f.mInt - f.mExt);
    let imgId = 1;
    const run = (t, rpr) => '<w:r>' + (rpr ? "<w:rPr>" + rpr + "</w:rPr>" : "") + '<w:t xml:space="preserve">' + x(t) + "</w:t></w:r>";
    const runs = (rs, base) => rs.map(r => run(r.t, (base || "") + (r.b ? "<w:b/>" : "") + (r.i ? "<w:i/>" : ""))).join("");
    const par = (estilo, contenido, ppr) => '<w:p><w:pPr><w:pStyle w:val="' + estilo + '"/>' + (ppr || "") + "</w:pPr>" + contenido + "</w:p>";
    const texto = s => String(s || "").split(/\n\n+/).map(p => [{ t: p, i: false, b: false }]);

    /* Secciones: cada una termina con su sectPr */
    const secciones = []; let cuerpo = [];
    const tipoInicio = impar => '<w:type w:val="' + (impar ? "oddPage" : "nextPage") + '"/>';
    const refs = (tipo) => tipo === "libro"
      ? '<w:headerReference w:type="default" r:id="rHTit"/><w:headerReference w:type="even" r:id="rHAut"/><w:headerReference w:type="first" r:id="rHVac"/>' +
        '<w:footerReference w:type="default" r:id="rFImp"/><w:footerReference w:type="even" r:id="rFPar"/><w:footerReference w:type="first" r:id="rFImp"/>'
      : '<w:headerReference w:type="default" r:id="rHVac"/><w:headerReference w:type="even" r:id="rHVac"/><w:headerReference w:type="first" r:id="rHVac"/>' +
        '<w:footerReference w:type="default" r:id="rFVac"/><w:footerReference w:type="even" r:id="rFVac"/><w:footerReference w:type="first" r:id="rFVac"/>';
    const cl = f.estilo === "clasico";
    const sectPr = (tipo, impar, centrado, numPag) => "<w:sectPr>" + refs(tipo) + tipoInicio(impar) +
      '<w:pgSz w:w="' + tw(f.ancho) + '" w:h="' + tw(f.alto) + '"/>' +
      '<w:pgMar w:top="' + tw(f.mSup) + '" w:right="' + tw(f.mExt) + '" w:bottom="' + tw(f.mInf) + '" w:left="' + tw(f.mInt) + '" w:header="' + tw(f.mSup * 0.45) + '" w:footer="' + tw(f.mInf * 0.35) + '" w:gutter="0"/>' +
      (numPag || "") + (centrado ? '<w:vAlign w:val="center"/>' : "") + (tipo === "libro" ? "<w:titlePg/>" : "") + "</w:sectPr>";
    const cerrarSeccion = (tipo, impar, centrado, numPag) => { if (!cuerpo.length) cuerpo.push("<w:p/>"); secciones.push({ xml: cuerpo, sp: sectPr(tipo, impar, centrado, numPag) }); cuerpo = []; };

    const notas = lista => {
      if (!lista || !lista.length) return;
      if (f.notasEstilo === "B") { cuerpo.push(par("NotaBEtiqueta", run(lb.notaAutor))); lista.forEach(r => cuerpo.push(par("NotaB", runs(r)))); }
      else lista.forEach((r, i) => cuerpo.push(par("NotaA", runs(r), i === 0 ? '<w:pBdr><w:top w:val="dotted" w:sz="6" w:space="6" w:color="555555"/></w:pBdr>' : (i === lista.length - 1 ? '<w:pBdr><w:bottom w:val="dotted" w:sz="6" w:space="6" w:color="555555"/></w:pBdr>' : ""))));
      if (f.notasEstilo !== "B" && lista.length === 1) cuerpo[cuerpo.length - 1] = cuerpo[cuerpo.length - 1].replace('<w:pBdr><w:top w:val="dotted" w:sz="6" w:space="6" w:color="555555"/></w:pBdr>', '<w:pBdr><w:top w:val="dotted" w:sz="6" w:space="6" w:color="555555"/><w:bottom w:val="dotted" w:sz="6" w:space="6" w:color="555555"/></w:pBdr>');
    };
    const imagenSep = () => {
      if (f.sep === "tres") return run("***");
      const im = extra.sep; if (!im) return run("*\u2003*\u2003*");
      const cx = emu(im.anchoMm), cy = emu(im.altoMm), id = imgId++;
      return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="Separador ' + id + '"/>' +
        '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="' + id + '" name="separador.png"/><pic:cNvPicPr/></pic:nvPicPr>' +
        '<pic:blipFill><a:blip r:embed="rImgSep"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
    };
    const primerParrafo = (rs, capital) => {
      if (!capital || !rs.length) return par("PrimerParrafo", runs(rs));
      const primero = rs[0].t.match(/^([“"‘'«¿¡—]*\p{L})/u); if (!primero) return par("PrimerParrafo", runs(rs));
      const letra = primero[1], resto = [{ t: rs[0].t.slice(letra.length), i: rs[0].i, b: rs[0].b }].concat(rs.slice(1));
      const alto = Math.round(f.capLineas * f.cuerpo * f.interlinea * 2 * 0.86);
      return '<w:p><w:pPr><w:pStyle w:val="PrimerParrafo"/><w:framePr w:dropCap="drop" w:lines="' + f.capLineas + '" w:hSpace="' + tw(f.capSep) + '" w:wrap="around" w:vAnchor="text" w:hAnchor="text"/><w:spacing w:line="' + Math.round(f.capLineas * f.cuerpo * f.interlinea * 20) + '" w:lineRule="exact"/></w:pPr>' +
        '<w:r><w:rPr>' + fnt(F(f.fCapital)) + '<w:position w:val="0"/><w:sz w:val="' + alto + '"/><w:szCs w:val="' + alto + '"/></w:rPr><w:t>' + x(letra) + "</w:t></w:r></w:p>" + par("PrimerParrafo", runs(resto));
    };

    /* Preliminares */
    const conTitulo = libro.capitulos.filter(c => c.titulo || c.etiqueta);
    const enCap = ["capitulo", "final", "pie"].includes(f.notas), alPie = f.notas === "pie";
    const imgs = extra.imagenes || {}; let nFig = 0;
    const hayImgs = f.indiceImg && libro.capitulos.some(c => c.bloques.some(b => b.t === "img" && imgs[b.id] && imgs[b.id].titulo));
    /* Notas al pie reales de Word */
    const pies = []; let idPie = 1;
    const refPie = id => '<w:r><w:rPr><w:rStyle w:val="RefNota"/></w:rPr><w:footnoteReference w:id="' + id + '"/></w:r>';
    const nuevaNota = partes => {
      const id = idPie++, ps = [];
      partes.forEach(([et, lista], k) => lista.forEach((r, j) => ps.push('<w:p><w:pPr><w:pStyle w:val="TextoNota"/></w:pPr>' + (k === 0 && j === 0 ? '<w:r><w:rPr><w:rStyle w:val="RefNota"/></w:rPr><w:footnoteRef/></w:r>' + run(" ") : "") + (j === 0 && et ? run(et + ". ", "<w:i/>") : "") + runs(r) + "</w:p>")));
      pies.push('<w:footnote w:id="' + id + '">' + ps.join("") + "</w:footnote>"); return id;
    };
    const figura = b => {
      const im = imgs[b.id]; if (!im) return;
      nFig++; const id = imgId++, cx = emu(im.anchoMm), cy = emu(im.altoMm);
      cuerpo.push(par("Figura", '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + id + '" name="Imagen ' + id + '" descr="' + x(im.desc || im.titulo || "") + '"/>' +
        '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="' + id + '" name="' + im.archivo + '"/><pic:cNvPicPr/></pic:nvPicPr>' +
        '<pic:blipFill><a:blip r:embed="' + im.rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>'));
      if (im.titulo) cuerpo.push(par("Leyenda", run(lb.figura + " ") + '<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> SEQ Figura \\* ARABIC </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' + run(String(nFig)) + '<w:r><w:fldChar w:fldCharType="end"/></w:r>' + run(". " + im.titulo)));
    };
    const indiceImagenes = () => {
      if (!hayImgs) return;
      cuerpo.push(par(cl ? "Capitulo" : "IndiceTitulo", run(lb.indiceImg)));
      cuerpo.push('<w:p><w:pPr><w:pStyle w:val="Indice"/></w:pPr><w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\h \\z \\c "Figura" </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' +
        run(extra.avisoIndice || "") + '<w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>');
      cerrarSeccion("vacio", true);
    };
    const hayApendice = f.apendice && f.notas === "apendice" && (libro.capitulos.some(c => c.notasIni.length || c.notasFin.length || c.resumen.length) || meta.notasObra);
    if (cl) {
      if (f.cortesia) { cuerpo.push("<w:p/>"); cerrarSeccion("vacio", false); }
      if (f.mediaPortada) { cuerpo.push(par("MediaPortada", run(meta.titulo || ""))); cerrarSeccion("vacio", true, true); }
      if (f.portada) {
        cuerpo.push(par("PortadaTitulo", run(meta.titulo || "")));
        if (meta.subtitulo) cuerpo.push(par("PortadaSub", run(meta.subtitulo)));
        cuerpo.push(par("PortadaAutor", run(meta.autor || "")));
        cerrarSeccion("vacio", true, true);
      }
      if (f.interior) {
        MQ.lineasPublicacion(meta, lb, f).forEach(l => cuerpo.push(par("Publicacion", l ? run(l) : "")));
        if (meta.resumen) { cuerpo.push(par("Publicacion", "")); cuerpo.push(par("Publicacion", run("***"))); cuerpo.push(par("Publicacion", "")); texto(meta.resumen).forEach(r => cuerpo.push(par("Publicacion", runs(r)))); }
        cerrarSeccion("vacio", false, true);
      }
      if (meta.notasObra && enCap && f.interior) { cuerpo.push(par("ApendiceTitulo", run(lb.notasObra))); texto(meta.notasObra).forEach(r => cuerpo.push(par("Apendice", runs(r)))); cerrarSeccion("vacio", true); }
      if (meta.cita) { String(meta.cita).split(/\n+/).forEach(l => cuerpo.push(par("Cita", run(l)))); cerrarSeccion("vacio", true, true); }
    } else {
    if (f.cortesia) { cuerpo.push("<w:p/>"); cerrarSeccion("vacio", false); }
    if (f.mediaPortada) { cuerpo.push(par("MediaPortada", run(meta.titulo || ""))); cerrarSeccion("vacio", true, false); }
    if (f.portada) {
      cuerpo.push(par("PortadaTitulo", run(meta.titulo || "")));
      if (meta.subtitulo) cuerpo.push(par("PortadaAutor", run(meta.subtitulo, "<w:i/>")));
      cuerpo.push(par("PortadaAutor", run(meta.autor || "")));
      if (meta.anio) cuerpo.push(par("PortadaAnio", run(meta.anio)));
      cerrarSeccion("vacio", true, true);
    }
    if (f.interior) {
      const campos = [["fandom", lb.fandom], ["relaciones", lb.relaciones], ["personajes", lb.personajes]].filter(([k]) => meta[k]);
      if (campos.length || meta.resumen || meta.enlace || (meta.notasObra && enCap)) {
        cuerpo.push(par("InteriorTitulo", run(meta.titulo || "")));
        campos.forEach(([k, et]) => { cuerpo.push(par("InteriorEtiqueta", run(et))); cuerpo.push(par("Interior", run(meta[k]))); });
        if (meta.resumen) { cuerpo.push(par("InteriorEtiqueta", run(lb.resumen))); texto(meta.resumen).forEach(r => cuerpo.push(par("Interior", runs(r)))); }
        if (meta.notasObra && enCap) { cuerpo.push(par("InteriorEtiqueta", run(lb.notasObra))); texto(meta.notasObra).forEach(r => cuerpo.push(par("Interior", runs(r)))); }
        if (meta.enlace) { cuerpo.push(par("InteriorEtiqueta", run(lb.enlace))); cuerpo.push(par("Interior", run(meta.enlace))); }
        cerrarSeccion("vacio", true);
      }
    }
    if (f.indice && (conTitulo.length > 1 || hayApendice)) {
      cuerpo.push(par("IndiceTitulo", run(lb.indice)));
      cuerpo.push('<w:p><w:pPr><w:pStyle w:val="Indice"/></w:pPr><w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-1" \\h \\z </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' +
        run(extra.avisoIndice || "") + '<w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>');
      cerrarSeccion("vacio", true);
    }
    }
    indiceImagenes();
    /* Capítulos */
    libro.capitulos.forEach((c, ci) => {
      const ini = alPie && (c.resumen.length || c.notasIni.length) ? refPie(nuevaNota([[lb.resumen, c.resumen], [lb.notas, c.notasIni]].filter(([, l]) => l.length))) : "";
      if (cl) cuerpo.push(par("Capitulo", run([c.etiqueta, c.titulo].filter(Boolean).join(": ")) + ini));
      else if (c.titulo || c.etiqueta) {
        const contenido = (c.etiqueta ? run(c.etiqueta, "<w:smallCaps/>") : "") + (c.etiqueta && c.titulo ? "<w:r><w:br/></w:r>" : "") + (c.titulo ? run(c.titulo, '<w:sz w:val="' + Math.round(sz * 1.7) + '"/>') : "") + ini;
        cuerpo.push(par("Capitulo", contenido));
      } else cuerpo.push(par("Capitulo", ini));
      if (f.notas === "capitulo") { notas(c.resumen); notas(c.notasIni); }
      let primero = true, capitalHecha = false, ultimo = -1;
      for (const b of c.bloques) {
        if (b.t === "sep") { cuerpo.push(par("Separador", imagenSep())); primero = true; continue; }
        if (b.t === "img") { figura(b); primero = true; continue; }
        if (primero) { cuerpo.push(primerParrafo(b.runs, f.capital && !capitalHecha)); capitalHecha = true; primero = false; }
        else cuerpo.push(par("Normal", runs(b.runs)));
        ultimo = cuerpo.length - 1;
      }
      if (alPie && c.notasFin.length) {
        const ref = refPie(nuevaNota([["", c.notasFin]]));
        if (ultimo >= 0) cuerpo[ultimo] = cuerpo[ultimo].replace(/<\/w:p>$/, ref + "</w:p>"); else cuerpo.push(par("Normal", ref));
      }
      if (f.notas === "final") { notas(c.resumen); notas(c.notasIni); }
      if (f.notas === "capitulo" || f.notas === "final") notas(c.notasFin);
      cerrarSeccion("libro", f.capImpar || (cl && ci === 0), false, cl && ci === 0 ? '<w:pgNumType w:start="1"/>' : "");
    });
    if (hayApendice && cl) {
      cuerpo.push(par("MediaPortada", run(lb.apendice))); cerrarSeccion("vacio", true, true);
      cuerpo.push(par("Capitulo", run(lb.notasAutor))); cuerpo.push(par("Subtitulo", run(lb.coleccion)));
      if (meta.notasObra) { cuerpo.push(par("ApendiceTitulo", run(lb.notasObra))); texto(meta.notasObra).forEach(r => cuerpo.push(par("Apendice", runs(r)))); }
      libro.capitulos.forEach(c => {
        if (!(c.notasIni.length || c.notasFin.length || c.resumen.length)) return;
        cuerpo.push(par("ApendiceTitulo", run([c.etiqueta, c.titulo].filter(Boolean).join(": "))));
        [[c.resumen, lb.resumen], [c.notasIni, lb.notasIniC], [c.notasFin, lb.notasFinC]].forEach(([l, et]) => { if (l.length) { cuerpo.push(par("ApendiceSub", run(et))); l.forEach(r => cuerpo.push(par("Apendice", runs(r)))); } });
      });
      cerrarSeccion("libro", true, false, '<w:pgNumType w:fmt="lowerRoman" w:start="1"/>');
    } else if (hayApendice) {
      cuerpo.push(par("Capitulo", run(lb.notas, '<w:sz w:val="' + Math.round(sz * 1.7) + '"/>')));
      if (meta.notasObra) { cuerpo.push(par("ApendiceTitulo", run(lb.notasObra))); texto(meta.notasObra).forEach(r => cuerpo.push(par("Apendice", runs(r)))); }
      libro.capitulos.forEach(c => {
        if (!(c.notasIni.length || c.notasFin.length || c.resumen.length)) return;
        cuerpo.push(par("ApendiceTitulo", run([c.etiqueta, c.titulo].filter(Boolean).join(". "))));
        [[c.resumen, lb.resumen], [c.notasIni, lb.inicio], [c.notasFin, lb.fin]].forEach(([l, et]) => { if (l.length) { cuerpo.push(par("ApendiceSub", run(et, "<w:i/>"))); l.forEach(r => cuerpo.push(par("Apendice", runs(r)))); } });
      });
      cerrarSeccion("libro", f.capImpar);
    }
    if (f.cortesiaFinal) { cuerpo.push("<w:p/>"); cerrarSeccion("vacio", true); }

    // la última línea de cada sección va antes del párrafo con su sectPr
    const bodyXml = secciones.map((s, i) => i === secciones.length - 1 ? s.xml.join("") + s.sp : s.xml.join("") + '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/>' + s.sp + "</w:pPr></w:p>").join("");
    const document = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + NS + "><w:body>" + bodyXml + "</w:body></w:document>";

    /* Estilos */
    const alin = f.justificar ? "both" : "left";
    const est = (id, nombre, ppr, rpr, extraS) => '<w:style w:type="paragraph" w:styleId="' + id + '"' + (id === "Normal" ? ' w:default="1"' : "") + '><w:name w:val="' + nombre + '"/>' + (id !== "Normal" ? '<w:basedOn w:val="Normal"/>' : "") + (extraS || "") + "<w:pPr>" + (ppr || "") + "</w:pPr><w:rPr>" + (rpr || "") + "</w:rPr></w:style>";
    const pequeno = Math.round(sz * 0.9);
    const k = f.cuerpo / 10.5, pt = n => Math.round(n * k * 2), tp = n => Math.round(n * k * 20);
    const clasicos = cl ? {
      Capitulo: est("Capitulo", "heading 1", '<w:keepNext/><w:spacing w:before="' + tp(24) + '" w:after="' + tp(42) + '" w:line="240" w:lineRule="auto"/><w:jc w:val="center"/><w:ind w:firstLine="0"/><w:outlineLvl w:val="0"/>', fnt(F(f.fCapitulos)) + '<w:b/><w:sz w:val="' + pt(24) + '"/><w:szCs w:val="' + pt(24) + '"/>', '<w:next w:val="PrimerParrafo"/><w:qFormat/>'),
      MediaPortada: est("MediaPortada", "Media portada", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:line="240" w:lineRule="auto"/>', fnt(F(f.fTitulos)) + '<w:b/><w:sz w:val="' + pt(28) + '"/>'),
      PortadaTitulo: est("PortadaTitulo", "heading 2", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="' + tp(48) + '" w:after="' + tp(18) + '" w:line="240" w:lineRule="auto"/>', fnt(F(f.fTitulos)) + '<w:b/><w:sz w:val="' + pt(48) + '"/>'),
      PortadaAutor: est("PortadaAutor", "heading 3", '<w:jc w:val="center"/><w:ind w:firstLine="0"/>', fnt(F(f.fTitulos)) + '<w:b/><w:sz w:val="' + pt(22) + '"/>'),
      ApendiceTitulo: est("ApendiceTitulo", "heading 4", '<w:keepNext/><w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="' + tp(30) + '" w:after="0"/>', fnt(F(f.fCapitulos)) + '<w:b/><w:sz w:val="' + pt(12) + '"/>'),
      ApendiceSub: est("ApendiceSub", "heading 5", '<w:keepNext/><w:jc w:val="left"/><w:ind w:firstLine="0"/><w:spacing w:before="' + tp(12) + '"/>', '<w:b/><w:i/>'),
      Apendice: est("Apendice", "Apéndice", '')
    } : {};
    const estC = (id, ...a) => clasicos[id] || est(id, ...a);
    const stylesExtra = cl ? est("PortadaSub", "Portada subtítulo", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:after="' + tp(18) + '"/>', fnt(F(f.fTitulos)) + '<w:i/><w:sz w:val="' + pt(15) + '"/>') +
      est("Publicacion", "Subtitle", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/>', '<w:sz w:val="' + pt(9) + '"/>') +
      est("Subtitulo", "Subtítulo", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:after="' + tp(12) + '" w:line="240" w:lineRule="auto"/>', '<w:sz w:val="' + pt(9) + '"/>') +
      est("Cita", "Cita", '<w:jc w:val="center"/><w:ind w:firstLine="0"/>', '<w:i/>') : "";
    const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ' + NS + ">" + stylesExtra +
      '<w:docDefaults><w:rPrDefault><w:rPr>' + fnt(F(f.fCuerpo)) + '<w:sz w:val="' + sz + '"/><w:szCs w:val="' + sz + '"/><w:lang w:val="' + ({ es: "es-419", en: "en-US", pt: "pt-BR" }[f.idiomaLibro] || "es-419") + '"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="' + linea + '" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
      est("Normal", "Normal", '<w:jc w:val="' + alin + '"/><w:ind w:firstLine="' + tw(f.sangria) + '"/><w:widowControl/>') +
      est("PrimerParrafo", "Primer párrafo", '<w:ind w:firstLine="0"/>') +
      estC("Capitulo", "heading 1", '<w:keepNext/><w:pageBreakBefore w:val="0"/><w:spacing w:before="' + tw((f.alto - f.mSup - f.mInf) * 0.18) + '" w:after="' + Math.round(linea * 2) + '" w:line="' + Math.round(240 * 1.2) + '" w:lineRule="auto"/><w:jc w:val="center"/><w:ind w:firstLine="0"/><w:outlineLvl w:val="0"/>', fnt(F(f.fCapitulos)), '<w:next w:val="PrimerParrafo"/><w:qFormat/>') +
      est("Separador", "Separador de escena", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="' + linea + '" w:after="' + linea + '"/>') +
      est("NotaA", "Nota del autor A", '<w:jc w:val="center"/><w:ind w:left="' + tw(12.7) + '" w:right="' + tw(12.7) + '" w:firstLine="0"/><w:spacing w:before="60" w:after="60"/>', fnt(F(f.fNotas)) + '<w:i/><w:sz w:val="' + Math.round(sz * 0.905) + '"/>') +
      est("NotaBEtiqueta", "Nota del autor B etiqueta", '<w:shd w:val="clear" w:color="auto" w:fill="E6E6E6"/><w:pBdr><w:top w:val="single" w:sz="4" w:space="4" w:color="777777"/></w:pBdr><w:ind w:left="' + tw(6.35) + '" w:right="' + tw(6.35) + '" w:firstLine="0"/><w:spacing w:before="' + linea + '"/>', '<w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="18"/>') +
      est("NotaB", "Nota del autor B", '<w:shd w:val="clear" w:color="auto" w:fill="E6E6E6"/><w:pBdr><w:bottom w:val="single" w:sz="4" w:space="4" w:color="777777"/></w:pBdr><w:ind w:left="' + tw(6.35) + '" w:right="' + tw(6.35) + '" w:firstLine="0"/><w:jc w:val="both"/>', fnt(F(f.fNotas)) + '<w:sz w:val="18"/>') +
      estC("MediaPortada", "Media portada", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="' + tw((f.alto - f.mSup - f.mInf) * 0.28) + '"/>', fnt(F(f.fTitulos)) + '<w:smallCaps/><w:sz w:val="' + Math.round(sz * 1.4) + '"/>') +
      estC("PortadaTitulo", "Portada título", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:after="480" w:line="' + Math.round(240 * 1.15) + '" w:lineRule="auto"/>', fnt(F(f.fTitulos)) + '<w:sz w:val="' + Math.round(sz * 2.4) + '"/>') +
      estC("PortadaAutor", "Portada autor", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:after="240"/>', fnt(F(f.fTitulos)) + '<w:smallCaps/><w:sz w:val="' + Math.round(sz * 1.3) + '"/>') +
      est("PortadaAnio", "Portada año", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="720"/>', fnt(F(f.fTitulos))) +
      est("InteriorTitulo", "Interior título", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:after="360"/>', fnt(F(f.fTitulos)) + '<w:smallCaps/><w:sz w:val="' + Math.round(sz * 1.3) + '"/>') +
      est("InteriorEtiqueta", "Interior etiqueta", '<w:keepNext/><w:jc w:val="left"/><w:ind w:firstLine="0"/><w:spacing w:before="200"/>', '<w:smallCaps/><w:sz w:val="' + pequeno + '"/>') +
      est("Interior", "Interior", '<w:jc w:val="' + alin + '"/><w:ind w:firstLine="0"/>', '<w:sz w:val="' + pequeno + '"/>') +
      est("IndiceTitulo", "Índice título", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="' + tw((f.alto - f.mSup - f.mInf) * 0.12) + '" w:after="480"/>', fnt(F(f.fCapitulos)) + '<w:sz w:val="' + Math.round(sz * 1.5) + '"/>') +
      est("Indice", "Índice", '<w:jc w:val="left"/><w:ind w:firstLine="0"/>') +
      est("TOC1", "toc 1", '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="' + anchoTxt + '"/></w:tabs><w:jc w:val="left"/><w:ind w:firstLine="0"/><w:spacing w:after="80"/>') +
      estC("ApendiceTitulo", "Apéndice título", '<w:keepNext/><w:jc w:val="left"/><w:ind w:firstLine="0"/><w:spacing w:before="' + linea + '" w:after="60"/>', '<w:smallCaps/>') +
      estC("ApendiceSub", "Apéndice subtítulo", '<w:keepNext/><w:ind w:firstLine="0"/><w:spacing w:before="60"/>', '<w:sz w:val="' + pequeno + '"/>') +
      estC("Apendice", "Apéndice", '<w:jc w:val="' + alin + '"/><w:ind w:firstLine="0"/><w:spacing w:after="80"/>', fnt(F(f.fNotas)) + '<w:sz w:val="' + pequeno + '"/>') +
      est("TextoNota", "footnote text", '<w:jc w:val="' + alin + '"/><w:ind w:firstLine="0"/><w:spacing w:after="40" w:line="240" w:lineRule="auto"/>', fnt(F(f.fNotas)) + '<w:sz w:val="' + Math.round(sz * 0.8) + '"/>') +
      '<w:style w:type="character" w:styleId="RefNota"><w:name w:val="footnote reference"/><w:rPr><w:vertAlign w:val="superscript"/></w:rPr></w:style>' +
      est("Figura", "Imagen", '<w:keepNext/><w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:before="' + linea + '" w:after="120" w:line="240" w:lineRule="auto"/>') +
      est("Leyenda", "caption", '<w:jc w:val="center"/><w:ind w:firstLine="0"/><w:spacing w:after="' + linea + '"/>', fnt(F(f.fNotas)) + '<w:i/><w:sz w:val="' + Math.round(sz * 0.85) + '"/>') +
      est("TablaFiguras", "table of figures", '<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="' + anchoTxt + '"/></w:tabs><w:jc w:val="left"/><w:ind w:firstLine="0"/><w:spacing w:after="80"/>') +
      est("Cabecera", "Cabecera", '<w:jc w:val="center"/><w:ind w:firstLine="0"/>', fnt(F(f.fFolio)) + '<w:smallCaps/><w:spacing w:val="20"/><w:sz w:val="' + pequeno + '"/>') +
      est("Pie", "Pie", '<w:ind w:firstLine="0"/>', fnt(F(f.fFolio)) + '<w:sz w:val="' + pequeno + '"/>') +
      "</w:styles>";

    const hdr = contenido => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ' + NS + ">" + contenido + "</w:hdr>";
    const ftr = contenido => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr ' + NS + ">" + contenido + "</w:ftr>";
    const cab = t => f.folio ? par("Cabecera", run(t)) : "<w:p/>";
    const num = jc => '<w:p><w:pPr><w:pStyle w:val="Pie"/><w:jc w:val="' + jc + '"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';
    const ext = f.numeros === "exterior";
    const archivos = [
      { nombre: "[Content_Types].xml", datos: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>' +
        '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>' +
        ["hTit", "hAut", "hVac"].map(n => '<Override PartName="/word/' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>').join("") +
        ["fImp", "fPar", "fVac"].map(n => '<Override PartName="/word/' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>').join("") +
        (pies.length ? '<Override PartName="/word/footnotes.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml"/>' : "") + '<Default Extension="jpeg" ContentType="image/jpeg"/>' +
        '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>' },
      { nombre: "_rels/.rels", datos: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>' },
      { nombre: "docProps/core.xml", datos: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>' + x(meta.titulo) + "</dc:title><dc:creator>" + x(meta.autor) + "</dc:creator></cp:coreProperties>" },
      { nombre: "word/document.xml", datos: document },
      { nombre: "word/styles.xml", datos: styles },
      { nombre: "word/settings.xml", datos: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings ' + NS + '><w:mirrorMargins/><w:evenAndOddHeaders/>' + (f.guiones ? "<w:autoHyphenation/>" : "") + (extra.actualizarCampos !== false ? '<w:updateFields w:val="true"/>' : "") + '<w:defaultTabStop w:val="708"/><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>' },
      { nombre: "word/_rels/document.xml.rels", datos: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rSettings" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>' +
        [["rHTit", "hTit"], ["rHAut", "hAut"], ["rHVac", "hVac"]].map(([i, n]) => '<Relationship Id="' + i + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="' + n + '.xml"/>').join("") +
        [["rFImp", "fImp"], ["rFPar", "fPar"], ["rFVac", "fVac"]].map(([i, n]) => '<Relationship Id="' + i + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="' + n + '.xml"/>').join("") +
        (pies.length ? '<Relationship Id="rPies" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes" Target="footnotes.xml"/>' : "") +
        Object.values(imgs).map(im => '<Relationship Id="' + im.rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/' + im.archivo + '"/>').join("") +
        (extra.sep ? '<Relationship Id="rImgSep" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/separador.png"/>' : "") + "</Relationships>" },
      { nombre: "word/hTit.xml", datos: hdr(cab(meta.titulo || "")) },
      { nombre: "word/hAut.xml", datos: hdr(cab(meta.autor || "")) },
      { nombre: "word/hVac.xml", datos: hdr("<w:p/>") },
      { nombre: "word/fImp.xml", datos: ftr(num(ext ? "right" : "center")) },
      { nombre: "word/fPar.xml", datos: ftr(num(ext ? "left" : "center")) },
      { nombre: "word/fVac.xml", datos: ftr("<w:p/>") }
    ];
    if (extra.sep) archivos.push({ nombre: "word/media/separador.png", datos: extra.sep.png });
    Object.values(imgs).forEach(im => archivos.push({ nombre: "word/media/" + im.archivo, datos: im.bytes }));
    if (pies.length) archivos.push({ nombre: "word/footnotes.xml", datos: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:footnotes ' + NS + '><w:footnote w:type="separator" w:id="-1"><w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:separator/></w:r></w:p></w:footnote><w:footnote w:type="continuationSeparator" w:id="0"><w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:continuationSeparator/></w:r></w:p></w:footnote>' + pies.join("") + "</w:footnotes>" });
    const b = zip(archivos);
    return new Blob([b], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }

  Object.assign(MQ, { zip, docx, crc32 });
  if (typeof module !== "undefined" && module.exports) module.exports = MQ;
})(typeof window !== "undefined" ? window : globalThis);
