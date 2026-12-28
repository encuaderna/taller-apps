/* Ruta Textil: módulos y sesiones (contenido genérico, sin datos personales).
   Textos en {es, en, pt}. Los recursos personales (cursos, tableros, libros) se cargan desde un archivo privado. */
(function () {
  "use strict";
  const T = (es, en, pt) => ({ es, en, pt });
  const LIBRE = T("Libre", "Free", "Livre");
  const PROY = T("Proyectos en curso o repetir", "Ongoing projects or repeat", "Projetos em andamento ou repetir");
  const MENOS = T("Repetir lo que menos domines", "Repeat what you master least", "Repetir o que você domina menos");
  const S = (tec, sab, dom, rat) => ({ tec, sab, dom, rat });
  const CIERRE = T("Cierre", "Closing", "Fechamento");

  const MODULOS = [
    { id: "FUN", color: "#CDE2FB", n: T("Fundamentos", "Foundations", "Fundamentos"),
      tec: T("Encuadernación, telar, crochet, bordado, color", "Bookbinding, loom, crochet, embroidery, colour", "Encadernação, tear, crochê, bordado, cor"),
      req: [], cierre: T("Muestra de telar bordada montada en una tapa", "Embroidered loom sample mounted on a cover", "Amostra de tear bordada montada numa capa"),
      sigue: ["TCL", "BOL1", "PAP", "TIN", "TEL1"],
      ses: [
        S(T("Encuadernación", "Bookbinding", "Encadernação"), T("Encuadernar el cuaderno de voz (A5, con páginas para fotos)", "Bind your voice notebook (A5, with pages for photos)", "Encadernar o caderno de voz (A5, com páginas para fotos)"),
          T("Armar la plantilla de registro: foto, fecha, materiales y una línea", "Make the log template: photo, date, materials and one line", "Montar o modelo de registro: foto, data, materiais e uma linha"),
          T("Crochet: cadeneta, punto bajo y punto alto", "Crochet: chain, single crochet and double crochet (US)", "Crochê: correntinha, ponto baixo e ponto alto")),
        S(T("Telar", "Loom", "Tear"), T("Montar la urdimbre", "Warp the loom", "Montar a urdidura"), T("Muestra de tejido plano", "Plain weave sample", "Amostra de tecido plano"), T("Crochet: repetir los puntos base", "Crochet: repeat the basic stitches", "Crochê: repetir os pontos básicos")),
        S(T("Crochet", "Crochet", "Crochê"), T("Leer sobre puntos nuevos en tu libro o curso de crochet", "Read about new stitches in your crochet book or course", "Ler sobre pontos novos no seu livro ou curso de crochê"),
          T("Muestras de 4 o 5 puntos nuevos", "Swatches of 4 or 5 new stitches", "Amostras de 4 ou 5 pontos novos"), T("Telar: hileras de tejido plano", "Loom: rows of plain weave", "Tear: carreiras de tecido plano")),
        S(T("Bordado", "Embroidery", "Bordado"), T("Muestrario de 5 puntadas de línea", "Sampler of 5 line stitches", "Mostruário de 5 pontos de linha"), T("Bordar sobre la muestra de telar", "Embroider on the loom sample", "Bordar sobre a amostra de tear"), T("Crochet: repetir los puntos nuevos", "Crochet: repeat the new stitches", "Crochê: repetir os pontos novos")),
        S(T("Bordado", "Embroidery", "Bordado"), T("5 puntadas de relleno; bordado sobre papel", "5 filling stitches; embroidery on paper", "5 pontos de preenchimento; bordado sobre papel"),
          T("Bordar una página del cuaderno de voz. Si tienes una máquina de coser pequeña, pruébala sobre papel", "Embroider a page of the voice notebook. If you have a small sewing machine, try it on paper", "Bordar uma página do caderno de voz. Se tiver uma máquina de costura pequena, teste no papel"),
          T("Bordado: repetir las 10 puntadas", "Embroidery: repeat the 10 stitches", "Bordado: repetir os 10 pontos")),
        S(T("Color", "Colour", "Cor"), T("Ejercicios de interacción del color con papel (2 o 3)", "Colour interaction exercises with paper (2 or 3)", "Exercícios de interação da cor com papel (2 ou 3)"),
          T("Definir una paleta para las próximas piezas", "Choose a palette for the next pieces", "Definir uma paleta para as próximas peças"), T("Bordado: repetir las puntadas", "Embroidery: repeat the stitches", "Bordado: repetir os pontos")),
        S(CIERRE, T("Montar la muestra de telar bordada en una tapa, con la paleta", "Mount the embroidered loom sample on a cover, using the palette", "Montar a amostra de tear bordada numa capa, com a paleta"),
          T("Encuadernar la tapa en un cuaderno; foto y nota. Máquina: coser la tela de la tapa", "Bind the cover into a notebook; photo and note. Machine: sew the cover fabric", "Encadernar a capa num caderno; foto e nota. Máquina: costurar o tecido da capa"), LIBRE)
      ] },
    { id: "BOL1", color: "#CAEAC7", n: T("Bolillo 1", "Bobbin lace 1", "Renda de bilros 1"), tec: T("Encaje de bolillos", "Bobbin lace", "Renda de bilros"),
      req: ["FUN"], cierre: T("Primer marcapáginas", "First bookmark", "Primeiro marcador de página"), sigue: ["BOL2"],
      ses: [S(T("Bolillo", "Bobbin lace", "Bilros"), T("Preparar bolillos y almohadilla; leer el inicio del libro", "Prepare bobbins and pillow; read the start of the book", "Preparar bilros e almofada; ler o início do livro"), T("Primer marcapáginas", "First bookmark", "Primeiro marcador de página"), LIBRE)] },
    { id: "TCL", color: "#F7D8CB", n: T("Telar y crochet libre", "Loom and freeform crochet", "Tear e crochê livre"), tec: T("Telar de marco, crochet libre, bordado", "Frame loom, freeform crochet, embroidery", "Tear de moldura, crochê livre, bordado"),
      req: ["FUN"], cierre: T("Tapiz y scrumbles montados en tapa o caja", "Tapestry and scrumbles mounted on a cover or box", "Tapeçaria e scrumbles montados em capa ou caixa"), sigue: ["FIE", "MIX", "TEL2", "TEL4"],
      ses: [
        S(T("Telar", "Loom", "Tear"), T("Tafetán, soumak y cambio de color", "Tabby, soumak and colour change", "Tafetá, soumak e troca de cor"), T("Terminar y rematar la muestra", "Finish and secure the sample", "Terminar e arrematar a amostra"), T("Crochet libre: un parche por rato", "Freeform crochet: one patch each time", "Crochê livre: um retalho por vez")),
        S(T("Telar", "Loom", "Tear"), T("Ganchos y rya", "Hooks and rya knots", "Ganchos e rya"), T("Tapiz de 15 × 15 cm", "15 × 15 cm tapestry", "Tapeçaria de 15 × 15 cm"), T("Crochet libre: un parche por rato", "Freeform crochet: one patch each time", "Crochê livre: um retalho por vez")),
        S(T("Crochet libre", "Freeform crochet", "Crochê livre"), T("Diseño y scrumbling", "Design and scrumbling", "Desenho e scrumbling"), T("3 scrumbles de 10 cm con puntos de relieve", "3 scrumbles of 10 cm with raised stitches", "3 scrumbles de 10 cm com pontos em relevo"), T("Bordado: repetir las puntadas", "Embroidery: repeat the stitches", "Bordado: repetir os pontos")),
        S(T("Bordado y tejido", "Embroidery and weaving", "Bordado e tecelagem"), T("Combinar bordado y tejido", "Combine embroidery and weaving", "Combinar bordado e tecelagem"), T("Bordar sobre el tapiz o sobre los scrumbles", "Embroider on the tapestry or the scrumbles", "Bordar sobre a tapeçaria ou os scrumbles"), T("Parches de crochet", "Crochet patches", "Retalhos de crochê")),
        S(CIERRE, T("Montar el tapiz y los scrumbles en una tapa o caja", "Mount the tapestry and scrumbles on a cover or box", "Montar a tapeçaria e os scrumbles numa capa ou caixa"), T("Terminar; foto y nota. Máquina: coser un forro o funda para la pieza", "Finish; photo and note. Machine: sew a lining or sleeve for the piece", "Terminar; foto e nota. Máquina: costurar um forro ou capa para a peça"), LIBRE)
      ] },
    { id: "FIE", color: "#F9DCA4", n: T("Fieltro", "Felt", "Feltro"), tec: T("Fieltro húmedo y con aguja, bordado", "Wet and needle felting, embroidery", "Feltragem molhada e com agulha, bordado"),
      req: ["FUN"], cierre: T("Fieltro bordado como forro o tapa", "Embroidered felt as a lining or cover", "Feltro bordado como forro ou capa"), sigue: ["MIX", "TIN"],
      ses: [
        S(T("Fieltro", "Felt", "Feltro"), T("Fieltro húmedo plano, al aire libre", "Flat wet felting, outdoors", "Feltragem molhada plana, ao ar livre"), T("Repetir con otro color o grosor", "Repeat with another colour or thickness", "Repetir com outra cor ou espessura"), MENOS),
        S(T("Fieltro", "Felt", "Feltro"), T("Fieltro con aguja sobre base", "Needle felting on a base", "Feltragem com agulha sobre base"), T("Fieltro con inclusiones", "Felt with inclusions", "Feltro com inclusões"), T("Fieltro con aguja: detalles pequeños", "Needle felting: small details", "Feltro com agulha: detalhes pequenos")),
        S(CIERRE, T("Bordar sobre el fieltro", "Embroider on the felt", "Bordar sobre o feltro"), T("Montar el fieltro como forro o tapa; foto y nota. Máquina: coser el forro de fieltro a la tapa", "Mount the felt as a lining or cover; photo and note. Machine: sew the felt lining to the cover", "Montar o feltro como forro ou capa; foto e nota. Máquina: costurar o forro de feltro na capa"), LIBRE)
      ] },
    { id: "BOL2", color: "#CAEAC7", n: T("Bolillo 2", "Bobbin lace 2", "Renda de bilros 2"), tec: T("Encaje de bolillos", "Bobbin lace", "Renda de bilros"),
      req: ["BOL1"], cierre: T("Segundo proyecto del libro", "Second project from the book", "Segundo projeto do livro"), sigue: [],
      ses: [S(T("Bolillo", "Bobbin lace", "Bilros"), T("Segundo proyecto del libro", "Second project from the book", "Segundo projeto do livro"), T("Continuar y terminar", "Continue and finish", "Continuar e terminar"), LIBRE)] },
    { id: "MIX", color: "#DFDBFD", n: T("Pieza mixta", "Mixed-media piece", "Peça mista"), tec: T("Diseño abstracto, telar, crochet, bordado", "Abstract design, loom, crochet, embroidery", "Desenho abstrato, tear, crochê, bordado"),
      req: ["FUN", "TCL"], cierre: T("Pieza mixta montada o encuadernada", "Mixed piece, mounted or bound", "Peça mista montada ou encadernada"), sigue: ["VOZ", "TIN", "FIB"],
      ses: [
        S(T("Diseño abstracto", "Abstract design", "Desenho abstrato"), T("Leer y hacer 3 bocetos", "Read and make 3 sketches", "Ler e fazer 3 esboços"), T("Elegir un boceto para la pieza mixta", "Choose a sketch for the mixed piece", "Escolher um esboço para a peça mista"), MENOS),
        S(T("Técnica mixta", "Mixed media", "Técnica mista"), T("Leer los primeros capítulos y planificar la pieza", "Read the first chapters and plan the piece", "Ler os primeiros capítulos e planejar a peça"), T("Preparar materiales y urdimbre", "Prepare materials and warp", "Preparar materiais e urdidura"), T("Parches de crochet para la pieza", "Crochet patches for the piece", "Retalhos de crochê para a peça")),
        S(T("Técnica mixta", "Mixed media", "Técnica mista"), T("Tejer la base en telar", "Weave the base on the loom", "Tecer a base no tear"), T("Continuar", "Continue", "Continuar"), T("Componentes en crochet", "Crochet components", "Componentes em crochê")),
        S(CIERRE, T("Integrar el crochet y bordar encima", "Join the crochet and embroider on top", "Integrar o crochê e bordar por cima"), T("Montar o encuadernar; foto y nota. Máquina: coser el montaje de la pieza mixta", "Mount or bind; photo and note. Machine: sew the mounting of the mixed piece", "Montar ou encadernar; foto e nota. Máquina: costurar a montagem da peça mista"), T("Terminaciones", "Finishing", "Acabamentos"))
      ] },
    { id: "TIN", color: "#CFEDE6", n: T("Tinte y estampado", "Dyeing and printing", "Tingimento e estampa"), tec: T("Tinte natural, cianotipia, transferencia, sellos", "Natural dye, cyanotype, image transfer, stamps", "Tingimento natural, cianotipia, transferência, carimbos"),
      req: ["FUN"], cierre: T("Pieza con tela teñida, estampada y bordada", "Piece with dyed, printed and embroidered fabric", "Peça com tecido tingido, estampado e bordado"), sigue: ["MAR", "MIX", "PAP", "FIB"],
      ses: [
        S(T("Tinte", "Dyeing", "Tingimento"), T("Teñir 2 o 3 madejas con plantas o pigmentos naturales", "Dye 2 or 3 skeins with plants or natural pigments", "Tingir 2 ou 3 meadas com plantas ou pigmentos naturais"), T("Muestra de telar con la lana teñida", "Loom sample with the dyed yarn", "Amostra de tear com a lã tingida"), PROY),
        S(T("Cianotipia", "Cyanotype", "Cianotipia"), T("Cianotipo sobre tela de algodón", "Cyanotype on cotton fabric", "Cianótipo sobre tecido de algodão"), T("Bordar sobre el cianotipo", "Embroider on the cyanotype", "Bordar sobre o cianótipo"), PROY),
        S(T("Transferencia", "Image transfer", "Transferência"), T("Transferir una foto a tela", "Transfer a photo to fabric", "Transferir uma foto para tecido"), T("Fotobordado sobre la transferencia", "Photo embroidery on the transfer", "Fotobordado sobre a transferência"), PROY),
        S(T("Sellos", "Stamps", "Carimbos"), T("Tallar un sello simple", "Carve a simple stamp", "Entalhar um carimbo simples"), T("Estampar tela para un forro o una tapa", "Print fabric for a lining or a cover", "Estampar tecido para um forro ou uma capa"), PROY),
        S(CIERRE, T("Componer una pieza con tela teñida, estampada y bordada", "Compose a piece with dyed, printed and embroidered fabric", "Compor uma peça com tecido tingido, estampado e bordado"), T("Coser a máquina el montaje; foto y nota", "Machine-sew the mounting; photo and note", "Costurar a montagem à máquina; foto e nota"), PROY)
      ] },
    { id: "MAR", color: "#D9E4F0", n: T("Marmoleado", "Marbling", "Marmorizado"), tec: T("Marmoleado sobre papel y tela", "Marbling on paper and fabric", "Marmorizado sobre papel e tecido"),
      req: ["FUN"], cierre: T("Guardas o tela marmolada para una tapa", "Marbled endpapers or fabric for a cover", "Guardas ou tecido marmorizado para uma capa"), sigue: ["PAP", "TIN", "MIX"],
      ses: [
        S(T("Marmoleado", "Marbling", "Marmorizado"), T("Preparar el baño espeso y el mordiente; primeras muestras en papel, al aire libre", "Prepare the size bath and the mordant; first samples on paper, outdoors", "Preparar o banho espesso e o mordente; primeiras amostras em papel, ao ar livre"),
          T("Marmolar retazos de tela de algodón", "Marble scraps of cotton fabric", "Marmorizar retalhos de tecido de algodão"), PROY),
        S(CIERRE, T("Patrones con peine y punzón: piedra, ola y pavo real", "Patterns with comb and stylus: stone, wave and peacock", "Padrões com pente e estilete: pedra, onda e pavão"),
          T("Guardas para un cuaderno o tela para una tapa; foto y nota", "Endpapers for a notebook or fabric for a cover; photo and note", "Guardas para um caderno ou tecido para uma capa; foto e nota"), PROY)
      ] },
    { id: "FIB", color: "#FBDCC8", n: T("Fibras y materiales", "Fibres and materials", "Fibras e materiais"), tec: T("Crochet con alambre, upcycling, telas recuperadas", "Wire crochet, upcycling, reclaimed fabric", "Crochê com arame, upcycling, tecidos reaproveitados"),
      req: ["FUN"], cierre: T("Alambre, tela y crochet en una caja o tapa", "Wire, fabric and crochet in a box or cover", "Arame, tecido e crochê numa caixa ou capa"), sigue: ["MIX", "TEL1"],
      ses: [
        S(T("Crochet con alambre", "Wire crochet", "Crochê com arame"), T("Puntos base con alambre", "Basic stitches with wire", "Pontos básicos com arame"), T("Una pieza pequeña: joya o forma", "A small piece: jewellery or a shape", "Uma peça pequena: joia ou forma"), PROY),
        S(T("Upcycling", "Upcycling", "Upcycling"), T("Hacer hilo con tela o bolsas recicladas", "Make yarn from fabric or recycled bags", "Fazer fio com tecido ou sacolas recicladas"), T("Muestra de crochet con ese hilo", "Crochet swatch with that yarn", "Amostra de crochê com esse fio"), PROY),
        S(T("Telas recuperadas", "Reclaimed fabric", "Tecidos reaproveitados"), T("Joyería con retazos", "Jewellery from scraps", "Joias com retalhos"), T("Una pieza con retazos de tus muestras", "A piece made from scraps of your samples", "Uma peça com retalhos das suas amostras"), PROY),
        S(CIERRE, T("Montar alambre, tela y crochet en una caja o tapa", "Mount wire, fabric and crochet in a box or cover", "Montar arame, tecido e crochê numa caixa ou capa"), T("Terminar; foto y nota", "Finish; photo and note", "Terminar; foto e nota"), PROY)
      ] },
    { id: "PAP", color: "#E8E0D4", n: T("Papel y libro", "Paper and book", "Papel e livro"), tec: T("Papel artesanal, encuadernación sin pliegues", "Handmade paper, binding without folds", "Papel artesanal, encadernação sem dobras"),
      req: ["FUN"], cierre: T("Libro con fotos y muestras", "Book with photos and samples", "Livro com fotos e amostras"), sigue: ["TIN", "MAR", "BOL1", "VOZ"],
      ses: [
        S(T("Papel", "Paper", "Papel"), T("Hacer hojas con restos de lana y fibras", "Make sheets with leftover yarn and fibres", "Fazer folhas com restos de lã e fibras"), T("Bordar o coser a máquina sobre una hoja", "Embroider or machine-sew on a sheet", "Bordar ou costurar à máquina sobre uma folha"), PROY),
        S(T("Encuadernación", "Bookbinding", "Encadernação"), T("Encuadernar hojas sueltas sin pliegues", "Bind loose sheets without folds", "Encadernar folhas soltas sem dobras"), T("Libro con las fotos y muestras de tu camino", "Book with the photos and samples from your path", "Livro com as fotos e amostras da sua trilha"), PROY)
      ] },
    { id: "TEL1", color: "#E2EFD0", n: T("Cordonería y telares de punto", "Cord making and knitting looms", "Cordões e teares de tricô"), tec: T("Lucet, tricotín, telar de cordones, telares de punto", "Lucet, knitting spool, cord maker, knitting looms", "Lucet, tricotin, tear de cordões, teares de tricô"),
      req: ["FUN"], cierre: T("Cordones y muestras para el muestrario de telares", "Cords and samples for the loom sampler", "Cordões e amostras para o mostruário de teares"), sigue: ["TEL2", "FIB"],
      ses: [
        S(T("Cordonería", "Cord making", "Cordões"), T("Lucet: un cordón firme de 50 cm", "Lucet: a firm 50 cm cord", "Lucet: um cordão firme de 50 cm"), T("Tricotín (i-cord) y telar de cordones: un cordón para cerrar una caja o cuaderno", "Knitting spool (i-cord) and cord maker: a cord to close a box or notebook", "Tricotin (i-cord) e tear de cordões: um cordão para fechar uma caixa ou caderno"), T("Más cordón, en cualquiera de los tres", "More cord, on any of the three", "Mais cordão, em qualquer um dos três")),
        S(T("Telar de punto 1", "Knitting loom 1", "Tear de tricô 1"), T("Bastidor circular de clavijas: e-wrap y primeras vueltas", "Round knitting loom: e-wrap and first rounds", "Tear circular de pinos: e-wrap e primeiras voltas"), T("Un cuello o una funda tubular corta", "A cowl or a short tubular sleeve", "Uma gola ou uma capa tubular curta"), PROY),
        S(T("Telar de punto 2", "Knitting loom 2", "Tear de tricô 2"), T("Telar azteca o maya: muestra de doble faz", "Long (rake) loom: double-knit sample", "Tear longo (rastelo): amostra dupla face"), T("Telar lineal de clavijas gruesas: muestra con lana extragruesa", "Chunky blanket loom: sample with super bulky yarn", "Tear linear de pinos grossos: amostra com lã extragrossa"), T("Telar de calcetines: probar un puño", "Sock loom: try a cuff", "Tear de meias: testar um punho"))
      ] },
    { id: "TEL2", color: "#E2EFD0", n: T("Telares de clavos y pequeños", "Pin looms and small looms", "Teares de pinos e pequenos"), tec: T("Bastidores de clavos, triangular, circular, zurcir, mostacillas", "Pin looms, triangle, circular, darning, bead loom", "Teares de pinos, triangular, circular, cerzir, miçangas"),
      req: ["FUN"], cierre: T("Cuadrados, mandala y pulsera para el muestrario", "Squares, mandala and bracelet for the sampler", "Quadrados, mandala e pulseira para o mostruário"), sigue: ["TEL3", "MIX"],
      ses: [
        S(T("Clavos 1", "Pin loom 1", "Pinos 1"), T("Bastidor de clavos fijo: 2 cuadrados", "Fixed pin loom: 2 squares", "Tear de pinos fixo: 2 quadrados"), T("Bastidor regulable: un rectángulo; unir los cuadrados", "Adjustable pin loom: a rectangle; join the squares", "Tear regulável: um retângulo; unir os quadrados"), T("Más cuadrados", "More squares", "Mais quadrados")),
        S(T("Clavos 2", "Pin loom 2", "Pinos 2"), T("Bastidor triangular: un triángulo", "Triangle loom: a triangle", "Tear triangular: um triângulo"), T("Bastidor circular: una mandala", "Circular loom: a mandala", "Tear circular: uma mandala"), PROY),
        S(T("Telares pequeños", "Small looms", "Teares pequenos"), T("Mini telar de zurcir: zurcido visible en una prenda", "Mini darning loom: visible mending on a garment", "Mini tear de cerzir: cerzido visível numa peça"), T("Telar de mostacillas: una pulsera", "Bead loom: a bracelet", "Tear de miçangas: uma pulseira"), T("Más zurcidos o pulseras", "More mending or bracelets", "Mais cerzidos ou pulseiras"))
      ] },
    { id: "TEL3", color: "#E2EFD0", n: T("Telares de cintas", "Band looms", "Teares de fitas"), tec: T("Tarjetas, cintura, telar para cintas", "Tablet weaving, backstrap, band loom", "Cartões, cintura, tear de fitas"),
      req: ["FUN"], cierre: T("Cintas y marcapáginas para el muestrario", "Bands and bookmarks for the sampler", "Fitas e marcadores para o mostruário"), sigue: ["TEL4", "PAP"],
      ses: [
        S(T("Cintas 1", "Bands 1", "Fitas 1"), T("Telar de tarjetas: urdir 4 a 6 tarjetas y girar", "Tablet weaving: warp 4 to 6 cards and turn", "Tecelagem com cartões: urdir 4 a 6 cartões e girar"), T("Una cinta para marcapáginas", "A band for a bookmark", "Uma fita para marcador de página"), T("Avanzar la cinta", "Keep weaving the band", "Avançar a fita")),
        S(T("Cintas 2", "Bands 2", "Fitas 2"), T("Telar de cintura: montar y tejer una faja angosta", "Backstrap loom: set up and weave a narrow band", "Tear de cintura: montar e tecer uma faixa estreita"), T("Telar para cintas: una cinta con patrón", "Band loom: a patterned band", "Tear de fitas: uma fita com padrão"), T("Avanzar la cinta", "Keep weaving the band", "Avançar a fita"))
      ] },
    { id: "TEL4", color: "#E2EFD0", n: T("Peine rígido, verticales y muestrario", "Rigid heddle, upright looms and sampler", "Pente liço, teares verticais e mostruário"), tec: T("Telar de peine rígido, clavijas con urdimbre pasada, verticales", "Rigid heddle loom, peg loom, upright looms", "Tear de pente liço, tear de pinos com urdidura passada, verticais"),
      req: ["FUN"], cierre: T("Muestrario de todos los telares", "Sampler of all the looms", "Mostruário de todos os teares"), sigue: ["VOZ", "MIX"],
      ses: [
        S(T("Peine rígido", "Rigid heddle", "Pente liço"), T("Telar de peine rígido (telar María): urdido directo y tafetán", "Rigid heddle loom: direct warping and tabby", "Tear de pente liço: urdidura direta e tafetá"), T("Muestra para bufanda con cambio de color", "Scarf sample with a colour change", "Amostra de cachecol com troca de cor"), T("Telar de clavijas con urdimbre pasada: muestra gruesa", "Peg loom: a chunky sample", "Tear de pinos com urdidura passada: amostra grossa")),
        S(T("Verticales", "Upright looms", "Verticais"), T("Telar vertical de mesa: urdir y tejer una muestra de tapiz", "Tabletop tapestry loom: warp and weave a tapestry sample", "Tear vertical de mesa: urdir e tecer uma amostra de tapeçaria"), T("Telar de alto lizo: muestra con lizos", "High-warp loom: sample using heddles", "Tear de alto liço: amostra com liços"), PROY),
        S(CIERRE, T("Montar cordones, cintas y cuadrados en un muestrario (caja o cuaderno)", "Mount cords, bands and squares in a sampler (box or notebook)", "Montar cordões, fitas e quadrados num mostruário (caixa ou caderno)"), T("Terminar; foto y nota. Máquina: coser el muestrario si hace falta", "Finish; photo and note. Machine: sew the sampler if needed", "Terminar; foto e nota. Máquina: costurar o mostruário se precisar"), LIBRE)
      ] },
    { id: "VOZ", color: "#F9D4E2", n: T("Voz propia", "Your own voice", "Voz própria"), tec: T("Revisión del cuaderno de voz", "Reviewing the voice notebook", "Revisão do caderno de voz"),
      req: ["FUN"], cierre: T("Serie de 3 piezas en boceto", "A series of 3 pieces in sketch", "Série de 3 peças em esboço"), sigue: [],
      ses: [S(T("Voz propia", "Own voice", "Voz própria"), T("Revisar el cuaderno de voz; elegir 3 rasgos que se repiten", "Review the voice notebook; pick 3 traits that repeat", "Rever o caderno de voz; escolher 3 traços que se repetem"), T("Bocetos de una serie de 3 piezas; decidir el siguiente paso", "Sketch a series of 3 pieces; decide the next step", "Esboços de uma série de 3 peças; decidir o próximo passo"), LIBRE)] }
  ];

  const CAMINOS = [
    { n: T("Gradual", "Gradual", "Gradual"), ids: ["FUN", "BOL1", "TCL", "FIE", "BOL2", "MIX", "TIN", "MAR", "FIB", "PAP", "TEL1", "TEL2", "TEL3", "TEL4", "VOZ"] },
    { n: T("De los telares", "Looms first", "Dos teares"), ids: ["FUN", "TCL", "TEL1", "TEL2", "TEL3", "TEL4", "BOL1", "MIX", "VOZ"] },
    { n: T("Del libro", "The book", "Do livro"), ids: ["FUN", "PAP", "MAR", "TIN", "TCL", "TEL3", "MIX", "BOL1", "BOL2", "VOZ"] },
    { n: T("De la materia", "Materials", "Da matéria"), ids: ["FUN", "FIE", "TIN", "MAR", "FIB", "TCL", "MIX", "VOZ"] }
  ];

  window.DATOS = { MODULOS, CAMINOS };
})();
