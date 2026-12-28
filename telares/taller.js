/* Guía de Telares · puntos por telar, generador de patrones, calculadora de hilo y bitácora.
   Todo se guarda en el dispositivo (IndexedDB vía Kit). */
(function () {
  const TX = {
    es: {
      cat_t: "Categoría", proy_img_alt: "Dibujo de referencia: {t}", proy_img_nota: "Dibujo de referencia generado con IA. Tu pieza puede verse distinta.", cat_todas: "Todas las categorías", cat_tapiz: "Tapiz", cat_mesa: "Mesa y cocina", cat_prendas: "Prendas", cat_bolsos: "Bolsos", cat_arte: "Arte contemporáneo", cat_cama: "Ropa de cama y cojines", cat_cinturones: "Cinturones y cintas", n_patrones: "Patrones", n_bitacora: "Bitácora",
      puntos: "Puntos más comunes", puntos_desc: "Cómo hacer los puntos y técnicas que más se usan en cada telar.", puntos_ver: "Ver todos los puntos",
      pu_para: "Para qué sirve", pu_pasos: "Cómo se hace", pu_error: "Error típico", pu_telares: "Se usa en",
      pu_dib: "Dibujo esquemático: la urdimbre en gris y la trama en color.", pu_img_alt: "Dibujo del punto: {t}", pu_img_nota: "Dibujo generado con IA: la urdimbre en crudo y la trama en color.",
      patrones: "Patrones", patrones_desc: "Dibuja un patrón en cuadrícula, con plantillas o a mano, y llévalo impreso al telar.",
      pt_nuevo: "Nuevo patrón", pt_sin: "Aún no tienes patrones guardados.", pt_nombre: "Nombre", pt_nombre_def: "Patrón {n}",
      pt_telar: "Telar", pt_ancho: "Ancho (cm)", pt_alto: "Alto (cm)", pt_cuadro: "Cada cuadro mide (cm)",
      pt_cuadro_ayuda: "Con cuadros de {q} cm y {e} hilos por cm, cada cuadro son unos {h} hilos de urdimbre.",
      pt_colores: "Colores", pt_color: "Color {l}", pt_nombre_color: "Nombre del color {l}", pt_mas_color: "Agregar color", pt_menos_color: "Quitar el último color",
      pt_plantilla: "Plantilla", pt_generar: "Aplicar plantilla", pt_generar_conf: "La plantilla reemplaza lo que ya pintaste. ¿Seguir?",
      pl_vacio: "Vacío (un color)", pl_rayasH: "Rayas a lo ancho", pl_rayasV: "Rayas a lo largo", pl_ajedrez: "Ajedrez", pl_rombo: "Rombos concéntricos",
      pl_zigzag: "Zigzag", pl_dientes: "Dientes (hachurado)", pl_diagonal: "Diagonal en escalera", pl_cuadros: "Cuadros escoceses",
      pt_pintar: "Pinta tocando o arrastrando sobre la cuadrícula.", pt_pincel: "Color para pintar", pt_espejo: "Espejo (pinta también el lado opuesto)",
      pt_fila: "Rellenar fila completa", pt_deshacer: "Deshacer", pt_simbolos: "Mostrar símbolos",
      pt_resumen: "{c} × {f} cuadros · {a} × {b} cm", pt_cuenta: "Cuadros por color",
      pt_filas: "Instrucciones fila por fila", pt_filas_ayuda: "La fila 1 es la de abajo, la primera que tejes. Se lee de izquierda a derecha.",
      pt_fila_n: "Fila {n}", pt_igual: "igual que la fila {n}",
      pt_urdido: "Orden de urdido", pt_urdido_ayuda: "En este telar el dibujo sale de la urdimbre: urde los colores en este orden, de izquierda a derecha (según la fila 1).",
      pt_calc: "Calcular hilo para este patrón", pt_bit: "Anotar en la bitácora", pt_imprimir: "Imprimir patrón", pt_borrar: "Borrar patrón", pt_borrar_conf: "Se borrará este patrón.",
      pt_dup: "Duplicar", pt_copia: "{n} (copia)", pt_ajuste: "El patrón quedó en {c} × {f} cuadros (máximo 120 × 160). Usa cuadros más grandes para un tejido más grande.",
      pt_cambio_tam: "Cambiar el tamaño borra lo pintado. ¿Seguir?", pt_tamano: "Aplicar tamaño",
      pt_impreso_nota: "Impreso desde la Guía de Telares. Cuadro = {q} cm.",
      calc_t: "Calculadora de hilo y lana", calc_t_desc: "Cuánta urdimbre y trama necesitas según el telar, el punto y el patrón.",
      ct_telar: "Telar", ct_punto: "Punto o técnica", ct_patron: "Patrón (opcional)", ct_sin_patron: "Sin patrón (un color)",
      ct_ancho: "Ancho (cm)", ct_alto: "Largo o alto (cm)", ct_diam: "Diámetro (cm)", ct_epc: "Hilos de urdimbre por cm", ct_ppc: "Pasadas por cm",
      ct_desp: "Urdimbre extra para nudos y desperdicio (cm)", ct_m100u: "Metros por 100 g de la urdimbre", ct_m100t: "Metros por 100 g de la trama",
      ct_m100_ayuda: "Está en la etiqueta del ovillo.", ct_factor: "Factor del punto", ct_factor_ayuda: "Cuánta más trama gasta que el tafetán. Puedes cambiarlo.",
      ct_valores: "Valores sugeridos para este telar. Cámbialos por los tuyos.",
      ct_urd: "Urdimbre: {n} hilos de {l} cm = {m} m ({g} g)", ct_tablillas: "Son {t} tablillas con 4 hilos cada una.", ct_clav: "{n} clavijas, cada una con un hilo doble.",
      ct_tra: "Trama: {m} m ({g} g)", ct_total: "Total: {m} m, unos {g} g",
      ct_comprar: "Compra al menos {g} g (ovillos de 100 g: {o}). Incluye 10 % de margen.",
      ct_por_color: "Por color", ct_col_color: "Color", ct_col_parte: "Parte", ct_col_m: "Metros", ct_col_g: "Gramos",
      ct_urd_color: "En este telar el patrón está en la urdimbre: los colores se reparten en la urdimbre. La trama va de un solo color.",
      ct_estim: "Estimación sin verificar. Los valores sugeridos y los factores de cada punto son aproximados: teje una muestra de 5 × 5 cm, mide lo que usaste y ajusta.",
      ct_punto_calc: "Este telar teje puntos, no urdimbre y trama. Teje 10 vueltas de muestra, pésala y multiplica por el largo que quieres.",
      bitacora: "Bitácora", bitacora_desc: "Anota qué tejiste, qué aprendiste y dónde quedaste. Así retomas sin pensar.",
      bt_nueva: "Nueva entrada", bt_sin: "Aún no hay entradas. Anota tu próxima sesión, aunque sean 10 minutos.",
      bt_retomar: "Para retomar", bt_quedaste: "La última vez ({f}) anotaste: {s}",
      bt_fecha: "Fecha", bt_telar: "Telar", bt_proyecto: "Proyecto", bt_patron: "Patrón", bt_ninguno: "Ninguno", bt_min: "Minutos",
      bt_hice: "Qué hice", bt_hice_ayuda: "Por ejemplo: 12 pasadas de tafetán y una fila de soumak.",
      bt_aprendi: "Qué aprendí o qué falló", bt_propio: "Una decisión que siento mía", bt_propio_ayuda: "Color, textura, escala o soporte que elegiste por gusto propio.",
      bt_sig: "Dónde quedé o próximo paso", bt_foto: "Foto", bt_foto_add: "Agregar foto", bt_foto_quitar: "Quitar foto",
      bt_guardar: "Guardar entrada", bt_borrar: "Borrar entrada", bt_borrar_conf: "Se borrará esta entrada.", bt_editar: "Editar",
      bt_stats: "Entradas: {n} · Tiempo tejido: {h}", bt_csv: "Descargar CSV", bt_imprimir: "Imprimir bitácora", bt_filtrar: "Filtrar por telar",
      bt_guardada: "Entrada guardada", bt_volver: "Bitácora",
      mas_puntos_desc: "Pasos, dibujo y error típico de cada punto.", mas_calc_desc: "Urdimbre y trama según telar, punto y patrón.", mas_mat_desc: "Fibras, grosores y dónde comprar."
    },
    en: {
      cat_t: "Category", proy_img_alt: "Reference drawing: {t}", proy_img_nota: "AI-generated reference drawing. Your piece may look different.", cat_todas: "All categories", cat_tapiz: "Wall hangings", cat_mesa: "Table and kitchen", cat_prendas: "Garments", cat_bolsos: "Bags", cat_arte: "Contemporary art", cat_cama: "Bedding and cushions", cat_cinturones: "Belts and bands", n_patrones: "Patterns", n_bitacora: "Journal",
      puntos: "Most common stitches", puntos_desc: "How to do the stitches and techniques most used on each loom.", puntos_ver: "See all stitches",
      pu_para: "What it is for", pu_pasos: "How to do it", pu_error: "Typical mistake", pu_telares: "Used on",
      pu_dib: "Schematic drawing: warp in grey, weft in colour.", pu_img_alt: "Drawing of the stitch: {t}", pu_img_nota: "AI-generated drawing: warp in natural, weft in colour.",
      patrones: "Patterns", patrones_desc: "Draw a grid pattern, from a template or by hand, and take it printed to the loom.",
      pt_nuevo: "New pattern", pt_sin: "You have no saved patterns yet.", pt_nombre: "Name", pt_nombre_def: "Pattern {n}",
      pt_telar: "Loom", pt_ancho: "Width (cm)", pt_alto: "Height (cm)", pt_cuadro: "Each square measures (cm)",
      pt_cuadro_ayuda: "With {q} cm squares and {e} ends per cm, each square is about {h} warp threads.",
      pt_colores: "Colours", pt_color: "Colour {l}", pt_nombre_color: "Name of colour {l}", pt_mas_color: "Add colour", pt_menos_color: "Remove last colour",
      pt_plantilla: "Template", pt_generar: "Apply template", pt_generar_conf: "The template replaces what you painted. Continue?",
      pl_vacio: "Empty (one colour)", pl_rayasH: "Weft stripes", pl_rayasV: "Warp stripes", pl_ajedrez: "Checkerboard", pl_rombo: "Concentric diamonds",
      pl_zigzag: "Zigzag", pl_dientes: "Teeth (hatching)", pl_diagonal: "Stepped diagonal", pl_cuadros: "Plaid",
      pt_pintar: "Paint by tapping or dragging on the grid.", pt_pincel: "Paint colour", pt_espejo: "Mirror (also paints the opposite side)",
      pt_fila: "Fill whole row", pt_deshacer: "Undo", pt_simbolos: "Show symbols",
      pt_resumen: "{c} × {f} squares · {a} × {b} cm", pt_cuenta: "Squares per colour",
      pt_filas: "Row-by-row instructions", pt_filas_ayuda: "Row 1 is the bottom one, the first you weave. Read left to right.",
      pt_fila_n: "Row {n}", pt_igual: "same as row {n}",
      pt_urdido: "Warping order", pt_urdido_ayuda: "On this loom the design comes from the warp: warp the colours in this order, left to right (from row 1).",
      pt_calc: "Calculate yarn for this pattern", pt_bit: "Add to journal", pt_imprimir: "Print pattern", pt_borrar: "Delete pattern", pt_borrar_conf: "This pattern will be deleted.",
      pt_dup: "Duplicate", pt_copia: "{n} (copy)", pt_ajuste: "The pattern is {c} × {f} squares (maximum 120 × 160). Use bigger squares for a bigger piece.",
      pt_cambio_tam: "Changing the size clears what you painted. Continue?", pt_tamano: "Apply size",
      pt_impreso_nota: "Printed from the Looms Guide. Square = {q} cm.",
      calc_t: "Yarn calculator", calc_t_desc: "How much warp and weft you need for the loom, stitch and pattern.",
      ct_telar: "Loom", ct_punto: "Stitch or technique", ct_patron: "Pattern (optional)", ct_sin_patron: "No pattern (one colour)",
      ct_ancho: "Width (cm)", ct_alto: "Length or height (cm)", ct_diam: "Diameter (cm)", ct_epc: "Warp ends per cm", ct_ppc: "Picks per cm",
      ct_desp: "Extra warp for knots and waste (cm)", ct_m100u: "Metres per 100 g of warp", ct_m100t: "Metres per 100 g of weft",
      ct_m100_ayuda: "It is on the ball band.", ct_factor: "Stitch factor", ct_factor_ayuda: "How much more weft it uses than tabby. You can change it.",
      ct_valores: "Suggested values for this loom. Replace them with yours.",
      ct_urd: "Warp: {n} threads of {l} cm = {m} m ({g} g)", ct_tablillas: "That is {t} tablets with 4 threads each.", ct_clav: "{n} pegs, each with a doubled thread.",
      ct_tra: "Weft: {m} m ({g} g)", ct_total: "Total: {m} m, about {g} g",
      ct_comprar: "Buy at least {g} g (100 g balls: {o}). Includes a 10% margin.",
      ct_por_color: "By colour", ct_col_color: "Colour", ct_col_parte: "Share", ct_col_m: "Metres", ct_col_g: "Grams",
      ct_urd_color: "On this loom the pattern is in the warp: colours are split across the warp. The weft is one colour.",
      ct_estim: "Unverified estimate. Suggested values and stitch factors are approximate: weave a 5 × 5 cm sample, measure what you used and adjust.",
      ct_punto_calc: "This loom makes knit stitches, not warp and weft. Knit 10 sample rounds, weigh them and multiply by the length you want.",
      bitacora: "Journal", bitacora_desc: "Note what you wove, what you learned and where you stopped. That way you pick up without thinking.",
      bt_nueva: "New entry", bt_sin: "No entries yet. Note your next session, even if it is 10 minutes.",
      bt_retomar: "To pick up", bt_quedaste: "Last time ({f}) you wrote: {s}",
      bt_fecha: "Date", bt_telar: "Loom", bt_proyecto: "Project", bt_patron: "Pattern", bt_ninguno: "None", bt_min: "Minutes",
      bt_hice: "What I did", bt_hice_ayuda: "For example: 12 picks of tabby and one row of soumak.",
      bt_aprendi: "What I learned or what went wrong", bt_propio: "A decision that feels mine", bt_propio_ayuda: "Colour, texture, scale or support you chose by your own taste.",
      bt_sig: "Where I stopped or next step", bt_foto: "Photo", bt_foto_add: "Add photo", bt_foto_quitar: "Remove photo",
      bt_guardar: "Save entry", bt_borrar: "Delete entry", bt_borrar_conf: "This entry will be deleted.", bt_editar: "Edit",
      bt_stats: "Entries: {n} · Time weaving: {h}", bt_csv: "Download CSV", bt_imprimir: "Print journal", bt_filtrar: "Filter by loom",
      bt_guardada: "Entry saved", bt_volver: "Journal",
      mas_puntos_desc: "Steps, drawing and typical mistake for each stitch.", mas_calc_desc: "Warp and weft by loom, stitch and pattern.", mas_mat_desc: "Fibres, weights and where to buy."
    },
    pt: {
      cat_t: "Categoria", proy_img_alt: "Desenho de referência: {t}", proy_img_nota: "Desenho de referência gerado com IA. Sua peça pode ficar diferente.", cat_todas: "Todas as categorias", cat_tapiz: "Tapeçaria", cat_mesa: "Mesa e cozinha", cat_prendas: "Roupas", cat_bolsos: "Bolsas", cat_arte: "Arte contemporânea", cat_cama: "Roupa de cama e almofadas", cat_cinturones: "Cintos e fitas", n_patrones: "Padrões", n_bitacora: "Diário",
      puntos: "Pontos mais comuns", puntos_desc: "Como fazer os pontos e técnicas mais usados em cada tear.", puntos_ver: "Ver todos os pontos",
      pu_para: "Para que serve", pu_pasos: "Como se faz", pu_error: "Erro típico", pu_telares: "Usado em",
      pu_dib: "Desenho esquemático: urdume em cinza, trama em cor.", pu_img_alt: "Desenho do ponto: {t}", pu_img_nota: "Desenho gerado com IA: urdume em cru, trama em cor.",
      patrones: "Padrões", patrones_desc: "Desenhe um padrão em grade, com modelos ou à mão, e leve impresso ao tear.",
      pt_nuevo: "Novo padrão", pt_sin: "Você ainda não tem padrões salvos.", pt_nombre: "Nome", pt_nombre_def: "Padrão {n}",
      pt_telar: "Tear", pt_ancho: "Largura (cm)", pt_alto: "Altura (cm)", pt_cuadro: "Cada quadrado mede (cm)",
      pt_cuadro_ayuda: "Com quadrados de {q} cm e {e} fios por cm, cada quadrado tem uns {h} fios de urdume.",
      pt_colores: "Cores", pt_color: "Cor {l}", pt_nombre_color: "Nome da cor {l}", pt_mas_color: "Adicionar cor", pt_menos_color: "Tirar a última cor",
      pt_plantilla: "Modelo", pt_generar: "Aplicar modelo", pt_generar_conf: "O modelo substitui o que você pintou. Continuar?",
      pl_vacio: "Vazio (uma cor)", pl_rayasH: "Listras na largura", pl_rayasV: "Listras no comprimento", pl_ajedrez: "Xadrez", pl_rombo: "Losangos concêntricos",
      pl_zigzag: "Zigue-zague", pl_dientes: "Dentes (hachurado)", pl_diagonal: "Diagonal em escada", pl_cuadros: "Xadrez escocês",
      pt_pintar: "Pinte tocando ou arrastando na grade.", pt_pincel: "Cor para pintar", pt_espejo: "Espelho (pinta também o lado oposto)",
      pt_fila: "Preencher a fileira", pt_deshacer: "Desfazer", pt_simbolos: "Mostrar símbolos",
      pt_resumen: "{c} × {f} quadrados · {a} × {b} cm", pt_cuenta: "Quadrados por cor",
      pt_filas: "Instruções fileira por fileira", pt_filas_ayuda: "A fileira 1 é a de baixo, a primeira que você tece. Leia da esquerda para a direita.",
      pt_fila_n: "Fileira {n}", pt_igual: "igual à fileira {n}",
      pt_urdido: "Ordem de urdidura", pt_urdido_ayuda: "Neste tear o desenho vem do urdume: urda as cores nesta ordem, da esquerda para a direita (pela fileira 1).",
      pt_calc: "Calcular fio para este padrão", pt_bit: "Anotar no diário", pt_imprimir: "Imprimir padrão", pt_borrar: "Apagar padrão", pt_borrar_conf: "Este padrão será apagado.",
      pt_dup: "Duplicar", pt_copia: "{n} (cópia)", pt_ajuste: "O padrão ficou com {c} × {f} quadrados (máximo 120 × 160). Use quadrados maiores para uma peça maior.",
      pt_cambio_tam: "Mudar o tamanho apaga o que você pintou. Continuar?", pt_tamano: "Aplicar tamanho",
      pt_impreso_nota: "Impresso do Guia de Teares. Quadrado = {q} cm.",
      calc_t: "Calculadora de fio e lã", calc_t_desc: "Quanto urdume e trama você precisa conforme o tear, o ponto e o padrão.",
      ct_telar: "Tear", ct_punto: "Ponto ou técnica", ct_patron: "Padrão (opcional)", ct_sin_patron: "Sem padrão (uma cor)",
      ct_ancho: "Largura (cm)", ct_alto: "Comprimento ou altura (cm)", ct_diam: "Diâmetro (cm)", ct_epc: "Fios de urdume por cm", ct_ppc: "Passadas por cm",
      ct_desp: "Urdume extra para nós e perdas (cm)", ct_m100u: "Metros por 100 g do urdume", ct_m100t: "Metros por 100 g da trama",
      ct_m100_ayuda: "Está na etiqueta do novelo.", ct_factor: "Fator do ponto", ct_factor_ayuda: "Quanto mais trama gasta que o tafetá. Você pode mudar.",
      ct_valores: "Valores sugeridos para este tear. Troque pelos seus.",
      ct_urd: "Urdume: {n} fios de {l} cm = {m} m ({g} g)", ct_tablillas: "São {t} cartões com 4 fios cada.", ct_clav: "{n} pinos, cada um com um fio duplo.",
      ct_tra: "Trama: {m} m ({g} g)", ct_total: "Total: {m} m, cerca de {g} g",
      ct_comprar: "Compre pelo menos {g} g (novelos de 100 g: {o}). Inclui 10 % de margem.",
      ct_por_color: "Por cor", ct_col_color: "Cor", ct_col_parte: "Parte", ct_col_m: "Metros", ct_col_g: "Gramas",
      ct_urd_color: "Neste tear o padrão está no urdume: as cores se dividem no urdume. A trama é de uma cor só.",
      ct_estim: "Estimativa não verificada. Os valores sugeridos e os fatores de cada ponto são aproximados: teça uma amostra de 5 × 5 cm, meça o que usou e ajuste.",
      ct_punto_calc: "Este tear faz pontos de tricô, não urdume e trama. Teça 10 voltas de amostra, pese e multiplique pelo comprimento desejado.",
      bitacora: "Diário", bitacora_desc: "Anote o que teceu, o que aprendeu e onde parou. Assim você retoma sem pensar.",
      bt_nueva: "Nova entrada", bt_sin: "Ainda não há entradas. Anote sua próxima sessão, mesmo que seja de 10 minutos.",
      bt_retomar: "Para retomar", bt_quedaste: "Da última vez ({f}) você anotou: {s}",
      bt_fecha: "Data", bt_telar: "Tear", bt_proyecto: "Projeto", bt_patron: "Padrão", bt_ninguno: "Nenhum", bt_min: "Minutos",
      bt_hice: "O que fiz", bt_hice_ayuda: "Por exemplo: 12 passadas de tafetá e uma fileira de soumak.",
      bt_aprendi: "O que aprendi ou o que deu errado", bt_propio: "Uma decisão que sinto minha", bt_propio_ayuda: "Cor, textura, escala ou suporte que você escolheu por gosto próprio.",
      bt_sig: "Onde parei ou próximo passo", bt_foto: "Foto", bt_foto_add: "Adicionar foto", bt_foto_quitar: "Tirar foto",
      bt_guardar: "Salvar entrada", bt_borrar: "Apagar entrada", bt_borrar_conf: "Esta entrada será apagada.", bt_editar: "Editar",
      bt_stats: "Entradas: {n} · Tempo tecendo: {h}", bt_csv: "Baixar CSV", bt_imprimir: "Imprimir diário", bt_filtrar: "Filtrar por tear",
      bt_guardada: "Entrada salva", bt_volver: "Diário",
      mas_puntos_desc: "Passos, desenho e erro típico de cada ponto.", mas_calc_desc: "Urdume e trama por tear, ponto e padrão.", mas_mat_desc: "Fibras, espessuras e onde comprar."
    }
  };

  /* Valores sugeridos por telar (estimaciones de Claude, sin verificar). */
  const DEF = {
    carton: { epc: 2, ppc: 3, desp: 10 }, bastidor: { epc: 2, ppc: 3, desp: 15 }, circular: { epc: 0, ppc: 3, desp: 0 },
    peine: { epc: 3, ppc: 3, desp: 50 }, maria: { epc: 3, ppc: 3, desp: 40 }, mapuche: { epc: 6, ppc: 2, desp: 20 },
    vikingo: { epc: 8, ppc: 4, desp: 40 }, clavijas: { epc: 0.4, ppc: 1, desp: 50 }, huck: { epc: 4, ppc: 4, desp: 50 }, calcetines: { epc: 0, ppc: 0, desp: 0 }
  };
  /* Trama que gasta cada punto comparada con el tafetán (estimaciones sin verificar). */
  const FACTOR = { tafetan: 1.1, torcido: 1.2, soumak: 2.5, rya: 4, bucles: 2.5, ranura: 1.1, entrelazado: 1.15, hachurado: 1.1, espiral: 1.1, ocho: 1.3,
    leno: 1.1, encaje: 1.15, brooks: 1.3, medallon: 1.2, vainica: 1.1, remate: 1.1, fazUrdimbre: 1, rayas: 1.1, nimin: 1, giroTablillas: 1, diagonal: 1, huckPunto: 1.15 };
  const URDIMBRE_DIBUJA = ["mapuche", "vikingo"];
  const SIMB = ["", "●", "▲", "■", "✕", "◆", "○", "★", "+"];
  const COLORES_INI = ["#F2EBDD", "#8A4B32", "#2F3B45", "#C9A227", "#6B7F5A", "#A9B7C6", "#5B4E72", "#B85C5C"];
  const LETRA = i => String.fromCharCode(65 + i);

  const CSS = '.proy-img{float:right;margin:0 0 .6rem 1rem;max-width:240px;width:42%}.proy-img img{width:100%;height:auto;border-radius:10px;display:block}.proy-mini{display:block;width:120px;height:120px;object-fit:contain;border-radius:8px;margin-bottom:.5rem}@media (max-width:520px){.proy-img{float:none;width:70%;margin:0 auto .6rem}}.solo-imprimir{display:none}@media print{.solo-imprimir{display:block}.pt-hoja svg{width:100%;height:auto;max-height:22cm}}' +
    '.pu-u{stroke:var(--suave);stroke-width:1.5}.pu-u2{stroke:var(--suave);stroke-width:1.5}.pu-t{stroke:var(--acento);stroke-width:2.5}.pu-t2{stroke:var(--texto);stroke-width:2.5}' +
    '.pu-img{margin:0;width:200px;flex:none}.pu-img img{width:100%;height:auto;border-radius:10px;display:block}@media (max-width:520px){.pu-img{width:100%;max-width:300px;margin:0 auto}}' +
    '.pu-dib{background:var(--papel2);border-radius:10px;padding:.4rem;width:140px;flex:none;color:var(--texto)}.pu-dib svg{width:100%;height:auto;display:block}' +
    '.pu-cuerpo{display:flex;gap:1rem;align-items:flex-start;flex-wrap:wrap}.pu-cuerpo>div{flex:1 1 220px}' +
    '.pt-lienzo{max-width:100%;overflow:auto;border:1px solid var(--borde);border-radius:8px;background:var(--papel2);touch-action:none}.pt-lienzo canvas{display:block;cursor:crosshair}' +
    '.pt-paleta{display:flex;flex-wrap:wrap;gap:.4rem}.pt-paleta button{min-width:3rem;min-height:2.75rem;border-radius:8px;border:2px solid var(--borde);font-weight:700}.pt-paleta button[aria-pressed=true]{outline:3px solid var(--acento);outline-offset:2px}' +
    '.pt-col{display:grid;grid-template-columns:auto 3rem 1fr;gap:.4rem;align-items:center;margin-bottom:.3rem}.pt-col input[type=color]{width:3rem;height:2.5rem;padding:0;border:1px solid var(--borde);border-radius:6px}' +
    '.pt-filas{max-height:22rem;overflow:auto}.pt-filas li{margin:.15rem 0}@media print{.pt-filas{max-height:none;overflow:visible}}' +
    '.sw{display:inline-block;width:1.1em;height:1.1em;border:1px solid var(--texto);border-radius:3px;vertical-align:-.2em;margin-right:.3em}' +
    '.bt-foto{max-width:220px;border-radius:8px;display:block;margin:.5rem 0}.tabla-c{border-collapse:collapse;width:100%}.tabla-c th,.tabla-c td{border-bottom:1px solid var(--borde);padding:.35rem .4rem;text-align:left}';

  if (typeof document !== "undefined" && !document.getElementById("taller-css")) { const st = document.createElement("style"); st.id = "taller-css"; st.textContent = CSS; document.head.appendChild(st); }

  function crear(ctx) {
    const { t, L, esc, ic, K, TELARES, PROYECTOS, telar, num, lista, nivelChip } = ctx;
    const PU = window.PUNTOS;
    if (!document.getElementById("taller-css")) { const st = document.createElement("style"); st.id = "taller-css"; st.textContent = CSS; document.head.appendChild(st); }
    const svgPunto = id => '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="' + esc(t("pu_dib")) + '">' + (PU.DIB[id] || "") + "</svg>";
    const telaresDe = pid => TELARES.filter(x => (PU.POR_TELAR[x.id] || []).includes(pid));

    /* ---------- Puntos ---------- */
    function fichaPunto(pid, abierto, conTelares) {
      const p = PU.P[pid]; if (!p) return "";
      return '<details class="tarjeta" id="pu-' + pid + '"' + (abierto ? " open" : "") + '><summary><b>' + esc(L(p.nombre)) + "</b> " + nivelChip(p.nivel) + "</summary>" +
        '<div class="pu-cuerpo" style="margin-top:.6rem">' + (p.img ? '<figure class="pu-img"><img src="' + p.img + '" alt="' + esc(t("pu_img_alt", { t: L(p.nombre) })) + '" width="200" height="200" loading="lazy"><figcaption class="peq suave">' + t("pu_img_nota") + "</figcaption></figure>" : '<div class="pu-dib">' + svgPunto(p.dib) + "</div>") + "<div>" +
        "<p><b>" + t("pu_para") + ":</b> " + esc(L(p.para)) + "</p><p><b>" + t("pu_pasos") + ':</b></p><ol class="pasos">' + p.pasos.map(x => "<li>" + esc(L(x)) + "</li>").join("") + "</ol>" +
        '<p class="nota aviso"><b>' + t("pu_error") + ":</b> " + esc(L(p.error)) + "</p>" +
        (conTelares ? '<p class="peq suave">' + t("pu_telares") + ": " + telaresDe(pid).map(x => '<a href="#/telar/' + x.id + '">' + esc(L(x.nombre)) + "</a>").join(", ") + "</p>" : "") +
        "</div></div></details>";
    }
    function seccionPuntos(tl) {
      const ids = PU.POR_TELAR[tl.id] || []; if (!ids.length) return "";
      return '<section class="tarjeta"><h2>' + t("puntos") + '</h2><p class="peq suave">' + t("pu_dib") + "</p>" + ids.map((pid, i) => fichaPunto(pid, i === 0, false)).join("") +
        '<p class="fila no-imprimir"><a class="btn" href="#/patrones/' + tl.id + '">' + ic("cuadricula") + t("pt_nuevo") + '</a><a class="btn" href="#/calculadora/' + tl.id + '">' + ic("regla") + t("calc_t") + "</a></p></section>";
    }
    let filtroPu = "";
    function vPuntos(tid) {
      if (tid && telar(tid)) tid = telar(tid).id;
      if (tid !== undefined) filtroPu = tid;
      const ids = filtroPu ? (PU.POR_TELAR[filtroPu] || []) : Object.keys(PU.P).sort((a, b) => PU.P[a].nivel - PU.P[b].nivel || L(PU.P[a].nombre).localeCompare(L(PU.P[b].nombre), K.lang));
      return {
        html: "<h1>" + t("puntos") + '</h1><p class="suave">' + t("puntos_desc") + '</p><label for="pf">' + t("filtrar_telar") + '</label><select id="pf"><option value="">' + t("todos") + "</option>" +
          TELARES.map(x => '<option value="' + x.id + '"' + (filtroPu === x.id ? " selected" : "") + ">" + esc(L(x.nombre)) + "</option>").join("") + '</select><div style="margin-top:1rem">' +
          ids.map(pid => fichaPunto(pid, false, true)).join("") + "</div>",
        montar(c) { c.querySelector("#pf").onchange = e => { filtroPu = e.target.value; location.hash = "#/puntos" + (filtroPu ? "/" + filtroPu : ""); }; }
      };
    }

    /* ---------- Patrones ---------- */
    const patrones = () => lista("patrones");
    const patron = id => patrones().find(p => p.id === id);
    async function guardarPatron(p) { const ps = patrones().filter(x => x.id !== p.id); ps.unshift(p); await K.set("patrones", ps); }
    function medidas(p) {
      let cols = Math.max(1, Math.round(p.ancho / p.cuadro)), rows = Math.max(1, Math.round(p.alto / p.cuadro)), ajustado = false;
      if (cols > 120) { cols = 120; ajustado = true; } if (rows > 160) { rows = 160; ajustado = true; }
      return { cols, rows, ajustado };
    }
    function plantilla(tipo, cols, rows, n) {
      const out = new Uint8Array(cols * rows), set = (c, r, v) => { out[r * cols + c] = v; };
      const banda = (tot) => Math.max(1, Math.round(tot / (n * 3)));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        let v = 0;
        if (tipo === "rayasH") v = Math.floor(r / banda(rows)) % n;
        else if (tipo === "rayasV") v = Math.floor(c / banda(cols)) % n;
        else if (tipo === "ajedrez") { const b = Math.max(2, Math.round(Math.min(cols, rows) / 6)); v = (Math.floor(c / b) + Math.floor(r / b)) % Math.min(2, n); }
        else if (tipo === "rombo") { const d = Math.abs(c - (cols - 1) / 2) + Math.abs(r - (rows - 1) / 2) * (cols / rows); v = Math.floor(d / Math.max(1, Math.round(cols / (n * 4)))) % n; }
        else if (tipo === "zigzag") { const per = Math.max(4, Math.round(cols / 4)), x = c % per, tri = x < per / 2 ? x : per - x; v = Math.floor((r + tri) / Math.max(2, Math.round(per / 2))) % n; }
        else if (tipo === "dientes") { const dz = Math.max(1, Math.round(cols / 12)), lim = cols / 2 + (Math.floor(r / 2) % 2 ? dz : -dz); v = c < lim ? 0 : Math.min(1, n - 1); }
        else if (tipo === "diagonal") v = c < (r + 1) * cols / rows ? Math.min(1, n - 1) : 0;
        else if (tipo === "cuadros") { const b = banda(cols), a = Math.floor(c / b) % n, bb = Math.floor(r / b) % n; v = a === bb ? a : (a + bb) % 2 ? a : bb; }
        set(c, r, v);
      }
      return Array.from(out).join("");
    }
    function nuevoPatron(tid) {
      const n = patrones().length + 1, tl = telar(tid) || telar("bastidor");
      const p = { id: K.uid(), nombre: t("pt_nombre_def", { n }), telar: tl.id, ancho: 20, alto: 25, cuadro: 1, plantilla: "rombo",
        colores: COLORES_INI.slice(0, 3).map((h, i) => ({ hex: h, nombre: t("pt_color", { l: LETRA(i) }) })), creado: Date.now() };
      const m = medidas(p); p.cols = m.cols; p.rows = m.rows; p.celdas = plantilla("rombo", m.cols, m.rows, 3);
      return p;
    }
    function conteo(p) { const c = new Array(p.colores.length).fill(0); for (const ch of p.celdas) c[+ch] = (c[+ch] || 0) + 1; return c; }
    function filas(p) {
      const out = [], previas = {};
      for (let k = 0; k < p.rows; k++) {
        const r = p.rows - 1 - k, fila = p.celdas.substr(r * p.cols, p.cols);
        if (previas[fila]) { out.push(t("pt_fila_n", { n: k + 1 }) + ": " + t("pt_igual", { n: previas[fila] })); continue; }
        previas[fila] = k + 1;
        const tramos = []; let ant = fila[0], n = 0;
        for (const ch of fila + "|") { if (ch === ant) n++; else { tramos.push(n + " " + LETRA(+ant)); ant = ch; n = 1; } }
        out.push(t("pt_fila_n", { n: k + 1 }) + ": " + tramos.join(" · "));
      }
      return out;
    }
    function urdido(p) {
      const fila = p.celdas.substr((p.rows - 1) * p.cols, p.cols), tramos = []; let ant = fila[0], n = 0;
      for (const ch of fila + "|") { if (ch === ant) n++; else { tramos.push(n + " " + LETRA(+ant)); ant = ch; n = 1; } }
      return tramos.join(" · ");
    }
    function leyenda(p, cuenta) {
      const tot = p.cols * p.rows;
      return '<ul style="list-style:none;padding:0;margin:0">' + p.colores.map((c, i) => '<li><span class="sw" style="background:' + esc(c.hex) + '"></span><b>' + LETRA(i) + "</b> " + (SIMB[i] ? SIMB[i] + " " : "") + esc(c.nombre) +
        (cuenta ? ' <span class="suave">· ' + cuenta[i] + " (" + Math.round(100 * cuenta[i] / tot) + " %)</span>" : "") + "</li>").join("") + "</ul>";
    }
    function contraste(hex) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 140 ? "#000" : "#fff"; }
    function svgPatron(p) {
      const q = 10, W = p.cols * q, H = p.rows * q, m = 24; let s = "";
      for (let r = 0; r < p.rows; r++) for (let c = 0; c < p.cols; c++) {
        const v = +p.celdas[r * p.cols + c], col = p.colores[v] || p.colores[0];
        s += '<rect x="' + (m + c * q) + '" y="' + (m + r * q) + '" width="' + q + '" height="' + q + '" fill="' + col.hex + '" stroke="#999" stroke-width=".3"/>';
        if (SIMB[v]) s += '<text x="' + (m + c * q + q / 2) + '" y="' + (m + r * q + q * 0.78) + '" font-size="7" text-anchor="middle" fill="' + contraste(col.hex) + '">' + SIMB[v] + "</text>";
      }
      for (let c = 0; c <= p.cols; c += 5) s += '<line x1="' + (m + c * q) + '" y1="' + m + '" x2="' + (m + c * q) + '" y2="' + (m + H) + '" stroke="#000" stroke-width="' + (c % 10 ? .6 : 1.2) + '"/>' + (c && c % 10 === 0 ? '<text x="' + (m + c * q) + '" y="' + (m - 6) + '" font-size="8" text-anchor="middle">' + c + "</text>" : "");
      for (let k = 0; k <= p.rows; k += 5) { const y = m + H - k * q; s += '<line x1="' + m + '" y1="' + y + '" x2="' + (m + W) + '" y2="' + y + '" stroke="#000" stroke-width="' + (k % 10 ? .6 : 1.2) + '"/>' + (k && k % 10 === 0 ? '<text x="' + (m - 4) + '" y="' + (y + 3) + '" font-size="8" text-anchor="end">' + k + "</text>" : ""); }
      return '<svg viewBox="0 0 ' + (W + 2 * m) + " " + (H + 2 * m) + '" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" role="img" aria-label="' + esc(p.nombre) + '">' + s + "</svg>";
    }

    function vPatrones(tid) {
      const ps = patrones();
      return {
        html: '<div class="entre"><h1>' + t("patrones") + '</h1><div class="fila"><a class="btn" href="#/imagen' + (tid ? "/" + tid : "") + '">' + ic("foto") + t("im_boton") + '</a><button class="btn primario" id="ptn">' + ic("mas") + t("pt_nuevo") + '</button></div></div><p class="suave">' + t("patrones_desc") + "</p>" +
          (ps.length ? '<div class="rejilla">' + ps.map(p => { const tl = telar(p.telar); return '<article class="tarjeta"><h3><a href="#/patron/' + p.id + '">' + esc(p.nombre) + '</a></h3><p class="fila">' + (tl ? '<span class="chip">' + esc(L(tl.nombre)) + "</span>" : "") + '<span class="chip">' + p.ancho + " × " + p.alto + " cm</span></p>" +
            '<a href="#/patron/' + p.id + '" aria-hidden="true" tabindex="-1" style="display:block;max-width:180px">' + svgPatron(p) + "</a></article>"; }).join("") + "</div>" : '<p class="vacio">' + t("pt_sin") + "</p>"),
        montar(c) { c.querySelector("#ptn").onclick = async () => { const p = nuevoPatron(tid); await guardarPatron(p); location.hash = "#/patron/" + p.id; }; }
      };
    }

    let pincel = 1, espejo = false, simbolos = true, historial = [];
    function vPatron(id) {
      const p = patron(id); if (!p) return vPatrones();
      if (pincel >= p.colores.length) pincel = Math.min(1, p.colores.length - 1);
      const tl = telar(p.telar), cuenta = conteo(p), d = DEF[p.telar] || DEF.bastidor;
      const opt = (v, txt, act) => '<option value="' + v + '"' + (v === act ? " selected" : "") + ">" + esc(txt) + "</option>";
      const urdDibuja = URDIMBRE_DIBUJA.includes(p.telar);
      const html = '<p class="no-imprimir"><a href="#/patrones">← ' + t("patrones") + "</a></p>" +
        '<h1>' + esc(p.nombre) + "</h1>" +
        '<p class="fila"><span class="chip">' + esc(tl ? L(tl.nombre) : "") + '</span><span class="chip">' + t("pt_resumen", { c: p.cols, f: p.rows, a: num(p.ancho, 1), b: num(p.alto, 1) }) + "</span></p>" +
        '<details class="tarjeta no-imprimir"' + (p.celdas.length ? "" : " open") + "><summary><b>" + t("pt_nombre") + ", " + t("pt_telar").toLowerCase() + ", " + t("pt_colores").toLowerCase() + "</b></summary>" +
        '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));margin-top:.6rem">' +
        '<div><label for="pn">' + t("pt_nombre") + '</label><input id="pn" value="' + esc(p.nombre) + '"></div>' +
        '<div><label for="pte">' + t("pt_telar") + '</label><select id="pte">' + TELARES.filter(x => x.id !== "calcetines").map(x => opt(x.id, L(x.nombre), p.telar)).join("") + "</select></div>" +
        '<div><label for="pa">' + t("pt_ancho") + '</label><input id="pa" type="number" min="1" step="0.5" inputmode="decimal" value="' + p.ancho + '"></div>' +
        '<div><label for="pl">' + t("pt_alto") + '</label><input id="pl" type="number" min="1" step="0.5" inputmode="decimal" value="' + p.alto + '"></div>' +
        '<div><label for="pq">' + t("pt_cuadro") + '<span class="ayuda">' + t("pt_cuadro_ayuda", { q: num(p.cuadro, 2), e: num(d.epc || 2, 1), h: num((d.epc || 2) * p.cuadro, 1) }) + '</span></label><input id="pq" type="number" min="0.25" step="0.25" inputmode="decimal" value="' + p.cuadro + '"></div>' +
        '</div><p><button class="btn" id="ptam">' + t("pt_tamano") + "</button></p>" +
        "<h3>" + t("pt_colores") + "</h3>" + p.colores.map((c, i) => '<div class="pt-col"><b>' + LETRA(i) + " " + (SIMB[i] || "") + '</b><input type="color" data-chex="' + i + '" value="' + esc(c.hex) + '" aria-label="' + esc(t("pt_color", { l: LETRA(i) })) + '"><input data-cnom="' + i + '" value="' + esc(c.nombre) + '" aria-label="' + esc(t("pt_nombre_color", { l: LETRA(i) })) + '"></div>').join("") +
        '<p class="fila">' + (p.colores.length < 8 ? '<button class="btn chico" id="cmas">' + ic("mas") + t("pt_mas_color") + "</button>" : "") + (p.colores.length > 2 ? '<button class="btn chico" id="cmenos">' + t("pt_menos_color") + "</button>" : "") + "</p>" +
        '<h3>' + t("pt_plantilla") + '</h3><div class="fila"><select id="ppl" aria-label="' + esc(t("pt_plantilla")) + '">' + ["vacio", "rayasH", "rayasV", "ajedrez", "rombo", "zigzag", "dientes", "diagonal", "cuadros"].map(k => opt(k, t("pl_" + k), p.plantilla)).join("") +
        '</select><button class="btn" id="pgen">' + t("pt_generar") + "</button></div></details>" +
        '<section class="tarjeta no-imprimir"><p class="peq suave">' + t("pt_pintar") + '</p><div class="pt-paleta" role="radiogroup" aria-label="' + esc(t("pt_pincel")) + '">' +
        p.colores.map((c, i) => '<button role="radio" data-pin="' + i + '" aria-pressed="' + (pincel === i) + '" aria-checked="' + (pincel === i) + '" style="background:' + esc(c.hex) + ";color:" + contraste(c.hex) + '" title="' + esc(c.nombre) + '">' + LETRA(i) + " " + (SIMB[i] || "") + "</button>").join("") + "</div>" +
        '<p class="fila" style="margin-top:.6rem"><label class="casilla" style="margin:0"><input type="checkbox" id="pesp"' + (espejo ? " checked" : "") + "> " + t("pt_espejo") + '</label><label class="casilla" style="margin:0"><input type="checkbox" id="psim"' + (simbolos ? " checked" : "") + "> " + t("pt_simbolos") + "</label></p>" +
        '<p class="fila"><button class="btn chico" id="pfila" aria-pressed="false">' + t("pt_fila") + '</button><button class="btn chico" id="pdes"' + (historial.length ? "" : " disabled") + ">" + t("pt_deshacer") + "</button></p>" +
        '<div class="pt-lienzo"><canvas id="pcv"></canvas></div></section>' +
        '<div class="solo-imprimir pt-hoja"><p class="peq">' + t("pt_impreso_nota", { q: num(p.cuadro, 2) }) + "</p>" + svgPatron(p) + "</div>" +
        '<div class="rejilla"><section class="tarjeta"><h2>' + t("pt_cuenta") + '</h2><div id="pley">' + leyenda(p, cuenta) + "</div>" +
        (urdDibuja ? "<h3>" + t("pt_urdido") + '</h3><p class="peq suave">' + t("pt_urdido_ayuda") + '</p><p id="purd">' + esc(urdido(p)) + "</p>" : "") + "</section>" +
        '<section class="tarjeta"><h2>' + t("pt_filas") + '</h2><p class="peq suave">' + t("pt_filas_ayuda") + '</p><ol class="pt-filas" id="pfilas" style="list-style:none;padding:0">' + filas(p).map(x => "<li>" + esc(x) + "</li>").join("") + "</ol></section></div>" +
        '<p class="fila no-imprimir"><button class="btn primario" onclick="print()">' + ic("imprimir") + t("pt_imprimir") + '</button><a class="btn" href="#/tamano/' + p.id + '">' + ic("imprimir") + t("tr_boton") + '</a><a class="btn" href="#/calculadora/' + p.telar + "/" + p.id + '">' + ic("regla") + t("pt_calc") + '</a><a class="btn" href="#/entrada/nueva/' + p.id + '">' + ic("cuaderno") + t("pt_bit") + "</a>" +
        '<button class="btn" id="pdup">' + t("pt_dup") + '</button><button class="btn peligro" id="pbor">' + ic("basura") + t("pt_borrar") + "</button></p>";

      return {
        html,
        montar(c) {
          const cv = c.querySelector("#pcv"), ctx2 = cv.getContext("2d");
          const disp = Math.min(c.querySelector(".pt-lienzo").clientWidth || 600, 900);
          const q = Math.max(6, Math.min(26, Math.floor((disp - 2) / p.cols))), dpr = window.devicePixelRatio || 1;
          cv.width = p.cols * q * dpr; cv.height = p.rows * q * dpr; cv.style.width = p.cols * q + "px"; cv.style.height = p.rows * q + "px"; ctx2.scale(dpr, dpr);
          let celdas = p.celdas.split(""), modoFila = false, pintando = false, tGuardar = null;
          const celda = (col, r) => {
            const v = +celdas[r * p.cols + col], hx = (p.colores[v] || p.colores[0]).hex;
            ctx2.fillStyle = hx; ctx2.fillRect(col * q, r * q, q, q);
            ctx2.strokeStyle = "rgba(0,0,0,.25)"; ctx2.lineWidth = 0.5; ctx2.strokeRect(col * q + .25, r * q + .25, q - .5, q - .5);
            if (simbolos && SIMB[v] && q >= 10) { ctx2.fillStyle = contraste(hx); ctx2.font = Math.round(q * 0.62) + "px sans-serif"; ctx2.textAlign = "center"; ctx2.textBaseline = "middle"; ctx2.fillText(SIMB[v], col * q + q / 2, r * q + q / 2 + 1); }
          };
          const guias = () => { ctx2.strokeStyle = "rgba(0,0,0,.7)"; ctx2.lineWidth = 1;
            for (let x = 0; x <= p.cols; x += 10) { ctx2.beginPath(); ctx2.moveTo(x * q, 0); ctx2.lineTo(x * q, p.rows * q); ctx2.stroke(); }
            for (let k = 0; k <= p.rows; k += 10) { const y = (p.rows - k) * q; ctx2.beginPath(); ctx2.moveTo(0, y); ctx2.lineTo(p.cols * q, y); ctx2.stroke(); } };
          const todo = () => { for (let r = 0; r < p.rows; r++) for (let x = 0; x < p.cols; x++) celda(x, r); guias(); };
          todo();
          const refrescarInfo = () => {
            p.celdas = celdas.join("");
            c.querySelector("#pley").innerHTML = leyenda(p, conteo(p));
            c.querySelector("#pfilas").innerHTML = filas(p).map(x => "<li>" + esc(x) + "</li>").join("");
            const u = c.querySelector("#purd"); if (u) u.textContent = urdido(p);
            const h = c.querySelector(".pt-hoja svg"); if (h) h.outerHTML = svgPatron(p);
            clearTimeout(tGuardar); tGuardar = setTimeout(() => guardarPatron(p), 400);
          };
          const pintar = (col, r) => {
            if (col < 0 || r < 0 || col >= p.cols || r >= p.rows) return;
            const pon = x => { celdas[r * p.cols + x] = String(pincel); celda(x, r); };
            if (modoFila) for (let x = 0; x < p.cols; x++) pon(x); else { pon(col); if (espejo) pon(p.cols - 1 - col); }
          };
          const pos = e => { const b = cv.getBoundingClientRect(); return [Math.floor((e.clientX - b.left) / q), Math.floor((e.clientY - b.top) / q)]; };
          cv.addEventListener("pointerdown", e => { e.preventDefault(); historial.push(celdas.join("")); if (historial.length > 30) historial.shift(); pintando = true; cv.setPointerCapture(e.pointerId); pintar(...pos(e)); c.querySelector("#pdes").disabled = false; });
          cv.addEventListener("pointermove", e => { if (pintando && !modoFila) pintar(...pos(e)); });
          const fin = () => { if (!pintando) return; pintando = false; guias(); refrescarInfo(); };
          cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
          c.querySelectorAll("[data-pin]").forEach(b => b.onclick = () => { pincel = +b.dataset.pin; c.querySelectorAll("[data-pin]").forEach(x => { x.setAttribute("aria-pressed", x === b); x.setAttribute("aria-checked", x === b); }); });
          c.querySelector("#pesp").onchange = e => { espejo = e.target.checked; };
          c.querySelector("#psim").onchange = e => { simbolos = e.target.checked; todo(); };
          c.querySelector("#pfila").onclick = e => { modoFila = !modoFila; e.currentTarget.setAttribute("aria-pressed", modoFila); };
          c.querySelector("#pdes").onclick = () => { const prev = historial.pop(); if (prev == null) return; celdas = prev.split(""); todo(); refrescarInfo(); c.querySelector("#pdes").disabled = !historial.length; };
          const guardarYRender = async () => { await guardarPatron(p); K.render(); };
          c.querySelector("#pn").addEventListener("change", e => { p.nombre = e.target.value.trim() || p.nombre; guardarYRender(); });
          c.querySelector("#pte").onchange = e => { p.telar = e.target.value; guardarYRender(); };
          c.querySelector("#ptam").onclick = async () => {
            const a = parseFloat(c.querySelector("#pa").value) || p.ancho, l = parseFloat(c.querySelector("#pl").value) || p.alto, q2 = parseFloat(c.querySelector("#pq").value) || p.cuadro;
            const m = medidas({ ancho: a, alto: l, cuadro: q2 });
            if ((m.cols !== p.cols || m.rows !== p.rows) && !(await K.confirmar(t("pt_cambio_tam")))) return;
            Object.assign(p, { ancho: a, alto: l, cuadro: q2 });
            if (m.cols !== p.cols || m.rows !== p.rows) { p.cols = m.cols; p.rows = m.rows; p.celdas = plantilla(p.plantilla, m.cols, m.rows, p.colores.length); historial = []; }
            if (m.ajustado) K.toast(t("pt_ajuste", { c: m.cols, f: m.rows }));
            guardarYRender();
          };
          c.querySelectorAll("[data-chex]").forEach(i => i.addEventListener("change", e => { p.colores[+i.dataset.chex].hex = e.target.value; guardarYRender(); }));
          c.querySelectorAll("[data-cnom]").forEach(i => i.addEventListener("change", e => { p.colores[+i.dataset.cnom].nombre = e.target.value; guardarYRender(); }));
          const cm = c.querySelector("#cmas"); if (cm) cm.onclick = () => { const i = p.colores.length; p.colores.push({ hex: COLORES_INI[i % COLORES_INI.length], nombre: t("pt_color", { l: LETRA(i) }) }); guardarYRender(); };
          const cn = c.querySelector("#cmenos"); if (cn) cn.onclick = () => { const k = p.colores.length - 1; p.colores.pop(); p.celdas = p.celdas.split("").map(x => +x === k ? "0" : x).join(""); guardarYRender(); };
          c.querySelector("#pgen").onclick = async () => {
            if (!(await K.confirmar(t("pt_generar_conf")))) return;
            historial.push(p.celdas); p.plantilla = c.querySelector("#ppl").value; p.celdas = plantilla(p.plantilla, p.cols, p.rows, p.colores.length); guardarYRender();
          };
          c.querySelector("#pdup").onclick = async () => { const n = JSON.parse(JSON.stringify(p)); n.id = K.uid(); n.nombre = t("pt_copia", { n: p.nombre }); n.creado = Date.now(); await guardarPatron(n); location.hash = "#/patron/" + n.id; };
          c.querySelector("#pbor").onclick = async () => { if (await K.confirmar(t("pt_borrar_conf"), { peligro: true, si: t("eliminar") })) { await K.set("patrones", patrones().filter(x => x.id !== p.id)); location.hash = "#/patrones"; } };
        }
      };
    }

    /* ---------- Calculadora ---------- */
    function vCalc(tid, pid) {
      if (tid && telar(tid)) tid = telar(tid).id;
      const g0 = K.get("calcTaller", {});
      const st = Object.assign({ telar: "bastidor", punto: "tafetan", patron: "", a: 20, l: 25, m100u: 200, m100t: 200 }, g0);
      if (tid && telar(tid) && tid !== st.telar) Object.assign(st, { telar: tid }, DEF[tid] || {}, { punto: (PU.POR_TELAR[tid] || ["tafetan"])[0], factor: undefined });
      if (pid !== undefined) { const p = patron(pid); if (p) { st.patron = p.id; st.a = p.ancho; st.l = p.alto; } }
      const d = DEF[st.telar] || DEF.bastidor; ["epc", "ppc", "desp"].forEach(k => { if (st[k] == null) st[k] = d[k]; });
      const puntosTl = PU.POR_TELAR[st.telar] || ["tafetan"];
      if (!puntosTl.includes(st.punto)) { st.punto = puntosTl[0]; st.factor = undefined; }
      if (st.factor == null) st.factor = FACTOR[st.punto] || 1.1;
      K.set("calcTaller", st);
      const opt = (v, txt, act) => '<option value="' + v + '"' + (v === act ? " selected" : "") + ">" + esc(txt) + "</option>";
      const f = (k, et, ayuda, paso) => '<div><label for="c' + k + '">' + et + (ayuda ? '<span class="ayuda">' + ayuda + "</span>" : "") + '</label><input id="c' + k + '" data-c="' + k + '" type="number" inputmode="decimal" min="0" step="' + (paso || 1) + '" value="' + st[k] + '"></div>';
      const circ = st.telar === "circular", punto = st.telar === "calcetines";
      const html = "<h1>" + t("calc_t") + '</h1><p class="suave">' + t("calc_t_desc") + "</p>" +
        '<section class="tarjeta"><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' +
        '<div><label for="ctel">' + t("ct_telar") + '</label><select id="ctel">' + TELARES.map(x => opt(x.id, L(x.nombre), st.telar)).join("") + "</select></div>" +
        (punto ? "" : '<div><label for="cpun">' + t("ct_punto") + '</label><select id="cpun">' + puntosTl.map(k => opt(k, L(PU.P[k].nombre), st.punto)).join("") + "</select></div>" +
          '<div><label for="cpat">' + t("ct_patron") + '</label><select id="cpat">' + opt("", t("ct_sin_patron"), st.patron) + patrones().map(p => opt(p.id, p.nombre, st.patron)).join("") + "</select></div>") +
        "</div></section>" +
        (punto ? '<p class="nota">' + t("ct_punto_calc") + "</p>" :
          '<section class="tarjeta"><p class="peq suave">' + t("ct_valores") + '</p><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' +
          (circ ? f("a", t("ct_diam")) : f("a", t("ct_ancho"), "", 0.5) + f("l", t("ct_alto"), "", 0.5)) +
          (circ || st.telar === "clavijas" ? "" : f("epc", t("ct_epc"), "", 0.5)) + f("ppc", t("ct_ppc"), "", 0.5) + (circ ? "" : f("desp", t("ct_desp"))) +
          f("factor", t("ct_factor"), t("ct_factor_ayuda"), 0.05) + f("m100u", t("ct_m100u"), t("ct_m100_ayuda")) + f("m100t", t("ct_m100t"), t("ct_m100_ayuda")) +
          '</div><div id="cres" class="nota ok" style="margin-top:1rem" aria-live="polite"></div><div id="ccol"></div><p class="peq suave" style="margin-top:.8rem">' + t("ct_estim") + "</p></section>" +
          '<p class="fila no-imprimir"><a class="btn" href="#/puntos/' + st.telar + '">' + t("puntos_ver") + '</a><button class="btn" onclick="print()">' + ic("imprimir") + t("imprimir") + "</button></p>");
      function calcular(c) {
        const v = k => { const el = c.querySelector('[data-c="' + k + '"]'); return el ? Math.max(0, parseFloat(el.value) || 0) : st[k]; };
        ["a", "l", "epc", "ppc", "desp", "factor", "m100u", "m100t"].forEach(k => { st[k] = v(k); }); K.set("calcTaller", Object.assign({}, st));
        const gr = (m, m100) => m / (m100 || 200) * 100, out = [];
        let urd = 0, tra = 0, hilos = 0, largo = 0;
        if (circ) { const dd = st.a; let n = Math.max(11, Math.round(Math.PI * dd / 2)); if (n % 2 === 0) n++; hilos = n; largo = dd; urd = (n * dd / 2 + 30) * 1.1 / 100; tra = Math.PI * Math.pow(dd / 2, 2) * st.ppc * st.factor / 100; }
        else if (st.telar === "clavijas") { hilos = Math.floor(st.a / 2.5) + 1; largo = 2 * (st.l + st.desp); urd = hilos * largo / 100; tra = st.l * st.ppc * st.a * st.factor / 100; }
        else { hilos = Math.ceil(st.a * st.epc); if (st.telar === "vikingo") hilos = Math.ceil(hilos / 4) * 4; largo = st.l + st.desp; urd = hilos * largo / 100; tra = st.l * st.ppc * st.a * st.factor / 100; }
        out.push(t("ct_urd", { n: hilos, l: num(largo), m: num(urd, 1), g: num(gr(urd, st.m100u)) }));
        if (st.telar === "vikingo") out.push(t("ct_tablillas", { t: hilos / 4 }));
        if (st.telar === "clavijas") out.push(t("ct_clav", { n: hilos }));
        out.push(t("ct_tra", { m: num(tra, 1), g: num(gr(tra, st.m100t)) }));
        const gTot = gr(urd, st.m100u) + gr(tra, st.m100t), gCompra = gTot * 1.1;
        out.push("<b>" + esc(t("ct_total", { m: num(urd + tra, 1), g: num(gTot) })) + "</b>", esc(t("ct_comprar", { g: num(Math.ceil(gCompra)), o: Math.max(1, Math.ceil(gCompra / 100)) })));
        c.querySelector("#cres").innerHTML = "<ul style='margin:0'>" + out.map((x, i) => "<li>" + (i < out.length - 2 ? esc(x) : x) + "</li>").join("") + "</ul>";
        const p = patron(st.patron), cc = c.querySelector("#ccol");
        if (!p) { cc.innerHTML = ""; return; }
        const enUrd = URDIMBRE_DIBUJA.includes(st.telar);
        let partes;
        if (enUrd) { const fila = p.celdas.substr((p.rows - 1) * p.cols, p.cols); partes = p.colores.map((_, i) => fila.split("").filter(x => +x === i).length / p.cols); }
        else { const cu = conteo(p), tot = p.cols * p.rows; partes = cu.map(x => x / tot); }
        const base = enUrd ? urd : tra, m100 = enUrd ? st.m100u : st.m100t;
        cc.innerHTML = "<h3>" + t("ct_por_color") + " · " + esc(p.nombre) + "</h3>" + (enUrd ? '<p class="peq suave">' + t("ct_urd_color") + "</p>" : "") +
          '<table class="tabla-c"><thead><tr><th>' + t("ct_col_color") + "</th><th>" + t("ct_col_parte") + "</th><th>" + t("ct_col_m") + "</th><th>" + t("ct_col_g") + "</th></tr></thead><tbody>" +
          p.colores.map((col, i) => partes[i] ? '<tr><td><span class="sw" style="background:' + esc(col.hex) + '"></span>' + LETRA(i) + " " + esc(col.nombre) + "</td><td>" + Math.round(partes[i] * 100) + " %</td><td>" + num(base * partes[i], 1) + "</td><td>" + num(gr(base * partes[i], m100) * 1.1) + "</td></tr>" : "").join("") +
          "</tbody></table>";
      }
      return {
        html,
        montar(c) {
          const cambiar = async (cambios) => { Object.assign(st, cambios); await K.set("calcTaller", Object.assign({}, st)); location.hash === "#/calculadora" ? K.render() : (location.hash = "#/calculadora"); };
          c.querySelector("#ctel").onchange = e => { const id = e.target.value; cambiar(Object.assign({ telar: id, punto: (PU.POR_TELAR[id] || ["tafetan"])[0], factor: null }, DEF[id] || {})); };
          const cp = c.querySelector("#cpun"); if (cp) cp.onchange = e => cambiar({ punto: e.target.value, factor: FACTOR[e.target.value] || 1.1 });
          const ct = c.querySelector("#cpat"); if (ct) ct.onchange = e => { const p = patron(e.target.value); cambiar(p ? { patron: p.id, a: p.ancho, l: p.alto } : { patron: "" }); };
          if (!punto) { c.querySelectorAll("[data-c]").forEach(i => i.addEventListener("input", () => calcular(c))); calcular(c); }
        }
      };
    }

    /* ---------- Bitácora ---------- */
    const entradas = () => lista("bitacora");
    const hoy = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    const fechaTxt = f => { if (!f) return ""; const [a, m, d] = f.split("-").map(Number); return new Date(a, m - 1, d).toLocaleDateString(K.lang === "pt" ? "pt-BR" : K.lang === "en" ? "en" : "es-CL", { day: "numeric", month: "short", year: "numeric" }); };
    const todosProy = () => PROYECTOS.concat(lista("propios"));
    const nomProy = id => { const p = todosProy().find(x => x.id === id); return p ? (typeof p.titulo === "string" ? p.titulo : L(p.titulo)) : ""; };
    let filtroBit = "";
    function vBitacora() {
      const es = entradas().slice().sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "") || b.creado - a.creado);
      const vis = es.filter(e => !filtroBit || e.telar === filtroBit), min = es.reduce((s, e) => s + (+e.minutos || 0), 0);
      const ult = es.find(e => e.siguiente);
      const campo = (tit, v) => v ? "<p><b>" + tit + ":</b> " + esc(v).replace(/\n/g, "<br>") + "</p>" : "";
      return {
        html: '<div class="entre"><h1>' + t("bitacora") + '</h1><a class="btn primario" href="#/entrada/nueva">' + ic("mas") + t("bt_nueva") + '</a></div><p class="suave">' + t("bitacora_desc") + "</p>" +
          (ult ? '<div class="tarjeta"><h2>' + t("bt_retomar") + "</h2><p>" + esc(t("bt_quedaste", { f: fechaTxt(ult.fecha), s: ult.siguiente })) + "</p></div>" : "") +
          (es.length ? '<p class="fila"><span class="chip">' + t("bt_stats", { n: es.length, h: ctx.tiempo(min) }) + '</span></p><div class="fila no-imprimir"><label for="bf" class="peq">' + t("bt_filtrar") + '</label><select id="bf" style="max-width:20rem"><option value="">' + t("todos") + "</option>" +
            TELARES.map(x => '<option value="' + x.id + '"' + (filtroBit === x.id ? " selected" : "") + ">" + esc(L(x.nombre)) + "</option>").join("") + '</select><button class="btn chico" id="bcsv">' + ic("descargar") + t("bt_csv") + '</button><button class="btn chico" onclick="print()">' + ic("imprimir") + t("bt_imprimir") + "</button></div>" : '<p class="vacio">' + t("bt_sin") + "</p>") +
          vis.map(e => { const tl = telar(e.telar), pt = patron(e.patron); return '<article class="tarjeta"><div class="entre"><h3 style="margin:0">' + esc(fechaTxt(e.fecha)) + '</h3><a class="btn chico no-imprimir" href="#/entrada/' + e.id + '">' + ic("lapiz") + t("bt_editar") + "</a></div>" +
            '<p class="fila">' + (tl ? '<span class="chip">' + esc(L(tl.nombre)) + "</span>" : "") + (e.proyecto ? '<a class="chip" href="#/proyecto/' + esc(e.proyecto) + '">' + esc(nomProy(e.proyecto)) + "</a>" : "") + (pt ? '<a class="chip" href="#/patron/' + pt.id + '">' + esc(pt.nombre) + "</a>" : "") + (+e.minutos ? '<span class="chip">' + ctx.tiempo(+e.minutos) + "</span>" : "") + "</p>" +
            campo(t("bt_hice"), e.hice) + campo(t("bt_aprendi"), e.aprendi) + campo(t("bt_propio"), e.propio) + campo(t("bt_sig"), e.siguiente) +
            (e.foto ? '<img class="bt-foto" src="' + e.foto + '" alt="' + esc(t("bt_foto") + " · " + fechaTxt(e.fecha)) + '">' : "") + "</article>"; }).join(""),
        montar(c) {
          const bf = c.querySelector("#bf"); if (bf) bf.onchange = e => { filtroBit = e.target.value; K.render(); };
          const bc = c.querySelector("#bcsv"); if (bc) bc.onclick = () => {
            const q = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
            const cab = [t("bt_fecha"), t("bt_telar"), t("bt_proyecto"), t("bt_patron"), t("bt_min"), t("bt_hice"), t("bt_aprendi"), t("bt_propio"), t("bt_sig")];
            const filas2 = es.map(e => [e.fecha, telar(e.telar) ? L(telar(e.telar).nombre) : "", nomProy(e.proyecto), patron(e.patron) ? patron(e.patron).nombre : "", e.minutos || "", e.hice, e.aprendi, e.propio, e.siguiente]);
            K.descargar("bitacora-telares.csv", "\ufeff" + [cab].concat(filas2).map(f => f.map(q).join(",")).join("\r\n"), "text/csv;charset=utf-8");
          };
        }
      };
    }
    function vEntrada(id, pid) {
      const nueva = id === "nueva" || !id;
      const prev = entradas().find(e => e.id === id);
      const pt = patron(pid);
      const e = prev ? Object.assign({}, prev) : { id: K.uid(), fecha: hoy(), telar: pt ? pt.telar : (entradas()[0] || {}).telar || "", proyecto: "", patron: pt ? pt.id : "", minutos: 15, hice: "", aprendi: "", propio: "", siguiente: "", foto: "", creado: Date.now() };
      if (!nueva && !prev) return vBitacora();
      const opt = (v, txt, act) => '<option value="' + esc(v) + '"' + (v === act ? " selected" : "") + ">" + esc(txt) + "</option>";
      const area = (k, et, ayuda) => '<label for="e' + k + '">' + et + (ayuda ? '<span class="ayuda">' + ayuda + "</span>" : "") + '</label><textarea id="e' + k + '" rows="3">' + esc(e[k] || "") + "</textarea>";
      return {
        html: '<p><a href="#/bitacora">← ' + t("bt_volver") + "</a></p><h1>" + (nueva ? t("bt_nueva") : t("bt_editar")) + '</h1><form class="tarjeta" id="ef">' +
          '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">' +
          '<div><label for="efecha">' + t("bt_fecha") + '</label><input id="efecha" type="date" value="' + esc(e.fecha) + '" required></div>' +
          '<div><label for="emin">' + t("bt_min") + '</label><input id="emin" type="number" min="0" step="5" inputmode="numeric" value="' + esc(e.minutos) + '"></div>' +
          '<div><label for="etelar">' + t("bt_telar") + '</label><select id="etelar">' + opt("", t("bt_ninguno"), e.telar) + TELARES.map(x => opt(x.id, L(x.nombre), e.telar)).join("") + "</select></div>" +
          '<div><label for="eproy">' + t("bt_proyecto") + '</label><select id="eproy">' + opt("", t("bt_ninguno"), e.proyecto) + todosProy().map(p => opt(p.id, typeof p.titulo === "string" ? p.titulo : L(p.titulo), e.proyecto)).join("") + "</select></div>" +
          '<div><label for="epat">' + t("bt_patron") + '</label><select id="epat">' + opt("", t("bt_ninguno"), e.patron) + patrones().map(p => opt(p.id, p.nombre, e.patron)).join("") + "</select></div></div>" +
          area("hice", t("bt_hice"), t("bt_hice_ayuda")) + area("aprendi", t("bt_aprendi")) + area("propio", t("bt_propio"), t("bt_propio_ayuda")) + area("siguiente", t("bt_sig")) +
          "<p><b>" + t("bt_foto") + '</b></p><div id="efoto">' + (e.foto ? '<img class="bt-foto" src="' + e.foto + '" alt="">' : "") + '</div><p class="fila"><button type="button" class="btn" id="efa">' + ic("foto") + t("bt_foto_add") + "</button>" + (e.foto ? '<button type="button" class="btn" id="efq">' + t("bt_foto_quitar") + "</button>" : "") + "</p>" +
          '<p class="fila"><button class="btn primario" type="submit">' + ic("check") + t("bt_guardar") + "</button>" + (prev ? '<button type="button" class="btn peligro" id="ebor">' + ic("basura") + t("bt_borrar") + "</button>" : "") + "</p></form>",
        montar(c) {
          const leer = () => { ["fecha", "min", "telar", "proy", "pat"].forEach(() => 0);
            e.fecha = c.querySelector("#efecha").value || hoy(); e.minutos = +c.querySelector("#emin").value || 0; e.telar = c.querySelector("#etelar").value; e.proyecto = c.querySelector("#eproy").value; e.patron = c.querySelector("#epat").value;
            ["hice", "aprendi", "propio", "siguiente"].forEach(k => { e[k] = c.querySelector("#e" + k).value.trim(); }); };
          c.querySelector("#efa").onclick = async () => { const f = await K.leerArchivo("image/*"); if (!f) return; try { e.foto = await K.imagen(f, 1000); c.querySelector("#efoto").innerHTML = '<img class="bt-foto" src="' + e.foto + '" alt="">'; } catch (err) { K.toast(err.message); } };
          const q = c.querySelector("#efq"); if (q) q.onclick = () => { e.foto = ""; c.querySelector("#efoto").innerHTML = ""; q.remove(); };
          c.querySelector("#ef").onsubmit = async ev => { ev.preventDefault(); leer(); await K.set("bitacora", [e].concat(entradas().filter(x => x.id !== e.id))); K.toast(t("bt_guardada")); location.hash = "#/bitacora"; };
          const b = c.querySelector("#ebor"); if (b) b.onclick = async () => { if (await K.confirmar(t("bt_borrar_conf"), { peligro: true, si: t("eliminar") })) { await K.set("bitacora", entradas().filter(x => x.id !== e.id)); location.hash = "#/bitacora"; } };
        }
      };
    }

    let IM = null; const im = () => IM || (IM = window.TALLER.imagen(ctx, { guardarPatron, patron, LETRA, contraste }));
    return { seccionPuntos, vPuntos, vPatrones, vPatron, vCalc, vBitacora, vEntrada, vImagen: (...a) => im().vImagen(...a), vTamano: (...a) => im().vTamano(...a) };
  }

  window.TALLER = { TX, crear };
})();
