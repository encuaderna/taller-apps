/* Guía de Telares · de imagen a patrón (bastidor y cartón) e impresión a tamaño real.
   La imagen se procesa en el navegador y no se guarda: solo se guarda el patrón que resulta. */
(function () {
  const TX = {
    es: {
      im_titulo: "Patrón desde una imagen", im_desc: "Sube un dibujo y la app lo convierte en un patrón para bastidor o telar de cartón. La imagen no sale de tu equipo y no se guarda: solo se guarda el patrón.",
      im_boton: "Desde una imagen", im_elegir: "Elegir imagen", im_otra: "Elegir otra imagen",
      im_consejo: "Funciona mejor con dibujos simples, de pocos colores y con buen contraste. Una foto con mucho detalle pierde la forma en un tapiz chico.",
      im_recorte: "Recorte", im_rec_auto: "Quitar bordes claros", im_rec_izq: "Izquierda", im_rec_der: "Derecha", im_rec_arr: "Arriba", im_rec_aba: "Abajo",
      im_ajustes: "Telar y medidas", im_telar: "Telar", im_ancho: "Ancho de la pieza terminada (cm)", im_alto: "Alto de la pieza terminada (cm)", im_prop: "Mantener la proporción de la imagen",
      im_cuadro: "Tamaño de cada cuadro (cm)", im_cuadro_ayuda: "Un cuadro de 0,5 cm sirve para tapiz en bastidor. Más chico da más detalle y más trabajo.",
      im_colores: "Número de colores", im_limpiar: "Limpiar cuadros sueltos", im_girar: "Tejer de lado (girar 90°)",
      im_girar_ayuda: "Al tejer de lado, lo que en el cuadro es vertical queda horizontal en el telar. Sirve cuando el dibujo tiene franjas verticales: así no quedan ranuras largas.",
      im_marcas: "Marcar uniones", im_ranura: "ranura de más de 1 cm", im_escalera: "escalera (el borde avanza en diagonal)",
      im_telar_vista: "Así va en el telar (se teje de abajo hacia arriba)", im_cuadro_vista: "Así se verá terminado",
      im_resumen: "{c} × {f} cuadros. En el telar: {a} × {b} cm.",
      im_slits: "Ranuras de más de 1 cm: {n}. La más larga mide {l} cm. Conviene entrelazarlas o coserlas al terminar.",
      im_slits_0: "No hay ranuras de más de 1 cm.",
      im_sug_lado: "Sugerencia: si lo tejes de lado, las ranuras largas bajan de {a} a {b}.", im_sug_derecho: "Sugerencia: si lo tejes derecho, sin girar, las ranuras largas bajan de {a} a {b}.",
      im_bien_lado: "Tejerlo de lado conviene: derecho tendría {b} ranuras largas en vez de {a}.", im_bien_derecho: "Tejerlo derecho conviene: de lado tendría {b} ranuras largas en vez de {a}.",
      im_cambios: "En la fila con más cambios hay {n} tramos de color: necesitarás esa cantidad de mariposas o bobinas a la vez.",
      im_nombre: "Nombre del patrón", im_nombre_def: "Imagen {f}", im_crear: "Crear patrón", im_creado: "Patrón creado. Puedes corregir cuadros a mano.",
      im_procesando: "Procesando la imagen…", im_error: "No se pudo leer la imagen.",
      im_derechos: "Si la imagen es obra de otra persona, úsala solo para estudio personal.",
      tr_boton: "Imprimir a tamaño real", tr_titulo: "Plantilla a tamaño real", tr_papel: "Papel", tr_carta: "Carta", tr_a4: "A4",
      tr_ayuda: "Imprime al 100 % («tamaño real», sin ajustar a la página). Antes de unir las hojas, mide la regla de control.",
      tr_hojas: "{n} hojas de plantilla más esta portada.",
      tr_p_tam: "En el telar: {a} cm de ancho × {b} cm de alto.", tr_p_tam_g: "En el telar: {a} cm de ancho × {b} cm de alto. Pieza terminada: {c} × {d} cm.",
      tr_p_girado: "Se teje de lado: al terminar, gira la pieza 90°. El borde derecho del telar es la parte de arriba de la pieza.",
      tr_p_unir: "Une las hojas con las cruces de registro. La franja de 1 cm en los bordes se repite en la hoja vecina: superponla.",
      tr_p_cuad: "Cuadrícula azul cada 5 cm. Cada cuadro mide {q} cm.", tr_p_urd: "Deja 3 a 4 cm de urdimbre libre abajo y arriba del dibujo para rematar.",
      tr_p_fijar: "Para que no se mueva: fíjala con cinta o alfileres por el margen, detrás de la urdimbre. Los números a los lados marcan los cm desde abajo: si se corre, vuelve a calzar el número de tu última pasada con el borde del tejido.", tr_regla: "Control de impresión: esta regla debe medir exactamente 10 cm.",
      tr_hoja: "Hoja {i} de {n} · fila {f}, columna {c} · imprimir al 100 %", tr_hoja_nota: "Las franjas de 1 cm en los bordes se repiten en la hoja vecina: superponlas.",
      tr_uniones: "Morado = ranura de más de 1 cm · Naranjo = escalera"
    },
    en: {
      im_titulo: "Pattern from an image", im_desc: "Upload a drawing and the app turns it into a pattern for a frame or cardboard loom. The image stays on your device and is not saved: only the pattern is saved.",
      im_boton: "From an image", im_elegir: "Choose image", im_otra: "Choose another image",
      im_consejo: "Works best with simple drawings with few colours and good contrast. A detailed photo loses its shape in a small tapestry.",
      im_recorte: "Crop", im_rec_auto: "Remove light borders", im_rec_izq: "Left", im_rec_der: "Right", im_rec_arr: "Top", im_rec_aba: "Bottom",
      im_ajustes: "Loom and size", im_telar: "Loom", im_ancho: "Width of the finished piece (cm)", im_alto: "Height of the finished piece (cm)", im_prop: "Keep the image proportions",
      im_cuadro: "Size of each square (cm)", im_cuadro_ayuda: "A 0.5 cm square works for frame-loom tapestry. Smaller gives more detail and more work.",
      im_colores: "Number of colours", im_limpiar: "Clean up stray squares", im_girar: "Weave sideways (turn 90°)",
      im_girar_ayuda: "When you weave sideways, what is vertical in the picture becomes horizontal on the loom. Useful when the drawing has vertical stripes: it avoids long slits.",
      im_marcas: "Mark joins", im_ranura: "slit longer than 1 cm", im_escalera: "step (the edge moves diagonally)",
      im_telar_vista: "On the loom (woven from bottom to top)", im_cuadro_vista: "Finished piece",
      im_resumen: "{c} × {f} squares. On the loom: {a} × {b} cm.",
      im_slits: "Slits longer than 1 cm: {n}. The longest is {l} cm. Interlock them or sew them when you finish.",
      im_slits_0: "No slits longer than 1 cm.",
      im_sug_lado: "Tip: weaving it sideways cuts the long slits from {a} to {b}.", im_sug_derecho: "Tip: weaving it upright, without turning, cuts the long slits from {a} to {b}.",
      im_bien_lado: "Weaving it sideways is the better choice: upright it would have {b} long slits instead of {a}.", im_bien_derecho: "Weaving it upright is the better choice: sideways it would have {b} long slits instead of {a}.",
      im_cambios: "The row with the most changes has {n} colour sections: you will need that many butterflies or bobbins at once.",
      im_nombre: "Pattern name", im_nombre_def: "Image {f}", im_crear: "Create pattern", im_creado: "Pattern created. You can fix squares by hand.",
      im_procesando: "Processing the image…", im_error: "The image could not be read.",
      im_derechos: "If the image is someone else's work, use it only for personal study.",
      tr_boton: "Print at real size", tr_titulo: "Real-size template", tr_papel: "Paper", tr_carta: "Letter", tr_a4: "A4",
      tr_ayuda: "Print at 100 % (“actual size”, not fit to page). Before joining the sheets, measure the control ruler.",
      tr_hojas: "{n} template sheets plus this cover.",
      tr_p_tam: "On the loom: {a} cm wide × {b} cm high.", tr_p_tam_g: "On the loom: {a} cm wide × {b} cm high. Finished piece: {c} × {d} cm.",
      tr_p_girado: "Woven sideways: when you finish, turn the piece 90°. The right edge on the loom is the top of the piece.",
      tr_p_unir: "Join the sheets using the registration marks. The 1 cm strip at the edges repeats on the next sheet: overlap it.",
      tr_p_cuad: "Blue grid every 5 cm. Each square is {q} cm.", tr_p_urd: "Leave 3 to 4 cm of free warp below and above the design for finishing.",
      tr_p_fijar: "To keep it from moving: fasten it with tape or pins along the margin, behind the warp. The numbers on both sides mark cm from the bottom: if it slips, line up the number of your last pass with the edge of the weaving again.", tr_regla: "Print check: this ruler must measure exactly 10 cm.",
      tr_hoja: "Sheet {i} of {n} · row {f}, column {c} · print at 100 %", tr_hoja_nota: "The 1 cm strips at the edges repeat on the next sheet: overlap them.",
      tr_uniones: "Purple = slit longer than 1 cm · Orange = step"
    },
    pt: {
      im_titulo: "Padrão a partir de uma imagem", im_desc: "Envie um desenho e o app o transforma em um padrão para bastidor ou tear de papelão. A imagem não sai do seu aparelho e não é salva: só o padrão é salvo.",
      im_boton: "A partir de uma imagem", im_elegir: "Escolher imagem", im_otra: "Escolher outra imagem",
      im_consejo: "Funciona melhor com desenhos simples, de poucas cores e bom contraste. Uma foto com muito detalhe perde a forma em uma tapeçaria pequena.",
      im_recorte: "Recorte", im_rec_auto: "Tirar bordas claras", im_rec_izq: "Esquerda", im_rec_der: "Direita", im_rec_arr: "Em cima", im_rec_aba: "Embaixo",
      im_ajustes: "Tear e medidas", im_telar: "Tear", im_ancho: "Largura da peça pronta (cm)", im_alto: "Altura da peça pronta (cm)", im_prop: "Manter a proporção da imagem",
      im_cuadro: "Tamanho de cada quadrado (cm)", im_cuadro_ayuda: "Um quadrado de 0,5 cm serve para tapeçaria no bastidor. Menor dá mais detalhe e mais trabalho.",
      im_colores: "Número de cores", im_limpiar: "Limpar quadrados soltos", im_girar: "Tecer de lado (girar 90°)",
      im_girar_ayuda: "Ao tecer de lado, o que é vertical no quadro fica horizontal no tear. Serve quando o desenho tem listras verticais: assim não ficam fendas longas.",
      im_marcas: "Marcar uniões", im_ranura: "fenda de mais de 1 cm", im_escalera: "escada (a borda avança na diagonal)",
      im_telar_vista: "Assim fica no tear (tece-se de baixo para cima)", im_cuadro_vista: "Assim ficará pronto",
      im_resumen: "{c} × {f} quadrados. No tear: {a} × {b} cm.",
      im_slits: "Fendas de mais de 1 cm: {n}. A mais longa mede {l} cm. Convém entrelaçá-las ou costurá-las ao terminar.",
      im_slits_0: "Não há fendas de mais de 1 cm.",
      im_sug_lado: "Sugestão: se você tecer de lado, as fendas longas caem de {a} para {b}.", im_sug_derecho: "Sugestão: se você tecer em pé, sem girar, as fendas longas caem de {a} para {b}.",
      im_bien_lado: "Tecer de lado é melhor: em pé teria {b} fendas longas em vez de {a}.", im_bien_derecho: "Tecer em pé é melhor: de lado teria {b} fendas longas em vez de {a}.",
      im_cambios: "Na carreira com mais mudanças há {n} trechos de cor: você vai precisar dessa quantidade de borboletas ou bobinas ao mesmo tempo.",
      im_nombre: "Nome do padrão", im_nombre_def: "Imagem {f}", im_crear: "Criar padrão", im_creado: "Padrão criado. Você pode corrigir quadrados à mão.",
      im_procesando: "Processando a imagem…", im_error: "Não foi possível ler a imagem.",
      im_derechos: "Se a imagem for obra de outra pessoa, use-a só para estudo pessoal.",
      tr_boton: "Imprimir em tamanho real", tr_titulo: "Molde em tamanho real", tr_papel: "Papel", tr_carta: "Carta", tr_a4: "A4",
      tr_ayuda: "Imprima a 100 % («tamanho real», sem ajustar à página). Antes de unir as folhas, meça a régua de controle.",
      tr_hojas: "{n} folhas de molde mais esta capa.",
      tr_p_tam: "No tear: {a} cm de largura × {b} cm de altura.", tr_p_tam_g: "No tear: {a} cm de largura × {b} cm de altura. Peça pronta: {c} × {d} cm.",
      tr_p_girado: "Tece-se de lado: ao terminar, gire a peça 90°. A borda direita do tear é a parte de cima da peça.",
      tr_p_unir: "Una as folhas pelas cruzes de registro. A faixa de 1 cm nas bordas se repete na folha vizinha: sobreponha.",
      tr_p_cuad: "Grade azul a cada 5 cm. Cada quadrado mede {q} cm.", tr_p_urd: "Deixe 3 a 4 cm de urdume livre embaixo e em cima do desenho para arrematar.",
      tr_p_fijar: "Para não sair do lugar: prenda com fita ou alfinetes pela margem, atrás do urdume. Os números dos lados marcam os cm a partir de baixo: se ele correr, alinhe de novo o número da sua última passada com a borda do tecido.", tr_regla: "Controle de impressão: esta régua deve medir exatamente 10 cm.",
      tr_hoja: "Folha {i} de {n} · linha {f}, coluna {c} · imprimir a 100 %", tr_hoja_nota: "As faixas de 1 cm nas bordas se repetem na folha vizinha: sobreponha.",
      tr_uniones: "Roxo = fenda de mais de 1 cm · Laranja = escada"
    }
  };
  ["es", "en", "pt"].forEach(l => Object.assign(window.TALLER.TX[l], TX[l]));

  /* Nombres de color aproximados para la leyenda. */
  const NOMBRES = [
    [[25, 25, 25], "Negro", "Black", "Preto"], [[246, 244, 238], "Blanco", "White", "Branco"], [[228, 218, 198], "Crudo", "Natural", "Cru"],
    [[128, 128, 128], "Gris", "Grey", "Cinza"], [[200, 30, 35], "Rojo", "Red", "Vermelho"], [[230, 120, 40], "Naranjo", "Orange", "Laranja"],
    [[235, 200, 50], "Amarillo", "Yellow", "Amarelo"], [[70, 130, 70], "Verde", "Green", "Verde"], [[40, 80, 160], "Azul", "Blue", "Azul"],
    [[130, 180, 220], "Celeste", "Light blue", "Azul-claro"], [[110, 60, 130], "Morado", "Purple", "Roxo"], [[230, 150, 170], "Rosado", "Pink", "Rosa"],
    [[110, 70, 40], "Café", "Brown", "Marrom"], [[200, 175, 140], "Beige", "Beige", "Bege"]
  ];
  const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  const hex = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const rgbDe = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const aclarar = (h, k) => hex(rgbDe(h).map(v => v + (255 - v) * k));

  /* k-medias con inicio determinista (el punto más lejano). */
  function kmedias(px, k) {
    const n = px.length / 3, pt = i => [px[i * 3], px[i * 3 + 1], px[i * 3 + 2]];
    const cen = [pt(0)];
    const dist = new Float64Array(n).fill(Infinity);
    while (cen.length < k) {
      let mejor = -1, md = -1; const c = cen[cen.length - 1];
      for (let i = 0; i < n; i++) { const d = d2(pt(i), c); if (d < dist[i]) dist[i] = d; if (dist[i] > md) { md = dist[i]; mejor = i; } }
      if (md <= 0) break; cen.push(pt(mejor));
    }
    const asig = new Uint8Array(n);
    for (let it = 0; it < 14; it++) {
      const suma = cen.map(() => [0, 0, 0, 0]);
      for (let i = 0; i < n; i++) { const p = pt(i); let b = 0, bd = Infinity; for (let j = 0; j < cen.length; j++) { const d = d2(p, cen[j]); if (d < bd) { bd = d; b = j; } } asig[i] = b; const s = suma[b]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; }
      let cambio = 0;
      suma.forEach((s, j) => { if (s[3]) { const nc = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; cambio += d2(nc, cen[j]); cen[j] = nc; } });
      if (cambio < 1) break;
    }
    return cen;
  }

  /* Uniones en una cuadrícula tal como va en el telar (la trama corre en horizontal). */
  function uniones(g, cols, rows, cuadro) {
    const ranuras = [], escalones = [];
    const borde = (x, r) => g[r * cols + x] !== g[r * cols + x + 1];
    for (let x = 0; x < cols - 1; x++) {
      let ini = -1;
      for (let r = 0; r <= rows; r++) {
        const b = r < rows && borde(x, r);
        if (b && ini < 0) ini = r;
        if (!b && ini >= 0) { const largo = (r - ini) * cuadro; if (largo > 1.001) ranuras.push({ x, r0: ini, r1: r, largo }); ini = -1; }
      }
    }
    for (let r = 0; r < rows - 1; r++) for (let x = 0; x < cols - 1; x++) {
      if (!borde(x, r) || borde(x, r + 1)) continue;
      for (let dx = 1; dx <= 3; dx++) { if ((x + dx < cols - 1 && borde(x + dx, r + 1)) || (x - dx >= 0 && borde(x - dx, r + 1))) { escalones.push({ x, r }); break; } }
    }
    let maxTramos = 0;
    for (let r = 0; r < rows; r++) { let n = 1; for (let x = 0; x < cols - 1; x++) if (borde(x, r)) n++; if (n > maxTramos) maxTramos = n; }
    return { ranuras, escalones, maxTramos, largo: ranuras.reduce((m, s) => Math.max(m, s.largo), 0) };
  }
  /* Gira 90° en sentido horario: la parte de arriba queda a la derecha. */
  function girar(g, cols, rows) {
    const out = new Uint8Array(cols * rows);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out[c * rows + (rows - 1 - r)] = g[r * cols + c];
    return out;
  }
  function girarAtras(g, cols, rows) { /* cols, rows del telar */
    const out = new Uint8Array(cols * rows); /* resultado: rows columnas × cols filas */
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out[(cols - 1 - c) * rows + r] = g[r * cols + c];
    return out;
  }

  function crearImagen(ctx, h) {
    const { t, L, esc, ic, K, TELARES, telar, num } = ctx;
    const { guardarPatron, patron, LETRA, contraste } = h;
    let fuente = null; /* { px: Uint8ClampedArray, w, h } solo en memoria */
    const est = { izq: 0, der: 0, arr: 0, aba: 0, telar: "bastidor", ancho: 20, alto: 20, prop: true, cuadro: 0.5, n: 3, limpiar: true, girar: false, marcas: true, nombre: "" };
    let res = null;

    function cargar(archivo) {
      return new Promise((ok, mal) => {
        const url = URL.createObjectURL(archivo), img = new Image();
        img.onload = () => {
          const k = Math.min(1, 700 / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
          const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
          ok({ px: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height });
        };
        img.onerror = () => { URL.revokeObjectURL(url); mal(new Error(t("im_error"))); };
        img.src = url;
      });
    }
    function recorteAuto() {
      const { px, w, h: H } = fuente, claro = (x, y) => { const i = (y * w + x) * 4; return px[i] + px[i + 1] + px[i + 2] > 3 * 215; };
      const filaClara = y => { let n = 0; for (let x = 0; x < w; x++) if (!claro(x, y)) n++; return n < w * 0.01; };
      const colClara = x => { let n = 0; for (let y = 0; y < H; y++) if (!claro(x, y)) n++; return n < H * 0.01; };
      let a = 0, b = H - 1, l = 0, r = w - 1;
      while (a < b && filaClara(a)) a++; while (b > a && filaClara(b)) b--; while (l < r && colClara(l)) l++; while (r > l && colClara(r)) r--;
      Object.assign(est, { arr: Math.round(100 * a / H), aba: Math.round(100 * (H - 1 - b) / H), izq: Math.round(100 * l / w), der: Math.round(100 * (w - 1 - r) / w) });
    }
    function region() {
      const { w, h: H } = fuente;
      const x0 = Math.round(w * est.izq / 100), x1 = Math.max(x0 + 1, Math.round(w * (1 - est.der / 100)));
      const y0 = Math.round(H * est.arr / 100), y1 = Math.max(y0 + 1, Math.round(H * (1 - est.aba / 100)));
      return { x0, x1, y0, y1 };
    }
    function ajustarAlto() { if (!est.prop || !fuente) return; const g = region(); est.alto = Math.max(1, Math.round(est.ancho * (g.y1 - g.y0) / (g.x1 - g.x0) * 2) / 2); }

    function procesar() {
      const { px, w } = fuente, g = region();
      /* Medidas de la pieza terminada y del telar */
      const fc = Math.max(2, Math.min(est.girar ? 160 : 120, Math.round(est.ancho / est.cuadro)));
      const fr = Math.max(2, Math.min(est.girar ? 120 : 160, Math.round(est.alto / est.cuadro)));
      /* Muestra de píxeles para los colores */
      const paso = Math.max(1, Math.round(Math.sqrt((g.x1 - g.x0) * (g.y1 - g.y0) / 30000))), mu = [];
      for (let y = g.y0; y < g.y1; y += paso) for (let x = g.x0; x < g.x1; x += paso) { const i = (y * w + x) * 4; mu.push(px[i], px[i + 1], px[i + 2]); }
      let cen = kmedias(mu, est.n);
      /* Cada cuadro toma el color más frecuente de sus píxeles */
      const cerca = (r, gg, b) => { let m = 0, md = Infinity; for (let j = 0; j < cen.length; j++) { const d = (r - cen[j][0]) ** 2 + (gg - cen[j][1]) ** 2 + (b - cen[j][2]) ** 2; if (d < md) { md = d; m = j; } } return m; };
      let cuad = new Uint8Array(fc * fr); const votos = new Uint32Array(cen.length);
      for (let r = 0; r < fr; r++) for (let c = 0; c < fc; c++) {
        const ax = g.x0 + (g.x1 - g.x0) * c / fc, bx = g.x0 + (g.x1 - g.x0) * (c + 1) / fc, ay = g.y0 + (g.y1 - g.y0) * r / fr, by = g.y0 + (g.y1 - g.y0) * (r + 1) / fr;
        votos.fill(0); const sx = Math.max(1, (bx - ax) / 4), sy = Math.max(1, (by - ay) / 4);
        for (let y = ay + sy / 2; y < by; y += sy) for (let x = ax + sx / 2; x < bx; x += sx) { const i = (Math.floor(y) * w + Math.floor(x)) * 4; votos[cerca(px[i], px[i + 1], px[i + 2])]++; }
        let m = 0; for (let j = 1; j < votos.length; j++) if (votos[j] > votos[m]) m = j; cuad[r * fc + c] = m;
      }
      if (est.limpiar) {
        const o = cuad.slice();
        for (let r = 0; r < fr; r++) for (let c = 0; c < fc; c++) {
          const v = cuad[r * fc + c], vec = [];
          if (c > 0) vec.push(cuad[r * fc + c - 1]); if (c < fc - 1) vec.push(cuad[r * fc + c + 1]); if (r > 0) vec.push(cuad[(r - 1) * fc + c]); if (r < fr - 1) vec.push(cuad[(r + 1) * fc + c]);
          if (!vec.includes(v)) { const cnt = {}; vec.forEach(x => cnt[x] = (cnt[x] || 0) + 1); o[r * fc + c] = +Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; }
        }
        cuad = o;
      }
      /* Ordena los colores por cantidad (A = el más usado) y quita los que no quedaron */
      const cnt = new Array(cen.length).fill(0); cuad.forEach(v => cnt[v]++);
      const orden = cen.map((_, i) => i).filter(i => cnt[i] > 0).sort((a, b) => cnt[b] - cnt[a]), nuevo = []; orden.forEach((o, i) => nuevo[o] = i);
      cuad = cuad.map(v => nuevo[v]); cen = orden.map(o => cen[o]);
      const li = { es: 1, en: 2, pt: 3 }[K.lang] || 1, usados = {};
      const colores = cen.map((c, i) => {
        let mejor = NOMBRES[0], md = Infinity; NOMBRES.forEach(nm => { const d = d2(c, nm[0]); if (d < md) { md = d; mejor = nm; } });
        let nombre = mejor[li]; usados[nombre] = (usados[nombre] || 0) + 1; if (usados[nombre] > 1) nombre += " " + usados[nombre];
        return { hex: hex(c), nombre };
      });
      /* Orientación en el telar y comparación con la otra */
      const telarG = est.girar ? girar(cuad, fc, fr) : cuad, cols = est.girar ? fr : fc, rows = est.girar ? fc : fr;
      const otraG = est.girar ? cuad : girar(cuad, fc, fr), oc = est.girar ? fc : fr, orr = est.girar ? fr : fc;
      const u = uniones(telarG, cols, rows, est.cuadro), uo = uniones(otraG, oc, orr, est.cuadro);
      res = { cuad, fc, fr, telarG, cols, rows, colores, u, uo };
    }

    function dibujar(cv, g, cols, rows, colores, u, max) {
      const q = Math.max(2, Math.min(14, Math.floor(max / Math.max(cols, rows * 0.8)))), dpr = window.devicePixelRatio || 1, c = cv.getContext("2d");
      cv.width = cols * q * dpr; cv.height = rows * q * dpr; cv.style.width = cols * q + "px"; cv.style.height = rows * q + "px"; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let r = 0; r < rows; r++) for (let x = 0; x < cols; x++) { c.fillStyle = colores[g[r * cols + x]].hex; c.fillRect(x * q, r * q, q, q); }
      if (u) {
        c.lineCap = "round";
        c.strokeStyle = "#7B3FA0"; c.lineWidth = Math.max(2, q * 0.45); u.ranuras.forEach(s => { c.beginPath(); c.moveTo((s.x + 1) * q, s.r0 * q + 1); c.lineTo((s.x + 1) * q, s.r1 * q - 1); c.stroke(); });
        c.strokeStyle = "#E07A1F"; c.lineWidth = Math.max(1.5, q * 0.3); u.escalones.forEach(s => { c.beginPath(); c.moveTo((s.x + 1) * q - q * 0.6, (s.r + 1) * q); c.lineTo((s.x + 1) * q + q * 0.6, (s.r + 1) * q); c.stroke(); });
      }
    }

    function vImagen(tid) {
      if (tid && ["bastidor", "carton"].includes(tid)) est.telar = tid;
      const opt = (v, txt, act) => '<option value="' + v + '"' + (String(v) === String(act) ? " selected" : "") + ">" + esc(txt) + "</option>";
      const num1 = (id, lab, val, min, max, step, ayuda) => '<div><label for="' + id + '">' + lab + (ayuda ? '<span class="ayuda">' + ayuda + "</span>" : "") + '</label><input id="' + id + '" type="number" inputmode="decimal" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
      const rango = (id, lab, val) => '<div><label for="' + id + '">' + lab + ' <output id="' + id + 'o">' + val + ' %</output></label><input id="' + id + '" type="range" min="0" max="45" value="' + val + '"></div>';
      const html = '<p class="no-imprimir"><a href="#/patrones">← ' + t("patrones") + "</a></p><h1>" + t("im_titulo") + '</h1><p class="suave">' + t("im_desc") + "</p>" +
        '<p class="nota">' + t("im_consejo") + "</p>" +
        '<p class="fila"><button class="btn primario" id="imsub">' + ic("mas") + (fuente ? t("im_otra") : t("im_elegir")) + "</button></p>" +
        (fuente ? '<div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">' +
          '<section class="tarjeta"><h2>' + t("im_recorte") + '</h2><div class="im-rec"><canvas id="imorig"></canvas></div>' +
          '<div class="rejilla" style="grid-template-columns:1fr 1fr;gap:.5rem">' + rango("ri", t("im_rec_izq"), est.izq) + rango("rd", t("im_rec_der"), est.der) + rango("ra", t("im_rec_arr"), est.arr) + rango("rb", t("im_rec_aba"), est.aba) + "</div>" +
          '<p><button class="btn chico" id="imauto">' + t("im_rec_auto") + "</button></p></section>" +
          '<section class="tarjeta"><h2>' + t("im_ajustes") + '</h2><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:.5rem">' +
          '<div><label for="imt">' + t("im_telar") + '</label><select id="imt">' + TELARES.filter(x => ["bastidor", "carton"].includes(x.id)).map(x => opt(x.id, L(x.nombre), est.telar)).join("") + "</select></div>" +
          num1("ima", t("im_ancho"), est.ancho, 2, 200, 0.5) + num1("iml", t("im_alto"), est.alto, 2, 200, 0.5) +
          num1("imq", t("im_cuadro"), est.cuadro, 0.25, 2, 0.25, t("im_cuadro_ayuda")) +
          '<div><label for="imn">' + t("im_colores") + '</label><select id="imn">' + [2, 3, 4, 5, 6, 7, 8].map(n => opt(n, String(n), est.n)).join("") + "</select></div></div>" +
          '<label class="casilla"><input type="checkbox" id="imp"' + (est.prop ? " checked" : "") + "> " + t("im_prop") + "</label>" +
          '<label class="casilla"><input type="checkbox" id="imc"' + (est.limpiar ? " checked" : "") + "> " + t("im_limpiar") + "</label>" +
          '<label class="casilla"><input type="checkbox" id="img"' + (est.girar ? " checked" : "") + "> " + t("im_girar") + '</label><p class="peq suave">' + t("im_girar_ayuda") + "</p>" +
          '<label class="casilla"><input type="checkbox" id="imm"' + (est.marcas ? " checked" : "") + "> " + t("im_marcas") + "</label>" +
          '<p class="peq"><span class="sw" style="background:#7B3FA0"></span>' + t("im_ranura") + ' · <span class="sw" style="background:#E07A1F"></span>' + t("im_escalera") + "</p></section></div>" +
          '<section class="tarjeta" id="imres" aria-live="polite"></section>' +
          '<section class="tarjeta"><div class="fila" style="align-items:flex-end"><div style="flex:1 1 220px"><label for="imnom">' + t("im_nombre") + '</label><input id="imnom" value="' + esc(est.nombre || t("im_nombre_def", { f: new Date().toLocaleDateString(K.lang) })) + '"></div>' +
          '<button class="btn primario" id="imcrear">' + ic("cuadricula") + t("im_crear") + '</button></div><p class="peq suave">' + t("im_derechos") + "</p></section>" : "");
      return {
        html,
        montar(c) {
          c.querySelector("#imsub").onclick = async () => {
            const f = await K.leerArchivo("image/*"); if (!f) return;
            K.toast(t("im_procesando"));
            try { fuente = await cargar(f); est.izq = est.der = est.arr = est.aba = 0; recorteAuto(); ajustarAlto(); est.nombre = (f.name || "").replace(/\.[^.]+$/, "").replace(/[_.]+/g, " ").slice(0, 60); K.render(); }
            catch (e) { K.toast(t("im_error")); }
          };
          if (!fuente) return;
          const orig = c.querySelector("#imorig");
          const verOrig = () => {
            const mw = Math.min(orig.parentElement.clientWidth || 300, 420), k = mw / fuente.w, cw = Math.round(fuente.w * k), ch = Math.round(fuente.h * k), dpr = window.devicePixelRatio || 1;
            orig.width = cw * dpr; orig.height = ch * dpr; orig.style.width = cw + "px"; orig.style.height = ch + "px";
            const g = orig.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
            const id = new ImageData(new Uint8ClampedArray(fuente.px), fuente.w, fuente.h), tmp = document.createElement("canvas"); tmp.width = fuente.w; tmp.height = fuente.h; tmp.getContext("2d").putImageData(id, 0, 0);
            g.drawImage(tmp, 0, 0, cw, ch);
            const r = region(); g.fillStyle = "rgba(0,0,0,.45)";
            g.fillRect(0, 0, cw, r.y0 * k); g.fillRect(0, r.y1 * k, cw, ch - r.y1 * k); g.fillRect(0, r.y0 * k, r.x0 * k, (r.y1 - r.y0) * k); g.fillRect(r.x1 * k, r.y0 * k, cw - r.x1 * k, (r.y1 - r.y0) * k);
            g.strokeStyle = "#E07A1F"; g.lineWidth = 2; g.strokeRect(r.x0 * k, r.y0 * k, (r.x1 - r.x0) * k, (r.y1 - r.y0) * k);
          };
          const verRes = () => {
            procesar();
            const { u, uo, colores } = res, box = c.querySelector("#imres");
            const a = u.ranuras.length, b = uo.ranuras.length, otra = est.girar ? "derecho" : "lado";
            const sug = Math.abs(a - b) < 2 ? "" : b < a ? t("im_sug_" + otra, { a, b }) : t("im_bien_" + (est.girar ? "lado" : "derecho"), { a, b });
            box.innerHTML = '<p class="fila"><span class="chip">' + t("im_resumen", { c: res.cols, f: res.rows, a: num(res.cols * est.cuadro, 1), b: num(res.rows * est.cuadro, 1) }) + "</span></p>" +
              '<div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))"><figure style="margin:0"><figcaption class="peq"><b>' + t("im_telar_vista") + '</b></figcaption><div class="pt-lienzo" style="border:0;background:none"><canvas id="imtel"></canvas></div></figure>' +
              (est.girar ? '<figure style="margin:0"><figcaption class="peq"><b>' + t("im_cuadro_vista") + '</b></figcaption><canvas id="imfin"></canvas></figure>' : "") + "</div>" +
              '<ul style="list-style:none;padding:0">' + colores.map((x, i) => '<li><span class="sw" style="background:' + x.hex + '"></span><b>' + LETRA(i) + "</b> " + esc(x.nombre) + "</li>").join("") + "</ul>" +
              "<p>" + (u.ranuras.length ? t("im_slits", { n: u.ranuras.length, l: num(u.largo, 1) }) : t("im_slits_0")) + "</p>" +
              (sug ? '<p class="nota aviso">' + sug + "</p>" : "") + "<p>" + t("im_cambios", { n: u.maxTramos }) + "</p>";
            const ancho = Math.min(box.clientWidth || 360, 560);
            dibujar(box.querySelector("#imtel"), res.telarG, res.cols, res.rows, colores, est.marcas ? u : null, ancho - 20);
            if (est.girar) dibujar(box.querySelector("#imfin"), res.cuad, res.fc, res.fr, colores, null, Math.min(260, ancho / 2));
          };
          let tm = null; const luego = () => { clearTimeout(tm); tm = setTimeout(() => { verOrig(); verRes(); }, 120); };
          [["ri", "izq"], ["rd", "der"], ["ra", "arr"], ["rb", "aba"]].forEach(([id, k]) => c.querySelector("#" + id).addEventListener("input", e => { est[k] = +e.target.value; c.querySelector("#" + id + "o").textContent = est[k] + " %"; ajustarAlto(); c.querySelector("#iml").value = est.alto; luego(); }));
          c.querySelector("#imauto").onclick = () => { recorteAuto(); ajustarAlto(); K.render(); };
          c.querySelector("#imt").onchange = e => { est.telar = e.target.value; };
          c.querySelector("#ima").addEventListener("change", e => { est.ancho = Math.max(2, parseFloat(e.target.value) || est.ancho); ajustarAlto(); c.querySelector("#iml").value = est.alto; luego(); });
          c.querySelector("#iml").addEventListener("change", e => { est.alto = Math.max(2, parseFloat(e.target.value) || est.alto); if (est.prop) { est.prop = false; c.querySelector("#imp").checked = false; } luego(); });
          c.querySelector("#imq").addEventListener("change", e => { est.cuadro = Math.max(0.25, parseFloat(e.target.value) || est.cuadro); luego(); });
          c.querySelector("#imn").onchange = e => { est.n = +e.target.value; luego(); };
          c.querySelector("#imp").onchange = e => { est.prop = e.target.checked; ajustarAlto(); c.querySelector("#iml").value = est.alto; luego(); };
          c.querySelector("#imc").onchange = e => { est.limpiar = e.target.checked; luego(); };
          c.querySelector("#img").onchange = e => { est.girar = e.target.checked; luego(); };
          c.querySelector("#imm").onchange = e => { est.marcas = e.target.checked; luego(); };
          c.querySelector("#imnom").addEventListener("change", e => { est.nombre = e.target.value; });
          c.querySelector("#imcrear").onclick = async () => {
            if (!res) procesar();
            const p = { id: K.uid(), nombre: (c.querySelector("#imnom").value || "").trim() || t("im_nombre_def", { f: new Date().toLocaleDateString(K.lang) }), telar: est.telar,
              ancho: +(res.cols * est.cuadro).toFixed(2), alto: +(res.rows * est.cuadro).toFixed(2), cuadro: est.cuadro, plantilla: "vacio", cols: res.cols, rows: res.rows,
              colores: res.colores, celdas: Array.from(res.telarG).join(""), girado: est.girar, desdeImagen: true, creado: Date.now() };
            await guardarPatron(p); K.toast(t("im_creado")); location.hash = "#/patron/" + p.id;
          };
          verOrig(); verRes();
        }
      };
    }

    /* ---------- Impresión a tamaño real ---------- */
    let papel = "carta", marcasReal = true;
    const PAPEL = { carta: [215.9, 279.4], a4: [210, 297] }, MG = 12;
    function svgRegla() {
      let s = '<svg width="110mm" height="14mm" viewBox="0 0 110 14" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><line x1="2" y1="6" x2="102" y2="6" stroke="#000" stroke-width=".3"/>';
      for (let i = 0; i <= 10; i++) s += '<line x1="' + (2 + i * 10) + '" y1="' + (i % 5 ? 3 : 1) + '" x2="' + (2 + i * 10) + '" y2="6" stroke="#000" stroke-width=".3"/><text x="' + (2 + i * 10) + '" y="11" font-size="3" text-anchor="middle">' + i + "</text>";
      return s + "</svg>";
    }
    function vistaChica(g, cols, rows, colores, mmMax) {
      const k = mmMax / Math.max(cols, rows), W = cols * k, H = rows * k; let s = "";
      for (let r = 0; r < rows; r++) { let x = 0; while (x < cols) { const v = g[r * cols + x]; let e = x; while (e < cols && g[r * cols + e] === v) e++; s += '<rect x="' + (x * k).toFixed(2) + '" y="' + (r * k).toFixed(2) + '" width="' + ((e - x) * k + 0.05).toFixed(2) + '" height="' + (k + 0.05).toFixed(2) + '" fill="' + colores[v].hex + '"/>'; x = e; } }
      return '<svg width="' + W.toFixed(1) + 'mm" height="' + H.toFixed(1) + 'mm" viewBox="0 0 ' + W.toFixed(2) + " " + H.toFixed(2) + '" xmlns="http://www.w3.org/2000/svg">' + s + '<rect x="0" y="0" width="' + W.toFixed(2) + '" height="' + H.toFixed(2) + '" fill="none" stroke="#000" stroke-width=".3"/></svg>';
    }
    function hojaReal(p, g, u, x0, y0, W, H) {
      const q = p.cuadro * 10, TW = p.cols * q, TH = p.rows * q, vx = Math.min(W, TW - x0), vy = Math.min(H, TH - y0);
      let s = '<defs><pattern id="cq" width="' + q + '" height="' + q + '" patternUnits="userSpaceOnUse"><path d="M' + q + " 0V" + q + "H0" + '" fill="none" stroke="#bbb" stroke-width=".15"/></pattern></defs>';
      const c0 = Math.floor(x0 / q), c1 = Math.min(p.cols, Math.ceil((x0 + W) / q)), r0 = Math.floor(y0 / q), r1 = Math.min(p.rows, Math.ceil((y0 + H) / q));
      const fs = Math.min(q * 0.6, 4);
      for (let r = r0; r < r1; r++) {
        let x = c0;
        while (x < c1) {
          const v = g[r * p.cols + x]; let e = x; while (e < c1 && g[r * p.cols + e] === v) e++;
          const col = p.colores[v] || p.colores[0];
          s += '<rect x="' + (x * q).toFixed(2) + '" y="' + (r * q).toFixed(2) + '" width="' + ((e - x) * q).toFixed(2) + '" height="' + q.toFixed(2) + '" fill="' + aclarar(col.hex, 0.55) + '"/>';
          if (q >= 3.5) for (let k = x; k < e; k += Math.max(1, Math.round(15 / q))) {
            const cx = (k + 0.5) * q; if (cx < x0 || cx > x0 + W) continue;
            s += '<text x="' + cx.toFixed(2) + '" y="' + ((r + 0.5) * q + fs * 0.35).toFixed(2) + '" font-size="' + fs.toFixed(2) + '" text-anchor="middle" fill="' + contraste(aclarar(col.hex, 0.55)) + '">' + LETRA(v) + "</text>";
          }
          x = e;
        }
      }
      s += '<rect x="0" y="0" width="' + TW + '" height="' + TH + '" fill="url(#cq)"/>';
      /* Bordes entre colores */
      let bordes = "";
      for (let r = r0; r < r1; r++) for (let x = Math.max(c0, 0); x < Math.min(c1, p.cols - 1); x++) if (g[r * p.cols + x] !== g[r * p.cols + x + 1]) bordes += "M" + ((x + 1) * q).toFixed(2) + " " + (r * q).toFixed(2) + "v" + q.toFixed(2);
      for (let r = Math.max(r0, 0); r < Math.min(r1, p.rows - 1); r++) for (let x = c0; x < c1; x++) if (g[r * p.cols + x] !== g[(r + 1) * p.cols + x]) bordes += "M" + (x * q).toFixed(2) + " " + ((r + 1) * q).toFixed(2) + "h" + q.toFixed(2);
      if (bordes) s += '<path d="' + bordes + '" stroke="#000" stroke-width=".45" fill="none"/>';
      if (u) {
        s += u.ranuras.map(o => '<line x1="' + ((o.x + 1) * q) + '" y1="' + (o.r0 * q) + '" x2="' + ((o.x + 1) * q) + '" y2="' + (o.r1 * q) + '" stroke="#7B3FA0" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>').join("");
        s += u.escalones.map(o => '<line x1="' + ((o.x + 1) * q - q * 0.7) + '" y1="' + ((o.r + 1) * q) + '" x2="' + ((o.x + 1) * q + q * 0.7) + '" y2="' + ((o.r + 1) * q) + '" stroke="#E07A1F" stroke-width="1" stroke-linecap="round"/>').join("");
      }
      /* Cuadrícula de 5 cm y cruces de registro */
      for (let cx = 0; cx <= TW + 0.01; cx += 50) s += '<line x1="' + cx + '" y1="0" x2="' + cx + '" y2="' + TH + '" stroke="#6E8FD0" stroke-width=".3"/>';
      for (let cy = 0; cy <= TH + 0.01; cy += 50) s += '<line x1="0" y1="' + cy + '" x2="' + TW + '" y2="' + cy + '" stroke="#6E8FD0" stroke-width=".3"/>';
      for (let cx = 0; cx <= TW + 0.01; cx += 50) for (let cy = 0; cy <= TH + 0.01; cy += 50)
        s += '<circle cx="' + cx + '" cy="' + cy + '" r="1.6" fill="none" stroke="#000" stroke-width=".25"/><path d="M' + (cx - 2.4) + " " + cy + "h4.8M" + cx + " " + (cy - 2.4) + 'v4.8" stroke="#000" stroke-width=".25"/><text x="' + (cx + 1.8) + '" y="' + (cy - 1.2) + '" font-size="2.2">' + num(cx / 10, 0) + "," + num(cy / 10, 0) + "</text>";
      s += '<rect x="0" y="0" width="' + TW + '" height="' + TH + '" fill="none" stroke="#000" stroke-width=".6"/>';
      /* El dibujo se recorta al área de la hoja; el margen queda para las marcas de alineación. */
      const cid = "ch" + Math.round(x0) + "_" + Math.round(y0); s = '<clipPath id="' + cid + '"><rect x="' + x0 + '" y="' + (y0 - 3) + '" width="' + vx + '" height="' + (vy + 6) + '"/></clipPath><g clip-path="url(#' + cid + ')">' + s + "</g>";
      /* Marcas a ambos lados de cada hoja: cm desde abajo, para volver a calzar la plantilla con la última pasada tejida. */
      const xl = x0, xr = x0 + vx;
      for (let k = 0; k * 10 <= TH + 0.01; k++) {
        const y = TH - k * 10, largo = k % 5 ? 3 : 6;
        if (y < y0 - 2 || y > y0 + vy + 2) continue;
        s += '<path d="M' + (xl - largo) + " " + y + "H" + (xl - 0.6) + "M" + (xr + 0.6) + " " + y + "H" + (xr + largo) + '" stroke="#000" stroke-width=".3"/><text x="' + (xl - 6.5) + '" y="' + (y + 0.9) + '" font-size="2.6" text-anchor="end">' + k + '</text><text x="' + (xr + 6.5) + '" y="' + (y + 0.9) + '" font-size="2.6">' + k + "</text>";
      }
      return '<svg width="' + (vx + 2 * MG).toFixed(2) + 'mm" height="' + (vy + 6).toFixed(2) + 'mm" viewBox="' + (x0 - MG).toFixed(2) + " " + (y0 - 3).toFixed(2) + " " + (vx + 2 * MG).toFixed(2) + " " + (vy + 6).toFixed(2) + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">' + s + "</svg>";
    }
    function vTamano(id) {
      const p = patron(id); if (!p) return { html: '<p class="vacio">' + t("vacio") + "</p>" };
      const g = Uint8Array.from(p.celdas, ch => +ch), u = marcasReal ? uniones(g, p.cols, p.rows, p.cuadro) : null;
      const [PW, PH] = PAPEL[papel], M = 12, CAB = 12, W = PW - 2 * M - 2 * MG, H = PH - 2 * M - CAB - 6, SOLAPE = 10;
      const TW = p.cols * p.cuadro * 10, TH = p.rows * p.cuadro * 10;
      const nx = Math.max(1, Math.ceil((TW - W) / (W - SOLAPE)) + 1), ny = Math.max(1, Math.ceil((TH - H) / (H - SOLAPE)) + 1), tot = nx * ny;
      const hojaCss = 'style="width:' + PW + "mm;height:" + (PH - 0.5) + "mm;padding:" + M + 'mm"';
      const fin = p.girado ? { g: girarAtras(g, p.cols, p.rows), c: p.rows, r: p.cols } : { g, c: p.cols, r: p.rows };
      let portada = '<div class="hoja-real" ' + hojaCss + '><h2 style="margin:0 0 2mm">' + esc(p.nombre) + ": " + t("tr_titulo").toLowerCase() + '</h2><ul class="peq" style="margin:0 0 3mm;padding-left:5mm">' +
        "<li>" + (p.girado ? t("tr_p_tam_g", { a: num(TW / 10, 1), b: num(TH / 10, 1), c: num(TH / 10, 1), d: num(TW / 10, 1) }) : t("tr_p_tam", { a: num(TW / 10, 1), b: num(TH / 10, 1) })) + "</li>" +
        (p.girado ? "<li>" + t("tr_p_girado") + "</li>" : "") + "<li>" + t("tr_ayuda") + " " + t("tr_hojas", { n: tot }) + "</li><li>" + t("tr_p_unir") + "</li><li>" + t("tr_p_cuad", { q: num(p.cuadro, 2) }) + "</li><li>" + t("tr_p_urd") + "</li><li>" + t("tr_p_fijar") + "</li></ul>" +
        '<p class="peq" style="margin:0 0 3mm">' + p.colores.map((x, i) => '<span class="sw" style="background:' + aclarar(x.hex, 0.55) + '"></span><b>' + LETRA(i) + "</b> " + esc(x.nombre) + " ").join(" · ") + (u ? "<br>" + t("tr_uniones") : "") + "</p>" +
        '<div style="display:flex;gap:8mm;align-items:flex-start;flex-wrap:wrap">' +
        (p.girado ? '<figure style="margin:0"><figcaption class="peq">' + t("im_cuadro_vista") + "</figcaption>" + vistaChica(fin.g, fin.c, fin.r, p.colores, 80) + "</figure>" : "") +
        '<figure style="margin:0"><figcaption class="peq">' + t("im_telar_vista") + "</figcaption>" + vistaChica(g, p.cols, p.rows, p.colores, 80) + "</figure></div>" +
        '<p class="peq" style="margin:6mm 0 1mm">' + t("tr_regla") + "</p>" + svgRegla() + (p.desdeImagen ? '<p class="peq" style="margin-top:4mm">' + t("im_derechos") + "</p>" : "") + "</div>";
      let hojas = "", i = 0;
      for (let fy = 0; fy < ny; fy++) for (let fx = 0; fx < nx; fx++) {
        i++; const x0 = fx * (W - SOLAPE), y0 = fy * (H - SOLAPE);
        hojas += '<div class="hoja-real" ' + hojaCss + '><p class="peq" style="margin:0;line-height:1.3"><b>' + t("tr_hoja", { i, n: tot, f: fy + 1, c: fx + 1 }) + "</b><br>" + t("tr_hoja_nota") + "</p>" + hojaReal(p, g, u, x0, y0, W, H) + "</div>";
      }
      const opt = (v, txt) => '<option value="' + v + '"' + (papel === v ? " selected" : "") + ">" + txt + "</option>";
      return {
        html: '<div class="no-imprimir"><p><a href="#/patron/' + p.id + '">← ' + esc(p.nombre) + "</a></p><h1>" + t("tr_titulo") + '</h1><p class="suave">' + t("tr_ayuda") + " " + t("tr_hojas", { n: tot }) + "</p>" +
          '<div class="fila" style="align-items:flex-end"><div><label for="trp">' + t("tr_papel") + '</label><select id="trp">' + opt("carta", t("tr_carta")) + opt("a4", t("tr_a4")) + "</select></div>" +
          '<label class="casilla" style="margin:0"><input type="checkbox" id="trm"' + (marcasReal ? " checked" : "") + "> " + t("im_marcas") + "</label>" +
          '<button class="btn primario" onclick="print()">' + ic("imprimir") + t("pt_imprimir") + "</button></div></div>" +
          '<div class="hojas-real">' + portada + hojas + "</div>",
        montar(c) {
          let st = document.getElementById("pagina-real"); if (!st) { st = document.createElement("style"); st.id = "pagina-real"; document.head.appendChild(st); }
          st.textContent = "@media print{@page{size:" + PW + "mm " + PH + "mm;margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}.k-main,main{max-width:none!important;margin:0!important;padding:0!important}.k-app,.k-cuerpo{display:block!important}}";
          const quitar = () => { if (!/^#\/tamano\//.test(location.hash)) { st.remove(); window.removeEventListener("hashchange", quitar); } };
          window.addEventListener("hashchange", quitar);
          c.querySelector("#trp").onchange = e => { papel = e.target.value; K.render(); };
          c.querySelector("#trm").onchange = e => { marcasReal = e.target.checked; K.render(); };
        }
      };
    }
    return { vImagen, vTamano };
  }

  const CSS = ".im-rec canvas{display:block;max-width:100%;border-radius:6px;margin-bottom:.6rem}" +
    ".hojas-real{display:flex;flex-direction:column;gap:6mm;align-items:flex-start;overflow-x:auto}" +
    ".hoja-real{box-sizing:border-box;background:#fff;color:#000;overflow:hidden;font-family:sans-serif}.hoja-real svg{display:block}.hoja-real .sw{border-color:#000}" +
    "@media screen{.hoja-real{border:1px solid var(--borde);box-shadow:0 1px 4px rgba(0,0,0,.15);zoom:.6}}" +
    "@media print{.hojas-real{display:block;gap:0}.hoja-real{break-after:page;page-break-after:always;border:0}.hoja-real:last-child{break-after:auto;page-break-after:auto}}";
  if (typeof document !== "undefined" && !document.getElementById("imagen-css")) { const st = document.createElement("style"); st.id = "imagen-css"; st.textContent = CSS; document.head.appendChild(st); }

  window.TALLER.imagen = crearImagen;
})();
