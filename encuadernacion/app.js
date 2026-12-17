/* Encuadernación Artesanal: pantallas, cálculo y lógica. Usa Kit (../kit/kit.js) y DATOS (datos.js). */
(function () {
  "use strict";
  const { TECNICAS, CONCEPTOS, TIPS_FLUJO, REPARACIONES, MONEDAS, PAPELES } = window.DATOS;
  const K = window.Kit, t = K.t, L = K.L, esc = K.esc, ic = K.ic;
  const IDX = { es: 0, en: 1, pt: 2 };
  const A3 = arr => arr[IDX[K.lang] || 0]; // textos guardados como [es, en, pt, ...]

  const TX = {
    es: {
      n_inicio: "Inicio", n_tecnicas: "Calcular", n_proyectos: "Proyectos", n_costos: "Costos", n_mas: "Más",
      lema: "Calcula medidas exactas y sigue cada técnica paso a paso, con calma.",
      elige: "Elige una técnica", basicas: "Técnicas básicas", curvas: "Lomo curvo (avanzado)", recientes: "Cálculos recientes", retomar: "Retomar proyecto",
      t_medidas: "Medidas", t_pasos: "Pasos", t_materiales: "Materiales", t_consejos: "Consejos", t_errores: "Errores",
      datos: "Datos del libro", alto: "Alto de la hoja (mm)", ancho: "Ancho de la hoja (mm)", formato: "Formato rápido",
      lomo_modo: "¿Cómo conoces el lomo?", lomo_mido: "Lo medí", lomo_calc: "Calcularlo por páginas", grosor: "Grosor del bloque (mm)",
      grosor_ayuda: "Mide el bloque cosido y prensado.", paginas: "Número de páginas", gramaje: "Gramaje del papel (g/m²)", cosido: "Va cosido (suma 10 % por el hilo)",
      carton: "Grosor del cartón (mm)", ceja: "Ceja (mm)", material: "Material del forro", mat_papel: "Papel", mat_tela: "Tela", mat_cuero: "Cuero", mat_cartulina: "Cartulina",
      espesor: "Espesor del material (mm)", espesor_ayuda: "Papel ≈ 0,1 · tela ≈ 0,3 · cuero ≈ 0,8–1,2", solapas: "Con solapas", solapa: "Ancho de cada solapa (mm)",
      articulada: "Tapa articulada", subtipo: "Variante", franja: "Tela del lomo sobre cada tapa (mm)",
      res_bloque: "Medidas del bloque", res_carton: "Cortes de cartón", res_forro: "Cortes de forro", res_guarda: "Papel de guarda", res_notas: "Notas del maestro",
      pieza: "Pieza", cant: "Cant.", medida: "Alto × ancho", formula: "Cálculo", lomo_est: "Lomo estimado: {g} mm ({h} hojas × {e} mm{c})", lomo_cos: " + 10 % por costura",
      p_tapa: "Tapa", p_lomo: "Lomo", p_lomera: "Lomera (cartulina)", p_cubierta: "Cubierta", p_tira: "Tira de lomo", p_tapa_princ: "Tapa principal", p_forro: "Forro", p_forro_tapa: "Forro de tapa", p_forro_lomo: "Forro del lomo",
      p_franja: "Franja de tela del lomo", p_papel_lat: "Papel de cada tapa", p_guarda: "Guarda", sin_carton: "Esta técnica no usa cartón.",
      g_doble: "Hoja doble: {a} × {b} mm (2 × ancho). Resta 2–3 mm en la mitad que se pega a la tapa para no bloquear la bisagra. Es el puente mecánico entre el bloque y la tapa: obligatoria.",
      g_simple: "Opcional, estética o de protección. Hoja simple: {a} × {b} mm.", g_cortesia: "Opcional: hoja de cortesía de {a} × {b} mm pegada al primer pliego.",
      n_fibra: "Corta todas las piezas con la fibra paralela al lomo.", n_ceja: "Ceja de {c} mm en cabeza, pie y frente.", n_bisagra: "Separación de bisagra: {b} mm (2 × {t} + 1).",
      n_esquinas: "Esquinas del forro: corta en diagonal dejando {e} mm (1,5 × grosor del cartón).", n_cuero: "Cuero de más de 0,8 mm: rebájalo en las vueltas y esquinas.",
      n_vuelta: "Vuelta de {v} mm hacia el interior.", n_bradel: "Separación fija de 4 mm entre tapas y lomo al forrar.", n_curvo: "Lomo tras redondear: {r} mm (+25–30 %). Cajo: {k} mm (algo más que el cartón). Espacio entre cartones y lomera: 8 mm.",
      n_copta: "Tapas del tamaño exacto de las hojas (ceja cero). Sin cartón de lomo.", n_japo: "Ceja mínima de 1 mm.", n_japo_art: "Separación de 2 mm entre tira de lomo y tapa principal.", n_belga: "Lomo 2 mm más ancho que el bloque.",
      n_romana: "A la romana: el cajo se marca hacia afuera; la tapa apoya en él.", n_holandesa: "Holandesa: el lomo va en tela y las tapas en papel.",
      diagrama: "Diagrama a escala", leyenda_corte: "Corte", leyenda_doblez: "Doblez", leyenda_costura: "Costura", diag_ayuda: "Proporción real; no es para imprimir a tamaño real.",
      guardar_proy: "Guardar como proyecto", nombre_proy: "Nombre del proyecto", guardado_proy: "Proyecto guardado.", hoja_taller: "Imprimir hoja de taller",
      plantilla: "Plantilla de perforación", estaciones: "Estaciones de costura", margen_cp: "Distancia a cabeza y pie (mm)", distancia_lomo: "Distancia al lomo (mm)",
      plant_ayuda: "Imprime al 100 % (sin «ajustar a la página»). Comprueba con una regla la línea de 50 mm.", plant_imprimir: "Imprimir plantilla", control: "Línea de control: 50 mm",
      temporizador: "Temporizador", iniciar: "Iniciar {m} min", detener: "Detener", tiempo_fin: "Terminó el tiempo: {p}", quedan: "Quedan {m}:{s}",
      paso_de: "Paso {n} de {t}", anterior: "Anterior", siguiente: "Siguiente", marcar: "Marcar hecho", hecho: "Hecho", ver_lista: "Ver lista", uno_a_uno: "Un paso a la vez",
      checklist_previo: "Antes de empezar", conceptos: "Conceptos", tips: "Tips de flujo", si_pasa: "Si te pasa esto", revisa: "Revisa esto",
      proyectos: "Mis proyectos", sin_proy: "Todavía no guardas proyectos. Calcula medidas y usa «Guardar como proyecto».", buscar: "Buscar por nombre o técnica",
      estado: "Estado", e_borrador: "Borrador", e_curso: "En progreso", e_terminado: "Terminado", todos: "Todos", duplicar: "Duplicar", copia_de: "Copia de {n}",
      eliminar_proy: "Se borrará el proyecto con sus notas, fotos y costos.", notas: "Notas", notas_ayuda: "En qué paso quedaste, cambios, ideas. Se guarda solo.",
      fotos: "Fotos", foto_add: "Agregar foto", foto_nota: "Nota de la foto (opcional)", foto_borrar: "¿Borrar esta foto?", galeria: "Mi galería", abrir_calc: "Abrir en la calculadora",
      privados: "Tus proyectos son privados: quedan solo en este dispositivo.",
      costos: "Estimación de costos", costos_ayuda: "Agrega cada material con su precio unitario. El total se calcula al instante.", moneda: "Moneda",
      para: "Para", general: "General (sin proyecto)", item: "Material", cantidad: "Cantidad", precio: "Precio unitario", subtotal: "Subtotal", agregar: "Agregar material",
      sugeridos: "Agregar materiales de la técnica", extra: "Gastos adicionales (cola, hilo, consumibles)", extra_pct: "Porcentaje", extra_monto: "Monto fijo", total: "Total",
      compras: "Lista de compras", pendientes: "{n} pendientes", comprado: "Comprado", vaciar: "Vaciar lista", vaciar_conf: "Se borrarán todos los materiales de esta estimación.",
      imprimir: "Imprimir o guardar PDF", sin_items: "Aún no hay materiales.",
      mas: "Más herramientas", reparar: "Reparar un libro", reparar_desc: "Seis problemas comunes y cómo resolverlos.", reparar_aviso: "Reparar es devolverle la función a un libro. Restaurar es una intervención histórica o estética que debe hacer una persona especialista, sobre todo en libros antiguos o valiosos.",
      sintomas: "Síntomas", causas: "Causas", pasos: "Pasos", materiales: "Materiales", comparar: "Comparar técnicas", comparar_desc: "Dificultad, tiempo, herramientas y uso ideal.",
      dificultad: "Dificultad", tiempo: "Tiempo", herramientas: "Herramientas", tipo: "Tipo", ideal: "Ideal para", horas: "{n} h",
      conceptos_desc: "Palabras clave explicadas simple.", plantilla_desc: "Marcas de perforación a tamaño real.", mis_mat: "Mis materiales", mis_mat_desc: "Cartones, telas y papeles que usas a menudo.",
      mat_nombre: "Nombre", mat_tipo: "Tipo", mat_medidas: "Medidas o grosor", mat_notas: "Notas", t_carton: "Cartón", t_tela: "Tela", t_papel: "Papel", t_otro: "Otro", copiar: "Copiar medidas", copiado: "Copiado.",
      falta_nombre: "Escribe un nombre.", dedicatoria: "Dedicado a mi ahijada, a quien le contagié el gusto por encuadernar. Abierto para quien desee usarlo.",
      volver: "Volver", mm: "mm"
    },
    en: {
      n_inicio: "Home", n_tecnicas: "Calculate", n_proyectos: "Projects", n_costos: "Costs", n_mas: "More",
      lema: "Calculate exact measurements and follow each technique step by step, calmly.",
      elige: "Choose a technique", basicas: "Basic techniques", curvas: "Rounded spine (advanced)", recientes: "Recent calculations", retomar: "Resume project",
      t_medidas: "Measurements", t_pasos: "Steps", t_materiales: "Materials", t_consejos: "Tips", t_errores: "Mistakes",
      datos: "Book details", alto: "Page height (mm)", ancho: "Page width (mm)", formato: "Quick size",
      lomo_modo: "How do you know the spine?", lomo_mido: "I measured it", lomo_calc: "Calculate from pages", grosor: "Block thickness (mm)",
      grosor_ayuda: "Measure the sewn, pressed block.", paginas: "Number of pages", gramaje: "Paper weight (gsm)", cosido: "Sewn (adds 10 % for the thread)",
      carton: "Board thickness (mm)", ceja: "Square (mm)", material: "Covering material", mat_papel: "Paper", mat_tela: "Cloth", mat_cuero: "Leather", mat_cartulina: "Card",
      espesor: "Material thickness (mm)", espesor_ayuda: "Paper ≈ 0.1 · cloth ≈ 0.3 · leather ≈ 0.8–1.2", solapas: "With flaps", solapa: "Width of each flap (mm)",
      articulada: "Hinged cover", subtipo: "Variant", franja: "Spine cloth onto each board (mm)",
      res_bloque: "Text block", res_carton: "Board cuts", res_forro: "Covering cuts", res_guarda: "Endpaper", res_notas: "Binder's notes",
      pieza: "Piece", cant: "Qty", medida: "Height × width", formula: "Calculation", lomo_est: "Estimated spine: {g} mm ({h} leaves × {e} mm{c})", lomo_cos: " + 10 % for sewing",
      p_tapa: "Board", p_lomo: "Spine", p_lomera: "Spine strip (card)", p_cubierta: "Cover", p_tira: "Spine strip", p_tapa_princ: "Main board", p_forro: "Covering", p_forro_tapa: "Board covering", p_forro_lomo: "Spine covering",
      p_franja: "Spine cloth strip", p_papel_lat: "Paper for each board", p_guarda: "Endpaper", sin_carton: "This technique uses no board.",
      g_doble: "Folded sheet: {a} × {b} mm (2 × width). Take 2–3 mm off the half pasted to the board so it does not block the joint. It is the mechanical bridge between block and case: required.",
      g_simple: "Optional, decorative or protective. Single sheet: {a} × {b} mm.", g_cortesia: "Optional: a {a} × {b} mm flyleaf tipped onto the first signature.",
      n_fibra: "Cut every piece with the grain parallel to the spine.", n_ceja: "{c} mm square at head, tail and fore-edge.", n_bisagra: "Joint gap: {b} mm (2 × {t} + 1).",
      n_esquinas: "Covering corners: cut diagonally leaving {e} mm (1.5 × board thickness).", n_cuero: "Leather over 0.8 mm: pare it at turn-ins and corners.",
      n_vuelta: "{v} mm turn-in.", n_bradel: "Fixed 4 mm gap between boards and spine when covering.", n_curvo: "Spine after rounding: {r} mm (+25–30 %). Shoulder: {k} mm (slightly more than the board). Gap between boards and spine strip: 8 mm.",
      n_copta: "Covers exactly the page size (zero square). No spine board.", n_japo: "Minimum 1 mm square.", n_japo_art: "2 mm gap between spine strip and main board.", n_belga: "Spine 2 mm wider than the block.",
      n_romana: "Roman joint: the shoulder is formed outwards and the board rests on it.", n_holandesa: "Dutch style: cloth spine and paper sides.",
      diagrama: "Scale diagram", leyenda_corte: "Cut", leyenda_doblez: "Fold", leyenda_costura: "Sewing", diag_ayuda: "True proportions; not for printing at full size.",
      guardar_proy: "Save as project", nombre_proy: "Project name", guardado_proy: "Project saved.", hoja_taller: "Print workshop sheet",
      plantilla: "Piercing template", estaciones: "Sewing stations", margen_cp: "Distance from head and tail (mm)", distancia_lomo: "Distance from spine (mm)",
      plant_ayuda: "Print at 100 % (no “fit to page”). Check the 50 mm line with a ruler.", plant_imprimir: "Print template", control: "Check line: 50 mm",
      temporizador: "Timer", iniciar: "Start {m} min", detener: "Stop", tiempo_fin: "Time is up: {p}", quedan: "{m}:{s} left",
      paso_de: "Step {n} of {t}", anterior: "Previous", siguiente: "Next", marcar: "Mark done", hecho: "Done", ver_lista: "See list", uno_a_uno: "One step at a time",
      checklist_previo: "Before you start", conceptos: "Concepts", tips: "Workflow tips", si_pasa: "If this happens", revisa: "Check this",
      proyectos: "My projects", sin_proy: "No saved projects yet. Calculate measurements and use “Save as project”.", buscar: "Search by name or technique",
      estado: "Status", e_borrador: "Draft", e_curso: "In progress", e_terminado: "Finished", todos: "All", duplicar: "Duplicate", copia_de: "Copy of {n}",
      eliminar_proy: "The project will be deleted with its notes, photos and costs.", notas: "Notes", notas_ayuda: "Which step you stopped at, changes, ideas. Saved automatically.",
      fotos: "Photos", foto_add: "Add photo", foto_nota: "Photo note (optional)", foto_borrar: "Delete this photo?", galeria: "My gallery", abrir_calc: "Open in the calculator",
      privados: "Your projects are private: they stay only on this device.",
      costos: "Cost estimate", costos_ayuda: "Add each material with its unit price. The total updates instantly.", moneda: "Currency",
      para: "For", general: "General (no project)", item: "Material", cantidad: "Quantity", precio: "Unit price", subtotal: "Subtotal", agregar: "Add material",
      sugeridos: "Add the technique's materials", extra: "Extra costs (glue, thread, consumables)", extra_pct: "Percentage", extra_monto: "Fixed amount", total: "Total",
      compras: "Shopping list", pendientes: "{n} to buy", comprado: "Bought", vaciar: "Clear list", vaciar_conf: "All materials in this estimate will be deleted.",
      imprimir: "Print or save as PDF", sin_items: "No materials yet.",
      mas: "More tools", reparar: "Repair a book", reparar_desc: "Six common problems and how to fix them.", reparar_aviso: "Repair restores a book's function. Restoration is a historical or aesthetic intervention that should be done by a specialist, especially for old or valuable books.",
      sintomas: "Symptoms", causas: "Causes", pasos: "Steps", materiales: "Materials", comparar: "Compare techniques", comparar_desc: "Difficulty, time, tools and best use.",
      dificultad: "Difficulty", tiempo: "Time", herramientas: "Tools", tipo: "Type", ideal: "Best for", horas: "{n} h",
      conceptos_desc: "Key words explained simply.", plantilla_desc: "Full-size piercing marks.", mis_mat: "My materials", mis_mat_desc: "Boards, cloths and papers you use often.",
      mat_nombre: "Name", mat_tipo: "Type", mat_medidas: "Size or thickness", mat_notas: "Notes", t_carton: "Board", t_tela: "Cloth", t_papel: "Paper", t_otro: "Other", copiar: "Copy size", copiado: "Copied.",
      falta_nombre: "Write a name.", dedicatoria: "Dedicated to my goddaughter, who caught my love of bookbinding. Open to anyone who wants to use it.",
      volver: "Back", mm: "mm"
    },
    pt: {
      n_inicio: "Início", n_tecnicas: "Calcular", n_proyectos: "Projetos", n_costos: "Custos", n_mas: "Mais",
      lema: "Calcule medidas exatas e siga cada técnica passo a passo, com calma.",
      elige: "Escolha uma técnica", basicas: "Técnicas básicas", curvas: "Lombada arredondada (avançado)", recientes: "Cálculos recentes", retomar: "Retomar projeto",
      t_medidas: "Medidas", t_pasos: "Passos", t_materiales: "Materiais", t_consejos: "Dicas", t_errores: "Erros",
      datos: "Dados do livro", alto: "Altura da folha (mm)", ancho: "Largura da folha (mm)", formato: "Formato rápido",
      lomo_modo: "Como você sabe a lombada?", lomo_mido: "Medi", lomo_calc: "Calcular pelas páginas", grosor: "Espessura do miolo (mm)",
      grosor_ayuda: "Meça o miolo costurado e prensado.", paginas: "Número de páginas", gramaje: "Gramatura do papel (g/m²)", cosido: "É costurado (soma 10 % pela linha)",
      carton: "Espessura do papelão (mm)", ceja: "Seixa (mm)", material: "Material do forro", mat_papel: "Papel", mat_tela: "Tecido", mat_cuero: "Couro", mat_cartulina: "Cartolina",
      espesor: "Espessura do material (mm)", espesor_ayuda: "Papel ≈ 0,1 · tecido ≈ 0,3 · couro ≈ 0,8–1,2", solapas: "Com orelhas", solapa: "Largura de cada orelha (mm)",
      articulada: "Capa articulada", subtipo: "Variante", franja: "Tecido da lombada sobre cada capa (mm)",
      res_bloque: "Medidas do miolo", res_carton: "Cortes de papelão", res_forro: "Cortes de forro", res_guarda: "Papel de guarda", res_notas: "Notas do mestre",
      pieza: "Peça", cant: "Qtd.", medida: "Altura × largura", formula: "Cálculo", lomo_est: "Lombada estimada: {g} mm ({h} folhas × {e} mm{c})", lomo_cos: " + 10 % pela costura",
      p_tapa: "Capa", p_lomo: "Lombada", p_lomera: "Lombada (cartolina)", p_cubierta: "Capa", p_tira: "Tira da lombada", p_tapa_princ: "Capa principal", p_forro: "Forro", p_forro_tapa: "Forro da capa", p_forro_lomo: "Forro da lombada",
      p_franja: "Faixa de tecido da lombada", p_papel_lat: "Papel de cada capa", p_guarda: "Guarda", sin_carton: "Esta técnica não usa papelão.",
      g_doble: "Folha dupla: {a} × {b} mm (2 × largura). Tire 2–3 mm da metade colada na capa para não travar a charneira. É a ponte mecânica entre miolo e capa: obrigatória.",
      g_simple: "Opcional, estética ou de proteção. Folha simples: {a} × {b} mm.", g_cortesia: "Opcional: folha de cortesia de {a} × {b} mm colada no primeiro caderno.",
      n_fibra: "Corte todas as peças com a fibra paralela à lombada.", n_ceja: "Seixa de {c} mm na cabeça, no pé e na frente.", n_bisagra: "Espaço da charneira: {b} mm (2 × {t} + 1).",
      n_esquinas: "Cantos do forro: corte na diagonal deixando {e} mm (1,5 × espessura do papelão).", n_cuero: "Couro com mais de 0,8 mm: rebaixe nas viradas e cantos.",
      n_vuelta: "Virada de {v} mm para dentro.", n_bradel: "Espaço fixo de 4 mm entre capas e lombada ao forrar.", n_curvo: "Lombada após arredondar: {r} mm (+25–30 %). Encaixe: {k} mm (um pouco mais que o papelão). Espaço entre papelões e lombada: 8 mm.",
      n_copta: "Capas do tamanho exato das folhas (seixa zero). Sem papelão de lombada.", n_japo: "Seixa mínima de 1 mm.", n_japo_art: "Espaço de 2 mm entre tira da lombada e capa principal.", n_belga: "Lombada 2 mm mais larga que o miolo.",
      n_romana: "À romana: o encaixe é formado para fora e a capa se apoia nele.", n_holandesa: "Holandesa: lombada em tecido e laterais em papel.",
      diagrama: "Diagrama em escala", leyenda_corte: "Corte", leyenda_doblez: "Dobra", leyenda_costura: "Costura", diag_ayuda: "Proporção real; não é para imprimir em tamanho real.",
      guardar_proy: "Salvar como projeto", nombre_proy: "Nome do projeto", guardado_proy: "Projeto salvo.", hoja_taller: "Imprimir folha de oficina",
      plantilla: "Gabarito de furação", estaciones: "Estações de costura", margen_cp: "Distância da cabeça e do pé (mm)", distancia_lomo: "Distância da lombada (mm)",
      plant_ayuda: "Imprima a 100 % (sem “ajustar à página”). Confira a linha de 50 mm com uma régua.", plant_imprimir: "Imprimir gabarito", control: "Linha de controle: 50 mm",
      temporizador: "Temporizador", iniciar: "Iniciar {m} min", detener: "Parar", tiempo_fin: "O tempo acabou: {p}", quedan: "Faltam {m}:{s}",
      paso_de: "Passo {n} de {t}", anterior: "Anterior", siguiente: "Próximo", marcar: "Marcar feito", hecho: "Feito", ver_lista: "Ver lista", uno_a_uno: "Um passo de cada vez",
      checklist_previo: "Antes de começar", conceptos: "Conceitos", tips: "Dicas de fluxo", si_pasa: "Se acontecer isto", revisa: "Confira isto",
      proyectos: "Meus projetos", sin_proy: "Você ainda não salvou projetos. Calcule medidas e use “Salvar como projeto”.", buscar: "Buscar por nome ou técnica",
      estado: "Estado", e_borrador: "Rascunho", e_curso: "Em andamento", e_terminado: "Concluído", todos: "Todos", duplicar: "Duplicar", copia_de: "Cópia de {n}",
      eliminar_proy: "O projeto será apagado com suas notas, fotos e custos.", notas: "Notas", notas_ayuda: "Em que passo parou, mudanças, ideias. Salva sozinho.",
      fotos: "Fotos", foto_add: "Adicionar foto", foto_nota: "Nota da foto (opcional)", foto_borrar: "Apagar esta foto?", galeria: "Minha galeria", abrir_calc: "Abrir na calculadora",
      privados: "Seus projetos são privados: ficam só neste aparelho.",
      costos: "Estimativa de custos", costos_ayuda: "Adicione cada material com seu preço unitário. O total é calculado na hora.", moneda: "Moeda",
      para: "Para", general: "Geral (sem projeto)", item: "Material", cantidad: "Quantidade", precio: "Preço unitário", subtotal: "Subtotal", agregar: "Adicionar material",
      sugeridos: "Adicionar materiais da técnica", extra: "Gastos adicionais (cola, linha, consumíveis)", extra_pct: "Porcentagem", extra_monto: "Valor fixo", total: "Total",
      compras: "Lista de compras", pendientes: "{n} pendentes", comprado: "Comprado", vaciar: "Esvaziar lista", vaciar_conf: "Todos os materiais desta estimativa serão apagados.",
      imprimir: "Imprimir ou salvar PDF", sin_items: "Ainda não há materiais.",
      mas: "Mais ferramentas", reparar: "Consertar um livro", reparar_desc: "Seis problemas comuns e como resolvê-los.", reparar_aviso: "Consertar é devolver a função a um livro. Restaurar é uma intervenção histórica ou estética que deve ser feita por especialista, sobretudo em livros antigos ou valiosos.",
      sintomas: "Sintomas", causas: "Causas", pasos: "Passos", materiales: "Materiais", comparar: "Comparar técnicas", comparar_desc: "Dificuldade, tempo, ferramentas e uso ideal.",
      dificultad: "Dificuldade", tiempo: "Tempo", herramientas: "Ferramentas", tipo: "Tipo", ideal: "Ideal para", horas: "{n} h",
      conceptos_desc: "Palavras-chave explicadas de forma simples.", plantilla_desc: "Marcas de furação em tamanho real.", mis_mat: "Meus materiais", mis_mat_desc: "Papelões, tecidos e papéis que você usa sempre.",
      mat_nombre: "Nome", mat_tipo: "Tipo", mat_medidas: "Medidas ou espessura", mat_notas: "Notas", t_carton: "Papelão", t_tela: "Tecido", t_papel: "Papel", t_otro: "Outro", copiar: "Copiar medidas", copiado: "Copiado.",
      falta_nombre: "Escreva um nome.", dedicatoria: "Dedicado à minha afilhada, a quem passei o gosto por encadernar. Aberto a quem quiser usar.",
      volver: "Voltar", mm: "mm"
    }
  };

  /* ---------- Utilidades ---------- */
  const g = (k, d) => K.get(k, d);
  const tec = id => TECNICAS.find(x => x.id === id);
  const r1 = x => Math.round(x * 10) / 10;
  const n = x => r1(x).toLocaleString(K.lang === "pt" ? "pt-BR" : K.lang === "en" ? "en" : "es-CL");
  const estrellas = d => '<span class="chip" aria-label="' + t("dificultad") + " " + d + '/5">' + "★".repeat(d) + "☆".repeat(5 - d) + "</span>";
  const BASE = { alto: 210, ancho: 148, lomoModo: "calc", grosor: 12, paginas: 96, gramaje: 90, cosido: true, carton: 2, ceja: 3, material: "tela", espesor: 0.3, vuelta: 15, solapas: false, solapa: 70, articulada: false, subtipo: "americana", franja: 25 };
  const proyectos = () => g("proyectos", []);
  const proyecto = id => proyectos().find(p => p.id === id);
  async function guardarProyecto(p) { const ps = proyectos(); const i = ps.findIndex(x => x.id === p.id); if (i < 0) ps.push(p); else ps[i] = p; await K.set("proyectos", ps.slice()); }
  const fmtMoneda = (v, m) => { try { return new Intl.NumberFormat(K.lang === "pt" ? "pt-BR" : K.lang === "en" ? "en" : "es-CL", { style: "currency", currency: m, maximumFractionDigits: ["CLP", "COP", "PEN", "ARS", "UYU"].includes(m) ? 0 : 2 }).format(v || 0); } catch (e) { return m + " " + n(v); } };

  /* ---------- Cálculo ---------- */
  function calcular(id, e) {
    const T0 = tec(id), A = +e.alto || 0, W = +e.ancho || 0, c = +e.ceja || 0, tc = +e.carton || 0, v = e.material === "cuero" ? 18 : (+e.vuelta || 15);
    let G = +e.grosor || 0, lomoTxt = "";
    if (e.lomoModo === "calc") {
      const hojas = Math.ceil((+e.paginas || 0) / 2), esp = (+e.gramaje || 80) * 1.25 / 1000;
      G = hojas * esp * (e.cosido ? 1.1 : 1);
      lomoTxt = t("lomo_est", { g: n(G), h: hojas, e: (Math.round(esp * 1000) / 1000).toLocaleString(K.lang === "en" ? "en" : "es-CL"), c: e.cosido ? t("lomo_cos") : "" });
    }
    const em = (+e.espesor || 0);
    const R = { G, lomoTxt, bloque: [[t("alto"), A], [t("ancho"), W], [t("grosor"), r1(G)]], carton: [], forro: [], notas: [t("n_fibra")], piezas: [], guarda: "" };
    const pz = (lista, nombre, cant, alto, ancho, formula) => lista.push({ nombre, cant, alto: r1(alto), ancho: r1(ancho), formula });
    const fx = (txt, vals) => txt + " = " + vals.map(x => typeof x === "number" ? n(x) : x).join(" ");
    const tipoG = T0.guarda;
    if (tipoG === "doble") R.guarda = t("g_doble", { a: n(A), b: n(2 * W) });
    else if (tipoG === "simple") R.guarda = t("g_simple", { a: n(A), b: n(W) });
    else R.guarda = t("g_cortesia", { a: n(A), b: n(W) });
    const H = A + 2 * c;
    if (id === "carton") {
      const b = 2 * tc + 1, wt = W + c - b, Gs = G + 2 * em;
      pz(R.carton, t("p_tapa"), 2, H, wt, fx("A + 2c ; W + c − (2t+1)", [n(A) + " + " + n(2 * c) + " ; " + n(W) + " + " + n(c) + " − " + n(b)]));
      pz(R.carton, t("p_lomo"), 1, H, Gs, n(G) + (em ? " + 2 × " + n(em) : ""));
      const FW = 2 * wt + 2 * b + Gs + 2 * v, FH = H + 2 * v;
      pz(R.forro, t("p_forro"), 1, FH, FW, "2 × " + n(wt) + " + 2 × " + n(b) + " + " + n(Gs) + " + 2 × " + v);
      R.notas.push(t("n_ceja", { c }), t("n_bisagra", { b: n(b), t: n(tc) }), t("n_vuelta", { v }), t("n_esquinas", { e: n(1.5 * tc) }));
      R.diag = { tipo: "caso", FW, FH, v, tapas: [[v, wt], [v + wt + b, Gs], [v + wt + 2 * b + Gs, wt]], H };
    } else if (id === "bradel") {
      const b = 4, wt = W + c - b;
      pz(R.carton, t("p_tapa"), 2, H, wt, "W + c − 4 = " + n(W) + " + " + n(c) + " − 4");
      pz(R.carton, t("p_lomera"), 1, H, G, n(G));
      const FW = 2 * wt + 2 * b + G + 2 * v, FH = H + 2 * v;
      pz(R.forro, t("p_forro"), 1, FH, FW, "2 × " + n(wt) + " + 2 × 4 + " + n(G) + " + 2 × " + v);
      R.notas.push(t("n_ceja", { c }), t("n_bradel"), t("n_vuelta", { v }), t("n_esquinas", { e: n(1.5 * tc) }));
      R.diag = { tipo: "caso", FW, FH, v, tapas: [[v, wt], [v + wt + b, G], [v + wt + 2 * b + G, wt]], H };
    } else if (id === "curvo") {
      const Rr = G * 1.275, k = tc + 0.5, gap = 8, wt = W + c - k;
      pz(R.carton, t("p_tapa"), 2, H, wt, "W + c − cajo = " + n(W) + " + " + n(c) + " − " + n(k));
      pz(R.carton, t("p_lomera"), 1, H, Rr, n(G) + " × 1,275");
      const FW = 2 * wt + 2 * gap + Rr + 2 * v, FH = H + 2 * v;
      if (e.subtipo === "holandesa") {
        const fr = +e.franja || 25, FT = Rr + 2 * (gap + fr) ;
        pz(R.forro, t("p_franja"), 1, FH, FT, n(Rr) + " + 2 × (8 + " + n(fr) + ")");
        pz(R.forro, t("p_papel_lat"), 2, FH, wt - fr + 3 + v, n(wt) + " − " + n(fr) + " + 3 + " + v);
        R.notas.push(t("n_holandesa"));
      } else pz(R.forro, t("p_forro"), 1, FH, FW, "2 × " + n(wt) + " + 2 × 8 + " + n(Rr) + " + 2 × " + v);
      if (e.subtipo === "romana") R.notas.push(t("n_romana"));
      R.notas.push(t("n_curvo", { r: n(Rr), k: n(k) }), t("n_ceja", { c }), t("n_vuelta", { v }), t("n_esquinas", { e: n(1.5 * tc) }));
      R.diag = { tipo: "caso", FW, FH, v, tapas: [[v, wt], [v + wt + gap, Rr], [v + wt + 2 * gap + Rr, wt]], H };
    } else if (id === "rustica") {
      const sol = e.solapas ? +e.solapa || 0 : 0, CW = 2 * W + G + 2 * sol;
      pz(R.forro, t("p_cubierta"), 1, A, CW, "2 × " + n(W) + " + " + n(G) + (sol ? " + 2 × " + n(sol) : ""));
      R.carton = null;
      R.diag = { tipo: "rustica", FW: CW, FH: A, pliegues: sol ? [sol, sol + W, sol + W + G, sol + 2 * W + G] : [W, W + G] };
    } else if (id === "japonesa") {
      const HH = A + 2, WW = W + 1;
      if (e.articulada) {
        pz(R.carton, t("p_tira"), 2, HH, 15, "15");
        pz(R.carton, t("p_tapa_princ"), 2, HH, WW - 15 - 2, n(WW) + " − 15 − 2");
        R.notas.push(t("n_japo_art"));
        R.diag = { tipo: "piezas", piezas: [[HH, 15], [HH, WW - 17]], gap: 2 };
      } else { pz(R.carton, t("p_tapa"), 2, HH, WW, "A + 2 ; W + 1"); R.diag = { tipo: "piezas", piezas: [[HH, WW]] }; }
      pz(R.forro, t("p_forro_tapa"), 2, HH + 2 * v, WW + 2 * v, "+ 2 × " + v);
      R.notas.push(t("n_japo"));
    } else if (id === "copta") {
      pz(R.carton, t("p_tapa"), 2, A, W, "A ; W");
      pz(R.forro, t("p_forro_tapa"), 2, A + 2 * v, W + 2 * v, "+ 2 × " + v);
      R.notas.push(t("n_copta"));
      R.diag = { tipo: "piezas", piezas: [[A, W]] };
    } else if (id === "belga") {
      pz(R.carton, t("p_tapa"), 2, H, W + c, "A + 2c ; W + c");
      pz(R.carton, t("p_lomo"), 1, H, G + 2, n(G) + " + 2");
      pz(R.forro, t("p_forro_tapa"), 2, H + 2 * v, W + c + 2 * v, "+ 2 × " + v);
      pz(R.forro, t("p_forro_lomo"), 1, H + 2 * v, G + 2 + 2 * v, "+ 2 × " + v);
      R.notas.push(t("n_belga"), t("n_ceja", { c }), t("n_vuelta", { v }));
      R.diag = { tipo: "piezas", piezas: [[H, W + c], [H, G + 2], [H, W + c]], gap: 6 };
    }
    if (e.material === "cuero" && em > 0.8) R.notas.push(t("n_cuero"));
    return R;
  }

  /* ---------- Diagrama SVG (corte: verde continuo; doblez: naranja discontinuo; costura: violeta punteado) ---------- */
  const COL = { corte: "#2E7D32", doblez: "#B85C00", costura: "#6A3D9A" };
  function diagrama(R) {
    const d = R.diag; if (!d) return "";
    const pad = 6; let w, h, body = "";
    const rect = (x, y, ww, hh, tipo) => '<rect x="' + x + '" y="' + y + '" width="' + ww + '" height="' + hh + '" fill="none" stroke="' + COL[tipo] + '" stroke-width="' + (tipo === "corte" ? 1.4 : 1.1) + '"' + (tipo === "doblez" ? ' stroke-dasharray="5 3"' : tipo === "costura" ? ' stroke-dasharray="1 3" stroke-linecap="round"' : "") + ' vector-effect="non-scaling-stroke"/>';
    const lineaV = (x, y1, y2, tipo) => '<line x1="' + x + '" x2="' + x + '" y1="' + y1 + '" y2="' + y2 + '" stroke="' + COL[tipo] + '" stroke-width="1.1" stroke-dasharray="5 3" vector-effect="non-scaling-stroke"/>';
    if (d.tipo === "caso") {
      w = d.FW; h = d.FH; body += rect(pad, pad, d.FW, d.FH, "corte");
      d.tapas.forEach(([x, ww]) => { body += rect(pad + x, pad + d.v, ww, d.H, "doblez"); });
    } else if (d.tipo === "rustica") {
      w = d.FW; h = d.FH; body += rect(pad, pad, w, h, "corte"); d.pliegues.forEach(x => { body += lineaV(pad + x, pad, pad + h, "doblez"); });
    } else {
      const gap = d.gap || 6; let x = pad; h = Math.max(...d.piezas.map(p => p[0])); w = d.piezas.reduce((s, p) => s + p[1] + gap, -gap);
      d.piezas.forEach(([hh, ww]) => { body += rect(x, pad, ww, hh, "corte"); x += ww + gap; });
    }
    return '<svg viewBox="0 0 ' + (w + 2 * pad) + " " + (h + 2 * pad) + '" style="width:100%;max-height:340px;background:#fff;border-radius:8px;border:1px solid var(--borde)" role="img" aria-label="' + esc(t("diagrama")) + '">' + body + "</svg>" +
      '<p class="peq fila" style="margin-top:.4rem"><span><svg width="34" height="8" aria-hidden="true"><line x1="0" x2="34" y1="4" y2="4" stroke="' + COL.corte + '" stroke-width="2"/></svg> ' + t("leyenda_corte") + '</span><span><svg width="34" height="8" aria-hidden="true"><line x1="0" x2="34" y1="4" y2="4" stroke="' + COL.doblez + '" stroke-width="2" stroke-dasharray="6 3"/></svg> ' + t("leyenda_doblez") + '</span><span><svg width="34" height="8" aria-hidden="true"><line x1="0" x2="34" y1="4" y2="4" stroke="' + COL.costura + '" stroke-width="2.5" stroke-dasharray="1 4" stroke-linecap="round"/></svg> ' + t("leyenda_costura") + '</span></p><p class="peq suave">' + t("diag_ayuda") + "</p>";
  }

  /* ---------- Temporizador global ---------- */
  let timer = null;
  function iniciarTimer(min, paso) {
    detenerTimer();
    const fin = Date.now() + min * 60000;
    let el = document.getElementById("timer"); if (!el) { el = document.createElement("div"); el.id = "timer"; el.className = "nota"; el.setAttribute("role", "timer"); el.style.cssText = "position:sticky;top:3.6rem;z-index:5;display:flex;gap:.6rem;align-items:center;justify-content:space-between"; }
    const pinta = () => { const r = Math.max(0, fin - Date.now()), m = Math.floor(r / 60000), s = Math.floor(r % 60000 / 1000);
      el.innerHTML = "<span>" + ic("reloj", 'style="width:20px;height:20px;vertical-align:-4px"') + " <b>" + esc(paso) + "</b> · " + t("quedan", { m, s: String(s).padStart(2, "0") }) + '</span><button class="btn chico" id="timer-x">' + t("detener") + "</button>";
      el.querySelector("#timer-x").onclick = detenerTimer;
      if (r <= 0) { detenerTimer(); K.toast(t("tiempo_fin", { p: paso })); if (navigator.vibrate) navigator.vibrate([300, 150, 300]); } };
    const main = document.getElementById("k-main"); if (main) main.prepend(el);
    pinta(); timer = { id: setInterval(pinta, 1000), el };
  }
  function detenerTimer() { if (timer) { clearInterval(timer.id); timer.el.remove(); timer = null; } }
  function reubicarTimer() { if (timer) { const main = document.getElementById("k-main"); if (main && !main.contains(timer.el)) main.prepend(timer.el); } }

  /* ---------- Vistas ---------- */
  function tarjetaTec(x) {
    return '<a class="tarjeta" href="#/tecnica/' + x.id + '" style="display:block;color:inherit;text-decoration:none"><h3>' + esc(L(x.nombre)) + '</h3><p class="fila">' + estrellas(x.dif) + '<span class="chip">' + t("horas", { n: x.horas }) + '</span></p><p class="peq">' + esc(L(x.tipo)) + "</p></a>";
  }
  function vInicio() {
    const rec = g("recientes", []).slice(0, 4), ps = proyectos().filter(p => p.estado !== "terminado").slice(-1);
    return "<h1>" + esc(L(APPDEF.nombre)) + '</h1><p class="suave">' + t("lema") + "</p>" +
      (ps.length ? '<div class="tarjeta"><h2>' + t("retomar") + "</h2><p><b>" + esc(ps[0].nombre) + "</b> · " + esc(L(tec(ps[0].tecnica).nombre)) + '</p><a class="btn primario" href="#/proyecto/' + ps[0].id + '">' + t("retomar") + "</a></div>" : "") +
      "<h2>" + t("basicas") + '</h2><div class="rejilla">' + TECNICAS.filter(x => x.grupo === "basica").map(tarjetaTec).join("") + "</div>" +
      "<h2>" + t("curvas") + '</h2><div class="rejilla">' + TECNICAS.filter(x => x.grupo === "curvo").map(tarjetaTec).join("") + '<a class="tarjeta" href="#/reparar" style="display:block;color:inherit;text-decoration:none"><h3>' + t("reparar") + '</h3><p class="peq">' + t("reparar_desc") + "</p></a></div>" +
      (rec.length ? '<div class="tarjeta k-ocultar-en-enfoque"><h2>' + t("recientes") + "</h2><ul>" + rec.map(r => '<li><a href="#/tecnica/' + r.tecnica + '">' + esc(L(tec(r.tecnica).nombre)) + "</a> · " + n(r.e.alto) + " × " + n(r.e.ancho) + " mm</li>").join("") + "</ul></div>" : "") +
      '<p class="nota ok k-ocultar-en-enfoque">' + ic("candado", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("privados") + "</p>";
  }
  function vTecnicas() { return "<h1>" + t("elige") + '</h1><div class="rejilla">' + TECNICAS.map(tarjetaTec).join("") + "</div>"; }

  let pestana = "medidas", unoAUno = false, ultimaVista = "";
  function formulario(x, e) {
    const num = (k, et, ayuda, paso) => '<div><label for="f-' + k + '">' + et + (ayuda ? '<span class="ayuda">' + ayuda + "</span>" : "") + '</label><input id="f-' + k + '" data-k="' + k + '" type="number" inputmode="decimal" min="0" step="' + (paso || 1) + '" value="' + e[k] + '"></div>';
    const chk = (k, et) => '<label class="casilla"><input type="checkbox" data-k="' + k + '"' + (e[k] ? " checked" : "") + "> " + et + "</label>";
    const sel = (k, et, ops) => '<div><label for="f-' + k + '">' + et + '</label><select id="f-' + k + '" data-k="' + k + '">' + ops.map(([v, txt]) => '<option value="' + v + '"' + (e[k] === v ? " selected" : "") + ">" + esc(txt) + "</option>").join("") + "</select></div>";
    const rej = h => '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:.2rem 1rem">' + h + "</div>";
    const usaCarton = !["rustica"].includes(x.id), usaCeja = ["carton", "bradel", "curvo", "belga"].includes(x.id);
    return '<form class="tarjeta" id="calc" onsubmit="return false"><h2>' + t("datos") + "</h2>" +
      '<span class="etiqueta">' + t("formato") + '</span><div class="k-opciones">' + PAPELES.map(([nm, w, h]) => '<button type="button" class="btn chico" data-fmt="' + w + "x" + h + '">' + nm + " (" + w + "×" + h + ")</button>").join("") + "</div>" +
      rej(num("alto", t("alto")) + num("ancho", t("ancho"))) +
      '<fieldset class="k-grupo" style="margin-top:.8rem"><legend>' + t("lomo_modo") + '</legend><div class="k-opciones">' +
      '<label class="casilla" style="margin:0 1rem 0 0"><input type="radio" name="lm" data-k="lomoModo" value="mido"' + (e.lomoModo === "mido" ? " checked" : "") + "> " + t("lomo_mido") + '</label><label class="casilla" style="margin:0"><input type="radio" name="lm" data-k="lomoModo" value="calc"' + (e.lomoModo === "calc" ? " checked" : "") + "> " + t("lomo_calc") + "</label></div>" +
      (e.lomoModo === "mido" ? rej(num("grosor", t("grosor"), t("grosor_ayuda"), 0.5)) : rej(num("paginas", t("paginas")) + num("gramaje", t("gramaje"))) + chk("cosido", t("cosido"))) + "</fieldset>" +
      rej((usaCarton ? num("carton", t("carton"), "", 0.1) : "") + (usaCeja ? num("ceja", t("ceja"), "", 0.5) : "") +
        (x.id !== "rustica" ? sel("material", t("material"), [["papel", t("mat_papel")], ["tela", t("mat_tela")], ["cuero", t("mat_cuero")]]) + num("espesor", t("espesor"), t("espesor_ayuda"), 0.1) : "") +
        (x.subtipos ? sel("subtipo", t("subtipo"), x.subtipos.map(([v, nm]) => [v, L(nm)])) : "") + (x.id === "curvo" && e.subtipo === "holandesa" ? num("franja", t("franja")) : "") +
        (x.id === "rustica" && e.solapas ? num("solapa", t("solapa")) : "")) +
      (x.id === "rustica" ? chk("solapas", t("solapas")) : "") + (x.id === "japonesa" ? chk("articulada", t("articulada")) : "") +
      "</form>";
  }
  function tablaPiezas(lista) {
    return '<div class="tabla-scroll"><table><thead><tr><th>' + t("pieza") + "</th><th>" + t("cant") + "</th><th>" + t("medida") + " (mm)</th><th>" + t("formula") + "</th></tr></thead><tbody>" +
      lista.map(p => "<tr><td>" + esc(p.nombre) + "</td><td>" + p.cant + "</td><td><b>" + n(p.alto) + " × " + n(p.ancho) + '</b></td><td class="peq">' + esc(p.formula) + "</td></tr>").join("") + "</tbody></table></div>";
  }
  function resultados(x, e) {
    const R = calcular(x.id, e);
    return '<section class="tarjeta"><h2>1. ' + t("res_bloque") + "</h2><p>" + R.bloque.map(([k, v]) => k.replace(/\s*\(mm\)/, "") + ": <b>" + n(v) + " mm</b>").join(" · ") + "</p>" + (R.lomoTxt ? '<p class="peq suave">' + esc(R.lomoTxt) + "</p>" : "") + "</section>" +
      '<section class="tarjeta"><h2>2. ' + t("res_carton") + "</h2>" + (R.carton && R.carton.length ? tablaPiezas(R.carton) : "<p>" + t("sin_carton") + "</p>") + "</section>" +
      '<section class="tarjeta"><h2>3. ' + t("res_forro") + "</h2>" + tablaPiezas(R.forro) + '<div style="margin-top:1rem">' + diagrama(R) + "</div></section>" +
      '<section class="tarjeta"><h2>4. ' + t("res_guarda") + "</h2><p>" + esc(R.guarda) + "</p></section>" +
      '<section class="tarjeta"><h2>5. ' + t("res_notas") + "</h2><ul>" + R.notas.map(z => "<li>" + esc(z) + "</li>").join("") + "</ul></section>";
  }
  function listaPasos(x, marcas) {
    const pasos = x.pasos;
    if (unoAUno) {
      const pend = pasos.findIndex((_, k) => !marcas[k]), j = pend < 0 ? pasos.length - 1 : pend, p = pasos[j];

      return '<div class="nota" style="font-size:1.15rem"><p class="peq"><b>' + t("paso_de", { n: j + 1, t: pasos.length }) + '</b></p><div class="barra" aria-hidden="true"><i style="width:' + Math.round(100 * marcas.filter(Boolean).length / pasos.length) + '%"></i></div><p style="margin-top:.7rem">' + esc(A3(p)) + '</p><div class="fila">' +
        '<button class="btn" data-atras="' + j + '"' + (j === 0 ? " disabled" : "") + ">" + ic("flecha_izq") + t("anterior") + '</button><button class="btn primario" data-paso-t="' + j + '">' + ic("check") + (marcas[j] ? t("hecho") : t("marcar")) + "</button>" +
        (p[3] ? '<button class="btn" data-timer="' + p[3] + '" data-tp="' + esc(A3(p)) + '">' + ic("reloj") + t("iniciar", { m: p[3] }) + "</button>" : "") + "</div></div>";
    }
    return '<ol class="pasos" style="list-style:none">' + pasos.map((p, i) => '<li class="' + (marcas[i] ? "hecho" : "") + '"><div style="flex:1"><label class="casilla" style="margin:0"><input type="checkbox" data-paso="' + i + '"' + (marcas[i] ? " checked" : "") + "><span>" + esc(A3(p)) + "</span></label>" +
      (p[3] ? '<button class="btn chico" data-timer="' + p[3] + '" data-tp="' + esc(A3(p)) + '">' + ic("reloj") + t("iniciar", { m: p[3] }) + "</button>" : "") + "</div></li>").join("") + "</ol>";
  }
  function contenidoPestana(x, e, marcas) {
    if (pestana === "medidas") return formulario(x, e) + '<div id="res">' + resultados(x, e) + "</div>" +
      '<p class="fila no-imprimir"><button class="btn primario" id="g-proy">' + ic("mas") + t("guardar_proy") + '</button><button class="btn" onclick="print()">' + ic("imprimir") + t("hoja_taller") + '</button><a class="btn" href="#/plantilla/' + x.id + '">' + t("plantilla") + "</a></p>";
    if (pestana === "pasos") return (x.checklist ? '<details class="tarjeta" open><summary>' + t("checklist_previo") + "</summary>" + x.checklist.map((c, i) => '<label class="casilla"><input type="checkbox" data-pre="' + i + '"' + ((g("pre:" + x.id, [])[i]) ? " checked" : "") + "> " + esc(L(c)) + "</label>").join("") + "</details>" : "") +
      '<section class="tarjeta"><div class="entre"><h2 style="margin:0">' + t("t_pasos") + '</h2><button class="btn chico" id="modo">' + (unoAUno ? t("ver_lista") : t("uno_a_uno")) + '</button></div><div style="margin-top:.8rem">' + listaPasos(x, marcas) + "</div></section>";
    if (pestana === "materiales") return '<section class="tarjeta"><h2>' + t("t_materiales") + "</h2><ul>" + x.materiales.map(m => "<li>" + esc(L(m)) + "</li>").join("") + '</ul><p><a class="btn" href="#/costos" id="a-costos">' + t("sugeridos") + "</a></p></section>";
    if (pestana === "consejos") return '<section class="tarjeta"><h2>' + t("tips") + "</h2><ul>" + TIPS_FLUJO.map(z => "<li>" + esc(L(z)) + "</li>").join("") + "</ul></section>" +
      '<section class="tarjeta"><h2>' + t("conceptos") + "</h2><dl>" + CONCEPTOS.map(([a, b]) => '<dt style="font-weight:700;margin-top:.6rem">' + esc(L(a)) + '</dt><dd style="margin:0">' + esc(L(b)) + "</dd>").join("") + "</dl></section>";
    return '<section class="tarjeta"><h2>' + t("si_pasa") + "</h2>" + x.errores.map(er => '<details class="tarjeta" style="box-shadow:none"><summary>' + esc(A3(er)) + "</summary><p><b>" + t("revisa") + ":</b> " + esc(er[3 + (IDX[K.lang] || 0)]) + "</p></details>").join("") + "</section>";
  }
  function vistaTecnica(id, proyId) {
    const x = tec(id); if (!x) return vTecnicas();
    if (ultimaVista !== id + "|" + proyId) { ultimaVista = id + "|" + proyId; pestana = "medidas"; }
    const p = proyId ? proyecto(proyId) : null;
    const e = Object.assign({}, BASE, p ? p.e : g("entrada:" + id, {}));
    const marcas = p ? (p.pasos || []) : g("pasos:" + id, []);
    const tabs = ["medidas", "pasos", "materiales", "consejos", "errores"];
    return {
      html: (p ? '<p class="no-imprimir"><a href="#/proyecto/' + p.id + '">← ' + esc(p.nombre) + "</a></p>" : '<p class="no-imprimir"><a href="#/tecnicas">← ' + t("elige") + "</a></p>") +
        "<h1>" + esc(L(x.nombre)) + (p ? ' <span class="suave" style="font-weight:400">· ' + esc(p.nombre) + "</span>" : "") + '</h1><p class="fila">' + estrellas(x.dif) + '<span class="chip">' + esc(L(x.tipo)) + "</span></p><p>" + esc(L(x.desc)) + "</p>" +
        '<div class="filtros no-imprimir" role="tablist">' + tabs.map(k => '<button class="btn chico" role="tab" aria-selected="' + (pestana === k) + '" aria-pressed="' + (pestana === k) + '" data-tab="' + k + '">' + t("t_" + k) + "</button>").join("") + "</div>" +
        '<div role="tabpanel">' + contenidoPestana(x, e, marcas) + "</div>",
      montar(c) {
        reubicarTimer();
        c.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { pestana = b.dataset.tab; K.render(); });
        const guardarE = async ne => { if (p) { p.e = ne; await guardarProyecto(p); } else await K.set("entrada:" + id, ne); };
        const form = c.querySelector("#calc");
        if (form) {
          let tm = null;
          const leer = () => { const ne = Object.assign({}, e); form.querySelectorAll("[data-k]").forEach(i => { const k = i.dataset.k; if (i.type === "checkbox") ne[k] = i.checked; else if (i.type === "radio") { if (i.checked) ne[k] = i.value; } else if (i.tagName === "SELECT") ne[k] = i.value; else ne[k] = parseFloat(i.value) || 0; }); return ne; };
          form.addEventListener("input", ev => {
            const ne = leer(); Object.assign(e, ne);
            if (ev.target.type === "radio" || ev.target.type === "checkbox" || ev.target.tagName === "SELECT") { guardarE(ne).then(K.render); return; }
            c.querySelector("#res").innerHTML = resultados(x, ne);
            clearTimeout(tm); tm = setTimeout(async () => { await guardarE(ne); const rec = g("recientes", []).filter(r => r.tecnica !== id); rec.unshift({ tecnica: id, e: ne }); K.set("recientes", rec.slice(0, 6)); }, 700);
          });
          form.querySelectorAll("[data-fmt]").forEach(b => b.onclick = async () => { const [w, h] = b.dataset.fmt.split("x").map(Number); const ne = Object.assign(leer(), { ancho: w, alto: h }); await guardarE(ne); K.render(); });
        }
        const gp = c.querySelector("#g-proy");
        if (gp) gp.onclick = async () => {
          if (p) { K.toast(t("guardado_proy")); return; }
          const nom = await K.dialogo({ titulo: t("guardar_proy"), html: '<label for="pn">' + t("nombre_proy") + '</label><input id="pn" value="' + esc(L(x.nombre)) + " " + new Date().toLocaleDateString() + '">',
            botones: [{ texto: t("cancelar"), valor: null }, { texto: t("guardar"), clase: "primario", leer: d => d.querySelector("#pn").value.trim() }], alAbrir: d => d.querySelector("#pn").select() });
          if (!nom) return;
          const np = { id: "p_" + K.uid(), nombre: nom, tecnica: id, e: Object.assign({}, e), estado: "borrador", notas: "", fotos: [], pasos: [], fecha: Date.now() };
          await guardarProyecto(np); K.toast(t("guardado_proy")); location.hash = "#/proyecto/" + np.id;
        };
        const setMarcas = async m => { if (p) { p.pasos = m; if (p.estado === "borrador" && m.some(Boolean)) p.estado = "curso"; await guardarProyecto(p); } else await K.set("pasos:" + id, m); K.render(); };
        c.querySelectorAll("[data-paso]").forEach(i => i.onchange = () => { const m = x.pasos.map((_, k) => !!marcas[k]); m[+i.dataset.paso] = i.checked; setMarcas(m); });
        c.querySelectorAll("[data-paso-t]").forEach(b => b.onclick = () => { const m = x.pasos.map((_, k) => !!marcas[k]); const k = +b.dataset.pasoT; m[k] = !m[k]; setMarcas(m); });
        c.querySelectorAll("[data-atras]").forEach(b => b.onclick = () => { const m = x.pasos.map((_, k) => !!marcas[k]); const k = +b.dataset.atras; if (k > 0) m[k - 1] = false; setMarcas(m); });
        c.querySelectorAll("[data-pre]").forEach(i => i.onchange = () => { const m = g("pre:" + id, []).slice(); m[+i.dataset.pre] = i.checked; K.set("pre:" + id, m); });
        c.querySelectorAll("[data-timer]").forEach(b => b.onclick = () => iniciarTimer(+b.dataset.timer, b.dataset.tp));
        const md = c.querySelector("#modo"); if (md) md.onclick = () => { unoAUno = !unoAUno; K.render(); };
        const ac = c.querySelector("#a-costos"); if (ac) ac.onclick = () => { costoPara = p ? p.id : "general"; sugerirDe = id; };
      }
    };
  }
  const vTecnica = id => vistaTecnica(id, null);

  /* ---------- Proyectos ---------- */
  let filtroP = { texto: "", estado: "" };
  function vProyectos() {
    const q = filtroP.texto.toLowerCase();
    const ps = proyectos().filter(p => (!filtroP.estado || p.estado === filtroP.estado) && (!q || (p.nombre + " " + L(tec(p.tecnica).nombre)).toLowerCase().includes(q))).slice().reverse();
    const fotos = proyectos().filter(p => p.estado === "terminado").flatMap(p => (p.fotos || []).map(f => Object.assign({ p }, f)));
    return {
      html: "<h1>" + t("proyectos") + '</h1><p class="nota ok">' + ic("candado", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("privados") + "</p>" +
        '<label for="bq">' + t("buscar") + '</label><input id="bq" type="search" value="' + esc(filtroP.texto) + '"><div class="filtros" style="margin-top:.6rem">' +
        [["", t("todos")], ["borrador", t("e_borrador")], ["curso", t("e_curso")], ["terminado", t("e_terminado")]].map(([v, txt]) => '<button class="btn chico" data-fe="' + v + '" aria-pressed="' + (filtroP.estado === v) + '">' + txt + "</button>").join("") + "</div>" +
        (ps.length ? '<div class="rejilla">' + ps.map(p => { const x = tec(p.tecnica), pc = Math.round(100 * (p.pasos || []).filter(Boolean).length / x.pasos.length);
          return '<article class="tarjeta"><h3><a href="#/proyecto/' + p.id + '">' + esc(p.nombre) + '</a></h3><p class="fila"><span class="chip">' + esc(L(x.nombre)) + '</span><span class="chip"><b>' + t("e_" + p.estado) + "</b></span></p><p class=\"peq\">" + n(p.e.alto) + " × " + n(p.e.ancho) + ' mm · ' + pc + '%</p><div class="barra" aria-hidden="true"><i style="width:' + pc + '%"></i></div></article>'; }).join("") + "</div>"
          : '<p class="vacio">' + t("sin_proy") + "</p>") +
        (fotos.length ? "<h2>" + t("galeria") + '</h2><div class="galeria">' + fotos.map(f => '<figure><a href="#/proyecto/' + f.p.id + '"><img class="miniatura" src="' + f.src + '" alt="' + esc(f.nota || f.p.nombre) + '"></a><figcaption>' + esc(f.p.nombre) + "</figcaption></figure>").join("") + "</div>" : ""),
      montar(c) {
        c.querySelector("#bq").addEventListener("input", ev => { filtroP.texto = ev.target.value; const pos = ev.target.selectionStart; K.render(); const i = document.getElementById("bq"); i.focus(); i.setSelectionRange(pos, pos); });
        c.querySelectorAll("[data-fe]").forEach(b => b.onclick = () => { filtroP.estado = b.dataset.fe; K.render(); });
      }
    };
  }
  function vProyecto(id, sub) {
    const p = proyecto(id); if (!p) return vProyectos();
    if (sub === "calc") return vistaTecnica(p.tecnica, id);
    const x = tec(p.tecnica), R = calcular(p.tecnica, Object.assign({}, BASE, p.e));
    return {
      html: '<p class="no-imprimir"><a href="#/proyectos">← ' + t("proyectos") + "</a></p><h1>" + esc(p.nombre) + '</h1><p class="fila"><span class="chip">' + esc(L(x.nombre)) + '</span><span class="chip">' + n(p.e.alto) + " × " + n(p.e.ancho) + " mm</span></p>" +
        '<div class="tarjeta"><label for="pn">' + t("nombre_proy") + '</label><input id="pn" value="' + esc(p.nombre) + '"><label for="pe">' + t("estado") + '</label><select id="pe">' + ["borrador", "curso", "terminado"].map(s => '<option value="' + s + '"' + (p.estado === s ? " selected" : "") + ">" + t("e_" + s) + "</option>").join("") + "</select>" +
        '<p class="fila no-imprimir" style="margin-top:1rem"><a class="btn primario" href="#/proyecto/' + p.id + '/calc">' + t("abrir_calc") + '</a><a class="btn" href="#/costos" id="pc">' + t("n_costos") + '</a><button class="btn" id="dup">' + t("duplicar") + '</button><button class="btn peligro" id="del">' + ic("basura") + t("eliminar") + "</button></p></div>" +
        '<section class="tarjeta"><h2>' + t("res_carton") + "</h2>" + (R.carton && R.carton.length ? tablaPiezas(R.carton) : "<p>" + t("sin_carton") + "</p>") + "<h2 style='margin-top:1rem'>" + t("res_forro") + "</h2>" + tablaPiezas(R.forro) + "<p>" + esc(R.guarda) + "</p></section>" +
        '<section class="tarjeta"><h2><label for="pno" style="margin:0">' + t("notas") + '</label></h2><p class="peq suave">' + t("notas_ayuda") + '</p><textarea id="pno">' + esc(p.notas || "") + "</textarea></section>" +
        '<section class="tarjeta"><div class="entre"><h2 style="margin:0">' + t("fotos") + '</h2><button class="btn no-imprimir" id="foto">' + ic("foto") + t("foto_add") + '</button></div><div class="galeria" style="margin-top:.8rem">' +
        (p.fotos || []).map(f => '<figure><img class="miniatura" src="' + f.src + '" alt="' + esc(f.nota || p.nombre) + '"><figcaption>' + esc(f.nota || "") + ' <button class="btn chico icono no-imprimir" data-bf="' + f.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></figcaption></figure>").join("") + "</div></section>" +
        '<p class="no-imprimir"><button class="btn" onclick="print()">' + ic("imprimir") + t("imprimir") + "</button></p>",
      montar(c) {
        let tm = null; const guarda = () => { clearTimeout(tm); tm = setTimeout(() => { p.nombre = c.querySelector("#pn").value.trim() || p.nombre; p.notas = c.querySelector("#pno").value; guardarProyecto(p); }, 600); };
        c.querySelector("#pn").addEventListener("input", guarda); c.querySelector("#pno").addEventListener("input", guarda);
        c.querySelector("#pe").onchange = async ev => { p.estado = ev.target.value; await guardarProyecto(p); K.render(); };
        c.querySelector("#pc").onclick = () => { costoPara = p.id; };
        c.querySelector("#dup").onclick = async () => { const np = JSON.parse(JSON.stringify(p)); np.id = "p_" + K.uid(); np.nombre = t("copia_de", { n: p.nombre }); np.estado = "borrador"; np.pasos = []; np.fotos = []; await guardarProyecto(np); location.hash = "#/proyecto/" + np.id; };
        c.querySelector("#del").onclick = async () => { if (!(await K.confirmar(t("eliminar_proy"), { peligro: true, si: t("eliminar") }))) return; await K.set("proyectos", proyectos().filter(z => z.id !== p.id)); const cs = Object.assign({}, g("costos", {})); delete cs[p.id]; await K.set("costos", cs); location.hash = "#/proyectos"; };
        c.querySelector("#foto").onclick = async () => {
          const f = await K.leerArchivo("image/*"); if (!f) return;
          try { const src = await K.imagen(f, 1200);
            const nota = await K.dialogo({ titulo: t("foto_add"), html: '<img src="' + src + '" alt="" style="max-height:240px;border-radius:8px"><label for="fn">' + t("foto_nota") + '</label><input id="fn">', botones: [{ texto: t("cancelar"), valor: null }, { texto: t("guardar"), clase: "primario", leer: d => d.querySelector("#fn").value }] });
            if (nota === null) return; p.fotos = (p.fotos || []).concat({ id: K.uid(), src, nota, fecha: Date.now() }); await guardarProyecto(p); K.render();
          } catch (err) { K.toast(err.message); }
        };
        c.querySelectorAll("[data-bf]").forEach(b => b.onclick = async () => { if (await K.confirmar(t("foto_borrar"), { peligro: true, si: t("eliminar") })) { p.fotos = p.fotos.filter(f => f.id !== b.dataset.bf); await guardarProyecto(p); K.render(); } });
      }
    };
  }

  /* ---------- Costos y compras ---------- */
  let costoPara = "general", sugerirDe = null;
  function vCostos() {
    const todos = g("costos", {}), clave = proyecto(costoPara) ? costoPara : "general";
    const C = Object.assign({ items: [], extraTipo: "pct", extra: 10 }, todos[clave] || {}), moneda = g("moneda", "CLP");
    const guardarC = async () => { const o = Object.assign({}, g("costos", {})); o[clave] = C; await K.set("costos", o); };
    if (sugerirDe) { const x = tec(sugerirDe); sugerirDe = null; x.materiales.forEach(m => { const nm = L(m); if (!C.items.some(i => i.nombre === nm)) C.items.push({ id: K.uid(), nombre: nm, cant: 1, precio: 0, comprado: false }); }); guardarC(); }
    const sub = C.items.reduce((s, i) => s + (+i.cant || 0) * (+i.precio || 0), 0), extra = C.extraTipo === "pct" ? sub * (+C.extra || 0) / 100 : (+C.extra || 0), total = sub + extra;
    const pend = C.items.filter(i => !i.comprado).length;
    return {
      html: "<h1>" + t("costos") + '</h1><p class="suave">' + t("costos_ayuda") + '</p><div class="tarjeta"><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))"><div><label for="cp">' + t("para") + '</label><select id="cp"><option value="general">' + t("general") + "</option>" +
        proyectos().map(p => '<option value="' + p.id + '"' + (clave === p.id ? " selected" : "") + ">" + esc(p.nombre) + "</option>").join("") + '</select></div><div><label for="cm">' + t("moneda") + '</label><select id="cm">' + MONEDAS.map(m => '<option' + (m === moneda ? " selected" : "") + ">" + m + "</option>").join("") + "</select></div></div></div>" +
        '<section class="tarjeta"><div class="tabla-scroll"><table><thead><tr><th>' + t("item") + "</th><th>" + t("cantidad") + "</th><th>" + t("precio") + "</th><th>" + t("subtotal") + '</th><th><span class="sr">' + t("eliminar") + "</span></th></tr></thead><tbody>" +
        (C.items.length ? C.items.map(i => '<tr><td><input aria-label="' + t("item") + '" data-i="' + i.id + '" data-c="nombre" value="' + esc(i.nombre) + '" style="min-width:12rem"></td><td><input aria-label="' + t("cantidad") + '" type="number" min="0" step="any" data-i="' + i.id + '" data-c="cant" value="' + i.cant + '" style="width:6rem"></td><td><input aria-label="' + t("precio") + '" type="number" min="0" step="any" data-i="' + i.id + '" data-c="precio" value="' + i.precio + '" style="width:8rem"></td><td data-sub="' + i.id + '">' + fmtMoneda(i.cant * i.precio, moneda) + '</td><td><button class="btn chico icono" data-del="' + i.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></td></tr>").join("") : '<tr><td colspan="5" class="suave">' + t("sin_items") + "</td></tr>") +
        '</tbody></table></div><p class="fila no-imprimir" style="margin-top:.8rem"><button class="btn" id="add">' + ic("mas") + t("agregar") + '</button><select id="sug" aria-label="' + t("sugeridos") + '"><option value="">' + t("sugeridos") + "…</option>" + TECNICAS.map(x => '<option value="' + x.id + '">' + esc(L(x.nombre)) + "</option>").join("") + "</select></p>" +
        '<fieldset class="k-grupo"><legend>' + t("extra") + '</legend><div class="fila"><select id="et" style="max-width:12rem"><option value="pct"' + (C.extraTipo === "pct" ? " selected" : "") + ">" + t("extra_pct") + ' (%)</option><option value="monto"' + (C.extraTipo === "monto" ? " selected" : "") + ">" + t("extra_monto") + '</option></select><input id="ev" type="number" min="0" step="any" value="' + C.extra + '" style="max-width:10rem" aria-label="' + t("extra") + '"></div></fieldset>' +
        '<p style="font-size:1.3rem" aria-live="polite" id="tot"><b>' + t("total") + ": " + fmtMoneda(total, moneda) + "</b></p></section>" +
        '<section class="tarjeta"><div class="entre"><h2 style="margin:0">' + t("compras") + '</h2><span class="chip">' + t("pendientes", { n: pend }) + "</span></div>" +
        C.items.map(i => '<label class="casilla"><input type="checkbox" data-comp="' + i.id + '"' + (i.comprado ? " checked" : "") + "> <span" + (i.comprado ? ' style="text-decoration:line-through"' : "") + ">" + esc(i.nombre) + " × " + n(i.cant) + "</span></label>").join("") +
        '<p class="fila no-imprimir" style="margin-top:.8rem"><button class="btn" onclick="print()">' + ic("imprimir") + t("imprimir") + "</button>" + (C.items.length ? '<button class="btn peligro" id="vac">' + t("vaciar") + "</button>" : "") + "</p></section>",
      montar(c) {
        c.querySelector("#cp").onchange = ev => { costoPara = ev.target.value; K.render(); };
        c.querySelector("#cm").onchange = async ev => { await K.set("moneda", ev.target.value); K.render(); };
        const recalcular = () => { const s = C.items.reduce((a, i) => a + (+i.cant || 0) * (+i.precio || 0), 0), ex = C.extraTipo === "pct" ? s * (+C.extra || 0) / 100 : (+C.extra || 0);
          C.items.forEach(i => { const td = c.querySelector('[data-sub="' + i.id + '"]'); if (td) td.textContent = fmtMoneda(i.cant * i.precio, moneda); });
          c.querySelector("#tot").innerHTML = "<b>" + t("total") + ": " + fmtMoneda(s + ex, moneda) + "</b>"; };
        let tm = null;
        c.querySelectorAll("[data-i]").forEach(inp => inp.addEventListener("input", () => { const it = C.items.find(i => i.id === inp.dataset.i); it[inp.dataset.c] = inp.dataset.c === "nombre" ? inp.value : (parseFloat(inp.value) || 0); recalcular(); clearTimeout(tm); tm = setTimeout(guardarC, 600); }));
        c.querySelector("#ev").addEventListener("input", ev => { C.extra = parseFloat(ev.target.value) || 0; recalcular(); clearTimeout(tm); tm = setTimeout(guardarC, 600); });
        c.querySelector("#et").onchange = async ev => { C.extraTipo = ev.target.value; await guardarC(); K.render(); };
        c.querySelector("#add").onclick = async () => { C.items.push({ id: K.uid(), nombre: "", cant: 1, precio: 0, comprado: false }); await guardarC(); K.render(); const ins = document.querySelectorAll('[data-c="nombre"]'); if (ins.length) ins[ins.length - 1].focus(); };
        c.querySelector("#sug").onchange = ev => { if (ev.target.value) { sugerirDe = ev.target.value; K.render(); } };
        c.querySelectorAll("[data-del]").forEach(b => b.onclick = async () => { C.items = C.items.filter(i => i.id !== b.dataset.del); await guardarC(); K.render(); });
        c.querySelectorAll("[data-comp]").forEach(i => i.onchange = async () => { C.items.find(z => z.id === i.dataset.comp).comprado = i.checked; await guardarC(); K.render(); });
        const v = c.querySelector("#vac"); if (v) v.onclick = async () => { if (await K.confirmar(t("vaciar_conf"), { peligro: true, si: t("vaciar") })) { C.items = []; await guardarC(); K.render(); } };
      }
    };
  }

  /* ---------- Más ---------- */
  function vMas() {
    const it = (r, icono, tit, desc) => '<a class="tarjeta" href="#/' + r + '" style="display:flex;gap:.8rem;align-items:flex-start;color:inherit;text-decoration:none"><span style="color:var(--acento)">' + ic(icono, 'style="width:30px;height:30px"') + "</span><span><b>" + tit + '</b><br><span class="peq suave">' + desc + "</span></span></a>";
    return "<h1>" + t("mas") + '</h1><div class="rejilla">' + it("reparar", "herramienta", t("reparar"), t("reparar_desc")) + it("comparar", "lista", t("comparar"), t("comparar_desc")) + it("conceptos", "libro", t("conceptos"), t("conceptos_desc")) +
      it("plantilla/carton", "regla", t("plantilla"), t("plantilla_desc")) + it("materiales", "ovillo", t("mis_mat"), t("mis_mat_desc")) + '</div><p class="k-ocultar-en-enfoque"><a href="../">← ' + t("volver") + " · " + esc(L({ es: "Apps del taller", en: "Workshop apps", pt: "Apps da oficina" })) + "</a></p>";
  }
  function vReparar() {
    return "<h1>" + t("reparar") + '</h1><p class="nota aviso">' + t("reparar_aviso") + "</p>" + REPARACIONES.map(r =>
      '<details class="tarjeta" style="border-left:6px solid var(--acento)"><summary style="font-size:1.1rem">' + esc(L(r.t)) + "</summary><p><b>" + t("sintomas") + ":</b> " + esc(L(r.sintomas)) + "</p><p><b>" + t("causas") + ":</b> " + esc(L(r.causas)) + "</p><h3>" + t("pasos") + '</h3><ol class="pasos">' + r.pasos.map(s => "<li>" + esc(L(s)) + "</li>").join("") + "</ol><p><b>" + t("materiales") + ":</b> " + esc(L(r.materiales)) + "</p></details>").join("");
  }
  let filtroDif = 0;
  function vComparar() {
    return { html: "<h1>" + t("comparar") + '</h1><div class="filtros">' + [0, 1, 2, 3, 4, 5].map(d => '<button class="btn chico" data-d="' + d + '" aria-pressed="' + (filtroDif === d) + '">' + (d ? "★".repeat(d) : t("todos")) + "</button>").join("") + "</div>" +
      '<div class="tarjeta tabla-scroll"><table><thead><tr><th>' + t("elige").split(" ").pop() + "</th><th>" + t("dificultad") + "</th><th>" + t("tiempo") + "</th><th>" + t("herramientas") + "</th><th>" + t("tipo") + "</th><th>" + t("ideal") + "</th></tr></thead><tbody>" +
      TECNICAS.filter(x => !filtroDif || x.dif === filtroDif).map(x => '<tr><th scope="row"><a href="#/tecnica/' + x.id + '">' + esc(L(x.nombre)) + "</a></th><td>" + estrellas(x.dif) + "</td><td>" + t("horas", { n: x.horas }) + "</td><td>" + x.herr + "</td><td>" + esc(L(x.tipo)) + "</td><td>" + esc(L(x.ideal)) + "</td></tr>").join("") + "</tbody></table></div>",
      montar(c) { c.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { filtroDif = +b.dataset.d; K.render(); }); } };
  }
  function vConceptos() { return "<h1>" + t("conceptos") + '</h1><dl class="tarjeta">' + CONCEPTOS.map(([a, b]) => '<dt style="font-weight:700;margin-top:.7rem">' + esc(L(a)) + '</dt><dd style="margin:0">' + esc(L(b)) + "</dd>").join("") + "</dl>"; }
  function vPlantilla(id) {
    const x = tec(id) || tec("carton"), e = Object.assign({}, BASE, g("entrada:" + x.id, {})), P = Object.assign({ n: 4, m: 15, d: 12 }, g("plantilla", {}));
    const A = +e.alto || 210, japo = x.id === "japonesa", ancho = japo ? 40 : 30, nE = Math.max(2, Math.round(P.n)), m = Math.min(+P.m || 15, A / 3);
    const ys = Array.from({ length: nE }, (_, i) => m + i * (A - 2 * m) / (nE - 1));
    const xL = japo ? (+P.d || 12) : ancho / 2;
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + (ancho + 60) + 'mm" height="' + (A + 10) + 'mm" viewBox="0 0 ' + (ancho + 60) + " " + (A + 10) + '" style="background:#fff;max-width:100%;height:auto;border:1px solid var(--borde)" role="img" aria-label="' + esc(t("plantilla")) + '">' +
      '<rect x="0.2" y="5" width="' + ancho + '" height="' + A + '" fill="none" stroke="' + COL.corte + '" stroke-width="0.3"/>' +
      (japo ? '<line x1="0.2" x2="0.2" y1="5" y2="' + (A + 5) + '" stroke="' + COL.doblez + '" stroke-width="0.6"/>' : '<line x1="' + ancho / 2 + '" x2="' + ancho / 2 + '" y1="5" y2="' + (A + 5) + '" stroke="' + COL.doblez + '" stroke-width="0.3" stroke-dasharray="2 1"/>') +
      ys.map(y => '<circle cx="' + xL + '" cy="' + (y + 5) + '" r="0.8" fill="' + COL.costura + '"/><line x1="' + (xL - 3) + '" x2="' + (xL + 3) + '" y1="' + (y + 5) + '" y2="' + (y + 5) + '" stroke="' + COL.costura + '" stroke-width="0.2"/><text x="' + (ancho + 3) + '" y="' + (y + 6) + '" font-size="3" font-family="sans-serif">' + n(Math.round(y * 10) / 10) + " mm</text>").join("") +
      '<line x1="' + (ancho + 30) + '" x2="' + (ancho + 30) + '" y1="5" y2="55" stroke="#000" stroke-width="0.4"/><text x="' + (ancho + 32) + '" y="32" font-size="3" font-family="sans-serif">50 mm</text></svg>';
    const campo = (k, et, v) => '<div><label for="pl-' + k + '">' + et + '</label><input id="pl-' + k + '" data-p="' + k + '" type="number" min="0" step="1" value="' + v + '"></div>';
    return {
      html: '<p class="no-imprimir"><a href="#/tecnica/' + x.id + '">← ' + esc(L(x.nombre)) + "</a></p><h1>" + t("plantilla") + '</h1><div class="tarjeta no-imprimir"><label for="pl-t">' + t("elige") + '</label><select id="pl-t">' + TECNICAS.map(z => '<option value="' + z.id + '"' + (z.id === x.id ? " selected" : "") + ">" + esc(L(z.nombre)) + "</option>").join("") + "</select>" +
        '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">' + campo("alto", t("alto"), A) + campo("n", t("estaciones"), nE) + campo("m", t("margen_cp"), m) + (japo ? campo("d", t("distancia_lomo"), P.d) : "") + "</div>" +
        '<p class="nota aviso" style="margin-top:1rem">' + t("plant_ayuda") + '</p><p><button class="btn primario" onclick="print()">' + ic("imprimir") + t("plant_imprimir") + "</button></p></div>" +
        '<div class="tarjeta" style="overflow:auto">' + svg + '<p class="peq">' + t("control") + " · " + esc(L(x.nombre)) + " · " + n(A) + " mm</p></div>",
      montar(c) {
        c.querySelector("#pl-t").onchange = ev => { location.hash = "#/plantilla/" + ev.target.value; };
        let tm = null;
        c.querySelectorAll("[data-p]").forEach(i => i.addEventListener("change", async () => {
          const k = i.dataset.p, v = parseFloat(i.value) || 0;
          if (k === "alto") { await K.set("entrada:" + x.id, Object.assign({}, g("entrada:" + x.id, {}), { alto: v })); }
          else { const o = Object.assign({}, P); o[k] = v; await K.set("plantilla", o); }
          clearTimeout(tm); K.render();
        }));
      }
    };
  }
  function vMateriales() {
    const ms = g("misMateriales", []);
    return {
      html: "<h1>" + t("mis_mat") + '</h1><p class="suave">' + t("mis_mat_desc") + '</p><form class="tarjeta" id="fm"><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">' +
        '<div><label for="mn">' + t("mat_nombre") + '</label><input id="mn"></div><div><label for="mt">' + t("mat_tipo") + '</label><select id="mt">' + ["carton", "tela", "papel", "otro"].map(z => '<option value="' + z + '">' + t("t_" + z) + "</option>").join("") + '</select></div><div><label for="mm">' + t("mat_medidas") + '</label><input id="mm"></div><div><label for="mo">' + t("mat_notas") + '</label><input id="mo"></div></div>' +
        '<p style="margin-top:1rem"><button class="btn primario" type="submit">' + ic("mas") + t("agregar") + "</button></p></form>" +
        '<div class="filtros">' + ["", "carton", "tela", "papel", "otro"].map(z => '<button class="btn chico" data-ft="' + z + '" aria-pressed="' + (filtroMat === z) + '">' + (z ? t("t_" + z) : t("todos")) + "</button>").join("") + "</div>" +
        (ms.filter(m => !filtroMat || m.tipo === filtroMat).map(m => '<div class="tarjeta entre"><div><b>' + esc(m.nombre) + '</b> <span class="chip">' + t("t_" + m.tipo) + "</span><br>" + esc(m.medidas) + (m.notas ? ' <span class="suave">· ' + esc(m.notas) + "</span>" : "") + '</div><div class="fila"><button class="btn chico" data-copy="' + esc(m.medidas) + '">' + t("copiar") + '</button><button class="btn chico icono" data-dm="' + m.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></div></div>").join("") || '<p class="vacio">' + K.t("vacio") + "</p>"),
      montar(c) {
        c.querySelector("#fm").onsubmit = async ev => { ev.preventDefault(); const nm = c.querySelector("#mn").value.trim(); if (!nm) { K.toast(t("falta_nombre")); return; }
          await K.set("misMateriales", ms.concat({ id: K.uid(), nombre: nm, tipo: c.querySelector("#mt").value, medidas: c.querySelector("#mm").value.trim(), notas: c.querySelector("#mo").value.trim() })); K.render(); };
        c.querySelectorAll("[data-ft]").forEach(b => b.onclick = () => { filtroMat = b.dataset.ft; K.render(); });
        c.querySelectorAll("[data-dm]").forEach(b => b.onclick = async () => { if (await K.confirmar(t("eliminar") + "?", { peligro: true, si: t("eliminar") })) { await K.set("misMateriales", ms.filter(m => m.id !== b.dataset.dm)); K.render(); } });
        c.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(() => K.toast(t("copiado")), () => {}); });
      }
    };
  }
  let filtroMat = "";

  const LIBRO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M9 4v6l2-1.5L13 10V4"/></svg>';
  const APPDEF = {
    id: "encuadernacion",
    nombre: { es: "Encuadernación Artesanal", en: "Handmade Bookbinding", pt: "Encadernação Artesanal" },
    lema: { es: TX.es.lema, en: TX.en.lema, pt: TX.pt.lema },
    dedicatoria: { es: TX.es.dedicatoria, en: TX.en.dedicatoria, pt: TX.pt.dedicatoria },
    icono: LIBRO,
    acento: { claro: ["#3D5A73", "#FFFFFF", "#E1E8EE"], oscuro: ["#A7C0D4", "#14202A", "#26323C"] },
    textos: TX,
    nav: [{ ruta: "inicio", icono: "casa", texto: "n_inicio" }, { ruta: "tecnicas", icono: "regla", texto: "n_tecnicas" }, { ruta: "proyectos", icono: "libro", texto: "n_proyectos" },
      { ruta: "costos", icono: "lista", texto: "n_costos" }, { ruta: "mas", icono: "herramienta", texto: "n_mas" }],
    navPadre: { tecnica: "tecnicas", proyecto: "proyectos", reparar: "mas", comparar: "mas", conceptos: "mas", plantilla: "mas", materiales: "mas" },
    vistas: { inicio: vInicio, tecnicas: vTecnicas, tecnica: vTecnica, proyectos: vProyectos, proyecto: vProyecto, costos: vCostos, mas: vMas, reparar: vReparar, comparar: vComparar, conceptos: vConceptos, plantilla: vPlantilla, materiales: vMateriales }
  };
  K.iniciar(APPDEF);
})();
