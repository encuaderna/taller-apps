/* Kit común de las apps del taller.
   Preferencias de accesibilidad, idiomas (es-419, en, pt-BR), guardado local (IndexedDB),
   copia de seguridad, privacidad, bienvenida, diálogos y rutas. Sin dependencias ni red. */
(function () {
  "use strict";
  const IDIOMAS = ["es", "en", "pt"];
  const NOMBRE_IDIOMA = { es: "Español (Latinoamérica)", en: "English", pt: "Português (Brasil)" };
  const LANG_HTML = { es: "es-419", en: "en", pt: "pt-BR" };

  /* ---------- Íconos (trazo, 24×24) ---------- */
  const P = {
    casa: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    luna: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    candado: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
    lapiz: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m14 6 4 4"/>',
    basura: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    flecha_izq: '<path d="M15 18 9 12l6-6"/>',
    flecha_der: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    foto: '<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
    descargar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    subir: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    imprimir: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    libro: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    lista: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>',
    alerta: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
    persona: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    ojo: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
    nube_no: '<path d="M3 3l18 18"/><path d="M7 18h10a4 4 0 0 0 1.5-7.7A6 6 0 0 0 8.2 7.4M5.3 10.2A4 4 0 0 0 7 18"/>',
    regla: '<rect x="2" y="8" width="20" height="8" rx="1" transform="rotate(-30 12 12)"/><path d="m7.5 13.5 1 1.7M10.5 11.8l1 1.7M13.5 10l1 1.7"/>',
    estrella: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    herramienta: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    cuadricula: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    cuaderno: '<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M6 3v18M4 7h4M4 12h4M4 17h4M10 8h6M10 12h6"/>',
    ovillo: '<circle cx="12" cy="12" r="8"/><path d="M5 9c4 1 10 1 14 0M4.5 13c5 1.5 10 1.5 15 0M8 5c-1 4 0 10 2 14M14 4.5c1.5 4 1.5 11 0 15"/>',
    telar: '<rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M7 3v18M11 3v18M15 3v18M19 3v18"/><path d="M3 9h18M3 15h18" stroke-dasharray="2 2"/>'
  };
  function ic(nombre, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
      (extra ? " " + extra : "") + ">" + (P[nombre] || "") + "</svg>";
  }

  /* ---------- Textos del kit ---------- */
  const TK = {
    es: {
      saltar: "Saltar al contenido", ajustes: "Ajustes", cerrar: "Cerrar", cancelar: "Cancelar", aceptar: "Aceptar", guardar: "Guardar",
      eliminar: "Eliminar", editar: "Editar", volver: "Volver", si: "Sí", no: "No",
      tema: "Modo de color", tema_auto: "Como el sistema", tema_claro: "Claro", tema_oscuro: "Oscuro",
      contraste: "Contraste", contraste_suave: "Suave (menos brillo)", contraste_normal: "Normal", contraste_alto: "Alto",
      fuente: "Letra", fuente_atk: "Legible (Atkinson)", fuente_dis: "Para dislexia (OpenDyslexic)", fuente_sis: "Del sistema",
      tamano: "Tamaño del texto", interlinea: "Espacio entre líneas", interlinea_normal: "Normal", interlinea_amplia: "Amplio",
      enfoque: "Modo enfoque", enfoque_ayuda: "Oculta el menú y deja solo lo que estás haciendo.", enfoque_activo: "Modo enfoque activo", enfoque_salir: "Salir del modo enfoque",
      idioma: "Idioma", atajos: "Atajos de teclado",
      atajos_lista: "Alt+D letra para dislexia · Alt+F modo enfoque · Alt+C contraste · Alt+T modo oscuro · Alt++ y Alt+− tamaño del texto",
      accesibilidad: "Lectura y vista", datos: "Tus datos", modos: "Modos rápidos", modos_ayuda: "Cada modo ajusta varias opciones de una vez. Puedes combinarlos y cambiar cualquier opción después.", modo_tdah: "TDAH", modo_tdah_d: "Modo enfoque y colores suaves.", modo_dislexia: "Dislexia", modo_dislexia_d: "Letra para dislexia, texto más grande y más espacio entre líneas.", modo_tea: "TEA", modo_tea_d: "Colores suaves, sin sombras ni brillos, más espacio entre líneas.", modo_visual: "Baja visión", modo_visual_d: "Contraste alto, texto grande y foco de teclado bien visible.",
      privacidad: "Privacidad", privacidad_ver: "Cómo se cuidan tus datos",
      priv: [
        "<b>Todo se guarda en este dispositivo.</b> No hay cuentas, contraseñas ni servidores que reciban lo que escribes o las fotos que agregas.",
        "<b>Nadie más lo ve,</b> ni siquiera quien hizo la app. Tampoco hay publicidad, cookies de seguimiento ni estadísticas de uso.",
        "<b>Las fotos se achican y pierden sus datos ocultos</b> (por ejemplo, el lugar donde se tomaron) antes de guardarse.",
        "<b>Si borras los datos del navegador o cambias de equipo, se pierde lo guardado.</b> Descarga una copia de seguridad de vez en cuando.",
        "<b>Una copia de seguridad contiene todo:</b> si la compartes, compartes tus notas y fotos.",
        "<b>En un equipo compartido,</b> quien use el mismo navegador puede ver tus datos. Puedes borrarlos al terminar.",
        "<b>Al abrir la app por internet,</b> el sitio que la aloja (GitHub) registra datos técnicos de la visita, como la dirección IP, como cualquier página web. Después de la primera visita, la app funciona sin conexión.",
        "<b>Si anotas datos de otras personas</b> (por ejemplo, nombres o teléfonos de clientes), cuídalos igual que los tuyos: anota solo lo necesario y bórralo cuando ya no sirva."
      ],
      licencia: "Licencia", licencia_txt: "Contenido y código bajo licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 (CC BY-NC-SA 4.0): puedes usarlo, copiarlo y adaptarlo sin fines comerciales, citando la fuente y compartiendo con la misma licencia. Las fuentes tipográficas tienen licencia SIL OFL.",
      copia: "Copia de seguridad", copia_bajar: "Descargar copia", copia_subir: "Recuperar desde archivo",
      copia_ayuda: "Un archivo .json con todo lo que guardaste en esta app.",
      copia_ok: "Copia descargada.", copia_cargada: "Datos recuperados.", copia_mala: "Ese archivo no es una copia de esta app.",
      copia_confirmar: "Esto reemplaza lo que tienes ahora por lo que trae el archivo. ¿Seguir?",
      borrar_todo: "Borrar todos mis datos", borrar_confirmar: "Se borrarán tus proyectos, notas, fotos y preferencias de esta app en este dispositivo. No se puede deshacer. ¿Seguir?",
      borrado: "Datos borrados.",
      sin_red: "Sin conexión: todo sigue funcionando.", guardado: "Guardado",
      bienvenida_titulo: "Te damos la bienvenida", bienvenida_empezar: "Empezar",
      bienvenida_acc: "Puedes ajustar la app a tu manera, cuando quieras, desde el botón de ajustes:",
      bienvenida_items: ["Modo claro u oscuro, y contraste suave o alto.", "Letra para dislexia, texto más grande y más espacio entre líneas.",
        "Modo enfoque, para ver solo lo que estás haciendo.", "Sin animaciones ni sonidos. Los cambios importantes siempre piden confirmación."],
      bienvenida_priv: "Lo que guardes queda solo en este dispositivo.",
      otras_apps: "Otras apps del taller", hecho_por: "Hecho con cariño para el taller. Libre para quien quiera usarlo.",
      instalar: "Para usarla sin internet: abre el menú del navegador y elige «Agregar a pantalla de inicio» o «Instalar».",
      foto_error: "No se pudo leer la imagen.", vacio: "Todavía no hay nada aquí.", buscar: "Buscar"
    },
    en: {
      saltar: "Skip to content", ajustes: "Settings", cerrar: "Close", cancelar: "Cancel", aceptar: "OK", guardar: "Save",
      eliminar: "Delete", editar: "Edit", volver: "Back", si: "Yes", no: "No",
      tema: "Color mode", tema_auto: "Same as system", tema_claro: "Light", tema_oscuro: "Dark",
      contraste: "Contrast", contraste_suave: "Soft (less glare)", contraste_normal: "Normal", contraste_alto: "High",
      fuente: "Typeface", fuente_atk: "Legible (Atkinson)", fuente_dis: "For dyslexia (OpenDyslexic)", fuente_sis: "System",
      tamano: "Text size", interlinea: "Line spacing", interlinea_normal: "Normal", interlinea_amplia: "Wide",
      enfoque: "Focus mode", enfoque_ayuda: "Hides the menu and leaves only what you are doing.", enfoque_activo: "Focus mode on", enfoque_salir: "Leave focus mode",
      idioma: "Language", atajos: "Keyboard shortcuts",
      atajos_lista: "Alt+D dyslexia typeface · Alt+F focus mode · Alt+C contrast · Alt+T dark mode · Alt++ and Alt+− text size",
      accesibilidad: "Reading and display", datos: "Your data", modos: "Quick modes", modos_ayuda: "Each mode sets several options at once. You can combine them and change any option afterwards.", modo_tdah: "ADHD", modo_tdah_d: "Focus mode and soft colours.", modo_dislexia: "Dyslexia", modo_dislexia_d: "Dyslexia-friendly font, larger text and more line spacing.", modo_tea: "Autism", modo_tea_d: "Soft colours, no shadows or glare, more line spacing.", modo_visual: "Low vision", modo_visual_d: "High contrast, large text and a clearly visible keyboard focus.",
      privacidad: "Privacy", privacidad_ver: "How your data is handled",
      priv: [
        "<b>Everything is saved on this device.</b> There are no accounts, passwords or servers receiving what you write or the photos you add.",
        "<b>Nobody else can see it,</b> not even the person who made the app. There are no ads, tracking cookies or usage statistics.",
        "<b>Photos are made smaller and lose their hidden data</b> (such as where they were taken) before they are saved.",
        "<b>If you clear your browser data or change devices, what you saved is lost.</b> Download a backup now and then.",
        "<b>A backup contains everything:</b> if you share it, you share your notes and photos.",
        "<b>On a shared device,</b> anyone using the same browser can see your data. You can delete it when you finish.",
        "<b>When you open the app online,</b> the site that hosts it (GitHub) logs technical data about the visit, such as the IP address, like any website. After the first visit, the app works offline.",
        "<b>If you record other people's data</b> (for example, client names or phone numbers), protect it as you would your own: write down only what you need and delete it when no longer useful."
      ],
      licencia: "Licence", licencia_txt: "Content and code under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence (CC BY-NC-SA 4.0): you may use, copy and adapt it for non-commercial purposes, crediting the source and sharing under the same licence. Typefaces are under the SIL OFL licence.",
      copia: "Backup", copia_bajar: "Download backup", copia_subir: "Restore from file",
      copia_ayuda: "A .json file with everything you saved in this app.",
      copia_ok: "Backup downloaded.", copia_cargada: "Data restored.", copia_mala: "That file is not a backup of this app.",
      copia_confirmar: "This replaces what you have now with the contents of the file. Continue?",
      borrar_todo: "Delete all my data", borrar_confirmar: "Your projects, notes, photos and preferences for this app on this device will be deleted. This cannot be undone. Continue?",
      borrado: "Data deleted.",
      sin_red: "Offline: everything still works.", guardado: "Saved",
      bienvenida_titulo: "Welcome", bienvenida_empezar: "Start",
      bienvenida_acc: "You can adjust the app to suit you at any time from the settings button:",
      bienvenida_items: ["Light or dark mode, and soft or high contrast.", "Dyslexia typeface, larger text and more line spacing.",
        "Focus mode, to see only what you are doing.", "No animations or sounds. Important changes always ask for confirmation."],
      bienvenida_priv: "What you save stays only on this device.",
      otras_apps: "Other workshop apps", hecho_por: "Made with care for the workshop. Free for anyone who wants to use it.",
      instalar: "To use it offline: open the browser menu and choose “Add to Home screen” or “Install”.",
      foto_error: "The image could not be read.", vacio: "Nothing here yet.", buscar: "Search"
    },
    pt: {
      saltar: "Pular para o conteúdo", ajustes: "Ajustes", cerrar: "Fechar", cancelar: "Cancelar", aceptar: "OK", guardar: "Salvar",
      eliminar: "Excluir", editar: "Editar", volver: "Voltar", si: "Sim", no: "Não",
      tema: "Modo de cor", tema_auto: "Igual ao sistema", tema_claro: "Claro", tema_oscuro: "Escuro",
      contraste: "Contraste", contraste_suave: "Suave (menos brilho)", contraste_normal: "Normal", contraste_alto: "Alto",
      fuente: "Letra", fuente_atk: "Legível (Atkinson)", fuente_dis: "Para dislexia (OpenDyslexic)", fuente_sis: "Do sistema",
      tamano: "Tamanho do texto", interlinea: "Espaço entre linhas", interlinea_normal: "Normal", interlinea_amplia: "Amplo",
      enfoque: "Modo foco", enfoque_ayuda: "Esconde o menu e deixa só o que você está fazendo.", enfoque_activo: "Modo foco ativo", enfoque_salir: "Sair do modo foco",
      idioma: "Idioma", atajos: "Atalhos de teclado",
      atajos_lista: "Alt+D letra para dislexia · Alt+F modo foco · Alt+C contraste · Alt+T modo escuro · Alt++ e Alt+− tamanho do texto",
      accesibilidad: "Leitura e visualização", datos: "Seus dados", modos: "Modos rápidos", modos_ayuda: "Cada modo ajusta várias opções de uma vez. Você pode combiná-los e mudar qualquer opção depois.", modo_tdah: "TDAH", modo_tdah_d: "Modo foco e cores suaves.", modo_dislexia: "Dislexia", modo_dislexia_d: "Letra para dislexia, texto maior e mais espaço entre linhas.", modo_tea: "TEA", modo_tea_d: "Cores suaves, sem sombras nem brilho, mais espaço entre linhas.", modo_visual: "Baixa visão", modo_visual_d: "Contraste alto, texto grande e foco do teclado bem visível.",
      privacidad: "Privacidade", privacidad_ver: "Como seus dados são cuidados",
      priv: [
        "<b>Tudo fica salvo neste aparelho.</b> Não há contas, senhas nem servidores que recebam o que você escreve ou as fotos que adiciona.",
        "<b>Ninguém mais vê,</b> nem mesmo quem fez o app. Também não há anúncios, cookies de rastreamento nem estatísticas de uso.",
        "<b>As fotos são reduzidas e perdem seus dados ocultos</b> (por exemplo, o local onde foram tiradas) antes de serem salvas.",
        "<b>Se você apagar os dados do navegador ou trocar de aparelho, o que salvou se perde.</b> Baixe uma cópia de segurança de vez em quando.",
        "<b>Uma cópia de segurança contém tudo:</b> se você compartilhá-la, compartilha suas notas e fotos.",
        "<b>Em um aparelho compartilhado,</b> quem usar o mesmo navegador pode ver seus dados. Você pode apagá-los ao terminar.",
        "<b>Ao abrir o app pela internet,</b> o site que o hospeda (GitHub) registra dados técnicos da visita, como o endereço IP, como qualquer página. Depois da primeira visita, o app funciona sem conexão.",
        "<b>Se você anotar dados de outras pessoas</b> (por exemplo, nomes ou telefones de clientes), cuide deles como dos seus: anote só o necessário e apague quando não servir mais."
      ],
      licencia: "Licença", licencia_txt: "Conteúdo e código sob a licença Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 (CC BY-NC-SA 4.0): você pode usar, copiar e adaptar sem fins comerciais, citando a fonte e compartilhando com a mesma licença. As fontes tipográficas têm licença SIL OFL.",
      copia: "Cópia de segurança", copia_bajar: "Baixar cópia", copia_subir: "Recuperar de um arquivo",
      copia_ayuda: "Um arquivo .json com tudo o que você salvou neste app.",
      copia_ok: "Cópia baixada.", copia_cargada: "Dados recuperados.", copia_mala: "Esse arquivo não é uma cópia deste app.",
      copia_confirmar: "Isto substitui o que você tem agora pelo conteúdo do arquivo. Continuar?",
      borrar_todo: "Apagar todos os meus dados", borrar_confirmar: "Seus projetos, notas, fotos e preferências deste app neste aparelho serão apagados. Não dá para desfazer. Continuar?",
      borrado: "Dados apagados.",
      sin_red: "Sem conexão: tudo continua funcionando.", guardado: "Salvo",
      bienvenida_titulo: "Boas-vindas", bienvenida_empezar: "Começar",
      bienvenida_acc: "Você pode ajustar o app do seu jeito, quando quiser, pelo botão de ajustes:",
      bienvenida_items: ["Modo claro ou escuro, e contraste suave ou alto.", "Letra para dislexia, texto maior e mais espaço entre linhas.",
        "Modo foco, para ver só o que você está fazendo.", "Sem animações nem sons. Mudanças importantes sempre pedem confirmação."],
      bienvenida_priv: "O que você salvar fica só neste aparelho.",
      otras_apps: "Outros apps da oficina", hecho_por: "Feito com carinho para a oficina. Livre para quem quiser usar.",
      instalar: "Para usar sem internet: abra o menu do navegador e escolha “Adicionar à tela inicial” ou “Instalar”.",
      foto_error: "Não foi possível ler a imagem.", vacio: "Ainda não há nada aqui.", buscar: "Buscar"
    }
  };

  /* ---------- Estado ---------- */
  let APP = null, lang = "es", prefs = null, cache = {}, dbp = null;
  const PREFS_BASE = { tema: "auto", contraste: "normal", fuente: "atk", escala: 1, interlinea: "normal", enfoque: false, calma: false, foco: false, modos: [], lang: null, bienvenida: false };
  /* Modos rápidos: cada uno fija varias preferencias */
  const MODOS = {
    tdah: { enfoque: true, contraste: "suave" },
    dislexia: { fuente: "dis", escala: 1.15, interlinea: "amplia" },
    tea: { contraste: "suave", interlinea: "amplia", calma: true },
    visual: { contraste: "alto", escala: 1.3, interlinea: "amplia", foco: true }
  };
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function t(clave, vars) {
    const busca = l => (APP && APP.textos && APP.textos[l] && APP.textos[l][clave] != null) ? APP.textos[l][clave] : (TK[l] && TK[l][clave] != null ? TK[l][clave] : null);
    let s = busca(lang); if (s == null) s = busca("es"); if (s == null) return clave;
    if (vars && typeof s === "string") s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
    return s;
  }
  /* Texto de contenido: {es,en,pt} o cadena */
  function L(o) { if (o == null) return ""; if (typeof o !== "object" || Array.isArray(o)) return o; return o[lang] != null ? o[lang] : (o.es != null ? o.es : ""); }

  function detectarIdioma() {
    const n = (navigator.language || "es").toLowerCase();
    if (n.startsWith("pt")) return "pt"; if (n.startsWith("en")) return "en"; return "es";
  }

  /* ---------- Guardado (IndexedDB con respaldo en localStorage) ---------- */
  function abrirDB() {
    if (dbp) return dbp;
    dbp = new Promise(res => {
      try {
        const r = indexedDB.open("taller-apps", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("kv");
        r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
    return dbp;
  }
  const clave = k => APP.id + ":" + k;
  async function cargarTodo() {
    const db = await abrirDB(); cache = {};
    const pref = APP.id + ":";
    if (db) {
      await new Promise(res => {
        const tx = db.transaction("kv", "readonly"), st = tx.objectStore("kv"), rq = st.openCursor();
        rq.onsuccess = () => { const c = rq.result; if (c) { if (String(c.key).startsWith(pref)) cache[String(c.key).slice(pref.length)] = c.value; c.continue(); } else res(); };
        rq.onerror = () => res();
      });
    } else {
      for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(pref)) try { cache[k.slice(pref.length)] = JSON.parse(localStorage.getItem(k)); } catch (e) {} }
    }
  }
  const get = (k, def) => (k in cache ? cache[k] : (typeof def === "function" ? def() : def));
  let avisoGuardado = null;
  async function set(k, v) {
    cache[k] = v;
    const db = await abrirDB();
    if (db) {
      await new Promise(res => { const tx = db.transaction("kv", "readwrite"); tx.objectStore("kv").put(v, clave(k)); tx.oncomplete = res; tx.onerror = () => { console.warn(tx.error); res(); }; });
    } else { try { localStorage.setItem(clave(k), JSON.stringify(v)); } catch (e) { toast("⚠ " + e.message); } }
    const el = $("#k-estado"); if (el) { el.textContent = "✓ " + t("guardado"); clearTimeout(avisoGuardado); avisoGuardado = setTimeout(() => { el.textContent = navigator.onLine ? "" : t("sin_red"); }, 2500); }
  }
  async function borrarTodo() {
    const db = await abrirDB();
    if (db) {
      await new Promise(res => {
        const tx = db.transaction("kv", "readwrite"), st = tx.objectStore("kv"), rq = st.openCursor();
        rq.onsuccess = () => { const c = rq.result; if (c) { if (String(c.key).startsWith(APP.id + ":")) c.delete(); c.continue(); } };
        tx.oncomplete = res; tx.onerror = res;
      });
    }
    Object.keys(localStorage).filter(k => k.startsWith(APP.id + ":")).forEach(k => localStorage.removeItem(k));
    cache = {};
  }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  /* ---------- Preferencias ---------- */
  function cargarPrefs() {
    try { prefs = Object.assign({}, PREFS_BASE, JSON.parse(localStorage.getItem("taller-apps:prefs") || "{}")); } catch (e) { prefs = Object.assign({}, PREFS_BASE); }
    // la bienvenida se recuerda por app
    prefs.bienvenida = localStorage.getItem(APP.id + ":bienvenida") === "1";
  }
  function guardarPrefs() {
    const copia = Object.assign({}, prefs); delete copia.bienvenida;
    localStorage.setItem("taller-apps:prefs", JSON.stringify(copia)); // compartidas entre apps del taller
  }
  const mqOscuro = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function aplicarPrefs() {
    const h = document.documentElement;
    const oscuro = prefs.tema === "oscuro" || (prefs.tema === "auto" && mqOscuro && mqOscuro.matches);
    h.dataset.tema = oscuro ? "oscuro" : "claro";
    h.dataset.contraste = prefs.contraste;
    h.dataset.fuente = prefs.fuente === "dis" ? "dislexia" : prefs.fuente === "sis" ? "sistema" : "atk";
    h.dataset.interlinea = prefs.interlinea;
    h.dataset.enfoque = prefs.enfoque ? "si" : "no";
    h.dataset.calma = prefs.calma ? "si" : "no";
    h.dataset.foco = prefs.foco ? "si" : "no";
    h.style.setProperty("--escala", prefs.escala);
    lang = prefs.lang && IDIOMAS.includes(prefs.lang) ? prefs.lang : detectarIdioma();
    h.lang = LANG_HTML[lang];
    if (APP && APP.acento) {
      const a = APP.acento[oscuro ? "oscuro" : "claro"];
      if (a && prefs.contraste !== "alto") { h.style.setProperty("--acento", a[0]); h.style.setProperty("--acento-tinta", a[1]); h.style.setProperty("--acento-claro", a[2]); }
      else { h.style.removeProperty("--acento"); h.style.removeProperty("--acento-tinta"); h.style.removeProperty("--acento-claro"); }
    }
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = getComputedStyle(h).getPropertyValue("--papel").trim();
  }
  if (mqOscuro && mqOscuro.addEventListener) mqOscuro.addEventListener("change", () => { if (prefs && prefs.tema === "auto") { aplicarPrefs(); } });
  function cambiarPref(k, v, rehacer) {
    prefs[k] = v; guardarPrefs(); aplicarPrefs();
    if (rehacer) { pintarMarco(); render(); }
    else { const b = $("#k-btn-tema"); if (b) b.innerHTML = ic(document.documentElement.dataset.tema === "oscuro" ? "sol" : "luna"); actualizarAvisoEnfoque(); }
  }

  /* ---------- Avisos y diálogos ---------- */
  let tToast = null;
  function toast(msg) {
    let el = $(".k-toast"); if (!el) { el = document.createElement("div"); el.className = "k-toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false; clearTimeout(tToast); tToast = setTimeout(() => { el.hidden = true; }, 3200);
  }
  function dialogo({ titulo, html, botones, alAbrir, ancho }) {
    return new Promise(res => {
      const d = document.createElement("dialog"); d.className = "k-dlg"; if (ancho) d.style.width = ancho;
      d.setAttribute("aria-labelledby", "k-dlg-t");
      d.innerHTML = '<div class="k-dlg-cab"><h2 id="k-dlg-t">' + esc(titulo) + '</h2><button class="btn icono" data-x aria-label="' + esc(t("cerrar")) + '">' + ic("cerrar") + "</button></div>" +
        '<div class="k-dlg-cuerpo">' + html + "</div>" +
        (botones && botones.length ? '<div class="k-dlg-pie">' + botones.map((b, i) => '<button class="btn ' + (b.clase || "") + '" data-b="' + i + '">' + esc(b.texto) + "</button>").join("") + "</div>" : "");
      document.body.appendChild(d);
      let valor = null;
      d.addEventListener("click", e => {
        const b = e.target.closest("[data-b]"); if (b) { const bt = botones[+b.dataset.b]; valor = bt.valor !== undefined ? bt.valor : (bt.leer ? bt.leer(d) : +b.dataset.b); if (bt.validar && !bt.validar(d)) return; d.close(); }
        if (e.target.closest("[data-x]")) d.close();
      });
      d.addEventListener("close", () => { d.remove(); res(valor); });
      d.showModal(); if (alAbrir) alAbrir(d);
    });
  }
  const confirmar = (msg, { si, peligro } = {}) => dialogo({ titulo: "⚠", html: "<p>" + esc(msg) + "</p>",
    botones: [{ texto: t("cancelar"), valor: false }, { texto: si || t("aceptar"), valor: true, clase: peligro ? "peligro lleno" : "primario" }] }).then(v => v === true);

  /* ---------- Imágenes: reducir y quitar metadatos ---------- */
  function imagen(archivo, max) {
    max = max || 1200;
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(archivo), img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        res(c.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error(t("foto_error"))); };
      img.src = url;
    });
  }
  function descargar(nombre, contenido, tipo) {
    const b = contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo || "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = nombre; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function leerArchivo(acepta) {
    return new Promise(res => {
      const i = document.createElement("input"); i.type = "file"; if (acepta) i.accept = acepta;
      i.onchange = () => res(i.files && i.files[0] ? i.files[0] : null); i.click();
    });
  }

  /* ---------- Ajustes ---------- */
  function opciones(nombre, valores, actual) {
    return '<div class="k-opciones" role="radiogroup">' + valores.map(([v, txt]) =>
      '<button class="btn chico" role="radio" aria-checked="' + (String(actual) === String(v)) + '" aria-pressed="' + (String(actual) === String(v)) + '" data-pref="' + nombre + '" data-v="' + v + '">' + esc(txt) + "</button>").join("") + "</div>";
  }
  function alternarModo(m) {
    const activos = (prefs.modos || []).slice(), on = !activos.includes(m);
    const quedan = on ? activos.concat(m) : activos.filter(x => x !== m);
    if (on) Object.assign(prefs, MODOS[m]);
    else Object.keys(MODOS[m]).forEach(k => { const otro = quedan.find(x => k in MODOS[x]); prefs[k] = otro ? MODOS[otro][k] : PREFS_BASE[k]; });
    cambiarPref("modos", quedan, false);
  }
  const botonesModos = () => '<div class="k-modos">' + Object.keys(MODOS).map(m => '<button class="btn k-modo" data-modo="' + m + '" aria-pressed="' + (prefs.modos || []).includes(m) + '"><b>' + t("modo_" + m) + '</b><span class="peq">' + t("modo_" + m + "_d") + "</span></button>").join("") + "</div>";
  function htmlAjustes() {
    return '<fieldset class="k-grupo"><legend>' + t("modos") + '</legend><p class="peq suave">' + t("modos_ayuda") + "</p>" + botonesModos() + "</fieldset>" +
      '<fieldset class="k-grupo"><legend>' + t("accesibilidad") + "</legend>" +
      '<span class="etiqueta">' + t("tema") + "</span>" + opciones("tema", [["auto", t("tema_auto")], ["claro", t("tema_claro")], ["oscuro", t("tema_oscuro")]], prefs.tema) +
      '<span class="etiqueta">' + t("contraste") + "</span>" + opciones("contraste", [["suave", t("contraste_suave")], ["normal", t("contraste_normal")], ["alto", t("contraste_alto")]], prefs.contraste) +
      '<span class="etiqueta">' + t("fuente") + "</span>" + opciones("fuente", [["atk", t("fuente_atk")], ["dis", t("fuente_dis")], ["sis", t("fuente_sis")]], prefs.fuente) +
      '<span class="etiqueta">' + t("tamano") + "</span>" + opciones("escala", [[0.9, "A−"], [1, "A"], [1.15, "A+"], [1.3, "A++"], [1.5, "A+++"]], prefs.escala) +
      '<span class="etiqueta">' + t("interlinea") + "</span>" + opciones("interlinea", [["normal", t("interlinea_normal")], ["amplia", t("interlinea_amplia")]], prefs.interlinea) +
      '<label class="casilla"><input type="checkbox" data-pref-check="enfoque"' + (prefs.enfoque ? " checked" : "") + "><span><b>" + t("enfoque") + '</b><span class="ayuda">' + t("enfoque_ayuda") + "</span></span></label>" +
      "</fieldset>" +
      '<fieldset class="k-grupo"><legend>' + t("idioma") + "</legend>" + opciones("lang", IDIOMAS.map(l => [l, NOMBRE_IDIOMA[l]]), lang) + "</fieldset>" +
      '<fieldset class="k-grupo"><legend>' + t("datos") + "</legend>" +
      '<p class="peq suave">' + t("copia_ayuda") + "</p>" +
      '<div class="fila"><button class="btn" data-acc="bajar">' + ic("descargar") + t("copia_bajar") + '</button><button class="btn" data-acc="subir">' + ic("subir") + t("copia_subir") + "</button></div>" +
      '<p style="margin-top:.8rem"><button class="btn" data-acc="priv">' + ic("candado") + t("privacidad_ver") + "</button></p>" +
      '<p><button class="btn peligro" data-acc="borrar">' + ic("basura") + t("borrar_todo") + "</button></p></fieldset>" +
      '<p class="peq suave"><b>' + t("atajos") + ":</b> " + t("atajos_lista") + "</p>" +
      '<p class="peq suave">' + t("instalar") + "</p>" +
      '<p class="peq suave"><b>' + t("licencia") + ":</b> " + t("licencia_txt") + ' <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.' + (lang === "pt" ? "pt-br" : lang) + '" rel="license">CC BY-NC-SA 4.0</a></p>';
  }
  function abrirAjustes() {
    dialogo({ titulo: t("ajustes"), html: htmlAjustes(), alAbrir: d => {
      d.addEventListener("click", async e => {
        const mb = e.target.closest("[data-modo]");
        if (mb) {
          alternarModo(mb.dataset.modo); d.close(); abrirAjustes();
          return;
        }
        const b = e.target.closest("[data-pref]");
        if (b) {
          const k = b.dataset.pref; let v = b.dataset.v; if (k === "escala") v = parseFloat(v);
          cambiarPref(k, v, k === "lang");
          d.querySelectorAll('[data-pref="' + k + '"]').forEach(x => { const on = x === b; x.setAttribute("aria-pressed", on); x.setAttribute("aria-checked", on); });
          if (k === "lang") { d.close(); abrirAjustes(); }
          return;
        }
        const a = e.target.closest("[data-acc]"); if (!a) return;
        if (a.dataset.acc === "bajar") bajarCopia();
        if (a.dataset.acc === "subir") { d.close(); subirCopia(); }
        if (a.dataset.acc === "priv") { d.close(); verPrivacidad(); }
        if (a.dataset.acc === "borrar") { d.close(); if (await confirmar(t("borrar_confirmar"), { si: t("borrar_todo"), peligro: true })) { await borrarTodo(); localStorage.removeItem(APP.id + ":bienvenida"); toast(t("borrado")); if (APP.alBorrar) await APP.alBorrar(); location.hash = "#/"; render(); } }
      });
      d.addEventListener("change", e => { const c = e.target.closest("[data-pref-check]"); if (c) cambiarPref(c.dataset.prefCheck, c.checked, false); });
    } });
  }
  function verPrivacidad() {
    dialogo({ titulo: t("privacidad"), html: "<ul>" + t("priv").map(p => "<li style='margin:.5rem 0'>" + p + "</li>").join("") + "</ul>", botones: [{ texto: t("cerrar"), clase: "primario" }] });
  }
  function bajarCopia() {
    const fecha = new Date().toISOString().slice(0, 10);
    descargar(APP.id + "-copia-" + fecha + ".json", JSON.stringify({ app: APP.id, version: 1, fecha: new Date().toISOString(), datos: cache }, null, 1));
    toast(t("copia_ok"));
  }
  async function subirCopia() {
    const f = await leerArchivo(".json,application/json"); if (!f) return;
    let obj; try { obj = JSON.parse(await f.text()); } catch (e) { obj = null; }
    if (!obj || obj.app !== APP.id || typeof obj.datos !== "object") { toast(t("copia_mala")); return; }
    if (!(await confirmar(t("copia_confirmar")))) return;
    await borrarTodo(); for (const k of Object.keys(obj.datos)) await set(k, obj.datos[k]);
    toast(t("copia_cargada")); render();
  }

  /* ---------- Marco: cabecera, navegación, bienvenida ---------- */
  function actualizarAvisoEnfoque() {
    const a = $("#k-aviso-enfoque"); if (a) a.innerHTML = '<span>' + t("enfoque_activo") + '</span><button class="btn chico" id="k-salir-enfoque">' + t("enfoque_salir") + "</button>";
  }
  function pintarMarco() {
    document.title = L(APP.nombre);
    const cuerpo = document.body;
    cuerpo.innerHTML =
      '<a class="saltar" href="#k-main">' + t("saltar") + "</a>" +
      '<header class="k-cab"><div class="k-cab-fila">' +
      '<a class="k-marca" href="#/">' + APP.icono + "<span>" + esc(L(APP.nombre)) + "</span></a>" +
      '<span class="k-estado" id="k-estado" role="status" aria-live="polite"></span>' +
      '<button class="btn icono" id="k-btn-tema" aria-label="' + esc(t("tema")) + '">' + ic(document.documentElement.dataset.tema === "oscuro" ? "sol" : "luna") + "</button>" +
      '<button class="btn icono" id="k-btn-ajustes" aria-label="' + esc(t("ajustes")) + '">' + ic("ajustes") + "</button>" +
      "</div></header>" +
      '<div class="k-cuerpo"><nav class="k-nav" aria-label="' + esc(L(APP.nombre)) + '">' +
      APP.nav.map(n => '<a href="#/' + n.ruta + '" data-ruta="' + n.ruta + '">' + ic(n.icono) + "<span>" + esc(t(n.texto)) + "</span></a>").join("") +
      "</nav>" +
      '<main class="k-main" id="k-main" tabindex="-1"><div class="nota k-aviso-enfoque entre" id="k-aviso-enfoque"></div><div id="k-vista"></div></main></div>';
    actualizarAvisoEnfoque();
    $("#k-btn-ajustes").onclick = abrirAjustes;
    $("#k-btn-tema").onclick = () => cambiarPref("tema", document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro", false);
    cuerpo.addEventListener("click", e => { if (e.target.closest("#k-salir-enfoque")) cambiarPref("enfoque", false, false); });
    estadoRed();
  }
  function estadoRed() { const el = $("#k-estado"); if (el) el.textContent = navigator.onLine ? "" : t("sin_red"); }
  window.addEventListener("online", estadoRed); window.addEventListener("offline", estadoRed);

  function pintarBienvenida() {
    document.title = L(APP.nombre);
    const items = t("bienvenida_items").map(x => "<li>" + x + "</li>").join("");
    document.body.innerHTML = '<main class="k-bienvenida" id="k-main">' +
      '<div class="tarjeta"><div class="fila" style="gap:.7rem;margin-bottom:.6rem"><span style="width:48px;height:48px;color:var(--acento)">' + APP.icono + "</span><h1 style='margin:0'>" + esc(L(APP.nombre)) + "</h1></div>" +
      "<p><b>" + t("bienvenida_titulo") + ".</b> " + esc(L(APP.lema)) + "</p>" +
      (APP.dedicatoria ? '<p class="suave"><i>' + esc(L(APP.dedicatoria)) + "</i></p>" : "") +
      '<p class="peq suave">' + t("licencia") + ': <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.' + (lang === "pt" ? "pt-br" : lang) + '" rel="license">CC BY-NC-SA 4.0</a></p>' +
      "<p>" + t("bienvenida_acc") + "</p><ul>" + items + "</ul>" +
      '<p class="nota ok">' + ic("candado", 'style="width:20px;height:20px;vertical-align:-4px"') + " " + t("bienvenida_priv") + ' <button class="btn chico" id="k-b-priv">' + t("privacidad_ver") + "</button></p>" +
      '<span class="etiqueta">' + t("idioma") + "</span>" + opciones("lang", IDIOMAS.map(l => [l, NOMBRE_IDIOMA[l]]), lang) +
      '<span class="etiqueta" style="margin-top:1rem">' + t("modos") + "</span>" + botonesModos() +
      '<div class="fila" style="margin-top:1.2rem"><button class="btn primario" id="k-b-ok">' + t("bienvenida_empezar") + '</button><button class="btn" id="k-b-aj">' + ic("ajustes") + t("ajustes") + "</button></div>" +
      "</div></main>";
    document.body.onclick = e => {
      if (e.target.closest("dialog")) return;
      const mb = e.target.closest("[data-modo]"); if (mb) { alternarModo(mb.dataset.modo); pintarBienvenida(); const x = document.querySelector('[data-modo="' + mb.dataset.modo + '"]'); if (x) x.focus(); return; }
      const b = e.target.closest("[data-pref]"); if (b) { cambiarPref("lang", b.dataset.v, false); pintarBienvenida(); return; }
      if (e.target.closest("#k-b-priv")) verPrivacidad();
      if (e.target.closest("#k-b-aj")) abrirAjustes();
      if (e.target.closest("#k-b-ok")) { localStorage.setItem(APP.id + ":bienvenida", "1"); prefs.bienvenida = true; document.body.onclick = null; pintarMarco(); render(); }
    };
    $("#k-b-ok").focus();
  }

  /* ---------- Rutas ---------- */
  function ruta() { const h = (location.hash || "#/").replace(/^#\/?/, ""); const partes = h.split("/").filter(Boolean).map(decodeURIComponent); return { nombre: partes[0] || APP.nav[0].ruta, params: partes.slice(1) }; }
  let ultimaRuta = "";
  function render() {
    if (!prefs.bienvenida) { pintarBienvenida(); return; }
    if (!$("#k-vista")) pintarMarco();
    const r = ruta(), vista = APP.vistas[r.nombre] || APP.vistas[APP.nav[0].ruta];
    document.querySelectorAll(".k-nav a").forEach(a => {
      const activo = a.dataset.ruta === r.nombre || (APP.navPadre && APP.navPadre[r.nombre] === a.dataset.ruta);
      if (activo) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const cont = $("#k-vista");
    const salida = vista(...r.params);
    const html = typeof salida === "string" ? salida : salida.html;
    cont.innerHTML = html;
    if (salida && salida.montar) salida.montar(cont);
    const clave = location.hash;
    if (clave !== ultimaRuta) { window.scrollTo(0, 0); const h1 = cont.querySelector("h1"); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } ultimaRuta = clave; }
  }
  window.addEventListener("hashchange", () => { if (APP) render(); });

  /* ---------- Atajos ---------- */
  document.addEventListener("keydown", e => {
    if (!e.altKey || !APP || !prefs) return;
    const k = e.key.toLowerCase(), c = e.code;
    const orden = [0.9, 1, 1.15, 1.3, 1.5], i = orden.indexOf(prefs.escala);
    if (c === "KeyD") { cambiarPref("fuente", prefs.fuente === "dis" ? "atk" : "dis", false); }
    else if (c === "KeyF") { cambiarPref("enfoque", !prefs.enfoque, false); }
    else if (c === "KeyC") { cambiarPref("contraste", prefs.contraste === "alto" ? "normal" : "alto", false); }
    else if (c === "KeyT") { cambiarPref("tema", document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro", false); }
    else if (k === "+" || k === "=" || c === "NumpadAdd") { cambiarPref("escala", orden[Math.min(orden.length - 1, (i < 0 ? 1 : i) + 1)], false); }
    else if (k === "-" || c === "NumpadSubtract" || c === "Minus") { cambiarPref("escala", orden[Math.max(0, (i < 0 ? 1 : i) - 1)], false); }
    else return;
    e.preventDefault();
  });

  /* ---------- Arranque ---------- */
  async function iniciar(app) {
    APP = app; cargarPrefs(); aplicarPrefs();
    await cargarTodo();
    if (APP.alIniciar) await APP.alIniciar();
    render();
    if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register(APP.sw || "../sw.js").catch(() => {});
  }

  window.Kit = { iniciar, t, L, esc, ic, get, set, uid, toast, dialogo, confirmar, imagen, descargar, leerArchivo, render, abrirAjustes, verPrivacidad,
    get lang() { return lang; }, get prefs() { return prefs; }, idiomas: IDIOMAS };
})();
