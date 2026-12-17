/* CajaLibro Fácil · contenido (es-419 / en / pt-BR). Medidas en mm. */
(function () {
  const T = (es, en, pt) => ({ es, en, pt });

  /* Tipos de caja. Íconos: dibujos propios en SVG (trazo = currentColor) */
  const TIPOS = [
    { id: "estuche", nombre: T("Estuche (slipcase)", "Slipcase", "Estojo (luva)"),
      desc: T("Funda rígida abierta por un lado. El libro se desliza dentro y el lomo queda a la vista. Común en ediciones especiales y colecciones.", "A rigid sleeve open on one side. The book slides in with its spine showing. Common for special editions and collections.", "Capa rígida aberta de um lado. O livro desliza para dentro e a lombada fica à vista. Comum em edições especiais e coleções."),
      icono: '<path d="M10 14h34v40H10z"/><path d="M44 14l10-6v40l-10 6"/><path d="M10 14l10-6h34"/><path d="M15 20h6v28h-6z" opacity=".5"/>',
      dif: 2 },
    { id: "tapa", nombre: T("Caja con tapa separada", "Box with separate lid", "Caixa com tampa separada"),
      desc: T("Dos piezas: una base y una tapa que cubre parte o todo el cuerpo. Modelo estándar para guardar colecciones y proteger del polvo y la luz.", "Two pieces: a base and a lid that covers part or all of it. The standard model for storing collections and keeping out dust and light.", "Duas peças: uma base e uma tampa que cobre parte ou todo o corpo. Modelo padrão para guardar coleções e proteger da poeira e da luz."),
      icono: '<path d="M10 30h40v22H10z"/><path d="M50 30l6-5v22l-6 5"/><path d="M7 18h46v10H7z"/><path d="M53 18l6-5v10l-6 5"/><path d="M7 18l6-5h46"/>',
      dif: 2 },
    { id: "almeja", nombre: T("Caja almeja (clamshell)", "Clamshell box", "Caixa concha (clamshell)"),
      desc: T("Dos bandejas unidas por una cubierta con bisagra en el lomo. Cubre el libro por completo y al abrirse deja un lado libre para sacarlo sin dañar lomo ni tapas. Muy usada en conservación; ideal con materiales libres de ácido.", "Two trays joined by a case hinged at the spine. It encloses the book completely and opens flat so the book can be lifted out without harming spine or covers. Widely used in conservation; best with acid-free materials.", "Duas bandejas unidas por uma capa com charneira na lombada. Cobre o livro por completo e, ao abrir, deixa um lado livre para tirá-lo sem danificar lombada nem capas. Muito usada em conservação; ideal com materiais sem ácido."),
      icono: '<path d="M8 34h22v18H8z"/><path d="M34 34h22v18H34z"/><path d="M30 52h4"/><path d="M8 34l6-6h10l6 6"/><path d="M34 34l6-6h10l6 6"/><path d="M30 46h4" stroke-dasharray="2 2"/>',
      dif: 4 },
    { id: "abatible", nombre: T("Caja de conservación con tapa abatible", "Conservation box with hinged lid", "Caixa de conservação com tampa basculante"),
      desc: T("Parecida a la almeja pero más sencilla: una sola bandeja y una tapa unida por un lado. Buena para manuscritos, folletos o documentos de archivo.", "Similar to the clamshell but simpler: a single tray and a lid joined along one side. Good for manuscripts, pamphlets or archive documents.", "Parecida com a concha, porém mais simples: uma só bandeja e uma tampa presa por um lado. Boa para manuscritos, folhetos ou documentos de arquivo."),
      icono: '<path d="M10 36h40v16H10z"/><path d="M50 36l6-5v16l-6 5"/><path d="M10 36L22 12h40L50 36"/><path d="M50 36l12-24"/>',
      dif: 3 },
    { id: "storbox", nombre: T("Caja de archivo o mudanza (tipo storbox)", "Archive or moving box (storbox type)", "Caixa de arquivo ou mudança (tipo storbox)"),
      desc: T("De cartón corrugado kraft, resistente y con manillas. Para guardar varios libros de pie, idealmente en estantes. Se arma desde una sola plancha.", "Made of kraft corrugated board, sturdy and with handles. For storing several books upright, ideally on shelves. Built from a single sheet.", "De papelão ondulado kraft, resistente e com alças. Para guardar vários livros em pé, de preferência em estantes. Montada a partir de uma só chapa."),
      icono: '<path d="M8 22h38v32H8z"/><path d="M46 22l10-7v32l-10 7"/><path d="M8 22l10-7h38"/><path d="M20 30h14" stroke-width="5" stroke-linecap="round"/>',
      dif: 2 }
  ];

  /* Materiales de partida (precios vacíos: cada persona pone los suyos) */
  const MATERIALES = [
    { id: "gris2", nombre: T("Cartón gris (piedra) 2 mm", "Grey board 2 mm", "Papelão cinza (paraná) 2 mm"), espesor: 2, nota: T("En Chile: librerías de arte y distribuidoras de papel. Disponibilidad no verificada.", "", "") },
    { id: "gris3", nombre: T("Cartón gris 3 mm", "Grey board 3 mm", "Papelão cinza 3 mm"), espesor: 3, nota: T("", "", "") },
    { id: "conserv", nombre: T("Cartón de conservación libre de ácido 1,5 mm", "Acid-free conservation board 1.5 mm", "Papelão de conservação sem ácido 1,5 mm"), espesor: 1.5, nota: T("En Chile, pedir «cartón museo» o «libre de ácido» en tiendas de enmarcación. No verificado.", "", "") },
    { id: "pluma", nombre: T("Cartón pluma 5 mm", "Foam board 5 mm", "Papel pluma 5 mm"), espesor: 5, nota: T("", "", "") },
    { id: "balsa", nombre: T("Madera balsa 3 mm", "Balsa wood 3 mm", "Madeira balsa 3 mm"), espesor: 3, nota: T("", "", "") },
    { id: "corrugado", nombre: T("Cartón corrugado kraft 4 mm", "Kraft corrugated board 4 mm", "Papelão ondulado kraft 4 mm"), espesor: 4, nota: T("Se puede reciclar de cajas de embalaje en buen estado.", "", "") },
    { id: "kraft", nombre: T("Cartulina kraft 0,5 mm", "Kraft card 0.5 mm", "Cartolina kraft 0,5 mm"), espesor: 0.5, nota: T("Solo para cajas pequeñas o livianas.", "", "") }
  ];

  const PRESETS = [["A4", 297, 210, 20], ["A5", 210, 148, 15], ["Carta", 279, 216, 20], ["Oficio", 330, 216, 25], ["Cuarto", 250, 180, 25], ["Folio", 380, 260, 30], ["A6", 148, 105, 12]];
  const LAMINAS = [["100 × 70 cm", 1000, 700], ["70 × 50 cm", 700, 500], ["80 × 60 cm", 800, 600], ["A1 (84 × 59,4 cm)", 841, 594], ["A2", 594, 420]];
  const MONEDAS = ["CLP", "USD", "EUR", "BRL", "MXN", "ARS", "COP", "PEN", "UYU", "GBP"];

  /* Instrucciones por tipo */
  const PASOS = {
    estuche: [
      T("Corta todas las piezas con la fibra paralela al alto del libro y rotúlalas a lápiz.", "Cut all pieces with the grain parallel to the book’s height and label them in pencil.", "Corte todas as peças com a fibra paralela à altura do livro e identifique-as a lápis."),
      T("Pega la tira del fondo entre las tiras de cabeza y pie, formando una U. Usa la escuadra.", "Glue the back strip between the head and tail strips to form a U. Use the square.", "Cole a tira do fundo entre as tiras de cabeça e pé, formando um U. Use o esquadro."),
      T("Pega la U sobre una cara grande, alineada con tres bordes. Seca 20 min con peso.", "Glue the U onto one large side, flush with three edges. Dry 20 min under weight.", "Cole o U sobre uma face grande, alinhado com três bordas. Seque 20 min com peso."),
      T("Pega la segunda cara grande encima y deja secar con peso.", "Glue the second large side on top and let it dry under weight.", "Cole a segunda face grande por cima e deixe secar com peso."),
      T("Lija suavemente los bordes para igualarlos.", "Sand the edges lightly to even them.", "Lixe as bordas de leve para igualá-las."),
      T("Forra con papel o tela; deja 15 mm de vuelta hacia el interior en la boca.", "Cover with paper or cloth; leave a 15 mm turn-in at the opening.", "Forre com papel ou tecido; deixe 15 mm de virada para dentro na abertura."),
      T("Prueba con el libro: debe entrar sin forzar y no caerse al voltear el estuche.", "Test with the book: it should slide in without forcing and not fall out when turned over.", "Teste com o livro: deve entrar sem forçar e não cair ao virar o estojo.")],
    tapa: [
      T("Corta todas las piezas y rotúlalas (base y tapa por separado).", "Cut all pieces and label them (base and lid separately).", "Corte todas as peças e identifique-as (base e tampa separadas)."),
      T("Base: pega las paredes largas sobre el fondo y luego las cortas, cubriendo sus extremos.", "Base: glue the long walls onto the floor, then the short ones covering their ends.", "Base: cole as paredes longas sobre o fundo e depois as curtas, cobrindo as pontas."),
      T("Escuadra las esquinas y deja secar 20 min.", "Square the corners and let dry 20 min.", "Esquadre os cantos e deixe secar 20 min."),
      T("Tapa: ármala igual que la base con sus piezas.", "Lid: assemble it like the base with its own pieces.", "Tampa: monte igual à base com suas peças."),
      T("Antes de forrar, prueba que la tapa entre sobre la base. Si roza, lija.", "Before covering, check that the lid fits over the base. If it rubs, sand.", "Antes de forrar, teste se a tampa encaixa na base. Se raspar, lixe."),
      T("Forra base y tapa por separado, con 15 mm de vuelta hacia adentro.", "Cover base and lid separately, with a 15 mm turn-in.", "Forre base e tampa separadas, com 15 mm de virada para dentro."),
      T("Deja secar las piezas abiertas, sin encajarlas.", "Let the pieces dry apart, not fitted together.", "Deixe as peças secarem separadas, sem encaixar.")],
    almeja: [
      T("Corta todas las piezas y rotúlalas: bandeja interior, bandeja exterior, tapas y lomo.", "Cut all pieces and label them: inner tray, outer tray, boards and spine.", "Corte todas as peças e identifique-as: bandeja interna, bandeja externa, capas e lombada."),
      T("Bandeja interior: pega las paredes de cabeza y pie sobre el fondo 1 y luego la del frente.", "Inner tray: glue the head and tail walls onto floor 1, then the fore-edge wall.", "Bandeja interna: cole as paredes de cabeça e pé sobre o fundo 1 e depois a da frente."),
      T("Bandeja exterior: ármala igual sobre el fondo 2. Comprueba que la interior entra en ella.", "Outer tray: assemble it the same way on floor 2. Check that the inner tray fits inside it.", "Bandeja externa: monte do mesmo modo sobre o fundo 2. Confira se a interna cabe nela."),
      T("Forra ambas bandejas por dentro y por fuera.", "Cover both trays inside and out.", "Forre as duas bandejas por dentro e por fora."),
      T("Arma la cubierta: tapas y lomo sobre la tela, con la separación de bisagra indicada.", "Make the case: boards and spine on the cloth, with the joint gap shown.", "Monte a capa: capas e lombada sobre o tecido, com o espaço de charneira indicado."),
      T("Pega la bandeja exterior en una tapa y la interior en la otra, ambas contra el lomo.", "Glue the outer tray to one board and the inner tray to the other, both against the spine.", "Cole a bandeja externa em uma capa e a interna na outra, ambas contra a lombada."),
      T("Cierra la caja y déjala con peso 12 h.", "Close the box and leave it under weight for 12 h.", "Feche a caixa e deixe com peso por 12 h.")],
    abatible: [
      T("Corta todas las piezas y rotúlalas.", "Cut all pieces and label them.", "Corte todas as peças e identifique-as."),
      T("Arma la bandeja: paredes largas sobre el fondo, luego las cortas.", "Assemble the tray: long walls on the floor, then the short ones.", "Monte a bandeja: paredes longas sobre o fundo, depois as curtas."),
      T("Forra la bandeja por dentro y por fuera.", "Cover the tray inside and out.", "Forre a bandeja por dentro e por fora."),
      T("Arma la cubierta (base, lomo y tapa) sobre la tela con las separaciones indicadas.", "Make the case (base, spine and lid) on the cloth with the gaps shown.", "Monte a capa (base, lombada e tampa) sobre o tecido com os espaços indicados."),
      T("Pega la bandeja sobre la base de la cubierta, contra el lomo.", "Glue the tray onto the case base, against the spine.", "Cole a bandeja sobre a base da capa, contra a lombada."),
      T("Pega papel de guarda en el interior de la tapa.", "Paste an endpaper inside the lid.", "Cole papel de guarda no interior da tampa."),
      T("Deja la caja cerrada bajo peso 12 h.", "Leave the box closed under weight for 12 h.", "Deixe a caixa fechada sob peso por 12 h.")],
    storbox: [
      T("Marca la plancha según el diagrama: cuatro paneles y la pestaña de pegado.", "Mark the sheet following the diagram: four panels and the glue flap.", "Marque a chapa conforme o diagrama: quatro painéis e a aba de colagem."),
      T("Marca los dobleces con regla y plegadera por el lado interior.", "Score the folds with a ruler and bone folder on the inside.", "Vinque as dobras com régua e dobradeira pelo lado de dentro."),
      T("Corta las ranuras entre solapas hasta la línea de doblez.", "Cut the slots between flaps up to the fold line.", "Corte as fendas entre as abas até a linha de dobra."),
      T("Corta las manillas en los paneles cortos, a 30 mm del borde superior.", "Cut the handles in the short panels, 30 mm from the top edge.", "Corte as alças nos painéis curtos, a 30 mm da borda superior."),
      T("Pega o engrapa la pestaña al último panel.", "Glue or staple the flap to the last panel.", "Cole ou grampeie a aba no último painel."),
      T("Cierra el fondo: primero las solapas cortas, luego las largas; refuerza con cinta kraft.", "Close the bottom: short flaps first, then long ones; reinforce with kraft tape.", "Feche o fundo: primeiro as abas curtas, depois as longas; reforce com fita kraft.")]
  };

  const CONSEJOS = [
    T("Mide el libro en tres puntos y usa la medida mayor. Un error de 1–2 mm se nota al cerrar.", "Measure the book at three points and use the largest. A 1–2 mm error shows when closing.", "Meça o livro em três pontos e use a maior medida. Um erro de 1–2 mm aparece ao fechar."),
    T("Mide el grosor real de tu cartón con pie de metro: puede variar ±0,2–0,3 mm.", "Measure your board’s real thickness with a caliper: it can vary ±0.2–0.3 mm.", "Meça a espessura real do papelão com paquímetro: pode variar ±0,2–0,3 mm."),
    T("Corta con regla metálica y varias pasadas suaves, no una fuerte.", "Cut with a metal ruler and several light passes, not one hard one.", "Corte com régua metálica e várias passadas leves, não uma forte."),
    T("Cola PVA en capa fina y pareja; quita el aire con plegadera desde el centro.", "Thin, even PVA; push out air with a bone folder from the centre.", "Cola PVA em camada fina e uniforme; tire o ar com a dobradeira a partir do centro."),
    T("Deja secar con peso y entre cartones secantes para que no se combe.", "Dry under weight between blotters so it does not warp.", "Deixe secar com peso e entre mata-borrões para não empenar."),
    T("Forra primero un lado y luego el contrario: así el cartón queda equilibrado.", "Cover one side and then the opposite one: this keeps the board balanced.", "Forre primeiro um lado e depois o oposto: assim o papelão fica equilibrado.")
  ];
  const CHECKLIST = [
    T("Medí el libro en tres puntos (alto, ancho, grosor).", "I measured the book at three points (height, width, thickness).", "Medi o livro em três pontos (altura, largura, espessura)."),
    T("Medí el grosor real del cartón.", "I measured the board’s real thickness.", "Medi a espessura real do papelão."),
    T("Revisé la dirección de la fibra del cartón y del forro.", "I checked the grain of board and covering.", "Conferi a direção da fibra do papelão e do forro."),
    T("Tengo regla metálica, escuadra y cúter con hoja nueva.", "I have a metal ruler, square and a knife with a new blade.", "Tenho régua metálica, esquadro e estilete com lâmina nova."),
    T("Tengo cola PVA, pincel y plegadera.", "I have PVA glue, brush and bone folder.", "Tenho cola PVA, pincel e dobradeira."),
    T("Tengo peso o prensa para el secado.", "I have weights or a press for drying.", "Tenho peso ou prensa para a secagem."),
    T("El lugar está seco (humedad entre 40 y 60 %).", "The room is dry (humidity 40–60 %).", "O local está seco (umidade entre 40 e 60 %)."),
    T("Imprimí o anoté la lista de cortes.", "I printed or wrote down the cut list.", "Imprimi ou anotei a lista de cortes.")
  ];
  const ALERTAS = [
    T("Con humedad sobre 60 % la cola tarda más y el cartón se comba: espera un día seco o seca con peso más tiempo.", "Above 60 % humidity glue dries slowly and board warps: wait for a dry day or dry longer under weight.", "Com umidade acima de 60 % a cola demora e o papelão empena: espere um dia seco ou seque mais tempo com peso."),
    T("Con frío (bajo 15 °C) la cola PVA puede no pegar bien.", "In the cold (below 15 °C) PVA glue may not bond well.", "No frio (abaixo de 15 °C) a cola PVA pode não colar bem."),
    T("Orden de armado: primero las paredes, luego el forro, al final la cubierta.", "Assembly order: walls first, then covering, case last.", "Ordem de montagem: primeiro as paredes, depois o forro, por fim a capa.")
  ];

  window.DATOS = { T, TIPOS, MATERIALES, PRESETS, LAMINAS, MONEDAS, PASOS, CONSEJOS, CHECKLIST, ALERTAS };
})();
