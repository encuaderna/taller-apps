/* CajaLibro Fácil: cálculo de cajas para libros a medida. Usa Kit (../kit/kit.js) y DATOS (datos.js). */
(function () {
  "use strict";
  const { TIPOS, MATERIALES, PRESETS, LAMINAS, MONEDAS, PASOS, CONSEJOS, CHECKLIST, ALERTAS } = window.DATOS;
  const K = window.Kit, t = K.t, L = K.L, esc = K.esc, ic = K.ic;

  const TX = {
    es: {
      n_disenar: "Diseñar", n_proyectos: "Proyectos", n_materiales: "Materiales", n_mas: "Más",
      lema: "Calcula las piezas de una caja a la medida de tu libro, paso a paso.",
      dedicatoria: "Dedicado a mi ahijada, a quien le gusta encuadernar. Abierto para quien desee usarlo.",
      paso: "Paso {n} de 4", p1: "Medidas del libro", p2: "Tipo de caja", p3: "Material", p4: "Resultados",
      siguiente: "Siguiente", anterior: "Anterior", nuevo_diseno: "Empezar de nuevo", nuevo_conf: "Se borrarán las medidas y opciones del diseño actual (los proyectos guardados no cambian).",
      alto: "Alto del libro (mm)", ancho: "Ancho del libro (mm)", grosor: "Grosor del libro (mm)", mide: "Mide en tres puntos y usa la medida mayor.",
      falta: "Escribe una medida mayor que 0.", formatos: "Formatos comunes", holgura: "Holgura", h1: "Ajustada (1 mm)", h2: "Normal (2 mm)", h3: "Holgada (3 mm)",
      holgura_ayuda: "Espacio extra para que el libro entre sin roce. Se suma al alto, ancho y grosor.",
      recientes: "Cálculos recientes", usar: "Usar estas medidas", sin_recientes: "Aún no hay cálculos.",
      tapa_prof: "Alto de la tapa", tapa_completa: "Cubre toda la base", tapa_parcial: "Cubre parte de la base", tapa_mm: "Alto de la tapa (mm)",
      n_libros: "Cantidad de libros (de pie, uno junto a otro)",
      material: "Material de la caja", espesor: "Grosor real (mm)", espesor_ayuda: "Mídelo con pie de metro si puedes; cambia las medidas finales.", gestionar: "Editar mis materiales",
      unidades: "Unidades", resumen: "Resumen",
      t_piezas: "Lista de cortes", pieza: "Pieza", descripcion: "Descripción", cant: "Cant.", medida: "Medida final (alto × ancho)",
      g_carton: "Cartón", g_forro: "Forro (papel o tela)", exterior: "Medidas exteriores aproximadas: {a} × {b} × {c} {u}",
      alerta45: "Tu material mide más de 3 mm. Corta a 45° los bordes que se unen en las esquinas, o arma a tope como en esta tabla (las medidas ya compensan el grosor).",
      referencia: "Medidas de referencia: haz una prueba con cartón de descarte antes de cortar el material bueno.",
      d_cara: "Caras grandes del estuche", d_cabpie: "Cubren cabeza y pie", d_fondo: "Lado cerrado, frente al lomo", d_suelo: "Fondo", d_pared_l: "Paredes a lo alto", d_pared_c: "Paredes a lo ancho, cubren los extremos",
      d_techo: "Techo de la tapa", d_frente: "Pared del frente", d_tapas: "Tapas de la cubierta", d_lomo: "Lomo de la cubierta", d_tela: "Tela que forra la cubierta", d_forro: "Una pieza envolvente",
      d_plancha: "Plancha completa: 4 paneles, solapas y pestaña", d_bisagra: "Separación de bisagra: {g} mm entre cada tapa y el lomo.", d_ceja: "La cubierta sobresale {s} mm en cabeza, pie y frente.",
      d_manillas: "Manillas: óvalos de 80 × 25 mm en los paneles cortos.", d_solapa: "Solapas: {s} mm (la mitad del ancho interior).",
      pz_cara: "Cara grande", pz_cabpie: "Tira de cabeza y pie", pz_fondo: "Tira del fondo", pz_suelo_base: "Fondo de la base", pz_larga_base: "Pared larga (base)", pz_corta_base: "Pared corta (base)",
      pz_techo: "Techo de la tapa", pz_larga_tapa: "Pared larga (tapa)", pz_corta_tapa: "Pared corta (tapa)", pz_suelo1: "Fondo bandeja interior", pz_frente1: "Frente bandeja interior", pz_cabpie1: "Cabeza y pie bandeja interior",
      pz_suelo2: "Fondo bandeja exterior", pz_frente2: "Frente bandeja exterior", pz_cabpie2: "Cabeza y pie bandeja exterior", pz_tapas: "Tapa de la cubierta", pz_lomo: "Lomo de la cubierta", pz_tela: "Tela de la cubierta",
      pz_suelo: "Fondo de la bandeja", pz_larga: "Pared larga", pz_corta: "Pared corta", pz_basetapa: "Base y tapa de la cubierta", pz_plancha: "Plancha de corrugado", pz_forro: "Forro", pz_forro_base: "Forro de la base", pz_forro_tapa: "Forro de la tapa",
      vista3d: "Vista de la caja", girar: "Girar", inclinar: "Inclinar", diagrama: "Pieza seleccionada", elige_pieza: "Toca una fila de la tabla para ver esa pieza con sus cotas.",
      esquema: "Todas las piezas a escala", guardar_png: "Guardar diagrama (PNG)",
      t_lamina: "Aprovechamiento de lámina", lamina: "Tamaño de lámina", girar_piezas: "Permitir girar piezas (ignora la dirección de la fibra)", corte: "Ancho de corte entre piezas (mm)",
      laminas_n: "Láminas necesarias: {n} · aprovechamiento {p} %", no_cabe: "{n} pieza(s) no caben en esta lámina; usa una más grande.",
      t_costo: "Costo estimado", moneda: "Moneda", precio_m2: "Precio del cartón por m²", precio_forro: "Precio del forro por m²", area: "Área", total: "Total", costo_nota: "Área de las piezas, sin desperdicio. Para comprar, guíate por las láminas necesarias.",
      t_pasos: "Instrucciones de montaje", hechos: "{h} de {n} pasos hechos", faltan: "Siguiente: {p}",
      t_consejos: "Consejos de fabricación", t_check: "Antes de cortar", t_alertas: "Condiciones del taller",
      imprimir: "Imprimir lista de cortes", csv: "Reporte para proveedor (CSV)", plantilla: "Plantilla a escala 1:1", papel: "Papel",
      plantilla_ayuda: "Imprime al 100 % («tamaño real», sin ajustar a la página). Comprueba la línea de 50 mm con una regla. Las piezas grandes se dividen en partes numeradas.",
      plantilla_imprimir: "Imprimir plantilla", control: "Línea de control: 50 mm", parte: "parte {a}/{b}",
      guardar_proy: "Guardar como proyecto", actualizar_proy: "Guardar cambios en «{n}»", nombre_proy: "Nombre del proyecto", proy_ok: "Proyecto guardado.",
      proyectos: "Mis proyectos", sin_proy: "Aún no guardas proyectos. Diseña una caja y usa «Guardar como proyecto».", abrir: "Abrir", duplicar: "Duplicar", copia_de: "Copia de {n}",
      eliminar_proy: "Se borrará «{n}» con sus versiones y fotos.", versiones: "Versiones", restaurar: "Restaurar", restaurar_conf: "El diseño volverá a esta versión. La actual queda guardada como otra versión.",
      fotos: "Fotos", foto_add: "Agregar foto", foto_bajar: "Descargar", foto_borrar: "¿Borrar esta foto?", foto_ayuda: "Las fotos quedan en este dispositivo. Para compartirlas, descárgalas y súbelas donde quieras.",
      materiales: "Mis materiales", mat_ayuda: "Agrega los cartones que usas, con su grosor, precio y proveedor. El precio por m² se usa en el costo.",
      mat_nombre: "Nombre", mat_espesor: "Grosor (mm)", mat_precio: "Precio por m²", mat_proveedor: "Proveedor", mat_nota: "Nota", agregar: "Agregar material", base: "de partida", comparar: "Comparación",
      falta_nombre: "Escribe un nombre.", mas: "Más", consejos_desc: "Consejos, revisión antes de cortar y condiciones del taller.", volver_taller: "Apps del taller",
      donde_quede: "Continúas donde quedaste."
    },
    en: {
      n_disenar: "Design", n_proyectos: "Projects", n_materiales: "Materials", n_mas: "More",
      lema: "Work out the pieces of a box made to fit your book, step by step.",
      dedicatoria: "Dedicated to my goddaughter, who loves bookbinding. Open to anyone who wants to use it.",
      paso: "Step {n} of 4", p1: "Book size", p2: "Box type", p3: "Material", p4: "Results",
      siguiente: "Next", anterior: "Back", nuevo_diseno: "Start over", nuevo_conf: "The current design’s measurements and options will be cleared (saved projects do not change).",
      alto: "Book height (mm)", ancho: "Book width (mm)", grosor: "Book thickness (mm)", mide: "Measure at three points and use the largest.",
      falta: "Enter a value greater than 0.", formatos: "Common sizes", holgura: "Clearance", h1: "Snug (1 mm)", h2: "Normal (2 mm)", h3: "Loose (3 mm)",
      holgura_ayuda: "Extra room so the book goes in without rubbing. Added to height, width and thickness.",
      recientes: "Recent calculations", usar: "Use these measurements", sin_recientes: "No calculations yet.",
      tapa_prof: "Lid depth", tapa_completa: "Covers the whole base", tapa_parcial: "Covers part of the base", tapa_mm: "Lid depth (mm)",
      n_libros: "Number of books (upright, side by side)",
      material: "Box material", espesor: "Real thickness (mm)", espesor_ayuda: "Measure it with a caliper if you can; it changes the final sizes.", gestionar: "Edit my materials",
      unidades: "Units", resumen: "Summary",
      t_piezas: "Cut list", pieza: "Piece", descripcion: "Description", cant: "Qty", medida: "Final size (height × width)",
      g_carton: "Board", g_forro: "Covering (paper or cloth)", exterior: "Approximate outside size: {a} × {b} × {c} {u}",
      alerta45: "Your material is thicker than 3 mm. Mitre the joining edges at 45°, or butt-join them as in this table (the sizes already allow for the thickness).",
      referencia: "Reference sizes: make a test in scrap board before cutting the good material.",
      d_cara: "Large sides of the slipcase", d_cabpie: "Close head and tail", d_fondo: "Closed side, opposite the spine", d_suelo: "Floor", d_pared_l: "Walls along the height", d_pared_c: "Walls along the width, covering the ends",
      d_techo: "Top of the lid", d_frente: "Fore-edge wall", d_tapas: "Case boards", d_lomo: "Case spine", d_tela: "Cloth covering the case", d_forro: "One wrap-around piece",
      d_plancha: "Whole sheet: 4 panels, flaps and glue tab", d_bisagra: "Joint gap: {g} mm between each board and the spine.", d_ceja: "The case overhangs {s} mm at head, tail and fore-edge.",
      d_manillas: "Handles: 80 × 25 mm ovals on the short panels.", d_solapa: "Flaps: {s} mm (half the inside width).",
      pz_cara: "Large side", pz_cabpie: "Head and tail strip", pz_fondo: "Back strip", pz_suelo_base: "Base floor", pz_larga_base: "Long wall (base)", pz_corta_base: "Short wall (base)",
      pz_techo: "Lid top", pz_larga_tapa: "Long wall (lid)", pz_corta_tapa: "Short wall (lid)", pz_suelo1: "Inner tray floor", pz_frente1: "Inner tray fore-edge", pz_cabpie1: "Inner tray head and tail",
      pz_suelo2: "Outer tray floor", pz_frente2: "Outer tray fore-edge", pz_cabpie2: "Outer tray head and tail", pz_tapas: "Case board", pz_lomo: "Case spine", pz_tela: "Case cloth",
      pz_suelo: "Tray floor", pz_larga: "Long wall", pz_corta: "Short wall", pz_basetapa: "Case base and lid", pz_plancha: "Corrugated sheet", pz_forro: "Covering", pz_forro_base: "Base covering", pz_forro_tapa: "Lid covering",
      vista3d: "Box view", girar: "Turn", inclinar: "Tilt", diagrama: "Selected piece", elige_pieza: "Tap a table row to see that piece with its dimensions.",
      esquema: "All pieces to scale", guardar_png: "Save diagram (PNG)",
      t_lamina: "Sheet usage", lamina: "Sheet size", girar_piezas: "Allow rotating pieces (ignores grain direction)", corte: "Cut width between pieces (mm)",
      laminas_n: "Sheets needed: {n} · usage {p} %", no_cabe: "{n} piece(s) do not fit this sheet; use a larger one.",
      t_costo: "Estimated cost", moneda: "Currency", precio_m2: "Board price per m²", precio_forro: "Covering price per m²", area: "Area", total: "Total", costo_nota: "Area of the pieces, without waste. To buy, go by the sheets needed.",
      t_pasos: "Assembly steps", hechos: "{h} of {n} steps done", faltan: "Next: {p}",
      t_consejos: "Making tips", t_check: "Before cutting", t_alertas: "Workshop conditions",
      imprimir: "Print cut list", csv: "Supplier report (CSV)", plantilla: "1:1 template", papel: "Paper",
      plantilla_ayuda: "Print at 100 % (“actual size”, no fit to page). Check the 50 mm line with a ruler. Large pieces are split into numbered parts.",
      plantilla_imprimir: "Print template", control: "Check line: 50 mm", parte: "part {a}/{b}",
      guardar_proy: "Save as project", actualizar_proy: "Save changes to “{n}”", nombre_proy: "Project name", proy_ok: "Project saved.",
      proyectos: "My projects", sin_proy: "No projects saved yet. Design a box and use “Save as project”.", abrir: "Open", duplicar: "Duplicate", copia_de: "Copy of {n}",
      eliminar_proy: "“{n}” will be deleted with its versions and photos.", versiones: "Versions", restaurar: "Restore", restaurar_conf: "The design will go back to this version. The current one is kept as another version.",
      fotos: "Photos", foto_add: "Add photo", foto_bajar: "Download", foto_borrar: "Delete this photo?", foto_ayuda: "Photos stay on this device. To share them, download and upload them wherever you like.",
      materiales: "My materials", mat_ayuda: "Add the boards you use, with thickness, price and supplier. The price per m² is used for costs.",
      mat_nombre: "Name", mat_espesor: "Thickness (mm)", mat_precio: "Price per m²", mat_proveedor: "Supplier", mat_nota: "Note", agregar: "Add material", base: "default", comparar: "Comparison",
      falta_nombre: "Enter a name.", mas: "More", consejos_desc: "Tips, checks before cutting and workshop conditions.", volver_taller: "Workshop apps",
      donde_quede: "You are where you left off."
    },
    pt: {
      n_disenar: "Desenhar", n_proyectos: "Projetos", n_materiales: "Materiais", n_mas: "Mais",
      lema: "Calcule as peças de uma caixa sob medida para o seu livro, passo a passo.",
      dedicatoria: "Dedicado à minha afilhada, que gosta de encadernar. Aberto a quem quiser usar.",
      paso: "Passo {n} de 4", p1: "Medidas do livro", p2: "Tipo de caixa", p3: "Material", p4: "Resultados",
      siguiente: "Próximo", anterior: "Voltar", nuevo_diseno: "Começar de novo", nuevo_conf: "As medidas e opções do desenho atual serão apagadas (os projetos salvos não mudam).",
      alto: "Altura do livro (mm)", ancho: "Largura do livro (mm)", grosor: "Espessura do livro (mm)", mide: "Meça em três pontos e use a maior medida.",
      falta: "Digite um valor maior que 0.", formatos: "Formatos comuns", holgura: "Folga", h1: "Justa (1 mm)", h2: "Normal (2 mm)", h3: "Folgada (3 mm)",
      holgura_ayuda: "Espaço extra para o livro entrar sem raspar. É somado à altura, largura e espessura.",
      recientes: "Cálculos recentes", usar: "Usar estas medidas", sin_recientes: "Ainda não há cálculos.",
      tapa_prof: "Altura da tampa", tapa_completa: "Cobre toda a base", tapa_parcial: "Cobre parte da base", tapa_mm: "Altura da tampa (mm)",
      n_libros: "Quantidade de livros (em pé, lado a lado)",
      material: "Material da caixa", espesor: "Espessura real (mm)", espesor_ayuda: "Meça com paquímetro se puder; muda as medidas finais.", gestionar: "Editar meus materiais",
      unidades: "Unidades", resumen: "Resumo",
      t_piezas: "Lista de cortes", pieza: "Peça", descripcion: "Descrição", cant: "Qtd.", medida: "Medida final (altura × largura)",
      g_carton: "Papelão", g_forro: "Forro (papel ou tecido)", exterior: "Medidas externas aproximadas: {a} × {b} × {c} {u}",
      alerta45: "Seu material tem mais de 3 mm. Corte a 45° as bordas que se unem nos cantos, ou monte de topo como nesta tabela (as medidas já compensam a espessura).",
      referencia: "Medidas de referência: faça um teste com papelão de sobra antes de cortar o material bom.",
      d_cara: "Faces grandes do estojo", d_cabpie: "Fecham cabeça e pé", d_fondo: "Lado fechado, oposto à lombada", d_suelo: "Fundo", d_pared_l: "Paredes no sentido da altura", d_pared_c: "Paredes no sentido da largura, cobrem as pontas",
      d_techo: "Topo da tampa", d_frente: "Parede da frente", d_tapas: "Capas da cobertura", d_lomo: "Lombada da cobertura", d_tela: "Tecido que forra a cobertura", d_forro: "Uma peça envolvente",
      d_plancha: "Chapa inteira: 4 painéis, abas e aba de colagem", d_bisagra: "Espaço da charneira: {g} mm entre cada capa e a lombada.", d_ceja: "A cobertura sobra {s} mm na cabeça, no pé e na frente.",
      d_manillas: "Alças: ovais de 80 × 25 mm nos painéis curtos.", d_solapa: "Abas: {s} mm (metade da largura interna).",
      pz_cara: "Face grande", pz_cabpie: "Tira de cabeça e pé", pz_fondo: "Tira do fundo", pz_suelo_base: "Fundo da base", pz_larga_base: "Parede longa (base)", pz_corta_base: "Parede curta (base)",
      pz_techo: "Topo da tampa", pz_larga_tapa: "Parede longa (tampa)", pz_corta_tapa: "Parede curta (tampa)", pz_suelo1: "Fundo da bandeja interna", pz_frente1: "Frente da bandeja interna", pz_cabpie1: "Cabeça e pé da bandeja interna",
      pz_suelo2: "Fundo da bandeja externa", pz_frente2: "Frente da bandeja externa", pz_cabpie2: "Cabeça e pé da bandeja externa", pz_tapas: "Capa da cobertura", pz_lomo: "Lombada da cobertura", pz_tela: "Tecido da cobertura",
      pz_suelo: "Fundo da bandeja", pz_larga: "Parede longa", pz_corta: "Parede curta", pz_basetapa: "Base e tampa da cobertura", pz_plancha: "Chapa de ondulado", pz_forro: "Forro", pz_forro_base: "Forro da base", pz_forro_tapa: "Forro da tampa",
      vista3d: "Vista da caixa", girar: "Girar", inclinar: "Inclinar", diagrama: "Peça selecionada", elige_pieza: "Toque uma linha da tabela para ver essa peça com as cotas.",
      esquema: "Todas as peças em escala", guardar_png: "Salvar diagrama (PNG)",
      t_lamina: "Aproveitamento da chapa", lamina: "Tamanho da chapa", girar_piezas: "Permitir girar peças (ignora a direção da fibra)", corte: "Largura de corte entre peças (mm)",
      laminas_n: "Chapas necessárias: {n} · aproveitamento {p} %", no_cabe: "{n} peça(s) não cabem nesta chapa; use uma maior.",
      t_costo: "Custo estimado", moneda: "Moeda", precio_m2: "Preço do papelão por m²", precio_forro: "Preço do forro por m²", area: "Área", total: "Total", costo_nota: "Área das peças, sem desperdício. Para comprar, guie-se pelas chapas necessárias.",
      t_pasos: "Instruções de montagem", hechos: "{h} de {n} passos feitos", faltan: "Próximo: {p}",
      t_consejos: "Dicas de fabricação", t_check: "Antes de cortar", t_alertas: "Condições da oficina",
      imprimir: "Imprimir lista de cortes", csv: "Relatório para fornecedor (CSV)", plantilla: "Molde em escala 1:1", papel: "Papel",
      plantilla_ayuda: "Imprima a 100 % («tamanho real», sem ajustar à página). Confira a linha de 50 mm com uma régua. Peças grandes são divididas em partes numeradas.",
      plantilla_imprimir: "Imprimir molde", control: "Linha de controle: 50 mm", parte: "parte {a}/{b}",
      guardar_proy: "Salvar como projeto", actualizar_proy: "Salvar mudanças em «{n}»", nombre_proy: "Nome do projeto", proy_ok: "Projeto salvo.",
      proyectos: "Meus projetos", sin_proy: "Você ainda não salvou projetos. Desenhe uma caixa e use «Salvar como projeto».", abrir: "Abrir", duplicar: "Duplicar", copia_de: "Cópia de {n}",
      eliminar_proy: "«{n}» será apagado com suas versões e fotos.", versiones: "Versões", restaurar: "Restaurar", restaurar_conf: "O desenho voltará a esta versão. A atual fica salva como outra versão.",
      fotos: "Fotos", foto_add: "Adicionar foto", foto_bajar: "Baixar", foto_borrar: "Apagar esta foto?", foto_ayuda: "As fotos ficam neste aparelho. Para compartilhar, baixe e envie onde quiser.",
      materiales: "Meus materiais", mat_ayuda: "Adicione os papelões que você usa, com espessura, preço e fornecedor. O preço por m² é usado no custo.",
      mat_nombre: "Nome", mat_espesor: "Espessura (mm)", mat_precio: "Preço por m²", mat_proveedor: "Fornecedor", mat_nota: "Nota", agregar: "Adicionar material", base: "padrão", comparar: "Comparação",
      falta_nombre: "Digite um nome.", mas: "Mais", consejos_desc: "Dicas, revisão antes de cortar e condições da oficina.", volver_taller: "Apps da oficina",
      donde_quede: "Você continua de onde parou."
    }
  };

  /* ---------- Estado ---------- */
  const BASE = { paso: 1, alto: 0, ancho: 0, grosor: 0, holgura: 2, tipo: "", tapaModo: "completa", tapaMm: 30, nLibros: 10, mat: "gris2", espesor: 2, unidad: "mm", lamina: 0, girar: false, kerf: 3, precio: 0, precioForro: 0, sel: -1, pasosHechos: [], proyecto: null };
  let E = null;
  const guardarE = () => K.set("diseno", E);
  const tipo = id => TIPOS.find(x => x.id === id);
  const misMats = () => {
    const extra = K.get("materiales", []), ajustes = K.get("matAjustes", {});
    return MATERIALES.map(m => Object.assign({ base: true, precio: 0, proveedor: "" }, m, { nombre: L(m.nombre), nota: L(m.nota) }, ajustes[m.id] || {})).concat(extra);
  };
  const mat = id => misMats().find(m => m.id === id);
  const r1 = x => Math.round(x * 10) / 10;
  const loc = () => K.lang === "pt" ? "pt-BR" : K.lang === "en" ? "en" : "es-CL";
  const num = x => r1(x).toLocaleString(loc());
  const conU = x => E.unidad === "cm" ? (Math.round(x) / 10).toLocaleString(loc(), { maximumFractionDigits: 2 }) : num(x);
  const fmtM = (v, m) => { try { return new Intl.NumberFormat(loc(), { style: "currency", currency: m, maximumFractionDigits: ["CLP", "COP", "ARS", "UYU", "PEN"].includes(m) ? 0 : 2 }).format(v || 0); } catch (e) { return m + " " + num(v); } };

  /* ---------- Cálculo de piezas ---------- */
  function calcular(e) {
    const c = +e.holgura || 0, tk = +e.espesor || 0, v = 15;
    const Hi = (+e.alto || 0) + c, Wi = (+e.ancho || 0) + c, P = (+e.grosor || 0) + c;
    const piezas = [], notas = [], cubos = [];
    const pz = (k, d, cant, a, b, grupo) => piezas.push({ nombre: t("pz_" + k), desc: d, cant, a: r1(a), b: r1(b), grupo: grupo || "carton" });
    const caja = (x, y, z, dx, dy, dz, tono) => cubos.push([x, y, z, dx, dy, dz, tono || 0]);
    let ext = [0, 0, 0];
    const bandeja4 = (x0, z0, y0, h, w, p, tono) => { // fondo + 4 paredes (h: a lo alto, w: a lo ancho, p: profundidad interior)
      caja(x0, y0, z0, w + 2 * tk, tk, h + 2 * tk, tono);
      caja(x0, y0 + tk, z0 + tk, tk, p, h, tono); caja(x0 + w + tk, y0 + tk, z0 + tk, tk, p, h, tono);
      caja(x0, y0 + tk, z0, w + 2 * tk, p, tk, tono); caja(x0, y0 + tk, z0 + h + tk, w + 2 * tk, p, tk, tono);
    };
    const bandeja3 = (x0, z0, y0, h, w, p, tono) => { // abierta por el lado del lomo (x0)
      caja(x0, y0, z0, w + tk, tk, h + 2 * tk, tono);
      caja(x0 + w, y0 + tk, z0 + tk, tk, p, h, tono);
      caja(x0, y0 + tk, z0, w + tk, p, tk, tono); caja(x0, y0 + tk, z0 + h + tk, w + tk, p, tk, tono);
    };
    if (e.tipo === "estuche") {
      pz("cara", t("d_cara"), 2, Hi + 2 * tk, Wi + tk);
      pz("cabpie", t("d_cabpie"), 2, P, Wi + tk);
      pz("fondo", t("d_fondo"), 1, Hi, P);
      ext = [Hi + 2 * tk, Wi + tk, P + 2 * tk];
      pz("forro", t("d_forro"), 1, ext[0] + 2 * v, 2 * ext[1] + ext[2] + 2 * v, "forro");
      // x: ancho, y: grosor (vertical en la vista), z: alto
      caja(0, 0, 0, Wi + tk, tk, Hi + 2 * tk); caja(0, P + tk, 0, Wi + tk, tk, Hi + 2 * tk, 1);
      caja(0, tk, 0, Wi + tk, P, tk); caja(0, tk, Hi + tk, Wi + tk, P, tk); caja(Wi, tk, tk, tk, P, Hi);
    } else if (e.tipo === "tapa") {
      pz("suelo_base", t("d_suelo"), 1, Hi + 2 * tk, Wi + 2 * tk);
      pz("larga_base", t("d_pared_l"), 2, P, Hi);
      pz("corta_base", t("d_pared_c"), 2, P, Wi + 2 * tk);
      const LH = Hi + 2 * tk + 1, LW = Wi + 2 * tk + 1, ld = e.tapaModo === "parcial" ? Math.min(+e.tapaMm || 30, P + tk) : P + tk;
      pz("techo", t("d_techo"), 1, LH + 2 * tk, LW + 2 * tk);
      pz("larga_tapa", t("d_pared_l"), 2, ld, LH);
      pz("corta_tapa", t("d_pared_c"), 2, ld, LW + 2 * tk);
      ext = [LH + 2 * tk, LW + 2 * tk, P + tk];
      pz("forro", t("d_forro"), 1, Hi + 2 * tk + 2 * (P + tk) + 2 * v, Wi + 2 * tk + 2 * (P + tk) + 2 * v, "forro"); piezas[piezas.length - 1].nombre = t("pz_forro_base");
      pz("forro_tapa", t("d_forro"), 1, LH + 2 * tk + 2 * (ld + tk) + 2 * v, LW + 2 * tk + 2 * (ld + tk) + 2 * v, "forro");
      bandeja4(0, 0, 0, Hi, Wi, P);
      const alza = P + tk + 25; // tapa levantada para verla
      caja(-tk - 0.5, alza + ld, -tk - 0.5, LW + 2 * tk, tk, LH + 2 * tk, 1);
      caja(-tk - 0.5, alza, -tk - 0.5, tk, ld, LH + 2 * tk, 1); caja(LW + tk - 0.5 - tk, alza, -tk - 0.5, tk, ld, LH + 2 * tk, 1);
      caja(-tk - 0.5, alza, -tk - 0.5, LW + 2 * tk, ld, tk, 1); caja(-tk - 0.5, alza, LH + tk - 0.5, LW + 2 * tk, ld, tk, 1);
    } else if (e.tipo === "almeja") {
      pz("suelo1", t("d_suelo"), 1, Hi + 2 * tk, Wi + tk);
      pz("frente1", t("d_frente"), 1, P, Hi);
      pz("cabpie1", t("d_cabpie"), 2, P, Wi + tk);
      const H1 = Hi + 2 * tk, W1 = Wi + tk, D1 = P + tk;
      const Ho = H1 + 1, Wo = W1 + 1, Po = D1 + 1;
      pz("suelo2", t("d_suelo"), 1, Ho + 2 * tk, Wo + tk);
      pz("frente2", t("d_frente"), 1, Po, Ho);
      pz("cabpie2", t("d_cabpie"), 2, Po, Wo + tk);
      const H2 = Ho + 2 * tk, W2 = Wo + tk, D2 = Po + tk, s = 2, g = r1(2 * tk);
      pz("tapas", t("d_tapas"), 2, H2 + 2 * s, W2 + s);
      pz("lomo", t("d_lomo"), 1, H2 + 2 * s, D2 + tk);
      pz("tela", t("d_tela"), 1, H2 + 2 * s + 2 * v, 2 * (W2 + s) + 2 * g + D2 + tk + 2 * v, "forro");
      notas.push(t("d_bisagra", { g: num(g) }), t("d_ceja", { s }));
      ext = [H2 + 2 * s, W2 + s + tk, D2 + 2 * tk];
      // abierta y plana: tapa A | lomo | tapa B
      const BW = W2 + s, BH = H2 + 2 * s, SW = D2 + tk;
      caja(0, 0, 0, BW, tk, BH, 1); caja(BW + g, 0, 0, SW, tk, BH, 1); caja(BW + g + SW + g, 0, 0, BW, tk, BH, 1);
      bandeja3(BW + g + SW + g, s, tk, Hi, Wi, P); // interior sobre tapa B, abierta hacia el lomo
      // exterior sobre tapa A (espejada): construir con paredes en x0
      const x0 = s - 0, y0 = tk;
      caja(x0, y0, s, Wo + tk, tk, Ho + 2 * tk, 2); caja(x0, y0 + tk, s + tk, tk, Po, Ho, 2);
      caja(x0, y0 + tk, s, Wo + tk, Po, tk, 2); caja(x0, y0 + tk, s + Ho + tk, Wo + tk, Po, tk, 2);
    } else if (e.tipo === "abatible") {
      pz("suelo", t("d_suelo"), 1, Hi + 2 * tk, Wi + 2 * tk);
      pz("larga", t("d_pared_l"), 2, P, Hi);
      pz("corta", t("d_pared_c"), 2, P, Wi + 2 * tk);
      const Ht = Hi + 2 * tk, Wt = Wi + 2 * tk, Dt = P + tk, s = 2, g = r1(2 * tk);
      pz("basetapa", t("d_tapas"), 2, Ht + 2 * s, Wt + s);
      pz("lomo", t("d_lomo"), 1, Ht + 2 * s, Dt + tk);
      pz("tela", t("d_tela"), 1, Ht + 2 * s + 2 * v, 2 * (Wt + s) + 2 * g + Dt + tk + 2 * v, "forro");
      notas.push(t("d_bisagra", { g: num(g) }), t("d_ceja", { s }));
      ext = [Ht + 2 * s, Wt + s + tk, Dt + 2 * tk];
      const BW = Wt + s, BH = Ht + 2 * s, SW = Dt + tk;
      caja(0, 0, 0, BW, tk, BH, 1); caja(BW + g, 0, 0, SW, tk, BH, 1); caja(BW + g + SW + g, 0, 0, BW, tk, BH, 1);
      bandeja4(BW + g + SW + g + 0, s, tk, Hi, Wi, P);
    } else if (e.tipo === "storbox") {
      const n = Math.max(1, +e.nLibros || 1);
      const Li = n * (+e.grosor || 0) + c + 10, Wb = Wi, Hb = Hi, sol = r1((Wb + tk) / 2);
      const largo = 2 * (Li + tk) + 2 * (Wb + tk) + 35, alto = Hb + tk + 2 * sol;
      pz("plancha", t("d_plancha"), 1, alto, largo);
      notas.push(t("d_solapa", { s: num(sol) }), t("d_manillas"));
      ext = [Hb + 2 * tk, Li + 2 * tk, Wb + 2 * tk];
      caja(0, 0, 0, Li + 2 * tk, tk, Wb + 2 * tk); caja(0, tk, 0, tk, Hb, Wb + 2 * tk); caja(Li + tk, tk, 0, tk, Hb, Wb + 2 * tk);
      caja(tk, tk, 0, Li, Hb, tk, 1); caja(tk, tk, Wb + tk, Li, Hb, tk, 1);
      return { piezas, notas, ext, cubos, plancha: { Li: Li + tk, Wb: Wb + tk, alto, largo, sol, Hb: Hb + tk } };
    }
    return { piezas, notas, ext, cubos };
  }

  /* ---------- Optimizador de lámina (estantes, primero el más alto) ---------- */
  function optimizar(piezas, LW, LH, kerf, girar) {
    const items = [];
    piezas.filter(p => p.grupo === "carton").forEach((p, i) => { for (let k = 0; k < p.cant; k++) items.push({ i, nombre: p.nombre, w: p.b, h: p.a }); });
    if (girar) items.forEach(it => { if (it.w > it.h && it.w <= LH && it.h <= LW) { const x = it.w; it.w = it.h; it.h = x; } });
    items.sort((a, b) => b.h - a.h || b.w - a.w);
    const laminas = [], fuera = [];
    for (const it of items) {
      let cabe = it.w <= LW && it.h <= LH;
      if (!cabe && girar && it.h <= LW && it.w <= LH) { const x = it.w; it.w = it.h; it.h = x; cabe = true; }
      if (!cabe) { fuera.push(it); continue; }
      let puesto = false;
      for (const l of laminas) {
        for (const e of l.estantes) if (it.h <= e.h && e.x + it.w <= LW) { l.piezas.push({ x: e.x, y: e.y, w: it.w, h: it.h, nombre: it.nombre, i: it.i }); e.x += it.w + kerf; puesto = true; break; }
        if (puesto) break;
        if (l.yLibre + it.h <= LH) { const e = { y: l.yLibre, h: it.h, x: it.w + kerf }; l.estantes.push(e); l.piezas.push({ x: 0, y: e.y, w: it.w, h: it.h, nombre: it.nombre, i: it.i }); l.yLibre += it.h + kerf; puesto = true; break; }
      }
      if (!puesto) { const l = { estantes: [{ y: 0, h: it.h, x: it.w + kerf }], piezas: [{ x: 0, y: 0, w: it.w, h: it.h, nombre: it.nombre, i: it.i }], yLibre: it.h + kerf }; laminas.push(l); }
    }
    const usada = laminas.reduce((s, l) => s + l.piezas.reduce((a, p) => a + p.w * p.h, 0), 0);
    return { laminas, fuera, aprov: laminas.length ? Math.round(100 * usada / (laminas.length * LW * LH)) : 0 };
  }

  /* ---------- Dibujos ---------- */
  const COLORES = ["#7FA37A", "#C9A66B", "#8FA6BF", "#C08A7A", "#9C8FB8", "#7FB0A8", "#B8A27F", "#A0A0A0"];
  function svgIcono(tp, tam) { return '<svg viewBox="0 0 64 64" width="' + (tam || 56) + '" height="' + (tam || 56) + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true">' + tp.icono + "</svg>"; }
  function vista3D(cubos, giro, incl) {
    const a = giro * Math.PI / 180, b = incl * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const pr = (x, y, z) => { const X = x * ca - z * sa, Z = x * sa + z * ca; const Y = y * cb - Z * sb, D = y * sb + Z * cb; return [X, -Y, D]; };
    const caras = [];
    const tonos = [[226, 214, 196], [200, 214, 190], [196, 206, 222]];
    for (const [x, y, z, dx, dy, dz, tono] of cubos) {
      const V = (i, j, k) => pr(x + i * dx, y + j * dy, z + k * dz);
      const f = [[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, -1]], [[0, 0, 1], [0, 1, 1], [1, 1, 1], [1, 0, 1], [0, 0, 1]], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1], [-1, 0, 0]],
        [[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1], [0, 1, 0]], [[0, 0, 0], [0, 0, 1], [1, 0, 1], [1, 0, 0], [0, -1, 0]]];
      for (const cara of f) {
        const pts = cara.slice(0, 4).map(([i, j, k]) => V(i, j, k));
        const n = cara[4], nx = n[0] * ca - n[2] * sa, nz0 = n[0] * sa + n[2] * ca, ny = n[1] * cb - nz0 * sb, nd = n[1] * sb + nz0 * cb;
        if (nd < -0.0001) continue; // cara de espaldas
        const luz = 0.62 + 0.38 * Math.max(0, 0.3 * nx + 0.8 * ny + 0.5 * nd);
        const col = tonos[tono % 3].map(cv => Math.round(cv * luz));
        caras.push({ pts, d: pts.reduce((s, p) => s + p[2], 0) / 4, col });
      }
    }
    caras.sort((p, q) => p.d - q.d);
    const xs = caras.flatMap(c => c.pts.map(p => p[0])), ys = caras.flatMap(c => c.pts.map(p => p[1]));
    if (!xs.length) return "";
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys), m = 8;
    return '<svg viewBox="' + (minX - m) + " " + (minY - m) + " " + (maxX - minX + 2 * m) + " " + (maxY - minY + 2 * m) + '" style="width:100%;max-height:340px" role="img" aria-label="' + esc(t("vista3d")) + '">' +
      caras.map(c => '<polygon points="' + c.pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ") + '" fill="rgb(' + c.col.join(",") + ')" stroke="#3a3a3a" stroke-width="0.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>').join("") + "</svg>";
  }
  function cota(x1, y1, x2, y2, txt, vertical) {
    const s = 'stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke"';
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + s + ' marker-start="url(#fl)" marker-end="url(#fl)"/>' +
      '<text x="' + mx + '" y="' + my + '" font-size="var(--fs)" text-anchor="middle" dominant-baseline="' + (vertical ? "middle" : "text-after-edge") + '"' + (vertical ? ' transform="rotate(-90 ' + mx + " " + my + ')"' : "") + ' fill="currentColor" paint-order="stroke" stroke="var(--papel)" stroke-width="3">' + esc(txt) + "</text>";
  }
  function diagramaPieza(p) {
    const W = p.b, H = p.a, m = Math.max(W, H) * 0.14, fs = Math.max(W, H) * 0.055;
    return '<svg viewBox="' + (-m * 1.6) + " " + (-m) + " " + (W + m * 2.6) + " " + (H + m * 2.2) + '" style="width:100%;max-height:300px;--fs:' + fs.toFixed(1) + 'px;color:var(--tinta)" role="img" aria-label="' + esc(p.nombre + ": " + conU(H) + " × " + conU(W) + " " + E.unidad) + '">' +
      '<defs><marker id="fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill="currentColor"/></marker></defs>' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="var(--acento-claro)" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
      cota(0, -m * 0.45, W, -m * 0.45, conU(W) + " " + E.unidad) + cota(-m * 0.6, 0, -m * 0.6, H, conU(H) + " " + E.unidad, true) +
      '<text x="' + W / 2 + '" y="' + H / 2 + '" font-size="' + fs + '" text-anchor="middle" fill="currentColor">' + esc(p.nombre) + "</text></svg>";
  }
  function esquema(piezas) {
    const items = []; piezas.forEach((p, i) => { for (let k = 0; k < p.cant; k++) items.push({ p, i }); });
    const anchoMax = Math.max(400, ...items.map(x => x.p.b)) * 1.6; let x = 0, y = 0, fila = 0, maxW = 0;
    const pos = items.map(it => { if (x > 0 && x + it.p.b > anchoMax) { x = 0; y += fila + 18; fila = 0; } const r = { x, y, it }; x += it.p.b + 18; fila = Math.max(fila, it.p.a); maxW = Math.max(maxW, x); return r; });
    const H = y + fila, W = maxW, fs = Math.max(W, H) * 0.022;
    return '<svg id="esquema" xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 ' + (W + 20) + " " + (H + 20) + '" style="width:100%;max-height:420px;background:#fff;border-radius:8px" role="img" aria-label="' + esc(t("esquema")) + '">' +
      pos.map(({ x, y, it }) => '<g><rect x="' + x + '" y="' + y + '" width="' + it.p.b + '" height="' + it.p.a + '" fill="' + (it.p.grupo === "forro" ? "#F1EAD9" : COLORES[it.i % COLORES.length]) + '" fill-opacity=".55" stroke="#333" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
        '<text x="' + (x + it.p.b / 2) + '" y="' + (y + it.p.a / 2) + '" font-size="' + fs + '" font-family="sans-serif" text-anchor="middle" fill="#222">' + esc(it.p.nombre) + '</text><text x="' + (x + it.p.b / 2) + '" y="' + (y + it.p.a / 2 + fs * 1.2) + '" font-size="' + fs + '" font-family="sans-serif" text-anchor="middle" fill="#222">' + conU(it.p.a) + " × " + conU(it.p.b) + "</text></g>").join("") + "</svg>";
  }
  function svgLamina(l, LW, LH) {
    const fs = LW * 0.022;
    return '<svg viewBox="-5 -5 ' + (LW + 10) + " " + (LH + 10) + '" style="width:100%;max-height:320px;background:#fff;border-radius:8px" role="img" aria-label="' + esc(t("lamina")) + '"><rect width="' + LW + '" height="' + LH + '" fill="#EEE8DC" stroke="#555" stroke-width="1" vector-effect="non-scaling-stroke"/>' +
      l.piezas.map(p => '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" fill="' + COLORES[p.i % COLORES.length] + '" fill-opacity=".75" stroke="#222" stroke-width="1" vector-effect="non-scaling-stroke"/><text x="' + (p.x + p.w / 2) + '" y="' + (p.y + p.h / 2) + '" font-size="' + fs + '" font-family="sans-serif" text-anchor="middle" dominant-baseline="middle" fill="#111">' + esc(p.nombre.split(" ")[0]) + "</text>").join("") + "</svg>";
  }
  function svgPlancha(pl) {
    const { Li, Wb, alto, largo, sol, Hb } = pl, fs = largo * 0.02, xs = [35, 35 + Li, 35 + Li + Wb, 35 + 2 * Li + Wb];
    const s = 'stroke-width="1.2" vector-effect="non-scaling-stroke"';
    return '<svg viewBox="-10 -10 ' + (largo + 20) + " " + (alto + 20) + '" style="width:100%;max-height:340px;background:#fff;border-radius:8px" role="img" aria-label="' + esc(t("pz_plancha")) + '">' +
      '<rect width="' + largo + '" height="' + alto + '" fill="#E3D2B5" stroke="#2E7D32" ' + s + "/>" +
      xs.map(x => '<line x1="' + x + '" x2="' + x + '" y1="' + sol + '" y2="' + (sol + Hb) + '" stroke="#B85C00" stroke-dasharray="8 5" ' + s + '/><line x1="' + x + '" x2="' + x + '" y1="0" y2="' + sol + '" stroke="#2E7D32" ' + s + '/><line x1="' + x + '" x2="' + x + '" y1="' + (sol + Hb) + '" y2="' + alto + '" stroke="#2E7D32" ' + s + "/>").join("") +
      '<line x1="35" x2="' + largo + '" y1="' + sol + '" y2="' + sol + '" stroke="#B85C00" stroke-dasharray="8 5" ' + s + '/><line x1="35" x2="' + largo + '" y1="' + (sol + Hb) + '" y2="' + (sol + Hb) + '" stroke="#B85C00" stroke-dasharray="8 5" ' + s + "/>" +
      [xs[1], xs[3]].map(x => '<rect x="' + (x + Wb / 2 - 40) + '" y="' + (sol + 30) + '" width="80" height="25" rx="12" fill="#fff" stroke="#2E7D32" ' + s + "/>").join("") +
      '<text x="' + largo / 2 + '" y="' + (alto / 2) + '" font-size="' + fs + '" text-anchor="middle" font-family="sans-serif">' + conU(alto) + " × " + conU(largo) + " " + E.unidad + "</text></svg>" +
      '<p class="peq">— ' + t("g_carton") + ' · <span style="color:#B85C00">- - -</span> ' + L({ es: "doblez", en: "fold", pt: "dobra" }) + "</p>";
  }

  /* ---------- Vista: diseñar ---------- */
  let giro = 35, incl = 28;
  const valido = () => +E.alto > 0 && +E.ancho > 0 && +E.grosor > 0;
  function resumenHTML() {
    const m = mat(E.mat), tp = tipo(E.tipo);
    return '<p class="nota fila" aria-label="' + t("resumen") + '"><span>' + (valido() ? num(E.alto) + " × " + num(E.ancho) + " × " + num(E.grosor) + " mm" : "—") + "</span><span>· " + (tp ? esc(L(tp.nombre)) : "—") + "</span><span>· " + (m ? esc(m.nombre) + " (" + num(E.espesor) + " mm)" : "—") + "</span></p>";
  }
  function vDisenar() {
    const n = E.paso, tit = t("p" + n);
    let cuerpo = "";
    if (n === 1) {
      const campo = (k, et) => '<div><label for="e-' + k + '">' + et + '</label><input id="e-' + k + '" data-e="' + k + '" type="number" inputmode="decimal" min="0" step="0.5" value="' + (E[k] || "") + '" aria-describedby="err-' + k + '"><span class="ayuda" id="err-' + k + '" style="color:var(--peligro)">' + (E.intento && !(+E[k] > 0) ? t("falta") : "") + "</span></div>";
      const rec = K.get("recientes", []);
      cuerpo = '<section class="tarjeta"><span class="etiqueta">' + t("formatos") + '</span><div class="k-opciones">' + PRESETS.map(([nm, a, b, g]) => '<button class="btn chico" data-preset="' + a + "," + b + "," + g + '">' + nm + "</button>").join("") + "</div>" +
        '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:.2rem 1rem;margin-top:.6rem">' + campo("alto", t("alto")) + campo("ancho", t("ancho")) + campo("grosor", t("grosor")) + '</div><p class="peq suave">' + t("mide") + "</p>" +
        '<fieldset class="k-grupo"><legend>' + t("holgura") + '</legend><p class="peq suave">' + t("holgura_ayuda") + '</p><div class="k-opciones">' + [1, 2, 3].map(h => '<label class="casilla" style="margin:0 1rem 0 0"><input type="radio" name="hol" data-e="holgura" value="' + h + '"' + (+E.holgura === h ? " checked" : "") + "> " + t("h" + h) + "</label>").join("") + "</div></fieldset></section>" +
        '<details class="tarjeta k-ocultar-en-enfoque"><summary>' + t("recientes") + "</summary>" + (rec.length ? rec.map((r, i) => '<div class="entre" style="margin:.5rem 0"><span>' + num(r.alto) + " × " + num(r.ancho) + " × " + num(r.grosor) + " mm · " + esc(tipo(r.tipo) ? L(tipo(r.tipo).nombre) : "") + '</span><button class="btn chico" data-rec="' + i + '">' + t("usar") + "</button></div>").join("") : '<p class="suave">' + t("sin_recientes") + "</p>") + "</details>";
    } else if (n === 2) {
      const tp = tipo(E.tipo);
      cuerpo = '<div class="rejilla" role="radiogroup" aria-label="' + t("p2") + '">' + TIPOS.map(x => '<button class="tarjeta cl-tipo" role="radio" aria-checked="' + (E.tipo === x.id) + '" data-tipo="' + x.id + '"><span style="color:var(--acento)">' + svgIcono(x) + "</span><b>" + esc(L(x.nombre)) + '</b><span class="chip" aria-label="dificultad ' + x.dif + '/5">' + "★".repeat(x.dif) + "☆".repeat(5 - x.dif) + "</span></button>").join("") + "</div>" +
        (tp ? '<section class="tarjeta"><h2>' + esc(L(tp.nombre)) + "</h2><p>" + esc(L(tp.desc)) + "</p>" +
          (tp.id === "tapa" ? '<fieldset class="k-grupo"><legend>' + t("tapa_prof") + '</legend><label class="casilla"><input type="radio" name="tp" data-e="tapaModo" value="completa"' + (E.tapaModo !== "parcial" ? " checked" : "") + "> " + t("tapa_completa") + '</label><label class="casilla"><input type="radio" name="tp" data-e="tapaModo" value="parcial"' + (E.tapaModo === "parcial" ? " checked" : "") + "> " + t("tapa_parcial") + "</label>" + (E.tapaModo === "parcial" ? '<label for="e-tapaMm">' + t("tapa_mm") + '</label><input id="e-tapaMm" data-e="tapaMm" type="number" min="5" step="1" value="' + E.tapaMm + '" style="max-width:10rem">' : "") + "</fieldset>" : "") +
          (tp.id === "storbox" ? '<label for="e-nLibros">' + t("n_libros") + '</label><input id="e-nLibros" data-e="nLibros" type="number" min="1" step="1" value="' + E.nLibros + '" style="max-width:10rem">' : "") + "</section>" : "");
    } else if (n === 3) {
      const ms = misMats(), m = mat(E.mat);
      cuerpo = '<section class="tarjeta"><label for="e-mat">' + t("material") + '</label><select id="e-mat" data-e="mat">' + ms.map(x => '<option value="' + x.id + '"' + (x.id === E.mat ? " selected" : "") + ">" + esc(x.nombre) + " · " + num(x.espesor) + " mm</option>").join("") + "</select>" +
        (m && m.nota ? '<p class="peq suave">' + esc(m.nota) + "</p>" : "") +
        '<label for="e-espesor">' + t("espesor") + '<span class="ayuda">' + t("espesor_ayuda") + '</span></label><input id="e-espesor" data-e="espesor" type="number" min="0.2" step="0.1" value="' + E.espesor + '" style="max-width:10rem">' +
        (+E.espesor > 3 ? '<p class="nota aviso">' + ic("alerta", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("alerta45") + "</p>" : "") +
        '<p><a href="#/materiales">' + t("gestionar") + "</a></p></section>";
    } else cuerpo = resultadosHTML();
    const puedeSeguir = n === 1 ? valido() : n === 2 ? !!E.tipo : true;
    return {
      html: '<p class="peq suave no-imprimir">' + t("paso", { n }) + "</p><h1>" + tit + "</h1>" + resumenHTML() + cuerpo +
        '<p class="fila no-imprimir" style="margin-top:1rem">' + (n > 1 ? '<button class="btn" id="ant">' + ic("flecha_izq") + t("anterior") + "</button>" : "") + (n < 4 ? '<button class="btn primario" id="sig"' + (puedeSeguir || n === 1 ? "" : " disabled") + ">" + t("siguiente") + ic("flecha_der") + "</button>" : "") +
        '<button class="btn" id="reiniciar">' + t("nuevo_diseno") + "</button></p>",
      montar(c) {
        const ant = c.querySelector("#ant"), sig = c.querySelector("#sig");
        if (ant) ant.onclick = () => { E.paso--; guardarE(); K.render(); };
        if (sig) sig.onclick = () => {
          if (n === 1 && !valido()) { E.intento = true; K.render(); const i = document.querySelector('[data-e]:not([type=radio])'); const malo = [...document.querySelectorAll("[data-e]")].find(x => x.type === "number" && !(+x.value > 0)); (malo || i).focus(); return; }
          E.intento = false; E.paso++;
          if (E.paso === 4) { const rec = K.get("recientes", []).filter(r => !(r.alto === E.alto && r.ancho === E.ancho && r.grosor === E.grosor && r.tipo === E.tipo)); rec.unshift({ alto: E.alto, ancho: E.ancho, grosor: E.grosor, tipo: E.tipo, mat: E.mat, espesor: E.espesor, holgura: E.holgura }); K.set("recientes", rec.slice(0, 5)); }
          guardarE(); K.render();
        };
        c.querySelector("#reiniciar").onclick = async () => { if (await K.confirmar(t("nuevo_conf"), { si: t("nuevo_diseno") })) { E = Object.assign({}, BASE, { unidad: E.unidad, precio: E.precio, precioForro: E.precioForro }); guardarE(); K.render(); } };
        let tm = null;
        c.querySelectorAll("[data-e]").forEach(i => i.addEventListener(i.tagName === "SELECT" || i.type === "radio" ? "change" : "input", () => {
          const k = i.dataset.e; if (i.type === "radio" && !i.checked) return;
          E[k] = i.type === "number" || i.type === "radio" && k === "holgura" ? (parseFloat(i.value) || 0) : i.value;
          if (k === "mat") { const m = mat(i.value); if (m) E.espesor = m.espesor; }
          if (i.type === "number") { clearTimeout(tm); tm = setTimeout(guardarE, 500); if (sig && n === 1) sig.disabled = false; const er = c.querySelector("#err-" + k); if (er && +i.value > 0) er.textContent = ""; if (k === "espesor") { clearTimeout(tm); tm = setTimeout(() => { guardarE(); K.render(); document.getElementById("e-espesor").focus(); }, 700); } }
          else { guardarE(); K.render(); }
        }));
        c.querySelectorAll("[data-preset]").forEach(b => b.onclick = () => { const [a, w, g] = b.dataset.preset.split(",").map(Number); Object.assign(E, { alto: a, ancho: w, grosor: g, intento: false }); guardarE(); K.render(); });
        c.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => { const r = K.get("recientes", [])[+b.dataset.rec]; Object.assign(E, r, { paso: 4 }); guardarE(); K.render(); });
        c.querySelectorAll("[data-tipo]").forEach(b => b.onclick = () => { E.tipo = b.dataset.tipo; if (E.tipo === "storbox") { const corr = misMats().find(m => m.id === "corrugado"); if (corr) { E.mat = corr.id; E.espesor = corr.espesor; } } guardarE(); K.render(); });
        if (n === 4) montarResultados(c);
      }
    };
  }

  /* ---------- Resultados ---------- */
  function resultadosHTML() {
    const R = calcular(E), tp = tipo(E.tipo), u = E.unidad, m = mat(E.mat);
    const carton = R.piezas.filter(p => p.grupo === "carton"), forro = R.piezas.filter(p => p.grupo === "forro");
    const fila = (p, i) => '<tr data-fila="' + i + '" tabindex="0" style="cursor:pointer' + (E.sel === i ? ";background:var(--acento-claro)" : "") + '" aria-selected="' + (E.sel === i) + '"><td>' + esc(p.nombre) + '</td><td class="peq cl-desc">' + esc(p.desc) + "</td><td>" + p.cant + "</td><td><b>" + conU(p.a) + " × " + conU(p.b) + "</b> " + u + "</td></tr>";
    const tabla = (lista, off) => '<div class="tabla-scroll"><table><thead><tr><th>' + t("pieza") + '</th><th class="cl-desc">' + t("descripcion") + "</th><th>" + t("cant") + "</th><th>" + t("medida") + "</th></tr></thead><tbody>" + lista.map((p, i) => fila(p, i + off)).join("") + "</tbody></table></div>";
    const sel = R.piezas[E.sel];
    const lam = LAMINAS[E.lamina] || LAMINAS[0], O = optimizar(R.piezas, lam[1], lam[2], +E.kerf || 0, E.girar);
    const areaC = carton.reduce((s, p) => s + p.a * p.b * p.cant, 0) / 1e6, areaF = forro.reduce((s, p) => s + p.a * p.b * p.cant, 0) / 1e6, moneda = K.get("moneda", "CLP");
    const precio = +E.precio || (m && +m.precio) || 0;
    const pasos = PASOS[E.tipo] || [], hechos = pasos.map((_, i) => !!E.pasosHechos[i]), nh = hechos.filter(Boolean).length, sig = pasos.find((_, i) => !hechos[i]);
    const nombreProy = E.proyecto && proyecto(E.proyecto) ? proyecto(E.proyecto).nombre : null;
    return '<div class="fila no-imprimir"><span class="etiqueta" style="margin:0">' + t("unidades") + '</span><div class="k-opciones">' + ["mm", "cm"].map(x => '<button class="btn chico" data-u="' + x + '" aria-pressed="' + (u === x) + '">' + x + "</button>").join("") + "</div></div>" +
      '<section class="tarjeta"><h2>' + t("t_piezas") + " · " + esc(L(tp.nombre)) + "</h2>" +
      "<h3>" + t("g_carton") + (m ? " · " + esc(m.nombre) + ", " + num(E.espesor) + " mm" : "") + "</h3>" + tabla(carton, 0) +
      (forro.length ? "<h3>" + t("g_forro") + "</h3>" + tabla(forro, carton.length) : "") +
      '<p class="peq">' + t("exterior", { a: conU(R.ext[0]), b: conU(R.ext[1]), c: conU(R.ext[2]), u }) + "</p>" +
      (R.notas.length ? "<ul>" + R.notas.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") +
      (+E.espesor > 3 ? '<p class="nota aviso">' + ic("alerta", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("alerta45") + "</p>" : "") +
      '<p class="nota peq">' + t("referencia") + "</p>" +
      '<p class="fila no-imprimir"><button class="btn primario" id="g-proy">' + ic("mas") + (nombreProy ? esc(t("actualizar_proy", { n: nombreProy })) : t("guardar_proy")) + '</button><button class="btn" id="imp">' + ic("imprimir") + t("imprimir") + '</button><button class="btn" id="csv">' + ic("descargar") + t("csv") + '</button><a class="btn" href="#/plantilla">' + ic("regla") + t("plantilla") + "</a></p></section>" +
      '<div class="rejilla no-imprimir"><section class="tarjeta"><h2>' + t("vista3d") + '</h2><div id="v3d">' + vista3D(R.cubos, giro, incl) + "</div>" +
      '<label for="giro">' + t("girar") + '</label><input id="giro" type="range" min="0" max="360" step="5" value="' + giro + '"><label for="incl">' + t("inclinar") + '</label><input id="incl" type="range" min="5" max="80" step="5" value="' + incl + '"></section>' +
      '<section class="tarjeta"><h2>' + t("diagrama") + "</h2>" + (sel ? diagramaPieza(sel) : (E.tipo === "storbox" ? svgPlancha(R.plancha) : '<p class="suave">' + t("elige_pieza") + "</p>")) + "</section></div>" +
      '<details class="tarjeta no-imprimir"><summary>' + t("esquema") + "</summary>" + esquema(R.piezas) + '<p><button class="btn" id="png">' + ic("descargar") + t("guardar_png") + "</button></p></details>" +
      '<details class="tarjeta no-imprimir"' + (abiertos.lam ? " open" : "") + ' data-ab="lam"><summary>' + t("t_lamina") + '</summary><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:.2rem 1rem"><div><label for="e-lamina">' + t("lamina") + '</label><select id="e-lamina" data-r="lamina">' + LAMINAS.map((l, i) => '<option value="' + i + '"' + (i === +E.lamina ? " selected" : "") + ">" + l[0] + "</option>").join("") + "</select></div>" +
      '<div><label for="e-kerf">' + t("corte") + '</label><input id="e-kerf" data-r="kerf" type="number" min="0" step="0.5" value="' + E.kerf + '"></div></div><label class="casilla"><input type="checkbox" data-r="girar"' + (E.girar ? " checked" : "") + "> " + t("girar_piezas") + "</label>" +
      "<p><b>" + t("laminas_n", { n: O.laminas.length, p: O.aprov }) + "</b></p>" + (O.fuera.length ? '<p class="nota aviso">' + t("no_cabe", { n: O.fuera.length }) + "</p>" : "") +
      O.laminas.map((l, i) => "<p class=\"peq\">" + (i + 1) + "/" + O.laminas.length + "</p>" + svgLamina(l, lam[1], lam[2])).join("") + "</details>" +
      '<details class="tarjeta"' + (abiertos.costo ? " open" : "") + ' data-ab="costo"><summary>' + t("t_costo") + '</summary><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:.2rem 1rem">' +
      '<div><label for="e-moneda">' + t("moneda") + '</label><select id="e-moneda">' + MONEDAS.map(x => "<option" + (x === moneda ? " selected" : "") + ">" + x + "</option>").join("") + "</select></div>" +
      '<div><label for="e-precio">' + t("precio_m2") + '</label><input id="e-precio" data-r="precio" type="number" min="0" step="any" value="' + precio + '"></div>' +
      (areaF ? '<div><label for="e-precioForro">' + t("precio_forro") + '</label><input id="e-precioForro" data-r="precioForro" type="number" min="0" step="any" value="' + (+E.precioForro || 0) + '"></div>' : "") + "</div>" +
      '<p id="costo">' + costoHTML(areaC, areaF, precio, +E.precioForro || 0, moneda) + '</p><p class="peq suave">' + t("costo_nota") + "</p></details>" +
      '<section class="tarjeta"><h2>' + t("t_pasos") + '</h2><p class="peq" aria-live="polite">' + t("hechos", { h: nh, n: pasos.length }) + (sig ? " · " + esc(t("faltan", { p: L(sig) })) : "") + "</p>" +
      pasos.map((p, i) => '<label class="casilla"><input type="checkbox" data-paso="' + i + '"' + (hechos[i] ? " checked" : "") + "> <span" + (hechos[i] ? ' style="text-decoration:line-through;opacity:.7"' : "") + ">" + (i + 1) + ". " + esc(L(p)) + "</span></label>").join("") + "</section>" +
      '<details class="tarjeta"><summary>' + t("t_consejos") + "</summary><ul>" + CONSEJOS.map(x => "<li>" + esc(L(x)) + "</li>").join("") + "</ul></details>";
  }
  const abiertos = {};
  function costoHTML(aC, aF, pC, pF, mon) {
    return t("area") + ": " + aC.toLocaleString(loc(), { maximumFractionDigits: 3 }) + " m²" + (aF ? " + " + aF.toLocaleString(loc(), { maximumFractionDigits: 3 }) + " m²" : "") + " · <b>" + t("total") + ": " + fmtM(aC * pC + aF * pF, mon) + "</b>";
  }
  function montarResultados(c) {
    c.querySelectorAll("[data-u]").forEach(b => b.onclick = () => { E.unidad = b.dataset.u; guardarE(); K.render(); });
    c.querySelectorAll("[data-fila]").forEach(tr => { const f = () => { E.sel = +tr.dataset.fila; guardarE(); const y = window.scrollY; K.render(); window.scrollTo(0, y); }; tr.onclick = f; tr.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } }; });
    const R = calcular(E);
    const g = c.querySelector("#giro"), ii = c.querySelector("#incl");
    const redib = () => { giro = +g.value; incl = +ii.value; c.querySelector("#v3d").innerHTML = vista3D(R.cubos, giro, incl); };
    g.oninput = redib; ii.oninput = redib;
    c.querySelectorAll("details[data-ab]").forEach(d => d.addEventListener("toggle", () => { abiertos[d.dataset.ab] = d.open; }));
    c.querySelectorAll("[data-r]").forEach(i => i.addEventListener(i.type === "number" ? "input" : "change", () => {
      const k = i.dataset.r; E[k] = i.type === "checkbox" ? i.checked : (parseFloat(i.value) || 0); guardarE();
      if (k === "precio" || k === "precioForro") { const m = mat(E.mat), carton = R.piezas.filter(p => p.grupo === "carton"), forro = R.piezas.filter(p => p.grupo === "forro");
        c.querySelector("#costo").innerHTML = costoHTML(carton.reduce((s, p) => s + p.a * p.b * p.cant, 0) / 1e6, forro.reduce((s, p) => s + p.a * p.b * p.cant, 0) / 1e6, +E.precio || (m && +m.precio) || 0, +E.precioForro || 0, K.get("moneda", "CLP")); }
      else { const y = window.scrollY; K.render(); window.scrollTo(0, y); }
    }));
    c.querySelector("#e-moneda").onchange = async e => { await K.set("moneda", e.target.value); const y = window.scrollY; K.render(); window.scrollTo(0, y); };
    c.querySelectorAll("[data-paso]").forEach(i => i.onchange = () => { E.pasosHechos = (E.pasosHechos || []).slice(); E.pasosHechos[+i.dataset.paso] = i.checked; guardarE(); const y = window.scrollY; K.render(); window.scrollTo(0, y); });
    c.querySelector("#imp").onclick = () => window.print();
    c.querySelector("#csv").onclick = () => descargarCSV(R);
    c.querySelector("#png").onclick = () => guardarPNG(c.querySelector("#esquema"));
    c.querySelector("#g-proy").onclick = guardarProyecto;
  }
  function descargarCSV(R) {
    const dec = x => String(x).replace(".", K.lang === "en" ? "." : ","), m = mat(E.mat), q = s => '"' + String(s).replace(/"/g, '""') + '"';
    const filas = [[t("pieza"), t("descripcion"), t("cant"), "mm (alto)", "mm (ancho)", "cm (alto)", "cm (ancho)", t("material"), "m²"]];
    R.piezas.forEach(p => filas.push([p.nombre, p.desc, p.cant, dec(p.a), dec(p.b), dec(p.a / 10), dec(p.b / 10), p.grupo === "forro" ? t("g_forro") : (m ? m.nombre + " (" + dec(E.espesor) + " mm)" : ""), dec((p.a * p.b * p.cant / 1e6).toFixed(4))]));
    K.descargar("cajalibro_" + E.tipo + "_" + new Date().toISOString().slice(0, 10) + ".csv", "\uFEFF" + filas.map(f => f.map(q).join(";")).join("\r\n"), "text/csv;charset=utf-8");
  }
  function guardarPNG(svg) {
    if (!svg) return;
    const s = new XMLSerializer().serializeToString(svg), vb = svg.viewBox.baseVal, esc2 = 1600 / vb.width;
    const img = new Image(); img.onload = () => { const cv = document.createElement("canvas"); cv.width = 1600; cv.height = Math.round(vb.height * esc2); const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(img, 0, 0, cv.width, cv.height); cv.toBlob(b => K.descargar("cajalibro_diagrama.png", b, "image/png")); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  }

  /* ---------- Plantilla 1:1 ---------- */
  let papel = "A4";
  const PAPELES = { A4: [210, 297], A3: [297, 420], Carta: [215.9, 279.4] };
  function paginasPlantilla() {
    const R = calcular(E), [PW, PH] = PAPELES[papel], m = 10, AW = PW - 2 * m, AH = PH - 2 * m - 12;
    const trozos = [];
    R.piezas.filter(p => p.grupo === "carton").forEach(p => { for (let k = 0; k < p.cant; k++) {
      const nx = Math.ceil(p.b / AW), ny = Math.ceil(p.a / AH), tot = nx * ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) trozos.push({ nombre: p.nombre + (p.cant > 1 ? " " + (k + 1) : ""), w: Math.min(AW, p.b - i * AW), h: Math.min(AH, p.a - j * AH), total: [p.a, p.b], parte: tot > 1 ? t("parte", { a: j * nx + i + 1, b: tot }) : "", bordes: [j === 0, i === nx - 1, j === ny - 1, i === 0] });
    } });
    trozos.sort((a, b) => b.h - a.h);
    const pags = []; let pg = null, x = 0, y = 0, fila = 0;
    const nueva = () => { pg = []; pags.push(pg); x = 0; y = 0; fila = 0; };
    nueva();
    for (const tr of trozos) {
      if (x > 0 && x + tr.w > AW) { x = 0; y += fila + 4; fila = 0; }
      if (y + tr.h > AH) nueva();
      pg.push(Object.assign({ x, y }, tr)); x += tr.w + 4; fila = Math.max(fila, tr.h);
    }
    return { pags, PW, PH, m };
  }
  function vPlantilla() {
    if (!E.tipo || !valido()) { location.hash = "#/disenar"; return "<p>…</p>"; }
    const { pags, PW, PH, m } = paginasPlantilla();
    const pagHTML = (pg, i) => '<div class="cl-hoja" style="width:' + PW + "mm;height:" + PH + 'mm">' +
      (i === 0 ? '<div style="position:absolute;left:' + m + "mm;top:" + (PH - m - 8) + 'mm;width:50mm;border-top:0.4mm solid #000;font:3mm sans-serif;padding-top:1mm">' + esc(t("control")) + "</div>" : "") +
      pg.map(tr => '<div class="cl-trozo" style="left:' + (m + tr.x) + "mm;top:" + (m + tr.y) + "mm;width:" + tr.w + "mm;height:" + tr.h + "mm;border-style:" + tr.bordes.map(b => b ? "solid" : "dashed").join(" ") + '"><span>' + esc(tr.nombre) + "<br>" + num(tr.total[0]) + " × " + num(tr.total[1]) + " mm" + (tr.parte ? "<br>" + esc(tr.parte) : "") + "</span></div>").join("") +
      '<div style="position:absolute;right:' + m + "mm;bottom:3mm;font:2.6mm sans-serif;color:#555\">" + (i + 1) + "/" + pags.length + "</div></div>";
    return {
      html: '<p class="no-imprimir"><a href="#/disenar">← ' + t("p4") + "</a></p><h1 class=\"no-imprimir\">" + t("plantilla") + '</h1><div class="tarjeta no-imprimir"><label for="papel">' + t("papel") + '</label><select id="papel" style="max-width:14rem">' + Object.keys(PAPELES).map(k => "<option" + (k === papel ? " selected" : "") + ">" + k + "</option>").join("") + "</select>" +
        '<p class="nota aviso" style="margin-top:.8rem">' + t("plantilla_ayuda") + '</p><p><button class="btn primario" id="imp-pl">' + ic("imprimir") + t("plantilla_imprimir") + "</button> <span class=\"chip\">" + pags.length + " × " + papel + "</span></p></div>" +
        '<div class="cl-plantilla">' + pags.map(pagHTML).join("") + "</div>",
      montar(c) {
        c.querySelector("#papel").onchange = e => { papel = e.target.value; K.render(); };
        c.querySelector("#imp-pl").onclick = () => {
          let st = document.getElementById("cl-page"); if (!st) { st = document.createElement("style"); st.id = "cl-page"; document.head.appendChild(st); }
          st.textContent = "@page{size:" + PW + "mm " + PH + "mm;margin:0}"; document.documentElement.classList.add("cl-imprimiendo");
          const fin = () => { document.documentElement.classList.remove("cl-imprimiendo"); st.textContent = ""; window.removeEventListener("afterprint", fin); };
          window.addEventListener("afterprint", fin); window.print(); if (!window.matchMedia("print").matches) setTimeout(fin, 60000);
        };
      }
    };
  }

  /* ---------- Proyectos ---------- */
  const proyectos = () => K.get("proyectos", []);
  const proyecto = id => proyectos().find(p => p.id === id);
  async function guardarProyecto() {
    const actual = E.proyecto && proyecto(E.proyecto);
    const datosE = Object.assign({}, E, { proyecto: null, sel: -1 });
    if (actual) {
      const ps = proyectos().map(p => p.id === actual.id ? Object.assign({}, p, { e: datosE, fecha: Date.now(), versiones: [{ fecha: p.fecha, e: p.e }].concat(p.versiones || []).slice(0, 20) }) : p);
      await K.set("proyectos", ps); K.toast(t("proy_ok")); return;
    }
    const tp = tipo(E.tipo);
    const nom = await K.dialogo({ titulo: t("guardar_proy"), html: '<label for="pn">' + t("nombre_proy") + '</label><input id="pn" value="' + esc(L(tp.nombre) + " " + num(E.alto) + "×" + num(E.ancho)) + '">',
      botones: [{ texto: t("cancelar"), valor: null }, { texto: t("guardar"), clase: "primario", leer: d => d.querySelector("#pn").value.trim() }], alAbrir: d => d.querySelector("#pn").select() });
    if (!nom) return;
    const id = "c_" + K.uid();
    await K.set("proyectos", proyectos().concat({ id, nombre: nom, e: datosE, fecha: Date.now(), versiones: [], fotos: [] }));
    E.proyecto = id; await guardarE(); K.toast(t("proy_ok")); K.render();
  }
  let abierto = null;
  function vProyectos() {
    const ps = proyectos().slice().sort((a, b) => b.fecha - a.fecha);
    return {
      html: "<h1>" + t("proyectos") + '</h1><p class="nota ok">' + ic("candado", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + K.t("bienvenida_priv") + "</p>" +
        (ps.length ? ps.map(p => { const tp = tipo(p.e.tipo), ab = abierto === p.id;
          return '<article class="tarjeta"><div class="entre"><div style="display:flex;gap:.7rem;align-items:center"><span style="color:var(--acento)">' + (tp ? svgIcono(tp, 40) : "") + "</span><div><h2 style=\"margin:0\">" + esc(p.nombre) + '</h2><p class="peq suave" style="margin:0">' + num(p.e.alto) + " × " + num(p.e.ancho) + " × " + num(p.e.grosor) + " mm · " + (tp ? esc(L(tp.nombre)) : "") + " · " + new Date(p.fecha).toLocaleDateString(loc()) + "</p></div></div></div>" +
            '<p class="fila" style="margin-top:.6rem"><button class="btn chico primario" data-abrir="' + p.id + '">' + t("abrir") + '</button><button class="btn chico" data-dup="' + p.id + '">' + t("duplicar") + '</button><button class="btn chico" data-ver="' + p.id + '" aria-expanded="' + ab + '">' + t("versiones") + " (" + (p.versiones || []).length + ") · " + t("fotos") + " (" + (p.fotos || []).length + ')</button><button class="btn chico peligro" data-del="' + p.id + '">' + ic("basura") + t("eliminar") + "</button></p>" +
            (ab ? '<h3>' + t("versiones") + "</h3>" + ((p.versiones || []).map((v, i) => '<div class="entre" style="margin:.3rem 0"><span class="peq">' + new Date(v.fecha).toLocaleString(loc()) + " · " + num(v.e.alto) + " × " + num(v.e.ancho) + " × " + num(v.e.grosor) + " · " + esc(tipo(v.e.tipo) ? L(tipo(v.e.tipo).nombre) : "") + " · " + num(v.e.espesor) + ' mm</span><button class="btn chico" data-res="' + p.id + ":" + i + '">' + t("restaurar") + "</button></div>").join("") || '<p class="suave peq">—</p>') +
              "<h3>" + t("fotos") + '</h3><p class="peq suave">' + t("foto_ayuda") + '</p><div class="galeria">' + (p.fotos || []).map(f => '<figure><img class="miniatura" src="' + f.src + '" alt="' + esc(p.nombre) + '"><figcaption class="fila"><button class="btn chico" data-bajar="' + p.id + ":" + f.id + '">' + ic("descargar") + t("foto_bajar") + '</button><button class="btn chico icono" data-bf="' + p.id + ":" + f.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></figcaption></figure>").join("") + "</div>" +
              '<p><button class="btn chico" data-foto="' + p.id + '">' + ic("foto") + t("foto_add") + "</button></p>" : "") + "</article>"; }).join("")
          : '<p class="vacio">' + t("sin_proy") + "</p>"),
      montar(c) {
        const cambiar = async (id, fn) => { await K.set("proyectos", proyectos().map(p => p.id === id ? fn(Object.assign({}, p)) : p)); K.render(); };
        c.querySelectorAll("[data-abrir]").forEach(b => b.onclick = () => { const p = proyecto(b.dataset.abrir); E = Object.assign({}, BASE, p.e, { proyecto: p.id, paso: 4 }); guardarE(); location.hash = "#/disenar"; });
        c.querySelectorAll("[data-dup]").forEach(b => b.onclick = async () => { const p = proyecto(b.dataset.dup); await K.set("proyectos", proyectos().concat(Object.assign(JSON.parse(JSON.stringify(p)), { id: "c_" + K.uid(), nombre: t("copia_de", { n: p.nombre }), fecha: Date.now(), versiones: [], fotos: [] }))); K.render(); });
        c.querySelectorAll("[data-ver]").forEach(b => b.onclick = () => { abierto = abierto === b.dataset.ver ? null : b.dataset.ver; K.render(); });
        c.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => { const p = proyecto(b.dataset.del); if (!(await K.confirmar(t("eliminar_proy", { n: p.nombre }), { peligro: true, si: t("eliminar") }))) return; await K.set("proyectos", proyectos().filter(x => x.id !== p.id)); if (E.proyecto === p.id) { E.proyecto = null; guardarE(); } K.render(); });
        c.querySelectorAll("[data-res]").forEach(b => b.onclick = async () => {
          const [id, i] = b.dataset.res.split(":"); if (!(await K.confirmar(t("restaurar_conf"), { si: t("restaurar") }))) return;
          await cambiar(id, p => { const v = p.versiones[+i]; p.versiones = [{ fecha: p.fecha, e: p.e }].concat(p.versiones.filter((_, k) => k !== +i)).slice(0, 20); p.e = v.e; p.fecha = Date.now(); return p; });
          if (E.proyecto === id) { E = Object.assign({}, BASE, proyecto(id).e, { proyecto: id, paso: 4 }); guardarE(); }
        });
        c.querySelectorAll("[data-foto]").forEach(b => b.onclick = async () => { const f = await K.leerArchivo("image/*"); if (!f) return; try { const src = await K.imagen(f, 1400); await cambiar(b.dataset.foto, p => { p.fotos = (p.fotos || []).concat({ id: K.uid(), src }); return p; }); } catch (e) { K.toast(e.message); } });
        c.querySelectorAll("[data-bajar]").forEach(b => b.onclick = async () => { const [id, fid] = b.dataset.bajar.split(":"); const p = proyecto(id), f = p.fotos.find(x => x.id === fid); const blob = await (await fetch(f.src)).blob(); K.descargar(p.nombre.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "_") + "_" + fid + ".jpg", blob, blob.type); });
        c.querySelectorAll("[data-bf]").forEach(b => b.onclick = async () => { const [id, fid] = b.dataset.bf.split(":"); if (await K.confirmar(t("foto_borrar"), { peligro: true, si: t("eliminar") })) await cambiar(id, p => { p.fotos = p.fotos.filter(x => x.id !== fid); return p; }); });
      }
    };
  }

  /* ---------- Materiales ---------- */
  function vMateriales() {
    const ms = misMats(), moneda = K.get("moneda", "CLP");
    const fila = m => "<tr><td>" + esc(m.nombre) + (m.base ? ' <span class="chip">' + t("base") + "</span>" : "") + (m.nota ? '<br><span class="peq suave">' + esc(m.nota) + "</span>" : "") + '</td><td><input aria-label="' + t("mat_espesor") + '" type="number" min="0.1" step="0.1" data-m="' + m.id + '" data-c="espesor" value="' + m.espesor + '" style="width:6rem"></td>' +
      '<td><input aria-label="' + t("mat_precio") + '" type="number" min="0" step="any" data-m="' + m.id + '" data-c="precio" value="' + (m.precio || 0) + '" style="width:8rem"></td><td><input aria-label="' + t("mat_proveedor") + '" data-m="' + m.id + '" data-c="proveedor" value="' + esc(m.proveedor || "") + '" style="min-width:9rem"></td>' +
      "<td>" + (m.base ? "" : '<button class="btn chico icono" data-borrar="' + m.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button>") + "</td></tr>";
    return {
      html: "<h1>" + t("materiales") + '</h1><p class="suave">' + t("mat_ayuda") + '</p><section class="tarjeta"><h2>' + t("comparar") + " (" + moneda + ')</h2><div class="tabla-scroll"><table><thead><tr><th>' + t("mat_nombre") + "</th><th>" + t("mat_espesor") + "</th><th>" + t("mat_precio") + "</th><th>" + t("mat_proveedor") + '</th><th><span class="sr">' + t("eliminar") + "</span></th></tr></thead><tbody>" + ms.map(fila).join("") + "</tbody></table></div></section>" +
        '<form class="tarjeta" id="fm"><h2>' + t("agregar") + '</h2><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:.2rem 1rem"><div><label for="mn">' + t("mat_nombre") + '</label><input id="mn"></div><div><label for="me">' + t("mat_espesor") + '</label><input id="me" type="number" min="0.1" step="0.1" value="2"></div>' +
        '<div><label for="mp">' + t("mat_precio") + '</label><input id="mp" type="number" min="0" step="any" value="0"></div><div><label for="mv">' + t("mat_proveedor") + '</label><input id="mv"></div></div><p style="margin-top:1rem"><button class="btn primario" type="submit">' + ic("mas") + t("agregar") + "</button></p></form>",
      montar(c) {
        let tm = null;
        c.querySelectorAll("[data-m]").forEach(i => i.addEventListener("input", () => {
          clearTimeout(tm); tm = setTimeout(async () => {
            const id = i.dataset.m, k = i.dataset.c, v = i.type === "number" ? (parseFloat(i.value) || 0) : i.value;
            if (MATERIALES.some(m => m.id === id)) { const a = Object.assign({}, K.get("matAjustes", {})); a[id] = Object.assign({}, a[id], { [k]: v }); await K.set("matAjustes", a); }
            else await K.set("materiales", K.get("materiales", []).map(m => m.id === id ? Object.assign({}, m, { [k]: v }) : m));
            if (E.mat === id && k === "espesor") { E.espesor = v; guardarE(); }
          }, 500);
        }));
        c.querySelectorAll("[data-borrar]").forEach(b => b.onclick = async () => { if (await K.confirmar(t("eliminar") + "?", { peligro: true, si: t("eliminar") })) { await K.set("materiales", K.get("materiales", []).filter(m => m.id !== b.dataset.borrar)); K.render(); } });
        c.querySelector("#fm").onsubmit = async ev => {
          ev.preventDefault(); const n = c.querySelector("#mn").value.trim(); if (!n) { K.toast(t("falta_nombre")); c.querySelector("#mn").focus(); return; }
          await K.set("materiales", K.get("materiales", []).concat({ id: "m_" + K.uid(), nombre: n, espesor: parseFloat(c.querySelector("#me").value) || 2, precio: parseFloat(c.querySelector("#mp").value) || 0, proveedor: c.querySelector("#mv").value.trim(), nota: "" })); K.render();
        };
      }
    };
  }

  /* ---------- Más ---------- */
  function vMas() {
    const marcas = K.get("checklist", []);
    return {
      html: "<h1>" + t("mas") + '</h1><section class="tarjeta"><h2>' + t("t_check") + "</h2>" + CHECKLIST.map((x, i) => '<label class="casilla"><input type="checkbox" data-ck="' + i + '"' + (marcas[i] ? " checked" : "") + "> " + esc(L(x)) + "</label>").join("") + "</section>" +
        '<section class="tarjeta"><h2>' + t("t_alertas") + "</h2><ul>" + ALERTAS.map(x => "<li>" + esc(L(x)) + "</li>").join("") + "</ul></section>" +
        '<section class="tarjeta"><h2>' + t("t_consejos") + "</h2><ul>" + CONSEJOS.map(x => "<li>" + esc(L(x)) + "</li>").join("") + "</ul></section>" +
        '<p class="k-ocultar-en-enfoque"><a href="../">← ' + t("volver_taller") + "</a></p>",
      montar(c) { c.querySelectorAll("[data-ck]").forEach(i => i.onchange = () => { const m = K.get("checklist", []).slice(); m[+i.dataset.ck] = i.checked; K.set("checklist", m); }); }
    };
  }

  /* ---------- App ---------- */
  const ICONO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4"/><path d="M12 12v9"/></svg>';
  K.iniciar({
    id: "cajalibro",
    nombre: { es: "CajaLibro Fácil", en: "CajaLibro: Easy Book Boxes", pt: "CajaLibro: Caixas de Livro Fáceis" },
    lema: { es: TX.es.lema, en: TX.en.lema, pt: TX.pt.lema },
    dedicatoria: { es: TX.es.dedicatoria, en: TX.en.dedicatoria, pt: TX.pt.dedicatoria },
    icono: ICONO,
    acento: { claro: ["#4A6B4D", "#FFFFFF", "#E2EADF"], oscuro: ["#AFCBA9", "#142016", "#28352A"] },
    textos: TX,
    nav: [{ ruta: "disenar", icono: "regla", texto: "n_disenar" }, { ruta: "proyectos", icono: "libro", texto: "n_proyectos" }, { ruta: "materiales", icono: "lista", texto: "n_materiales" }, { ruta: "mas", icono: "herramienta", texto: "n_mas" }],
    navPadre: { plantilla: "disenar" },
    vistas: { disenar: () => vDisenar(), plantilla: () => vPlantilla(), proyectos: () => vProyectos(), materiales: () => vMateriales(), mas: () => vMas() },
    async alIniciar() { E = Object.assign({}, BASE, K.get("diseno", {})); },
    async alBorrar() { E = Object.assign({}, BASE); }
  });
})();
