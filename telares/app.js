/* Guía de Telares y Tejidos: pantallas y lógica. Usa Kit (../kit/kit.js) y DATOS (datos.js). */
(function () {
  "use strict";
  const { TELARES, PROYECTOS, ERRORES, GLOSARIO, FIBRAS, MATERIALES, CONSEJOS } = window.DATOS;
  const K = window.Kit, t = K.t, L = K.L, esc = K.esc, ic = K.ic;

  /* ---------- Textos de la interfaz ---------- */
  const TX = {
    es: {
      n_inicio: "Inicio", n_telares: "Telares", n_proyectos: "Proyectos", n_materiales: "Materiales", n_mas: "Más",
      nivel1: "Inicial", nivel2: "Intermedio", nivel3: "Avanzado", todos: "Todos",
      empieza: "Empieza aquí", emp1: "Haz un telar de cartón (20 minutos).", emp2: "Teje los posavasos de colores.", emp3: "Revisa «Errores frecuentes» si algo se ve raro.",
      emp_ir: "Ver el telar de cartón", consejo_dia: "Consejo", tu_avance: "Tu avance",
      av_vistos: "{n} de {t} telares revisados", av_proy: "{n} proyectos terminados · {e} en curso",
      retomar: "Retomar", retomar_en: "Quedaste en el paso {n}: {p}", sin_retomar: "Todavía no empiezas un proyecto. Elige uno en «Proyectos».",
      quiz_corto: "¿Qué telar me conviene?", quiz_desc: "Tres preguntas y te sugiero por dónde partir.",
      buscar_telar: "Buscar telar", buscar_proy: "Buscar proyecto", sin_res: "No hay resultados con esos filtros.",
      favoritos: "Mis telares guardados", fav_add: "Guardar", fav_quitar: "Guardado", recientes: "Vistos hace poco",
      para_que: "Para qué sirve", materiales: "Materiales", herramientas: "Herramientas", fabricar: "Cómo fabricarlo", ventajas: "Ventajas", limites: "Limitaciones",
      errores_fab: "Errores al construirlo", consejo_ini: "Consejo inicial", zurdos: "Si eres zurda o zurdo", proy_posibles: "Proyectos para este telar",
      tiempo_fab: "Fabricación: {t}", portabilidad: "Portabilidad", tamano: "Tamaño de las piezas", bajo: "Baja", medio: "Media", alto: "Alta",
      chico: "Chico", mediano: "Mediano", grande: "Grande",
      lo_construi: "Ya lo tengo o lo construí", visto: "Revisado", siguiente: "Siguiente paso sugerido",
      revisar: "Esta ficha es general: los modelos cambian según la región. Contrasta con una fuente o una tejedora con experiencia.",
      ilus_ia: "Ilustración de referencia generada con IA.",
      calc: "Calculadora de medidas", calc_ayuda: "Escribe el tamaño de la pieza que quieres tejer. Los resultados son estimaciones.",
      ancho: "Ancho de la pieza (cm)", alto_p: "Alto o largo de la pieza (cm)", diametro: "Diámetro (cm)", n_tablillas: "Número de tablillas", contorno: "Contorno del tubo (cm)",
      densidad: "Hilos de urdimbre por cm", w_ayuda: "El witral se teje con la urdimbre apretada: haz una muestra y cuenta los hilos en 1 cm. Todas las medidas son una estimación.", w_trav: "Travesaños (palos horizontales): 2 de {a} cm o más (dejan {s} cm por lado para amarrar)", w_vert: "Palos verticales: 2 de {l} cm o más", w_dist: "Distancia interior entre travesaños: {d} cm (largo de la pieza + {x} cm para terminar)", w_hilos: "Hilos de urdimbre: {n} ({v} vueltas en ocho)", w_varillas: "Varillas para la calada: 2 de {a} cm", w_amarras: "Amarras: 4, una en cada esquina, con cordel resistente", r_carton: "Cartón: {a} × {b} cm", r_ranuras: "Ranuras: {n} arriba y {n} abajo", r_urd: "Hilo de urdimbre: {m} m aprox.",
      r_listones: "Listón de 2 × 2 cm: 2 piezas de {a} cm y 2 de {b} cm (total {t} cm)", r_clavos: "Clavos: {n} (dos filas alternadas arriba y abajo)",
      r_rayos: "Rayos (número impar): {n}", r_peine: "Si lo fabricas: peine de {a} cm con {n} palitos con ojal", r_hilos: "Hilos de urdimbre: {n}",
      r_largo_urd: "Largo de cada hilo: {l} cm (incluye {d} cm de desperdicio)", r_clavijas: "Clavijas: {n} · Tabla de {a} cm",
      r_urd_clav: "Urdimbre: {n} hilos dobles de {l} cm", r_clav_calc: "Clavijas: {n} (separación de 0,6 cm, número par)",
      r_tab_hilos: "Hilos: {n} ({t} tablillas × 4)", r_diam: "Diámetro del anillo: {d} cm", q_primero: "Como recién empiezas, practica primero aquí. Después pasa a {x}.",
      calc_hilo: "Cuánto hilo necesito", calc_hilo_ayuda: "Ajusta el tamaño. Los valores de densidad vienen del proyecto; cámbialos si tu muestra es distinta.",
      epc: "Hilos de urdimbre por cm", ppc: "Pasadas de trama por cm", desp: "Desperdicio de urdimbre (cm)", m100: "Metros por cada 100 g de tu lana",
      m100_ayuda: "Viene en la etiqueta del ovillo.", r_urdimbre: "Urdimbre: {m} m", r_trama: "Trama: {m} m", r_total: "Total: {m} m ≈ {g} g ≈ {o} ovillo(s) de 100 g",
      punto_calc: "Para tejido de punto en telar circular, teje 10 vueltas de muestra, pésala y multiplica según el largo que quieres.",
      objetivo: "Objetivo", telar_rec: "Telar recomendado", pasos: "Pasos", progreso: "Progreso", estado: "Estado",
      e_pendiente: "Pendiente", e_curso: "En curso", e_terminado: "Terminado", errores_comunes: "Si te pasa esto", variacion: "Para explorar",
      notas: "Mis notas", notas_ayuda: "Trucos, cambios, en qué pasada quedaste. Se guarda solo.", fotos: "Fotos de avance", foto_add: "Agregar foto",
      foto_nota: "Nota de la foto (opcional)", foto_borrar: "¿Borrar esta foto?", imprimir: "Imprimir o guardar PDF", paso_a_paso: "Un paso a la vez",
      ver_lista: "Ver lista completa", paso_de: "Paso {n} de {t}", anterior: "Anterior", siguiente_b: "Siguiente", marcar_hecho: "Marcar hecho", hecho: "Hecho",
      reiniciar: "Reiniciar progreso", reiniciar_conf: "Se desmarcarán todos los pasos de este proyecto. Tus notas y fotos se mantienen.",
      felicidades: "Terminaste el proyecto. Anota qué decisión sentiste más tuya.", min: "{n} min", horas: "{n} h",
      mis_proyectos: "Mis proyectos propios", nuevo: "Nuevo proyecto", editar_p: "Editar proyecto", titulo: "Título", nivel: "Nivel", telar: "Telar",
      lineas: "Uno por línea", guardar_p: "Guardar proyecto", borrar_p: "Borrar proyecto", borrar_p_conf: "Se borrará este proyecto con sus notas y fotos.",
      falta_titulo: "Escribe un título.", ninguno: "Ninguno",
      fibras: "Fibras y telares", fibras_ayuda: "Elige una fibra para ver con qué telares funciona mejor. Puntajes orientativos de 0 a 10.",
      f_animal: "Animal", f_vegetal: "Vegetal", f_sintetica: "Sintética", f_reciclada: "Reciclada",
      excelente: "Muy buena", buena: "Buena", moderada: "Con cuidado", no_rec: "No recomendada",
      sinteticas: "Fibras sintéticas en el telar",
      sint1: "<b>En la urdimbre</b> (hilos tensos): nailon y poliéster aguantan mucha tensión sin romperse. El acrílico estira; si lo tensas mucho, la pieza encoge al sacarla.",
      sint2: "<b>En la trama</b> (sin tensión): buen lugar para chenille, lanas fantasía o hilos con brillo.",
      sint3: "<b>Ventaja práctica:</b> no se fieltran con el roce del peine, a diferencia de algunas lanas naturales.",
      checklist: "Lo que tengo", checklist_ayuda: "Marca lo que ya tienes en tu taller.", tengo: "{n} de {t}",
      c_hilo: "Hilos", c_herramienta: "Herramientas para tejer", c_construccion: "Para construir telares", c_accesorio: "Accesorios",
      reciclar: "Reciclar lana", rec1: "Descose las costuras de una prenda tejida y busca el hilo del remate.", rec2: "Desteje enrollando la lana en una madeja (entre dos sillas sirve).",
      rec3: "Amarra la madeja en 4 puntos, lávala en agua tibia sin frotar y cuélgala con un peso suave para quitar las ondas.", rec4: "Cuando esté seca, haz ovillos. Úsala en la trama.",
      herram: "Herramientas", errores: "Errores frecuentes", errores_desc: "Si te pasa esto, revisa esto otro.", glosario: "Glosario", glosario_desc: "Palabras del telar explicadas simple.",
      comparar: "Comparar telares", comparar_desc: "Dificultad, portabilidad, tamaño y tiempo, lado a lado.", perfil: "Mi perfil", perfil_desc: "Tu nombre, tus telares y tu avance.",
      causa: "Por qué pasa", solucion: "Qué hacer", telares_rel: "Telares", filtrar_telar: "Filtrar por telar",
      q1: "¿Cuánta experiencia tienes con telar?", q1a: "Ninguna", q1b: "Algo", q1c: "Bastante",
      q2: "¿Qué te gustaría tejer primero?", q2a: "Algo chico y decorativo", q2b: "Una bufanda o tela larga", q2c: "Una manta o alfombra", q2d: "Una cinta o correa", q2e: "Un gorro o calcetines",
      q3: "¿Con qué cuentas para fabricarlo?", q3a: "Tijeras y cartón", q3b: "Herramientas básicas (martillo, serrucho)", q3c: "Taladro y más tiempo",
      q_res: "Te sugiero", q_otra: "También podría servirte", q_reset: "Volver a responder", q_ver: "Ver ficha",
      nombre: "Tu nombre (opcional)", nombre_ayuda: "Solo para saludarte. Queda en este dispositivo.", hola: "Hola, {n}",
      est_vistos: "Telares revisados", est_tengo: "Telares que tengo", est_curso: "Proyectos en curso", est_term: "Proyectos terminados", est_fotos: "Fotos",
      voz: "Mi voz propia", voz_ayuda: "Anota las decisiones que sientes tuyas: colores, texturas, escalas. Te servirá para reconocer tu estilo.",
      otras: "Otras apps del taller", lema: "Aprende a fabricar telares y a tejer, paso a paso, a tu ritmo.",
      columnas_dif: "Dificultad", columnas_port: "Portabilidad", columnas_tam: "Tamaño", columnas_fab: "Fabricación", columnas_mat: "Materiales", columnas_usos: "Usos"
    },
    en: {
      n_inicio: "Home", n_telares: "Looms", n_proyectos: "Projects", n_materiales: "Materials", n_mas: "More",
      nivel1: "Beginner", nivel2: "Intermediate", nivel3: "Advanced", todos: "All",
      empieza: "Start here", emp1: "Make a cardboard loom (20 minutes).", emp2: "Weave the colourful coasters.", emp3: "Check “Common mistakes” if something looks off.",
      emp_ir: "See the cardboard loom", consejo_dia: "Tip", tu_avance: "Your progress",
      av_vistos: "{n} of {t} looms reviewed", av_proy: "{n} projects finished · {e} in progress",
      retomar: "Resume", retomar_en: "You stopped at step {n}: {p}", sin_retomar: "You have not started a project yet. Pick one in “Projects”.",
      quiz_corto: "Which loom suits me?", quiz_desc: "Three questions and I suggest where to start.",
      buscar_telar: "Search looms", buscar_proy: "Search projects", sin_res: "No results with those filters.",
      favoritos: "My saved looms", fav_add: "Save", fav_quitar: "Saved", recientes: "Recently viewed",
      para_que: "What it is for", materiales: "Materials", herramientas: "Tools", fabricar: "How to build it", ventajas: "Advantages", limites: "Limitations",
      errores_fab: "Mistakes when building it", consejo_ini: "First tip", zurdos: "If you are left-handed", proy_posibles: "Projects for this loom",
      tiempo_fab: "Build time: {t}", portabilidad: "Portability", tamano: "Piece size", bajo: "Low", medio: "Medium", alto: "High",
      chico: "Small", mediano: "Medium", grande: "Large",
      lo_construi: "I have it or built it", visto: "Reviewed", siguiente: "Suggested next step",
      revisar: "This sheet is general: models vary by region. Check it against a source or an experienced weaver.",
      ilus_ia: "Reference illustration generated with AI.",
      calc: "Size calculator", calc_ayuda: "Enter the size of the piece you want to weave. Results are estimates.",
      ancho: "Piece width (cm)", alto_p: "Piece height or length (cm)", diametro: "Diameter (cm)", n_tablillas: "Number of tablets", contorno: "Tube circumference (cm)",
      densidad: "Warp ends per cm", w_ayuda: "The witral is woven with a dense warp: make a sample and count the ends in 1 cm. All sizes are estimates.", w_trav: "Crossbars (horizontal poles): 2 of {a} cm or more ({s} cm per side for lashing)", w_vert: "Upright poles: 2 of {l} cm or more", w_dist: "Inside distance between crossbars: {d} cm (piece length + {x} cm to finish)", w_hilos: "Warp ends: {n} ({v} figure-eight turns)", w_varillas: "Shed rods: 2 of {a} cm", w_amarras: "Lashings: 4, one at each corner, with strong cord", r_carton: "Cardboard: {a} × {b} cm", r_ranuras: "Notches: {n} at top and {n} at bottom", r_urd: "Warp yarn: about {m} m",
      r_listones: "2 × 2 cm batten: 2 pieces of {a} cm and 2 of {b} cm (total {t} cm)", r_clavos: "Nails: {n} (two staggered rows top and bottom)",
      r_rayos: "Spokes (odd number): {n}", r_peine: "If you build it: heddle {a} cm wide with {n} sticks with holes", r_hilos: "Warp ends: {n}",
      r_largo_urd: "Length of each end: {l} cm (includes {d} cm loom waste)", r_clavijas: "Pegs: {n} · Board {a} cm",
      r_urd_clav: "Warp: {n} doubled ends of {l} cm", r_clav_calc: "Pegs: {n} (0.6 cm spacing, even number)",
      r_tab_hilos: "Ends: {n} ({t} tablets × 4)", r_diam: "Ring diameter: {d} cm", q_primero: "Since you are just starting, practise here first. Then move on to {x}.",
      calc_hilo: "How much yarn do I need", calc_hilo_ayuda: "Adjust the size. Density values come from the project; change them if your sample differs.",
      epc: "Warp ends per cm", ppc: "Weft picks per cm", desp: "Warp waste (cm)", m100: "Metres per 100 g of your yarn",
      m100_ayuda: "It is on the ball band.", r_urdimbre: "Warp: {m} m", r_trama: "Weft: {m} m", r_total: "Total: {m} m ≈ {g} g ≈ {o} ball(s) of 100 g",
      punto_calc: "For knitting on a circular loom, work 10 sample rounds, weigh them and multiply by the length you want.",
      objetivo: "Goal", telar_rec: "Recommended loom", pasos: "Steps", progreso: "Progress", estado: "Status",
      e_pendiente: "Not started", e_curso: "In progress", e_terminado: "Finished", errores_comunes: "If this happens", variacion: "To explore",
      notas: "My notes", notas_ayuda: "Tricks, changes, which pick you stopped at. Saved automatically.", fotos: "Progress photos", foto_add: "Add photo",
      foto_nota: "Photo note (optional)", foto_borrar: "Delete this photo?", imprimir: "Print or save as PDF", paso_a_paso: "One step at a time",
      ver_lista: "See full list", paso_de: "Step {n} of {t}", anterior: "Previous", siguiente_b: "Next", marcar_hecho: "Mark done", hecho: "Done",
      reiniciar: "Reset progress", reiniciar_conf: "All steps of this project will be unchecked. Your notes and photos stay.",
      felicidades: "You finished the project. Note which decision felt most like yours.", min: "{n} min", horas: "{n} h",
      mis_proyectos: "My own projects", nuevo: "New project", editar_p: "Edit project", titulo: "Title", nivel: "Level", telar: "Loom",
      lineas: "One per line", guardar_p: "Save project", borrar_p: "Delete project", borrar_p_conf: "This project and its notes and photos will be deleted.",
      falta_titulo: "Write a title.", ninguno: "None",
      fibras: "Fibres and looms", fibras_ayuda: "Choose a fibre to see which looms it works best on. Indicative scores from 0 to 10.",
      f_animal: "Animal", f_vegetal: "Plant", f_sintetica: "Synthetic", f_reciclada: "Recycled",
      excelente: "Very good", buena: "Good", moderada: "With care", no_rec: "Not recommended",
      sinteticas: "Synthetic fibres on the loom",
      sint1: "<b>As warp</b> (tensioned threads): nylon and polyester take a lot of tension without breaking. Acrylic stretches; if tensioned hard, the piece shrinks when removed.",
      sint2: "<b>As weft</b> (no tension): a good place for chenille, novelty yarns or shiny threads.",
      sint3: "<b>Practical advantage:</b> they do not felt from heddle friction, unlike some natural wools.",
      checklist: "What I have", checklist_ayuda: "Tick what you already have in your workshop.", tengo: "{n} of {t}",
      c_hilo: "Yarns", c_herramienta: "Weaving tools", c_construccion: "For building looms", c_accesorio: "Accessories",
      reciclar: "Recycling yarn", rec1: "Unpick the seams of a knitted garment and find the bind-off end.", rec2: "Unravel it, winding the yarn into a skein (two chairs work).",
      rec3: "Tie the skein in 4 places, wash it in warm water without rubbing and hang it with a light weight to remove kinks.", rec4: "When dry, wind balls. Use it as weft.",
      herram: "Tools", errores: "Common mistakes", errores_desc: "If this happens, check this.", glosario: "Glossary", glosario_desc: "Loom words explained simply.",
      comparar: "Compare looms", comparar_desc: "Difficulty, portability, size and time, side by side.", perfil: "My profile", perfil_desc: "Your name, your looms and your progress.",
      causa: "Why it happens", solucion: "What to do", telares_rel: "Looms", filtrar_telar: "Filter by loom",
      q1: "How much loom experience do you have?", q1a: "None", q1b: "Some", q1c: "Quite a lot",
      q2: "What would you like to weave first?", q2a: "Something small and decorative", q2b: "A scarf or long cloth", q2c: "A blanket or rug", q2d: "A band or strap", q2e: "A hat or socks",
      q3: "What do you have to build it?", q3a: "Scissors and cardboard", q3b: "Basic tools (hammer, saw)", q3c: "A drill and more time",
      q_res: "I suggest", q_otra: "This could also work", q_reset: "Answer again", q_ver: "See sheet",
      nombre: "Your name (optional)", nombre_ayuda: "Only to greet you. It stays on this device.", hola: "Hello, {n}",
      est_vistos: "Looms reviewed", est_tengo: "Looms I have", est_curso: "Projects in progress", est_term: "Projects finished", est_fotos: "Photos",
      voz: "My own voice", voz_ayuda: "Write down the decisions that feel like yours: colours, textures, scales. It will help you recognise your style.",
      otras: "Other workshop apps", lema: "Learn to build looms and to weave, step by step, at your own pace.",
      columnas_dif: "Difficulty", columnas_port: "Portability", columnas_tam: "Size", columnas_fab: "Build time", columnas_mat: "Materials", columnas_usos: "Uses"
    },
    pt: {
      n_inicio: "Início", n_telares: "Teares", n_proyectos: "Projetos", n_materiales: "Materiais", n_mas: "Mais",
      nivel1: "Inicial", nivel2: "Intermediário", nivel3: "Avançado", todos: "Todos",
      empieza: "Comece aqui", emp1: "Faça um tear de papelão (20 minutos).", emp2: "Teça os porta-copos coloridos.", emp3: "Veja “Erros frequentes” se algo parecer estranho.",
      emp_ir: "Ver o tear de papelão", consejo_dia: "Dica", tu_avance: "Seu progresso",
      av_vistos: "{n} de {t} teares revisados", av_proy: "{n} projetos concluídos · {e} em andamento",
      retomar: "Retomar", retomar_en: "Você parou no passo {n}: {p}", sin_retomar: "Você ainda não começou um projeto. Escolha um em “Projetos”.",
      quiz_corto: "Qual tear combina comigo?", quiz_desc: "Três perguntas e eu sugiro por onde começar.",
      buscar_telar: "Buscar tear", buscar_proy: "Buscar projeto", sin_res: "Nenhum resultado com esses filtros.",
      favoritos: "Meus teares salvos", fav_add: "Salvar", fav_quitar: "Salvo", recientes: "Vistos recentemente",
      para_que: "Para que serve", materiales: "Materiais", herramientas: "Ferramentas", fabricar: "Como construir", ventajas: "Vantagens", limites: "Limitações",
      errores_fab: "Erros ao construir", consejo_ini: "Dica inicial", zurdos: "Se você é canhota ou canhoto", proy_posibles: "Projetos para este tear",
      tiempo_fab: "Construção: {t}", portabilidad: "Portabilidade", tamano: "Tamanho das peças", bajo: "Baixa", medio: "Média", alto: "Alta",
      chico: "Pequeno", mediano: "Médio", grande: "Grande",
      lo_construi: "Já tenho ou construí", visto: "Revisado", siguiente: "Próximo passo sugerido",
      revisar: "Esta ficha é geral: os modelos mudam conforme a região. Compare com uma fonte ou uma tecelã experiente.",
      ilus_ia: "Ilustração de referência gerada com IA.",
      calc: "Calculadora de medidas", calc_ayuda: "Digite o tamanho da peça que quer tecer. Os resultados são estimativas.",
      ancho: "Largura da peça (cm)", alto_p: "Altura ou comprimento da peça (cm)", diametro: "Diâmetro (cm)", n_tablillas: "Número de cartões", contorno: "Circunferência do tubo (cm)",
      densidad: "Fios de urdume por cm", w_ayuda: "O witral é tecido com urdume apertado: faça uma amostra e conte os fios em 1 cm. Todas as medidas são estimativas.", w_trav: "Travessas (varas horizontais): 2 de {a} cm ou mais ({s} cm de cada lado para amarrar)", w_vert: "Varas verticais: 2 de {l} cm ou mais", w_dist: "Distância interna entre as travessas: {d} cm (comprimento da peça + {x} cm para arrematar)", w_hilos: "Fios do urdume: {n} ({v} voltas em oito)", w_varillas: "Varetas para a cala: 2 de {a} cm", w_amarras: "Amarrações: 4, uma em cada canto, com cordão resistente", r_carton: "Papelão: {a} × {b} cm", r_ranuras: "Fendas: {n} em cima e {n} embaixo", r_urd: "Fio de urdume: cerca de {m} m",
      r_listones: "Sarrafo de 2 × 2 cm: 2 peças de {a} cm e 2 de {b} cm (total {t} cm)", r_clavos: "Pregos: {n} (duas fileiras alternadas em cima e embaixo)",
      r_rayos: "Raios (número ímpar): {n}", r_peine: "Se for construir: pente de {a} cm com {n} palitos com furo", r_hilos: "Fios do urdume: {n}",
      r_largo_urd: "Comprimento de cada fio: {l} cm (inclui {d} cm de perda)", r_clavijas: "Pinos: {n} · Tábua de {a} cm",
      r_urd_clav: "Urdume: {n} fios duplos de {l} cm", r_clav_calc: "Pinos: {n} (espaço de 0,6 cm, número par)",
      r_tab_hilos: "Fios: {n} ({t} cartões × 4)", r_diam: "Diâmetro do anel: {d} cm", q_primero: "Como você está começando, pratique primeiro aqui. Depois passe para {x}.",
      calc_hilo: "Quanto fio eu preciso", calc_hilo_ayuda: "Ajuste o tamanho. As densidades vêm do projeto; mude-as se sua amostra for diferente.",
      epc: "Fios de urdume por cm", ppc: "Passadas de trama por cm", desp: "Perda de urdume (cm)", m100: "Metros a cada 100 g da sua lã",
      m100_ayuda: "Vem no rótulo do novelo.", r_urdimbre: "Urdume: {m} m", r_trama: "Trama: {m} m", r_total: "Total: {m} m ≈ {g} g ≈ {o} novelo(s) de 100 g",
      punto_calc: "Para tricô no tear circular, teça 10 voltas de amostra, pese e multiplique pelo comprimento desejado.",
      objetivo: "Objetivo", telar_rec: "Tear recomendado", pasos: "Passos", progreso: "Progresso", estado: "Estado",
      e_pendiente: "Pendente", e_curso: "Em andamento", e_terminado: "Concluído", errores_comunes: "Se acontecer isto", variacion: "Para explorar",
      notas: "Minhas notas", notas_ayuda: "Truques, mudanças, em que passada parou. Salva sozinho.", fotos: "Fotos do progresso", foto_add: "Adicionar foto",
      foto_nota: "Nota da foto (opcional)", foto_borrar: "Apagar esta foto?", imprimir: "Imprimir ou salvar PDF", paso_a_paso: "Um passo de cada vez",
      ver_lista: "Ver lista completa", paso_de: "Passo {n} de {t}", anterior: "Anterior", siguiente_b: "Próximo", marcar_hecho: "Marcar feito", hecho: "Feito",
      reiniciar: "Reiniciar progresso", reiniciar_conf: "Todos os passos deste projeto serão desmarcados. Suas notas e fotos continuam.",
      felicidades: "Você concluiu o projeto. Anote qual decisão sentiu mais sua.", min: "{n} min", horas: "{n} h",
      mis_proyectos: "Meus projetos próprios", nuevo: "Novo projeto", editar_p: "Editar projeto", titulo: "Título", nivel: "Nível", telar: "Tear",
      lineas: "Um por linha", guardar_p: "Salvar projeto", borrar_p: "Apagar projeto", borrar_p_conf: "Este projeto será apagado com suas notas e fotos.",
      falta_titulo: "Escreva um título.", ninguno: "Nenhum",
      fibras: "Fibras e teares", fibras_ayuda: "Escolha uma fibra para ver com quais teares funciona melhor. Notas indicativas de 0 a 10.",
      f_animal: "Animal", f_vegetal: "Vegetal", f_sintetica: "Sintética", f_reciclada: "Reciclada",
      excelente: "Muito boa", buena: "Boa", moderada: "Com cuidado", no_rec: "Não recomendada",
      sinteticas: "Fibras sintéticas no tear",
      sint1: "<b>No urdume</b> (fios tensos): náilon e poliéster aguentam muita tensão sem arrebentar. O acrílico estica; se tensionar muito, a peça encolhe ao sair do tear.",
      sint2: "<b>Na trama</b> (sem tensão): bom lugar para chenille, fios fantasia ou com brilho.",
      sint3: "<b>Vantagem prática:</b> não feltram com o atrito do pente, ao contrário de algumas lãs naturais.",
      checklist: "O que eu tenho", checklist_ayuda: "Marque o que você já tem na sua oficina.", tengo: "{n} de {t}",
      c_hilo: "Fios", c_herramienta: "Ferramentas para tecer", c_construccion: "Para construir teares", c_accesorio: "Acessórios",
      reciclar: "Reciclar lã", rec1: "Descosture as costuras de uma peça de tricô e encontre o fio do arremate.", rec2: "Desmanche enrolando a lã em meada (duas cadeiras servem).",
      rec3: "Amarre a meada em 4 pontos, lave em água morna sem esfregar e pendure com um peso leve para tirar as ondas.", rec4: "Quando secar, faça novelos. Use na trama.",
      herram: "Ferramentas", errores: "Erros frequentes", errores_desc: "Se acontecer isto, confira aquilo.", glosario: "Glossário", glosario_desc: "Palavras do tear explicadas de forma simples.",
      comparar: "Comparar teares", comparar_desc: "Dificuldade, portabilidade, tamanho e tempo, lado a lado.", perfil: "Meu perfil", perfil_desc: "Seu nome, seus teares e seu progresso.",
      causa: "Por que acontece", solucion: "O que fazer", telares_rel: "Teares", filtrar_telar: "Filtrar por tear",
      q1: "Quanta experiência você tem com tear?", q1a: "Nenhuma", q1b: "Alguma", q1c: "Bastante",
      q2: "O que você gostaria de tecer primeiro?", q2a: "Algo pequeno e decorativo", q2b: "Um cachecol ou tecido longo", q2c: "Uma manta ou tapete", q2d: "Uma fita ou alça", q2e: "Um gorro ou meias",
      q3: "Com o que você conta para construí-lo?", q3a: "Tesoura e papelão", q3b: "Ferramentas básicas (martelo, serrote)", q3c: "Furadeira e mais tempo",
      q_res: "Eu sugiro", q_otra: "Também pode servir", q_reset: "Responder de novo", q_ver: "Ver ficha",
      nombre: "Seu nome (opcional)", nombre_ayuda: "Só para cumprimentar você. Fica neste aparelho.", hola: "Olá, {n}",
      est_vistos: "Teares revisados", est_tengo: "Teares que tenho", est_curso: "Projetos em andamento", est_term: "Projetos concluídos", est_fotos: "Fotos",
      voz: "Minha voz própria", voz_ayuda: "Anote as decisões que sente suas: cores, texturas, escalas. Vai ajudar a reconhecer seu estilo.",
      otras: "Outros apps da oficina", lema: "Aprenda a construir teares e a tecer, passo a passo, no seu ritmo.",
      columnas_dif: "Dificuldade", columnas_port: "Portabilidade", columnas_tam: "Tamanho", columnas_fab: "Construção", columnas_mat: "Materiais", columnas_usos: "Usos"
    }
  };
  ["es", "en", "pt"].forEach(l => Object.assign(TX[l], window.TALLER.TX[l]));

  /* ---------- Ilustraciones simples por telar (trazo) ---------- */
  const DIB = {
    carton: '<rect x="14" y="10" width="36" height="44" rx="1"/><path d="M18 10v4M22 10v4M26 10v4M30 10v4M34 10v4M38 10v4M42 10v4M46 10v4M18 50v4M22 50v4M26 50v4M30 50v4M34 50v4M38 50v4M42 50v4M46 50v4"/><path d="M18 14v36M22 14v36M26 14v36M30 14v36M34 14v36M38 14v36M42 14v36M46 14v36" opacity=".5"/><path d="M17 36h30M17 40h30M17 44h30"/>',
    bastidor: '<rect x="10" y="8" width="44" height="48" rx="2"/><rect x="14" y="12" width="36" height="40"/><path d="M18 12v40M22 12v40M26 12v40M30 12v40M34 12v40M38 12v40M42 12v40M46 12v40" opacity=".5"/><path d="M14 38h36M14 42h36M14 46h36"/>',
    circular: '<circle cx="32" cy="32" r="24"/><path d="M32 8v48M8 32h48M15 15l34 34M49 15 15 49" opacity=".5"/><circle cx="32" cy="32" r="6"/><circle cx="32" cy="32" r="11"/>',
    peine: '<path d="M6 20h52M6 46h52M10 20v30M54 20v30"/><rect x="12" y="28" width="40" height="8"/><path d="M16 28v8M20 28v8M24 28v8M28 28v8M32 28v8M36 28v8M40 28v8M44 28v8M48 28v8"/><path d="M14 46l-4 10M50 46l4 10"/>',
    maria: '<path d="M10 8v48M54 8v48"/><rect x="8" y="8" width="48" height="5" rx="2"/><rect x="8" y="51" width="48" height="5" rx="2"/><circle cx="58" cy="10.5" r="3.5"/><circle cx="58" cy="53.5" r="3.5"/><path d="M58 7v7M54.5 10.5h7M58 50v7M54.5 53.5h7" stroke-width="1"/><path d="M16 13v38M20 13v38M24 13v38M28 13v38M32 13v38M36 13v38M40 13v38M44 13v38M48 13v38" opacity=".45"/><rect x="11" y="27" width="42" height="9" rx="1.5"/><path d="M18 27v9M26 27v9M34 27v9M42 27v9M50 27v9" stroke-width="1.5"/><circle cx="14" cy="31.5" r="1"/><circle cx="22" cy="31.5" r="1"/><circle cx="30" cy="31.5" r="1"/><circle cx="38" cy="31.5" r="1"/><circle cx="46" cy="31.5" r="1"/><path d="M8 26l-3-2M8 37l-3 2" stroke-width="1.5"/>',
    mapuche: '<path d="M14 4v56M50 4v56M10 12h44M10 52h44"/><path d="M18 12v40M22 12v40M26 12v40M30 12v40M34 12v40M38 12v40M42 12v40M46 12v40" opacity=".5"/><path d="M32 30l-8 8 8 8 8-8z"/>',
    vikingo: '<rect x="8" y="22" width="12" height="12" rx="1"/><rect x="24" y="22" width="12" height="12" rx="1"/><rect x="40" y="22" width="12" height="12" rx="1"/><circle cx="11" cy="25" r="1"/><circle cx="17" cy="31" r="1"/><circle cx="27" cy="25" r="1"/><circle cx="33" cy="31" r="1"/><circle cx="43" cy="25" r="1"/><circle cx="49" cy="31" r="1"/><path d="M4 28h56" opacity=".5"/><path d="M8 46h48v8H8z"/><path d="M12 46l4 8M20 46l4 8M28 46l4 8M36 46l4 8M44 46l4 8"/>',
    clavijas: '<rect x="6" y="44" width="52" height="10" rx="2"/><path d="M12 44V16M20 44V16M28 44V16M36 44V16M44 44V16M52 44V16"/><path d="M12 30c4-3 4 3 8 0s4 3 8 0 4 3 8 0 4 3 8 0 4 3 8 0M12 36c4-3 4 3 8 0s4 3 8 0 4 3 8 0 4 3 8 0 4 3 8 0"/>',
    huck: '<rect x="8" y="8" width="48" height="48"/><path d="M8 20h48M8 32h48M8 44h48M20 8v48M32 8v48M44 8v48" opacity=".4"/><rect x="12" y="12" width="6" height="6"/><rect x="36" y="12" width="6" height="6"/><rect x="24" y="24" width="6" height="6"/><rect x="48" y="24" width="6" height="6"/><rect x="12" y="36" width="6" height="6"/><rect x="36" y="36" width="6" height="6"/>',
    calcetines: '<ellipse cx="32" cy="20" rx="22" ry="8"/><path d="M10 20v10c0 4 10 8 22 8s22-4 22-8V20"/><path d="M14 14v-4M20 12V8M26 11V7M32 11V7M38 11V7M44 12V8M50 14v-4"/><path d="M26 38v8c0 6 4 10 10 10h8"/>'
  };
  const dibujo = id => '<div class="ilustracion"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (DIB[id] || DIB.bastidor) + "</svg></div>";
  const imagenTelar = (tl, grande) => tl.img
    ? '<figure style="margin:0"><img class="' + (grande ? "" : "miniatura") + '" src="' + tl.img + '" alt="' + esc(L(tl.nombre)) + '" loading="lazy" style="border-radius:10px;' + (grande ? "max-height:360px;width:auto;display:block;margin:0 auto" : "") + '">' + (grande ? '<figcaption class="peq suave">' + t("ilus_ia") + (tl.imgNota ? " " + esc(L(tl.imgNota)) : "") + "</figcaption>" : "") + "</figure>"
    : dibujo(tl.icono);

  /* ---------- Estado ---------- */
  const g = (k, d) => K.get(k, d);
  const lista = k => g(k, []);
  const telar = id => TELARES.find(x => x.id === id || (x.alias || []).includes(id));
  const propios = () => lista("propios");
  const proyecto = id => PROYECTOS.find(p => p.id === id) || propios().find(p => p.id === id);
  const esPropio = p => p && String(p.id).startsWith("p_");
  const prog = id => (g("progreso", {})[id]) || { pasos: [], notas: "", fotos: [] };
  async function setProg(id, cambios) { const todo = Object.assign({}, g("progreso", {})); todo[id] = Object.assign({}, prog(id), cambios); await K.set("progreso", todo); }
  const pasosDe = p => esPropio(p) ? (p.pasos || []).map(x => ({ es: x, en: x, pt: x })) : p.pasos;
  function estadoDe(p) { const pr = prog(p.id), n = pasosDe(p).length, h = pr.pasos.filter(Boolean).length; return h === 0 ? "pendiente" : h >= n ? "terminado" : "curso"; }
  const pct = p => { const n = pasosDe(p).length; return n ? Math.round(100 * prog(p.id).pasos.filter(Boolean).length / n) : 0; };
  const nivelChip = n => '<span class="chip n' + n + '">' + "●".repeat(n) + "○".repeat(3 - n) + " " + t("nivel" + n) + "</span>";
  const tiempo = m => m >= 60 ? t("horas", { n: (Math.round(m / 6) / 10).toString().replace(".", K.lang === "en" ? "." : ",") }) : t("min", { n: m });
  const num = (x, d) => { const v = Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0); return v.toLocaleString(K.lang === "pt" ? "pt-BR" : K.lang === "en" ? "en" : "es-CL"); };
  const nivelTxt = v => [t("bajo"), t("medio"), t("alto")][v - 1];
  const tamTxt = v => [t("chico"), t("mediano"), t("grande")][v - 1];
  const filtrosNivel = (actual, attr) => '<div class="filtros" role="group">' + [0, 1, 2, 3].map(n =>
    '<button class="btn chico" ' + attr + '="' + n + '" aria-pressed="' + (actual === n) + '">' + (n ? t("nivel" + n) : t("todos")) + "</button>").join("") + "</div>";
  const lis = arr => "<ul>" + arr.map(x => "<li>" + esc(L(x)) + "</li>").join("") + "</ul>";
  let TL = null; const taller = () => TL || (TL = window.TALLER.crear({ t, L, esc, ic, K, TELARES, PROYECTOS, telar, num, lista, nivelChip, tiempo }));
  let filtro = { telNivel: 0, telTexto: "", proNivel: 0, proCat: "", proTexto: "", errTelar: "", fibra: "oveja", quiz: {} };

  /* ---------- Inicio ---------- */
  function vInicio() {
    const perfil = g("perfil", {}), vistos = lista("vistos");
    const todos = PROYECTOS.concat(propios());
    const term = todos.filter(p => estadoDe(p) === "terminado").length, curso = todos.filter(p => estadoDe(p) === "curso");
    const ultimo = g("ultimoProyecto", null), pu = ultimo && proyecto(ultimo);
    let retomar = '<p class="suave">' + t("sin_retomar") + "</p>";
    if (pu && estadoDe(pu) !== "terminado") {
      const pasos = pasosDe(pu), i = prog(pu.id).pasos.findIndex(x => !x), n = i < 0 ? 0 : i;
      retomar = "<p><b>" + esc(L(pu.titulo)) + "</b></p><p>" + t("retomar_en", { n: n + 1, p: esc(L(pasos[n])) }) + '</p><div class="barra" aria-hidden="true"><i style="width:' + pct(pu) + '%"></i></div><p style="margin-top:.7rem"><a class="btn primario" href="#/proyecto/' + pu.id + '">' + t("retomar") + "</a></p>";
    }
    const consejo = CONSEJOS[new Date().getDate() % CONSEJOS.length];
    return '<h1>' + (perfil.nombre ? t("hola", { n: esc(perfil.nombre) }) : esc(L(APPDEF.nombre))) + "</h1>" +
      '<p class="suave">' + t("lema") + "</p>" +
      '<div class="tarjeta"><h2>' + t("retomar") + "</h2>" + retomar + "</div>" +
      '<div class="tarjeta k-ocultar-en-enfoque"><h2>' + t("empieza") + '</h2><ol class="pasos"><li>' + t("emp1") + "</li><li>" + t("emp2") + "</li><li>" + t("emp3") + '</li></ol><p style="margin-top:.8rem" class="fila"><a class="btn primario" href="#/telar/carton">' + t("emp_ir") + '</a><a class="btn" href="#/quiz">' + t("quiz_corto") + "</a></p></div>" +
      '<div class="rejilla k-ocultar-en-enfoque"><div class="tarjeta"><h2>' + t("tu_avance") + "</h2><p>" + t("av_vistos", { n: vistos.length, t: TELARES.length }) + '</p><div class="barra" aria-hidden="true"><i style="width:' + Math.round(100 * vistos.length / TELARES.length) + '%"></i></div><p style="margin-top:.6rem">' + t("av_proy", { n: term, e: curso.length }) + "</p></div>" +
      '<div class="tarjeta"><h2>' + t("consejo_dia") + "</h2><p>" + esc(L(consejo)) + "</p></div></div>";
  }

  /* ---------- Telares ---------- */
  function tarjetaTelar(tl) {
    const fav = lista("favs").includes(tl.id);
    return '<article class="tarjeta"><a href="#/telar/' + tl.id + '" style="color:inherit;text-decoration:none;display:block">' + imagenTelar(tl) +
      '<h3 style="margin-top:.6rem">' + esc(L(tl.nombre)) + "</h3></a>" +
      '<p class="fila">' + nivelChip(tl.nivel) + '<span class="chip">' + esc(L(tl.tipo)) + "</span>" + (fav ? '<span class="chip">★ ' + t("fav_quitar") + "</span>" : "") + "</p>" +
      '<p class="peq">' + esc(L(tl.desc)) + "</p></article>";
  }
  function vTelares() {
    const q = filtro.telTexto.toLowerCase();
    const res = TELARES.filter(x => (!filtro.telNivel || x.nivel === filtro.telNivel) && (!q || (L(x.nombre) + " " + L(x.desc) + " " + L(x.sirve)).toLowerCase().includes(q)));
    const favs = lista("favs").map(telar).filter(Boolean), rec = lista("recientes").map(telar).filter(Boolean);
    return {
      html: "<h1>" + t("n_telares") + "</h1>" +
        (favs.length ? '<div class="tarjeta k-ocultar-en-enfoque"><h2>' + t("favoritos") + '</h2><p class="fila">' + favs.map(x => '<a class="btn chico" href="#/telar/' + x.id + '">★ ' + esc(L(x.nombre)) + "</a>").join("") + "</p></div>" : "") +
        (rec.length ? '<p class="fila peq k-ocultar-en-enfoque"><span class="suave">' + t("recientes") + ":</span> " + rec.map(x => '<a href="#/telar/' + x.id + '">' + esc(L(x.nombre)) + "</a>").join(" · ") + "</p>" : "") +
        '<label for="bt">' + t("buscar_telar") + '</label><input id="bt" type="search" value="' + esc(filtro.telTexto) + '">' +
        '<div style="margin-top:.6rem">' + filtrosNivel(filtro.telNivel, "data-fn") + "</div>" +
        '<div class="rejilla" id="lista">' + (res.length ? res.map(tarjetaTelar).join("") : '<p class="vacio">' + t("sin_res") + "</p>") + "</div>" +
        '<p class="fila k-ocultar-en-enfoque"><a class="btn" href="#/comparar">' + t("comparar") + '</a><a class="btn" href="#/quiz">' + t("quiz_corto") + "</a></p>",
      montar(c) {
        c.querySelector("#bt").addEventListener("input", e => { filtro.telTexto = e.target.value; const pos = e.target.selectionStart; K.render(); const i = document.getElementById("bt"); i.focus(); i.setSelectionRange(pos, pos); });
        c.querySelectorAll("[data-fn]").forEach(b => b.onclick = () => { filtro.telNivel = +b.dataset.fn; K.render(); });
      }
    };
  }
  function calcTelarHTML(tl) {
    const tipo = tl.calc, c = g("calcTelar", {})[tl.id] || {};
    const campo = (id, et, v) => '<label for="' + id + '">' + et + '</label><input id="' + id + '" type="number" inputmode="decimal" min="1" step="1" value="' + v + '">';
    let campos = "";
    if (tipo === "circular") campos = campo("cd", t("diametro"), c.d || 15);
    else if (tipo === "tablillas") campos = campo("cn", t("n_tablillas"), c.n || 12) + campo("cl", t("alto_p"), c.l || 100);
    else if (tipo === "calcetines") campos = campo("cc", t("contorno"), c.c || 28);
    else if (tipo === "witral") campos = campo("ca", t("ancho"), c.a || 40) + campo("cl", t("alto_p"), c.l || 120) + campo("cdn", t("densidad"), c.dn || 6) + '<p class="peq suave" style="grid-column:1/-1">' + t("w_ayuda") + "</p>";
    else if (tipo === "clavijas") campos = campo("ca", t("ancho"), c.a || 70) + campo("cl", t("alto_p"), c.l || 100);
    else campos = campo("ca", t("ancho"), c.a || (tipo === "peine" || tipo === "maria" ? 25 : 20)) + campo("cl", t("alto_p"), c.l || (tipo === "peine" || tipo === "maria" ? 160 : 25));
    return '<section class="tarjeta" aria-labelledby="hc"><h2 id="hc">' + ic("regla", 'style="width:22px;height:22px;vertical-align:-4px"') + " " + t("calc") + '</h2><p class="peq suave">' + t("calc_ayuda") + '</p><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">' + campos + '</div><div id="calc-res" class="nota ok" style="margin-top:1rem" aria-live="polite"></div></section>';
  }
  function calcTelar(tl, c) {
    const v = id => { const el = c.querySelector("#" + id); return el ? Math.max(0, parseFloat(el.value) || 0) : 0; };
    const out = [], tipo = tl.calc;
    const guardar = o => { const todo = Object.assign({}, g("calcTelar", {})); todo[tl.id] = o; K.set("calcTelar", todo); };
    if (tipo === "carton") {
      const a = v("ca"), l = v("cl"), n = Math.floor(a / 0.5) + 1;
      out.push(t("r_carton", { a: num(a + 4), b: num(l + 4) }), t("r_ranuras", { n }), t("r_urd", { m: num(n * (l + 4) * 1.1 / 100, 1) })); guardar({ a, l });
    } else if (tipo === "bastidor") {
      const a = v("ca"), l = v("cl"), wi = a + 6, hi = l + 12, n = Math.ceil(a / 0.5) + 1;
      out.push(t("r_listones", { a: num(wi + 4), b: num(hi), t: num(2 * (wi + 4) + 2 * hi) }), t("r_clavos", { n: n * 2 }), t("r_hilos", { n }), t("r_urd", { m: num(n * (hi + 2) * 1.1 / 100, 1) })); guardar({ a, l });
    } else if (tipo === "witral") {
      const a = v("ca"), l = v("cl"), dn = v("cdn") || 6, x = 10, s = 15, d = l + x;
      let n = Math.ceil(a * dn); if (n % 2) n++;
      out.push(t("w_dist", { d: num(d), x }), t("w_trav", { a: num(a + 2 * s + 10), s }), t("w_vert", { l: num(d + 2 * s + 10) }), t("w_hilos", { n, v: n / 2 }), t("r_urd", { m: num(n * (d + 10) * 1.1 / 100, 1) }), t("w_varillas", { a: num(a + 10) }), t("w_amarras"));
      guardar({ a, l, dn });
    } else if (tipo === "circular") {
      const d = v("cd"); let n = Math.max(11, Math.round(Math.PI * d / 2)); if (n % 2 === 0) n++;
      out.push(t("r_rayos", { n }), t("r_urd", { m: num((n * d / 2 + 30) * 1.1 / 100, 1) })); guardar({ d });
    } else if (tipo === "maria") {
      const a = v("ca"), l = v("cl"), hilos = Math.ceil(a * 3), desp = 50;
      out.push(t("r_hilos", { n: hilos }), t("r_largo_urd", { l: num(l + desp), d: desp }), t("r_urd", { m: num(hilos * (l + desp) / 100, 1) })); guardar({ a, l });
    } else if (tipo === "peine") {
      const a = v("ca"), l = v("cl"), epc = 3, hilos = Math.ceil(a * epc), palitos = Math.ceil(hilos / 2) + 1, desp = 50;
      out.push(t("r_peine", { a: num(a + 4), n: palitos }), t("r_hilos", { n: hilos }), t("r_largo_urd", { l: num(l + desp), d: desp }), t("r_urd", { m: num(hilos * (l + desp) / 100, 1) })); guardar({ a, l });
    } else if (tipo === "tablillas") {
      const n = Math.round(v("cn")), l = v("cl"), h = n * 4;
      out.push(t("r_tab_hilos", { n: h, t: n }), t("r_largo_urd", { l: num(l + 40), d: 40 }), t("r_urd", { m: num(h * (l + 40) / 100, 1) })); guardar({ n, l });
    } else if (tipo === "clavijas") {
      const a = v("ca"), l = v("cl"), n = Math.floor(a / 2.5) + 1;
      out.push(t("r_clavijas", { n, a: num(a + 5) }), t("r_urd_clav", { n, l: num(2 * (l + 50)) }), t("r_urd", { m: num(n * 2 * (l + 50) / 100, 1) })); guardar({ a, l });
    } else if (tipo === "calcetines") {
      const cc = v("cc"); let n = Math.round(cc / 0.6); if (n % 2) n++;
      out.push(t("r_clav_calc", { n }), t("r_diam", { d: num(cc / Math.PI, 1) })); guardar({ c: cc });
    }
    c.querySelector("#calc-res").innerHTML = "<ul style='margin:0'>" + out.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  }
  function vTelar(id) {
    const tl = telar(id); if (!tl) return vTelares(); id = tl.id;
    const vistos = lista("vistos"), favs = lista("favs"), tengo = lista("construidos");
    if (!vistos.includes(id)) K.set("vistos", vistos.concat(id));
    K.set("recientes", [id].concat(lista("recientes").filter(x => x !== id)).slice(0, 5));
    const proys = PROYECTOS.filter(p => p.telar === id);
    const idx = TELARES.indexOf(tl), sig = TELARES.slice(idx + 1).concat(TELARES.slice(0, idx)).find(x => x.nivel >= tl.nivel && !vistos.includes(x.id)) || TELARES[(idx + 1) % TELARES.length];
    const seccion = (tit, cuerpo) => '<section class="tarjeta"><h2>' + tit + "</h2>" + cuerpo + "</section>";
    return {
      html: '<p class="no-imprimir"><a href="#/telares">← ' + t("n_telares") + "</a></p><h1>" + esc(L(tl.nombre)) + "</h1>" +
        '<p class="fila">' + nivelChip(tl.nivel) + '<span class="chip">' + esc(L(tl.tipo)) + '</span><span class="chip">' + ic("reloj", 'style="width:16px;height:16px"') + " " + t("tiempo_fab", { t: tiempo(tl.fabMin) }) + "</span></p>" +
        '<div class="fila no-imprimir" style="margin-bottom:1rem"><button class="btn" id="fav" aria-pressed="' + favs.includes(id) + '">' + ic("estrella") + (favs.includes(id) ? t("fav_quitar") : t("fav_add")) + "</button>" +
        '<label class="casilla" style="margin:0"><input type="checkbox" id="tengo"' + (tengo.includes(id) ? " checked" : "") + "> " + t("lo_construi") + "</label></div>" +
        (tl.revisar ? '<p class="nota aviso">' + t("revisar") + "</p>" : "") +
        '<div class="tarjeta">' + imagenTelar(tl, true) + '<p style="margin-top:.8rem">' + esc(L(tl.desc)) + "</p></div>" +
        seccion(t("para_que"), "<p>" + esc(L(tl.sirve)) + '</p><p class="fila"><span class="chip">' + t("portabilidad") + ": " + nivelTxt(tl.portabilidad) + '</span><span class="chip">' + t("tamano") + ": " + tamTxt(tl.tamano) + "</span></p>") +
        '<div class="rejilla">' + seccion(t("materiales"), lis(tl.materiales)) + seccion(t("herramientas"), lis(tl.herramientas)) + "</div>" +
        seccion(t("fabricar"), '<ol class="pasos">' + tl.pasos.map(p => "<li>" + esc(L(p)) + "</li>").join("") + "</ol>") +
        calcTelarHTML(tl) +
        taller().seccionPuntos(tl) +
        '<div class="rejilla">' + seccion(t("ventajas"), lis(tl.ventajas)) + seccion(t("limites"), lis(tl.limites)) + "</div>" +
        seccion(t("errores_fab"), lis(tl.erroresFab)) +
        '<p class="nota ok"><b>' + t("consejo_ini") + ":</b> " + esc(L(tl.consejo)) + "</p>" +
        '<p class="nota"><b>' + t("zurdos") + ":</b> " + esc(L(tl.zurdos)) + "</p>" +
        (proys.length ? seccion(t("proy_posibles"), '<p class="fila">' + proys.map(p => '<a class="btn" href="#/proyecto/' + p.id + '">' + esc(L(p.titulo)) + "</a>").join("") + "</p>") : "") +
        '<p class="no-imprimir k-ocultar-en-enfoque"><b>' + t("siguiente") + ':</b> <a href="#/telar/' + sig.id + '">' + esc(L(sig.nombre)) + "</a></p>" +
        '<p class="no-imprimir"><button class="btn" onclick="print()">' + ic("imprimir") + t("imprimir") + "</button></p>",
      montar(c) {
        c.querySelector("#fav").onclick = async () => { const f = lista("favs"); await K.set("favs", f.includes(id) ? f.filter(x => x !== id) : f.concat(id)); K.render(); };
        c.querySelector("#tengo").onchange = e => { const f = lista("construidos"); K.set("construidos", e.target.checked ? f.concat(id) : f.filter(x => x !== id)); };
        c.querySelectorAll("#calc-res, input[type=number]").length && c.querySelectorAll("input[type=number]").forEach(i => i.addEventListener("input", () => calcTelar(tl, c)));
        calcTelar(tl, c);
      }
    };
  }

  /* ---------- Proyectos ---------- */
  function tarjetaProyecto(p) {
    const e = estadoDe(p), tl = telar(p.telar);
    return '<article class="tarjeta">' + (p.img ? '<a href="#/proyecto/' + p.id + '" tabindex="-1" aria-hidden="true"><img class="proy-mini" src="' + p.img + '" alt="" loading="lazy" width="120" height="120"></a>' : "") + '<h3><a href="#/proyecto/' + p.id + '">' + esc(L(p.titulo)) + "</a></h3>" +
      '<p class="fila">' + nivelChip(p.nivel || 1) + (p.cat ? '<span class="chip">' + t("cat_" + p.cat) + "</span>" : "") + (tl ? '<span class="chip">' + esc(L(tl.nombre)) + "</span>" : "") + (p.min ? '<span class="chip">' + ic("reloj", 'style="width:16px;height:16px"') + " " + tiempo(p.min) + "</span>" : "") + "</p>" +
      '<p class="peq"><b>' + t("e_" + e) + "</b> · " + pct(p) + '%</p><div class="barra" aria-hidden="true"><i style="width:' + pct(p) + '%"></i></div></article>';
  }
  function vProyectos() {
    const q = filtro.proTexto.toLowerCase();
    const filtrar = arr => arr.filter(p => (!filtro.proNivel || (p.nivel || 1) === filtro.proNivel) && (!filtro.proCat || p.cat === filtro.proCat) && (!q || L(p.titulo).toLowerCase().includes(q)));
    const base = filtrar(PROYECTOS), mios = filtrar(propios());
    return {
      html: '<div class="entre"><h1>' + t("n_proyectos") + '</h1><a class="btn primario" href="#/editar">' + ic("mas") + t("nuevo") + "</a></div>" +
        '<label for="bp">' + t("buscar_proy") + '</label><input id="bp" type="search" value="' + esc(filtro.proTexto) + '">' +
        '<div style="margin-top:.6rem">' + filtrosNivel(filtro.proNivel, "data-fp") + "</div>" +
          '<div class="filtros" role="group" aria-label="' + esc(t("cat_t")) + '" style="margin-top:.4rem">' + ["", "tapiz", "mesa", "prendas", "bolsos", "arte", "cama", "cinturones"].map(k => '<button class="btn chico" data-fc="' + k + '" aria-pressed="' + (filtro.proCat === k) + '">' + (k ? t("cat_" + k) : t("cat_todas")) + "</button>").join("") + "</div>" +
        (mios.length ? "<h2>" + t("mis_proyectos") + '</h2><div class="rejilla">' + mios.map(tarjetaProyecto).join("") + "</div>" : "") +
        [1, 2, 3].filter(n => !filtro.proNivel || n === filtro.proNivel).map(n => { const ps = base.filter(p => p.nivel === n); return ps.length ? "<h2>" + t("nivel" + n) + '</h2><div class="rejilla">' + ps.map(tarjetaProyecto).join("") + "</div>" : ""; }).join("") +
        (!base.length && !mios.length ? '<p class="vacio">' + t("sin_res") + "</p>" : ""),
      montar(c) {
        c.querySelector("#bp").addEventListener("input", e => { filtro.proTexto = e.target.value; const pos = e.target.selectionStart; K.render(); const i = document.getElementById("bp"); i.focus(); i.setSelectionRange(pos, pos); });
        c.querySelectorAll("[data-fp]").forEach(b => b.onclick = () => { filtro.proNivel = +b.dataset.fp; K.render(); });
        c.querySelectorAll("[data-fc]").forEach(b => b.onclick = () => { filtro.proCat = b.dataset.fc; K.render(); });
      }
    };
  }
  function calcHiloHTML(p) {
    if (p.punto) return '<section class="tarjeta"><h2>' + t("calc_hilo") + '</h2><p>' + t("punto_calc") + "</p></section>";
    const c = Object.assign({ a: p.ancho || 20, l: p.largo || 25, epc: p.epc || 2, ppc: p.ppc || 3, desp: p.desp || 15, m100: 200 }, g("calcHilo", {})[p.id] || {});
    const f = (id, et, v, ayuda, paso) => '<label for="h' + id + '">' + et + (ayuda ? '<span class="ayuda">' + ayuda + "</span>" : "") + '</label><input id="h' + id + '" data-h="' + id + '" type="number" inputmode="decimal" min="0" step="' + (paso || 1) + '" value="' + v + '">';
    return '<section class="tarjeta no-imprimir"><h2>' + ic("regla", 'style="width:22px;height:22px;vertical-align:-4px"') + " " + t("calc_hilo") + '</h2><p class="peq suave">' + t("calc_hilo_ayuda") + '</p><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">' +
      (p.circular ? f("a", t("diametro"), c.a) : f("a", t("ancho"), c.a) + f("l", t("alto_p"), c.l)) +
      (p.circular ? "" : f("epc", t("epc"), c.epc, "", 0.5)) + f("ppc", t("ppc"), c.ppc, "", 0.5) + (p.circular ? "" : f("desp", t("desp"), c.desp)) + f("m100", t("m100"), c.m100, t("m100_ayuda")) +
      '</div><div id="hres" class="nota ok" style="margin-top:1rem" aria-live="polite"></div></section>';
  }
  function calcHilo(p, c) {
    const v = k => { const el = c.querySelector('[data-h="' + k + '"]'); return el ? Math.max(0, parseFloat(el.value) || 0) : 0; };
    const o = { a: v("a"), l: v("l"), epc: v("epc"), ppc: v("ppc"), desp: v("desp"), m100: v("m100") || 200 };
    let urd = 0, tra = 0;
    if (p.circular) { const r = o.a / 2; tra = Math.PI * r * r * o.ppc * 1.1 / 100; }
    else { urd = Math.ceil(o.a * o.epc) * (o.l + o.desp) / 100; tra = o.l * o.ppc * o.a * 1.1 / 100; }
    const tot = urd + tra, gr = tot / o.m100 * 100;
    const todo = Object.assign({}, g("calcHilo", {})); todo[p.id] = o; K.set("calcHilo", todo);
    c.querySelector("#hres").innerHTML = "<ul style='margin:0'>" + (urd ? "<li>" + t("r_urdimbre", { m: num(urd, 1) }) + "</li>" : "") + "<li>" + t("r_trama", { m: num(tra, 1) }) + "</li><li><b>" + t("r_total", { m: num(tot, 1), g: num(gr), o: Math.max(1, Math.ceil(gr / 100)) }) + "</b></li></ul>";
  }
  let modoPaso = false;
  function vProyecto(id) {
    const p = proyecto(id); if (!p) return vProyectos();
    if (g("ultimoProyecto") !== id) K.set("ultimoProyecto", id);
    const pr = prog(id), pasos = pasosDe(p), tl = telar(p.telar), e = estadoDe(p);
    const actual = Math.max(0, pr.pasos.findIndex(x => !x) < 0 ? pasos.length - 1 : pr.pasos.findIndex(x => !x));
    const listaPasos = '<ol class="pasos" style="list-style:none">' + pasos.map((s, i) => '<li class="' + (pr.pasos[i] ? "hecho" : "") + '"><label class="casilla" style="margin:0;flex:1"><input type="checkbox" data-paso="' + i + '"' + (pr.pasos[i] ? " checked" : "") + "><span>" + esc(L(s)) + "</span></label></li>").join("") + "</ol>";
    const unPaso = pasos.length ? '<div class="nota" style="font-size:1.15rem"><p class="peq"><b>' + t("paso_de", { n: actual + 1, t: pasos.length }) + "</b></p><p>" + esc(L(pasos[actual])) + '</p><div class="fila"><button class="btn" data-mover="-1"' + (actual === 0 ? " disabled" : "") + ">" + ic("flecha_izq") + t("anterior") + '</button><button class="btn primario" data-hecho="' + actual + '">' + ic("check") + (pr.pasos[actual] ? t("hecho") : t("marcar_hecho")) + "</button></div></div>" : "";
    const errores = esPropio(p) ? [] : (p.errores || []);
    const fotos = pr.fotos || [];
    return {
      html: '<p class="no-imprimir"><a href="#/proyectos">← ' + t("n_proyectos") + "</a></p><h1>" + esc(L(p.titulo)) + "</h1>" +
        '<p class="fila">' + nivelChip(p.nivel || 1) + (tl ? '<a class="chip" href="#/telar/' + tl.id + '">' + esc(L(tl.nombre)) + "</a>" : "") + (p.min ? '<span class="chip">' + tiempo(p.min) + "</span>" : "") + '<span class="chip"><b>' + t("e_" + e) + "</b></span></p>" +
        (L(p.objetivo) ? '<section class="tarjeta">' + (p.img ? '<figure class="proy-img"><img src="' + p.img + '" alt="' + esc(t("proy_img_alt", { t: L(p.titulo) })) + '" width="240" height="240"><figcaption class="peq suave">' + t("proy_img_nota") + (p.imgNota ? " " + esc(L(p.imgNota)) : "") + "</figcaption></figure>" : "") + "<h2>" + t("objetivo") + "</h2><p>" + esc(L(p.objetivo)) + "</p></section>" : "") +
        (esPropio(p) ? '<p class="no-imprimir"><a class="btn" href="#/editar/' + p.id + '">' + ic("lapiz") + t("editar_p") + "</a></p>" : "") +
        '<section class="tarjeta"><h2>' + t("materiales") + "</h2>" + (esPropio(p) ? "<ul>" + (p.materiales || []).map(m => "<li>" + esc(m) + "</li>").join("") + "</ul>" : lis(p.materiales)) + "</section>" +
        (esPropio(p) ? "" : calcHiloHTML(p)) +
        '<section class="tarjeta"><div class="entre"><h2 style="margin:0">' + t("pasos") + '</h2><button class="btn chico no-imprimir" id="modo" aria-pressed="' + modoPaso + '">' + (modoPaso ? t("ver_lista") : t("paso_a_paso")) + "</button></div>" +
        '<p class="peq" style="margin-top:.6rem">' + t("progreso") + ": " + pct(p) + '%</p><div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct(p) + '"><i style="width:' + pct(p) + '%"></i></div><div style="margin-top:.8rem">' + (modoPaso ? unPaso : listaPasos) + "</div>" +
        (e === "terminado" ? '<p class="nota ok" style="margin-top:.8rem">' + t("felicidades") + "</p>" : "") +
        (e !== "pendiente" ? '<p class="no-imprimir"><button class="btn chico" id="reini">' + t("reiniciar") + "</button></p>" : "") + "</section>" +
        (errores.length ? '<section class="tarjeta"><h2>' + t("errores_comunes") + "</h2>" + errores.map(([a, b]) => "<p><b>" + esc(L(a)) + "</b><br>→ " + esc(L(b)) + "</p>").join("") + "</section>" : "") +
        (p.variacion ? '<p class="nota"><b>' + t("variacion") + ":</b> " + esc(L(p.variacion)) + "</p>" : "") +
        '<section class="tarjeta"><h2><label for="notas" style="margin:0">' + t("notas") + '</label></h2><p class="peq suave">' + t("notas_ayuda") + '</p><textarea id="notas">' + esc(pr.notas || "") + "</textarea></section>" +
        '<section class="tarjeta"><div class="entre"><h2 style="margin:0">' + t("fotos") + '</h2><button class="btn no-imprimir" id="foto">' + ic("foto") + t("foto_add") + '</button></div><div class="galeria" style="margin-top:.8rem">' +
        fotos.map(f => '<figure><img class="miniatura" src="' + f.src + '" alt="' + esc(f.nota || L(p.titulo)) + '"><figcaption>' + esc(f.nota || "") + " " + esc(new Date(f.fecha).toLocaleDateString()) + ' <button class="btn chico icono no-imprimir" data-borrar-foto="' + f.id + '" aria-label="' + t("eliminar") + '">' + ic("basura") + "</button></figcaption></figure>").join("") +
        "</div></section>" +
        '<p class="no-imprimir"><button class="btn" onclick="print()">' + ic("imprimir") + t("imprimir") + "</button></p>",
      montar(c) {
        c.querySelectorAll("[data-paso]").forEach(i => i.onchange = async () => { const ps = pasos.map((_, k) => !!prog(id).pasos[k]); ps[+i.dataset.paso] = i.checked; await setProg(id, { pasos: ps }); K.render(); });
        const hb = c.querySelector("[data-hecho]"); if (hb) hb.onclick = async () => { const k = +hb.dataset.hecho, ps = pasos.map((_, j) => !!prog(id).pasos[j]); ps[k] = !ps[k]; await setProg(id, { pasos: ps }); K.render(); };
        const mv = c.querySelector("[data-mover]"); if (mv) mv.onclick = async () => { const ps = pasos.map((_, j) => !!prog(id).pasos[j]); if (actual > 0) ps[actual - 1] = false; await setProg(id, { pasos: ps }); K.render(); };
        c.querySelector("#modo").onclick = () => { modoPaso = !modoPaso; K.render(); };
        const r = c.querySelector("#reini"); if (r) r.onclick = async () => { if (await K.confirmar(t("reiniciar_conf"))) { await setProg(id, { pasos: [] }); K.render(); } };
        let tn = null; c.querySelector("#notas").addEventListener("input", e => { clearTimeout(tn); const v = e.target.value; tn = setTimeout(() => setProg(id, { notas: v }), 600); });
        c.querySelector("#foto").onclick = async () => {
          const f = await K.leerArchivo("image/*"); if (!f) return;
          try {
            const src = await K.imagen(f, 1200);
            const nota = await K.dialogo({ titulo: t("foto_add"), html: '<img src="' + src + '" alt="" style="max-height:240px;border-radius:8px"><label for="fn">' + t("foto_nota") + '</label><input id="fn">',
              botones: [{ texto: t("cancelar"), valor: null }, { texto: t("guardar"), clase: "primario", leer: d => d.querySelector("#fn").value }] });
            if (nota === null) return;
            await setProg(id, { fotos: (prog(id).fotos || []).concat({ id: K.uid(), src, nota: nota || "", fecha: Date.now() }) }); K.render();
          } catch (err) { K.toast(err.message); }
        };
        c.querySelectorAll("[data-borrar-foto]").forEach(b => b.onclick = async () => { if (await K.confirmar(t("foto_borrar"), { peligro: true, si: t("eliminar") })) { await setProg(id, { fotos: (prog(id).fotos || []).filter(f => f.id !== b.dataset.borrarFoto) }); K.render(); } });
        if (!esPropio(p)) { c.querySelectorAll("[data-h]").forEach(i => i.addEventListener("input", () => calcHilo(p, c))); if (c.querySelector("#hres")) calcHilo(p, c); }
      }
    };
  }
  function vEditar(id) {
    const p = id ? propios().find(x => x.id === id) : null;
    const v = p || { titulo: "", nivel: 1, telar: "", objetivo: "", materiales: [], pasos: [] };
    return {
      html: '<p><a href="#/proyectos">← ' + t("n_proyectos") + "</a></p><h1>" + (p ? t("editar_p") : t("nuevo")) + '</h1><form class="tarjeta" id="f">' +
        '<label for="ft">' + t("titulo") + '</label><input id="ft" required value="' + esc(v.titulo) + '">' +
        '<label for="fn">' + t("nivel") + '</label><select id="fn">' + [1, 2, 3].map(n => '<option value="' + n + '"' + (v.nivel === n ? " selected" : "") + ">" + t("nivel" + n) + "</option>").join("") + "</select>" +
        '<label for="fl">' + t("telar") + '</label><select id="fl"><option value="">' + t("ninguno") + "</option>" + TELARES.map(x => '<option value="' + x.id + '"' + (v.telar === x.id ? " selected" : "") + ">" + esc(L(x.nombre)) + "</option>").join("") + "</select>" +
        '<label for="fo">' + t("objetivo") + '</label><textarea id="fo">' + esc(v.objetivo) + "</textarea>" +
        '<label for="fm">' + t("materiales") + ' <span class="ayuda">' + t("lineas") + '</span></label><textarea id="fm">' + esc((v.materiales || []).join("\n")) + "</textarea>" +
        '<label for="fp">' + t("pasos") + ' <span class="ayuda">' + t("lineas") + '</span></label><textarea id="fp" style="min-height:180px">' + esc((v.pasos || []).join("\n")) + "</textarea>" +
        '<div class="fila" style="margin-top:1rem"><button class="btn primario" type="submit">' + t("guardar_p") + "</button>" + (p ? '<button class="btn peligro" type="button" id="fb">' + ic("basura") + t("borrar_p") + "</button>" : "") + "</div></form>",
      montar(c) {
        const lineas = s => s.split("\n").map(x => x.trim()).filter(Boolean);
        c.querySelector("#f").onsubmit = async e => {
          e.preventDefault();
          const titulo = c.querySelector("#ft").value.trim(); if (!titulo) { K.toast(t("falta_titulo")); return; }
          const nuevo = { id: p ? p.id : "p_" + K.uid(), titulo, nivel: +c.querySelector("#fn").value, telar: c.querySelector("#fl").value, objetivo: c.querySelector("#fo").value.trim(),
            materiales: lineas(c.querySelector("#fm").value), pasos: lineas(c.querySelector("#fp").value) };
          await K.set("propios", p ? propios().map(x => x.id === p.id ? nuevo : x) : propios().concat(nuevo));
          location.hash = "#/proyecto/" + nuevo.id;
        };
        const b = c.querySelector("#fb"); if (b) b.onclick = async () => {
          if (!(await K.confirmar(t("borrar_p_conf"), { peligro: true, si: t("borrar_p") }))) return;
          await K.set("propios", propios().filter(x => x.id !== p.id)); const pr = Object.assign({}, g("progreso", {})); delete pr[p.id]; await K.set("progreso", pr);
          location.hash = "#/proyectos";
        };
      }
    };
  }

  /* ---------- Materiales ---------- */
  function vMateriales() {
    const f = FIBRAS.find(x => x.id === filtro.fibra) || FIBRAS[0], tengo = g("tengo", {});
    const etiqueta = n => n >= 9 ? t("excelente") : n >= 7 ? t("buena") : n >= 4 ? t("moderada") : t("no_rec");
    const grupos = ["hilo", "herramienta", "construccion", "accesorio"];
    const nTengo = MATERIALES.filter(m => tengo[m[0]]).length;
    return {
      html: "<h1>" + t("n_materiales") + "</h1>" +
        '<section class="tarjeta"><h2>' + t("fibras") + '</h2><p class="peq suave">' + t("fibras_ayuda") + '</p><div class="filtros" role="group">' +
        FIBRAS.map(x => '<button class="btn chico" data-fibra="' + x.id + '" aria-pressed="' + (x.id === f.id) + '">' + esc(L(x.nombre)) + "</button>").join("") + "</div>" +
        '<p><span class="chip">' + t("f_" + f.origen) + "</span> " + esc(L(f.tip)) + '</p><div class="tabla-scroll"><table><thead><tr><th>' + t("telar") + "</th><th>0–10</th><th></th></tr></thead><tbody>" +
        TELARES.map(tl => { const n = f.comp[tl.id]; return "<tr><td>" + esc(L(tl.nombre)) + '</td><td style="min-width:120px"><div class="barra" aria-hidden="true"><i style="width:' + n * 10 + '%"></i></div></td><td><b>' + n + "</b> · " + etiqueta(n) + "</td></tr>"; }).join("") +
        "</tbody></table></div></section>" +
        (f.origen === "sintetica" ? "" : "") +
        '<details class="tarjeta"' + (f.origen === "sintetica" ? " open" : "") + "><summary>" + t("sinteticas") + "</summary><p>" + t("sint1") + "</p><p>" + t("sint2") + "</p><p>" + t("sint3") + "</p></details>" +
        '<section class="tarjeta"><div class="entre"><h2 style="margin:0">' + t("checklist") + '</h2><span class="chip">' + t("tengo", { n: nTengo, t: MATERIALES.length }) + '</span></div><p class="peq suave">' + t("checklist_ayuda") + "</p>" +
        grupos.map(gr => "<h3>" + t("c_" + gr) + "</h3>" + MATERIALES.filter(m => m[2] === gr).map(m => '<label class="casilla"><input type="checkbox" data-tengo="' + m[0] + '"' + (tengo[m[0]] ? " checked" : "") + "> " + esc(L(m[1])) + "</label>").join("")).join("") +
        "</section>" +
        '<details class="tarjeta"><summary>' + t("reciclar") + '</summary><ol class="pasos"><li>' + t("rec1") + "</li><li>" + t("rec2") + "</li><li>" + t("rec3") + "</li><li>" + t("rec4") + "</li></ol></details>",
      montar(c) {
        c.querySelectorAll("[data-fibra]").forEach(b => b.onclick = () => { filtro.fibra = b.dataset.fibra; K.render(); });
        c.querySelectorAll("[data-tengo]").forEach(i => i.onchange = async () => { const o = Object.assign({}, g("tengo", {})); o[i.dataset.tengo] = i.checked; await K.set("tengo", o); K.render(); });
      }
    };
  }

  /* ---------- Más: herramientas ---------- */
  function vMas() {
    const it = (r, icono, tit, desc) => '<a class="tarjeta" href="#/' + r + '" style="display:flex;gap:.8rem;align-items:flex-start;color:inherit;text-decoration:none"><span style="width:32px;flex:none;color:var(--acento)">' + ic(icono, 'style="width:32px;height:32px"') + "</span><span><b>" + tit + '</b><br><span class="peq suave">' + desc + "</span></span></a>";
    return "<h1>" + t("herram") + '</h1><div class="rejilla">' + it("puntos", "telar", t("puntos"), t("mas_puntos_desc")) + it("calculadora", "regla", t("calc_t"), t("mas_calc_desc")) + it("materiales", "ovillo", t("n_materiales"), t("mas_mat_desc")) + it("errores", "alerta", t("errores"), t("errores_desc")) + it("glosario", "libro", t("glosario"), t("glosario_desc")) + it("comparar", "lista", t("comparar"), t("comparar_desc")) +
      it("quiz", "estrella", t("quiz_corto"), t("quiz_desc")) + it("perfil", "persona", t("perfil"), t("perfil_desc")) + "</div>" + otrasApps();
  }
  function vErrores() {
    const res = ERRORES.filter(e => !filtro.errTelar || e.telares.includes(filtro.errTelar));
    return {
      html: "<h1>" + t("errores") + '</h1><p class="suave">' + t("errores_desc") + '</p><label for="et">' + t("filtrar_telar") + '</label><select id="et"><option value="">' + t("todos") + "</option>" +
        TELARES.map(x => '<option value="' + x.id + '"' + (filtro.errTelar === x.id ? " selected" : "") + ">" + esc(L(x.nombre)) + "</option>").join("") + '</select><div style="margin-top:1rem">' +
        res.map(e => '<details class="tarjeta"><summary>' + esc(L(e.t)) + '</summary><p class="fila">' + nivelChip(e.nivel) + "</p><p><b>" + t("causa") + ":</b> " + esc(L(e.causa)) + "</p><p><b>" + t("solucion") + ":</b> " + esc(L(e.sol)) + '</p><p class="peq suave">' + t("telares_rel") + ": " + e.telares.map(id => '<a href="#/telar/' + id + '">' + esc(L(telar(id).nombre)) + "</a>").join(", ") + "</p></details>").join("") + "</div>",
      montar(c) { c.querySelector("#et").onchange = e => { filtro.errTelar = e.target.value; K.render(); }; }
    };
  }
  function vGlosario() {
    const orden = GLOSARIO.slice().sort((a, b) => L(a[1]).localeCompare(L(b[1]), K.lang));
    return "<h1>" + t("glosario") + '</h1><p class="suave">' + t("glosario_desc") + '</p><dl class="tarjeta">' + orden.map(([id, a, b]) => '<dt id="g-' + id + '" style="font-weight:700;margin-top:.7rem">' + esc(L(a)) + '</dt><dd style="margin:0 0 .4rem">' + esc(L(b)) + "</dd>").join("") + "</dl>";
  }
  function vComparar() {
    return "<h1>" + t("comparar") + '</h1><p class="suave">' + t("comparar_desc") + "</p>" + filtrosNivel(filtro.telNivel, "data-fn") +
      '<div class="tabla-scroll tarjeta"><table><thead><tr><th>' + t("telar") + "</th><th>" + t("columnas_dif") + "</th><th>" + t("columnas_port") + "</th><th>" + t("columnas_tam") + "</th><th>" + t("columnas_fab") + "</th><th>" + t("columnas_mat") + "</th><th>" + t("columnas_usos") + "</th></tr></thead><tbody>" +
      TELARES.filter(x => !filtro.telNivel || x.nivel === filtro.telNivel).map(x => '<tr><th scope="row"><a href="#/telar/' + x.id + '">' + esc(L(x.nombre)) + "</a></th><td>" + nivelChip(x.nivel) + "</td><td>" + nivelTxt(x.portabilidad) + "</td><td>" + tamTxt(x.tamano) + "</td><td>" + tiempo(x.fabMin) + "</td><td>" + x.materiales.length + "</td><td>" + esc(L(x.sirve)) + "</td></tr>").join("") +
      "</tbody></table></div>";
  }
  function vComparar2() { return { html: vComparar(), montar(c) { c.querySelectorAll("[data-fn]").forEach(b => b.onclick = () => { filtro.telNivel = +b.dataset.fn; K.render(); }); } }; }
  function vQuiz() {
    const q = filtro.quiz;
    const pregunta = (k, opciones) => '<fieldset class="k-grupo"><legend>' + t(k) + '</legend><div class="k-opciones">' + opciones.map(o => '<button class="btn" data-q="' + k + '" data-v="' + o + '" aria-pressed="' + (q[k] === o) + '">' + t(k + o) + "</button>").join("") + "</div></fieldset>";
    let res = "";
    if (q.q1 && q.q2 && q.q3) {
      const por = { a: ["carton", "circular", "bastidor"], b: ["peine"], c: ["clavijas", "mapuche"], d: ["vikingo"], e: ["calcetines"] }[q.q2].slice();
      let orden = por.map(id => telar(id)).sort((x, y) => x.nivel - y.nivel);
      if (q.q3 === "a") orden = orden.filter(x => ["carton", "circular", "vikingo"].includes(x.id)).concat(orden.filter(x => !["carton", "circular", "vikingo"].includes(x.id)));
      if (q.q1 === "c") orden = orden.slice().sort((x, y) => y.nivel - x.nivel);
      let previo = null;
      if ((q.q1 === "a" || q.q3 === "a") && orden[0].nivel > 1) { previo = orden[0]; orden = [telar(q.q3 === "a" ? "carton" : "bastidor")].concat(orden); }
      const [pri, ...resto] = orden;
      res = '<section class="tarjeta" aria-live="polite"><h2>' + t("q_res") + ": " + esc(L(pri.nombre)) + "</h2>" + (previo ? '<p class="nota">' + t("q_primero", { x: '<a href="#/telar/' + previo.id + '">' + esc(L(previo.nombre)) + "</a>" }) + "</p>" : "") + "<p>" + esc(L(pri.consejo)) + '</p><p><a class="btn primario" href="#/telar/' + pri.id + '">' + t("q_ver") + "</a></p>" +
        (resto.length ? '<p class="peq">' + t("q_otra") + ": " + resto.map(x => '<a href="#/telar/' + x.id + '">' + esc(L(x.nombre)) + "</a>").join(", ") + "</p>" : "") + '<button class="btn chico" id="qr">' + t("q_reset") + "</button></section>";
    }
    return {
      html: "<h1>" + t("quiz_corto") + '</h1><p class="suave">' + t("quiz_desc") + "</p>" + pregunta("q1", ["a", "b", "c"]) + pregunta("q2", ["a", "b", "c", "d", "e"]) + pregunta("q3", ["a", "b", "c"]) + res,
      montar(c) {
        c.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { filtro.quiz = Object.assign({}, filtro.quiz, { [b.dataset.q]: b.dataset.v }); K.render(); });
        const r = c.querySelector("#qr"); if (r) r.onclick = () => { filtro.quiz = {}; K.render(); };
      }
    };
  }
  function vPerfil() {
    const perfil = g("perfil", {}), todos = PROYECTOS.concat(propios());
    const fotos = todos.reduce((s, p) => s + (prog(p.id).fotos || []).length, 0);
    const est = (n, txt) => '<div class="tarjeta" style="text-align:center"><div style="font-size:2rem;font-weight:700">' + n + '</div><div class="peq">' + txt + "</div></div>";
    return {
      html: "<h1>" + t("perfil") + '</h1><section class="tarjeta"><label for="pn">' + t("nombre") + '<span class="ayuda">' + t("nombre_ayuda") + '</span></label><input id="pn" value="' + esc(perfil.nombre || "") + '"></section>' +
        '<div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">' + est(lista("vistos").length, t("est_vistos")) + est(lista("construidos").length, t("est_tengo")) +
        est(todos.filter(p => estadoDe(p) === "curso").length, t("est_curso")) + est(todos.filter(p => estadoDe(p) === "terminado").length, t("est_term")) + est(fotos, t("est_fotos")) + "</div>" +
        '<section class="tarjeta"><h2><label for="pv" style="margin:0">' + t("voz") + '</label></h2><p class="peq suave">' + t("voz_ayuda") + '</p><textarea id="pv" style="min-height:160px">' + esc(perfil.voz || "") + "</textarea></section>",
      montar(c) {
        let tm = null; const guardar = () => { clearTimeout(tm); tm = setTimeout(() => K.set("perfil", { nombre: c.querySelector("#pn").value.trim(), voz: c.querySelector("#pv").value }), 600); };
        c.querySelector("#pn").addEventListener("input", guardar); c.querySelector("#pv").addEventListener("input", guardar);
      }
    };
  }
  function otrasApps() {
    return '<section class="tarjeta k-ocultar-en-enfoque"><h2>' + t("otras") + '</h2><p><a href="../">' + t("otras") + " →</a></p></section>";
  }

  /* ---------- Definición de la app ---------- */
  /* El telar María se unió con el de peine rígido (27-dic-2026): se pasa lo guardado con "maria" a "peine". */
  async function migrar() {
    const m = x => x === "maria" ? "peine" : x, uniq = a => a.filter((x, i) => a.indexOf(x) === i);
    for (const k of ["favs", "vistos", "construidos", "recientes"]) { const v = g(k, null); if (Array.isArray(v) && v.includes("maria")) await K.set(k, uniq(v.map(m))); }
    const ct = g("calcTelar", null); if (ct && ct.maria) { const n = Object.assign({}, ct); if (!n.peine) n.peine = n.maria; delete n.maria; await K.set("calcTelar", n); }
    for (const k of ["propios", "patrones", "bitacora"]) { const v = g(k, null); if (Array.isArray(v) && v.some(x => x && x.telar === "maria")) await K.set(k, v.map(x => x && x.telar === "maria" ? Object.assign({}, x, { telar: "peine" }) : x)); }
    const cl = g("calcTaller", null); if (cl && cl.telar === "maria") await K.set("calcTaller", Object.assign({}, cl, { telar: "peine" }));
    if (filtro.errTelar === "maria") filtro.errTelar = "peine";
  }
  const APPDEF = {
    alIniciar: migrar,
    id: "telares",
    nombre: { es: "Guía de Telares y Tejidos", en: "Looms & Weaving Guide", pt: "Guia de Teares e Tecelagem" },
    lema: { es: TX.es.lema, en: TX.en.lema, pt: TX.pt.lema },
    icono: ic("telar"),
    acento: { claro: ["#8A4B32", "#FFFFFF", "#F1E2D9"], oscuro: ["#E0A98F", "#2A1810", "#3A2A22"] },
    textos: TX,
    nav: [{ ruta: "inicio", icono: "casa", texto: "n_inicio" }, { ruta: "telares", icono: "telar", texto: "n_telares" }, { ruta: "proyectos", icono: "lista", texto: "n_proyectos" },
      { ruta: "patrones", icono: "cuadricula", texto: "n_patrones" }, { ruta: "bitacora", icono: "cuaderno", texto: "n_bitacora" }, { ruta: "mas", icono: "herramienta", texto: "n_mas" }],
    navPadre: { telar: "telares", proyecto: "proyectos", editar: "proyectos", errores: "mas", glosario: "mas", comparar: "mas", quiz: "mas", perfil: "mas", materiales: "mas", puntos: "mas", calculadora: "mas", patron: "patrones", entrada: "bitacora" },
    vistas: { inicio: vInicio, telares: vTelares, telar: vTelar, proyectos: vProyectos, proyecto: vProyecto, editar: vEditar, materiales: vMateriales,
      patrones: (...a) => taller().vPatrones(...a), patron: (...a) => taller().vPatron(...a), calculadora: (...a) => taller().vCalc(...a), puntos: (...a) => taller().vPuntos(...a),
      bitacora: () => taller().vBitacora(), imagen: (...x) => taller().vImagen(...x), tamano: (...x) => taller().vTamano(...x), entrada: (...a) => taller().vEntrada(...a),
      mas: vMas, errores: vErrores, glosario: vGlosario, comparar: vComparar2, quiz: vQuiz, perfil: vPerfil }
  };
  K.iniciar(APPDEF);
})();
