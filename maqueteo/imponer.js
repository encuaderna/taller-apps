/* Maqueteo Pro · pantalla de imposición para encuadernación manual. Usa IMPO (impo.js) y las páginas ya armadas. */
(function (raiz) {
  "use strict";
  const TXI = {
    es: {
      n_imponer: "Imposición", imp_ayuda: "Ordena las páginas del libro en hojas para imprimir, doblar y coser a mano. Elige la encuadernación y el papel; la vista previa muestra cada hoja por frente y dorso.",
      imp_g_enc: "Encuadernación", imp_tipo: "Tipo de encuadernación", tipo_cosida: "Cosida", tipo_grapada: "Grapada", tipo_dura: "Tapa dura", tipo_suelta: "Sin costura (encolada o anillada)",
      imp_esquema: "Esquema de pliego", esq_folio: "Folio (2 por cara) · librillo", esq_cuarto: "Cuarto (4 por cara)", esq_octavo: "Octavo (8 por cara)", esq_cuadernillos: "Cuadernillos de varias hojas (folio)", esq_suelta: "Sin costura / hojas sueltas",
      imp_gramaje: "Gramaje del papel (g/m²)", imp_hojas: "Hojas por cuadernillo", imp_sugerido: "Sugerido para {g} g/m²: {n} hojas por cuadernillo (estimación de taller, no verificada).", imp_usar: "Usar sugerencia",
      imp_guardas: "Hojas de guarda (al inicio y al final)", imp_creep: "Compensación de desplazamiento (mm por hoja)", imp_creep_sug: "Para {g} g/m², alrededor de {m} mm por hoja (estimación).",
      imp_resumen_suelta: "{p} páginas del libro → {h} hojas impresas por ambas caras, sin doblar.", imp_resumen: "{p} páginas del libro → {c} cuadernillo(s) de {s} hoja(s), {q} páginas cada uno. Se agregan {b} páginas en blanco al final.",
      imp_aviso_grapa: "Para {g} g/m², un librillo grapado de más de {n} hojas suele quedar grueso y abrir mal (estimación). Considera cuadernillos cosidos.",
      imp_aviso_octavo: "El octavo con papel de más de 90 g/m² abulta mucho en el lomo (estimación).",
      imp_aviso_dura: "Para tapa dura, suma al menos 1 hoja de guarda: una cara se pega a la tapa.",
      imp_g_papel: "Papel", imp_papel: "Tamaño del papel", personalizado: "Personalizado (CUSTOM)", imp_unidad: "Unidad para ver las medidas", imp_ancho: "Ancho", imp_alto: "Alto",
      imp_girar: "Girar el papel 90°", imp_porhoja: "Pliegos por hoja de papel", imp_caben: "A tamaño real caben {n} pliego(s) de {w} × {h} en esta hoja.", imp_nocabe: "A tamaño real no cabe: elige «Ajustar», gira el papel o usa menos pliegos por hoja.",
      imp_escala: "Escala de página", esc_real: "Tamaño real", esc_ajustar: "Ajustar sin deformar", esc_estirar: "Estirar", imp_posicion: "Posición de página", pos_centro: "Centrada", pos_lomo: "Hacia el lomo",
      imp_g_impresora: "Impresora", imp_impresora: "Tipo de impresora", imp_duplex: "Dúplex (imprime las dos caras)", imp_unlado: "De un solo lado", imp_rot: "Rotación alterna de páginas (girar por el lado largo)", imp_rot_ayuda: "Si en la hoja de prueba el reverso sale de cabeza, activa o desactiva esta opción.",
      imp_invertir: "Imprimir los reversos en orden inverso",
      imp_g_marcas: "Marcas en la hoja (opcionales)", m_doblez: "Líneas de doblez", m_corte: "Líneas de corte", m_limites: "Límites de página (lomo)", m_orden: "Marcas de orden de cuadernillos (lomo)", m_costura: "Marcas de costura",
      imp_estaciones: "Estaciones de costura", imp_cabeza: "Distancia a cabeza y pie (mm)", imp_marcas_folio: "Las marcas de lomo, orden y costura se dibujan en esquemas de folio.",
      imp_g_vista: "Vista previa", imp_cuad: "Cuadernillo", imp_hoja: "Hoja de papel", imp_frente: "Frente", imp_dorso: "Dorso", imp_de: "de",
      imp_descargar: "Descargar este cuadernillo (PDF)", imp_todo: "Descargar todo (PDF)", imp_prueba: "Probar con la primera hoja", imp_frentes: "Solo frentes", imp_dorsos: "Solo dorsos",
      imp_pdf_ayuda: "Se abre la ventana de impresión: elige «Guardar como PDF» para descargar, o tu impresora para imprimir. Tamaño de papel {t}, márgenes «Ninguno», escala 100 %.",
      imp_unlado_pasos: "Con impresora de un lado: imprime «Solo frentes», vuelve a poner el papel impreso en la bandeja y luego imprime «Solo dorsos». Prueba primero con una hoja.",
      imp_g_guia: "Guía de plegado", imp_cuad_pags: "Cuadernillo {n}: páginas {a}–{b}",
      guia_folio: "Dobla cada hoja por la mitad con la página más baja hacia afuera. Mete las hojas una dentro de otra en orden (la hoja 1 va afuera).",
      guia_cuarto: "1) Dobla por la línea horizontal, bajando la mitad de arriba hacia atrás. 2) Dobla por la línea vertical: el doblez queda en el lomo. 3) Corta la cabeza para abrir las páginas.",
      guia_octavo: "1) Dobla por la línea vertical central llevando la mitad derecha sobre la izquierda. 2) Dobla por la línea horizontal. 3) Dobla de nuevo por la mitad vertical: ese doblez es el lomo. 4) Corta cabeza y canto para abrir las páginas.",
      guia_suelta: "Corta las hojas por las líneas de corte y apílalas en orden. Encola el lomo o perfora para anillar.",
      guia_comprobar: "Antes de coser, revisa que las páginas queden en orden: 1, 2, 3…",
      sin_vista: "Primero arma el libro en la vista previa.", ir_vista: "Ir a la vista previa"
    },
    en: {
      n_imponer: "Imposition", imp_ayuda: "Arranges the book’s pages on sheets to print, fold and sew by hand. Choose the binding and the paper; the preview shows each sheet front and back.",
      imp_g_enc: "Binding", imp_tipo: "Binding type", tipo_cosida: "Sewn", tipo_grapada: "Stapled", tipo_dura: "Hardcover", tipo_suelta: "No sewing (glued or ring-bound)",
      imp_esquema: "Folding scheme", esq_folio: "Folio (2-up) · booklet", esq_cuarto: "Quarto (4-up)", esq_octavo: "Octavo (8-up)", esq_cuadernillos: "Signatures (multi-sheet sections, folio)", esq_suelta: "Perfect bind / loose leaf",
      imp_gramaje: "Paper weight (gsm)", imp_hojas: "Sheets per signature", imp_sugerido: "Suggested for {g} gsm: {n} sheets per signature (workshop estimate, not verified).", imp_usar: "Use suggestion",
      imp_guardas: "Flyleaves (at the start and at the end)", imp_creep: "Creep compensation (mm per sheet)", imp_creep_sug: "For {g} gsm, about {m} mm per sheet (estimate).",
      imp_resumen_suelta: "{p} book pages → {h} sheets printed on both sides, unfolded.", imp_resumen: "{p} book pages → {c} signature(s) of {s} sheet(s), {q} pages each. {b} blank pages are added at the end.",
      imp_aviso_grapa: "At {g} gsm, a stapled booklet of more than {n} sheets tends to be thick and open poorly (estimate). Consider sewn signatures.",
      imp_aviso_octavo: "Octavo with paper over 90 gsm makes a bulky spine (estimate).",
      imp_aviso_dura: "For a hardcover, add at least 1 flyleaf: one side is glued to the board.",
      imp_g_papel: "Paper", imp_papel: "Paper size", personalizado: "Custom", imp_unidad: "Display unit", imp_ancho: "Width", imp_alto: "Height",
      imp_girar: "Rotate paper 90°", imp_porhoja: "Folded sheets per paper sheet", imp_caben: "At original size, {n} folded sheet(s) of {w} × {h} fit on this paper.", imp_nocabe: "It does not fit at original size: choose “Fit”, rotate the paper or use fewer per sheet.",
      imp_escala: "Page scaling", esc_real: "Original size", esc_ajustar: "Fit, keep proportions", esc_estirar: "Stretch", imp_posicion: "Page positioning", pos_centro: "Centred", pos_lomo: "Towards the spine",
      imp_g_impresora: "Printer", imp_impresora: "Printer type", imp_duplex: "Duplex (prints both sides)", imp_unlado: "One-sided", imp_rot: "Alternate page rotation (aka “flip on long edge”)", imp_rot_ayuda: "If the back comes out upside down on the test sheet, switch this option.",
      imp_invertir: "Print the backs in reverse order",
      imp_g_marcas: "Sheet markup (optional)", m_doblez: "Fold lines", m_corte: "Cut lines", m_limites: "Page bounds indicators (spine)", m_orden: "Signature order marks (spine)", m_costura: "Sewing marks",
      imp_estaciones: "Sewing stations", imp_cabeza: "Distance from head and tail (mm)", imp_marcas_folio: "Spine, order and sewing marks are drawn on folio schemes.",
      imp_g_vista: "Preview", imp_cuad: "Signature", imp_hoja: "Paper sheet", imp_frente: "Front", imp_dorso: "Back", imp_de: "of",
      imp_descargar: "Download this signature (PDF)", imp_todo: "Download all (PDF)", imp_prueba: "Try the first sheet", imp_frentes: "Fronts only", imp_dorsos: "Backs only",
      imp_pdf_ayuda: "The print window opens: choose “Save as PDF” to download, or your printer to print. Paper size {t}, margins “None”, scale 100%.",
      imp_unlado_pasos: "With a one-sided printer: print “Fronts only”, put the printed paper back in the tray, then print “Backs only”. Try one sheet first.",
      imp_g_guia: "Folding guide", imp_cuad_pags: "Signature {n}: pages {a}–{b}",
      guia_folio: "Fold each sheet in half with the lowest page outside. Nest the sheets in order (sheet 1 goes outside).",
      guia_cuarto: "1) Fold along the horizontal line, taking the top half back and down. 2) Fold along the vertical line: this fold is the spine. 3) Cut the head to open the pages.",
      guia_octavo: "1) Fold along the centre vertical line, bringing the right half over the left. 2) Fold along the horizontal line. 3) Fold in half vertically again: this fold is the spine. 4) Cut head and fore-edge to open the pages.",
      guia_suelta: "Cut the sheets along the cut lines and stack them in order. Glue the spine or punch for ring binding.",
      guia_comprobar: "Before sewing, check that pages run in order: 1, 2, 3…",
      sin_vista: "First build the book in the preview.", ir_vista: "Go to preview"
    },
    pt: {
      n_imponer: "Imposição", imp_ayuda: "Organiza as páginas do livro em folhas para imprimir, dobrar e costurar à mão. Escolha a encadernação e o papel; a prévia mostra cada folha na frente e no verso.",
      imp_g_enc: "Encadernação", imp_tipo: "Tipo de encadernação", tipo_cosida: "Costurada", tipo_grapada: "Grampeada", tipo_dura: "Capa dura", tipo_suelta: "Sem costura (colada ou espiral)",
      imp_esquema: "Esquema de dobra", esq_folio: "Fólio (2 por lado) · livreto", esq_cuarto: "Quarto (4 por lado)", esq_octavo: "Oitavo (8 por lado)", esq_cuadernillos: "Cadernos de várias folhas (fólio)", esq_suelta: "Sem costura / folhas soltas",
      imp_gramaje: "Gramatura do papel (g/m²)", imp_hojas: "Folhas por caderno", imp_sugerido: "Sugerido para {g} g/m²: {n} folhas por caderno (estimativa de oficina, não verificada).", imp_usar: "Usar sugestão",
      imp_guardas: "Folhas de guarda (no início e no fim)", imp_creep: "Compensação de deslocamento (mm por folha)", imp_creep_sug: "Para {g} g/m², cerca de {m} mm por folha (estimativa).",
      imp_resumen_suelta: "{p} páginas do livro → {h} folhas impressas dos dois lados, sem dobrar.", imp_resumen: "{p} páginas do livro → {c} caderno(s) de {s} folha(s), {q} páginas cada. São adicionadas {b} páginas em branco no fim.",
      imp_aviso_grapa: "Com {g} g/m², um livreto grampeado de mais de {n} folhas costuma ficar grosso e abrir mal (estimativa). Considere cadernos costurados.",
      imp_aviso_octavo: "O oitavo com papel acima de 90 g/m² deixa a lombada volumosa (estimativa).",
      imp_aviso_dura: "Para capa dura, some pelo menos 1 folha de guarda: um lado é colado na capa.",
      imp_g_papel: "Papel", imp_papel: "Tamanho do papel", personalizado: "Personalizado (CUSTOM)", imp_unidad: "Unidade para ver as medidas", imp_ancho: "Largura", imp_alto: "Altura",
      imp_girar: "Girar o papel 90°", imp_porhoja: "Folhas dobradas por folha de papel", imp_caben: "No tamanho real cabem {n} folha(s) dobrada(s) de {w} × {h} neste papel.", imp_nocabe: "No tamanho real não cabe: escolha «Ajustar», gire o papel ou use menos por folha.",
      imp_escala: "Escala da página", esc_real: "Tamanho real", esc_ajustar: "Ajustar sem deformar", esc_estirar: "Esticar", imp_posicion: "Posição da página", pos_centro: "Centralizada", pos_lomo: "Para a lombada",
      imp_g_impresora: "Impressora", imp_impresora: "Tipo de impressora", imp_duplex: "Frente e verso (imprime os dois lados)", imp_unlado: "Só de um lado", imp_rot: "Rotação alternada das páginas (virar pela borda longa)", imp_rot_ayuda: "Se na folha de teste o verso sair de cabeça para baixo, ative ou desative esta opção.",
      imp_invertir: "Imprimir os versos em ordem inversa",
      imp_g_marcas: "Marcas na folha (opcionais)", m_doblez: "Linhas de dobra", m_corte: "Linhas de corte", m_limites: "Limites da página (lombada)", m_orden: "Marcas de ordem dos cadernos (lombada)", m_costura: "Marcas de costura",
      imp_estaciones: "Estações de costura", imp_cabeza: "Distância da cabeça e do pé (mm)", imp_marcas_folio: "As marcas de lombada, ordem e costura são desenhadas nos esquemas de fólio.",
      imp_g_vista: "Prévia", imp_cuad: "Caderno", imp_hoja: "Folha de papel", imp_frente: "Frente", imp_dorso: "Verso", imp_de: "de",
      imp_descargar: "Baixar este caderno (PDF)", imp_todo: "Baixar tudo (PDF)", imp_prueba: "Testar com a primeira folha", imp_frentes: "Só frentes", imp_dorsos: "Só versos",
      imp_pdf_ayuda: "Abre a janela de impressão: escolha «Salvar como PDF» para baixar, ou sua impressora para imprimir. Papel {t}, margens «Nenhuma», escala 100%.",
      imp_unlado_pasos: "Com impressora de um lado: imprima «Só frentes», recoloque o papel impresso na bandeja e depois imprima «Só versos». Teste antes com uma folha.",
      imp_g_guia: "Guia de dobra", imp_cuad_pags: "Caderno {n}: páginas {a}–{b}",
      guia_folio: "Dobre cada folha ao meio com a página mais baixa para fora. Encaixe as folhas uma dentro da outra em ordem (a folha 1 fica por fora).",
      guia_cuarto: "1) Dobre pela linha horizontal, levando a metade de cima para trás. 2) Dobre pela linha vertical: essa dobra é a lombada. 3) Corte a cabeça para abrir as páginas.",
      guia_octavo: "1) Dobre pela linha vertical central levando a metade direita sobre a esquerda. 2) Dobre pela linha horizontal. 3) Dobre de novo ao meio na vertical: essa dobra é a lombada. 4) Corte cabeça e frente para abrir as páginas.",
      guia_suelta: "Corte as folhas pelas linhas de corte e empilhe em ordem. Cole a lombada ou fure para a espiral.",
      guia_comprobar: "Antes de costurar, confira se as páginas seguem em ordem: 1, 2, 3…",
      sin_vista: "Primeiro monte o livro na prévia.", ir_vista: "Ir para a prévia"
    }
  };


  const TXE = {
    es: {
      nav_imponer: "Imponer", g_perfiles: "Perfiles guardados", perfil: "Perfil", perfil_ninguno: "Elige un perfil…", perfil_aplicar: "Aplicar", perfil_guardar: "Guardar como perfil", perfil_borrar: "Borrar perfil", perfil_nombre: "Nombre del perfil", perfil_ok: "Perfil guardado.", perfil_aplicado: "Perfil aplicado.",
      perfil_ayuda: "Guarda tu papel, impresora, marcas y márgenes habituales para usarlos en otros libros.", perfil_sin: "Todavía no hay perfiles.", perfil_ej: "Ej.: A4 80 g, impresora de casa",
      prueba_imp: "Hoja de prueba de impresora", prueba_imp_ayuda: "Una hoja sin texto, con frente y dorso numerados y flechas. Sirve para saber cómo poner el papel y si hay que activar la rotación alterna, antes de gastar un cuadernillo.",
      prueba_frente: "FRENTE", prueba_dorso: "DORSO", prueba_arriba: "ARRIBA", prueba_regla: "Esta barra debe medir 100 mm. Si no, revisa que la escala de impresión esté en 100 %.",
      prueba_paso1: "Marca con lápiz una X en el borde que entró primero a la impresora.", prueba_paso2: "Mira la hoja a contraluz: las dos flechas deben apuntar hacia el mismo lado.", prueba_paso3: "Si el dorso sale de cabeza, cambia «Rotación alterna» y vuelve a probar.",
      plantilla: "Plantilla de perforación (tamaño real)", plantilla_ayuda: "Imprime al 100 %, dobla por la línea central, ponla dentro del cuadernillo y perfora en los puntos. Usa las estaciones y la distancia de arriba.",
      plantilla_tit: "Plantilla de perforación", plantilla_desde: "{n} mm desde la cabeza",
      g_lomo: "Lomo y tapas (estimación)", lomo_aviso: "Son estimaciones según el gramaje. Mide el bloque cosido y prensado antes de cortar los cartones.",
      lomo_carton: "Grosor del cartón (mm)", lomo_ceja: "Ceja: lo que sobresale la tapa (mm)", lomo_vuelta: "Vuelta del forro (mm)",
      lomo_hojas: "Hojas del bloque", lomo_grosor: "Grosor estimado del lomo", lomo_hilo: "incluye {m} mm por el hilo de {n} cuadernillo(s)",
      lomo_dura: "Tapa dura", lomo_blanda: "Tapa blanda o rústica", lomo_cartones: "2 cartones de tapa", lomo_pieza: "Pieza de lomo", lomo_ranura: "Ranura entre cartón y lomo", lomo_forro: "Forro (tela o papel)", lomo_cubierta: "Cubierta de una pieza",
      g_avance: "Avance de este libro", avance_ayuda: "Marca cada paso al terminarlo. Al volver, sabes en qué paso quedaste.", av_impreso: "Impreso", av_plegado: "Plegado", av_perforado: "Perforado", av_cosido: "Cosido", av_prensado: "Prensado", av_tapa: "Tapa",
      avance_n: "{n} de 6 pasos", avance_sigue: "Siguiente paso: {p}.", avance_listo: "Libro terminado.",
      glosario: "Diccionario", glosario_tit: "Diccionario de términos", glosario_que: "¿Qué es «{t}»?"
    },
    en: {
      nav_imponer: "Impose", g_perfiles: "Saved profiles", perfil: "Profile", perfil_ninguno: "Choose a profile…", perfil_aplicar: "Apply", perfil_guardar: "Save as profile", perfil_borrar: "Delete profile", perfil_nombre: "Profile name", perfil_ok: "Profile saved.", perfil_aplicado: "Profile applied.",
      perfil_ayuda: "Save your usual paper, printer, marks and margins to use them in other books.", perfil_sin: "No profiles yet.", perfil_ej: "E.g. A4 80 gsm, home printer",
      prueba_imp: "Printer test sheet", prueba_imp_ayuda: "One sheet without text, with numbered front and back and arrows. It shows how to load the paper and whether alternate rotation is needed, before you use up a signature.",
      prueba_frente: "FRONT", prueba_dorso: "BACK", prueba_arriba: "TOP", prueba_regla: "This bar should measure 100 mm. If not, check that print scale is 100%.",
      prueba_paso1: "Pencil an X on the edge that went into the printer first.", prueba_paso2: "Hold the sheet against the light: both arrows should point the same way.", prueba_paso3: "If the back is upside down, switch “Alternate page rotation” and test again.",
      plantilla: "Hole-punching template (actual size)", plantilla_ayuda: "Print at 100%, fold along the centre line, place it inside the signature and pierce at the dots. It uses the stations and distance above.",
      plantilla_tit: "Hole-punching template", plantilla_desde: "{n} mm from the head",
      g_lomo: "Spine and covers (estimate)", lomo_aviso: "These are estimates based on paper weight. Measure the sewn, pressed text block before cutting boards.",
      lomo_carton: "Board thickness (mm)", lomo_ceja: "Square: cover overhang (mm)", lomo_vuelta: "Cover turn-in (mm)",
      lomo_hojas: "Leaves in the text block", lomo_grosor: "Estimated spine thickness", lomo_hilo: "includes {m} mm of thread for {n} signature(s)",
      lomo_dura: "Hardcover", lomo_blanda: "Softcover", lomo_cartones: "2 cover boards", lomo_pieza: "Spine piece", lomo_ranura: "Joint gap between board and spine", lomo_forro: "Covering (cloth or paper)", lomo_cubierta: "One-piece cover",
      g_avance: "Progress for this book", avance_ayuda: "Tick each step when done. When you come back, you know where you left off.", av_impreso: "Printed", av_plegado: "Folded", av_perforado: "Pierced", av_cosido: "Sewn", av_prensado: "Pressed", av_tapa: "Cover",
      avance_n: "{n} of 6 steps", avance_sigue: "Next step: {p}.", avance_listo: "Book finished.",
      glosario: "Glossary", glosario_tit: "Glossary of terms", glosario_que: "What is “{t}”?"
    },
    pt: {
      nav_imponer: "Impor", g_perfiles: "Perfis salvos", perfil: "Perfil", perfil_ninguno: "Escolha um perfil…", perfil_aplicar: "Aplicar", perfil_guardar: "Salvar como perfil", perfil_borrar: "Apagar perfil", perfil_nombre: "Nome do perfil", perfil_ok: "Perfil salvo.", perfil_aplicado: "Perfil aplicado.",
      perfil_ayuda: "Salve seu papel, impressora, marcas e margens habituais para usar em outros livros.", perfil_sin: "Ainda não há perfis.", perfil_ej: "Ex.: A4 75 g, impressora de casa",
      prueba_imp: "Folha de teste da impressora", prueba_imp_ayuda: "Uma folha sem texto, com frente e verso numerados e setas. Mostra como colocar o papel e se é preciso a rotação alternada, antes de gastar um caderno.",
      prueba_frente: "FRENTE", prueba_dorso: "VERSO", prueba_arriba: "EM CIMA", prueba_regla: "Esta barra deve medir 100 mm. Se não medir, confira se a escala de impressão está em 100%.",
      prueba_paso1: "Marque a lápis um X na borda que entrou primeiro na impressora.", prueba_paso2: "Olhe a folha contra a luz: as duas setas devem apontar para o mesmo lado.", prueba_paso3: "Se o verso sair de cabeça para baixo, mude «Rotação alternada» e teste de novo.",
      plantilla: "Gabarito de furação (tamanho real)", plantilla_ayuda: "Imprima em 100%, dobre na linha central, coloque dentro do caderno e fure nos pontos. Usa as estações e a distância acima.",
      plantilla_tit: "Gabarito de furação", plantilla_desde: "{n} mm da cabeça",
      g_lomo: "Lombada e capas (estimativa)", lomo_aviso: "São estimativas pela gramatura. Meça o miolo costurado e prensado antes de cortar o papelão.",
      lomo_carton: "Espessura do papelão (mm)", lomo_ceja: "Sobra da capa (mm)", lomo_vuelta: "Dobra do revestimento (mm)",
      lomo_hojas: "Folhas do miolo", lomo_grosor: "Espessura estimada da lombada", lomo_hilo: "inclui {m} mm de linha de {n} caderno(s)",
      lomo_dura: "Capa dura", lomo_blanda: "Capa mole (brochura)", lomo_cartones: "2 papelões de capa", lomo_pieza: "Peça da lombada", lomo_ranura: "Vão entre papelão e lombada", lomo_forro: "Revestimento (tecido ou papel)", lomo_cubierta: "Capa de uma peça",
      g_avance: "Andamento deste livro", avance_ayuda: "Marque cada etapa ao terminar. Ao voltar, você sabe onde parou.", av_impreso: "Impresso", av_plegado: "Dobrado", av_perforado: "Furado", av_cosido: "Costurado", av_prensado: "Prensado", av_tapa: "Capa",
      avance_n: "{n} de 6 etapas", avance_sigue: "Próxima etapa: {p}.", avance_listo: "Livro terminado.",
      glosario: "Glossário", glosario_tit: "Glossário de termos", glosario_que: "O que é «{t}»?"
    }
  };
  Object.keys(TXI).forEach(l => Object.assign(TXI[l], TXE[l]));
  const PASOS = ["impreso", "plegado", "perforado", "cosido", "prensado", "tapa"];
  const CLAVES_PERFIL = ["tipo", "esquema", "hojas", "gramaje", "guardas", "creep", "papel", "papelW", "papelH", "unidad", "girar", "porHoja", "escala", "posicion", "impresora", "rotAlterna", "invertir", "marcas", "estaciones", "cabeza", "carton", "ceja", "vuelta"];
  const BASE = { tipo: "cosida", esquema: "cuadernillos", hojas: 4, gramaje: 80, guardas: 0, creep: 0, papel: "A4", papelW: 210, papelH: 297, unidad: "mm", girar: false, porHoja: 1,
    escala: "real", posicion: "centro", impresora: "duplex", rotAlterna: false, invertir: false,
    marcas: { doblez: true, corte: true, limites: false, orden: true, costura: false }, estaciones: 5, cabeza: 15, cuad: 0, hoja: 0, carton: 2, ceja: 3, vuelta: 15 };

  function crear(ctx) {
    const { K, MQ, IMPO, t, esc, ic } = ctx;
    const n1 = v => (Math.round(v * 100) / 100).toLocaleString(K.lang === "en" ? "en" : "es-CL", { maximumFractionDigits: 2 });
    const conf = () => { const P = ctx.P(); if (!P.impo) P.impo = {}; Object.keys(BASE).forEach(k => { if (!(k in P.impo)) P.impo[k] = JSON.parse(JSON.stringify(BASE[k])); }); P.impo.marcas = Object.assign({}, BASE.marcas, P.impo.marcas); return P.impo; };
    const motor = I => ({ folio: { esquema: "folio", modo: "librillo" }, cuarto: { esquema: "cuarto", modo: "cuadernillos" }, octavo: { esquema: "octavo", modo: "cuadernillos" }, cuadernillos: { esquema: "folio", modo: "cuadernillos" }, suelta: { esquema: "folio", modo: "suelta" } }[I.esquema] || { esquema: "folio", modo: "cuadernillos" });
    const esFolio = I => I.esquema === "folio" || I.esquema === "cuadernillos";

    function papel(I) {
      let W = I.papel === "custom" ? +I.papelW || 210 : IMPO.PAPELES[I.papel][0], H = I.papel === "custom" ? +I.papelH || 297 : IMPO.PAPELES[I.papel][1];
      if (I.girar) [W, H] = [H, W];
      return [W, H];
    }
    function plan(I, total) {
      const m = motor(I);
      return IMPO.planificar({ paginas: total + 2 * (I.guardas | 0), esquema: m.esquema, modo: m.modo, hojas: I.hojas, blancosInicio: 0 });
    }
    /* Las guardas son páginas en blanco al inicio y al final: se arma una lista de índices de página del libro con -1 en blanco */
    function mapa(I, total, pl) {
      const g = 2 * (I.guardas | 0), arr = [];
      for (let i = 0; i < pl.total; i++) { const j = i - g; arr.push(i < g || j >= total ? -1 : j); }
      // las guardas finales van justo después de la última página; el relleno queda al final
      return arr;
    }
    function geometria(I, f, pl) {
      const [W, H] = papel(I), pw = f.ancho, ph = f.alto, uc = pl.cols, uf = pl.filas, N = Math.max(1, I.porHoja | 0);
      let mejor = null;
      for (let gc = 1; gc <= N; gc++) {
        if (N % gc) continue; const gr = N / gc;
        let cw, ch, score;
        if (I.escala === "real") { cw = pw; ch = ph; const sobra = Math.min(W - gc * uc * cw, H - gr * uf * ch); score = sobra >= -0.01 ? 1000 + sobra : sobra; }
        else { cw = W / gc / uc; ch = H / gr / uf; score = Math.min(cw / pw, ch / ph); }
        if (!mejor || score > mejor.score) mejor = { gc, gr, cw, ch, score };
      }
      const { gc, gr, cw, ch } = mejor, uw = uc * cw, uh = uf * ch;
      const ox = (W - gc * uw) / 2, oy = (H - gr * uh) / 2;
      let kx = 1, ky = 1;
      if (I.escala === "ajustar") kx = ky = Math.min(cw / pw, ch / ph); else if (I.escala === "estirar") { kx = cw / pw; ky = ch / ph; }
      const max = IMPO.encajar(W, H, uc * pw, uf * ph).total;
      return { W, H, gc, gr, cw, ch, uw, uh, ox, oy, kx, ky, pw, ph, uc, uf, N, cabe: I.escala !== "real" || mejor.score >= 1000, max };
    }
    /* Grupos de impresión: cada cuadernillo con sus hojas; sin costura, todas las hojas juntas */
    function grupos(I, pl) {
      if (I.esquema === "suelta") return [{ n: 1, hojas: pl.cuadernillos.map((c, i) => Object.assign({}, c.hojas[0], { k: i, cuad: c.n })) }];
      return pl.cuadernillos.map(c => ({ n: c.n, hojas: c.hojas.map(h => Object.assign({}, h, { cuad: c.n })), desde: c.desde, hasta: c.hasta }));
    }
    /* Una cara de una hoja de papel: HTML en mm */
    function caraHTML(I, f, meta, res, pl, geo, mp, grupo, q, lado, nCuad) {
      const { W, H, gc, cw, ch, uw, uh, ox, oy, kx, ky, pw, ph, uc } = geo;
      const hojas = grupo.hojas.slice(q * geo.N, q * geo.N + geo.N);
      const mm = v => v.toFixed(3) + "mm";
      let h = "", marcas = "";
      const s = pl.hojasPorCuadernillo, folio = esFolio(I) && uc === 2;
      hojas.forEach((hj, idx) => {
        let gx = idx % gc, gy = Math.floor(idx / gc);
        if (lado === "B") gx = gc - 1 - gx;
        const ux = ox + gx * uw, uy = oy + gy * uh;
        hj[lado].forEach(cel => {
          const cx = ux + cel.col * cw, cy = uy + cel.fila * ch, pag = cel.pag >= 0 ? mp[cel.pag] : -1;
          const bw = pw * kx, bh = ph * ky;
          let px = (cw - bw) / 2, py = (ch - bh) / 2;
          const haciaDer = uc > 1 && cel.col % 2 === 0; // el doblez vertical más cercano
          if (I.posicion === "lomo" && uc > 1) px = haciaDer ? cw - bw : 0;
          if (folio && I.creep > 0) px += (haciaDer ? 1 : -1) * Math.min(hj.k, s - 1) * I.creep;
          if (pag >= 0 && pag < res.total) {
            h += '<div class="im-pag" style="left:' + mm(cx + px) + ";top:" + mm(cy + py) + ";width:" + mm(bw) + ";height:" + mm(bh) + (cel.rot ? ";transform:rotate(180deg)" : "") + '">' +
              '<div class="im-esc" style="transform:scale(' + kx + "," + ky + ')">' + MQ.paginaHTML(res.paginas[pag], pag, f, meta) + "</div></div>";
          }
          if (I.marcas.limites && (bw < cw - 0.5 || bh < ch - 0.5)) {
            const ex = haciaDer || uc === 1 ? cx + px + bw : cx + px, l = 3;
            [cy + py, cy + py + bh].forEach((yy, k) => { marcas += '<i class="im-l" style="left:' + mm(ex - 0.1) + ";top:" + mm(k ? yy : yy - l) + ";height:" + mm(l) + '"></i>'; });
          }
        });
        if (I.marcas.doblez) {
          for (let c = 1; c < uc; c++) marcas += '<i class="im-dv" style="left:' + mm(ux + c * cw) + ";top:" + mm(uy) + ";height:" + mm(uh) + '"></i>';
          for (let r = 1; r < geo.uf; r++) marcas += '<i class="im-dh" style="left:' + mm(ux) + ";top:" + mm(uy + r * ch) + ";width:" + mm(uw) + '"></i>';
        }
        if (I.marcas.corte) marcas += '<i class="im-corte" style="left:' + mm(ux) + ";top:" + mm(uy) + ";width:" + mm(uw) + ";height:" + mm(uh) + '"></i>';
        const xl = ux + cw; // lomo en folio
        if (folio && I.marcas.orden && lado === "B" && hj.k === 0 && grupo.n) {
          const alto = Math.max(2, Math.min(8, ch * 0.7 / Math.max(1, nCuad))), pasos = Math.max(1, Math.floor(ch * 0.7 / alto));
          marcas += '<i class="im-orden" style="left:' + mm(xl - 1.25) + ";top:" + mm(uy + ch * 0.15 + ((hj.cuad - 1) % pasos) * alto) + ";height:" + mm(alto) + '"></i>';
        }
        if (folio && I.marcas.costura && lado === "A" && hj.k === s - 1) {
          const n = Math.max(2, I.estaciones | 0), d = Math.min(I.cabeza, ch / 3);
          for (let k = 0; k < n; k++) { const y = uy + d + (ch - 2 * d) * k / (n - 1); marcas += '<i class="im-cos" style="left:' + mm(xl - 1.5) + ";top:" + mm(y - 0.25) + '"></i>'; }
        }
        if (oy >= 4 || ox >= 6) marcas += '<span class="im-et" style="left:' + mm(ux + 1) + ";top:" + mm(uy + uh + 0.6) + '">' + esc((I.esquema === "suelta" ? "" : t("imp_cuad") + " " + hj.cuad + " · ") + t("imp_hoja") + " " + (hj.k + 1) + " · " + (lado === "A" ? t("imp_frente") : t("imp_dorso"))) + "</span>";
      });
      const rot = lado === "B" && I.rotAlterna ? ";transform:rotate(180deg)" : "";
      return '<div class="im-hoja" style="width:' + mm(W) + ";height:" + mm(H) + '"><div class="im-giro" style="width:' + mm(W) + ";height:" + mm(H) + rot + '">' + h + marcas + "</div></div>";
    }
    function todo(I, f) {
      const c = ctx.cache(), res = c.res, meta = c.meta, pl = plan(I, res.total), mp = mapa(I, res.total, pl), geo = geometria(I, f, pl), gs = grupos(I, pl);
      return { res, meta, pl, mp, geo, gs };
    }
    function imprimirCaras(caras, geo, f) {
      let cont = document.getElementById("mq-print"); if (cont) cont.remove();
      cont = document.createElement("div"); cont.id = "mq-print"; cont.className = MQ.claseLibro(f) + " im-print"; cont.setAttribute("style", MQ.estiloLibro(f));
      cont.innerHTML = caras.join(""); document.body.appendChild(cont);
      let st = document.getElementById("mq-print-css"); if (!st) { st = document.createElement("style"); st.id = "mq-print-css"; document.head.appendChild(st); }
      st.textContent = "@page{size:" + geo.W + "mm " + geo.H + "mm;margin:0}";
      document.documentElement.classList.add("mq-imprimiendo");
      const fin = () => { document.documentElement.classList.remove("mq-imprimiendo"); cont.remove(); window.removeEventListener("afterprint", fin); };
      window.addEventListener("afterprint", fin);
      const listo = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      return listo.then(() => new Promise(r => setTimeout(r, 150))).then(() => { window.print(); setTimeout(() => { if (document.getElementById("mq-print")) fin(); }, 1500); });
    }
    function trabajo(I, f, x, cuales, lados) {
      const caras = [], hojasDe = g => Math.ceil(g.hojas.length / x.geo.N), nC = x.pl.cuadernillos.length;
      const lista = []; cuales.forEach(g => { for (let q = 0; q < hojasDe(g); q++) lista.push([g, q]); });
      if (lados === "AB") lista.forEach(([g, q]) => { caras.push(caraHTML(I, f, x.meta, x.res, x.pl, x.geo, x.mp, g, q, "A", nC)); caras.push(caraHTML(I, f, x.meta, x.res, x.pl, x.geo, x.mp, g, q, "B", nC)); });
      else { const l = lados === "B" && I.invertir ? lista.slice().reverse() : lista; l.forEach(([g, q]) => caras.push(caraHTML(I, f, x.meta, x.res, x.pl, x.geo, x.mp, g, q, lados, nC))); }
      return caras;
    }


    /* Hoja de prueba de impresora: frente y dorso numerados, flechas y una barra de 100 mm */
    function pruebaCaras(I, geo) {
      const { W, H } = geo, mm = v => v.toFixed(2) + "mm";
      const cara = (lado) => {
        const n = lado === "A" ? 1 : 2, et = lado === "A" ? t("prueba_frente") : t("prueba_dorso");
        const cuerpo = '<div class="im-prueba" style="width:' + mm(W) + ";height:" + mm(H) + '">' +
          '<div class="im-pr-flecha">↑<br><small>' + t("prueba_arriba") + "</small></div>" +
          '<div class="im-pr-num">' + n + '</div><div class="im-pr-et">' + esc(et) + "</div>" +
          '<i class="im-pr-esq"></i><div class="im-pr-regla" style="width:100mm"></div><p class="im-pr-txt">' + esc(t("prueba_regla")) + "</p>" +
          (lado === "A" ? '<ol class="im-pr-pasos"><li>' + esc(t("prueba_paso1")) + "</li><li>" + esc(t("prueba_paso2")) + "</li><li>" + esc(t("prueba_paso3")) + "</li></ol>" : "") + "</div>";
        const rot = lado === "B" && I.rotAlterna ? ";transform:rotate(180deg)" : "";
        return '<div class="im-hoja" style="width:' + mm(W) + ";height:" + mm(H) + '"><div class="im-giro" style="width:' + mm(W) + ";height:" + mm(H) + rot + '">' + cuerpo + "</div></div>";
      };
      return I.impresora === "duplex" ? [[cara("A"), cara("B")]] : [[cara("A")], [cara("B")]];
    }
    /* Plantilla de perforación a tamaño real: alto de página, línea de doblez y estaciones */
    function plantillaCara(I, geo) {
      const { W, H, ph } = geo, mm = v => v.toFixed(2) + "mm", n = Math.max(2, I.estaciones | 0), d = Math.min(I.cabeza, ph / 3), ancho = 30;
      const x0 = (W - ancho) / 2, y0 = Math.max(8, (H - ph) / 2);
      let h = '<div class="im-pl-tira" style="left:' + mm(x0) + ";top:" + mm(y0) + ";width:" + mm(ancho) + ";height:" + mm(ph) + '"></div><i class="im-dv" style="left:' + mm(W / 2) + ";top:" + mm(y0) + ";height:" + mm(ph) + '"></i>';
      for (let k = 0; k < n; k++) {
        const y = d + (ph - 2 * d) * k / (n - 1);
        h += '<i class="im-pl-pto" style="left:' + mm(W / 2 - 1.5) + ";top:" + mm(y0 + y - 1.5) + '"></i><i class="im-dh" style="left:' + mm(W / 2 + 2) + ";top:" + mm(y0 + y) + ";width:" + mm(ancho / 2 + 1) + '"></i><span class="im-pl-et" style="left:' + mm(x0 + ancho + 4) + ";top:" + mm(y0 + y - 1.6) + '">' + esc(t("plantilla_desde", { n: n1(y) })) + "</span>";
      }
      h += '<span class="im-pl-tit" style="left:' + mm(x0) + ";top:" + mm(Math.max(1, y0 - 7)) + '">' + esc(t("plantilla_tit")) + " · " + n1(ph) + " mm</span>";
      if (H - (y0 + ph) > 14) h += '<div class="im-pr-regla" style="position:absolute;left:' + mm(x0) + ";top:" + mm(y0 + ph + 5) + ';width:100mm"></div><span class="im-pl-et" style="left:' + mm(x0) + ";top:" + mm(y0 + ph + 9) + '">' + esc(t("prueba_regla")) + "</span>";
      return '<div class="im-hoja" style="width:' + mm(W) + ";height:" + mm(H) + '"><div class="im-giro" style="width:' + mm(W) + ";height:" + mm(H) + '">' + h + "</div></div>";
    }
    /* Lomo y tapas: estimaciones */
    function lomo(I, pl, geo) {
      const hojas = pl.total / 2, g = IMPO.grosor(I.gramaje), cosido = I.tipo === "cosida" || I.tipo === "dura", nC = pl.cuadernillos.length;
      const hilo = cosido && I.esquema !== "suelta" ? 0.2 * nC : 0, L = hojas * g + hilo;
      const c = +I.carton || 2, ceja = +I.ceja || 0, v = +I.vuelta || 15, ranura = 2 * c + 1;
      const cartW = geo.pw + ceja - 3, cartH = geo.ph + 2 * ceja, piezaW = L + 2 * c;
      return { hojas, L, hilo, nC, cartW, cartH, piezaW, ranura, forroW: 2 * cartW + piezaW + 2 * ranura + 2 * v, forroH: cartH + 2 * v, blandaW: 2 * geo.pw + L, blandaH: geo.ph };
    }

    function vista() {
      const P = ctx.P(); if (!P.texto.trim()) return "<h1>" + t("n_imponer") + '</h1><p class="vacio">' + t("sin_texto") + '</p><p><a class="btn primario" href="#/editor">' + t("ir_editor") + "</a></p>";
      if (!ctx.listo()) return ctx.armando("n_imponer");
      const I = conf(), f = P.formato;
      let x = todo(I, f);
      if (!x.geo.cabe && I.escala === "real") { I.girar = !I.girar; const y = todo(I, f); if (y.geo.cabe) { x = y; ctx.guardar(); } else I.girar = !I.girar; }
      const { pl, geo, gs } = x;
      const sel = (k, et, ops, g) => '<div><label for="i-' + k + '">' + et + (g ? ctx.glo(g) : "") + '</label><select id="i-' + k + '" data-i="' + k + '">' + ops.map(([v, tx]) => '<option value="' + v + '"' + (String(I[k]) === String(v) ? " selected" : "") + ">" + esc(tx) + "</option>").join("") + "</select></div>";
      const num = (k, et, paso, min, max, g, uni) => '<div><label for="i-' + k + '">' + et + (g ? ctx.glo(g) : "") + '</label><input id="i-' + k + '" data-i="' + k + '" type="number" inputmode="decimal" step="' + paso + '" min="' + min + '" max="' + max + '" value="' + (uni ? n1(IMPO.deMm(I[k], uni)).replace(",", ".") : I[k]) + '"' + (uni ? ' data-uni="' + uni + '"' : "") + "></div>";
      const cas = (k, et, g, sub) => '<label class="casilla"><input type="checkbox" data-i' + (sub ? "m" : "") + '="' + k + '"' + ((sub ? I.marcas[k] : I[k]) ? " checked" : "") + "> " + et + (g ? ctx.glo(g) : "") + "</label>";
      const rej = h => '<div class="rejilla">' + h + "</div>";
      const card = (tit, h) => '<section class="tarjeta"><h2 class="mq-h2">' + tit + "</h2>" + h + "</section>";
      const sug = IMPO.sugerirHojas(I.gramaje, I.esquema === "cuarto" ? "cuarto" : I.esquema === "octavo" ? "octavo" : "folio");
      const avisos = [];
      if (I.esquema === "folio" && pl.hojasPorCuadernillo > IMPO.maxGrapado(I.gramaje)) avisos.push(t("imp_aviso_grapa", { g: I.gramaje, n: IMPO.maxGrapado(I.gramaje) }));
      if (I.esquema === "octavo" && I.gramaje > 90) avisos.push(t("imp_aviso_octavo"));
      if (I.tipo === "dura" && !(I.guardas > 0)) avisos.push(t("imp_aviso_dura"));
      if (!geo.cabe) avisos.push(t("imp_nocabe"));
      const pagsCuad = 2 * pl.cols * pl.filas * pl.hojasPorCuadernillo;
      const enc = rej(sel("tipo", t("imp_tipo"), [["cosida", t("tipo_cosida")], ["grapada", t("tipo_grapada")], ["dura", t("tipo_dura")], ["suelta", t("tipo_suelta")]]) +
          sel("esquema", t("imp_esquema"), [["folio", t("esq_folio")], ["cuarto", t("esq_cuarto")], ["octavo", t("esq_octavo")], ["cuadernillos", t("esq_cuadernillos")], ["suelta", t("esq_suelta")]], "imposicion") +
          num("gramaje", t("imp_gramaje"), 5, 40, 400, "gramaje") +
          (I.esquema === "folio" || I.esquema === "suelta" ? "" : num("hojas", t("imp_hojas"), 1, 1, 40, "cuadernillo")) +
          num("guardas", t("imp_guardas"), 1, 0, 10, "guardas") + (esFolio(I) ? num("creep", t("imp_creep"), 0.05, 0, 3, "creep") : "")) +
        (I.esquema === "folio" || I.esquema === "suelta" ? "" : '<p class="peq">' + t("imp_sugerido", { g: I.gramaje, n: sug }) + ' <button class="btn chico" id="i-usar">' + t("imp_usar") + "</button></p>") +
        (esFolio(I) ? '<p class="peq suave">' + t("imp_creep_sug", { g: I.gramaje, m: n1(IMPO.grosor(I.gramaje) / 2) }) + "</p>" : "") +
        '<p class="nota">' + (I.esquema === "suelta" ? t("imp_resumen_suelta", { p: x.res.total, h: pl.cuadernillos.length }) : t("imp_resumen", { p: x.res.total, c: pl.cuadernillos.length, s: pl.hojasPorCuadernillo, q: pagsCuad, b: pl.total - x.res.total - 2 * (I.guardas | 0) })) + "</p>" +
        avisos.map(a => '<p class="nota aviso">' + ic("alerta", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + esc(a) + "</p>").join("");
      const u = I.unidad, [W, H] = papel(I);
      const pap = rej(sel("papel", t("imp_papel"), Object.keys(IMPO.PAPELES).map(k => [k, k + " (" + n1(IMPO.deMm(IMPO.PAPELES[k][0], u)) + " × " + n1(IMPO.deMm(IMPO.PAPELES[k][1], u)) + " " + u + ")"]).concat([["custom", t("personalizado")]])) +
          sel("unidad", t("imp_unidad"), [["mm", "mm"], ["cm", "cm"], ["in", "in"], ["pt", "pt"]]) +
          (I.papel === "custom" ? num("papelW", t("imp_ancho") + " (" + u + ")", 0.01, 0, 99999, "", u) + num("papelH", t("imp_alto") + " (" + u + ")", 0.01, 0, 99999, "", u) : "") +
          num("porHoja", t("imp_porhoja"), 1, 1, 16, "pliego") + sel("escala", t("imp_escala"), [["real", t("esc_real")], ["ajustar", t("esc_ajustar")], ["estirar", t("esc_estirar")]], "escala") +
          sel("posicion", t("imp_posicion"), [["centro", t("pos_centro")], ["lomo", t("pos_lomo")]], "posicion")) + cas("girar", t("imp_girar")) +
        '<p class="peq suave">' + n1(IMPO.deMm(W, u)) + " × " + n1(IMPO.deMm(H, u)) + " " + u + " · " + t("imp_caben", { n: geo.max, w: n1(IMPO.deMm(geo.uc * geo.pw, u)), h: n1(IMPO.deMm(geo.uf * geo.ph, u)) + " " + u }) + "</p>";
      const imp = rej(sel("impresora", t("imp_impresora"), [["duplex", t("imp_duplex")], ["unlado", t("imp_unlado")]], "duplex")) + cas("rotAlterna", t("imp_rot"), "rotAlterna") + '<p class="peq suave">' + t("imp_rot_ayuda") + "</p>" +
        (I.impresora === "unlado" ? cas("invertir", t("imp_invertir")) + '<p class="peq suave">' + t("imp_unlado_pasos") + "</p>" : "") +
        '<p class="peq">' + t("prueba_imp_ayuda") + '</p><p class="fila">' + (I.impresora === "duplex" ? '<button class="btn" data-job="impr-AB">' + ic("imprimir") + t("prueba_imp") + "</button>" : '<button class="btn" data-job="impr-A">' + ic("imprimir") + t("prueba_imp") + " · " + t("imp_frentes") + '</button><button class="btn" data-job="impr-B">' + t("prueba_imp") + " · " + t("imp_dorsos") + "</button>") + "</p>";
      const mar = cas("doblez", t("m_doblez"), "", 1) + cas("corte", t("m_corte"), "", 1) + cas("limites", t("m_limites"), "limites", 1) + cas("orden", t("m_orden"), "alzado", 1) + cas("costura", t("m_costura"), "estaciones", 1) +
        (I.marcas.costura ? rej(num("estaciones", t("imp_estaciones"), 1, 2, 12) + num("cabeza", t("imp_cabeza"), 1, 3, 60)) + '<p class="peq">' + t("plantilla_ayuda") + '</p><p><button class="btn" data-job="plant">' + ic("imprimir") + t("plantilla") + "</button></p>" : "") + (esFolio(I) ? "" : '<p class="peq suave">' + t("imp_marcas_folio") + "</p>");
      // vista previa
      const gi = Math.min(I.cuad | 0, gs.length - 1), g = gs[gi], nHojas = Math.ceil(g.hojas.length / geo.N), qi = Math.min(I.hoja | 0, nHojas - 1);
      const escPrev = Math.min(1, 300 / (W * 3.7795));
      const prev = '<div class="fila">' + (gs.length > 1 ? sel("cuad", t("imp_cuad"), gs.map((x2, i) => [i, x2.n + " " + t("imp_de") + " " + gs.length])) : "") + sel("hoja", t("imp_hoja"), Array.from({ length: nHojas }, (_, i) => [i, (i + 1) + " " + t("imp_de") + " " + nHojas])) + "</div>" +
        '<div class="im-prev">' + ["A", "B"].map(l => '<figure><figcaption>' + (l === "A" ? t("imp_frente") : t("imp_dorso")) + '</figcaption><div class="im-marco" style="width:' + (W * 3.7795 * escPrev) + "px;height:" + (H * 3.7795 * escPrev) + 'px"><div class="' + MQ.claseLibro(f) + '" style="' + MQ.estiloLibro(f) + ";transform:scale(" + escPrev + ');transform-origin:0 0">' + caraHTML(I, f, x.meta, x.res, pl, geo, x.mp, g, qi, l, pl.cuadernillos.length) + "</div></div></figure>").join("") + "</div>" +
        '<div class="fila">' + (I.impresora === "duplex" ? '<button class="btn primario" data-job="cuad-AB">' + ic("descargar") + t("imp_descargar") + "</button>" : '<button class="btn primario" data-job="cuad-A">' + t("imp_frentes") + '</button><button class="btn primario" data-job="cuad-B">' + t("imp_dorsos") + "</button>") +
        (I.impresora === "duplex" ? '<button class="btn" data-job="todo-AB">' + t("imp_todo") + "</button>" : '<button class="btn" data-job="todo-A">' + t("imp_todo") + " · " + t("imp_frentes") + '</button><button class="btn" data-job="todo-B">' + t("imp_todo") + " · " + t("imp_dorsos") + "</button>") +
        '<button class="btn" data-job="prueba">' + t("imp_prueba") + '</button></div><p class="peq suave">' + t("imp_pdf_ayuda", { t: n1(W) + " × " + n1(H) + " mm" }) + "</p>";
      const guia = "<p>" + t("guia_" + (I.esquema === "cuadernillos" ? "folio" : I.esquema)) + "</p><p>" + t("guia_comprobar") + "</p>" +
        (I.esquema === "suelta" ? "" : '<details><summary>' + t("imp_cuad") + "s</summary><ul>" + pl.cuadernillos.map(c => "<li>" + t("imp_cuad_pags", { n: c.n, a: c.desde + 1, b: c.hasta + 1 }) + "</li>").join("") + "</ul></details>");

      // perfiles
      const perfiles = ctx.perfiles();
      const perf = '<p class="peq suave">' + t("perfil_ayuda") + "</p>" + (perfiles.length ? '<div class="fila"><label class="sr" for="i-perfil">' + t("perfil") + '</label><select id="i-perfil"><option value="">' + t("perfil_ninguno") + "</option>" + perfiles.map(x => '<option value="' + esc(x.id) + '">' + esc(x.nombre) + "</option>").join("") + '</select><button class="btn chico" id="i-pf-ap">' + t("perfil_aplicar") + '</button><button class="btn chico peligro" id="i-pf-del">' + t("perfil_borrar") + "</button></div>" : '<p class="peq">' + t("perfil_sin") + "</p>") +
        '<div class="fila"><label class="sr" for="i-pf-nom">' + t("perfil_nombre") + '</label><input id="i-pf-nom" placeholder="' + esc(t("perfil_ej")) + '" style="max-width:18rem"><button class="btn chico" id="i-pf-gu">' + t("perfil_guardar") + "</button></div>";
      // lomo
      const lm = lomo(I, pl, geo), mmx = v => n1(v) + " mm", fila2 = (a, b) => "<tr><th scope=\"row\">" + a + "</th><td>" + b + "</td></tr>";
      const lom = '<p class="nota">' + ic("alerta", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("lomo_aviso") + "</p>" +
        rej(num("carton", t("lomo_carton"), 0.1, 0.5, 5) + num("ceja", t("lomo_ceja"), 0.5, 0, 8) + num("vuelta", t("lomo_vuelta"), 1, 8, 30)) +
        '<table class="mq-tabla"><tbody>' + fila2(t("lomo_hojas"), lm.hojas) + fila2(t("lomo_grosor") + ctx.glo("lomo"), "<b>" + mmx(lm.L) + "</b>" + (lm.hilo ? ' <span class="peq suave">(' + t("lomo_hilo", { m: n1(lm.hilo), n: lm.nC }) + ")</span>" : "")) + "</tbody></table>" +
        "<h3>" + t("lomo_dura") + '</h3><table class="mq-tabla"><tbody>' + fila2(t("lomo_cartones"), mmx(lm.cartW) + " × " + mmx(lm.cartH)) + fila2(t("lomo_pieza"), mmx(lm.piezaW) + " × " + mmx(lm.cartH)) + fila2(t("lomo_ranura"), mmx(lm.ranura)) + fila2(t("lomo_forro"), mmx(lm.forroW) + " × " + mmx(lm.forroH)) + "</tbody></table>" +
        "<h3>" + t("lomo_blanda") + '</h3><table class="mq-tabla"><tbody>' + fila2(t("lomo_cubierta"), mmx(lm.blandaW) + " × " + mmx(lm.blandaH)) + "</tbody></table>";
      // avance
      const av = P.avance || {}, hechos = PASOS.filter(k => av[k]).length, sigue = PASOS.find(k => !av[k]);
      const ava = '<p class="peq suave">' + t("avance_ayuda") + "</p>" + PASOS.map(k => '<label class="casilla"><input type="checkbox" data-av="' + k + '"' + (av[k] ? " checked" : "") + "> " + t("av_" + k) + (av[k] ? ' <span class="peq suave">· ' + new Date(av[k]).toLocaleDateString(K.lang === "en" ? "en" : K.lang === "pt" ? "pt-BR" : "es-CL") + "</span>" : "") + "</label>").join("") +
        '<p class="nota" aria-live="polite"><b>' + t("avance_n", { n: hechos }) + "</b> · " + (sigue ? t("avance_sigue", { p: t("av_" + sigue) }) : t("avance_listo")) + "</p>";
      const det = (tit, h, abierto) => '<details class="tarjeta"' + (abierto ? " open" : "") + '><summary><b>' + tit + "</b></summary>" + h + "</details>";
      return {
        html: '<div id="im-raiz">' + "<h1>" + t("n_imponer") + ctx.glo("imposicion") + '</h1><p class="suave">' + t("imp_ayuda") + "</p>" + det(t("g_perfiles"), perf, false) + card(t("imp_g_enc"), enc) + card(t("imp_g_papel"), pap) + card(t("imp_g_impresora"), imp) + card(t("imp_g_marcas"), mar) + card(t("imp_g_vista"), prev) + det(t("imp_g_guia"), guia, true) + det(t("g_lomo"), lom, false) + det(t("g_avance"), ava, true) + "</div>",
        montar(c0) {
          const c = c0.querySelector("#im-raiz");
          const rehacer = () => { if (rehacer.p) return; rehacer.p = true; setTimeout(() => { const y = window.scrollY; K.render(); window.scrollTo(0, y); }, 0); };
          c.addEventListener("change", e => {
            const el = e.target; let k = el.dataset.i, km = el.dataset.im;
            if (km) { I.marcas[km] = el.checked; ctx.guardar(); rehacer(); return; }
            if (!k) return;
            let v = el.type === "checkbox" ? el.checked : el.type === "number" ? (parseFloat(el.value) || 0) : el.value;
            if (el.dataset.uni) v = IMPO.aMm(v, el.dataset.uni);
            if (!(k in BASE)) return;
            if (k === "cuad" || k === "hoja" || k === "porHoja" || k === "estaciones" || k === "guardas" || k === "hojas") v = Math.max(0, parseInt(v, 10) || 0);
            if (k === "hojas") v = Math.max(1, v);
            if (k === "porHoja") v = Math.max(1, v);
            I[k] = v;
            if (k === "cuad") I.hoja = 0;
            if (k === "tipo") {
              if (v === "grapada") I.esquema = "folio"; else if (v === "suelta") I.esquema = "suelta"; else if (I.esquema === "folio" || I.esquema === "suelta") I.esquema = "cuadernillos";
              if (v === "dura" && !(I.guardas > 0)) I.guardas = 1;
              if (I.esquema === "cuadernillos") I.hojas = IMPO.sugerirHojas(I.gramaje, "folio");
            }
            if (k === "esquema") { if (v === "cuarto" || v === "octavo" || v === "cuadernillos") I.hojas = IMPO.sugerirHojas(I.gramaje, v === "cuadernillos" ? "folio" : v); I.cuad = 0; I.hoja = 0; }
            if (k === "papel" && v === "custom") { I.papelW = W; I.papelH = H; I.girar = false; }
            ctx.guardar(); rehacer();
          });
          c.querySelectorAll("[data-av]").forEach(b => b.onchange = () => { P.avance = Object.assign({}, P.avance); P.avance[b.dataset.av] = b.checked ? Date.now() : 0; ctx.guardar(); ctx.avance(PASOS.filter(k => P.avance[k]).length); rehacer(); });
          const pfG = c.querySelector("#i-pf-gu"); if (pfG) pfG.onclick = async () => {
            const nom = c.querySelector("#i-pf-nom").value.trim() || (I.papel + " " + I.gramaje + " g");
            const datos = {}; CLAVES_PERFIL.forEach(k => datos[k] = JSON.parse(JSON.stringify(I[k])));
            const fo = P.formato, mar = { mSup: fo.mSup, mInf: fo.mInf, mInt: fo.mInt, mExt: fo.mExt };
            await ctx.guardarPerfiles(perfiles.filter(x => x.nombre !== nom).concat([{ id: "pf" + Date.now().toString(36), nombre: nom, impo: datos, margenes: mar }])); K.toast(t("perfil_ok")); rehacer();
          };
          const pfA = c.querySelector("#i-pf-ap"); if (pfA) pfA.onclick = () => {
            const x = perfiles.find(p => p.id === c.querySelector("#i-perfil").value); if (!x) return;
            Object.assign(I, JSON.parse(JSON.stringify(x.impo))); I.cuad = 0; I.hoja = 0; if (x.margenes) Object.assign(P.formato, x.margenes);
            ctx.guardar(); K.toast(t("perfil_aplicado")); rehacer();
          };
          const pfD = c.querySelector("#i-pf-del"); if (pfD) pfD.onclick = async () => { const id = c.querySelector("#i-perfil").value; if (!id) return; await ctx.guardarPerfiles(perfiles.filter(p => p.id !== id)); rehacer(); };
          const us = c.querySelector("#i-usar"); if (us) us.onclick = () => { I.hojas = sug; ctx.guardar(); rehacer(); };
          c.querySelectorAll("[data-job]").forEach(b => b.onclick = () => {
            const j = b.dataset.job, [que, lados] = j.split("-");
            let caras;
            if (que === "impr") { const pc = pruebaCaras(I, geo); caras = lados === "B" ? pc[pc.length - 1] : pc[0]; imprimirCaras(caras, geo, f); return; }
            if (que === "plant") { const pg = Object.assign({}, geo, { W: Math.min(geo.W, geo.H), H: Math.max(geo.W, geo.H) }); imprimirCaras([plantillaCara(I, pg)], pg, f); return; }
            if (que === "prueba") caras = trabajo(I, f, x, [{ n: g.n, hojas: g.hojas.slice(0, geo.N) }], I.impresora === "duplex" ? "AB" : "A").concat(I.impresora === "duplex" ? [] : trabajo(I, f, x, [{ n: g.n, hojas: g.hojas.slice(0, geo.N) }], "B"));
            else caras = trabajo(I, f, x, que === "cuad" ? [g] : gs, lados);
            imprimirCaras(caras, geo, f);
          });
        }
      };
    }
    return { vista, BASE };
  }
  raiz.MQImponer = { crear, TXI, BASE };
})(window);
