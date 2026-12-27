/* Imposición para encuadernación manual: motor sin interfaz, reutilizable (Maqueteo Pro, ImpoSimple).
   Las posiciones se calculan simulando los dobleces del pliego, así cada esquema sale de la misma regla. */
(function (raiz) {
  "use strict";

  /* Esquemas: celdas del pliego (columnas × filas) y orden de dobleces. "v" = doblez vertical, "h" = horizontal. El último doblez es el lomo. */
  const ESQUEMAS = {
    folio: { cols: 2, filas: 1, dobleces: ["v"] },
    cuarto: { cols: 2, filas: 2, dobleces: ["h", "v"] },
    octavo: { cols: 4, filas: 2, dobleces: ["V", "h", "v"] },
    suelta: { cols: 1, filas: 1, dobleces: [] }
  };

  /* Papel en mm. Carta y oficio según uso en Chile. */
  const PAPELES = { A3: [297, 420], A4: [210, 297], A5: [148, 210], Carta: [215.9, 279.4], Oficio: [216, 330], Legal: [215.9, 355.6], Tabloide: [279.4, 431.8] };
  const UNIDADES = { mm: 1, cm: 10, in: 25.4, pt: 25.4 / 72 };
  const aMm = (v, u) => v * (UNIDADES[u] || 1), deMm = (v, u) => v / (UNIDADES[u] || 1);

  /* Simula los dobleces. Devuelve, por cara (A = frente impreso, B = reverso tal como se imprime), cada celda con:
     hoja (índice de hoja resultante, 0 = la de arriba), arriba (true: página impar de esa hoja) y rot (0 o 180). */
  const cacheSim = {};
  function simular(nombre) {
    if (cacheSim[nombre]) return cacheSim[nombre];
    const e = ESQUEMAS[nombre];
    let W = e.cols, H = e.filas;
    const paneles = [];
    for (let j = 0; j < e.filas; j++) for (let i = 0; i < e.cols; i++) paneles.push({ i, j, x: i, y: j, z: 0, vuelto: false, a: [1, 1] });
    let capas = 1;
    for (const d of e.dobleces) {
      for (const p of paneles) {
        if (d === "v" || d === "V") {
          if (d === "V" ? p.x >= W / 2 : p.x < W / 2) { p.x = d === "V" ? W - 1 - p.x : W - 1 - p.x - W / 2; p.a = [-p.a[0], p.a[1]]; p.vuelto = !p.vuelto; p.z = 2 * capas - 1 - p.z; }
          else if (d === "V") { /* queda fija la mitad izquierda */ } else p.x -= W / 2;
        } else {
          if (p.y < H / 2) { p.y = H - 1 - p.y - H / 2; p.a = [p.a[0], -p.a[1]]; p.vuelto = !p.vuelto; p.z = 2 * capas - 1 - p.z; }
          else p.y -= H / 2;
        }
      }
      if (d === "v" || d === "V") W /= 2; else H /= 2;
      capas *= 2;
    }
    // Hoja n de arriba hacia abajo: la capa con z mayor es la hoja 0
    const caras = { A: [], B: [] };
    for (const p of paneles) {
      const hoja = capas - 1 - p.z;
      // Matriz de lectura (diagonal): frente arriba = A; frente abajo = Mx·A; reverso arriba = A·Mx; reverso abajo = Mx·A·Mx
      const sx = p.a[0], sy = p.a[1], rot = (x, y) => (x < 0 && y < 0 ? 180 : 0);
      caras.A.push({ col: p.i, fila: p.j, hoja, arriba: !p.vuelto, rot: p.vuelto ? rot(-sx, sy) : rot(sx, sy) });
      caras.B.push({ col: e.cols - 1 - p.i, fila: p.j, hoja, arriba: p.vuelto, rot: p.vuelto ? rot(-sx, sy) : rot(sx, sy) });
    }
    return (cacheSim[nombre] = { cols: e.cols, filas: e.filas, hojas: capas, caras });
  }

  /* Hojas por cuadernillo sugeridas según gramaje (estimación de práctica de taller, no verificada) */
  function sugerirHojas(gramaje, esquema) {
    const g = +gramaje || 80;
    let s = g <= 80 ? 5 : g <= 100 ? 4 : g <= 120 ? 3 : g <= 160 ? 2 : 1;
    if (esquema === "cuarto") s = Math.max(1, Math.floor(s / 2));
    if (esquema === "octavo") s = 1;
    return s;
  }
  /* Máximo de hojas para un librillo grapado (estimación) */
  const maxGrapado = gramaje => { const g = +gramaje || 80; return g <= 80 ? 12 : g <= 100 ? 10 : g <= 120 ? 8 : 5; };
  /* Grosor aproximado de una hoja en mm (estimación: 80 g ≈ 0,1 mm) */
  const grosor = gramaje => (+gramaje || 80) * 0.00125;

  /* Plan completo. op: { paginas, esquema, modo: "librillo" | "cuadernillos" | "suelta", hojas (por cuadernillo), blancosInicio }
     Devuelve { cuadernillos: [{ n, desde, hasta, hojas: [{ k, A: [celdas], B: [celdas] }] }], total, relleno } con celdas { col, fila, pag (índice 0.. o -1 en blanco), rot } */
  function planificar(op) {
    const esq = op.modo === "suelta" ? "suelta" : op.esquema, sim = simular(esq);
    const porHoja = 2 * sim.cols * sim.filas, blancos = Math.max(0, op.blancosInicio | 0);
    const totalReal = op.paginas + blancos;
    let s = op.modo === "librillo" ? Math.max(1, Math.ceil(totalReal / porHoja)) : op.modo === "suelta" ? 1 : Math.max(1, op.hojas | 0);
    const porCuad = porHoja * s, nCuad = Math.max(1, Math.ceil(totalReal / porCuad)), total = nCuad * porCuad;
    const L = sim.hojas, cuadernillos = [];
    const pagina = i => { const p = i - blancos; return p >= 0 && p < op.paginas ? p : -1; };
    for (let c = 0; c < nCuad; c++) {
      const base = c * porCuad;
      // Orden de hojas resultantes (leaves): primera mitad de cada pliego de afuera hacia adentro, luego la segunda mitad de adentro hacia afuera
      const posHoja = {}; let n = 0;
      if (esq === "suelta") posHoja["0:0"] = 0;
      else {
        for (let k = 0; k < s; k++) for (let h = 0; h < L / 2; h++) posHoja[k + ":" + h] = n++;
        for (let k = s - 1; k >= 0; k--) for (let h = L / 2; h < L; h++) posHoja[k + ":" + h] = n++;
      }
      const hojas = [];
      for (let k = 0; k < s; k++) {
        const cara = lado => sim.caras[lado].map(x => { const leaf = posHoja[k + ":" + x.hoja]; return { col: x.col, fila: x.fila, rot: x.rot, pag: pagina(base + 2 * leaf + (x.arriba ? 0 : 1)) }; });
        hojas.push({ k, A: cara("A"), B: cara("B") });
      }
      cuadernillos.push({ n: c + 1, desde: base, hasta: base + porCuad - 1, hojas });
    }
    return { cuadernillos, total, relleno: total - totalReal, hojasPorCuadernillo: s, cols: sim.cols, filas: sim.filas, esquema: esq };
  }

  /* Cuántos pliegos (unidades plegables) caben en el papel */
  function encajar(papelW, papelH, unidadW, unidadH, separacion) {
    const g = separacion || 0;
    const n = (L, u) => u <= 0 ? 0 : Math.max(0, Math.floor((L + g) / (u + g)));
    return { cols: n(papelW, unidadW), filas: n(papelH, unidadH), total: n(papelW, unidadW) * n(papelH, unidadH) };
  }

  const IMPO = { ESQUEMAS, PAPELES, UNIDADES, aMm, deMm, simular, sugerirHojas, maxGrapado, grosor, planificar, encajar };
  raiz.IMPO = IMPO;
  if (typeof module !== "undefined" && module.exports) module.exports = IMPO;
})(typeof window !== "undefined" ? window : globalThis);
