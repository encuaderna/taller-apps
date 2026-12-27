/* Punto Cruz Studio: pantallas. Usa Kit (../kit/kit.js), DMC (dmc.js), PC (motor.js) y DATOS (datos.js). */
(function () {
  "use strict";
  const { GUIAS, TIPS, ETIQUETAS, MUESTRAS } = window.DATOS;
  const K = window.Kit, t = K.t, L = K.L, esc = K.esc, ic = K.ic;

  const TX = {
    es: {
      n_inicio: "Inicio", n_nuevo: "Nuevo", n_biblioteca: "Biblioteca", n_ayuda: "Ayuda",
      lema: "Convierte una imagen en patrón de punto cruz, edítalo y marca tu avance mientras bordas.",
      hola: "Hola", tu_nivel: "Tu nivel", nivel1: "Principiante", nivel2: "Intermedio", nivel3: "Avanzado",
      bordando: "Bordando ahora", sin_bordando: "No tienes patrones en progreso. Abre uno de la Biblioteca o crea uno nuevo.", nuevo_patron: "Nuevo patrón", ir_biblioteca: "Ir a la Biblioteca",
      este_mes: "Este mes", puntadas_mes: "Puntadas marcadas", terminados_mes: "Proyectos terminados", semana: "Semana {n}", sin_datos_mes: "Aún no marcas puntadas este mes.",
      paso: "Paso {n} de 3", p1: "Subir imagen", p2: "Ajustar", p3: "Generar patrón",
      p1_desc: "Elige una foto o un dibujo. La imagen se usa solo en este dispositivo y no se guarda.", p2_desc: "Tamaño, tela, colores y fondo, con vista previa.", p3_desc: "Se guarda en tu Biblioteca, lista para editar y bordar.",
      elegir_imagen: "Elegir imagen", o_arrastra: "o arrástrala aquí", en_blanco: "Empezar con cuadrícula en blanco", ancho_p: "Ancho (puntadas)", alto_p: "Alto (puntadas)", crear_blanco: "Crear cuadrícula",
      nombre: "Nombre del patrón", ancho: "Ancho en puntadas", aida: "Tela Aida (cuadros por pulgada)", max_colores: "Máximo de colores", quitar_fondo: "Quitar fondo (no se borda)", limpiar: "Limpiar puntadas sueltas",
      generando: "Calculando…", cambiar_imagen: "Cambiar imagen", generar: "Generar patrón", img_error: "No se pudo leer la imagen. Prueba con JPG o PNG.",
      puntadas: "puntadas", col_puntadas: "Puntadas", tamano: "Tamaño", tamano_cm: "{a} × {b} cm en Aida {c}", colores: "Colores", total: "Puntadas totales", dificultad: "Dificultad", dif1: "Fácil", dif2: "Media", dif3: "Difícil", tiempo: "Tiempo estimado", tiempo_v: "{h} h (a {p} puntadas por hora)",
      estimacion: "Estimaciones: dependen de tu ritmo y tu tela.",
      buscar: "Buscar patrón", todos: "Todos", e_borrador: "Borrador", e_progreso: "En progreso", e_terminado: "Terminado", etiquetas: "Etiquetas", sin_patrones: "No hay patrones con esos filtros.", exportar_csv: "Exportar lista (CSV)", importar: "Importar patrón (.json)", importado: "Patrón importado.", import_error: "El archivo no es un patrón de esta app.",
      bordar: "Bordar", editar: "Editar", abrir: "Abrir", imprimir: "Imprimir o PDF", png: "Descargar imagen (PNG)", exportar: "Exportar patrón (.json)", duplicar: "Duplicar", copia_de: "Copia de {n}", eliminar_p: "Eliminar patrón", eliminar_conf: "Se borrará «{n}» con su avance, notas y fotos.",
      estado: "Estado", avance: "Avance", hebras: "Hebras", hebras_ayuda: "Cuántas hebras del mouliné usas al bordar.",
      t_hilo: "Hilo que necesitas", hilo_nota: "Estimación: cruz completa + 20 % para inicios y remates. Madeja DMC de 8 m con 6 hebras.", metros: "Metros", madejas: "Madejas", simbolo: "Símbolo", hilo: "Hilo", nombre_c: "Nombre", total_h: "Total",
      notas: "Notas", notas_ayuda: "Se guarda sola.", etiq_add: "Agregar etiqueta", etiq_max: "Máximo 8 etiquetas.", quitar_etiq: "Quitar etiqueta {n}",
      fotos: "Fotos de avance", foto_add: "Agregar foto de avance", foto_nota: "Qué aprendí, corregí o decidí (máx. 140)", foto_borrar: "¿Borrar esta foto?", foto_pct: "{p} % de avance", sin_fotos: "Aún no hay fotos. La app anota la fecha y el avance de cada una.",
      aprendi: "Lo que aprendí con este proyecto", foto_final: "Foto final", foto_final_add: "Agregar foto final", foto_final_cambiar: "Cambiar foto final", fotos_ayuda: "Las fotos quedan solo en este dispositivo.",
      herramientas: "Herramientas", lapiz: "Lápiz", borrador: "Borrador", gotero: "Cuentagotas", balde: "Relleno", mover: "Mover", deshacer: "Deshacer", rehacer: "Rehacer", zoom_mas: "Acercar", zoom_menos: "Alejar",
      vista: "Vista", v_color: "Colores", v_simbolo: "Símbolos", v_ambos: "Ambos", paleta: "Paleta", cambiar_hilo: "Cambiar hilo", unir: "Unir con…", unir_tit: "Unir «{a}» con otro color", unir_ayuda: "Las puntadas de este color pasan al color que elijas.", agregar_color: "Agregar color", quitar_sin_uso: "Quitar colores sin uso",
      buscar_dmc: "Buscar por código o nombre (en inglés)", parecidos: "Hilos parecidos", sin_uso: "sin uso", color_activo: "Color activo: {c}",
      lienzo: "Cuadrícula del patrón, {w} por {h} puntadas. Usa las flechas para moverte y la barra espaciadora para {a}.", a_pintar: "pintar", a_marcar: "marcar",
      progreso: "{h} de {n} puntadas ({p} %)", marcar: "Marcar", m_puntada: "Puntada", m_bloque: "Bloque 10×10 del color", resaltar: "Resaltar color", ninguno: "Ninguno", felicidades: "Terminaste todas las puntadas. Puedes agregar la foto final en el detalle.", deshacer_marca: "Deshacer última marca",
      ver_mas: "Ver más consejos", ocultar_tip: "Ocultar consejo", consejo: "Consejo", mostrar_tips: "Volver a mostrar los consejos", tips_vuelven: "Los consejos se mostrarán otra vez.",
      ayuda: "Ayuda", lectura: "Modo lectura", lectura_ayuda: "Texto más grande y sin dibujos, para leer mientras bordas.", guias_nivel: "Guías para nivel {n}", creditos: "Datos y créditos",
      creditos_txt: "Colores de hilo DMC: datos de <a href=\"https://meltbead.com/\" rel=\"noopener\">Meltbead</a>, licencia <a href=\"https://creativecommons.org/licenses/by/4.0/\" rel=\"noopener\">CC BY 4.0</a> (solo cambió el formato). Los colores en pantalla son aproximados: compara con la carta de colores real. DMC es una marca de su dueño; esta app no tiene relación con esa empresa.",
      imp_tit: "Imprimir patrón", imp_ayuda: "Primera hoja: datos y leyenda. Luego la cuadrícula en partes, con números cada 10 puntadas. Imprime al 100 %.", celda: "Tamaño del cuadro", papel: "Papel", hojas: "{n} hojas", imp_btn: "Imprimir o guardar PDF", parte: "Parte {a} de {b} · columnas {c1}–{c2}, filas {f1}–{f2}", leyenda: "Leyenda", volver_patron: "Volver al patrón",
      guardado_auto: "Los cambios se guardan solos.", muestras_nota: "Patrones de ejemplo", blanco_nombre: "Patrón en blanco", sin_nombre: "Patrón sin nombre", no_existe: "Ese patrón no existe. Puede que lo hayas eliminado.", terminado_el: "Terminado el {f}", creado_el: "Creado el {f}",
      priv_patron: "Tus patrones, avance y fotos quedan solo en este dispositivo. Para pasarlos a otro, usa Ajustes › Copia de seguridad.",
      volver_taller: "Apps del taller"
    },
    en: {
      n_inicio: "Home", n_nuevo: "New", n_biblioteca: "Library", n_ayuda: "Help",
      lema: "Turn a picture into a cross-stitch chart, edit it and mark your progress as you stitch.",
      hola: "Hello", tu_nivel: "Your level", nivel1: "Beginner", nivel2: "Intermediate", nivel3: "Advanced",
      bordando: "Stitching now", sin_bordando: "You have no charts in progress. Open one from the Library or create a new one.", nuevo_patron: "New chart", ir_biblioteca: "Go to the Library",
      este_mes: "This month", puntadas_mes: "Stitches marked", terminados_mes: "Projects finished", semana: "Week {n}", sin_datos_mes: "No stitches marked this month yet.",
      paso: "Step {n} of 3", p1: "Upload a picture", p2: "Adjust", p3: "Generate chart",
      p1_desc: "Choose a photo or drawing. The picture is used only on this device and is not saved.", p2_desc: "Size, fabric, colours and background, with a preview.", p3_desc: "It is saved to your Library, ready to edit and stitch.",
      elegir_imagen: "Choose picture", o_arrastra: "or drag it here", en_blanco: "Start with a blank grid", ancho_p: "Width (stitches)", alto_p: "Height (stitches)", crear_blanco: "Create grid",
      nombre: "Chart name", ancho: "Width in stitches", aida: "Aida fabric (count)", max_colores: "Maximum colours", quitar_fondo: "Remove background (not stitched)", limpiar: "Clean up stray stitches",
      generando: "Working…", cambiar_imagen: "Change picture", generar: "Generate chart", img_error: "The picture could not be read. Try JPG or PNG.",
      puntadas: "stitches", col_puntadas: "Stitches", tamano: "Size", tamano_cm: "{a} × {b} cm on {c}-count Aida", colores: "Colours", total: "Total stitches", dificultad: "Difficulty", dif1: "Easy", dif2: "Medium", dif3: "Hard", tiempo: "Estimated time", tiempo_v: "{h} h (at {p} stitches per hour)",
      estimacion: "Estimates: they depend on your pace and fabric.",
      buscar: "Search charts", todos: "All", e_borrador: "Draft", e_progreso: "In progress", e_terminado: "Finished", etiquetas: "Tags", sin_patrones: "No charts match those filters.", exportar_csv: "Export list (CSV)", importar: "Import chart (.json)", importado: "Chart imported.", import_error: "The file is not a chart from this app.",
      bordar: "Stitch", editar: "Edit", abrir: "Open", imprimir: "Print or PDF", png: "Download image (PNG)", exportar: "Export chart (.json)", duplicar: "Duplicate", copia_de: "Copy of {n}", eliminar_p: "Delete chart", eliminar_conf: "“{n}” will be deleted with its progress, notes and photos.",
      estado: "Status", avance: "Progress", hebras: "Strands", hebras_ayuda: "How many floss strands you stitch with.",
      t_hilo: "Thread you need", hilo_nota: "Estimate: full cross + 20 % for starts and finishes. DMC skein of 8 m with 6 strands.", metros: "Metres", madejas: "Skeins", simbolo: "Symbol", hilo: "Thread", nombre_c: "Name", total_h: "Total",
      notas: "Notes", notas_ayuda: "Saved automatically.", etiq_add: "Add tag", etiq_max: "Up to 8 tags.", quitar_etiq: "Remove tag {n}",
      fotos: "Progress photos", foto_add: "Add progress photo", foto_nota: "What I learned, fixed or decided (max. 140)", foto_borrar: "Delete this photo?", foto_pct: "{p} % done", sin_fotos: "No photos yet. The app records the date and progress of each one.",
      aprendi: "What I learned from this project", foto_final: "Final photo", foto_final_add: "Add final photo", foto_final_cambiar: "Change final photo", fotos_ayuda: "Photos stay only on this device.",
      herramientas: "Tools", lapiz: "Pencil", borrador: "Eraser", gotero: "Eyedropper", balde: "Fill", mover: "Move", deshacer: "Undo", rehacer: "Redo", zoom_mas: "Zoom in", zoom_menos: "Zoom out",
      vista: "View", v_color: "Colours", v_simbolo: "Symbols", v_ambos: "Both", paleta: "Palette", cambiar_hilo: "Change thread", unir: "Merge with…", unir_tit: "Merge “{a}” with another colour", unir_ayuda: "The stitches of this colour move to the colour you choose.", agregar_color: "Add colour", quitar_sin_uso: "Remove unused colours",
      buscar_dmc: "Search by code or name", parecidos: "Similar threads", sin_uso: "unused", color_activo: "Active colour: {c}",
      lienzo: "Chart grid, {w} by {h} stitches. Use the arrow keys to move and the space bar to {a}.", a_pintar: "paint", a_marcar: "mark",
      progreso: "{h} of {n} stitches ({p} %)", marcar: "Mark", m_puntada: "Stitch", m_bloque: "10×10 block of the colour", resaltar: "Highlight colour", ninguno: "None", felicidades: "You finished every stitch. You can add the final photo in the details.", deshacer_marca: "Undo last mark",
      ver_mas: "More tips", ocultar_tip: "Hide tip", consejo: "Tip", mostrar_tips: "Show tips again", tips_vuelven: "Tips will be shown again.",
      ayuda: "Help", lectura: "Reading mode", lectura_ayuda: "Larger text and no drawings, for reading while you stitch.", guias_nivel: "Guides for {n} level", creditos: "Data and credits",
      creditos_txt: "DMC thread colours: data from <a href=\"https://meltbead.com/\" rel=\"noopener\">Meltbead</a>, licensed <a href=\"https://creativecommons.org/licenses/by/4.0/\" rel=\"noopener\">CC BY 4.0</a> (format changed only). On-screen colours are approximate: compare with a real colour card. DMC is a trademark of its owner; this app is not related to that company.",
      imp_tit: "Print chart", imp_ayuda: "First page: details and key. Then the grid in parts, numbered every 10 stitches. Print at 100 %.", celda: "Square size", papel: "Paper", hojas: "{n} pages", imp_btn: "Print or save PDF", parte: "Part {a} of {b} · columns {c1}–{c2}, rows {f1}–{f2}", leyenda: "Key", volver_patron: "Back to chart",
      guardado_auto: "Changes are saved automatically.", muestras_nota: "Example charts", blanco_nombre: "Blank chart", sin_nombre: "Untitled chart", no_existe: "That chart does not exist. You may have deleted it.", terminado_el: "Finished on {f}", creado_el: "Created on {f}",
      priv_patron: "Your charts, progress and photos stay only on this device. To move them to another, use Settings › Backup.",
      volver_taller: "Workshop apps"
    },
    pt: {
      n_inicio: "Início", n_nuevo: "Novo", n_biblioteca: "Biblioteca", n_ayuda: "Ajuda",
      lema: "Transforme uma imagem em gráfico de ponto cruz, edite e marque seu progresso enquanto borda.",
      hola: "Olá", tu_nivel: "Seu nível", nivel1: "Iniciante", nivel2: "Intermediário", nivel3: "Avançado",
      bordando: "Bordando agora", sin_bordando: "Você não tem gráficos em andamento. Abra um da Biblioteca ou crie um novo.", nuevo_patron: "Novo gráfico", ir_biblioteca: "Ir para a Biblioteca",
      este_mes: "Este mês", puntadas_mes: "Pontos marcados", terminados_mes: "Projetos concluídos", semana: "Semana {n}", sin_datos_mes: "Você ainda não marcou pontos este mês.",
      paso: "Passo {n} de 3", p1: "Enviar imagem", p2: "Ajustar", p3: "Gerar gráfico",
      p1_desc: "Escolha uma foto ou desenho. A imagem é usada só neste aparelho e não é salva.", p2_desc: "Tamanho, tela, cores e fundo, com prévia.", p3_desc: "Fica salvo na sua Biblioteca, pronto para editar e bordar.",
      elegir_imagen: "Escolher imagem", o_arrastra: "ou arraste aqui", en_blanco: "Começar com grade em branco", ancho_p: "Largura (pontos)", alto_p: "Altura (pontos)", crear_blanco: "Criar grade",
      nombre: "Nome do gráfico", ancho: "Largura em pontos", aida: "Tela Aida (pontos por polegada)", max_colores: "Máximo de cores", quitar_fondo: "Remover fundo (não é bordado)", limpiar: "Limpar pontos soltos",
      generando: "Calculando…", cambiar_imagen: "Trocar imagem", generar: "Gerar gráfico", img_error: "Não foi possível ler a imagem. Tente JPG ou PNG.",
      puntadas: "pontos", col_puntadas: "Pontos", tamano: "Tamanho", tamano_cm: "{a} × {b} cm em Aida {c}", colores: "Cores", total: "Pontos totais", dificultad: "Dificuldade", dif1: "Fácil", dif2: "Média", dif3: "Difícil", tiempo: "Tempo estimado", tiempo_v: "{h} h (a {p} pontos por hora)",
      estimacion: "Estimativas: dependem do seu ritmo e da sua tela.",
      buscar: "Buscar gráfico", todos: "Todos", e_borrador: "Rascunho", e_progreso: "Em andamento", e_terminado: "Concluído", etiquetas: "Etiquetas", sin_patrones: "Nenhum gráfico com esses filtros.", exportar_csv: "Exportar lista (CSV)", importar: "Importar gráfico (.json)", importado: "Gráfico importado.", import_error: "O arquivo não é um gráfico deste app.",
      bordar: "Bordar", editar: "Editar", abrir: "Abrir", imprimir: "Imprimir ou PDF", png: "Baixar imagem (PNG)", exportar: "Exportar gráfico (.json)", duplicar: "Duplicar", copia_de: "Cópia de {n}", eliminar_p: "Excluir gráfico", eliminar_conf: "«{n}» será apagado com o progresso, notas e fotos.",
      estado: "Estado", avance: "Progresso", hebras: "Fios", hebras_ayuda: "Quantos fios da meada você usa ao bordar.",
      t_hilo: "Linha que você precisa", hilo_nota: "Estimativa: cruz completa + 20 % para inícios e arremates. Meada DMC de 8 m com 6 fios.", metros: "Metros", madejas: "Meadas", simbolo: "Símbolo", hilo: "Linha", nombre_c: "Nome", total_h: "Total",
      notas: "Notas", notas_ayuda: "Salva sozinha.", etiq_add: "Adicionar etiqueta", etiq_max: "No máximo 8 etiquetas.", quitar_etiq: "Remover etiqueta {n}",
      fotos: "Fotos do progresso", foto_add: "Adicionar foto do progresso", foto_nota: "O que aprendi, corrigi ou decidi (máx. 140)", foto_borrar: "Apagar esta foto?", foto_pct: "{p} % feito", sin_fotos: "Ainda não há fotos. O app registra a data e o progresso de cada uma.",
      aprendi: "O que aprendi com este projeto", foto_final: "Foto final", foto_final_add: "Adicionar foto final", foto_final_cambiar: "Trocar foto final", fotos_ayuda: "As fotos ficam só neste aparelho.",
      herramientas: "Ferramentas", lapiz: "Lápis", borrador: "Borracha", gotero: "Conta-gotas", balde: "Preencher", mover: "Mover", deshacer: "Desfazer", rehacer: "Refazer", zoom_mas: "Aproximar", zoom_menos: "Afastar",
      vista: "Vista", v_color: "Cores", v_simbolo: "Símbolos", v_ambos: "Ambos", paleta: "Paleta", cambiar_hilo: "Trocar linha", unir: "Unir com…", unir_tit: "Unir «{a}» com outra cor", unir_ayuda: "Os pontos desta cor passam para a cor que você escolher.", agregar_color: "Adicionar cor", quitar_sin_uso: "Remover cores sem uso",
      buscar_dmc: "Buscar por código ou nome (em inglês)", parecidos: "Linhas parecidas", sin_uso: "sem uso", color_activo: "Cor ativa: {c}",
      lienzo: "Grade do gráfico, {w} por {h} pontos. Use as setas para se mover e a barra de espaço para {a}.", a_pintar: "pintar", a_marcar: "marcar",
      progreso: "{h} de {n} pontos ({p} %)", marcar: "Marcar", m_puntada: "Ponto", m_bloque: "Bloco 10×10 da cor", resaltar: "Destacar cor", ninguno: "Nenhuma", felicidades: "Você terminou todos os pontos. Pode adicionar a foto final no detalhe.", deshacer_marca: "Desfazer última marca",
      ver_mas: "Mais dicas", ocultar_tip: "Ocultar dica", consejo: "Dica", mostrar_tips: "Mostrar as dicas de novo", tips_vuelven: "As dicas voltarão a aparecer.",
      ayuda: "Ajuda", lectura: "Modo leitura", lectura_ayuda: "Texto maior e sem desenhos, para ler enquanto borda.", guias_nivel: "Guias para nível {n}", creditos: "Dados e créditos",
      creditos_txt: "Cores de linha DMC: dados de <a href=\"https://meltbead.com/\" rel=\"noopener\">Meltbead</a>, licença <a href=\"https://creativecommons.org/licenses/by/4.0/\" rel=\"noopener\">CC BY 4.0</a> (só mudou o formato). As cores na tela são aproximadas: compare com a cartela real. DMC é uma marca do seu dono; este app não tem relação com essa empresa.",
      imp_tit: "Imprimir gráfico", imp_ayuda: "Primeira folha: dados e legenda. Depois a grade em partes, numerada a cada 10 pontos. Imprima a 100 %.", celda: "Tamanho do quadrado", papel: "Papel", hojas: "{n} folhas", imp_btn: "Imprimir ou salvar PDF", parte: "Parte {a} de {b} · colunas {c1}–{c2}, fileiras {f1}–{f2}", leyenda: "Legenda", volver_patron: "Voltar ao gráfico",
      guardado_auto: "As mudanças são salvas sozinhas.", muestras_nota: "Gráficos de exemplo", blanco_nombre: "Gráfico em branco", sin_nombre: "Gráfico sem nome", no_existe: "Esse gráfico não existe. Talvez você o tenha apagado.", terminado_el: "Concluído em {f}", creado_el: "Criado em {f}",
      priv_patron: "Seus gráficos, progresso e fotos ficam só neste aparelho. Para passá-los a outro, use Ajustes › Cópia de segurança.",
      volver_taller: "Apps da oficina"
    }
  };

  /* ---------- Utilidades ---------- */
  const loc = () => K.lang === "pt" ? "pt-BR" : K.lang === "en" ? "en" : "es-CL";
  const num = (x, d) => (+x || 0).toLocaleString(loc(), { maximumFractionDigits: d || 0, minimumFractionDigits: 0 });
  const fecha = ms => new Date(ms).toLocaleDateString(loc(), { day: "numeric", month: "short", year: "numeric" });
  const hoy = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const nivel = () => K.get("nivel", 1);
  const PPH = 100; // puntadas por hora (estimación)
  const patrones = () => K.get("patrones", []);
  const patron = id => patrones().find(p => p.id === id);
  const hecho = id => K.get("hecho:" + id, "");
  const fotosDe = id => K.get("fotos:" + id, { avance: [], final: null });
  async function guardarPatron(p) { p.actualizado = Date.now(); const ps = patrones(), i = ps.findIndex(x => x.id === p.id); const nv = ps.slice(); if (i < 0) nv.push(p); else nv[i] = p; await K.set("patrones", nv); }
  function pct(p) { const h = hecho(p.id), m = PC.meta(p); if (!h || !m.total) return 0; let n = 0; for (let i = 0; i < p.grid.length; i++) if (p.grid.charCodeAt(i) !== 46 && h.charCodeAt(i) === 49) n++; return Math.min(100, Math.round(100 * n / m.total)); }
  const chipEstado = e => '<span class="chip pc-e-' + e + '">' + t("e_" + e) + "</span>";
  const miniCache = new Map();
  function miniURL(p, px) { const k = p.id + ":" + p.actualizado + ":" + (px || 200) + ":" + hecho(p.id).length + ":" + pct(p); if (!miniCache.has(k)) miniCache.set(k, PC.miniatura(p, px || 200, hecho(p.id)).toDataURL()); return miniCache.get(k); }
  const nombreHilo = c => "DMC " + c.dmc;

  function tip(pantalla) {
    const oc = K.get("tipsOcultos", {}); if (oc[pantalla]) return "";
    const n = nivel(), txt = TIPS[pantalla] && TIPS[pantalla][n]; if (!txt) return "";
    return '<div class="nota pc-tip k-ocultar-en-enfoque" data-tip="' + pantalla + '"><div class="entre"><b>' + ic("info", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("consejo") + '</b><button class="btn chico icono" data-ocultar-tip="' + pantalla + '" aria-label="' + t("ocultar_tip") + '">' + ic("cerrar") + "</button></div><p style=\"margin:.3rem 0\">" + esc(L(txt)) + '</p><a href="#/ayuda/' + n + '">' + t("ver_mas") + "</a></div>";
  }
  function montarTips(c) { c.querySelectorAll("[data-ocultar-tip]").forEach(b => b.onclick = async () => { const oc = Object.assign({}, K.get("tipsOcultos", {})); oc[b.dataset.ocultarTip] = true; await K.set("tipsOcultos", oc); const el = c.querySelector('[data-tip="' + b.dataset.ocultarTip + '"]'); if (el) el.remove(); }); }

  /* ---------- Estadísticas ---------- */
  async function sumarStats(n) { if (!n) return; const s = Object.assign({}, K.get("stats", {})), k = hoy(); s[k] = Math.max(0, (s[k] || 0) + n); await K.set("stats", s); }

  /* ---------- Inicio ---------- */
  function vInicio() {
    const ps = patrones(), enCurso = ps.filter(p => p.estado === "progreso").sort((a, b) => b.actualizado - a.actualizado).slice(0, 4);
    const d = new Date(), pref = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"), st = K.get("stats", {});
    const semanas = [0, 0, 0, 0, 0]; let totMes = 0;
    Object.keys(st).forEach(k => { if (k.startsWith(pref)) { const dia = +k.slice(8, 10); semanas[Math.min(4, Math.floor((dia - 1) / 7))] += st[k]; totMes += st[k]; } });
    const termMes = ps.filter(p => p.estado === "terminado" && p.fechaFin && new Date(p.fechaFin).getMonth() === d.getMonth() && new Date(p.fechaFin).getFullYear() === d.getFullYear()).length;
    const mx = Math.max(1, ...semanas), nSem = Math.ceil(new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() / 7);
    const barras = '<svg viewBox="0 0 ' + (nSem * 60) + ' 130" style="width:100%;max-width:420px" role="img" aria-label="' + esc(t("puntadas_mes") + ": " + semanas.slice(0, nSem).map((v, i) => t("semana", { n: i + 1 }) + " " + v).join(", ")) + '">' +
      semanas.slice(0, nSem).map((v, i) => { const h = Math.round(90 * v / mx); return '<rect x="' + (i * 60 + 12) + '" y="' + (100 - h) + '" width="36" height="' + Math.max(h, 1) + '" rx="3" fill="var(--acento)"/><text x="' + (i * 60 + 30) + '" y="96" text-anchor="middle" font-size="12" fill="var(--tinta)" dy="' + (h > 18 ? 14 - h : -4 - h) + '">' + (v ? num(v) : "") + '</text><text x="' + (i * 60 + 30) + '" y="120" text-anchor="middle" font-size="12" fill="var(--suave)">S' + (i + 1) + "</text>"; }).join("") + "</svg>";
    return {
      html: "<h1>" + esc(L({ es: "Punto Cruz Studio", en: "Punto Cruz Studio", pt: "Punto Cruz Studio" })) + '</h1><p class="suave">' + t("lema") + "</p>" +
        '<div class="tarjeta"><span class="etiqueta" id="et-nivel">' + t("tu_nivel") + '</span><div class="k-opciones" role="radiogroup" aria-labelledby="et-nivel">' + [1, 2, 3].map(n => '<button class="btn chico" role="radio" aria-checked="' + (nivel() === n) + '" data-nivel="' + n + '">' + t("nivel" + n) + "</button>").join("") + "</div></div>" +
        '<section class="tarjeta"><h2>' + t("bordando") + "</h2>" + (enCurso.length ? enCurso.map(p => { const pc = pct(p); return '<div class="pc-fila-proy"><img src="' + miniURL(p, 96) + '" alt="" class="pc-mini"><div style="flex:1;min-width:0"><a href="#/patron/' + p.id + '"><b>' + esc(p.nombre) + '</b></a><div class="barra" aria-hidden="true"><i style="width:' + pc + '%"></i></div><span class="peq">' + pc + ' %</span></div><a class="btn primario chico" href="#/bordar/' + p.id + '" aria-label="' + esc(t("bordar") + ": " + p.nombre) + '">▶ ' + t("bordar") + "</a></div>"; }).join("") : '<p class="suave">' + t("sin_bordando") + "</p>") +
        '<p class="fila" style="margin-top:.8rem"><a class="btn primario" href="#/nuevo">' + ic("mas") + t("nuevo_patron") + '</a><a class="btn" href="#/biblioteca">' + t("ir_biblioteca") + "</a></p></section>" +
        '<section class="tarjeta k-ocultar-en-enfoque"><h2>' + t("este_mes") + '</h2><div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><div class="pc-kpi"><b>' + num(totMes) + "</b><span>" + t("puntadas_mes") + '</span></div><div class="pc-kpi"><b>' + termMes + "</b><span>" + ic("check", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + t("terminados_mes") + "</span></div></div>" + (totMes ? barras : '<p class="suave peq">' + t("sin_datos_mes") + "</p>") + "</section>" +
        '<p class="k-ocultar-en-enfoque"><a href="../">← ' + t("volver_taller") + "</a></p>",
      montar(c) { c.querySelectorAll("[data-nivel]").forEach(b => b.onclick = async () => { await K.set("nivel", +b.dataset.nivel); K.render(); }); }
    };
  }

  /* ---------- Nuevo ---------- */
  let NV = { paso: 1, img: null, nombre: "", res: null };
  function opNuevo() { return Object.assign({ ancho: 60, aida: 14, maxColores: 10, sinFondo: false, limpiar: true }, K.get("ultimosParams", {})); }
  function vNuevo() {
    const op = opNuevo(), n = NV.paso;
    const pasos = '<ol class="pc-pasos" aria-label="' + esc(t("paso", { n })) + '">' + [1, 2, 3].map(i => '<li class="' + (i === n ? "activo" : i < n ? "hecho" : "") + '"' + (i === n ? ' aria-current="step"' : "") + "><span>" + i + "</span>" + t("p" + i) + "</li>").join("") + "</ol>";
    let cuerpo = "";
    if (n === 1) {
      cuerpo = '<div class="pc-soltar tarjeta" id="soltar"><p style="margin:0 0 .6rem">' + ic("foto", 'style="width:40px;height:40px"') + '</p><button class="btn primario" id="elegir">' + ic("subir") + t("elegir_imagen") + '</button><p class="peq suave">' + t("o_arrastra") + '</p><p class="peq">' + t("p1_desc") + "</p></div>" +
        '<div class="rejilla k-ocultar-en-enfoque"><div class="tarjeta pc-sig"><b>2 · ' + t("p2") + '</b><p class="peq">' + t("p2_desc") + '</p></div><div class="tarjeta pc-sig"><b>3 · ' + t("p3") + '</b><p class="peq">' + t("p3_desc") + "</p></div></div>" +
        '<details class="tarjeta"><summary>' + t("en_blanco") + '</summary><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:.2rem 1rem"><div><label for="bw">' + t("ancho_p") + '</label><input id="bw" type="number" min="5" max="400" value="40"></div><div><label for="bh">' + t("alto_p") + '</label><input id="bh" type="number" min="5" max="400" value="40"></div></div><p style="margin-top:.8rem"><button class="btn" id="blanco">' + t("crear_blanco") + "</button></p></details>";
    } else {
      const m = NV.res ? PC.meta(Object.assign({ aida: op.aida }, NV.res), PPH) : null;
      cuerpo = '<div class="pc-ajuste"><div class="tarjeta"><label for="nn">' + t("nombre") + '</label><input id="nn" value="' + esc(NV.nombre) + '">' +
        '<label for="na">' + t("ancho") + ' <output id="na-o">' + op.ancho + '</output></label><input id="na" type="range" min="15" max="250" step="1" value="' + op.ancho + '">' +
        '<label for="nai">' + t("aida") + '</label><select id="nai">' + [11, 14, 16, 18].map(a => "<option" + (a === +op.aida ? " selected" : "") + ">" + a + "</option>").join("") + "</select>" +
        '<label for="nc">' + t("max_colores") + ' <output id="nc-o">' + op.maxColores + '</output></label><input id="nc" type="range" min="2" max="40" step="1" value="' + op.maxColores + '">' +
        '<label class="casilla"><input type="checkbox" id="nf"' + (op.sinFondo ? " checked" : "") + "> " + t("quitar_fondo") + '</label><label class="casilla"><input type="checkbox" id="nl"' + (op.limpiar ? " checked" : "") + "> " + t("limpiar") + "</label>" +
        '<p><button class="btn chico" id="cambiar">' + t("cambiar_imagen") + "</button></p></div>" +
        '<div class="tarjeta"><div class="pc-previa" id="previa">' + (NV.res ? '<img src="' + PC.miniatura(NV.res, 420).toDataURL() + '" alt="' + esc(t("p2")) + '">' : "<p>" + t("generando") + "</p>") + "</div>" +
        '<dl class="pc-meta" id="meta" aria-live="polite">' + (m ? metaHTML(Object.assign({ aida: op.aida }, NV.res), m) : "") + '</dl><p class="peq suave">' + t("estimacion") + "</p></div></div>" +
        '<p class="fila"><button class="btn" id="atras">' + ic("flecha_izq") + t("p1") + '</button><button class="btn primario" id="gen"' + (NV.res ? "" : " disabled") + ">" + ic("check") + t("generar") + "</button></p>";
    }
    return {
      html: "<h1>" + t("nuevo_patron") + "</h1>" + tip("nuevo") + pasos + cuerpo,
      montar(c) {
        montarTips(c);
        if (n === 1) {
          const cargar = f => { if (!f) return; const url = URL.createObjectURL(f), img = new Image(); img.onload = () => { NV.img = img; NV.nombre = (f.name || "").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 60) || t("sin_nombre"); NV.paso = 2; NV.res = null; K.render(); calcularNuevo(); }; img.onerror = () => K.toast(t("img_error")); img.src = url; };
          c.querySelector("#elegir").onclick = async () => cargar(await K.leerArchivo("image/*"));
          const z = c.querySelector("#soltar");
          z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("sobre"); }); z.addEventListener("dragleave", () => z.classList.remove("sobre"));
          z.addEventListener("drop", e => { e.preventDefault(); z.classList.remove("sobre"); cargar(e.dataTransfer.files[0]); });
          c.querySelector("#blanco").onclick = async () => {
            const w = Math.max(5, Math.min(400, +c.querySelector("#bw").value || 40)), h = Math.max(5, Math.min(400, +c.querySelector("#bh").value || 40));
            const p = nuevoPatron({ w, h, grid: ".".repeat(w * h), paleta: [{ dmc: "310", nombre: PC.porCodigo["310"].nombre, hex: PC.porCodigo["310"].hex }] }, t("blanco_nombre"), opNuevo().aida);
            await guardarPatron(p); location.hash = "#/editor/" + p.id;
          };
        } else {
          const leer = () => ({ ancho: +c.querySelector("#na").value, aida: +c.querySelector("#nai").value, maxColores: +c.querySelector("#nc").value, sinFondo: c.querySelector("#nf").checked, limpiar: c.querySelector("#nl").checked });
          let tm = null;
          const cambio = () => { const o = leer(); c.querySelector("#na-o").textContent = o.ancho; c.querySelector("#nc-o").textContent = o.maxColores; K.set("ultimosParams", o); clearTimeout(tm); tm = setTimeout(calcularNuevo, 250); };
          ["#na", "#nc"].forEach(s => c.querySelector(s).addEventListener("input", cambio));
          ["#nai", "#nf", "#nl"].forEach(s => c.querySelector(s).addEventListener("change", cambio));
          c.querySelector("#nn").addEventListener("input", e => { NV.nombre = e.target.value; });
          c.querySelector("#cambiar").onclick = c.querySelector("#atras").onclick = () => { NV = { paso: 1, img: null, nombre: "", res: null }; K.render(); };
          c.querySelector("#gen").onclick = async () => {
            if (!NV.res) return; const o = leer();
            const p = nuevoPatron(NV.res, NV.nombre.trim() || t("sin_nombre"), o.aida); p.params = o;
            await guardarPatron(p); NV = { paso: 1, img: null, nombre: "", res: null }; location.hash = "#/patron/" + p.id;
          };
        }
      }
    };
  }
  function calcularNuevo() {
    if (!NV.img) { if (NV.paso === 2) { NV.paso = 1; K.render(); } return; }
    const op = opNuevo(); const pv = document.getElementById("previa"); if (pv) pv.setAttribute("aria-busy", "true");
    setTimeout(() => {
      try { NV.res = PC.generar(NV.img, op); } catch (e) { K.toast(t("img_error")); return; }
      const prev = document.getElementById("previa"), meta = document.getElementById("meta"), gen = document.getElementById("gen");
      if (prev) { prev.innerHTML = '<img src="' + PC.miniatura(NV.res, 420).toDataURL() + '" alt="' + esc(t("p2")) + '">'; prev.removeAttribute("aria-busy"); }
      if (meta) { const pp = Object.assign({ aida: op.aida }, NV.res); meta.innerHTML = metaHTML(pp, PC.meta(pp, PPH)); }
      if (gen) gen.disabled = false;
    }, 20);
  }
  function metaHTML(p, m) {
    const d = (k, v) => "<div><dt>" + t(k) + "</dt><dd>" + v + "</dd></div>";
    return d("tamano", p.w + " × " + p.h + " " + t("puntadas") + "<br><span class=\"peq\">" + t("tamano_cm", { a: num(m.cm[0], 1), b: num(m.cm[1], 1), c: p.aida || 14 }) + "</span>") + d("colores", m.colores) + d("total", num(m.total)) +
      d("dificultad", t("dif" + m.dificultad)) + d("tiempo", t("tiempo_v", { h: num(m.horas, m.horas < 10 ? 1 : 0), p: PPH }));
  }
  function nuevoPatron(res, nombre, aida) {
    return { id: "p_" + K.uid(), nombre, creado: Date.now(), actualizado: Date.now(), estado: "borrador", fechaFin: null, w: res.w, h: res.h, grid: res.grid, paleta: res.paleta, aida: aida || 14, hebras: aida <= 11 ? 3 : aida >= 16 ? 1 : 2, etiquetas: [], notas: "" };
  }

  /* ---------- Biblioteca ---------- */
  let FB = { texto: "", estado: "", etiqueta: "" };
  function vBiblioteca() {
    const ps = patrones().slice().sort((a, b) => b.actualizado - a.actualizado), q = FB.texto.toLowerCase();
    const tags = [...new Set(ps.flatMap(p => p.etiquetas || []))].sort();
    const res = ps.filter(p => (!FB.estado || p.estado === FB.estado) && (!FB.etiqueta || (p.etiquetas || []).includes(FB.etiqueta)) && (!q || (p.nombre + " " + (p.etiquetas || []).join(" ") + " " + (p.notas || "")).toLowerCase().includes(q)));
    return {
      html: "<h1>" + t("n_biblioteca") + '</h1><p class="fila no-imprimir"><a class="btn primario" href="#/nuevo">' + ic("mas") + t("nuevo_patron") + '</a><button class="btn" id="csv">' + ic("descargar") + t("exportar_csv") + '</button><button class="btn" id="imp">' + ic("subir") + t("importar") + "</button></p>" +
        '<label for="bq">' + t("buscar") + '</label><input id="bq" type="search" value="' + esc(FB.texto) + '">' +
        '<div class="filtros" role="group" aria-label="' + t("estado") + '" style="margin-top:.6rem">' + ["", "borrador", "progreso", "terminado"].map(e => '<button class="btn chico" data-fe="' + e + '" aria-pressed="' + (FB.estado === e) + '">' + (e ? t("e_" + e) : t("todos")) + "</button>").join("") + "</div>" +
        (tags.length ? '<div class="filtros" role="group" aria-label="' + t("etiquetas") + '">' + ["", ...tags].map(e => '<button class="btn chico" data-ft="' + esc(e) + '" aria-pressed="' + (FB.etiqueta === e) + '">' + (e ? "# " + esc(e) : t("todos")) + "</button>").join("") + "</div>" : "") +
        '<div class="rejilla" style="margin-top:.8rem">' + (res.length ? res.map(p => { const pc = pct(p);
          return '<article class="tarjeta pc-carta"><a href="#/patron/' + p.id + '" class="pc-carta-img"><img src="' + miniURL(p, 200) + '" alt="' + esc(p.nombre) + '"></a><h2 class="pc-carta-tit"><a href="#/patron/' + p.id + '">' + esc(p.nombre) + '</a></h2><p class="fila">' + chipEstado(p.estado) + '<span class="chip">' + p.w + "×" + p.h + '</span><span class="chip">' + p.paleta.length + " " + t("colores").toLowerCase() + "</span></p>" +
            '<div class="barra" aria-hidden="true"><i style="width:' + pc + '%"></i></div><p class="peq">' + t("avance") + ": " + pc + " %" + ((p.etiquetas || []).length ? " · " + p.etiquetas.map(e => "#" + esc(e)).join(" ") : "") + '</p><p class="fila"><a class="btn chico primario" href="#/bordar/' + p.id + '">▶ ' + t("bordar") + '</a><a class="btn chico" href="#/patron/' + p.id + '">' + t("abrir") + "</a></p></article>"; }).join("") : '<p class="vacio">' + t("sin_patrones") + "</p>") + "</div>",
      montar(c) {
        c.querySelector("#bq").addEventListener("input", e => { FB.texto = e.target.value; const pos = e.target.selectionStart; K.render(); const i = document.getElementById("bq"); i.focus(); i.setSelectionRange(pos, pos); });
        c.querySelectorAll("[data-fe]").forEach(b => b.onclick = () => { FB.estado = b.dataset.fe; K.render(); });
        c.querySelectorAll("[data-ft]").forEach(b => b.onclick = () => { FB.etiqueta = b.dataset.ft; K.render(); });
        c.querySelector("#csv").onclick = exportarCSV;
        c.querySelector("#imp").onclick = importar;
      }
    };
  }
  function exportarCSV() {
    const dec = x => String(x).replace(".", K.lang === "en" ? "." : ","), q = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
    const cab = [t("nombre"), t("estado"), t("ancho_p"), t("alto_p"), "cm", "Aida", t("colores"), "DMC", t("total"), t("avance") + " %", t("etiquetas"), t("notas"), t("creado_el", { f: "" }).trim(), t("e_terminado")];
    const filas = patrones().map(p => { const m = PC.meta(p); return [p.nombre, t("e_" + p.estado), p.w, p.h, dec(m.cm[0].toFixed(1)) + " × " + dec(m.cm[1].toFixed(1)), p.aida, m.colores, p.paleta.map(x => x.dmc).join(" "), m.total, pct(p), (p.etiquetas || []).join(", "), p.notas || "", new Date(p.creado).toISOString().slice(0, 10), p.fechaFin ? new Date(p.fechaFin).toISOString().slice(0, 10) : ""]; });
    K.descargar("punto-cruz-biblioteca_" + hoy() + ".csv", "\uFEFF" + [cab].concat(filas).map(f => f.map(q).join(";")).join("\r\n"), "text/csv;charset=utf-8");
  }
  async function importar() {
    const f = await K.leerArchivo(".json,application/json"); if (!f) return;
    try {
      const d = JSON.parse(await f.text()), p = d.patron || d;
      if (d.app !== "puntocruz" || !p.w || !p.h || typeof p.grid !== "string" || p.grid.length !== p.w * p.h || !Array.isArray(p.paleta) || !p.paleta.length || p.paleta.length > 80) throw 0;
      for (let i = 0; i < p.grid.length; i++) { const ch = p.grid.charCodeAt(i); if (ch !== 46 && (ch < 48 || ch - 48 >= p.paleta.length)) throw 0; }
      const pal = p.paleta.map(c => { const dm = PC.porCodigo[String(c.dmc)]; if (dm) return { dmc: dm.codigo, nombre: dm.nombre, hex: dm.hex }; if (!/^#[0-9a-f]{6}$/i.test(c.hex)) throw 0; return { dmc: String(c.dmc).slice(0, 12), nombre: String(c.nombre || "").slice(0, 60), hex: c.hex }; });
      const np = nuevoPatron({ w: +p.w, h: +p.h, grid: p.grid, paleta: pal }, String(p.nombre || t("sin_nombre")).slice(0, 80), [11, 14, 16, 18].includes(+p.aida) ? +p.aida : 14);
      np.etiquetas = Array.isArray(p.etiquetas) ? p.etiquetas.slice(0, 8).map(x => String(x).slice(0, 30)) : []; np.notas = String(p.notas || "").slice(0, 4000);
      await guardarPatron(np); K.toast(t("importado")); location.hash = "#/patron/" + np.id;
    } catch (e) { K.toast(t("import_error")); }
  }

  /* ---------- Detalle ---------- */
  function vPatron(id) {
    const p = patron(id); if (!p) return '<h1>' + t("n_biblioteca") + '</h1><p class="vacio">' + t("no_existe") + '</p><p><a class="btn" href="#/biblioteca">' + t("ir_biblioteca") + "</a></p>";
    const m = PC.meta(p, PPH), pc = pct(p), hl = PC.hilo(p, p.hebras), F = fotosDe(id), notas = F.avance.filter(f => f.nota && f.nota.trim());
    const filaHilo = (c, i) => '<tr><td><img src="' + PC.simboloURL(i, c.hex, true) + '" alt="" width="24" height="24" style="vertical-align:middle"></td><td>' + esc(nombreHilo(c)) + '</td><td class="peq">' + esc(c.nombre) + "</td><td>" + num(hl[i].n) + "</td><td>" + num(hl[i].m, 1) + "</td><td>" + hl[i].madejas + "</td></tr>";
    const totM = hl.reduce((a, b) => a + b.m, 0), totMad = hl.reduce((a, b) => a + b.madejas, 0);
    return {
      html: '<p class="no-imprimir"><a href="#/biblioteca">← ' + t("n_biblioteca") + '</a></p><label for="pn" class="sr">' + t("nombre") + '</label><input id="pn" class="pc-titulo" value="' + esc(p.nombre) + '">' +
        '<p class="peq suave">' + t("creado_el", { f: fecha(p.creado) }) + (p.fechaFin && p.estado === "terminado" ? " · " + t("terminado_el", { f: fecha(p.fechaFin) }) : "") + "</p>" +
        '<div class="pc-cabeza"><img src="' + miniURL(p, 320) + '" alt="' + esc(p.nombre) + '" class="pc-grande"><div><p class="fila"><a class="btn primario" href="#/bordar/' + id + '">▶ ' + t("bordar") + '</a><a class="btn" href="#/editor/' + id + '">' + ic("lapiz") + t("editar") + '</a><a class="btn" href="#/imprimir/' + id + '">' + ic("imprimir") + t("imprimir") + "</a></p>" +
        '<div class="barra" aria-hidden="true"><i style="width:' + pc + '%"></i></div><p>' + t("avance") + ": <b>" + pc + ' %</b></p><dl class="pc-meta">' + metaHTML(p, m) + "</dl></div></div>" +
        '<section class="tarjeta"><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:.2rem 1rem"><div><label for="pe">' + t("estado") + '</label><select id="pe">' + ["borrador", "progreso", "terminado"].map(e => '<option value="' + e + '"' + (p.estado === e ? " selected" : "") + ">" + t("e_" + e) + "</option>").join("") + "</select></div>" +
        '<div><label for="pa">' + t("aida") + '</label><select id="pa">' + [11, 14, 16, 18].map(a => "<option" + (a === +p.aida ? " selected" : "") + ">" + a + "</option>").join("") + "</select></div>" +
        '<div><label for="ph">' + t("hebras") + '</label><select id="ph" aria-describedby="ph-a">' + [1, 2, 3, 4].map(a => "<option" + (a === +p.hebras ? " selected" : "") + ">" + a + "</option>").join("") + '</select><span class="ayuda" id="ph-a">' + t("hebras_ayuda") + "</span></div></div></section>" +
        '<section class="tarjeta"><h2>' + t("t_hilo") + '</h2><div class="tabla-scroll"><table><thead><tr><th>' + t("simbolo") + "</th><th>" + t("hilo") + "</th><th>" + t("nombre_c") + "</th><th>" + t("col_puntadas") + "</th><th>" + t("metros") + "</th><th>" + t("madejas") + "</th></tr></thead><tbody>" + p.paleta.map(filaHilo).join("") +
        "</tbody><tfoot><tr><th colspan=\"3\">" + t("total_h") + "</th><th>" + num(m.total) + "</th><th>" + num(totM, 1) + "</th><th>" + totMad + '</th></tr></tfoot></table></div><p class="peq suave">' + t("hilo_nota") + "</p></section>" +
        '<section class="tarjeta"><h2>' + t("etiquetas") + '</h2><p class="fila" id="etqs">' + (p.etiquetas || []).map(e => '<span class="chip">#' + esc(e) + ' <button class="btn chico icono" data-qe="' + esc(e) + '" aria-label="' + esc(t("quitar_etiq", { n: e })) + '" style="min-height:28px;padding:0 .3rem">' + ic("cerrar", 'style="width:14px;height:14px"') + "</button></span>").join("") + "</p>" +
        ((p.etiquetas || []).length < 8 ? '<form id="fe" class="fila"><label for="ne" class="sr">' + t("etiq_add") + '</label><input id="ne" list="sug" maxlength="30" style="max-width:16rem" placeholder="' + t("etiq_add") + '"><datalist id="sug">' + ETIQUETAS.map(x => '<option value="' + esc(L(x)) + '">').join("") + '</datalist><button class="btn chico" type="submit">' + ic("mas") + t("etiq_add") + "</button></form>" : '<p class="peq suave">' + t("etiq_max") + "</p>") +
        '<label for="pnot">' + t("notas") + ' <span class="ayuda">' + t("notas_ayuda") + '</span></label><textarea id="pnot" rows="3">' + esc(p.notas || "") + "</textarea></section>" +
        '<section class="tarjeta"><h2>' + t("fotos") + '</h2><p class="peq suave">' + ic("candado", 'style="width:16px;height:16px;vertical-align:-2px"') + " " + t("fotos_ayuda") + "</p>" +
        (F.avance.length ? '<ol class="pc-fotos">' + F.avance.slice().sort((a, b) => a.fecha - b.fecha).map(f => '<li><img src="' + f.src + '" alt="' + esc(t("foto_pct", { p: f.pct }) + ", " + fecha(f.fecha)) + '" class="miniatura"><p class="peq"><b>' + fecha(f.fecha) + "</b> · " + t("foto_pct", { p: f.pct }) + '</p><label class="sr" for="fn-' + f.id + '">' + t("foto_nota") + '</label><input id="fn-' + f.id + '" data-fnota="' + f.id + '" maxlength="140" value="' + esc(f.nota || "") + '" placeholder="' + t("foto_nota") + '"><p><button class="btn chico peligro" data-fborrar="' + f.id + '">' + ic("basura") + t("eliminar") + "</button></p></li>").join("") + "</ol>" : '<p class="suave">' + t("sin_fotos") + "</p>") +
        '<p><button class="btn" id="fadd">' + ic("foto") + t("foto_add") + "</button></p>" +
        (notas.length ? '<div class="nota ok"><b>' + t("aprendi") + "</b><ul>" + notas.slice().sort((a, b) => a.fecha - b.fecha).slice(0, 3).map(f => "<li>" + esc(f.nota) + ' <span class="peq suave">(' + f.pct + " %)</span></li>").join("") + "</ul></div>" : "") +
        "<h3>" + t("foto_final") + "</h3>" + (F.final ? '<img src="' + F.final + '" alt="' + esc(t("foto_final") + ": " + p.nombre) + '" style="max-width:100%;max-height:420px;border-radius:10px;display:block">' : "") +
        '<p class="fila"><button class="btn" id="ffin">' + ic("foto") + (F.final ? t("foto_final_cambiar") : t("foto_final_add")) + "</button>" + (F.final ? '<button class="btn peligro" id="ffin-x">' + ic("basura") + t("eliminar") + "</button>" : "") + "</p></section>" +
        '<section class="tarjeta no-imprimir"><p class="fila"><button class="btn" id="png">' + ic("descargar") + t("png") + '</button><button class="btn" id="json">' + ic("descargar") + t("exportar") + '</button><button class="btn" id="dup">' + t("duplicar") + '</button><button class="btn peligro" id="del">' + ic("basura") + t("eliminar_p") + '</button></p><p class="peq suave">' + t("priv_patron") + "</p></section>",
      montar(c) {
        const act = async cambios => { const q = Object.assign({}, patron(id), cambios); await guardarPatron(q); return q; };
        let tn = null; c.querySelector("#pn").addEventListener("input", e => { clearTimeout(tn); const v = e.target.value.trim(); tn = setTimeout(() => act({ nombre: v || t("sin_nombre") }), 500); });
        c.querySelector("#pe").onchange = async e => { const v = e.target.value; await act({ estado: v, fechaFin: v === "terminado" ? (patron(id).fechaFin || Date.now()) : null }); K.render(); };
        c.querySelector("#pa").onchange = async e => { await act({ aida: +e.target.value }); K.render(); };
        c.querySelector("#ph").onchange = async e => { await act({ hebras: +e.target.value }); K.render(); };
        let tno = null; c.querySelector("#pnot").addEventListener("input", e => { clearTimeout(tno); const v = e.target.value; tno = setTimeout(() => act({ notas: v }), 600); });
        c.querySelectorAll("[data-qe]").forEach(b => b.onclick = async () => { await act({ etiquetas: (patron(id).etiquetas || []).filter(x => x !== b.dataset.qe) }); K.render(); });
        const fe = c.querySelector("#fe"); if (fe) fe.onsubmit = async ev => { ev.preventDefault(); const v = c.querySelector("#ne").value.trim().slice(0, 30); if (!v) return; const ets = patron(id).etiquetas || []; if (!ets.includes(v) && ets.length < 8) await act({ etiquetas: ets.concat(v) }); K.render(); setTimeout(() => { const i = document.getElementById("ne"); if (i) i.focus(); }, 0); };
        const setF = async fn => { const F = JSON.parse(JSON.stringify(fotosDe(id))); fn(F); await K.set("fotos:" + id, F); };
        c.querySelector("#fadd").onclick = async () => { const f = await K.leerArchivo("image/*"); if (!f) return; try { const src = await K.imagen(f, 1200); await setF(F => F.avance.push({ id: K.uid(), src, fecha: Date.now(), pct: pct(patron(id)), nota: "" })); K.render(); } catch (e) { K.toast(t("img_error")); } };
        c.querySelectorAll("[data-fnota]").forEach(i => { let tt = null; i.addEventListener("input", () => { clearTimeout(tt); tt = setTimeout(() => setF(F => { const f = F.avance.find(x => x.id === i.dataset.fnota); if (f) f.nota = i.value.slice(0, 140); }), 500); }); i.addEventListener("change", () => setTimeout(() => { const y = scrollY; K.render(); scrollTo(0, y); }, 600)); });
        c.querySelectorAll("[data-fborrar]").forEach(b => b.onclick = async () => { if (await K.confirmar(t("foto_borrar"), { peligro: true, si: t("eliminar") })) { await setF(F => { F.avance = F.avance.filter(x => x.id !== b.dataset.fborrar); }); K.render(); } });
        c.querySelector("#ffin").onclick = async () => { const f = await K.leerArchivo("image/*"); if (!f) return; try { const src = await K.imagen(f, 1600); await setF(F => { F.final = src; }); K.render(); } catch (e) { K.toast(t("img_error")); } };
        const fx = c.querySelector("#ffin-x"); if (fx) fx.onclick = async () => { if (await K.confirmar(t("foto_borrar"), { peligro: true, si: t("eliminar") })) { await setF(F => { F.final = null; }); K.render(); } };
        c.querySelector("#png").onclick = () => descargarPNG(patron(id));
        c.querySelector("#json").onclick = () => { const q = patron(id); K.descargar(archivoNombre(q.nombre) + ".json", JSON.stringify({ app: "puntocruz", version: 1, patron: { nombre: q.nombre, w: q.w, h: q.h, grid: q.grid, paleta: q.paleta, aida: q.aida, etiquetas: q.etiquetas, notas: q.notas } }), "application/json"); };
        c.querySelector("#dup").onclick = async () => { const q = patron(id), np = Object.assign(JSON.parse(JSON.stringify(q)), { id: "p_" + K.uid(), nombre: t("copia_de", { n: q.nombre }), creado: Date.now(), estado: "borrador", fechaFin: null }); await guardarPatron(np); location.hash = "#/patron/" + np.id; };
        c.querySelector("#del").onclick = async () => { const q = patron(id); if (!(await K.confirmar(t("eliminar_conf", { n: q.nombre }), { peligro: true, si: t("eliminar") }))) return; await K.set("patrones", patrones().filter(x => x.id !== id)); await K.set("hecho:" + id, ""); await K.set("fotos:" + id, { avance: [], final: null }); location.hash = "#/biblioteca"; };
      }
    };
  }
  const archivoNombre = s => (s || "patron").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").slice(0, 50) || "patron";
  function leyendaCanvas(ctx, p, x, y, ancho, fs) {
    const hl = PC.hilo(p, p.hebras), fila = fs * 2.1, cols = Math.max(1, Math.floor(ancho / (fs * 22)));
    ctx.font = fs + "px Arial, sans-serif"; ctx.textBaseline = "middle"; ctx.fillStyle = "#000";
    p.paleta.forEach((c, i) => { const cx = x + (i % cols) * (ancho / cols), cy = y + Math.floor(i / cols) * fila, s = fs * 1.6;
      ctx.fillStyle = c.hex; ctx.fillRect(cx, cy, s, s); ctx.strokeStyle = "#555"; ctx.lineWidth = 1; ctx.strokeRect(cx + .5, cy + .5, s - 1, s - 1);
      PC.simbolo(ctx, i, cx + s / 2, cy + s / 2, s, PC.luminancia(c.hex) > 0.55 ? "#000" : "#fff");
      ctx.fillStyle = "#000"; ctx.fillText("DMC " + c.dmc + " · " + c.nombre + " · " + num(hl[i].n), cx + s + fs * 0.6, cy + s / 2); });
    return Math.ceil(p.paleta.length / cols) * fila;
  }
  function descargarPNG(p) {
    const t0 = Math.max(10, Math.min(24, Math.floor(6000 / Math.max(p.w, p.h)))), m = 20, fs = 14;
    const filasLey = Math.ceil(p.paleta.length / Math.max(1, Math.floor((p.w * t0) / (fs * 22)))), alto = p.h * t0 + m * 3 + filasLey * fs * 2.1 + 30;
    const cv = document.createElement("canvas"); cv.width = p.w * t0 + m * 2; cv.height = Math.ceil(alto); const x = cv.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height); x.font = "bold 16px Arial, sans-serif"; x.fillStyle = "#000"; x.fillText(p.nombre + " · " + p.w + " × " + p.h, m, 16);
    x.save(); x.translate(m, 26); PC.dibujar(x, p, { x0: 0, y0: 0, cols: p.w, filas: p.h, t: t0, modo: "ambos" }); x.restore();
    leyendaCanvas(x, p, m, 26 + p.h * t0 + m, p.w * t0, fs);
    cv.toBlob(b => K.descargar(archivoNombre(p.nombre) + ".png", b, "image/png"));
  }

  /* ---------- Visor de cuadrícula (lienzo fijo dentro de una zona que se desplaza) ---------- */
  function crearVisor(caja, p, o) {
    caja.innerHTML = '<div class="pc-scroll" tabindex="0" role="application" aria-roledescription="grid"><div class="pc-interior"><canvas class="pc-lienzo"></canvas></div></div>';
    const sc = caja.querySelector(".pc-scroll"), inn = sc.firstChild, cv = inn.firstChild, ctx = cv.getContext("2d");
    const V = { t: o.t || 18, cursor: o.cursor || [Math.floor(p.w / 2), Math.floor(p.h / 2)], p };
    sc.setAttribute("aria-label", o.etiqueta || "");
    let pend = false;
    function medir() { const dpr = window.devicePixelRatio || 1, W = Math.min(sc.clientWidth, V.p.w * V.t), H = Math.min(sc.clientHeight, V.p.h * V.t);
      inn.style.width = V.p.w * V.t + "px"; inn.style.height = V.p.h * V.t + "px"; sc.style.maxHeight = (V.p.h * V.t + 4) + "px"; cv.style.width = W + "px"; cv.style.height = H + "px"; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); dibujar(); }
    function dibujar() { pend = false; const dpr = window.devicePixelRatio || 1, x0 = Math.floor(sc.scrollLeft / V.t), y0 = Math.floor(sc.scrollTop / V.t), ox = sc.scrollLeft - x0 * V.t, oy = sc.scrollTop - y0 * V.t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.translate(-ox, -oy);
      PC.dibujar(ctx, V.p, Object.assign({ x0, y0, cols: Math.ceil(cv.width / dpr / V.t) + 2, filas: Math.ceil(cv.height / dpr / V.t) + 2, t: V.t, cursor: o.mostrarCursor() ? V.cursor : null }, o.opciones())); }
    V.redibujar = () => { if (!pend) { pend = true; requestAnimationFrame(dibujar); } };
    V.medir = medir;
    V.zoom = f => { const cx = (sc.scrollLeft + sc.clientWidth / 2) / V.t, cy = (sc.scrollTop + sc.clientHeight / 2) / V.t; V.t = Math.max(4, Math.min(48, Math.round(V.t * f))); medir(); sc.scrollLeft = cx * V.t - sc.clientWidth / 2; sc.scrollTop = cy * V.t - sc.clientHeight / 2; dibujar(); if (o.alZoom) o.alZoom(V.t); };
    V.celda = e => { const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left + sc.scrollLeft) / V.t), y = Math.floor((e.clientY - r.top + sc.scrollTop) / V.t); return x >= 0 && y >= 0 && x < V.p.w && y < V.p.h ? [x, y] : null; };
    V.verCursor = () => { const [x, y] = V.cursor, t0 = V.t; if (x * t0 < sc.scrollLeft) sc.scrollLeft = x * t0; if ((x + 1) * t0 > sc.scrollLeft + sc.clientWidth) sc.scrollLeft = (x + 1) * t0 - sc.clientWidth; if (y * t0 < sc.scrollTop) sc.scrollTop = y * t0; if ((y + 1) * t0 > sc.scrollTop + sc.clientHeight) sc.scrollTop = (y + 1) * t0 - sc.clientHeight; V.redibujar(); };
    V.centrar = () => { sc.scrollLeft = V.p.w * V.t / 2 - sc.clientWidth / 2; sc.scrollTop = V.p.h * V.t / 2 - sc.clientHeight / 2; };
    sc.addEventListener("scroll", V.redibujar, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(() => medir()).observe(sc);
    // punteros
    let ini = null, arrastrando = false;
    cv.addEventListener("pointerdown", e => { ini = [e.clientX, e.clientY]; const c = V.celda(e); if (!c) return; V.cursor = c; if (o.pinta && o.pinta()) { arrastrando = true; cv.setPointerCapture(e.pointerId); o.alPintar(c, true); } });
    cv.addEventListener("pointermove", e => { if (!arrastrando) return; const c = V.celda(e); if (c) o.alPintar(c, false); });
    const fin = e => { if (arrastrando) { arrastrando = false; if (o.alSoltar) o.alSoltar(); } else if (ini && e.type === "pointerup" && Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) < 8) { const c = V.celda(e); if (c && o.alTocar) o.alTocar(c); } ini = null; };
    cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
    sc.addEventListener("keydown", e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d) { e.preventDefault(); V.cursor = [Math.max(0, Math.min(V.p.w - 1, V.cursor[0] + d[0])), Math.max(0, Math.min(V.p.h - 1, V.cursor[1] + d[1]))]; V.mostrar = true; V.verCursor(); if (o.alMoverCursor) o.alMoverCursor(V.cursor); }
      else if (e.key === " " || e.key === "Enter") { e.preventDefault(); V.mostrar = true; if (o.alTecla) o.alTecla(V.cursor); }
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); V.zoom(1.25); } else if (e.key === "-") { e.preventDefault(); V.zoom(0.8); }
    });
    sc.addEventListener("focus", () => { V.mostrar = true; V.redibujar(); }); sc.addEventListener("blur", () => { V.mostrar = false; V.redibujar(); });
    requestAnimationFrame(() => { medir(); if (o.centrar !== false) V.centrar(); dibujar(); });
    return V;
  }
  const tInicial = p => Math.max(8, Math.min(28, Math.floor(Math.min(window.innerWidth - 40, 900) / Math.min(p.w, 50))));

  /* ---------- Editor ---------- */
  let ED = null;
  function vEditor(id) {
    const p0 = patron(id); if (!p0) return vPatron(id);
    if (!ED || ED.id !== id) ED = { id, herr: "lapiz", color: 0, deshacer: [], rehacer: [], modo: "ambos", t: null };
    const p = JSON.parse(JSON.stringify(p0)), cont = PC.conteo(p);
    const herrs = [["lapiz", "lapiz"], ["borrador", "basura"], ["gotero", "ojo"], ["balde", "check"], ["mover", "flecha_der"]];
    return {
      html: '<p class="no-imprimir"><a href="#/patron/' + id + '">← ' + esc(p.nombre) + "</a></p><h1>" + t("editar") + ": " + esc(p.nombre) + "</h1>" + tip("editor") +
        '<div class="pc-barra" role="toolbar" aria-label="' + t("herramientas") + '">' + herrs.map(([h, i]) => '<button class="btn chico" data-herr="' + h + '" aria-pressed="' + (ED.herr === h) + '">' + ic(i) + t(h) + "</button>").join("") +
        '<span class="pc-sep"></span><button class="btn chico" id="undo"' + (ED.deshacer.length ? "" : " disabled") + ">↶ " + t("deshacer") + '</button><button class="btn chico" id="redo"' + (ED.rehacer.length ? "" : " disabled") + ">↷ " + t("rehacer") + '</button><span class="pc-sep"></span><button class="btn chico icono" id="zm" aria-label="' + t("zoom_menos") + '">−</button><button class="btn chico icono" id="zp" aria-label="' + t("zoom_mas") + '">+</button>' +
        '<label for="vm" class="sr">' + t("vista") + '</label><select id="vm" style="width:auto;min-height:36px">' + ["ambos", "color", "simbolo"].map(m => '<option value="' + m + '"' + (ED.modo === m ? " selected" : "") + ">" + t("v_" + m) + "</option>").join("") + "</select></div>" +
        '<p class="peq" id="activo" aria-live="polite"></p><div id="visor" class="pc-visor"></div>' +
        '<section class="tarjeta"><h2>' + t("paleta") + '</h2><div class="pc-paleta" role="radiogroup" aria-label="' + t("paleta") + '">' + p.paleta.map((c, i) => '<div class="pc-color' + (ED.color === i ? " activo" : "") + '"><button class="pc-color-sel" role="radio" aria-checked="' + (ED.color === i) + '" data-col="' + i + '"><img src="' + PC.simboloURL(i, c.hex, true) + '" alt="" width="28" height="28"><span><b>' + esc(nombreHilo(c)) + '</b> <span class="peq">' + esc(c.nombre) + '</span><br><span class="peq suave">' + (cont[i] ? num(cont[i]) + " " + t("puntadas") : t("sin_uso")) + "</span></span></button>" +
          '<span class="fila"><button class="btn chico" data-cambiar="' + i + '">' + t("cambiar_hilo") + "</button>" + (p.paleta.length > 1 ? '<button class="btn chico" data-unir="' + i + '">' + t("unir") + "</button>" : "") + "</span></div>").join("") + "</div>" +
        '<p class="fila" style="margin-top:.8rem"><button class="btn chico" id="addc">' + ic("mas") + t("agregar_color") + "</button>" + (cont.some(x => !x) ? '<button class="btn chico" id="limp">' + t("quitar_sin_uso") + "</button>" : "") + '</p><p class="peq suave">' + t("guardado_auto") + "</p></section>",
      montar(c) {
        montarTips(c);
        const g = PC.deTexto(p.grid);
        const activo = () => { const col = p.paleta[ED.color]; c.querySelector("#activo").innerHTML = col ? '<img src="' + PC.simboloURL(ED.color, col.hex, true, 20) + '" alt="" width="20" height="20" style="vertical-align:-5px"> ' + esc(t("color_activo", { c: nombreHilo(col) + " " + col.nombre })) : ""; };
        activo();
        let tg = null;
        const guardar = () => { clearTimeout(tg); tg = setTimeout(async () => { const q = Object.assign({}, patron(id), { grid: PC.aTexto(g), paleta: p.paleta }); await guardarPatron(q); }, 400); };
        const instant = () => ({ g: g.slice(), pal: JSON.stringify(p.paleta) });
        const pushUndo = () => { ED.deshacer.push(instant()); if (ED.deshacer.length > 30) ED.deshacer.shift(); ED.rehacer = []; c.querySelector("#undo").disabled = false; c.querySelector("#redo").disabled = true; };
        const vistaP = () => { p.grid = PC.aTexto(g); return p; };
        const V = crearVisor(c.querySelector("#visor"), vistaP(), {
          t: ED.t || tInicial(p), etiqueta: t("lienzo", { w: p.w, h: p.h, a: t("a_pintar") }), opciones: () => ({ modo: ED.modo }), mostrarCursor: () => V && V.mostrar,
          pinta: () => ["lapiz", "borrador"].includes(ED.herr),
          alPintar: (cel, primero) => { if (primero) pushUndo(); const i = cel[1] * p.w + cel[0], v = ED.herr === "borrador" ? PC.VACIO : ED.color; if (g[i] !== v) { g[i] = v; vistaP(); V.redibujar(); } },
          alSoltar: guardar,
          alTocar: cel => accion(cel), alTecla: cel => { if (ED.herr === "mover") return; if (["lapiz", "borrador"].includes(ED.herr)) { pushUndo(); g[cel[1] * p.w + cel[0]] = ED.herr === "borrador" ? PC.VACIO : ED.color; vistaP(); V.redibujar(); guardar(); } else accion(cel); },
          alZoom: z => { ED.t = z; }
        });
        function accion(cel) {
          const i = cel[1] * p.w + cel[0];
          if (ED.herr === "gotero") { if (g[i] !== PC.VACIO) { ED.color = g[i]; ED.herr = "lapiz"; K.render(); } }
          else if (ED.herr === "balde") { const viejo = g[i], nv = ED.color; if (viejo === nv) return; pushUndo(); const pila = [i]; while (pila.length) { const j = pila.pop(); if (g[j] !== viejo) continue; g[j] = nv; const x = j % p.w; if (x > 0) pila.push(j - 1); if (x < p.w - 1) pila.push(j + 1); if (j >= p.w) pila.push(j - p.w); if (j < g.length - p.w) pila.push(j + p.w); } vistaP(); V.redibujar(); guardar(); }
        }
        const ponerCursor = () => { c.querySelector(".pc-lienzo").style.touchAction = ["lapiz", "borrador"].includes(ED.herr) ? "none" : "auto"; };
        ponerCursor();
        c.querySelectorAll("[data-herr]").forEach(b => b.onclick = () => { ED.herr = b.dataset.herr; c.querySelectorAll("[data-herr]").forEach(x => x.setAttribute("aria-pressed", x === b)); ponerCursor(); });
        const restaurar = s => { g.set(s.g); p.paleta = JSON.parse(s.pal); vistaP(); guardar(); setTimeout(() => K.render(), 450); };
        c.querySelector("#undo").onclick = () => { const s = ED.deshacer.pop(); if (!s) return; ED.rehacer.push(instant()); restaurar(s); };
        c.querySelector("#redo").onclick = () => { const s = ED.rehacer.pop(); if (!s) return; ED.deshacer.push(instant()); restaurar(s); };
        c.querySelector("#zm").onclick = () => V.zoom(0.8); c.querySelector("#zp").onclick = () => V.zoom(1.25);
        c.querySelector("#vm").onchange = e => { ED.modo = e.target.value; V.redibujar(); };
        c.querySelectorAll("[data-col]").forEach(b => b.onclick = () => { ED.color = +b.dataset.col; if (!["lapiz", "balde"].includes(ED.herr)) ED.herr = "lapiz"; K.render(); });
        const guardarYRender = async () => { clearTimeout(tg); await guardarPatron(Object.assign({}, patron(id), { grid: PC.aTexto(g), paleta: p.paleta })); K.render(); };
        c.querySelectorAll("[data-cambiar]").forEach(b => b.onclick = async () => { const i = +b.dataset.cambiar, d = await elegirDMC(p.paleta[i]); if (!d) return; pushUndo(); p.paleta[i] = { dmc: d.codigo, nombre: d.nombre, hex: d.hex }; await guardarYRender(); });
        c.querySelectorAll("[data-unir]").forEach(b => b.onclick = async () => {
          const a = +b.dataset.unir, col = p.paleta[a];
          let r = null;
          await K.dialogo({ titulo: t("unir_tit", { a: nombreHilo(col) }), html: '<p class="peq">' + t("unir_ayuda") + '</p><div class="pc-lista-dmc">' + p.paleta.map((x, i) => i === a ? "" : '<button class="btn" data-b-u="' + i + '"><img src="' + PC.simboloURL(i, x.hex, true) + '" alt="" width="24" height="24"> ' + esc(nombreHilo(x) + " · " + x.nombre) + "</button>").join("") + "</div>",
            botones: [{ texto: t("cancelar"), valor: null }], alAbrir: d => d.querySelectorAll("[data-b-u]").forEach(x => x.onclick = () => { r = +x.dataset.bU; d.querySelector("[data-b]").click(); }), ancho: "min(560px,95vw)" });
          if (r === null || isNaN(r)) return;
          pushUndo(); for (let i = 0; i < g.length; i++) if (g[i] === a) g[i] = r; quitarColor(a); await guardarYRender();
        });
        function quitarColor(a) { for (let i = 0; i < g.length; i++) if (g[i] !== PC.VACIO && g[i] > a) g[i]--; p.paleta.splice(a, 1); if (ED.color >= p.paleta.length) ED.color = 0; else if (ED.color > a) ED.color--; }
        c.querySelector("#addc").onclick = async () => { const d = await elegirDMC(null); if (!d) return; if (p.paleta.length >= 70) return; pushUndo(); p.paleta.push({ dmc: d.codigo, nombre: d.nombre, hex: d.hex }); ED.color = p.paleta.length - 1; await guardarYRender(); };
        const lp = c.querySelector("#limp"); if (lp) lp.onclick = async () => { pushUndo(); const cn = PC.conteo(vistaP()); for (let a = p.paleta.length - 1; a >= 0; a--) if (!cn[a] && p.paleta.length > 1) quitarColor(a); await guardarYRender(); };
      }
    };
  }
  async function elegirDMC(actual) {
    let elegido = null;
    const lista = q => { q = (q || "").trim().toLowerCase(); const base = q ? PC.DMC.filter(d => d.codigo.toLowerCase().startsWith(q) || d.nombre.toLowerCase().includes(q)).slice(0, 40) : (actual ? PC.dmcParecidos(actual.hex, 16) : PC.DMC.slice(0, 40));
      return base.map(d => '<button class="btn pc-dmc" data-dmc="' + esc(d.codigo) + '"><span class="pc-muestra" style="background:' + d.hex + '"></span>DMC ' + esc(d.codigo) + ' <span class="peq">' + esc(d.nombre) + "</span></button>").join(""); };
    await K.dialogo({ titulo: actual ? t("cambiar_hilo") + ": DMC " + actual.dmc : t("agregar_color"), ancho: "min(620px,95vw)",
      html: '<label for="bd">' + t("buscar_dmc") + '</label><input id="bd" type="search" autocomplete="off">' + (actual ? '<p class="peq suave">' + t("parecidos") + "</p>" : "") + '<div class="pc-lista-dmc" id="ld">' + lista("") + "</div>",
      botones: [{ texto: t("cancelar"), valor: null }],
      alAbrir: d => { const ld = d.querySelector("#ld"), bind = () => ld.querySelectorAll("[data-dmc]").forEach(b => b.onclick = () => { elegido = PC.porCodigo[b.dataset.dmc]; d.querySelector("[data-b]").click(); });
        bind(); d.querySelector("#bd").addEventListener("input", e => { ld.innerHTML = lista(e.target.value); bind(); }); d.querySelector("#bd").focus(); } });
    return elegido;
  }

  /* ---------- Modo bordado ---------- */
  let BO = null;
  function vBordar(id) {
    const p = patron(id); if (!p) return vPatron(id);
    if (!BO || BO.id !== id) BO = { id, modo: "puntada", resalta: -1, vista: "ambos", t: null, ultima: null };
    const cont = PC.conteo(p), total = cont.reduce((a, b) => a + b, 0);
    let h = hecho(id); if (h.length !== p.grid.length) h = "0".repeat(p.grid.length);
    const H = new Uint8Array(h.length); for (let i = 0; i < h.length; i++) H[i] = h.charCodeAt(i) === 49 ? 1 : 0;
    const porColor = () => { const r = new Array(p.paleta.length).fill(0); for (let i = 0; i < H.length; i++) if (H[i]) { const ch = p.grid.charCodeAt(i); if (ch !== 46) r[ch - 48]++; } return r; };
    const hechos = () => porColor().reduce((a, b) => a + b, 0);
    const pc0 = porColor();
    return {
      html: '<p class="no-imprimir"><a href="#/patron/' + id + '">← ' + esc(p.nombre) + "</a></p><h1>" + t("bordar") + ": " + esc(p.nombre) + "</h1>" + tip("bordado") +
        '<p id="prog" aria-live="polite"><b></b></p><div class="barra" aria-hidden="true"><i id="barra" style="width:0"></i></div>' +
        '<div class="pc-barra" style="margin-top:.6rem"><span class="etiqueta" id="et-m" style="margin:0">' + t("marcar") + '</span><div class="k-opciones" role="radiogroup" aria-labelledby="et-m">' + ["puntada", "bloque"].map(m => '<button class="btn chico" role="radio" aria-checked="' + (BO.modo === m) + '" data-modo="' + m + '">' + t("m_" + m) + "</button>").join("") + "</div>" +
        '<span class="pc-sep"></span><button class="btn chico" id="undo"' + (BO.ultima ? "" : " disabled") + ">↶ " + t("deshacer_marca") + '</button><span class="pc-sep"></span><button class="btn chico icono" id="zm" aria-label="' + t("zoom_menos") + '">−</button><button class="btn chico icono" id="zp" aria-label="' + t("zoom_mas") + '">+</button>' +
        '<label for="vm" class="sr">' + t("vista") + '</label><select id="vm" style="width:auto;min-height:36px">' + ["ambos", "color", "simbolo"].map(m => '<option value="' + m + '"' + (BO.vista === m ? " selected" : "") + ">" + t("v_" + m) + "</option>").join("") + "</select></div>" +
        '<div id="visor" class="pc-visor"></div>' +
        '<section class="tarjeta"><h2 id="et-r">' + t("resaltar") + '</h2><div class="pc-paleta" role="radiogroup" aria-labelledby="et-r"><div class="pc-color' + (BO.resalta < 0 ? " activo" : "") + '"><button class="pc-color-sel" role="radio" aria-checked="' + (BO.resalta < 0) + '" data-res="-1"><span>' + t("ninguno") + "</span></button></div>" +
        p.paleta.map((c, i) => '<div class="pc-color' + (BO.resalta === i ? " activo" : "") + '"><button class="pc-color-sel" role="radio" aria-checked="' + (BO.resalta === i) + '" data-res="' + i + '"><img src="' + PC.simboloURL(i, c.hex, true) + '" alt="" width="28" height="28"><span><b>' + esc(nombreHilo(c)) + '</b> <span class="peq">' + esc(c.nombre) + '</span><br><span class="peq" data-pc="' + i + '">' + num(pc0[i]) + " / " + num(cont[i]) + "</span></span></button></div>").join("") + "</div></section>",
      montar(c) {
        montarTips(c);
        let tg = null, delta = 0;
        const guardar = () => { clearTimeout(tg); tg = setTimeout(async () => { let s = ""; for (let i = 0; i < H.length; i++) s += H[i] ? "1" : "0"; await K.set("hecho:" + id, s); const d = delta; delta = 0; await sumarStats(d);
          const q = patron(id), n = hechos(); let cambio = null;
          if (n > 0 && q.estado === "borrador") cambio = { estado: "progreso" };
          if (n >= total && total > 0 && q.estado !== "terminado") { cambio = { estado: "terminado", fechaFin: Date.now() }; K.toast(t("felicidades")); }
          if (cambio) await guardarPatron(Object.assign({}, q, cambio)); else await guardarPatron(Object.assign({}, q)); }, 500); };
        const pintarProg = () => { const n = hechos(), pp = total ? Math.round(100 * n / total) : 0; c.querySelector("#prog b").textContent = t("progreso", { h: num(n), n: num(total), p: pp }); c.querySelector("#barra").style.width = pp + "%"; const r = porColor(); c.querySelectorAll("[data-pc]").forEach(s => { s.textContent = num(r[+s.dataset.pc]) + " / " + num(cont[+s.dataset.pc]); }); };
        pintarProg();
        const vp = () => { let s = ""; for (let i = 0; i < H.length; i++) s += H[i] ? "1" : "0"; return s; };
        let hs = vp();
        const V = crearVisor(c.querySelector("#visor"), p, { t: BO.t || tInicial(p), etiqueta: t("lienzo", { w: p.w, h: p.h, a: t("a_marcar") }), opciones: () => ({ modo: BO.vista, hecho: hs, resalta: BO.resalta }), mostrarCursor: () => V && V.mostrar, pinta: () => false, alTocar: marcar, alTecla: marcar, alZoom: z => { BO.t = z; } });
        function marcar([x, y]) {
          const i = y * p.w + x, ch = p.grid.charCodeAt(i); if (ch === 46) return;
          const nuevo = H[i] ? 0 : 1, cambios = [];
          if (BO.modo === "bloque") { const v = BO.resalta >= 0 ? BO.resalta : ch - 48, bx = Math.floor(x / 10) * 10, by = Math.floor(y / 10) * 10;
            for (let yy = by; yy < Math.min(p.h, by + 10); yy++) for (let xx = bx; xx < Math.min(p.w, bx + 10); xx++) { const j = yy * p.w + xx; if (p.grid.charCodeAt(j) - 48 === v && H[j] !== nuevo) cambios.push(j); } }
          else cambios.push(i);
          if (!cambios.length) return;
          cambios.forEach(j => { H[j] = nuevo; }); delta += nuevo ? cambios.length : -cambios.length; BO.ultima = { cambios, valor: nuevo }; c.querySelector("#undo").disabled = false;
          hs = vp(); V.redibujar(); pintarProg(); guardar();
        }
        c.querySelector("#undo").onclick = () => { const u = BO.ultima; if (!u) return; u.cambios.forEach(j => { H[j] = u.valor ? 0 : 1; }); delta += u.valor ? -u.cambios.length : u.cambios.length; BO.ultima = null; c.querySelector("#undo").disabled = true; hs = vp(); V.redibujar(); pintarProg(); guardar(); };
        c.querySelectorAll("[data-modo]").forEach(b => b.onclick = () => { BO.modo = b.dataset.modo; c.querySelectorAll("[data-modo]").forEach(x => x.setAttribute("aria-checked", x === b)); });
        c.querySelectorAll("[data-res]").forEach(b => b.onclick = () => { BO.resalta = +b.dataset.res; c.querySelectorAll("[data-res]").forEach(x => { x.setAttribute("aria-checked", x === b); x.parentNode.classList.toggle("activo", x === b); }); V.redibujar(); });
        c.querySelector("#zm").onclick = () => V.zoom(0.8); c.querySelector("#zp").onclick = () => V.zoom(1.25);
        c.querySelector("#vm").onchange = e => { BO.vista = e.target.value; V.redibujar(); };
      }
    };
  }

  /* ---------- Imprimir ---------- */
  let IM = { celda: 3, papel: "A4" };
  const PAPELES = { A4: [210, 297], Carta: [215.9, 279.4] };
  function vImprimir(id) {
    const p = patron(id); if (!p) return vPatron(id);
    const [PW, PH] = PAPELES[IM.papel], mg = 10, rot = 7, cab = 8, px = 11.81; // px por mm (300 ppp)
    const usoW = PW - 2 * mg - rot, usoH = PH - 2 * mg - rot - cab;
    let cols = Math.floor(usoW / IM.celda), filas = Math.floor(usoH / IM.celda); if (cols >= 20) cols -= cols % 10; if (filas >= 20) filas -= filas % 10;
    const nx = Math.ceil(p.w / cols), ny = Math.ceil(p.h / filas), partes = nx * ny;
    return {
      html: '<p class="no-imprimir"><a href="#/patron/' + id + '">← ' + t("volver_patron") + '</a></p><h1 class="no-imprimir">' + t("imp_tit") + ": " + esc(p.nombre) + '</h1><div class="tarjeta no-imprimir"><p>' + t("imp_ayuda") + '</p><div class="rejilla" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:.2rem 1rem"><div><label for="ic">' + t("celda") + '</label><select id="ic">' + [2.5, 3, 4, 5].map(v => '<option value="' + v + '"' + (v === IM.celda ? " selected" : "") + ">" + num(v, 1) + " mm</option>").join("") + "</select></div>" +
        '<div><label for="ip">' + t("papel") + '</label><select id="ip">' + Object.keys(PAPELES).map(k => "<option" + (k === IM.papel ? " selected" : "") + ">" + k + "</option>").join("") + '</select></div></div><p class="fila" style="margin-top:.8rem"><button class="btn primario" id="ib">' + ic("imprimir") + t("imp_btn") + '</button><span class="chip">' + t("hojas", { n: partes + 1 }) + '</span></p></div><div class="pc-hojas" id="hojas" aria-busy="true"><p>' + t("generando") + "</p></div>",
      montar(c) {
        c.querySelector("#ic").onchange = e => { IM.celda = +e.target.value; K.render(); };
        c.querySelector("#ip").onchange = e => { IM.papel = e.target.value; K.render(); };
        setTimeout(() => {
          const hojas = [];
          // portada con leyenda
          const cv = document.createElement("canvas"); cv.width = Math.round((PW - 2 * mg) * px); cv.height = Math.round((PH - 2 * mg) * px); const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, cv.width, cv.height);
          const m = PC.meta(p, PPH), fs = Math.round(3.6 * px);
          x.fillStyle = "#000"; x.font = "bold " + Math.round(6 * px) + "px Arial, sans-serif"; x.textBaseline = "top"; x.fillText(p.nombre, 0, 0);
          x.font = fs + "px Arial, sans-serif"; [p.w + " × " + p.h + " " + t("puntadas") + " · " + t("tamano_cm", { a: num(m.cm[0], 1), b: num(m.cm[1], 1), c: p.aida }), t("colores") + ": " + m.colores + " · " + t("total") + ": " + num(m.total) + " · " + t("hebras") + ": " + p.hebras].forEach((s, i) => x.fillText(s, 0, Math.round(9 * px) + i * fs * 1.5));
          const mini = PC.miniatura(p, Math.round(70 * px)), esc2 = Math.min(cv.width / mini.width, (70 * px) / mini.height, 1); x.imageSmoothingEnabled = false; x.drawImage(mini, 0, Math.round(20 * px), mini.width * esc2, mini.height * esc2);
          x.font = "bold " + fs + "px Arial, sans-serif"; const yl = Math.round(20 * px + mini.height * esc2 + 8 * px); x.fillText(t("leyenda") + " (DMC)", 0, yl);
          x.textBaseline = "alphabetic"; leyendaCanvas(x, p, 0, yl + fs * 1.8, cv.width, Math.round(3 * px));
          hojas.push(cv.toDataURL("image/png"));
          let k = 0;
          for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
            k++; const x0 = i * cols, y0 = j * filas, cc = Math.min(cols, p.w - x0), ff = Math.min(filas, p.h - y0), tpx = IM.celda * px, rpx = rot * px, cpx = cab * px;
            const h = document.createElement("canvas"); h.width = Math.round((PW - 2 * mg) * px); h.height = Math.round((PH - 2 * mg) * px); const y = h.getContext("2d"); y.fillStyle = "#fff"; y.fillRect(0, 0, h.width, h.height);
            y.fillStyle = "#000"; y.font = Math.round(3.2 * px) + "px Arial, sans-serif"; y.textBaseline = "top"; y.fillText(p.nombre + " · " + t("parte", { a: k, b: partes, c1: x0 + 1, c2: x0 + cc, f1: y0 + 1, f2: y0 + ff }), 0, 0);
            y.font = Math.round(2.6 * px) + "px Arial, sans-serif"; y.textAlign = "center";
            for (let q = 0; q <= cc; q++) if ((x0 + q) % 10 === 0 && x0 + q > 0) y.fillText(String(x0 + q), rpx + q * tpx, cpx);
            y.textAlign = "right"; y.textBaseline = "middle"; for (let q = 0; q <= ff; q++) if ((y0 + q) % 10 === 0 && y0 + q > 0) y.fillText(String(y0 + q), rpx - 0.8 * px, cpx + rpx + q * tpx);
            y.save(); y.translate(rpx, cpx + rpx); PC.dibujar(y, p, { x0, y0, cols: cc, filas: ff, t: tpx, modo: "ambos" }); y.restore();
            hojas.push(h.toDataURL("image/png"));
          }
          const cont = c.querySelector("#hojas"); if (!cont) return;
          cont.innerHTML = hojas.map((src, i) => '<div class="pc-hoja" style="width:' + PW + "mm;height:" + PH + "mm;padding:" + mg + 'mm"><img src="' + src + '" alt="' + (i ? esc(t("parte", { a: i, b: partes, c1: "", c2: "", f1: "", f2: "" }).split("·")[0]) : t("leyenda")) + '" style="width:' + (PW - 2 * mg) + "mm;height:" + (PH - 2 * mg) + 'mm"></div>').join("");
          cont.removeAttribute("aria-busy");
        }, 30);
        c.querySelector("#ib").onclick = () => {
          let st = document.getElementById("pc-page"); if (!st) { st = document.createElement("style"); st.id = "pc-page"; document.head.appendChild(st); }
          st.textContent = "@page{size:" + PW + "mm " + PH + "mm;margin:0}"; document.documentElement.classList.add("pc-imprimiendo");
          const fin = () => { document.documentElement.classList.remove("pc-imprimiendo"); st.textContent = ""; window.removeEventListener("afterprint", fin); };
          window.addEventListener("afterprint", fin); window.print();
        };
      }
    };
  }

  /* ---------- Ayuda ---------- */
  function infografia(g) {
    const it = g.info.items.map(x => esc(L(x))), tipo = g.info.tipo;
    if (tipo === "pasos") return '<ol class="pc-ig pc-ig-pasos">' + it.map(x => "<li><span>" + x + "</span></li>").join("") + "</ol>";
    if (tipo === "check") return '<ul class="pc-ig pc-ig-check">' + it.map(x => '<li><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><rect x="1.5" y="1.5" width="17" height="17" rx="2" fill="var(--papel)" stroke="currentColor" stroke-width="2"/><path d="M5 10.5l3.5 3.5L15 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' + x + "</li>").join("") + "</ul>";
    if (tipo === "tabla") { let s = '<table class="pc-ig pc-ig-tabla"><tbody>'; for (let i = 0; i < it.length; i += 2) s += "<tr><th>" + it[i] + '</th><td><span aria-hidden="true">→</span> ' + (it[i + 1] || "") + "</td></tr>"; return s + "</tbody></table>"; }
    if (tipo === "columnas") { let s = '<div class="pc-ig pc-ig-col">'; for (let i = 0; i < it.length; i += 2) s += "<div><b>" + it[i] + "</b><span>" + (it[i + 1] || "") + "</span></div>"; return s + "</div>"; }
    if (tipo === "flujo") return '<div class="pc-ig pc-ig-flujo">' + it.map((x, i) => (i ? '<span class="pc-flecha" aria-hidden="true">↓</span>' : "") + "<div>" + x + "</div>").join("") + "</div>";
    if (tipo === "grilla") {
      let r = ""; const cel = 12, n = 20; for (let i = 0; i <= n; i++) { const w = i % 10 === 0 ? 2 : 0.6; r += '<line x1="' + (i * cel + 14) + '" y1="14" x2="' + (i * cel + 14) + '" y2="' + (n * cel + 14) + '" stroke="currentColor" stroke-width="' + w + '"/><line x1="14" y1="' + (i * cel + 14) + '" x2="' + (n * cel + 14) + '" y2="' + (i * cel + 14) + '" stroke="currentColor" stroke-width="' + w + '"/>'; }
      const marcas = [[4, 5], [5, 5], [6, 5], [5, 4], [5, 6], [13, 12], [14, 12], [14, 13]]; marcas.forEach(([x, y], k) => { r += k < 5 ? '<rect x="' + (x * cel + 15) + '" y="' + (y * cel + 15) + '" width="' + (cel - 2) + '" height="' + (cel - 2) + '" fill="#C0566A"/>' : '<circle cx="' + (x * cel + 20) + '" cy="' + (y * cel + 20) + '" r="3.4" fill="currentColor"/>'; });
      r += '<path d="M' + (10 * cel + 8) + ' 2h12l-6 10z" fill="#B3261E"/><path d="M2 ' + (10 * cel + 8) + 'v12l10-6z" fill="#B3261E"/>';
      return '<div class="pc-ig pc-ig-grilla"><svg viewBox="0 0 ' + (n * cel + 28) + " " + (n * cel + 28) + '" width="200" height="200" aria-hidden="true" style="color:var(--tinta)">' + r + "</svg><ul>" + it.map(x => "<li>" + x + "</li>").join("") + "</ul></div>";
    }
    return "";
  }
  function vAyuda(n) {
    n = [1, 2, 3].includes(+n) ? +n : nivel(); const lect = K.get("lectura", false);
    const gs = GUIAS.filter(g => g.nivel === n);
    return {
      html: "<h1>" + t("ayuda") + '</h1><div class="entre no-imprimir"><div class="filtros" role="group" aria-label="' + t("tu_nivel") + '">' + [1, 2, 3].map(i => '<a class="btn chico" href="#/ayuda/' + i + '" aria-current="' + (i === n ? "page" : "false") + '" aria-pressed="' + (i === n) + '">' + t("nivel" + i) + "</a>").join("") + '</div><label class="casilla" style="margin:0"><input type="checkbox" id="lect"' + (lect ? " checked" : "") + "> " + t("lectura") + "</label></div>" +
        '<p class="peq suave">' + t("lectura_ayuda") + '</p><div class="pc-guias' + (lect ? " pc-lectura" : "") + '"><h2>' + t("guias_nivel", { n: t("nivel" + n).toLowerCase() }) + "</h2>" +
        gs.map(g => '<details class="tarjeta pc-guia" id="g-' + g.id + '"><summary><span class="pc-sum"><b>' + esc(L(g.titulo)) + '</b><span class="peq suave">' + esc(L(g.resumen)) + "</span></span></summary>" + (lect ? "" : infografia(g)) + '<ul class="pc-cuerpo">' + g.cuerpo.map(x => "<li>" + esc(L(x)) + "</li>").join("") + "</ul></details>").join("") + "</div>" +
        '<section class="tarjeta k-ocultar-en-enfoque"><p><button class="btn chico" id="tips">' + t("mostrar_tips") + "</button></p><h2>" + t("creditos") + '</h2><p class="peq">' + t("creditos_txt") + "</p></section>",
      montar(c) {
        c.querySelector("#lect").onchange = async e => { await K.set("lectura", e.target.checked); K.render(); };
        c.querySelector("#tips").onclick = async () => { await K.set("tipsOcultos", {}); K.toast(t("tips_vuelven")); };
      }
    };
  }

  /* ---------- Muestras al primer uso ---------- */
  async function cargarMuestras() {
    if (K.get("muestras", false)) return;
    const lista = patrones().slice();
    for (const m of MUESTRAS) {
      const d = PC.desdeDibujo(m.dibujo, m.mapa), p = nuevoPatron(d, L(m.nombre), 14);
      p.estado = m.estado; p.etiquetas = m.etiquetas.map(i => L(ETIQUETAS[i])); p.notas = L({ es: "Patrón de ejemplo.", en: "Example chart.", pt: "Gráfico de exemplo." });
      if (m.estado === "terminado") p.fechaFin = Date.now();
      lista.push(p);
      if (m.avance) { let s = "", n = 0; const tot = PC.meta(p).total, meta = Math.round(tot * m.avance); for (let i = 0; i < p.grid.length; i++) { if (p.grid[i] !== "." && n < meta) { s += "1"; n++; } else s += "0"; } await K.set("hecho:" + p.id, s); }
    }
    await K.set("patrones", lista); await K.set("muestras", true);
  }

  /* ---------- App ---------- */
  const ICONO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7l4 4M11 7l-4 4M13 13l4 4M17 13l-4 4"/></svg>';
  K.iniciar({
    id: "puntocruz",
    nombre: { es: "Punto Cruz Studio", en: "Punto Cruz Studio", pt: "Punto Cruz Studio" },
    lema: { es: TX.es.lema, en: TX.en.lema, pt: TX.pt.lema },
    icono: ICONO,
    acento: { claro: ["#8A4B57", "#FFFFFF", "#F3E4E6"], oscuro: ["#E2B3BB", "#241619", "#3A2A2D"] },
    textos: TX,
    nav: [{ ruta: "inicio", icono: "casa", texto: "n_inicio" }, { ruta: "nuevo", icono: "mas", texto: "n_nuevo" }, { ruta: "biblioteca", icono: "libro", texto: "n_biblioteca" }, { ruta: "ayuda", icono: "info", texto: "n_ayuda" }],
    navPadre: { patron: "biblioteca", editor: "biblioteca", bordar: "biblioteca", imprimir: "biblioteca" },
    vistas: { inicio: vInicio, nuevo: vNuevo, biblioteca: vBiblioteca, patron: vPatron, editor: vEditor, bordar: vBordar, imprimir: vImprimir, ayuda: vAyuda },
    async alIniciar() { await cargarMuestras(); },
    async alBorrar() { ED = null; BO = null; NV = { paso: 1, img: null, nombre: "", res: null }; }
  });
})();
