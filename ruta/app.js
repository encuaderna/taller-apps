/* Ruta Textil: camino de aprendizaje armable por módulos (como Rayuela). Usa Kit (../kit/kit.js) y DATOS (datos.js). */
(function () {
  "use strict";
  const { MODULOS, CAMINOS } = window.DATOS;
  const K = window.Kit, t = K.t, L = K.L, esc = K.esc, ic = K.ic;
  const MOD = Object.fromEntries(MODULOS.map(m => [m.id, m]));

  const TX = {
    es: {
      n_hoy: "Hoy", n_camino: "Mi camino", n_modulos: "Módulos", n_proyectos: "Proyectos", n_mas: "Más",
      lema: "Arma tu propio camino de aprendizaje textil por módulos, en el orden que quieras, y marca tu avance semana a semana.",
      hoy: "Hoy", vas_en: "Vas en", semana_de: "Semana {n} de {t}", empieza: "Tu camino empieza el {f}. Esta es la primera sesión.",
      terminaste: "Terminaste tu camino. Puedes sumar módulos en «Mi camino» o cerrar con Voz propia.", sin_camino: "Tu camino está vacío. Elige módulos en «Mi camino».",
      sabado: "Sábado: aprender", domingo: "Domingo: aplicar", ratos: "Ratos (10 a 20 min)", foto: "Foto registrada", notas: "Notas", notas_ayuda: "Qué funcionó, qué costó, qué repetir. Se guarda solo.",
      anterior: "Sesión anterior", siguiente: "Sesión siguiente", ir_hoy: "Volver a hoy", atraso: "¿Te atrasaste? Correr el camino una semana", atraso_conf: "Todas las fechas se moverán una semana más tarde. ¿Seguir?", atraso_ok: "Camino corrido una semana.",
      avance: "Avance total", avance_mod: "Avance del módulo", cierre: "Pieza de cierre", recursos: "Tus recursos para esta sesión", curso: "Curso", pinterest: "Para mirar antes", libros: "Libros",
      para_ratos: "Para picotear en los ratos", sin_proy_ratos: "Anota tus proyectos en curso en «Proyectos» y aparecerán aquí.", donde: "Dónde quedé",
      camino: "Mi camino", inicio: "Fecha de inicio (primer sábado)", total: "{n} semanas · termina el {f}", sesiones: "{n} sesiones", semanas: "{n} semanas", semana1: "1 semana", sesion1: "1 sesión",
      ok: "Listo para empezar", antes: "Antes haz: {x}", subir: "Subir", bajar: "Bajar", quitar: "Quitar del camino", quitar_conf: "¿Quitar {m} de tu camino? Tu avance marcado se conserva.",
      agregar: "Agregar módulo", agregar_btn: "Agregar al final", ninguno: "Ya están todos los módulos en tu camino.", sigue: "Puedes seguir con", ejemplos: "Caminos de ejemplo", usar: "Usar este camino",
      usar_conf: "Esto reemplaza el orden de tu camino. Tu avance marcado se conserva. ¿Seguir?",
      reglas_t: "Reglas del juego", reglas: ["Fundamentos va primero.", "Un módulo puede ir en cualquier lugar si sus requisitos están antes.", "Puedes saltarte módulos: no hace falta usarlos todos.", "Cada módulo cierra con una pieza antes de pasar al siguiente.", "Voz propia al final, o cuando quieras mirar lo hecho."],
      modulos: "Módulos", modulos_ayuda: "Cada módulo es gradual por dentro y cierra con una pieza. Entre módulos, el orden lo eliges tú.",
      requisitos: "Requisitos", sin_req: "Ninguno", en_camino: "En tu camino: posición {n}", fuera: "No está en tu camino", ver: "Ver sesiones", agregar_mod: "Agregar a mi camino", agregado: "Agregado a tu camino.",
      tecnicas: "Técnicas", sesion: "Sesión",
      proyectos: "Proyectos en curso", proyectos_ayuda: "Para tener varios proyectos a la vez y retomar sin pensar: al dejar uno, anota dónde quedaste y el próximo paso pequeño.",
      nombre: "Nombre", tecnica: "Técnica", proximo: "Próximo paso de 10 min", ultima: "Última vez: {f}", lo_deje: "Lo dejé hoy", estado: "Estado",
      e_curso: "En curso", e_pausa: "En pausa", e_listo: "Terminado", nuevo: "Nuevo proyecto", crear: "Agregar", falta_nombre: "Escribe un nombre.", borrar_proy: "¿Borrar este proyecto?", sin_proyectos: "Todavía no anotas proyectos.",
      mas: "Más", rec_t: "Tus recursos personales", rec_ayuda: "La app pública no trae cursos, tableros ni libros de nadie. Si tienes un archivo de recursos (.json), cárgalo aquí: queda solo en este dispositivo.",
      rec_cargar: "Cargar archivo de recursos", rec_quitar: "Quitar recursos", rec_quitar_conf: "Se quitarán los cursos, tableros y libros cargados. Tu avance no cambia. ¿Seguir?",
      rec_ok: "Recursos cargados: {n} sesiones con enlaces.", rec_malo: "Ese archivo no es un archivo de recursos de Ruta Textil.", rec_extra: "El archivo trae también fecha de inicio, camino o proyectos. ¿Usarlos y reemplazar los actuales?",
      rec_cargados: "Hay recursos cargados para {n} sesiones.", mis_cursos: "Mis cursos", reglas_plan: "Cómo usar el plan",
      reglas_plan_l: ["Sábado: aprender una técnica nueva (leer o ver, y hacer la muestra).", "Domingo: aplicar lo del sábado con un cambio de material, color o escala; foto.", "Ratos de 10 a 20 min: repetir lo aprendido o avanzar un proyecto en curso.", "Piezas de máximo 20 × 20 cm.", "Cada muestra va al cuaderno de voz: foto, fecha, materiales y una línea sobre qué te gustó.", "Si una semana no alcanza, corre el camino una semana desde «Hoy»."],
      copia_t: "Copia de seguridad", copia_d: "En Ajustes puedes descargar una copia de todo (camino, avance, proyectos y recursos) o recuperarla en otro equipo.", abrir_ajustes: "Abrir ajustes",
      hecho: "hecho", de: "de"
    },
    en: {
      n_hoy: "Today", n_camino: "My path", n_modulos: "Modules", n_proyectos: "Projects", n_mas: "More",
      lema: "Build your own textile learning path from modules, in any order you like, and track your progress week by week.",
      hoy: "Today", vas_en: "You are at", semana_de: "Week {n} of {t}", empieza: "Your path starts on {f}. This is the first session.",
      terminaste: "You finished your path. Add modules in “My path” or close with Your own voice.", sin_camino: "Your path is empty. Choose modules in “My path”.",
      sabado: "Saturday: learn", domingo: "Sunday: apply", ratos: "Short sessions (10–20 min)", foto: "Photo taken", notas: "Notes", notas_ayuda: "What worked, what was hard, what to repeat. Saved automatically.",
      anterior: "Previous session", siguiente: "Next session", ir_hoy: "Back to today", atraso: "Fell behind? Move the path one week", atraso_conf: "All dates will move one week later. Continue?", atraso_ok: "Path moved one week.",
      avance: "Overall progress", avance_mod: "Module progress", cierre: "Closing piece", recursos: "Your resources for this session", curso: "Course", pinterest: "To look at first", libros: "Books",
      para_ratos: "To pick up in short sessions", sin_proy_ratos: "Add your ongoing projects in “Projects” and they will show here.", donde: "Where I left off",
      camino: "My path", inicio: "Start date (first Saturday)", total: "{n} weeks · ends on {f}", sesiones: "{n} sessions", semanas: "{n} weeks", semana1: "1 week", sesion1: "1 session",
      ok: "Ready to start", antes: "Do first: {x}", subir: "Move up", bajar: "Move down", quitar: "Remove from path", quitar_conf: "Remove {m} from your path? Your ticked progress is kept.",
      agregar: "Add a module", agregar_btn: "Add at the end", ninguno: "All modules are already in your path.", sigue: "You can continue with", ejemplos: "Sample paths", usar: "Use this path",
      usar_conf: "This replaces the order of your path. Your ticked progress is kept. Continue?",
      reglas_t: "Rules of the game", reglas: ["Foundations comes first.", "A module can go anywhere as long as its requirements come before it.", "You can skip modules: you don’t need to use them all.", "Each module ends with a piece before you move on.", "Your own voice at the end, or whenever you want to look back."],
      modulos: "Modules", modulos_ayuda: "Each module builds up step by step and ends with a piece. Between modules, you choose the order.",
      requisitos: "Requirements", sin_req: "None", en_camino: "In your path: position {n}", fuera: "Not in your path", ver: "See sessions", agregar_mod: "Add to my path", agregado: "Added to your path.",
      tecnicas: "Techniques", sesion: "Session",
      proyectos: "Ongoing projects", proyectos_ayuda: "To keep several projects going and pick them up without thinking: when you stop, note where you left off and the next small step.",
      nombre: "Name", tecnica: "Technique", proximo: "Next 10-minute step", ultima: "Last time: {f}", lo_deje: "I stopped today", estado: "Status",
      e_curso: "In progress", e_pausa: "Paused", e_listo: "Finished", nuevo: "New project", crear: "Add", falta_nombre: "Write a name.", borrar_proy: "Delete this project?", sin_proyectos: "No projects yet.",
      mas: "More", rec_t: "Your personal resources", rec_ayuda: "The public app has nobody’s courses, boards or books. If you have a resources file (.json), load it here: it stays only on this device.",
      rec_cargar: "Load resources file", rec_quitar: "Remove resources", rec_quitar_conf: "The loaded courses, boards and books will be removed. Your progress does not change. Continue?",
      rec_ok: "Resources loaded: {n} sessions with links.", rec_malo: "That file is not a Ruta Textil resources file.", rec_extra: "The file also has a start date, path or projects. Use them and replace the current ones?",
      rec_cargados: "Resources loaded for {n} sessions.", mis_cursos: "My courses", reglas_plan: "How to use the plan",
      reglas_plan_l: ["Saturday: learn a new technique (read or watch, and make the sample).", "Sunday: apply Saturday’s work with a change of material, colour or scale; photo.", "Short sessions of 10–20 min: repeat what you learned or work on an ongoing project.", "Pieces no larger than 20 × 20 cm.", "Every sample goes into the voice notebook: photo, date, materials and one line on what you liked.", "If a week isn’t enough, move the path one week from “Today”."],
      copia_t: "Backup", copia_d: "In Settings you can download a copy of everything (path, progress, projects and resources) or restore it on another device.", abrir_ajustes: "Open settings",
      hecho: "done", de: "of"
    },
    pt: {
      n_hoy: "Hoje", n_camino: "Minha trilha", n_modulos: "Módulos", n_proyectos: "Projetos", n_mas: "Mais",
      lema: "Monte sua própria trilha de aprendizado têxtil por módulos, na ordem que quiser, e marque seu avanço semana a semana.",
      hoy: "Hoje", vas_en: "Você está em", semana_de: "Semana {n} de {t}", empieza: "Sua trilha começa em {f}. Esta é a primeira sessão.",
      terminaste: "Você terminou sua trilha. Acrescente módulos em «Minha trilha» ou feche com Voz própria.", sin_camino: "Sua trilha está vazia. Escolha módulos em «Minha trilha».",
      sabado: "Sábado: aprender", domingo: "Domingo: aplicar", ratos: "Momentos curtos (10 a 20 min)", foto: "Foto registrada", notas: "Notas", notas_ayuda: "O que funcionou, o que foi difícil, o que repetir. Salva sozinho.",
      anterior: "Sessão anterior", siguiente: "Próxima sessão", ir_hoy: "Voltar para hoje", atraso: "Atrasou? Adiar a trilha uma semana", atraso_conf: "Todas as datas passarão uma semana para frente. Continuar?", atraso_ok: "Trilha adiada uma semana.",
      avance: "Avanço total", avance_mod: "Avanço do módulo", cierre: "Peça de fechamento", recursos: "Seus recursos para esta sessão", curso: "Curso", pinterest: "Para olhar antes", libros: "Livros",
      para_ratos: "Para pegar nos momentos curtos", sin_proy_ratos: "Anote seus projetos em andamento em «Projetos» e eles aparecerão aqui.", donde: "Onde parei",
      camino: "Minha trilha", inicio: "Data de início (primeiro sábado)", total: "{n} semanas · termina em {f}", sesiones: "{n} sessões", semanas: "{n} semanas", semana1: "1 semana", sesion1: "1 sessão",
      ok: "Pronto para começar", antes: "Antes faça: {x}", subir: "Subir", bajar: "Descer", quitar: "Tirar da trilha", quitar_conf: "Tirar {m} da sua trilha? O avanço marcado é mantido.",
      agregar: "Acrescentar módulo", agregar_btn: "Acrescentar no fim", ninguno: "Todos os módulos já estão na sua trilha.", sigue: "Você pode seguir com", ejemplos: "Trilhas de exemplo", usar: "Usar esta trilha",
      usar_conf: "Isto substitui a ordem da sua trilha. O avanço marcado é mantido. Continuar?",
      reglas_t: "Regras do jogo", reglas: ["Fundamentos vem primeiro.", "Um módulo pode ir em qualquer lugar se os requisitos vierem antes.", "Você pode pular módulos: não precisa usar todos.", "Cada módulo fecha com uma peça antes de passar ao próximo.", "Voz própria no fim, ou quando quiser olhar o que fez."],
      modulos: "Módulos", modulos_ayuda: "Cada módulo é gradual por dentro e fecha com uma peça. Entre módulos, você escolhe a ordem.",
      requisitos: "Requisitos", sin_req: "Nenhum", en_camino: "Na sua trilha: posição {n}", fuera: "Não está na sua trilha", ver: "Ver sessões", agregar_mod: "Acrescentar à minha trilha", agregado: "Acrescentado à sua trilha.",
      tecnicas: "Técnicas", sesion: "Sessão",
      proyectos: "Projetos em andamento", proyectos_ayuda: "Para ter vários projetos ao mesmo tempo e retomar sem pensar: ao parar, anote onde ficou e o próximo passo pequeno.",
      nombre: "Nome", tecnica: "Técnica", proximo: "Próximo passo de 10 min", ultima: "Última vez: {f}", lo_deje: "Parei hoje", estado: "Estado",
      e_curso: "Em andamento", e_pausa: "Em pausa", e_listo: "Terminado", nuevo: "Novo projeto", crear: "Acrescentar", falta_nombre: "Escreva um nome.", borrar_proy: "Apagar este projeto?", sin_proyectos: "Ainda não há projetos.",
      mas: "Mais", rec_t: "Seus recursos pessoais", rec_ayuda: "O app público não traz cursos, painéis nem livros de ninguém. Se você tem um arquivo de recursos (.json), carregue aqui: fica só neste aparelho.",
      rec_cargar: "Carregar arquivo de recursos", rec_quitar: "Tirar recursos", rec_quitar_conf: "Os cursos, painéis e livros carregados serão tirados. Seu avanço não muda. Continuar?",
      rec_ok: "Recursos carregados: {n} sessões com links.", rec_malo: "Esse arquivo não é um arquivo de recursos da Ruta Textil.", rec_extra: "O arquivo também traz data de início, trilha ou projetos. Usar e substituir os atuais?",
      rec_cargados: "Há recursos carregados para {n} sessões.", mis_cursos: "Meus cursos", reglas_plan: "Como usar o plano",
      reglas_plan_l: ["Sábado: aprender uma técnica nova (ler ou assistir, e fazer a amostra).", "Domingo: aplicar o do sábado com uma mudança de material, cor ou escala; foto.", "Momentos de 10 a 20 min: repetir o aprendido ou avançar um projeto em andamento.", "Peças de no máximo 20 × 20 cm.", "Cada amostra vai para o caderno de voz: foto, data, materiais e uma linha sobre o que gostou.", "Se uma semana não bastar, adie a trilha uma semana em «Hoje»."],
      copia_t: "Cópia de segurança", copia_d: "Em Ajustes você pode baixar uma cópia de tudo (trilha, avanço, projetos e recursos) ou recuperá-la em outro aparelho.", abrir_ajustes: "Abrir ajustes",
      hecho: "feito", de: "de"
    }
  };

  /* ---------- Datos y cálculo ---------- */
  const sid = (m, i) => m.id + "-" + (i + 1);
  const camino = () => K.get("camino", CAMINOS[0].ids.slice()).filter(id => MOD[id]);
  const avance = () => K.get("avance", {});
  const rec = () => K.get("recursos", null);
  function fechaDe(s) { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function proximoSabado() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7)); return iso(d); }
  const inicio = () => fechaDe(K.get("inicio", proximoSabado()));
  const fmt = d => d.toLocaleDateString({ es: "es-419", en: "en", pt: "pt-BR" }[K.lang], { day: "numeric", month: "short" });
  const fmtL = d => d.toLocaleDateString({ es: "es-419", en: "en", pt: "pt-BR" }[K.lang], { day: "numeric", month: "long", year: "numeric" });
  function semanaFecha(w) { const d = inicio(); d.setDate(d.getDate() + 7 * (w - 1)); return d; }
  function lista() { // todas las sesiones del camino, en orden
    const out = []; camino().forEach(id => MOD[id].ses.forEach((s, i) => out.push({ m: MOD[id], i, s, id: sid(MOD[id], i) }))); out.forEach((x, k) => x.w = k + 1); return out;
  }
  function semanaHoy() { const hoy = new Date(); hoy.setHours(0, 0, 0, 0); return Math.floor((hoy - inicio()) / 864e5 / 7) + 1; }
  const hechoSes = id => { const a = avance()[id] || {}; return (a.s ? 1 : 0) + (a.d ? 1 : 0) + (a.r ? 1 : 0); };
  function pctMod(m) { let h = 0; m.ses.forEach((s, i) => h += hechoSes(sid(m, i))); return Math.round(100 * h / (3 * m.ses.length)); }
  function faltan(cam, k) { const antes = cam.slice(0, k); return MOD[cam[k]].req.filter(r => !antes.includes(r)); }
  const nombre = id => MOD[id] ? L(MOD[id].n) : id;
  function barra(p, etiqueta) { return '<div class="rt-barra" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(etiqueta) + '"><span style="width:' + p + '%"></span></div>'; }
  const chipMod = m => '<span class="rt-chip" style="--c:' + m.color + '">' + esc(m.id) + "</span>";
  function enlace(o) { if (!o) return ""; return o.url ? '<a href="' + esc(o.url) + '" target="_blank" rel="noopener">' + esc(o.t) + "</a>" : esc(o.t); }

  /* ---------- Bloques compartidos ---------- */
  function htmlSesion(x, abierta) {
    const a = avance()[x.id] || {}, r = (rec() && rec().sesiones && rec().sesiones[x.id]) || null;
    const fila = (k, et, txt) => '<label class="rt-check"><input type="checkbox" data-av="' + x.id + '" data-k="' + k + '"' + (a[k] ? " checked" : "") + '><span><b>' + esc(et) + "</b><br>" + esc(L(txt)) + "</span></label>";
    let h = '<div class="tarjeta rt-ses" style="--c:' + x.m.color + '">' +
      '<div class="entre"><h2 class="rt-ses-t">' + chipMod(x.m) + " " + esc(x.id) + " · " + esc(L(x.s.tec)) + "</h2>" +
      (x.w ? '<span class="peq suave">' + esc(fmt(semanaFecha(x.w))) + "</span>" : "") + "</div>" +
      fila("s", t("sabado"), x.s.sab) + fila("d", t("domingo"), x.s.dom) + fila("r", t("ratos"), x.s.rat) +
      '<label class="rt-check"><input type="checkbox" data-av="' + x.id + '" data-k="f"' + (a.f ? " checked" : "") + "><span>" + esc(t("foto")) + "</span></label>";
    if (r && (r.curso || r.pinterest || r.libros)) {
      h += '<div class="nota"><b>' + esc(t("recursos")) + "</b><ul class='rt-rec'>" +
        [].concat(r.curso || []).map(cu => "<li>" + esc(t("curso")) + ": " + enlace(cu) + (cu.nota ? ' <span class="suave">(' + esc(cu.nota) + ")</span>" : "") + "</li>").join("") +
        (r.pinterest ? "<li>" + esc(t("pinterest")) + ": " + enlace(r.pinterest) + "</li>" : "") +
        (r.libros ? "<li>" + esc(t("libros")) + ": " + esc(r.libros) + "</li>" : "") + "</ul></div>";
    }
    h += (abierta ? "" : "<details><summary>" + esc(t("notas")) + (a.n ? " ✎" : "") + "</summary>") +
      '<label for="n-' + x.id + '">' + esc(t("notas")) + '</label><textarea id="n-' + x.id + '" rows="3" data-nota="' + x.id + '" aria-describedby="na-' + x.id + '">' + esc(a.n || "") + '</textarea><p class="peq suave" id="na-' + x.id + '">' + esc(t("notas_ayuda")) + "</p>" +
      (abierta ? "" : "</details>") + "</div>";
    return h;
  }
  function montarSesiones(c) {
    c.querySelectorAll("[data-av]").forEach(b => b.onchange = async () => {
      const av = Object.assign({}, avance()); av[b.dataset.av] = Object.assign({}, av[b.dataset.av], { [b.dataset.k]: b.checked });
      await K.set("avance", av); c.querySelectorAll("[data-pct]").forEach(el => actualizarPct(el));
    });
    c.querySelectorAll("[data-nota]").forEach(tx => tx.onchange = async () => {
      const av = Object.assign({}, avance()); av[tx.dataset.nota] = Object.assign({}, av[tx.dataset.nota], { n: tx.value }); await K.set("avance", av);
    });
  }
  function actualizarPct(el) {
    const k = el.dataset.pct; let p;
    if (k === "total") { const ls = lista(); let h = 0; ls.forEach(x => h += hechoSes(x.id)); p = ls.length ? Math.round(100 * h / (3 * ls.length)) : 0; }
    else p = pctMod(MOD[k]);
    const s = el.querySelector("span"); if (s) s.style.width = p + "%"; el.setAttribute("aria-valuenow", p);
    const n = el.parentElement.querySelector("[data-pctn='" + k + "']"); if (n) n.textContent = p + " %";
  }
  function pctTotal() { const ls = lista(); let h = 0; ls.forEach(x => h += hechoSes(x.id)); return ls.length ? Math.round(100 * h / (3 * ls.length)) : 0; }

  /* ---------- Hoy ---------- */
  function vHoy(ver) {
    const ls = lista();
    if (!ls.length) return '<h1>' + t("hoy") + '</h1><p class="nota">' + t("sin_camino") + '</p><a class="btn primario" href="#/camino">' + t("n_camino") + "</a>";
    const w = semanaHoy();
    let idx = ver ? ls.findIndex(x => x.id === ver) : Math.min(Math.max(w, 1), ls.length) - 1; if (idx < 0) idx = 0;
    const x = ls[idx], esHoy = !ver || idx === Math.min(Math.max(w, 1), ls.length) - 1;
    let h = '<h1>' + (esHoy ? t("hoy") : esc(x.id)) + "</h1>";
    if (esHoy && w < 1) h += '<p class="nota">' + t("empieza", { f: esc(fmtL(inicio())) }) + "</p>";
    if (esHoy && w > ls.length) h += '<p class="nota ok">' + t("terminaste") + "</p>";
    h += '<p class="rt-vas">' + (esHoy ? esc(t("vas_en")) + " " : "") + "<b>" + esc(x.id) + "</b> · " + esc(nombre(x.m.id)) + " · " + esc(t("semana_de", { n: x.w, t: ls.length })) + "</p>";
    h += htmlSesion(x, true);
    h += '<div class="fila">' + (idx > 0 ? '<a class="btn" href="#/hoy/' + encodeURIComponent(ls[idx - 1].id) + '">' + ic("flecha_izq") + t("anterior") + "</a>" : "") +
      (idx < ls.length - 1 ? '<a class="btn" href="#/hoy/' + encodeURIComponent(ls[idx + 1].id) + '">' + t("siguiente") + ic("flecha_der") + "</a>" : "") +
      (esHoy ? "" : '<a class="btn primario" href="#/hoy">' + ic("casa") + t("ir_hoy") + "</a>") + "</div>";
    h += '<div class="tarjeta"><p class="entre"><b>' + t("avance") + '</b><span data-pctn="total">' + pctTotal() + ' %</span></p>' + barra(pctTotal(), t("avance")).replace('class="rt-barra"', 'class="rt-barra" data-pct="total"') +
      '<p class="peq" style="margin-top:.6rem"><b>' + t("cierre") + " (" + esc(x.m.id) + "):</b> " + esc(L(x.m.cierre)) + "</p></div>";
    const pr = K.get("proyectos", []).filter(p => p.estado !== "listo");
    h += '<div class="tarjeta"><h2>' + t("para_ratos") + "</h2>" + (pr.length ? "<ul class='rt-ratos'>" + pr.map(p => "<li><b>" + esc(p.nombre) + "</b>" + (p.donde ? " · " + esc(t("donde")) + ": " + esc(p.donde) : "") + (p.proximo ? " → " + esc(p.proximo) : "") + "</li>").join("") + "</ul>" : '<p class="suave">' + t("sin_proy_ratos") + "</p>") +
      '<a class="btn chico" href="#/proyectos">' + ic("ovillo") + t("n_proyectos") + "</a></div>";
    if (esHoy && w >= 1 && w <= ls.length) h += '<button class="btn" id="rt-atraso">' + ic("reloj") + t("atraso") + "</button>";
    return { html: h, montar(c) {
      montarSesiones(c);
      const b = c.querySelector("#rt-atraso"); if (b) b.onclick = async () => { if (!(await K.confirmar(t("atraso_conf")))) return; const d = inicio(); d.setDate(d.getDate() + 7); await K.set("inicio", iso(d)); K.toast(t("atraso_ok")); K.render(); };
    } };
  }

  /* ---------- Mi camino ---------- */
  function vCamino() {
    const cam = camino(), ls = lista(), fin = ls.length ? semanaFecha(ls.length) : null; if (fin) fin.setDate(fin.getDate() + 6);
    let h = '<h1>' + t("camino") + "</h1>" +
      '<div class="tarjeta"><label for="rt-ini">' + t("inicio") + '</label><input type="date" id="rt-ini" value="' + esc(K.get("inicio", proximoSabado())) + '">' +
      (fin ? '<p class="suave" style="margin-top:.5rem">' + esc(t("total", { n: ls.length, f: fmtL(fin) })) + "</p>" : "") + "</div><ol class='rt-camino'>";
    let w = 1;
    cam.forEach((id, k) => {
      const m = MOD[id], fal = faltan(cam, k), d0 = semanaFecha(w), d1 = semanaFecha(w + m.ses.length - 1); d1.setDate(d1.getDate() + 6);
      h += '<li class="tarjeta rt-paso" style="--c:' + m.color + '"><div class="entre"><div><span class="rt-num">' + (k + 1) + "</span> " + chipMod(m) + " <b>" + esc(L(m.n)) + "</b><br>" +
        '<span class="peq suave">' + esc(m.ses.length === 1 ? t("semana1") : t("semanas", { n: m.ses.length })) + " · " + esc(fmt(d0)) + " – " + esc(fmt(d1)) + "</span></div>" +
        '<div class="fila"><button class="btn icono chico" data-mv="' + k + '" data-d="-1" aria-label="' + esc(t("subir") + ": " + L(m.n)) + '"' + (k === 0 ? " disabled" : "") + '><span aria-hidden="true">▲</span></button>' +
        '<button class="btn icono chico" data-mv="' + k + '" data-d="1" aria-label="' + esc(t("bajar") + ": " + L(m.n)) + '"' + (k === cam.length - 1 ? " disabled" : "") + '><span aria-hidden="true">▼</span></button>' +
        '<button class="btn icono chico peligro" data-qt="' + k + '" aria-label="' + esc(t("quitar") + ": " + L(m.n)) + '">' + ic("cerrar") + "</button></div></div>" +
        (fal.length ? '<p class="nota aviso peq">' + ic("alerta", 'style="width:18px;height:18px;vertical-align:-3px"') + " " + esc(t("antes", { x: fal.map(nombre).join(", ") })) + "</p>" : "") +
        barra(pctMod(m), t("avance_mod") + " " + L(m.n)) + "</li>";
      w += m.ses.length;
    });
    h += "</ol>";
    const fuera = MODULOS.filter(m => !cam.includes(m.id));
    const ult = cam.length ? MOD[cam[cam.length - 1]] : null, sug = ult ? ult.sigue.filter(id => !cam.includes(id)) : ["FUN"];
    if (sug.length) h += '<div class="tarjeta"><b>' + t("sigue") + ' </b><div class="fila" style="margin-top:.4rem">' + sug.map(id => '<button class="btn chico" data-add="' + id + '">' + ic("mas") + esc(nombre(id)) + "</button>").join("") + "</div></div>";
    h += '<div class="tarjeta"><label for="rt-add">' + t("agregar") + "</label>" + (fuera.length ? '<div class="fila"><select id="rt-add">' + fuera.map(m => '<option value="' + m.id + '">' + esc(m.id + " · " + L(m.n)) + "</option>").join("") + '</select><button class="btn primario" id="rt-add-b">' + ic("mas") + t("agregar_btn") + "</button></div>" : '<p class="suave">' + t("ninguno") + "</p>") + "</div>";
    h += '<details class="tarjeta"><summary>' + t("ejemplos") + "</summary>" + CAMINOS.map((c, k) => '<div class="rt-ej"><b>' + esc(L(c.n)) + '</b><p class="peq">' + c.ids.map(esc).join(" → ") + '</p><button class="btn chico" data-ej="' + k + '">' + t("usar") + "</button></div>").join("") + "</details>";
    h += '<details class="tarjeta"><summary>' + t("reglas_t") + "</summary><ul>" + t("reglas").map(r => "<li>" + esc(r) + "</li>").join("") + "</ul></details>";
    return { html: h, montar(c) {
      c.querySelector("#rt-ini").onchange = async e => { if (e.target.value) { await K.set("inicio", e.target.value); K.render(); } };
      c.querySelectorAll("[data-mv]").forEach(b => b.onclick = async () => { const k = +b.dataset.mv, j = k + +b.dataset.d, cm = camino(); if (j < 0 || j >= cm.length) return; [cm[k], cm[j]] = [cm[j], cm[k]]; await K.set("camino", cm); K.render(); const nb = document.querySelector('[data-mv="' + j + '"][data-d="' + b.dataset.d + '"]') || document.querySelector('[data-mv="' + j + '"]'); if (nb) nb.focus(); });
      c.querySelectorAll("[data-qt]").forEach(b => b.onclick = async () => { const cm = camino(), k = +b.dataset.qt; if (!(await K.confirmar(t("quitar_conf", { m: nombre(cm[k]) }), { peligro: true, si: t("quitar") }))) return; cm.splice(k, 1); await K.set("camino", cm); K.render(); });
      c.querySelectorAll("[data-add]").forEach(b => b.onclick = async () => { await K.set("camino", camino().concat(b.dataset.add)); K.toast(t("agregado")); K.render(); });
      const ab = c.querySelector("#rt-add-b"); if (ab) ab.onclick = async () => { await K.set("camino", camino().concat(c.querySelector("#rt-add").value)); K.toast(t("agregado")); K.render(); };
      c.querySelectorAll("[data-ej]").forEach(b => b.onclick = async () => { if (!(await K.confirmar(t("usar_conf")))) return; await K.set("camino", CAMINOS[+b.dataset.ej].ids.slice()); K.render(); });
    } };
  }

  /* ---------- Módulos ---------- */
  function vModulos() {
    const cam = camino();
    let h = '<h1>' + t("modulos") + '</h1><p>' + t("modulos_ayuda") + '</p><div class="rejilla">';
    MODULOS.forEach(m => {
      const pos = cam.indexOf(m.id);
      h += '<div class="tarjeta rt-mod" style="--c:' + m.color + '"><h2>' + chipMod(m) + " " + esc(L(m.n)) + "</h2>" +
        '<p class="peq">' + esc(L(m.tec)) + "</p>" +
        '<p class="peq"><b>' + (m.ses.length === 1 ? t("sesion1") : t("sesiones", { n: m.ses.length })) + "</b> · " + t("requisitos") + ": " + (m.req.length ? m.req.map(nombre).map(esc).join(", ") : t("sin_req")) + "</p>" +
        '<p class="peq"><b>' + t("cierre") + ":</b> " + esc(L(m.cierre)) + "</p>" +
        (m.sigue.length ? '<p class="peq"><b>' + t("sigue") + ":</b> " + m.sigue.map(nombre).map(esc).join(", ") + "</p>" : "") +
        barra(pctMod(m), t("avance_mod") + " " + L(m.n)) +
        '<p class="peq suave" style="margin:.4rem 0">' + (pos >= 0 ? t("en_camino", { n: pos + 1 }) : t("fuera")) + "</p>" +
        '<div class="fila"><a class="btn chico" href="#/modulo/' + m.id + '">' + ic("lista") + t("ver") + "</a>" + (pos < 0 ? '<button class="btn chico" data-add="' + m.id + '">' + ic("mas") + t("agregar_mod") + "</button>" : "") + "</div></div>";
    });
    h += "</div>";
    return { html: h, montar(c) { c.querySelectorAll("[data-add]").forEach(b => b.onclick = async () => { await K.set("camino", camino().concat(b.dataset.add)); K.toast(t("agregado")); K.render(); }); } };
  }
  function vModulo(id) {
    const m = MOD[id]; if (!m) return vModulos();
    const ls = lista(), w = {}; ls.forEach(x => w[x.id] = x.w);
    let h = '<p><a href="#/modulos">' + ic("flecha_izq", 'style="width:18px;height:18px;vertical-align:-3px"') + t("modulos") + "</a></p>" +
      '<h1>' + chipMod(m) + " " + esc(L(m.n)) + "</h1>" +
      '<div class="tarjeta"><p><b>' + t("tecnicas") + ":</b> " + esc(L(m.tec)) + "</p><p><b>" + t("requisitos") + ":</b> " + (m.req.length ? m.req.map(nombre).map(esc).join(", ") : t("sin_req")) + "</p>" +
      "<p><b>" + t("cierre") + ":</b> " + esc(L(m.cierre)) + "</p>" + '<p class="entre"><b>' + t("avance_mod") + '</b><span data-pctn="' + m.id + '">' + pctMod(m) + " %</span></p>" +
      barra(pctMod(m), t("avance_mod")).replace('class="rt-barra"', 'class="rt-barra" data-pct="' + m.id + '"') + "</div>";
    m.ses.forEach((s, i) => { h += htmlSesion({ m, s, i, id: sid(m, i), w: w[sid(m, i)] }, false); });
    return { html: h, montar: montarSesiones };
  }

  /* ---------- Proyectos ---------- */
  function vProyectos() {
    const ps = K.get("proyectos", []);
    const est = [["curso", t("e_curso")], ["pausa", t("e_pausa")], ["listo", t("e_listo")]];
    let h = '<h1>' + t("proyectos") + "</h1><p>" + t("proyectos_ayuda") + "</p>" +
      '<form class="tarjeta" id="rt-np"><h2>' + t("nuevo") + '</h2><div class="rejilla"><div><label for="np-n">' + t("nombre") + '</label><input id="np-n" autocomplete="off"></div><div><label for="np-t">' + t("tecnica") + '</label><input id="np-t" autocomplete="off"></div></div>' +
      '<button class="btn primario" style="margin-top:.8rem">' + ic("mas") + t("crear") + "</button></form>";
    if (!ps.length) h += '<p class="suave">' + t("sin_proyectos") + "</p>";
    ps.forEach(p => {
      h += '<div class="tarjeta" data-p="' + p.id + '"><div class="entre"><h2 style="margin:0">' + esc(p.nombre) + (p.tecnica ? ' <span class="chip">' + esc(p.tecnica) + "</span>" : "") + "</h2>" +
        '<button class="btn icono chico peligro" data-borrar aria-label="' + esc(t("eliminar") + ": " + p.nombre) + '">' + ic("basura") + "</button></div>" +
        '<label for="d-' + p.id + '">' + t("donde") + '</label><input id="d-' + p.id + '" data-f="donde" value="' + esc(p.donde || "") + '">' +
        '<label for="x-' + p.id + '">' + t("proximo") + '</label><input id="x-' + p.id + '" data-f="proximo" value="' + esc(p.proximo || "") + '">' +
        '<span class="etiqueta">' + t("estado") + '</span><div class="fila">' + est.map(([v, n]) => '<button class="btn chico" data-est="' + v + '" aria-pressed="' + ((p.estado || "curso") === v) + '">' + esc(n) + "</button>").join("") + "</div>" +
        '<div class="entre" style="margin-top:.6rem"><span class="peq suave">' + (p.fecha ? esc(t("ultima", { f: fmtL(fechaDe(p.fecha)) })) : "") + '</span><button class="btn chico" data-hoy>' + ic("check") + t("lo_deje") + "</button></div></div>";
    });
    return { html: h, montar(c) {
      c.querySelector("#rt-np").onsubmit = async e => { e.preventDefault(); const n = c.querySelector("#np-n").value.trim(); if (!n) { K.toast(t("falta_nombre")); return; }
        await K.set("proyectos", K.get("proyectos", []).concat({ id: K.uid(), nombre: n, tecnica: c.querySelector("#np-t").value.trim(), estado: "curso", fecha: iso(new Date()) })); K.render(); };
      const cambiar = async (id, f) => { await K.set("proyectos", K.get("proyectos", []).map(p => p.id === id ? Object.assign({}, p, f) : p)); };
      c.querySelectorAll("[data-p]").forEach(card => {
        const id = card.dataset.p;
        card.querySelectorAll("[data-f]").forEach(inp => inp.onchange = () => cambiar(id, { [inp.dataset.f]: inp.value.trim() }));
        card.querySelectorAll("[data-est]").forEach(b => b.onclick = async () => { await cambiar(id, { estado: b.dataset.est }); K.render(); });
        card.querySelector("[data-hoy]").onclick = async () => { await cambiar(id, { fecha: iso(new Date()) }); K.render(); };
        card.querySelector("[data-borrar]").onclick = async () => { if (await K.confirmar(t("borrar_proy"), { peligro: true, si: t("eliminar") })) { await K.set("proyectos", K.get("proyectos", []).filter(p => p.id !== id)); K.render(); } };
      });
    } };
  }

  /* ---------- Más ---------- */
  function vMas() {
    const r = rec(), n = r && r.sesiones ? Object.keys(r.sesiones).length : 0;
    let h = '<h1>' + t("mas") + "</h1>" +
      '<div class="tarjeta"><h2>' + t("rec_t") + "</h2><p>" + t("rec_ayuda") + "</p>" + (r ? '<p class="nota ok">' + esc(t("rec_cargados", { n })) + "</p>" : "") +
      '<div class="fila"><button class="btn primario" id="rt-rec">' + ic("subir") + t("rec_cargar") + "</button>" + (r ? '<button class="btn peligro" id="rt-rec-q">' + ic("basura") + t("rec_quitar") + "</button>" : "") + "</div></div>";
    if (r && r.cursos && r.cursos.length) h += '<details class="tarjeta"><summary>' + t("mis_cursos") + " (" + r.cursos.length + ")</summary><ul>" +
      r.cursos.map(cu => "<li>" + enlace(cu) + (cu.doc ? ' <span class="suave">· ' + esc(cu.doc) + "</span>" : "") + (cu.avance ? ' <span class="chip">' + esc(cu.avance) + "</span>" : "") + (cu.sesiones ? ' <span class="peq suave">' + esc(cu.sesiones) + "</span>" : "") + "</li>").join("") + "</ul></details>";
    h += '<details class="tarjeta"><summary>' + t("reglas_plan") + "</summary><ul>" + t("reglas_plan_l").map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></details>" +
      '<div class="tarjeta"><h2>' + t("copia_t") + "</h2><p>" + t("copia_d") + '</p><button class="btn" id="rt-aj">' + ic("ajustes") + t("abrir_ajustes") + "</button></div>";
    return { html: h, montar(c) {
      c.querySelector("#rt-aj").onclick = K.abrirAjustes;
      c.querySelector("#rt-rec").onclick = async () => {
        const f = await K.leerArchivo(".json,application/json"); if (!f) return;
        let o = null; try { o = JSON.parse(await f.text()); } catch (e) {}
        if (!o || o.app !== "ruta" || o.tipo !== "recursos") { K.toast(t("rec_malo")); return; }
        await K.set("recursos", { sesiones: o.sesiones || {}, cursos: o.cursos || [] });
        if ((o.inicio || o.camino || o.proyectos) && await K.confirmar(t("rec_extra"))) {
          if (o.inicio) await K.set("inicio", o.inicio);
          if (Array.isArray(o.camino)) await K.set("camino", o.camino.filter(id => MOD[id]));
          if (Array.isArray(o.proyectos)) await K.set("proyectos", o.proyectos.map(p => Object.assign({ id: K.uid(), estado: "curso" }, p)));
        }
        K.toast(t("rec_ok", { n: Object.keys(o.sesiones || {}).length })); K.render();
      };
      const q = c.querySelector("#rt-rec-q"); if (q) q.onclick = async () => { if (await K.confirmar(t("rec_quitar_conf"), { peligro: true, si: t("rec_quitar") })) { await K.set("recursos", null); K.render(); } };
    } };
  }

  const ICONO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="18" width="6" height="4"/><rect x="9" y="14" width="6" height="4"/><rect x="6" y="10" width="6" height="4"/><rect x="12" y="10" width="6" height="4"/><rect x="9" y="6" width="6" height="4"/><path d="M12 2.5a2 2 0 1 1 0 .01"/></svg>';
  K.iniciar({
    id: "ruta",
    nombre: { es: "Ruta Textil", en: "Textile Path", pt: "Trilha Têxtil" },
    lema: { es: TX.es.lema, en: TX.en.lema, pt: TX.pt.lema },
    icono: ICONO,
    acento: { claro: ["#2F6363", "#FFFFFF", "#DDEBEA"], oscuro: ["#9CC9C5", "#10201F", "#233534"] },
    textos: TX,
    alIniciar: async () => { if (K.get("inicio", null) == null) await K.set("inicio", proximoSabado()); },
    nav: [{ ruta: "hoy", icono: "casa", texto: "n_hoy" }, { ruta: "camino", icono: "lista", texto: "n_camino" }, { ruta: "modulos", icono: "cuadricula", texto: "n_modulos" },
      { ruta: "proyectos", icono: "ovillo", texto: "n_proyectos" }, { ruta: "mas", icono: "info", texto: "n_mas" }],
    navPadre: { modulo: "modulos" },
    vistas: { hoy: vHoy, camino: vCamino, modulos: vModulos, modulo: vModulo, proyectos: vProyectos, mas: vMas }
  });
})();
