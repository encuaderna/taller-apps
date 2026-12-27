/* Maqueteo Pro: pantallas y lógica. Usa Kit (../kit/kit.js) y MQ (procesar.js, paginar.js, docx.js). */
(function () {
  "use strict";
  const K = window.Kit, MQ = window.MQ, t = K.t, esc = K.esc, ic = K.ic;

  const TX = {
    es: {
      n_editor: "Editor", n_vista: "Vista previa", n_revisar: "Revisar", n_proyectos: "Proyectos", n_historial: "Historial",
      lema: "Convierte un texto pegado en un libro listo para imprimir y encuadernar.",
      flujo1: "Pegar texto", flujo2: "Ajustar detalles", flujo3: "Previsualizar", flujo4: "Exportar",
      tab_texto: "Texto", tab_detalles: "Detalles", tab_formato: "Formato",
      instr: "Pega el texto copiado desde su plataforma de origen aquí. El sistema detectará los capítulos automáticamente.",
      instr2: "Si pegas desde una página web se conservan cursivas y negritas. También puedes marcar *cursiva* y **negrita** a mano.",
      texto: "Texto del libro", palabras: "Palabras", capitulos: "Capítulos", paginas: "Páginas", lectura: "Lectura", aprox: "aprox.",
      min: "{m} min", hmin: "{h} h {m} min",
      limpiar: "Limpiar", limpiar_tit: "¿Limpiar todo?", limpiar_msg: "Esta acción borrará el texto y los detalles. Antes se guarda una copia en el Historial.",
      notas_rapidas: "Notas rápidas", notas_ayuda: "Ideas, cambios pendientes, en qué capítulo quedaste. Se guardan solas.",
      pegado_formato: "Se conservaron cursivas y negritas.", detectados: "Detalles detectados: {l}.",
      privado_txt: "El texto se procesa en tu dispositivo y no se envía a ningún servidor. Respeta los derechos de autoría: imprime para uso personal y pide permiso cuando corresponda.",
      sin_guardar: "● Sin guardar", atajos: "Atajos", atajos_lista: ["Ctrl + S: guardar una versión en el historial", "Alt + E: editor", "Alt + P: vista previa", "Alt + R: revisar", "En la vista previa: ← y → cambian de página; Re Pág y Av Pág, de capítulo", "Alt + D, F, C, T y ±: letra, enfoque, contraste, tema y tamaño"],
      // detalles
      d_titulo: "Título", d_subtitulo: "Subtítulo (opcional)", d_autor: "Autor o autora", d_anio: "Año", d_fandom: "Fandom", d_relaciones: "Relaciones o parejas", d_personajes: "Personajes",
      d_resumen: "Resumen", d_enlace: "Enlace original", d_notasObra: "Notas de la obra", d_cita: "Cita o dedicatoria (página propia)", d_maquetado: "Maquetado por", d_encuadernado: "Impreso y encuadernado por", d_completado: "Año en que se terminó", d_clasificacion: "Clasificación", d_serie: "Serie y parte", d_idioma: "Idioma del libro", d_idioma_ayuda: "Para «Índice», «Notas» y otras palabras impresas.",
      completar: "Completar con lo detectado", nada_detectado: "No se detectaron detalles nuevos.",
      // formato
      g_pagina: "Página", g_texto: "Texto", g_fuentes: "Tipografías", g_capital: "Letra capital", g_notas: "Notas del autor", g_sep: "Separador de escenas", g_partes: "Partes del libro", g_limpieza: "Limpieza y correcciones", g_plantillas: "Plantillas de formato",
      tamano: "Tamaño de página", personalizado: "Personalizado", ancho: "Ancho (mm)", alto: "Alto (mm)", m_sup: "Margen superior (mm)", m_inf: "Margen inferior (mm)", m_int: "Margen interior, lomo (mm)", m_ext: "Margen exterior (mm)",
      papel: "Papel (solo vista previa)", blanco: "Blanco", crema: "Crema", multiplo: "Completar con páginas en blanco hasta un múltiplo de", ninguno: "No completar", multiplo_ayuda: "Útil para armar cuadernillos. Para ordenar las páginas por pliego usa ImpoSimple.",
      cuerpo: "Tamaño de letra (pt)", interlinea: "Interlineado", sangria: "Sangría de primera línea (mm)", justificar: "Texto justificado", guiones: "Separar palabras con guion al final de línea",
      f_cuerpo: "Cuerpo del texto", f_titulos: "Portadas", f_capitulos: "Títulos de capítulo", f_notas: "Notas", f_folio: "Cabeceras y números", f_capital: "Letra capital",
      muestra: "El zorro marrón salta sobre el perro dormido. ¿Qué tal? 1234",
      subir_fuente: "Subir tipografía (.ttf, .otf, .woff)", fuente_subida: "Tipografía agregada: {n}.", fuente_grande: "El archivo pesa más de 5 MB.", fuente_mala: "No se pudo leer la tipografía.",
      fuente_docx: "En Word, las tipografías subidas solo se ven si están instaladas en ese computador.",
      capital: "Usar letra capital al inicio de cada capítulo", cap_lineas: "Alto en líneas", cap_sep: "Separación del texto (mm)",
      notas_pos: "Dónde van", notas_cap: "Al inicio y final de cada capítulo", notas_ap: "Juntas en un apéndice al final", notas_omitir: "No incluirlas", notas_final: "Todas al final de cada capítulo", notas_pie: "Como notas al pie de página", notas_pie_ayuda: "El resumen y las notas del inicio quedan al pie de la primera página del capítulo; las notas finales, al pie de la página del último párrafo. En Word son notas al pie reales. Si una nota no cabe en la página, se imprime al inicio o al final del capítulo.", img_tit: "Imágenes", img_ayuda: "Al agregar una imagen se escribe una línea como [imagen: abc12] donde está el cursor. Para moverla, corta y pega esa línea. Las imágenes quedan solo en este dispositivo.", img_agregar: "Agregar imagen", img_titulo: "Título (aparece al pie y en el índice de imágenes)", img_desc: "Descripción para lectores de pantalla", img_ancho: "Ancho (% de la caja de texto)", img_insertar: "Insertar otra vez en el cursor", img_borrar_conf: "¿Quitar esta imagen? También se borran sus líneas en el texto.", img_sin_uso: "No está en el texto", img_nueva: "Imagen agregada en el texto.", p_indiceImg: "Índice de imágenes (solo imágenes con título)",
      estilo_a: "Estilo A: sutil (cursiva, centrada, líneas punteadas)", estilo_b: "Estilo B: recuadro gris con etiqueta",
      sep_tipo: "Adorno", sep_rombos: "Rombos", sep_filete: "Filete", sep_estrellas: "Asteriscos dibujados", sep_hoja: "Hoja", sep_asteriscos: "* * * (texto)", sep_imagen: "Imagen propia", sep_tres: "*** (texto)", g_estilo: "Estilo del libro", estilo_moderno: "Moderno", estilo_moderno_d: "El de siempre: adornos, índice, cabeceras con título y autoría.", estilo_clasico: "Clásico de encuadernación", estilo_clasico_d: "Capítulos en negrita, página de publicación, cita, notas al final en un apéndice con números romanos, sin cabeceras. Márgenes para coser.", estilo_aplicado: "Estilo clásico aplicado. Puedes volver al moderno cuando quieras.", estilo_vuelto: "Volviste al estilo moderno.",
      sep_subir: "Subir imagen", sep_orient: "Orientación de la imagen", horizontal: "Horizontal", vertical: "Vertical", sep_tam: "Tamaño del lado largo (mm)", sep_ayuda: "Se mantiene la proporción. El texto deja una línea en blanco antes y después.",
      p_cortesia: "Página de cortesía (en blanco) al inicio", p_media: "Anteportada (solo título)", p_portada: "Portada completa (título, autoría, año)", p_interior: "Página de detalles (fandom, relaciones, resumen, enlace)",
      p_indice: "Índice", p_apendice: "Apéndice de notas (si las notas van al final)", p_cortesiaFinal: "Página de cortesía al final", cap_impar: "Cada capítulo empieza en página impar (derecha)",
      folio: "Cabeceras: autoría en páginas pares, título en impares", numeros: "Número de página", centro: "Al centro", exterior: "En la esquina exterior",
      l_limpiar: "Quitar textos de la plataforma (botones, avisos, estadísticas)", l_tipo: "Tipografía: comillas curvas, rayas, puntos suspensivos", l_hp: "Corregir mayúsculas de términos de Harry Potter (en inglés)",
      l_terminos: "Correcciones propias (una por línea: original = corrección)", l_terminos_ej: "colour = color\nmr. = Mr.",
      plantilla_nombre: "Nombre de la plantilla", guardar_plantilla: "Guardar formato actual", aplicar: "Aplicar", plantilla_ok: "Plantilla guardada.", plantilla_aplicada: "Formato aplicado.", sin_plantillas: "Aún no guardas plantillas.",
      restablecer: "Volver al formato inicial", restablecer_conf: "Se perderán los ajustes de formato de este proyecto.",
      // vista
      armando: "Armando páginas…", cancelar_armado: "Cancelar", n_paginas: "{n} páginas", pagina_n: "Página", de: "de", ir_cap: "Ir al capítulo", zoom: "Tamaño", ajustar: "Ajustar al ancho", doble: "Páginas enfrentadas", una: "Una página",
      exportar: "Exportar", e_pdf: "PDF (imprimir)", e_docx: "Word (.docx)", e_json: "Proyecto (.json)", sin_texto: "Todavía no hay texto. Ve al editor y pega tu libro.", ir_editor: "Ir al editor",
      pdf_tit: "Guardar como PDF", pdf_pasos: ["En «Destino» elige «Guardar como PDF».", "En «Márgenes» elige «Ninguno».", "Escala: 100 %. Desactiva «Encabezados y pies de página» del navegador.", "Revisa que el tamaño de papel coincida: {t}."], pdf_abrir: "Abrir diálogo de impresión",
      docx_hecho: "Word descargado. Al abrirlo, acepta actualizar los campos para que se llene el índice.", docx_aviso_indice: "Abre en Word y actualiza este campo para ver el índice.", json_hecho: "Proyecto descargado.",
      anterior: "Anterior", siguiente: "Siguiente", vacia: "(en blanco)",
      // revisar
      revisar_tit: "Modo revisión", revisar_ayuda: "A la izquierda, el texto como lo pegaste; a la derecha, con el formato aplicado.", solo_cambios: "Mostrar solo párrafos con cambios",
      original: "Original", con_formato: "Con formato", cambiados: "{c} de {t} párrafos cambiaron.", mostrar_mas: "Mostrar más", todos_caps: "Todos los capítulos",
      // proyectos
      proyectos: "Mis proyectos", nuevo: "Nuevo proyecto", importar: "Importar proyecto (.json)", buscar_p: "Buscar por título o autoría", lista: "Lista", tablero: "Tablero",
      colecciones: "Colecciones", todas: "Todas", sin_coleccion: "Sin colección", coleccion: "Colección", abrir: "Abrir", duplicar: "Duplicar", copia_de: "Copia de {n}", actual: "Abierto",
      e_borrador: "Borrador", e_edicion: "En edición", e_listo: "Formato listo", e_final: "Finalizado", estado: "Estado",
      sin_titulo: "Sin título", eliminar_p: "Se borrará «{n}» con su texto, notas e historial.", seleccionados: "{n} seleccionados", exportar_zip: "Exportar seleccionados (.zip)", mover_a: "Mover a colección",
      zip_hecho: "ZIP descargado con Word y proyecto de cada libro.", importado: "Proyecto importado.", archivo_malo: "El archivo no es un proyecto de Maqueteo Pro.", mover_izq: "Mover a la columna anterior", mover_der: "Mover a la columna siguiente",
      // historial
      historial: "Historial de versiones", hist_ayuda: "Se guarda una versión cada 15 minutos de trabajo y cuando tú lo pides. Se conservan las 10 más recientes.",
      guardar_version: "Guardar versión ahora", version_ok: "Versión guardada.", buscar_h: "Buscar en las versiones (fecha o texto)", comparar: "Comparar con el actual", restaurar: "Restaurar",
      restaurar_conf: "El texto, los detalles y el formato volverán a esta versión. La versión actual se guarda antes en el historial.", restaurado: "Versión restaurada.",
      exportar_h: "Exportar historial (.json)", importar_h: "Importar historial (.json)", sin_versiones: "Aún no hay versiones guardadas.", auto: "automática", manual: "manual", sin_dif: "No hay diferencias.",
      dif_muchas: "Hay demasiados cambios para compararlos línea a línea. Se muestran las líneas que solo están en una de las dos versiones.", dif_tit: "Diferencias (− versión guardada, + texto actual)"
    },
    en: {
      n_editor: "Editor", n_vista: "Preview", n_revisar: "Review", n_proyectos: "Projects", n_historial: "History",
      lema: "Turn pasted text into a book ready to print and bind.",
      flujo1: "Paste text", flujo2: "Adjust details", flujo3: "Preview", flujo4: "Export",
      tab_texto: "Text", tab_detalles: "Details", tab_formato: "Format",
      instr: "Paste the text copied from its source platform here. Chapters are detected automatically.",
      instr2: "Pasting from a web page keeps italics and bold. You can also mark *italics* and **bold** by hand.",
      texto: "Book text", palabras: "Words", capitulos: "Chapters", paginas: "Pages", lectura: "Reading time", aprox: "approx.",
      min: "{m} min", hmin: "{h} h {m} min",
      limpiar: "Clear", limpiar_tit: "Clear everything?", limpiar_msg: "This will delete the text and the details. A copy is saved in History first.",
      notas_rapidas: "Quick notes", notas_ayuda: "Ideas, pending changes, which chapter you stopped at. Saved automatically.",
      pegado_formato: "Italics and bold were kept.", detectados: "Details detected: {l}.",
      privado_txt: "The text is processed on your device and is not sent to any server. Respect authors’ rights: print for personal use and ask for permission when needed.",
      sin_guardar: "● Not saved", atajos: "Shortcuts", atajos_lista: ["Ctrl + S: save a version to history", "Alt + E: editor", "Alt + P: preview", "Alt + R: review", "In preview: ← and → turn pages; Page Up and Page Down jump chapters", "Alt + D, F, C, T and ±: typeface, focus, contrast, theme and size"],
      d_titulo: "Title", d_subtitulo: "Subtitle (optional)", d_autor: "Author", d_anio: "Year", d_fandom: "Fandom", d_relaciones: "Relationships", d_personajes: "Characters",
      d_resumen: "Summary", d_enlace: "Original link", d_notasObra: "Work notes", d_cita: "Quote or dedication (own page)", d_maquetado: "Typeset by", d_encuadernado: "Printed and bound by", d_completado: "Year completed", d_clasificacion: "Rating", d_serie: "Series and part", d_idioma: "Book language", d_idioma_ayuda: "For “Contents”, “Notes” and other printed words.",
      completar: "Fill in what was detected", nada_detectado: "No new details detected.",
      g_pagina: "Page", g_texto: "Text", g_fuentes: "Typefaces", g_capital: "Drop cap", g_notas: "Author’s notes", g_sep: "Scene break", g_partes: "Parts of the book", g_limpieza: "Clean-up and corrections", g_plantillas: "Format templates",
      tamano: "Page size", personalizado: "Custom", ancho: "Width (mm)", alto: "Height (mm)", m_sup: "Top margin (mm)", m_inf: "Bottom margin (mm)", m_int: "Inner margin, spine (mm)", m_ext: "Outer margin (mm)",
      papel: "Paper (preview only)", blanco: "White", crema: "Cream", multiplo: "Pad with blank pages up to a multiple of", ninguno: "Do not pad", multiplo_ayuda: "Useful for signatures. To arrange pages by sheet use ImpoSimple.",
      cuerpo: "Font size (pt)", interlinea: "Line spacing", sangria: "First-line indent (mm)", justificar: "Justified text", guiones: "Hyphenate words at line ends",
      f_cuerpo: "Body text", f_titulos: "Title pages", f_capitulos: "Chapter titles", f_notas: "Notes", f_folio: "Running heads and numbers", f_capital: "Drop cap",
      muestra: "The quick brown fox jumps over the lazy dog. Right? 1234",
      subir_fuente: "Upload typeface (.ttf, .otf, .woff)", fuente_subida: "Typeface added: {n}.", fuente_grande: "The file is larger than 5 MB.", fuente_mala: "The typeface could not be read.",
      fuente_docx: "In Word, uploaded typefaces only show if they are installed on that computer.",
      capital: "Use a drop cap at the start of each chapter", cap_lineas: "Height in lines", cap_sep: "Gap from the text (mm)",
      notas_pos: "Where they go", notas_cap: "At the start and end of each chapter", notas_ap: "Together in an appendix at the end", notas_omitir: "Leave them out", notas_final: "All at the end of each chapter", notas_pie: "As footnotes", notas_pie_ayuda: "The summary and opening notes go at the foot of the chapter’s first page; end notes at the foot of the page with the last paragraph. In Word they are real footnotes. If a note does not fit on the page, it is printed at the start or end of the chapter.", img_tit: "Images", img_ayuda: "Adding an image writes a line like [image: abc12] where the cursor is. To move it, cut and paste that line. Images stay on this device only.", img_agregar: "Add image", img_titulo: "Title (shown below the image and in the list of figures)", img_desc: "Description for screen readers", img_ancho: "Width (% of the text block)", img_insertar: "Insert again at the cursor", img_borrar_conf: "Remove this image? Its lines in the text are deleted too.", img_sin_uso: "Not in the text", img_nueva: "Image added to the text.", p_indiceImg: "List of figures (only images with a title)",
      estilo_a: "Style A: subtle (italic, centred, dotted lines)", estilo_b: "Style B: grey box with label",
      sep_tipo: "Ornament", sep_rombos: "Diamonds", sep_filete: "Flourish", sep_estrellas: "Drawn asterisks", sep_hoja: "Leaf", sep_asteriscos: "* * * (text)", sep_imagen: "My own image", sep_tres: "*** (text)", g_estilo: "Book style", estilo_moderno: "Modern", estilo_moderno_d: "The usual one: ornaments, contents, running heads with title and author.", estilo_clasico: "Classic bookbinding", estilo_clasico_d: "Bold chapter headings, publication page, quote, notes at the end in an appendix with Roman numerals, no running heads. Margins for sewing.", estilo_aplicado: "Classic style applied. You can go back to modern at any time.", estilo_vuelto: "Back to the modern style.",
      sep_subir: "Upload image", sep_orient: "Image orientation", horizontal: "Horizontal", vertical: "Vertical", sep_tam: "Long side size (mm)", sep_ayuda: "Proportions are kept. The text leaves a blank line before and after.",
      p_cortesia: "Blank flyleaf at the start", p_media: "Half title (title only)", p_portada: "Full title page (title, author, year)", p_interior: "Details page (fandom, relationships, summary, link)",
      p_indice: "Table of contents", p_apendice: "Notes appendix (if notes go at the end)", p_cortesiaFinal: "Blank flyleaf at the end", cap_impar: "Each chapter starts on an odd (right-hand) page",
      folio: "Running heads: author on even pages, title on odd pages", numeros: "Page number", centro: "Centred", exterior: "Outer corner",
      l_limpiar: "Remove platform text (buttons, notices, statistics)", l_tipo: "Typography: curly quotes, dashes, ellipses", l_hp: "Fix capitalisation of Harry Potter terms (English)",
      l_terminos: "My own corrections (one per line: original = correction)", l_terminos_ej: "colour = color\nmr. = Mr.",
      plantilla_nombre: "Template name", guardar_plantilla: "Save current format", aplicar: "Apply", plantilla_ok: "Template saved.", plantilla_aplicada: "Format applied.", sin_plantillas: "No templates saved yet.",
      restablecer: "Reset to the initial format", restablecer_conf: "This project’s format settings will be lost.",
      armando: "Laying out pages…", cancelar_armado: "Cancel", n_paginas: "{n} pages", pagina_n: "Page", de: "of", ir_cap: "Go to chapter", zoom: "Size", ajustar: "Fit to width", doble: "Facing pages", una: "Single page",
      exportar: "Export", e_pdf: "PDF (print)", e_docx: "Word (.docx)", e_json: "Project (.json)", sin_texto: "There is no text yet. Go to the editor and paste your book.", ir_editor: "Go to the editor",
      pdf_tit: "Save as PDF", pdf_pasos: ["Under “Destination” choose “Save as PDF”.", "Under “Margins” choose “None”.", "Scale: 100 %. Turn off the browser’s “Headers and footers”.", "Check that the paper size matches: {t}."], pdf_abrir: "Open the print dialog",
      docx_hecho: "Word file downloaded. When opening it, accept updating fields so the contents list fills in.", docx_aviso_indice: "Open in Word and update this field to see the contents.", json_hecho: "Project downloaded.",
      anterior: "Previous", siguiente: "Next", vacia: "(blank)",
      revisar_tit: "Review mode", revisar_ayuda: "On the left, the text as you pasted it; on the right, with formatting applied.", solo_cambios: "Show only changed paragraphs",
      original: "Original", con_formato: "Formatted", cambiados: "{c} of {t} paragraphs changed.", mostrar_mas: "Show more", todos_caps: "All chapters",
      proyectos: "My projects", nuevo: "New project", importar: "Import project (.json)", buscar_p: "Search by title or author", lista: "List", tablero: "Board",
      colecciones: "Collections", todas: "All", sin_coleccion: "No collection", coleccion: "Collection", abrir: "Open", duplicar: "Duplicate", copia_de: "Copy of {n}", actual: "Open now",
      e_borrador: "Draft", e_edicion: "Editing", e_listo: "Format ready", e_final: "Finished", estado: "Status",
      sin_titulo: "Untitled", eliminar_p: "“{n}” will be deleted with its text, notes and history.", seleccionados: "{n} selected", exportar_zip: "Export selected (.zip)", mover_a: "Move to collection",
      zip_hecho: "ZIP downloaded with the Word file and project of each book.", importado: "Project imported.", archivo_malo: "This file is not a Maqueteo Pro project.", mover_izq: "Move to previous column", mover_der: "Move to next column",
      historial: "Version history", hist_ayuda: "A version is saved every 15 minutes of work and whenever you ask. The 10 most recent are kept.",
      guardar_version: "Save version now", version_ok: "Version saved.", buscar_h: "Search versions (date or text)", comparar: "Compare with current", restaurar: "Restore",
      restaurar_conf: "Text, details and format will go back to this version. The current version is saved to history first.", restaurado: "Version restored.",
      exportar_h: "Export history (.json)", importar_h: "Import history (.json)", sin_versiones: "No saved versions yet.", auto: "automatic", manual: "manual", sin_dif: "No differences.",
      dif_muchas: "There are too many changes to compare line by line. Showing lines that exist in only one of the two versions.", dif_tit: "Differences (− saved version, + current text)"
    },
    pt: {
      n_editor: "Editor", n_vista: "Prévia", n_revisar: "Revisar", n_proyectos: "Projetos", n_historial: "Histórico",
      lema: "Transforme um texto colado em um livro pronto para imprimir e encadernar.",
      flujo1: "Colar texto", flujo2: "Ajustar detalhes", flujo3: "Pré-visualizar", flujo4: "Exportar",
      tab_texto: "Texto", tab_detalles: "Detalhes", tab_formato: "Formato",
      instr: "Cole aqui o texto copiado da plataforma de origem. Os capítulos são detectados automaticamente.",
      instr2: "Ao colar de uma página web, itálicos e negritos são mantidos. Você também pode marcar *itálico* e **negrito** à mão.",
      texto: "Texto do livro", palabras: "Palavras", capitulos: "Capítulos", paginas: "Páginas", lectura: "Leitura", aprox: "aprox.",
      min: "{m} min", hmin: "{h} h {m} min",
      limpiar: "Limpar", limpiar_tit: "Limpar tudo?", limpiar_msg: "Isto apagará o texto e os detalhes. Antes, uma cópia é salva no Histórico.",
      notas_rapidas: "Notas rápidas", notas_ayuda: "Ideias, mudanças pendentes, em que capítulo parou. Salvas automaticamente.",
      pegado_formato: "Itálicos e negritos foram mantidos.", detectados: "Detalhes detectados: {l}.",
      privado_txt: "O texto é processado no seu aparelho e não é enviado a nenhum servidor. Respeite os direitos de autoria: imprima para uso pessoal e peça permissão quando for o caso.",
      sin_guardar: "● Não salvo", atajos: "Atalhos", atajos_lista: ["Ctrl + S: salvar uma versão no histórico", "Alt + E: editor", "Alt + P: prévia", "Alt + R: revisar", "Na prévia: ← e → mudam de página; Page Up e Page Down, de capítulo", "Alt + D, F, C, T e ±: letra, foco, contraste, tema e tamanho"],
      d_titulo: "Título", d_subtitulo: "Subtítulo (opcional)", d_autor: "Autor ou autora", d_anio: "Ano", d_fandom: "Fandom", d_relaciones: "Relacionamentos", d_personajes: "Personagens",
      d_resumen: "Resumo", d_enlace: "Link original", d_notasObra: "Notas da obra", d_cita: "Citação ou dedicatória (página própria)", d_maquetado: "Diagramado por", d_encuadernado: "Impresso e encadernado por", d_completado: "Ano de conclusão", d_clasificacion: "Classificação", d_serie: "Série e parte", d_idioma: "Idioma do livro", d_idioma_ayuda: "Para «Sumário», «Notas» e outras palavras impressas.",
      completar: "Completar com o detectado", nada_detectado: "Nenhum detalhe novo detectado.",
      g_pagina: "Página", g_texto: "Texto", g_fuentes: "Tipografias", g_capital: "Letra capitular", g_notas: "Notas do autor", g_sep: "Separador de cenas", g_partes: "Partes do livro", g_limpieza: "Limpeza e correções", g_plantillas: "Modelos de formato",
      tamano: "Tamanho da página", personalizado: "Personalizado", ancho: "Largura (mm)", alto: "Altura (mm)", m_sup: "Margem superior (mm)", m_inf: "Margem inferior (mm)", m_int: "Margem interna, lombada (mm)", m_ext: "Margem externa (mm)",
      papel: "Papel (só na prévia)", blanco: "Branco", crema: "Creme", multiplo: "Completar com páginas em branco até um múltiplo de", ninguno: "Não completar", multiplo_ayuda: "Útil para montar cadernos. Para ordenar as páginas por folha use o ImpoSimple.",
      cuerpo: "Tamanho da letra (pt)", interlinea: "Entrelinha", sangria: "Recuo da primeira linha (mm)", justificar: "Texto justificado", guiones: "Hifenizar palavras no fim da linha",
      f_cuerpo: "Corpo do texto", f_titulos: "Folhas de rosto", f_capitulos: "Títulos de capítulo", f_notas: "Notas", f_folio: "Cabeçalhos e números", f_capital: "Letra capitular",
      muestra: "A raposa marrom salta sobre o cão preguiçoso. Certo? 1234",
      subir_fuente: "Enviar tipografia (.ttf, .otf, .woff)", fuente_subida: "Tipografia adicionada: {n}.", fuente_grande: "O arquivo tem mais de 5 MB.", fuente_mala: "Não foi possível ler a tipografia.",
      fuente_docx: "No Word, as tipografias enviadas só aparecem se estiverem instaladas nesse computador.",
      capital: "Usar letra capitular no início de cada capítulo", cap_lineas: "Altura em linhas", cap_sep: "Distância do texto (mm)",
      notas_pos: "Onde ficam", notas_cap: "No início e no fim de cada capítulo", notas_ap: "Juntas em um apêndice no final", notas_omitir: "Não incluir", notas_final: "Todas no fim de cada capítulo", notas_pie: "Como notas de rodapé", notas_pie_ayuda: "O resumo e as notas iniciais vão no rodapé da primeira página do capítulo; as notas finais, no rodapé da página do último parágrafo. No Word são notas de rodapé reais. Se uma nota não couber na página, ela é impressa no início ou no fim do capítulo.", img_tit: "Imagens", img_ayuda: "Ao adicionar uma imagem, uma linha como [imagem: abc12] é escrita onde está o cursor. Para movê-la, recorte e cole essa linha. As imagens ficam só neste dispositivo.", img_agregar: "Adicionar imagem", img_titulo: "Título (aparece abaixo da imagem e na lista de figuras)", img_desc: "Descrição para leitores de tela", img_ancho: "Largura (% da mancha de texto)", img_insertar: "Inserir de novo no cursor", img_borrar_conf: "Remover esta imagem? As linhas dela no texto também são apagadas.", img_sin_uso: "Não está no texto", img_nueva: "Imagem adicionada ao texto.", p_indiceImg: "Lista de figuras (só imagens com título)",
      estilo_a: "Estilo A: discreto (itálico, centralizado, linhas pontilhadas)", estilo_b: "Estilo B: caixa cinza com rótulo",
      sep_tipo: "Ornamento", sep_rombos: "Losangos", sep_filete: "Filete", sep_estrellas: "Asteriscos desenhados", sep_hoja: "Folha", sep_asteriscos: "* * * (texto)", sep_imagen: "Imagem própria", sep_tres: "*** (texto)", g_estilo: "Estilo do livro", estilo_moderno: "Moderno", estilo_moderno_d: "O de sempre: ornamentos, sumário, cabeçalhos com título e autoria.", estilo_clasico: "Clássico de encadernação", estilo_clasico_d: "Capítulos em negrito, página de publicação, citação, notas no fim em um apêndice com números romanos, sem cabeçalhos. Margens para costura.", estilo_aplicado: "Estilo clássico aplicado. Você pode voltar ao moderno quando quiser.", estilo_vuelto: "Você voltou ao estilo moderno.",
      sep_subir: "Enviar imagem", sep_orient: "Orientação da imagem", horizontal: "Horizontal", vertical: "Vertical", sep_tam: "Tamanho do lado maior (mm)", sep_ayuda: "A proporção é mantida. O texto deixa uma linha em branco antes e depois.",
      p_cortesia: "Folha de guarda (em branco) no início", p_media: "Falsa folha de rosto (só título)", p_portada: "Folha de rosto completa (título, autoria, ano)", p_interior: "Página de detalhes (fandom, relacionamentos, resumo, link)",
      p_indice: "Sumário", p_apendice: "Apêndice de notas (se as notas forem para o final)", p_cortesiaFinal: "Folha em branco no final", cap_impar: "Cada capítulo começa em página ímpar (direita)",
      folio: "Cabeçalhos: autoria nas páginas pares, título nas ímpares", numeros: "Número de página", centro: "Ao centro", exterior: "No canto externo",
      l_limpiar: "Remover textos da plataforma (botões, avisos, estatísticas)", l_tipo: "Tipografia: aspas curvas, travessões, reticências", l_hp: "Corrigir maiúsculas de termos de Harry Potter (em inglês)",
      l_terminos: "Correções próprias (uma por linha: original = correção)", l_terminos_ej: "colour = color\nmr. = Mr.",
      plantilla_nombre: "Nome do modelo", guardar_plantilla: "Salvar formato atual", aplicar: "Aplicar", plantilla_ok: "Modelo salvo.", plantilla_aplicada: "Formato aplicado.", sin_plantillas: "Você ainda não salvou modelos.",
      restablecer: "Voltar ao formato inicial", restablecer_conf: "Os ajustes de formato deste projeto serão perdidos.",
      armando: "Montando páginas…", cancelar_armado: "Cancelar", n_paginas: "{n} páginas", pagina_n: "Página", de: "de", ir_cap: "Ir ao capítulo", zoom: "Tamanho", ajustar: "Ajustar à largura", doble: "Páginas espelhadas", una: "Uma página",
      exportar: "Exportar", e_pdf: "PDF (imprimir)", e_docx: "Word (.docx)", e_json: "Projeto (.json)", sin_texto: "Ainda não há texto. Vá ao editor e cole seu livro.", ir_editor: "Ir ao editor",
      pdf_tit: "Salvar como PDF", pdf_pasos: ["Em «Destino» escolha «Salvar como PDF».", "Em «Margens» escolha «Nenhuma».", "Escala: 100 %. Desative «Cabeçalhos e rodapés» do navegador.", "Confira se o tamanho do papel coincide: {t}."], pdf_abrir: "Abrir a janela de impressão",
      docx_hecho: "Word baixado. Ao abrir, aceite atualizar os campos para preencher o sumário.", docx_aviso_indice: "Abra no Word e atualize este campo para ver o sumário.", json_hecho: "Projeto baixado.",
      anterior: "Anterior", siguiente: "Próxima", vacia: "(em branco)",
      revisar_tit: "Modo revisão", revisar_ayuda: "À esquerda, o texto como você colou; à direita, com o formato aplicado.", solo_cambios: "Mostrar só parágrafos com mudanças",
      original: "Original", con_formato: "Com formato", cambiados: "{c} de {t} parágrafos mudaram.", mostrar_mas: "Mostrar mais", todos_caps: "Todos os capítulos",
      proyectos: "Meus projetos", nuevo: "Novo projeto", importar: "Importar projeto (.json)", buscar_p: "Buscar por título ou autoria", lista: "Lista", tablero: "Quadro",
      colecciones: "Coleções", todas: "Todas", sin_coleccion: "Sem coleção", coleccion: "Coleção", abrir: "Abrir", duplicar: "Duplicar", copia_de: "Cópia de {n}", actual: "Aberto",
      e_borrador: "Rascunho", e_edicion: "Em edição", e_listo: "Formato pronto", e_final: "Concluído", estado: "Estado",
      sin_titulo: "Sem título", eliminar_p: "«{n}» será apagado com seu texto, notas e histórico.", seleccionados: "{n} selecionados", exportar_zip: "Exportar selecionados (.zip)", mover_a: "Mover para coleção",
      zip_hecho: "ZIP baixado com o Word e o projeto de cada livro.", importado: "Projeto importado.", archivo_malo: "O arquivo não é um projeto do Maqueteo Pro.", mover_izq: "Mover para a coluna anterior", mover_der: "Mover para a próxima coluna",
      historial: "Histórico de versões", hist_ayuda: "Uma versão é salva a cada 15 minutos de trabalho e quando você pede. As 10 mais recentes são mantidas.",
      guardar_version: "Salvar versão agora", version_ok: "Versão salva.", buscar_h: "Buscar nas versões (data ou texto)", comparar: "Comparar com o atual", restaurar: "Restaurar",
      restaurar_conf: "Texto, detalhes e formato voltarão a esta versão. A versão atual é salva antes no histórico.", restaurado: "Versão restaurada.",
      exportar_h: "Exportar histórico (.json)", importar_h: "Importar histórico (.json)", sin_versiones: "Ainda não há versões salvas.", auto: "automática", manual: "manual", sin_dif: "Não há diferenças.",
      dif_muchas: "Há mudanças demais para comparar linha a linha. Mostram-se as linhas que existem em só uma das versões.", dif_tit: "Diferenças (− versão salva, + texto atual)"
    }
  };


  const TXD = {
    es: { n_descargar: "Descargar", glo_tipografia: "Puedes subir fuentes compradas: quedan solo en tu dispositivo.", d_ayuda: "Elige cómo quieres el libro. Todo se arma en tu dispositivo, sin internet.",
      dg_imprimir: "Para imprimir", dg_leer: "Para leer en pantalla", dg_respaldo: "Para guardar o mover el proyecto",
      fx_pdf: "PDF del libro", fx_pdf_d: "Página por página, igual que la vista previa. Para imprimir en casa o en una imprenta.",
      fx_impo: "PDF con imposición", fx_impo_d: "Páginas ordenadas en pliegos para doblar y coser a mano. Se descarga por cuadernillo.",
      fx_docx: "Word (.docx)", fx_docx_d: "Para seguir editando en Word, LibreOffice o Google Docs.",
      fx_epub: "EPUB", fx_epub_d: "Libro electrónico estándar: el texto se adapta a la pantalla. Se abre en Apple Books, Google Play Libros, Kobo, Calibre y Thorium. Kindle lo acepta con «Send to Kindle».",
      fx_html: "Página web (.html)", fx_html_d: "Un solo archivo que se abre en cualquier navegador, sin internet. Cambia a modo oscuro si tu equipo lo usa.",
      fx_txt: "Texto (.txt)", fx_txt_d: "Solo el texto, sin formato. Sirve en cualquier equipo y en lectores de voz.",
      fx_md: "Markdown (.md)", fx_md_d: "Texto con marcas simples para cursivas y títulos. Útil en Obsidian u otras apps de notas.",
      fx_json: "Proyecto (.json)", fx_json_d: "Copia completa del proyecto para abrirlo en Maqueteo Pro en otro equipo.",
      fx_nota: "Los formatos de pantalla no llevan tus tipografías subidas: usan la letra del lector. Respeta los derechos de autoría y comparte solo con permiso.",
      fx_hecho: "Archivo descargado.", ir: "Abrir",
      subir_fic: "Subir archivo", subir_ayuda: "También puedes subir la fic descargada: EPUB, PDF, HTML, MOBI, AZW3 o texto.", leyendo: "Leyendo el archivo…",
      subir_reemplazar_tit: "¿Reemplazar el texto?", subir_reemplazar: "El texto actual se cambiará por el del archivo. Antes se guarda una copia en el Historial.", reemplazar: "Reemplazar",
      subir_ok: "Archivo leído: {c} capítulo(s), {p} palabras.", subir_tit: "Archivo leído",
      av_pdf: "El PDF solo trae el texto de cada página. Revisa en «Revisar» los capítulos, las notas y los párrafos: a veces un párrafo queda partido o unido con otro. Las cursivas se conservan si el PDF usa letra cursiva. No se traen las imágenes ni los separadores de escena dibujados como línea. Si tienes la fic en EPUB o HTML, el resultado es más fiel.",
      av_mobi: "Del MOBI y AZW3 se traen el texto, las cursivas y las imágenes. Revisa los capítulos en «Revisar».",
      err_drm: "El archivo tiene protección (DRM) y no se puede leer.", err_huff: "Este MOBI usa una compresión que la app no lee. Descarga la fic en EPUB o AZW3.", err_leer: "No se pudo leer el archivo. Prueba con EPUB o HTML.", err_navegador: "Tu navegador no puede abrir archivos comprimidos. Actualízalo o usa HTML." },
    en: { n_descargar: "Download", glo_tipografia: "You can upload purchased fonts: they stay only on your device.", d_ayuda: "Choose how you want the book. Everything is built on your device, offline.",
      dg_imprimir: "To print", dg_leer: "To read on screen", dg_respaldo: "To keep or move the project",
      fx_pdf: "Book PDF", fx_pdf_d: "Page by page, as in the preview. To print at home or at a print shop.",
      fx_impo: "Imposed PDF", fx_impo_d: "Pages arranged on sheets to fold and sew by hand. Downloaded per signature.",
      fx_docx: "Word (.docx)", fx_docx_d: "To keep editing in Word, LibreOffice or Google Docs.",
      fx_epub: "EPUB", fx_epub_d: "Standard e-book: the text reflows to the screen. Opens in Apple Books, Google Play Books, Kobo, Calibre and Thorium. Kindle accepts it via “Send to Kindle”.",
      fx_html: "Web page (.html)", fx_html_d: "One file that opens in any browser, offline. Switches to dark mode if your device uses it.",
      fx_txt: "Text (.txt)", fx_txt_d: "Just the text, no formatting. Works on any device and with text-to-speech.",
      fx_md: "Markdown (.md)", fx_md_d: "Text with simple marks for italics and headings. Useful in Obsidian or other note apps.",
      fx_json: "Project (.json)", fx_json_d: "Full copy of the project to open in Maqueteo Pro on another device.",
      fx_nota: "Screen formats do not carry your uploaded typefaces: they use the reader’s font. Respect authors’ rights and share only with permission.",
      fx_hecho: "File downloaded.", ir: "Open",
      subir_fic: "Upload file", subir_ayuda: "You can also upload the downloaded fic: EPUB, PDF, HTML, MOBI, AZW3 or text.", leyendo: "Reading the file…",
      subir_reemplazar_tit: "Replace the text?", subir_reemplazar: "The current text will be replaced by the file’s. A copy is saved in History first.", reemplazar: "Replace",
      subir_ok: "File read: {c} chapter(s), {p} words.", subir_tit: "File read",
      av_pdf: "A PDF only carries the text of each page. Check chapters, notes and paragraphs in “Review”: sometimes a paragraph is split or merged with another. Italics are kept if the PDF uses an italic font. Images and scene breaks drawn as lines are not brought in. If you have the fic as EPUB or HTML, the result is more faithful.",
      av_mobi: "From MOBI and AZW3 the text, italics and images are brought in. Check the chapters in “Review”.",
      err_drm: "The file is protected (DRM) and cannot be read.", err_huff: "This MOBI uses a compression the app cannot read. Download the fic as EPUB or AZW3.", err_leer: "The file could not be read. Try EPUB or HTML.", err_navegador: "Your browser cannot open compressed files. Update it or use HTML." },
    pt: { n_descargar: "Baixar", glo_tipografia: "Você pode enviar fontes compradas: ficam só no seu dispositivo.", d_ayuda: "Escolha como quer o livro. Tudo é montado no seu dispositivo, sem internet.",
      dg_imprimir: "Para imprimir", dg_leer: "Para ler na tela", dg_respaldo: "Para guardar ou levar o projeto",
      fx_pdf: "PDF do livro", fx_pdf_d: "Página por página, igual à prévia. Para imprimir em casa ou numa gráfica.",
      fx_impo: "PDF com imposição", fx_impo_d: "Páginas organizadas em folhas para dobrar e costurar à mão. Baixa por caderno.",
      fx_docx: "Word (.docx)", fx_docx_d: "Para continuar editando no Word, LibreOffice ou Google Docs.",
      fx_epub: "EPUB", fx_epub_d: "Livro digital padrão: o texto se ajusta à tela. Abre no Apple Books, Google Play Livros, Kobo, Calibre e Thorium. O Kindle aceita pelo «Send to Kindle».",
      fx_html: "Página web (.html)", fx_html_d: "Um só arquivo que abre em qualquer navegador, sem internet. Muda para o modo escuro se o aparelho usar.",
      fx_txt: "Texto (.txt)", fx_txt_d: "Só o texto, sem formatação. Funciona em qualquer aparelho e com leitura em voz alta.",
      fx_md: "Markdown (.md)", fx_md_d: "Texto com marcas simples para itálico e títulos. Útil no Obsidian ou outros apps de notas.",
      fx_json: "Projeto (.json)", fx_json_d: "Cópia completa do projeto para abrir no Maqueteo Pro em outro aparelho.",
      fx_nota: "Os formatos de tela não levam suas fontes enviadas: usam a letra do leitor. Respeite os direitos autorais e compartilhe só com permissão.",
      fx_hecho: "Arquivo baixado.", ir: "Abrir",
      subir_fic: "Enviar arquivo", subir_ayuda: "Você também pode enviar a fic baixada: EPUB, PDF, HTML, MOBI, AZW3 ou texto.", leyendo: "Lendo o arquivo…",
      subir_reemplazar_tit: "Substituir o texto?", subir_reemplazar: "O texto atual será trocado pelo do arquivo. Antes, uma cópia é salva no Histórico.", reemplazar: "Substituir",
      subir_ok: "Arquivo lido: {c} capítulo(s), {p} palavras.", subir_tit: "Arquivo lido",
      av_pdf: "O PDF traz só o texto de cada página. Confira em «Revisar» os capítulos, as notas e os parágrafos: às vezes um parágrafo fica partido ou junto com outro. O itálico se mantém se o PDF usar fonte itálica. Não vêm as imagens nem os separadores de cena desenhados como linha. Se tiver a fic em EPUB ou HTML, o resultado é mais fiel.",
      av_mobi: "Do MOBI e AZW3 vêm o texto, o itálico e as imagens. Confira os capítulos em «Revisar».",
      err_drm: "O arquivo tem proteção (DRM) e não pode ser lido.", err_huff: "Este MOBI usa uma compressão que o app não lê. Baixe a fic em EPUB ou AZW3.", err_leer: "Não foi possível ler o arquivo. Tente EPUB ou HTML.", err_navegador: "Seu navegador não abre arquivos compactados. Atualize-o ou use HTML." }
  };
  Object.keys(TX).forEach(l => Object.assign(TX[l], (window.MQImponer || { TXI: {} }).TXI[l] || {}, TXD[l]));
  /* ---------- Datos ---------- */
  const ESTADOS = ["borrador", "edicion", "listo", "final"];
  const clon = o => JSON.parse(JSON.stringify(o));
  const lista = () => K.get("proyectos", []);
  const entrada = id => lista().find(p => p.id === id);
  const datos = id => K.get("p:" + id, null);
  let P = null, idActual = null; // proyecto abierto (datos completos)

  function nuevoDatos() { return { texto: "", meta: {}, formato: clon(MQ.FORMATO_BASE), notas: "", imagenes: {}, vista: false, exportado: false }; }
  async function crearProyecto(nombre, d) {
    const id = "m_" + K.uid();
    const e = { id, nombre: nombre || t("sin_titulo"), estado: "borrador", coleccion: "", creado: Date.now(), modificado: Date.now(), palabras: 0, autor: "" };
    await K.set("proyectos", lista().concat(e));
    await K.set("p:" + id, d || nuevoDatos());
    return id;
  }
  async function abrir(id) {
    await guardarYa();
    const d = datos(id); if (!d) return;
    idActual = id; P = d; P.formato = Object.assign(clon(MQ.FORMATO_BASE), P.formato || {}); P.meta = P.meta || {}; P.imagenes = P.imagenes || {};
    await K.set("actual", id); cacheProc = null; cachePag = null;
  }
  async function asegurarActual() {
    if (P && idActual && entrada(idActual)) return;
    let id = K.get("actual", null);
    if (!id || !entrada(id)) id = lista().length ? lista()[lista().length - 1].id : await crearProyecto();
    idActual = null; P = null; await abrir(id);
  }
  async function actualizarEntrada(cambios) {
    const ls = lista().map(e => e.id === idActual ? Object.assign({}, e, cambios) : e);
    await K.set("proyectos", ls);
  }

  /* Guardado automático (1 s sin actividad) */
  let tGuardar = null, pendiente = false, ultimoTextoVersion = null;
  function marcarSinGuardar() { const el = document.getElementById("k-estado"); if (el) el.textContent = t("sin_guardar"); }
  function guardarPronto() { pendiente = true; marcarSinGuardar(); clearTimeout(tGuardar); tGuardar = setTimeout(guardarYa, 1000); }
  async function guardarYa() {
    clearTimeout(tGuardar); if (!pendiente || !P || !idActual) return; pendiente = false;
    await K.set("p:" + idActual, P);
    await actualizarEntrada({ modificado: Date.now(), nombre: P.meta.titulo || entrada(idActual).nombre, autor: P.meta.autor || "", palabras: contarPalabras(P.texto) });
    const h = K.get("hist:" + idActual, []), ult = h[h.length - 1];
    if (P.texto && (!ult || Date.now() - ult.fecha > 15 * 60000) && P.texto !== (ult && ult.texto)) await guardarVersion("auto", true);
  }
  async function guardarVersion(tipo, silencio) {
    if (!P) return;
    const h = K.get("hist:" + idActual, []).slice();
    h.push({ fecha: Date.now(), tipo, texto: P.texto, meta: clon(P.meta), formato: clon(P.formato), palabras: contarPalabras(P.texto) });
    while (h.length > 10) h.shift();
    await K.set("hist:" + idActual, h);
    if (!silencio) K.toast(t("version_ok"));
  }
  const contarPalabras = s => { let n = 0; const re = /\S+/g; while (re.exec(s || "")) n++; return n; };
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + ":" + s.length; }

  /* Procesamiento y armado con caché */
  let cacheProc = null, cachePag = null;
  function opcionesProc(f, revision) {
    return { limpiar: f.limpiar, tipografia: f.tipografia, terminos: (f.hp ? MQ.HP : []).concat(MQ.leerTerminos(f.terminos)), revision };
  }
  function procesado() {
    const f = P.formato, clave = hash(P.texto) + JSON.stringify([f.limpiar, f.tipografia, f.hp, f.terminos]);
    if (!cacheProc || cacheProc.clave !== clave) cacheProc = { clave, r: MQ.procesar(P.texto, opcionesProc(f, false)) };
    return cacheProc.r;
  }
  function metaFinal() { const d = procesado().meta, m = Object.assign({}, P.meta); ["titulo", "autor", "palabrasOrig", "visitas", "kudos"].forEach(k => { if (!m[k] && d[k]) m[k] = d[k]; }); return m; }
  function libro() { const r = procesado(); return { meta: metaFinal(), capitulos: r.capitulos, imagenes: P.imagenes || {} }; }
  const clavePag = () => cacheProc && (cacheProc.clave + JSON.stringify(P.meta) + JSON.stringify(P.formato) + JSON.stringify(Object.entries(P.imagenes || {}).map(([k, v]) => [k, v.titulo, v.desc, v.ancho, v.w, v.h])) + JSON.stringify(K.get("fuentes", []).map(x => x.id)));

  /* Tipografías subidas */
  async function registrarFuentes() {
    const fs = K.get("fuentes", []);
    MQ.setSubidas(fs.map(x => ({ id: x.id, nombre: x.nombre })));
    for (const x of fs) {
      if (registradas.has(x.id)) continue;
      try { const ff = new FontFace("mq-u-" + x.id, "url(" + x.data + ")"); await ff.load(); document.fonts.add(ff); registradas.add(x.id); } catch (e) { console.warn(e); }
    }
  }
  const registradas = new Set();

  /* ---------- Atajos propios ---------- */
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "s") { e.preventDefault(); if (P) { pendiente = true; guardarYa().then(() => guardarVersion("manual")); } return; }
    if (e.altKey && !e.ctrlKey) {
      const destino = { KeyE: "#/editor", KeyP: "#/vista", KeyR: "#/revisar" }[e.code];
      if (destino) { e.preventDefault(); location.hash = destino; }
    }
  });
  window.addEventListener("beforeunload", () => { if (pendiente && P) K.set("p:" + idActual, P); });

  /* ---------- Piezas de interfaz ---------- */
  const campoNum = (k, et, paso, min, max, ayuda) => '<div><label for="f-' + k + '">' + et + (ayuda ? '<span class="ayuda">' + ayuda + "</span>" : "") + '</label><input id="f-' + k + '" data-f="' + k + '" type="number" inputmode="decimal" step="' + (paso || 1) + '"' + (min != null ? ' min="' + min + '"' : "") + (max != null ? ' max="' + max + '"' : "") + ' value="' + P.formato[k] + '"></div>';
  const casilla = (k, et, rehacer) => '<label class="casilla"><input type="checkbox" data-f="' + k + '"' + (rehacer ? " data-re" : "") + (P.formato[k] ? " checked" : "") + "> " + et + "</label>";
  const selector = (k, et, ops, rehacer) => '<div><label for="f-' + k + '">' + et + '</label><select id="f-' + k + '" data-f="' + k + '"' + (rehacer ? " data-re" : "") + ">" + ops.map(([v, x]) => '<option value="' + v + '"' + (String(P.formato[k]) === String(v) ? " selected" : "") + ">" + esc(x) + "</option>").join("") + "</select></div>";
  const rejilla = h => '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:.2rem 1rem">' + h + "</div>";
  const grupo = (tit, h, abierto) => '<details class="tarjeta"' + (abierto ? " open" : "") + "><summary><b>" + tit + "</b></summary>" + h + "</details>";
  function tiempoLectura(p) { const m = Math.max(1, Math.round(p / 230)); return m < 60 ? t("min", { m }) : t("hmin", { h: Math.floor(m / 60), m: m % 60 }); }

  /* ---------- Editor ---------- */
  let pestana = "texto";
  function flujoHTML() {
    const hecho = [!!P.texto.trim(), !!(P.meta.titulo || P.meta.autor), !!P.vista, !!P.exportado];
    return '<ol class="mq-flujo" aria-label="' + esc(t("lema")) + '">' + [1, 2, 3, 4].map(i => '<li class="' + (hecho[i - 1] ? "hecho" : "") + '">' + t("flujo" + i) + "</li>").join("") + "</ol>";
  }
  function statsHTML() {
    const r = procesado(), clave = clavePag(), exacto = cachePag && cachePag.clave === clave;
    const pags = exacto ? cachePag.res.total : MQ.estimarPaginas(r.stats.palabras, P.formato);
    return '<span>' + t("palabras") + ": <b>" + r.stats.palabras.toLocaleString() + "</b></span><span>" + t("capitulos") + ": <b>" + r.stats.capitulos + "</b></span><span>" + t("paginas") + ": <b>" + (exacto ? "" : "≈ ") + pags + "</b>" + (exacto ? "" : ' <span class="suave">(' + t("aprox") + ")</span>") + "</span><span>" + t("lectura") + ": <b>" + tiempoLectura(r.stats.palabras) + "</b></span>";
  }
  function vEditor() {
    const e = entrada(idActual);
    const tabs = ["texto", "detalles", "formato"].map(k => '<button class="btn chico" role="tab" aria-selected="' + (pestana === k) + '" aria-pressed="' + (pestana === k) + '" data-tab="' + k + '">' + t("tab_" + k) + "</button>").join("");
    let cuerpo = "";
    if (pestana === "texto") cuerpo =
      '<section class="tarjeta"><label for="tx">' + t("texto") + '<span class="ayuda">' + t("instr") + " " + t("instr2") + " " + t("subir_ayuda") + '</span></label><textarea id="tx" class="mq-editor" spellcheck="false">' + esc(P.texto) + "</textarea>" +
      '<div class="mq-stats" id="stats" aria-live="polite">' + statsHTML() + '</div><p class="fila"><a class="btn primario" href="#/vista">' + ic("ojo") + t("n_vista") + '</a><button class="btn" id="subir-fic">' + ic("subir") + t("subir_fic") + '</button><button class="btn peligro" id="limpiar">' + ic("basura") + t("limpiar") + '</button><button class="btn" id="atajos">' + t("atajos") + "</button></p></section>" +
      imagenesHTML() +
      '<section class="tarjeta"><label for="notas">' + t("notas_rapidas") + '<span class="ayuda">' + t("notas_ayuda") + '</span></label><textarea id="notas" rows="4">' + esc(P.notas || "") + "</textarea></section>";
    else if (pestana === "detalles") {
      const c = (k, area) => '<div' + (area ? ' style="grid-column:1/-1"' : "") + '><label for="m-' + k + '">' + t("d_" + k) + "</label>" + (area ? '<textarea id="m-' + k + '" data-m="' + k + '" rows="4">' + esc(P.meta[k] || "") + "</textarea>" : '<input id="m-' + k + '" data-m="' + k + '" value="' + esc(P.meta[k] || "") + '">') + "</div>";
      cuerpo = '<section class="tarjeta">' + rejilla(c("titulo") + c("subtitulo") + c("autor") + c("anio") + c("fandom") + c("relaciones") + c("personajes") + c("enlace") + c("serie") + c("completado") + c("clasificacion") + c("maquetado") + c("encuadernado") + c("resumen", true) + c("notasObra", true) + c("cita", true) +
        '<div><label for="f-idiomaLibro">' + t("d_idioma") + '<span class="ayuda">' + t("d_idioma_ayuda") + '</span></label><select id="f-idiomaLibro" data-f="idiomaLibro">' + [["es", "Español"], ["en", "English"], ["pt", "Português"]].map(([v, n]) => '<option value="' + v + '"' + (P.formato.idiomaLibro === v ? " selected" : "") + ">" + n + "</option>").join("") + "</select></div>") +
        '<p style="margin-top:1rem"><button class="btn" id="completar">' + t("completar") + "</button></p></section>";
    } else cuerpo = formatoHTML();
    return {
      html: "<h1>" + esc(e ? e.nombre : t("sin_titulo")) + '</h1><p class="fila"><span class="chip">' + t("e_" + (e ? e.estado : "borrador")) + '</span><a href="#/proyectos">' + t("proyectos") + "</a></p>" +
        flujoHTML() + '<p class="nota ok k-ocultar-en-enfoque">' + ic("candado", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("privado_txt") + "</p>" +
        '<div class="filtros" role="tablist">' + tabs + '</div><div role="tabpanel">' + cuerpo + "</div>",
      montar(c) {
        c.querySelectorAll("[data-tab]").forEach(b => b.onclick = async () => { await guardarYa(); pestana = b.dataset.tab; K.render(); });
        const tx = c.querySelector("#tx");
        if (tx) {
          let tm = null;
          const refrescar = () => { clearTimeout(tm); tm = setTimeout(() => { const st = c.querySelector("#stats"); if (st) st.innerHTML = statsHTML(); autodetectar(); }, P.texto.length > 400000 ? 1500 : 600); };
          tx.addEventListener("input", () => { P.texto = tx.value; guardarPronto(); refrescar(); });
          tx.addEventListener("paste", ev => {
            const html = ev.clipboardData && ev.clipboardData.getData("text/html");
            if (!html || !/<(i|em|b|strong|p|br)[\s>]/i.test(html)) return;
            ev.preventDefault();
            const txt = MQ.htmlATexto(html);
            tx.setRangeText(txt, tx.selectionStart, tx.selectionEnd, "end");
            P.texto = tx.value; guardarPronto(); refrescar(); K.toast(t("pegado_formato"));
          });
          c.querySelector("#subir-fic").onclick = () => subirFic();
          c.querySelector("#limpiar").onclick = async () => {
            const ok = await K.dialogo({ titulo: t("limpiar_tit"), html: "<p>" + esc(t("limpiar_msg")) + "</p>", botones: [{ texto: t("cancelar"), valor: false }, { texto: t("limpiar"), valor: true, clase: "peligro lleno" }] });
            if (ok !== true) return;
            pendiente = true; await guardarYa(); if (P.texto) await guardarVersion("manual", true);
            P.texto = ""; P.meta = {}; P.vista = false; P.exportado = false; cacheProc = null; cachePag = null; pendiente = true; await guardarYa(); K.render();
          };
          c.querySelector("#atajos").onclick = () => K.dialogo({ titulo: t("atajos"), html: "<ul>" + t("atajos_lista").map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>", botones: [{ texto: t("cerrar"), clase: "primario" }] });
          const no = c.querySelector("#notas"); no.addEventListener("input", () => { P.notas = no.value; guardarPronto(); });
          montarImagenes(c, tx);
        }
        c.querySelectorAll("[data-m]").forEach(i => i.addEventListener("input", () => { P.meta[i.dataset.m] = i.value; guardarPronto(); if (i.dataset.m === "titulo") { const h1 = c.querySelector("h1"); if (h1) h1.textContent = i.value || t("sin_titulo"); } }));
        const comp = c.querySelector("#completar"); if (comp) comp.onclick = () => { const n = autodetectar(true); if (!n) K.toast(t("nada_detectado")); else K.render(); };
        montarFormato(c);
      }
    };
  }
  /* ---------- Subir la fic como archivo ---------- */
  async function subirFic() {
    const a = await K.leerArchivo(".epub,.pdf,.html,.htm,.xhtml,.mobi,.azw3,.azw,.prc,.txt,.md"); if (!a) return;
    if (P.texto.trim()) {
      const ok = await K.dialogo({ titulo: t("subir_reemplazar_tit"), html: "<p>" + esc(t("subir_reemplazar")) + "</p>", botones: [{ texto: t("cancelar"), valor: false }, { texto: t("reemplazar"), valor: true, clase: "primario" }] });
      if (ok !== true) return;
      pendiente = true; await guardarYa(); await guardarVersion("manual", true);
    }
    K.toast(t("leyendo"));
    const nuevas = {};
    const imagen = async (bytes) => { try { const im = await cargarImagenLibro(new Blob([bytes])), id = K.uid().slice(-6); nuevas[id] = Object.assign(im, { titulo: "", desc: "", ancho: 100 }); return id; } catch (e) { return null; } };
    let r;
    try { r = await MQ.abrirArchivo(a, imagen); }
    catch (e) { console.error(e); K.toast(t({ drm: "err_drm", huff: "err_huff", "sin-descompresion": "err_navegador" }[e.message] || "err_leer")); return; }
    const marca = { en: "image", pt: "imagem" }[K.lang] || "imagen";
    P.texto = r.texto.replace(/\[imagen: ([\w-]+)\]/g, "[" + marca + ": $1]");
    Object.assign(P.imagenes, nuevas);
    P.meta = {}; P.vista = false; P.exportado = false; cacheProc = null; cachePag = null;
    autodetectar(true);
    pendiente = true; await guardarYa(); K.render();
    const st = procesado().stats;
    const avisos = r.avisos.map(k => "<p>" + esc(t("av_" + k)) + "</p>").join("");
    if (avisos) K.dialogo({ titulo: t("subir_tit"), html: "<p><b>" + esc(t("subir_ok", { c: st.capitulos, p: st.palabras.toLocaleString() })) + "</b></p>" + avisos, botones: [{ texto: t("cerrar"), valor: true, clase: "primario" }] });
    else K.toast(t("subir_ok", { c: st.capitulos, p: st.palabras.toLocaleString() }));
  }

  /* ---------- Imágenes del libro ---------- */
  const MARCA_IMG = id => "[" + ({ en: "image", pt: "imagem" }[K.lang] || "imagen") + ": " + id + "]";
  const usadas = () => { const u = new Set(); (P.texto.match(/^\s*\[(?:imagen|image|imagem)\s*:\s*([\w-]+)\s*\]\s*$/gim) || []).forEach(l => u.add(l.replace(/^\s*\[[^:]+:\s*|\s*\]\s*$/g, ""))); return u; };
  function imagenesHTML() {
    const ims = Object.entries(P.imagenes || {}), u = usadas();
    return '<section class="tarjeta"><h2 class="h3">' + t("img_tit") + '</h2><p class="peq suave">' + t("img_ayuda") + '</p><p><button class="btn" id="img-agregar">' + ic("foto") + t("img_agregar") + "</button></p>" +
      ims.map(([id, im]) => '<div class="mq-img-fila" data-img="' + id + '"><img alt="" src="' + im.src + '"><div class="mq-img-datos"><code>' + esc(MARCA_IMG(id)) + "</code>" + (u.has(id) ? "" : ' <span class="chip">' + t("img_sin_uso") + "</span>") +
        '<label>' + t("img_titulo") + '<input data-img-k="titulo" value="' + esc(im.titulo || "") + '"></label><label>' + t("img_desc") + '<input data-img-k="desc" value="' + esc(im.desc || "") + '"></label>' +
        '<label>' + t("img_ancho") + '<input data-img-k="ancho" type="number" min="10" max="100" step="5" inputmode="numeric" value="' + (im.ancho || 100) + '" style="max-width:7rem"></label>' +
        '<p class="fila"><button class="btn chico" data-img-ins>' + t("img_insertar") + '</button><button class="btn chico icono peligro" data-img-del aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></p></div></div>").join("") + "</section>";
  }
  function insertarMarca(tx, id) {
    const a = tx.selectionStart, b = tx.selectionEnd, antes = tx.value.slice(0, a), despues = tx.value.slice(b);
    const pre = !antes || /\n\n$/.test(antes) ? "" : /\n$/.test(antes) ? "\n" : "\n\n", pos = /^\n\n/.test(despues) ? "" : /^\n/.test(despues) ? "\n" : "\n\n";
    tx.setRangeText(pre + MARCA_IMG(id) + pos, a, b, "end"); P.texto = tx.value; guardarPronto();
  }
  function cargarImagenLibro(archivo) {
    return new Promise((ok, mal) => {
      const url = URL.createObjectURL(archivo), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 2400 / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement("canvas");
        cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
        const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        ok({ src: cv.toDataURL("image/jpeg", 0.9), w: cv.width, h: cv.height });
      };
      img.onerror = () => { URL.revokeObjectURL(url); mal(new Error(t("foto_error"))); };
      img.src = url;
    });
  }
  function montarImagenes(c, tx) {
    const ag = c.querySelector("#img-agregar"); if (!ag) return;
    let pos = [tx.selectionStart, tx.selectionEnd]; tx.addEventListener("blur", () => { pos = [tx.selectionStart, tx.selectionEnd]; });
    ag.onclick = async () => {
      const a = await K.leerArchivo("image/*"); if (!a) return;
      try {
        const im = await cargarImagenLibro(a), id = K.uid().slice(-6);
        P.imagenes[id] = Object.assign(im, { titulo: a.name.replace(/\.[^.]+$/, ""), desc: "", ancho: 100 });
        tx.setSelectionRange(pos[0], pos[1]); insertarMarca(tx, id); await guardarYa(); K.toast(t("img_nueva")); K.render();
      } catch (e) { K.toast(t("foto_error")); }
    };
    c.querySelectorAll("[data-img]").forEach(fila => {
      const id = fila.dataset.img;
      fila.querySelectorAll("[data-img-k]").forEach(i => i.addEventListener("input", () => { const k = i.dataset.imgK; P.imagenes[id][k] = k === "ancho" ? Math.min(100, Math.max(10, parseFloat(i.value) || 100)) : i.value; guardarPronto(); }));
      fila.querySelector("[data-img-ins]").onclick = () => { tx.setSelectionRange(pos[0], pos[1]); insertarMarca(tx, id); K.render(); };
      fila.querySelector("[data-img-del]").onclick = async () => {
        if (!(await K.confirmar(t("img_borrar_conf"), { peligro: true, si: t("eliminar") }))) return;
        delete P.imagenes[id]; P.texto = P.texto.replace(new RegExp("^\\s*\\[(?:imagen|image|imagem)\\s*:\\s*" + id + "\\s*\\]\\s*$\\n?", "gim"), ""); await guardarYa(); K.render();
      };
    });
  }

  /* Rellena detalles vacíos con lo detectado en el texto */
  function autodetectar(forzado) {
    if (!P.texto.trim()) return 0;
    const d = procesado().meta, puestos = [];
    ["titulo", "autor", "anio", "fandom", "relaciones", "personajes", "resumen", "enlace", "notasObra", "serie", "completado", "clasificacion"].forEach(k => { if (d[k] && !P.meta[k]) { P.meta[k] = d[k]; puestos.push(t("d_" + k).toLowerCase()); } });
    if (puestos.length) { guardarPronto(); K.toast(t("detectados", { l: puestos.join(", ") })); }
    return puestos.length + (forzado ? 0 : 0);
  }

  /* ---------- Formato ---------- */
  function opsFuentes() {
    return Object.entries(MQ.FUENTES).map(([k, v]) => [k, v.nombre]).concat(K.get("fuentes", []).map(x => ["u:" + x.id, x.nombre + " ↑"]));
  }
  function formatoHTML() {
    const f = P.formato;
    const tam = Object.keys(MQ.TAMANOS).map(k => [k, k === "MediaCarta" ? "Media carta (139,7 × 215,9)" : k === "6x9" ? "6 × 9 in (152,4 × 228,6)" : k + " (" + MQ.TAMANOS[k].join(" × ") + ")"]).concat([["custom", t("personalizado")]]);
    const pagina = rejilla(selector("tamano", t("tamano"), tam, true) + (f.tamano === "custom" ? campoNum("ancho", t("ancho"), 0.1, 50, 400) + campoNum("alto", t("alto"), 0.1, 50, 500) : "") +
      campoNum("mSup", t("m_sup"), 0.1, 0, 60) + campoNum("mInf", t("m_inf"), 0.1, 0, 60) + campoNum("mInt", t("m_int") + glo("margenInt"), 0.1, 0, 60) + campoNum("mExt", t("m_ext") + glo("margenExt"), 0.1, 0, 60) +
      selector("papel", t("papel"), [["blanco", t("blanco")], ["crema", t("crema")]]) + selector("multiplo", t("multiplo"), [[0, t("ninguno")], [4, 4], [8, 8], [12, 12], [16, 16], [20, 20], [24, 24]])) + '<p class="peq suave">' + t("multiplo_ayuda") + "</p>";
    const texto = rejilla(campoNum("cuerpo", t("cuerpo"), 0.5, 8, 14) + campoNum("interlinea", t("interlinea") + glo("interlinea"), 0.05, 1, 2.5) + campoNum("sangria", t("sangria") + glo("sangria"), 0.1, 0, 20)) + casilla("justificar", t("justificar") + glo("justificar")) + casilla("guiones", t("guiones") + glo("guiones"));
    const fuentes = '<p class="peq">' + t("glo_tipografia") + glo("tipografia") + "</p>" + ["fCuerpo", "fTitulos", "fCapitulos", "fNotas", "fFolio", "fCapital"].map(k => selector(k, t("f_" + k.slice(1).toLowerCase()), opsFuentes(), true) + '<div class="mq-muestra" style="font-family:' + esc(MQ.fuente(f[k]).css) + '">' + esc(t("muestra")) + "</div>").join("") +
      '<p class="fila"><button class="btn" id="subir-fuente">' + ic("subir") + t("subir_fuente") + "</button></p>" +
      K.get("fuentes", []).map(x => '<p class="entre"><span>' + esc(x.nombre) + '</span><button class="btn chico icono" data-borrar-fuente="' + x.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></p>").join("") + '<p class="peq suave">' + t("fuente_docx") + "</p>";
    const capital = casilla("capital", t("capital") + glo("capital"), true) + (f.capital ? rejilla(campoNum("capLineas", t("cap_lineas"), 1, 2, 5) + campoNum("capSep", t("cap_sep"), 0.5, 0, 10)) : "");
    const notas = rejilla(selector("notas", t("notas_pos") + glo("notaPie"), [["capitulo", t("notas_cap")], ["final", t("notas_final")], ["pie", t("notas_pie")], ["apendice", t("notas_ap")], ["omitir", t("notas_omitir")]], true) +
      (f.notas === "capitulo" || f.notas === "final" ? selector("notasEstilo", "A / B", [["A", t("estilo_a")], ["B", t("estilo_b")]]) : "")) + (f.notas === "pie" ? '<p class="peq suave">' + t("notas_pie_ayuda") + "</p>" : "");
    const orn = ["rombos", "filete", "estrellas", "hoja", "asteriscos", "tres", "imagen"].map(k => '<button type="button" class="btn chico" data-sep="' + k + '" aria-pressed="' + (f.sep === k) + '">' +
      (MQ.ORNAMENTOS[k] ? '<img alt="" src="' + MQ.svgUrl(MQ.ORNAMENTOS[k]) + '">' : k === "imagen" && f.sepImagen ? '<img alt="" style="object-fit:contain" src="' + f.sepImagen + '">' : "") + t("sep_" + k) + "</button>").join("");
    const sep = '<span class="etiqueta">' + t("sep_tipo") + glo("separador") + '</span><div class="mq-orn">' + orn + "</div>" +
      (f.sep === "imagen" ? '<p><button class="btn" id="subir-sep">' + ic("foto") + t("sep_subir") + "</button></p>" : "") +
      (f.sep !== "asteriscos" && f.sep !== "tres" ? rejilla((f.sep === "imagen" ? selector("sepOrient", t("sep_orient"), [["h", t("horizontal")], ["v", t("vertical")]]) : "") + campoNum("sepTam", t("sep_tam"), 0.5, 2, 60)) : "") + '<p class="peq suave">' + t("sep_ayuda") + "</p>";
    const partes = ["cortesia", "mediaPortada", "portada", "interior", "indice", "indiceImg", "apendice", "cortesiaFinal"].map(k => casilla(k, t("p_" + (k === "mediaPortada" ? "media" : k)) + (k === "cortesia" ? glo("cortesia") : k === "mediaPortada" ? glo("anteportada") : k === "apendice" ? glo("apendice") : ""))).join("") +
      casilla("capImpar", t("cap_impar")) + casilla("folio", t("folio") + glo("cabecera")) + rejilla(selector("numeros", t("numeros"), [["centro", t("centro")], ["exterior", t("exterior")]]));
    const limpieza = casilla("limpiar", t("l_limpiar")) + casilla("tipografia", t("l_tipo")) + casilla("hp", t("l_hp")) +
      '<label for="f-terminos">' + t("l_terminos") + '</label><textarea id="f-terminos" data-f="terminos" rows="4" placeholder="' + esc(t("l_terminos_ej")) + '">' + esc(f.terminos || "") + "</textarea>";
    const pls = K.get("plantillas", []);
    const plantillas = '<div class="fila"><input id="pl-nombre" aria-label="' + t("plantilla_nombre") + '" placeholder="' + t("plantilla_nombre") + '" style="max-width:18rem"><button class="btn" id="pl-guardar">' + t("guardar_plantilla") + "</button></div>" +
      (pls.length ? pls.map(p => '<p class="entre"><span>' + esc(p.nombre) + '</span><span class="fila"><button class="btn chico" data-pl-aplicar="' + p.id + '">' + t("aplicar") + '</button><button class="btn chico icono" data-pl-borrar="' + p.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></span></p>").join("") : '<p class="suave">' + t("sin_plantillas") + "</p>") +
      '<p><button class="btn chico" id="restablecer">' + t("restablecer") + "</button></p>";
    const estilo = '<div class="mq-estilos">' + ["moderno", "clasico"].map(k => '<button type="button" class="btn mq-estilo" data-estilo="' + k + '" aria-pressed="' + ((f.estilo || "moderno") === k) + '"><b>' + t("estilo_" + k) + '</b><span class="peq">' + t("estilo_" + k + "_d") + "</span></button>").join("") + "</div>";
    const ab = abiertos;
    return '<form id="formato" onsubmit="return false">' + grupo(t("g_estilo"), estilo, ab.has(0)) + grupo(t("g_pagina"), pagina, ab.has(1)) + grupo(t("g_texto"), texto, ab.has(2)) + grupo(t("g_fuentes"), fuentes, ab.has(3)) + grupo(t("g_capital"), capital, ab.has(4)) +
      grupo(t("g_notas"), notas, ab.has(5)) + grupo(t("g_sep"), sep, ab.has(6)) + grupo(t("g_partes"), partes, ab.has(7)) + grupo(t("g_limpieza"), limpieza, ab.has(8)) + grupo(t("g_plantillas"), plantillas, ab.has(9)) + "</form>";
  }
  const abiertos = new Set([0]);
  function montarFormato(c) {
    const form = c.querySelector("#formato"); if (!form) return;
    form.querySelectorAll("details").forEach((d, i) => d.addEventListener("toggle", () => { if (d.open) abiertos.add(i); else abiertos.delete(i); }));
    const rehacer = () => { const y = window.scrollY; K.render(); window.scrollTo(0, y); };
    form.addEventListener("change", ev => {
      const i = ev.target, k = i.dataset.f; if (!k) return;
      let v = i.type === "checkbox" ? i.checked : i.type === "number" ? (parseFloat(i.value) || 0) : i.value;
      if (k === "multiplo") v = +v;
      P.formato[k] = v;
      if (k === "tamano" && MQ.TAMANOS[v]) { P.formato.ancho = MQ.TAMANOS[v][0]; P.formato.alto = MQ.TAMANOS[v][1]; }
      guardarPronto();
      if (i.hasAttribute("data-re") || k === "tamano") rehacer();
    });
    form.querySelectorAll("[data-estilo]").forEach(b => b.onclick = () => {
      const nuevo = b.dataset.estilo, f = P.formato; if ((f.estilo || "moderno") === nuevo) return;
      const claves = Object.keys(MQ.ESTILO_CLASICO);
      if (nuevo === "clasico") { f.previoModerno = {}; claves.forEach(k => f.previoModerno[k] = f[k]); Object.assign(f, MQ.ESTILO_CLASICO); }
      else { const pr = f.previoModerno || {}; claves.forEach(k => f[k] = k in pr ? pr[k] : MQ.FORMATO_BASE[k]); delete f.previoModerno; }
      f.estilo = nuevo; guardarPronto(); K.toast(t(nuevo === "clasico" ? "estilo_aplicado" : "estilo_vuelto")); rehacer();
    });
    form.querySelectorAll("[data-sep]").forEach(b => b.onclick = async () => { P.formato.sep = b.dataset.sep; if (b.dataset.sep === "imagen" && !P.formato.sepImagen) await subirSeparador(); guardarPronto(); rehacer(); });
    const ss = form.querySelector("#subir-sep"); if (ss) ss.onclick = async () => { await subirSeparador(); rehacer(); };
    form.querySelector("#subir-fuente").onclick = async () => {
      const a = await K.leerArchivo(".ttf,.otf,.woff,.woff2"); if (!a) return;
      if (a.size > 5 * 1024 * 1024) { K.toast(t("fuente_grande")); return; }
      const data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(a); });
      const id = K.uid(), nombre = a.name.replace(/\.(ttf|otf|woff2?)$/i, "");
      try { const ff = new FontFace("mq-u-" + id, "url(" + data + ")"); await ff.load(); document.fonts.add(ff); registradas.add(id); } catch (e) { K.toast(t("fuente_mala")); return; }
      await K.set("fuentes", K.get("fuentes", []).concat({ id, nombre, data })); await registrarFuentes(); K.toast(t("fuente_subida", { n: nombre })); rehacer();
    };
    form.querySelectorAll("[data-borrar-fuente]").forEach(b => b.onclick = async () => {
      if (!(await K.confirmar(t("eliminar") + "?", { peligro: true, si: t("eliminar") }))) return;
      const id = b.dataset.borrarFuente; await K.set("fuentes", K.get("fuentes", []).filter(x => x.id !== id));
      ["fCuerpo", "fTitulos", "fCapitulos", "fNotas", "fFolio", "fCapital"].forEach(k => { if (P.formato[k] === "u:" + id) P.formato[k] = "ebg"; });
      await registrarFuentes(); guardarPronto(); rehacer();
    });
    form.querySelector("#pl-guardar").onclick = async () => {
      const n = form.querySelector("#pl-nombre").value.trim(); if (!n) { form.querySelector("#pl-nombre").focus(); return; }
      await K.set("plantillas", K.get("plantillas", []).concat({ id: K.uid(), nombre: n, formato: clon(P.formato) })); K.toast(t("plantilla_ok")); rehacer();
    };
    form.querySelectorAll("[data-pl-aplicar]").forEach(b => b.onclick = () => { const p = K.get("plantillas", []).find(x => x.id === b.dataset.plAplicar); if (!p) return; P.formato = Object.assign(clon(MQ.FORMATO_BASE), clon(p.formato)); guardarPronto(); K.toast(t("plantilla_aplicada")); rehacer(); });
    form.querySelectorAll("[data-pl-borrar]").forEach(b => b.onclick = async () => { if (await K.confirmar(t("eliminar") + "?", { peligro: true, si: t("eliminar") })) { await K.set("plantillas", K.get("plantillas", []).filter(x => x.id !== b.dataset.plBorrar)); rehacer(); } });
    form.querySelector("#restablecer").onclick = async () => { if (await K.confirmar(t("restablecer_conf"), { peligro: true, si: t("restablecer") })) { P.formato = clon(MQ.FORMATO_BASE); guardarPronto(); rehacer(); } };
  }
  async function subirSeparador() {
    const a = await K.leerArchivo("image/*"); if (!a) return;
    try {
      const url = URL.createObjectURL(a); const img = await cargarImg(url); URL.revokeObjectURL(url);
      const max = 900, esc2 = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(img.naturalWidth * esc2)); cv.height = Math.max(1, Math.round(img.naturalHeight * esc2));
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      P.formato.sepImagen = cv.toDataURL("image/png"); P.formato.sep = "imagen";
      P.formato.sepOrient = img.naturalHeight > img.naturalWidth ? "v" : "h"; guardarPronto();
    } catch (e) { K.toast(t("foto_error")); }
  }
  const cargarImg = src => new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; });

  /* ---------- Diccionario de términos ---------- */
  const GL = () => (window.GLOSARIO || {})[K.lang] || (window.GLOSARIO || {}).es || {};
  function glo(k) { const e = GL()[k]; if (!e) return ""; return '<button type="button" class="mq-glo" data-glo="' + k + '" aria-label="' + esc(t("glosario_que", { t: e[0] })) + '" title="' + esc(e[0]) + '">ⓘ</button>'; }
  function verGlosario(k) {
    const g = GL();
    if (k && g[k]) return K.dialogo({ titulo: g[k][0], html: "<p>" + esc(g[k][1]) + '</p><p><button type="button" class="btn chico" data-glo-todo>' + t("glosario_tit") + "</button></p>", botones: [{ texto: t("cerrar"), valor: true, clase: "primario" }] });
    const items = Object.values(g).sort((a, b) => a[0].localeCompare(b[0], K.lang));
    return K.dialogo({ titulo: t("glosario_tit"), html: '<dl class="mq-gl-lista">' + items.map(([a, b]) => "<dt>" + esc(a) + "</dt><dd>" + esc(b) + "</dd>").join("") + "</dl>", botones: [{ texto: t("cerrar"), valor: true, clase: "primario" }] });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-glo],[data-glo-todo]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.hasAttribute("data-glo-todo")) { const d = b.closest("dialog"); if (d) d.close(); setTimeout(() => verGlosario(), 50); } else verGlosario(b.dataset.glo);
  }, true);

  /* Armar páginas (compartido por vista previa, imposición y descarga) */
  function pantallaArmando(titKey) {
    const clave = clavePag();
    return {
      html: "<h1>" + t(titKey) + '</h1><div class="tarjeta" aria-live="polite"><p id="arm-txt">' + t("armando") + '</p><div class="mq-progreso"><i id="arm-bar"></i></div><p style="margin-top:.8rem"><button class="btn" id="arm-x">' + t("cancelar_armado") + "</button></p></div>",
      montar(c) {
        const token = {}; armado = token;
        c.querySelector("#arm-x").onclick = () => { armado = null; location.hash = "#/editor"; };
        const f = clon(P.formato), lib = libro();
        MQ.paginar(lib, f, { progreso: x => { const b = document.getElementById("arm-bar"); if (b && armado === token) b.style.width = Math.round(x * 100) + "%"; }, cancelado: () => armado !== token })
          .then(res => { if (armado !== token) return; cachePag = { clave, res, meta: lib.meta }; armado = null; if (!P.vista) { P.vista = true; guardarPronto(); } if (/^#\/(vista|imponer|descargar)/.test(location.hash)) K.render(); })
          .catch(e => { if (e.message !== "cancelado") { console.error(e); K.toast("⚠ " + e.message); } });
      }
    };
  }
  const paginasListas = () => { procesado(); return !!(cachePag && cachePag.clave === clavePag()); };

  /* ---------- Vista previa ---------- */
  let pagVista = 0, zoom = 0, doble = window.innerWidth >= 760, armado = null;
  function vVista() {
    if (!P.texto.trim()) return '<h1>' + t("n_vista") + '</h1><p class="vacio">' + t("sin_texto") + '</p><p><a class="btn primario" href="#/editor">' + t("ir_editor") + "</a></p>";
    procesado();
    if (!paginasListas()) return pantallaArmando("n_vista");
    const res = cachePag.res, f = P.formato, meta = cachePag.meta, N = res.total;
    pagVista = Math.max(0, Math.min(pagVista, N - 1));
    let idxs;
    if (doble) { const izq = pagVista % 2 === 1 ? pagVista : pagVista - 1; idxs = [izq, izq + 1]; } else idxs = [pagVista];
    const pliego = idxs.map(i => i >= 0 && i < N ? MQ.paginaHTML(res.paginas[i], i, f, meta) : '<div class="mq-vacia"></div>').join("");
    const capsOps = procesado().capitulos.map((c, i) => [res.inicio[i], [c.etiqueta, c.titulo].filter(Boolean).join(". ") || (t("capitulos") + " " + (i + 1))]);
    const visibles = idxs.filter(i => i >= 0 && i < N).map(i => i + 1).join("–");
    return {
      html: "<h1>" + t("n_vista") + "</h1>" +
        '<div class="mq-barra-vista no-imprimir"><details class="k-menu" style="position:relative"><summary class="btn primario">' + ic("descargar") + t("exportar") + ' ▾</summary><div class="tarjeta" style="position:absolute;z-index:20;min-width:14rem;margin-top:.3rem;padding:.5rem;display:grid;gap:.4rem">' +
        '<button class="btn" data-exp="pdf">' + ic("imprimir") + t("e_pdf") + '</button><button class="btn" data-exp="docx">' + ic("descargar") + t("e_docx") + '</button><button class="btn" data-exp="json">' + ic("descargar") + t("e_json") + "</button></div></details>" +
        '<span class="chip">' + t("n_paginas", { n: N }) + "</span></div>" +
        '<div class="mq-barra-vista no-imprimir"><button class="btn" id="ant" aria-label="' + t("anterior") + '">' + ic("flecha_izq") + '</button><label class="sr" for="pg">' + t("pagina_n") + '</label><input id="pg" type="number" min="1" max="' + N + '" value="' + (pagVista + 1) + '"><span>' + t("de") + " " + N + '</span><button class="btn" id="sig" aria-label="' + t("siguiente") + '">' + ic("flecha_der") + "</button>" +
        '<select id="cap" aria-label="' + t("ir_cap") + '" style="max-width:16rem"><option value="">' + t("ir_cap") + "…</option>" + capsOps.map(([p, n]) => '<option value="' + p + '">' + esc(n) + "</option>").join("") + "</select>" +
        '<select id="zoom" aria-label="' + t("zoom") + '"><option value="0"' + (zoom === 0 ? " selected" : "") + ">" + t("ajustar") + "</option>" + [0.5, 0.65, 0.8, 1, 1.25, 1.5].map(z => '<option value="' + z + '"' + (z === zoom ? " selected" : "") + ">" + Math.round(z * 100) + " %</option>").join("") + "</select>" +
        '<button class="btn" id="doble" aria-pressed="' + doble + '">' + (doble ? t("doble") : t("una")) + "</button></div>" +
        '<p class="sr" aria-live="polite">' + t("pagina_n") + " " + visibles + "</p>" +
        '<div class="mq-visor"><div class="mq-pliego ' + MQ.claseLibro(f) + '" style="' + MQ.estiloLibro(f) + ";--zoom:" + zoom + '">' + pliego + "</div></div>",
      montar(c) {
        const ir = n => { pagVista = Math.max(0, Math.min(N - 1, n)); K.render(); };
        const paso = doble ? 2 : 1;
        c.querySelector("#ant").onclick = () => ir(doble ? (pagVista % 2 ? pagVista - 2 : pagVista - 1) : pagVista - 1);
        c.querySelector("#sig").onclick = () => ir(doble ? (pagVista % 2 ? pagVista + 2 : pagVista + 1) : pagVista + paso);
        c.querySelector("#pg").onchange = e => ir((parseInt(e.target.value, 10) || 1) - 1);
        c.querySelector("#cap").onchange = e => { if (e.target.value !== "") ir(+e.target.value); };
        c.querySelector("#zoom").onchange = e => { zoom = +e.target.value; K.render(); };
        if (zoom === 0) { const v = c.querySelector(".mq-visor"), pl = c.querySelector(".mq-pliego"); const ancho = f.ancho * 3.7795 * (doble ? 2 : 1) + (doble ? 2 : 0); pl.style.setProperty("--zoom", Math.max(0.3, Math.min(1.4, (v.clientWidth - 24) / ancho)).toFixed(3)); }
        c.querySelector("#doble").onclick = () => { doble = !doble; K.render(); };
        c.querySelectorAll("[data-exp]").forEach(b => b.onclick = () => { b.closest("details").open = false; exportar(b.dataset.exp); });
      }
    };
  }
  document.addEventListener("keydown", e => {
    if (!/^#\/vista/.test(location.hash) || !cachePag || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName || "")) return;
    const N = cachePag.res.total, ini = cachePag.res.inicio;
    let n = null;
    if (e.key === "ArrowRight") n = doble ? (pagVista % 2 ? pagVista + 2 : pagVista + 1) : pagVista + 1;
    else if (e.key === "ArrowLeft") n = doble ? (pagVista % 2 ? pagVista - 2 : pagVista - 1) : pagVista - 1;
    else if (e.key === "PageDown") n = ini.find(x => x > pagVista + (doble ? 1 : 0));
    else if (e.key === "PageUp") n = ini.slice().reverse().find(x => x < pagVista - (doble && pagVista % 2 ? 0 : 1)) ?? 0;
    if (n == null) return;
    e.preventDefault(); pagVista = Math.max(0, Math.min(N - 1, n)); K.render();
  });

  /* ---------- Exportar ---------- */
  const nombreArchivo = (s, ext) => (String(s || "libro").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "_").slice(0, 60) || "libro") + "." + ext;
  async function exportar(tipo) {
    await guardarYa();
    const meta = metaFinal();
    if (tipo === "pdf") {
      const f = P.formato, pasos = t("pdf_pasos").map(x => "<li>" + esc(x.replace("{t}", n1(f.ancho) + " × " + n1(f.alto) + " mm")) + "</li>").join("");
      const ok = await K.dialogo({ titulo: t("pdf_tit"), html: "<ol>" + pasos + "</ol>", botones: [{ texto: t("cancelar"), valor: false }, { texto: t("pdf_abrir"), valor: true, clase: "primario" }] });
      if (ok !== true || !cachePag) return;
      await MQ.imprimir(cachePag.res, f, cachePag.meta); marcarExportado();
    } else if (tipo === "docx") {
      const blob = await docxDe(P, libro()); K.descargar(nombreArchivo(meta.titulo, "docx"), blob); K.toast(t("docx_hecho")); marcarExportado();
    } else {
      K.descargar(nombreArchivo(meta.titulo, "maqueteo.json"), JSON.stringify(paquete(idActual, P), null, 1)); K.toast(t("json_hecho"));
    }
  }
  const n1 = v => (Math.round(v * 10) / 10).toLocaleString(K.lang === "en" ? "en" : "es-CL");
  function marcarExportado() { if (!P.exportado) { P.exportado = true; guardarPronto(); } }
  const paquete = (id, d) => ({ app: "maqueteo", tipo: "proyecto", version: 1, proyecto: entrada(id), datos: d });
  async function docxDe(d, lib) {
    const sep = await separadorPNG(d.formato), f = d.formato, imagenes = {};
    const txtW = f.ancho - f.mInt - f.mExt, txtH = f.alto - f.mSup - f.mInf;
    Object.entries(d.imagenes || {}).forEach(([id, im]) => {
      const ratio = (im.h || 1) / (im.w || 1); let w = txtW * Math.min(100, Math.max(10, im.ancho || 100)) / 100, h = w * ratio;
      const maxH = txtH * (im.titulo ? 0.8 : 0.88); if (h > maxH) { h = maxH; w = h / ratio; }
      const bin = atob(im.src.split(",")[1]), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      imagenes[id] = { bytes: u8, archivo: "img-" + id + ".jpeg", rid: "rImg" + id.replace(/\W/g, ""), anchoMm: w, altoMm: h, titulo: im.titulo || "", desc: im.desc || "" };
    });
    return MQ.docx(lib, f, { sep, imagenes, avisoIndice: t("docx_aviso_indice") });
  }
  async function separadorPNG(f) {
    if (f.sep === "asteriscos" || f.sep === "tres") return null;
    const src = f.sep === "imagen" && f.sepImagen ? f.sepImagen : MQ.svgUrl(MQ.ORNAMENTOS[f.sep] || MQ.ORNAMENTOS.rombos);
    try {
      const img = await cargarImg(src), w0 = img.naturalWidth || 120, h0 = img.naturalHeight || 20, ratio = w0 / h0;
      let anchoMm, altoMm; if (f.sep === "imagen" && f.sepOrient === "v") { altoMm = f.sepTam; anchoMm = altoMm * ratio; } else { anchoMm = f.sepTam; altoMm = anchoMm / ratio; }
      const px = Math.max(60, Math.round(anchoMm / 25.4 * 300)), cv = document.createElement("canvas"); cv.width = px; cv.height = Math.max(1, Math.round(px / ratio));
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      const b64 = cv.toDataURL("image/png").split(",")[1], bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      return { png: u8, anchoMm, altoMm };
    } catch (e) { return null; }
  }

  /* ---------- Revisar ---------- */
  let soloCambios = true, capRev = "", limiteRev = 150;
  function vRevisar() {
    if (!P.texto.trim()) return '<h1>' + t("revisar_tit") + '</h1><p class="vacio">' + t("sin_texto") + '</p><p><a class="btn primario" href="#/editor">' + t("ir_editor") + "</a></p>";
    const r = MQ.procesar(P.texto, opcionesProc(P.formato, true));
    let items = r.revision; const total = items.length;
    const cambiados = items.filter(x => x.orig.trim() !== x.nuevo.trim());
    if (capRev !== "") items = items.filter(x => x.c === +capRev);
    if (soloCambios) items = items.filter(x => x.orig.trim() !== x.nuevo.trim());
    const vis = items.slice(0, limiteRev);
    return {
      html: "<h1>" + t("revisar_tit") + '</h1><p class="suave">' + t("revisar_ayuda") + '</p><div class="tarjeta"><p>' + t("cambiados", { c: cambiados.length, t: total }) + "</p>" + casillaSimple("solo", t("solo_cambios"), soloCambios) +
        '<label for="rc">' + t("ir_cap") + '</label><select id="rc"><option value="">' + t("todos_caps") + "</option>" + r.capitulos.map((c, i) => '<option value="' + i + '"' + (String(i) === capRev ? " selected" : "") + ">" + esc([c.etiqueta, c.titulo].filter(Boolean).join(". ") || (t("capitulos") + " " + (i + 1))) + "</option>").join("") + "</select></div>" +
        '<section class="tarjeta"><div class="mq-rev" style="border-top:0"><b>' + t("original") + "</b><b>" + t("con_formato") + "</b></div>" +
        vis.map(x => '<div class="mq-rev"><div class="orig">' + esc(x.orig) + '</div><div class="nuevo">' + (x.runs ? MQ.runsHTML(x.runs) : esc(x.nuevo)) + "</div></div>").join("") +
        (items.length > vis.length ? '<p><button class="btn" id="mas">' + t("mostrar_mas") + " (" + (items.length - vis.length) + ")</button></p>" : "") + "</section>",
      montar(c) {
        c.querySelector("#solo").onchange = e => { soloCambios = e.target.checked; limiteRev = 150; K.render(); };
        c.querySelector("#rc").onchange = e => { capRev = e.target.value; limiteRev = 150; K.render(); };
        const m = c.querySelector("#mas"); if (m) m.onclick = () => { const y = window.scrollY; limiteRev += 150; K.render(); window.scrollTo(0, y); };
      }
    };
  }
  const casillaSimple = (id, et, v) => '<label class="casilla"><input type="checkbox" id="' + id + '"' + (v ? " checked" : "") + "> " + et + "</label>";

  /* ---------- Proyectos ---------- */
  let busqueda = "", colFiltro = "*", modoTablero = false; const sel = new Set();
  function vProyectos() {
    const todas = [...new Set(lista().map(e => e.coleccion).filter(Boolean))].sort();
    const q = busqueda.toLowerCase();
    const ps = lista().filter(e => (colFiltro === "*" || (colFiltro === "" ? !e.coleccion : e.coleccion === colFiltro)) && (!q || (e.nombre + " " + (e.autor || "")).toLowerCase().includes(q))).slice().sort((a, b) => b.modificado - a.modificado);
    const tarjeta = (e, kanban) => '<article class="tarjeta" style="' + (e.id === idActual ? "border-left:6px solid var(--acento)" : "") + '">' +
      '<div class="entre"><label class="casilla" style="margin:0"><input type="checkbox" data-sel="' + e.id + '"' + (sel.has(e.id) ? " checked" : "") + '> <b>' + esc(e.nombre) + "</b></label>" + (e.id === idActual ? '<span class="chip">' + t("actual") + "</span>" : "") + "</div>" +
      '<p class="peq">' + esc(e.autor || "") + (e.autor ? " · " : "") + (e.palabras || 0).toLocaleString() + " " + t("palabras").toLowerCase() + (e.coleccion ? ' · <span class="chip">' + esc(e.coleccion) + "</span>" : "") + (e.avance ? ' · <span class="chip">' + t("avance_n", { n: e.avance }) + "</span>" : "") + "</p>" +
      (kanban ? '<p class="fila"><button class="btn chico icono" data-mov="' + e.id + '" data-d="-1" aria-label="' + t("mover_izq") + '"' + (e.estado === ESTADOS[0] ? " disabled" : "") + ">" + ic("flecha_izq") + '</button><button class="btn chico primario" data-abrir="' + e.id + '">' + t("abrir") + '</button><button class="btn chico icono" data-mov="' + e.id + '" data-d="1" aria-label="' + t("mover_der") + '"' + (e.estado === ESTADOS[3] ? " disabled" : "") + ">" + ic("flecha_der") + "</button></p>"
        : '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.2rem .8rem"><div><label for="es-' + e.id + '">' + t("estado") + '</label><select id="es-' + e.id + '" data-estado="' + e.id + '">' + ESTADOS.map(s => '<option value="' + s + '"' + (e.estado === s ? " selected" : "") + ">" + t("e_" + s) + "</option>").join("") + "</select></div>" +
          '<div><label for="co-' + e.id + '">' + t("coleccion") + '</label><input id="co-' + e.id + '" list="cols" data-col="' + e.id + '" value="' + esc(e.coleccion || "") + '"></div></div>' +
          '<p class="fila" style="margin-top:.6rem"><button class="btn chico primario" data-abrir="' + e.id + '">' + t("abrir") + '</button><button class="btn chico" data-dup="' + e.id + '">' + t("duplicar") + '</button><button class="btn chico peligro" data-del="' + e.id + '">' + ic("basura") + t("eliminar") + "</button></p>") + "</article>";
    const cuerpo = modoTablero
      ? '<div class="mq-kanban">' + ESTADOS.map(s => '<section aria-label="' + t("e_" + s) + '"><h2>' + t("e_" + s) + ' <span class="chip">' + ps.filter(e => e.estado === s).length + "</span></h2>" + ps.filter(e => e.estado === s).map(e => tarjeta(e, true)).join("") + "</section>").join("") + "</div>"
      : (ps.length ? '<div class="rejilla">' + ps.map(e => tarjeta(e, false)).join("") + "</div>" : '<p class="vacio">' + K.t("vacio") + "</p>");
    return {
      html: "<h1>" + t("proyectos") + '</h1><p class="fila"><button class="btn primario" id="nuevo">' + ic("mas") + t("nuevo") + '</button><button class="btn" id="imp">' + ic("subir") + t("importar") + "</button></p>" +
        '<div class="tarjeta"><label for="bq">' + t("buscar_p") + '</label><input id="bq" type="search" value="' + esc(busqueda) + '"><span class="etiqueta" style="margin-top:.6rem">' + t("colecciones") + '</span><div class="filtros">' +
        [["*", t("todas")], ["", t("sin_coleccion")]].concat(todas.map(c => [c, c])).map(([v, n]) => '<button class="btn chico" data-cf="' + esc(v) + '" aria-pressed="' + (colFiltro === v) + '">' + esc(n) + "</button>").join("") + "</div>" +
        '<div class="filtros" style="margin-top:.4rem"><button class="btn chico" id="v-lista" aria-pressed="' + !modoTablero + '">' + ic("lista") + t("lista") + '</button><button class="btn chico" id="v-tab" aria-pressed="' + modoTablero + '">' + ic("libro") + t("tablero") + "</button></div></div>" +
        (sel.size ? '<div class="nota fila" role="region" aria-label="' + t("seleccionados", { n: sel.size }) + '"><b>' + t("seleccionados", { n: sel.size }) + '</b><button class="btn" id="zip">' + ic("descargar") + t("exportar_zip") + '</button><input id="mover-col" list="cols" placeholder="' + t("coleccion") + '" style="max-width:12rem" aria-label="' + t("coleccion") + '"><button class="btn" id="mover">' + t("mover_a") + "</button></div>" : "") +
        '<datalist id="cols">' + todas.map(c => '<option value="' + esc(c) + '">').join("") + "</datalist>" + cuerpo,
      montar(c) {
        c.querySelector("#nuevo").onclick = async () => { const id = await crearProyecto(); await abrir(id); pestana = "texto"; location.hash = "#/editor"; };
        c.querySelector("#imp").onclick = importarProyecto;
        c.querySelector("#bq").addEventListener("input", e => { busqueda = e.target.value; const pos = e.target.selectionStart; K.render(); const i = document.getElementById("bq"); i.focus(); i.setSelectionRange(pos, pos); });
        c.querySelectorAll("[data-cf]").forEach(b => b.onclick = () => { colFiltro = b.dataset.cf; K.render(); });
        c.querySelector("#v-lista").onclick = () => { modoTablero = false; K.render(); };
        c.querySelector("#v-tab").onclick = () => { modoTablero = true; K.render(); };
        c.querySelectorAll("[data-sel]").forEach(i => i.onchange = () => { if (i.checked) sel.add(i.dataset.sel); else sel.delete(i.dataset.sel); K.render(); });
        c.querySelectorAll("[data-abrir]").forEach(b => b.onclick = async () => { await abrir(b.dataset.abrir); location.hash = "#/editor"; });
        c.querySelectorAll("[data-estado]").forEach(s => s.onchange = () => cambiarEntrada(s.dataset.estado, { estado: s.value }));
        c.querySelectorAll("[data-col]").forEach(i => i.onchange = () => cambiarEntrada(i.dataset.col, { coleccion: i.value.trim() }, true));
        c.querySelectorAll("[data-mov]").forEach(b => b.onclick = () => { const e = entrada(b.dataset.mov), k = Math.max(0, Math.min(3, ESTADOS.indexOf(e.estado) + +b.dataset.d)); cambiarEntrada(e.id, { estado: ESTADOS[k] }, true); });
        c.querySelectorAll("[data-dup]").forEach(b => b.onclick = async () => { await guardarYa(); const e = entrada(b.dataset.dup); const id = await crearProyecto(t("copia_de", { n: e.nombre }), clon(datos(e.id))); await cambiarEntrada(id, { coleccion: e.coleccion, autor: e.autor, palabras: e.palabras }, true); });
        c.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => {
          const e = entrada(b.dataset.del); if (!(await K.confirmar(t("eliminar_p", { n: e.nombre }), { peligro: true, si: t("eliminar") }))) return;
          await K.set("proyectos", lista().filter(x => x.id !== e.id)); await K.set("p:" + e.id, null); await K.set("hist:" + e.id, null); sel.delete(e.id);
          if (e.id === idActual) { P = null; idActual = null; pendiente = false; await asegurarActual(); }
          K.render();
        });
        const z = c.querySelector("#zip"); if (z) z.onclick = exportarZip;
        const mv = c.querySelector("#mover"); if (mv) mv.onclick = async () => { const col = c.querySelector("#mover-col").value.trim(); await K.set("proyectos", lista().map(e => sel.has(e.id) ? Object.assign({}, e, { coleccion: col }) : e)); sel.clear(); K.render(); };
      }
    };
  }
  async function cambiarEntrada(id, cambios, rehacer) { await K.set("proyectos", lista().map(e => e.id === id ? Object.assign({}, e, cambios) : e)); if (rehacer) K.render(); }
  async function importarProyecto() {
    const a = await K.leerArchivo(".json,application/json"); if (!a) return;
    let o = null; try { o = JSON.parse(await a.text()); } catch (e) {}
    if (!o || o.app !== "maqueteo" || !o.datos || typeof o.datos.texto !== "string") { K.toast(t("archivo_malo")); return; }
    const d = Object.assign(nuevoDatos(), o.datos);
    const id = await crearProyecto((o.proyecto && o.proyecto.nombre) || d.meta.titulo, d);
    if (o.proyecto) await cambiarEntrada(id, { estado: ESTADOS.includes(o.proyecto.estado) ? o.proyecto.estado : "borrador", coleccion: o.proyecto.coleccion || "", autor: o.proyecto.autor || "", palabras: contarPalabras(d.texto) });
    K.toast(t("importado")); K.render();
  }
  async function exportarZip() {
    await guardarYa();
    const archivos = [], usados = new Set();
    for (const id of sel) {
      const e = entrada(id), d = datos(id); if (!e || !d) continue;
      const f = Object.assign(clon(MQ.FORMATO_BASE), d.formato || {}), r = MQ.procesar(d.texto, opcionesProc(f, false));
      const m = Object.assign({}, d.meta || {}); ["titulo", "autor"].forEach(k => { if (!m[k] && r.meta[k]) m[k] = r.meta[k]; });
      let base = nombreArchivo(m.titulo || e.nombre, "x").slice(0, -2); while (usados.has(base)) base += "_"; usados.add(base);
      const blob = await docxDe(Object.assign({}, d, { formato: f }), { meta: m, capitulos: r.capitulos });
      archivos.push({ nombre: base + ".docx", datos: new Uint8Array(await blob.arrayBuffer()) });
      archivos.push({ nombre: base + ".maqueteo.json", datos: JSON.stringify(paquete(id, d), null, 1) });
    }
    if (!archivos.length) return;
    K.descargar("maqueteo_proyectos_" + new Date().toISOString().slice(0, 10) + ".zip", MQ.zip(archivos)); K.toast(t("zip_hecho"));
  }

  /* ---------- Historial ---------- */
  let qHist = "", difHTML = "";
  function vHistorial() {
    const e = entrada(idActual), h = K.get("hist:" + idActual, []);
    const q = qHist.toLowerCase();
    const vs = h.map((v, i) => Object.assign({ i }, v)).reverse().filter(v => !q || new Date(v.fecha).toLocaleString().toLowerCase().includes(q) || (v.texto || "").toLowerCase().includes(q));
    return {
      html: "<h1>" + t("historial") + '</h1><p class="suave">' + esc(e ? e.nombre : "") + " · " + t("hist_ayuda") + "</p>" +
        '<p class="fila"><button class="btn primario" id="gv">' + ic("check") + t("guardar_version") + '</button><button class="btn" id="eh">' + ic("descargar") + t("exportar_h") + '</button><button class="btn" id="ih">' + ic("subir") + t("importar_h") + "</button></p>" +
        '<label for="qh">' + t("buscar_h") + '</label><input id="qh" type="search" value="' + esc(qHist) + '">' +
        (vs.length ? vs.map(v => '<div class="tarjeta entre"><div><b>' + esc(new Date(v.fecha).toLocaleString()) + '</b><br><span class="peq suave">' + (v.palabras || 0).toLocaleString() + " " + t("palabras").toLowerCase() + " · " + t(v.tipo === "auto" ? "auto" : "manual") + "</span></div>" +
          '<div class="fila"><button class="btn chico" data-cmp="' + v.i + '">' + t("comparar") + '</button><button class="btn chico" data-res="' + v.i + '">' + t("restaurar") + '</button><button class="btn chico icono" data-bv="' + v.i + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></div></div>").join("") : '<p class="vacio">' + t("sin_versiones") + "</p>") +
        (difHTML ? '<section class="tarjeta" id="dif"><h2>' + t("dif_tit") + "</h2>" + difHTML + "</section>" : ""),
      montar(c) {
        c.querySelector("#gv").onclick = async () => { pendiente = true; await guardarYa(); await guardarVersion("manual"); K.render(); };
        c.querySelector("#qh").addEventListener("input", ev => { qHist = ev.target.value; const pos = ev.target.selectionStart; K.render(); const i = document.getElementById("qh"); i.focus(); i.setSelectionRange(pos, pos); });
        c.querySelector("#eh").onclick = () => K.descargar("maqueteo_historial_" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify({ app: "maqueteo", tipo: "historial", proyecto: e && e.nombre, versiones: K.get("hist:" + idActual, []) }, null, 1));
        c.querySelector("#ih").onclick = async () => {
          const a = await K.leerArchivo(".json,application/json"); if (!a) return; let o = null; try { o = JSON.parse(await a.text()); } catch (er) {}
          if (!o || o.app !== "maqueteo" || !Array.isArray(o.versiones)) { K.toast(t("archivo_malo")); return; }
          const todas = K.get("hist:" + idActual, []).concat(o.versiones.filter(v => v && typeof v.texto === "string" && v.fecha)).sort((a, b) => a.fecha - b.fecha);
          const unicas = todas.filter((v, i) => !i || v.fecha !== todas[i - 1].fecha).slice(-10);
          await K.set("hist:" + idActual, unicas); K.render();
        };
        c.querySelectorAll("[data-cmp]").forEach(b => b.onclick = () => { const v = K.get("hist:" + idActual, [])[+b.dataset.cmp]; difHTML = diferencias(v.texto || "", P.texto || ""); K.render(); const d = document.getElementById("dif"); if (d) d.scrollIntoView(); });
        c.querySelectorAll("[data-res]").forEach(b => b.onclick = async () => {
          if (!(await K.confirmar(t("restaurar_conf"), { si: t("restaurar") }))) return;
          const v = K.get("hist:" + idActual, [])[+b.dataset.res]; pendiente = true; await guardarYa(); await guardarVersion("manual", true);
          P.texto = v.texto; P.meta = clon(v.meta || {}); P.formato = Object.assign(clon(MQ.FORMATO_BASE), clon(v.formato || {})); cacheProc = null; cachePag = null; pendiente = true; await guardarYa(); difHTML = ""; K.toast(t("restaurado")); K.render();
        });
        c.querySelectorAll("[data-bv]").forEach(b => b.onclick = async () => { if (!(await K.confirmar(t("eliminar") + "?", { peligro: true, si: t("eliminar") }))) return; const h2 = K.get("hist:" + idActual, []).slice(); h2.splice(+b.dataset.bv, 1); await K.set("hist:" + idActual, h2); difHTML = ""; K.render(); });
      }
    };
  }
  /* Comparación línea a línea (recorta inicio y fin comunes; LCS si el resto es pequeño) */
  function diferencias(a, b) {
    const A = a.split("\n"), B = b.split("\n"); let i = 0; while (i < A.length && i < B.length && A[i] === B[i]) i++;
    let ja = A.length - 1, jb = B.length - 1; while (ja >= i && jb >= i && A[ja] === B[jb]) { ja--; jb--; }
    const a2 = A.slice(i, ja + 1), b2 = B.slice(i, jb + 1);
    if (!a2.length && !b2.length) return "<p>" + t("sin_dif") + "</p>";
    const linea = (cls, s) => '<div class="' + cls + '">' + (esc(s) || "&nbsp;") + "</div>";
    if (a2.length * b2.length > 4e6) {
      const sa = new Set(a2), sb = new Set(b2);
      return "<p>" + t("dif_muchas") + '</p><div class="mq-diff">' + a2.filter(x => !sb.has(x)).slice(0, 400).map(x => linea("menos", x)).join("") + b2.filter(x => !sa.has(x)).slice(0, 400).map(x => linea("mas", x)).join("") + "</div>";
    }
    const n = a2.length, m = b2.length, L = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let x = n - 1; x >= 0; x--) for (let y = m - 1; y >= 0; y--) L[x][y] = a2[x] === b2[y] ? L[x + 1][y + 1] + 1 : Math.max(L[x + 1][y], L[x][y + 1]);
    const out = []; let x = 0, y = 0, ctx = 0;
    while (x < n || y < m) {
      if (x < n && y < m && a2[x] === b2[y]) { if (ctx++ < 2) out.push(linea("", a2[x])); x++; y++; }
      else if (x < n && (y >= m || L[x + 1][y] >= L[x][y + 1])) { out.push(linea("menos", a2[x++])); ctx = 0; }
      else { out.push(linea("mas", b2[y++])); ctx = 0; }
      if (out.length > 1500) break;
    }
    return '<div class="mq-diff">' + out.join("") + "</div>";
  }

  /* ---------- Imposición ---------- */
  const IMP = window.MQImponer && window.MQImponer.crear({ K, MQ, IMPO: window.IMPO, t, esc, ic, glo,
    P: () => P, cache: () => cachePag, listo: paginasListas, armando: pantallaArmando, guardar: guardarPronto,
    perfiles: () => K.get("perfiles-impo", []), guardarPerfiles: l => K.set("perfiles-impo", l), avance: n => actualizarEntrada({ avance: n }) });
  function vImponer() {
    if (P.texto.trim() && !paginasListas()) return pantallaArmando("n_imponer");
    return IMP.vista();
  }

  /* ---------- Descargar ---------- */
  function vDescargar() {
    if (!P.texto.trim()) return '<h1>' + t("n_descargar") + '</h1><p class="vacio">' + t("sin_texto") + '</p><p><a class="btn primario" href="#/editor">' + t("ir_editor") + "</a></p>";
    if (!paginasListas()) return pantallaArmando("n_descargar");
    const fila = (k, boton) => '<div class="mq-formato">' + boton + '<span class="peq">' + t("fx_" + k + "_d") + "</span></div>";
    const b = (k, icono) => '<button class="btn" data-fx="' + k + '">' + ic(icono) + t("fx_" + k) + "</button>";
    return {
      html: "<h1>" + t("n_descargar") + '</h1><p class="suave">' + t("d_ayuda") + "</p>" +
        '<section class="tarjeta"><h2 class="mq-h2">' + t("dg_imprimir") + '</h2><div class="mq-formatos">' + fila("pdf", b("pdf", "imprimir")) + fila("impo", '<a class="btn" href="#/imponer">' + ic("regla") + t("fx_impo") + "</a>") + fila("docx", b("docx", "descargar")) + "</div></section>" +
        '<section class="tarjeta"><h2 class="mq-h2">' + t("dg_leer") + '</h2><div class="mq-formatos">' + fila("epub", b("epub", "libro")) + fila("html", b("html", "descargar")) + fila("txt", b("txt", "descargar")) + fila("md", b("md", "descargar")) + '</div><p class="peq suave">' + t("fx_nota") + "</p></section>" +
        '<section class="tarjeta"><h2 class="mq-h2">' + t("dg_respaldo") + '</h2><div class="mq-formatos">' + fila("json", b("json", "descargar")) + "</div></section>",
      montar(c) {
        c.querySelectorAll("[data-fx]").forEach(x => x.onclick = async () => {
          const k = x.dataset.fx;
          if (k === "pdf" || k === "docx" || k === "json") return exportar(k);
          await guardarYa();
          const lib = libro(), f = P.formato, tit = metaFinal().titulo;
          if (k === "epub") K.descargar(nombreArchivo(tit, "epub"), MQ.epub(lib, f));
          else if (k === "html") K.descargar(nombreArchivo(tit, "html"), new Blob([MQ.html(lib, f)], { type: "text/html;charset=utf-8" }));
          else if (k === "txt") K.descargar(nombreArchivo(tit, "txt"), new Blob([MQ.texto(lib, f, false)], { type: "text/plain;charset=utf-8" }));
          else if (k === "md") K.descargar(nombreArchivo(tit, "md"), new Blob([MQ.texto(lib, f, true)], { type: "text/markdown;charset=utf-8" }));
          K.toast(t("fx_hecho")); marcarExportado();
        });
      }
    };
  }

  /* ---------- App ---------- */
  const ICONO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7v16H4z"/><path d="M13 4h7v16h-7z"/><path d="M6.5 8h2M6.5 11h2M6.5 14h2M15.5 8h2M15.5 11h2M15.5 14h2"/></svg>';
  const envolver = fn => (...a) => { if (!P) return "<p>…</p>"; return fn(...a); };
  K.iniciar({
    id: "maqueteo",
    nombre: { es: "Maqueteo Pro", en: "Maqueteo Pro", pt: "Maqueteo Pro" },
    lema: { es: TX.es.lema, en: TX.en.lema, pt: TX.pt.lema },
    icono: ICONO,
    acento: { claro: ["#5B4E72", "#FFFFFF", "#E8E4EF"], oscuro: ["#C3B8D8", "#1C1724", "#302A3A"] },
    textos: TX,
    nav: [{ ruta: "editor", icono: "lapiz", texto: "n_editor" }, { ruta: "vista", icono: "ojo", texto: "n_vista" }, { ruta: "imponer", icono: "regla", texto: "nav_imponer" }, { ruta: "descargar", icono: "descargar", texto: "n_descargar" }, { ruta: "revisar", icono: "lista", texto: "n_revisar" },
      { ruta: "proyectos", icono: "libro", texto: "n_proyectos" }, { ruta: "historial", icono: "reloj", texto: "n_historial" }],
    vistas: { editor: envolver(vEditor), vista: envolver(vVista), imponer: envolver(vImponer), descargar: envolver(vDescargar), revisar: envolver(vRevisar), proyectos: envolver(vProyectos), historial: envolver(vHistorial) },
    async alIniciar() { await registrarFuentes(); await asegurarActual(); },
    async alBorrar() { P = null; idActual = null; pendiente = false; cacheProc = null; cachePag = null; await asegurarActual(); }
  });
})();
