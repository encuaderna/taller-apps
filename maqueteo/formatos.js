/* Maqueteo Pro · formatos para leer en pantalla: EPUB 3, HTML de un archivo, texto y Markdown. Todo se arma en el navegador. */
(function () {
  "use strict";
  const MQ = window.MQ;
  const xe = s => String(s == null ? "" : s).replace(/[\uE000-\uF8FF]/g, "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const limpio = s => String(s == null ? "" : s).replace(/\uE010\d+\uE011/g, "").replace(/[\uE000-\uF8FF]/g, "");
  const runsX = runs => (runs || []).map(r => { let h = xe(limpio(r.t)); if (r.i) h = "<i>" + h + "</i>"; if (r.b) h = "<b>" + h + "</b>"; return h; }).join("");
  const runsMD = runs => (runs || []).map(r => { let s = limpio(r.t).replace(/([*_\\`#])/g, "\\$1"); const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); if (!m[2]) return s; let x = m[2]; if (r.i) x = "*" + x + "*"; if (r.b) x = "**" + x + "**"; return m[1] + x + m[3]; }).join("");
  const runsTXT = runs => (runs || []).map(r => limpio(r.t)).join("");
  const titCap = (c, i, lb) => [c.etiqueta, c.titulo].filter(Boolean).join(": ") || ((lb.capitulo || "Capítulo") + " " + (i + 1));
  const uuid = () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); });
  const LANG = { es: "es", en: "en", pt: "pt-BR" };
  const datosDe = src => { const b = atob(src.split(",")[1] || ""); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };

  /* Partes comunes: notas según la opción elegida. En pantalla, notas al pie y apéndice quedan al final de cada capítulo o en un apéndice. */
  function notasDe(c, f) { return f.notas === "omitir" ? { ini: [], fin: [] } : { ini: (c.resumen || []).concat(c.notasIni || []), fin: c.notasFin || [] }; }
  const conApendice = f => f.notas === "apendice";

  function capXHTML(c, i, lib, f, lb, figs) {
    const n = notasDe(c, f), ap = conApendice(f);
    let h = '<section epub:type="chapter" id="cap' + (i + 1) + '"><h2>' + xe(titCap(c, i, lb)) + "</h2>";
    if (!ap && n.ini.length) h += '<aside class="nota" epub:type="note"><p class="nota-t">' + xe(lb.notas) + "</p>" + n.ini.map(r => "<p>" + runsX(r) + "</p>").join("") + "</aside>";
    let primero = true;
    for (const b of c.bloques) {
      if (b.t === "sep") { h += '<hr class="sep"/>'; primero = true; }
      else if (b.t === "img") { const im = (lib.imagenes || {})[b.id]; if (im) { figs.push(b.id); h += '<figure><img src="../img/img-' + xe(b.id) + '.jpeg" alt="' + xe(im.desc || im.titulo || "") + '"/>' + (im.titulo ? "<figcaption>" + xe(lb.figura) + " " + figs.length + ". " + xe(im.titulo) + "</figcaption>" : "") + "</figure>"; } }
      else { h += "<p" + (primero ? ' class="pp"' : "") + ">" + runsX(b.runs) + "</p>"; primero = false; }
    }
    if (!ap && n.fin.length) h += '<aside class="nota" epub:type="note"><p class="nota-t">' + xe(lb.notasFinC || lb.notas) + "</p>" + n.fin.map(r => "<p>" + runsX(r) + "</p>").join("") + "</aside>";
    return h + "</section>";
  }
  function apendiceXHTML(lib, f, lb) {
    if (!conApendice(f)) return "";
    let h = "";
    lib.capitulos.forEach((c, i) => { const n = notasDe(c, f); if (!n.ini.length && !n.fin.length) return; h += "<h3>" + xe(titCap(c, i, lb)) + "</h3>" + n.ini.concat(n.fin).map(r => "<p>" + runsX(r) + "</p>").join(""); });
    return h ? '<section epub:type="appendix" id="apendice"><h2>' + xe(lb.notasAutor || lb.apendice) + "</h2>" + h + "</section>" : "";
  }
  function portadaXHTML(meta, lb) {
    const fila = (k, et) => meta[k] ? "<p><b>" + xe(et) + ":</b> " + xe(meta[k]) + "</p>" : "";
    return '<section epub:type="titlepage" class="portada"><h1>' + xe(meta.titulo || "") + "</h1>" + (meta.subtitulo ? '<p class="subt">' + xe(meta.subtitulo) + "</p>" : "") + (meta.autor ? '<p class="autor">' + xe(meta.autor) + "</p>" : "") + "</section>" +
      ((meta.fandom || meta.relaciones || meta.personajes || meta.resumen || meta.notasObra) ? '<section class="ficha">' + fila("fandom", lb.fandom) + fila("relaciones", lb.relaciones) + fila("personajes", lb.personajes) +
        (meta.resumen ? "<h3>" + xe(lb.resumen) + "</h3>" + String(meta.resumen).split(/\n\s*\n/).map(p => "<p>" + xe(limpio(p)) + "</p>").join("") : "") +
        (meta.notasObra ? "<h3>" + xe(lb.notasObra) + "</h3>" + String(meta.notasObra).split(/\n\s*\n/).map(p => "<p>" + xe(limpio(p)) + "</p>").join("") : "") + "</section>" : "") +
      (meta.cita ? '<section class="cita"><p>' + xe(meta.cita) + "</p></section>" : "");
  }
  const CSS = "body{font-family:serif;line-height:1.5;margin:0 5%}h1,h2,h3{text-align:center;line-height:1.2;font-weight:700}h1{margin-top:30%;font-size:2em}h2{margin:2.5em 0 1.5em;font-size:1.4em;page-break-before:always;break-before:page}" +
    "p{margin:0;text-indent:1.5em;text-align:justify}p.pp,.nota p,.ficha p,.portada p,.cita p{text-indent:0}.portada{text-align:center}.portada .subt{font-style:italic;margin-top:1em}.portada .autor{margin-top:2em;font-size:1.2em}" +
    "hr.sep{border:0;text-align:center;margin:1.2em 0}hr.sep:after{content:\"* * *\"}.nota{margin:1.2em 0;padding:.6em .8em;border-left:3px solid #999;font-size:.92em}.nota-t{font-weight:700}" +
    "figure{margin:1.2em 0;text-align:center;page-break-inside:avoid}figure img{max-width:100%;max-height:90vh}figcaption{font-size:.9em;font-style:italic}.cita{margin-top:30%;font-style:italic;text-align:center}.ficha{margin-top:2em}nav ol{list-style:none;padding:0}nav li{margin:.3em 0}";

  function xhtml(lang, titulo, cuerpo) {
    return '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="' + lang + '" lang="' + lang + '"><head><meta charset="UTF-8"/><title>' + xe(titulo) + '</title><link rel="stylesheet" type="text/css" href="../css/libro.css"/></head><body>' + cuerpo + "</body></html>";
  }

  function epub(lib, f) {
    const lb = MQ.LB[f.idiomaLibro] || MQ.LB.es, meta = lib.meta || {}, lang = LANG[f.idiomaLibro] || "es", id = "urn:uuid:" + uuid(), tit = meta.titulo || "Libro";
    const figs = [], docs = [];
    docs.push({ id: "portada", file: "text/portada.xhtml", titulo: tit, html: xhtml(lang, tit, portadaXHTML(meta, lb)) });
    lib.capitulos.forEach((c, i) => { const nombre = "cap" + String(i + 1).padStart(3, "0"); docs.push({ id: nombre, file: "text/" + nombre + ".xhtml", titulo: titCap(c, i, lb), html: xhtml(lang, titCap(c, i, lb), capXHTML(c, i, lib, f, lb, figs)) }); });
    const ap = apendiceXHTML(lib, f, lb); if (ap) docs.push({ id: "apendice", file: "text/apendice.xhtml", titulo: lb.notasAutor || lb.apendice, html: xhtml(lang, lb.notasAutor, ap) });
    const nav = '<nav epub:type="toc" id="toc"><h2>' + xe(lb.indice) + "</h2><ol>" + docs.map(d => '<li><a href="' + d.file.replace("text/", "") + '">' + xe(d.titulo) + "</a></li>").join("") + "</ol></nav>";
    const imgs = [...new Set(figs)].map(k => ({ id: "img-" + k, file: "img/img-" + k + ".jpeg", datos: datosDe(lib.imagenes[k].src) }));
    const ahora = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    const opf = '<?xml version="1.0" encoding="UTF-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="' + lang + '"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/">' +
      '<dc:identifier id="bookid">' + id + "</dc:identifier><dc:title>" + xe(tit) + "</dc:title><dc:language>" + lang + "</dc:language>" + (meta.autor ? "<dc:creator>" + xe(meta.autor) + "</dc:creator>" : "") +
      (meta.resumen ? "<dc:description>" + xe(limpio(meta.resumen)) + "</dc:description>" : "") + '<meta property="dcterms:modified">' + ahora + "</meta></metadata><manifest>" +
      '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="css" href="css/libro.css" media-type="text/css"/>' +
      docs.map(d => '<item id="' + d.id + '" href="' + d.file + '" media-type="application/xhtml+xml"/>').join("") + imgs.map(m => '<item id="' + xe(m.id) + '" href="' + xe(m.file) + '" media-type="image/jpeg"/>').join("") +
      '</manifest><spine toc="ncx">' + docs.map(d => '<itemref idref="' + d.id + '"/>').join("") + "</spine></package>";
    const ncx = '<?xml version="1.0" encoding="UTF-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="' + id + '"/></head><docTitle><text>' + xe(tit) + "</text></docTitle><navMap>" +
      docs.map((d, i) => '<navPoint id="np' + (i + 1) + '" playOrder="' + (i + 1) + '"><navLabel><text>' + xe(d.titulo) + '</text></navLabel><content src="' + d.file + '"/></navPoint>').join("") + "</navMap></ncx>";
    const navDoc = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="' + lang + '" lang="' + lang + '"><head><meta charset="UTF-8"/><title>' + xe(lb.indice) + '</title><link rel="stylesheet" type="text/css" href="css/libro.css"/></head><body>' + nav.replace(/href="/g, 'href="text/') + "</body></html>";
    const archivos = [
      { nombre: "mimetype", datos: "application/epub+zip" },
      { nombre: "META-INF/container.xml", datos: '<?xml version="1.0" encoding="UTF-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>' },
      { nombre: "OEBPS/content.opf", datos: opf }, { nombre: "OEBPS/nav.xhtml", datos: navDoc }, { nombre: "OEBPS/toc.ncx", datos: ncx }, { nombre: "OEBPS/css/libro.css", datos: CSS }
    ].concat(docs.map(d => ({ nombre: "OEBPS/" + d.file, datos: d.html })), imgs.map(m => ({ nombre: "OEBPS/" + m.file, datos: m.datos })));
    return new Blob([MQ.zip(archivos)], { type: "application/epub+zip" });
  }

  function html(lib, f) {
    const lb = MQ.LB[f.idiomaLibro] || MQ.LB.es, meta = lib.meta || {}, lang = LANG[f.idiomaLibro] || "es", figs = [];
    let cuerpo = portadaXHTML(meta, lb) + '<nav id="toc"><h2>' + xe(lb.indice) + "</h2><ol>" + lib.capitulos.map((c, i) => '<li><a href="#cap' + (i + 1) + '">' + xe(titCap(c, i, lb)) + "</a></li>").join("") + "</ol></nav>";
    cuerpo += lib.capitulos.map((c, i) => capXHTML(c, i, lib, f, lb, figs)).join("") + apendiceXHTML(lib, f, lb);
    cuerpo = cuerpo.replace(/src="\.\.\/img\/img-([\w-]+)\.jpeg"/g, (m, k) => 'src="' + ((lib.imagenes[k] || {}).src || "") + '"').replace(/ epub:type="[^"]*"/g, "");
    return "<!DOCTYPE html>\n<html lang=\"" + lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + xe(meta.titulo || "") + "</title><style>" + CSS +
      "body{max-width:36em;margin:0 auto;padding:1em 1.2em 4em}@media (prefers-color-scheme:dark){body{background:#1b1b1f;color:#e6e3ea}.nota{border-color:#777}}h2{margin-top:3em}h1{margin-top:2em}</style></head><body>" + cuerpo + "</body></html>";
  }

  function texto(lib, f, md) {
    const lb = MQ.LB[f.idiomaLibro] || MQ.LB.es, meta = lib.meta || {}, R = md ? runsMD : runsTXT, out = [];
    out.push(md ? "# " + limpio(meta.titulo || "") : limpio(meta.titulo || "").toUpperCase());
    if (meta.autor) out.push(md ? "*" + limpio(meta.autor) + "*" : limpio(meta.autor));
    if (meta.resumen) out.push((md ? "## " : "") + lb.resumen + (md ? "" : ":"), limpio(meta.resumen));
    const ap = [];
    lib.capitulos.forEach((c, i) => {
      const n = notasDe(c, f);
      out.push(md ? "## " + limpio(titCap(c, i, lb)) : "\n" + limpio(titCap(c, i, lb)).toUpperCase());
      const notas = (arr, et) => { if (!arr.length) return; if (conApendice(f)) { ap.push([titCap(c, i, lb), arr]); return; } out.push(md ? "> **" + et + "**\n>\n" + arr.map(r => "> " + R(r)).join("\n>\n") : "[" + et + "]\n" + arr.map(R).join("\n")); };
      notas(n.ini, lb.notas);
      for (const b of c.bloques) {
        if (b.t === "sep") out.push(md ? "\\* \\* \\*" : "* * *");
        else if (b.t === "img") { const im = (lib.imagenes || {})[b.id]; if (im) out.push(md ? "*[" + lb.figura + ": " + limpio(im.titulo || im.desc || b.id) + "]*" : "[" + lb.figura + ": " + limpio(im.titulo || im.desc || b.id) + "]"); }
        else out.push(R(b.runs));
      }
      notas(n.fin, lb.notasFinC || lb.notas);
    });
    if (ap.length) { out.push(md ? "## " + lb.notasAutor : "\n" + String(lb.notasAutor).toUpperCase()); ap.forEach(([tc, arr]) => { out.push(md ? "### " + limpio(tc) : limpio(tc)); arr.forEach(r => out.push(R(r))); }); }
    return out.join("\n\n") + "\n";
  }

  Object.assign(MQ, { epub, html, texto });
})();
