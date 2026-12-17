/* Contenido de Encuadernación Artesanal (es-419 / en / pt-BR).
   Las reglas de cálculo siguen la especificación de la app original. Todas las medidas en mm. */
(function () {
  const T = (es, en, pt) => ({ es, en, pt });

  /* dif 1–5, horas aprox., herramientas = cantidad */
  const TECNICAS = [
    { id: "rustica", grupo: "basica", dif: 1, horas: 2, herr: 5, calc: "rustica", guarda: "cortesia",
      nombre: T("Rústica", "Paperback (soft cover)", "Brochura"),
      tipo: T("Tapa blanda, pegada o cosida", "Soft cover, glued or sewn", "Capa mole, colada ou costurada"),
      ideal: T("Cuadernos, fanzines y primeros libros", "Notebooks, zines and first books", "Cadernos, fanzines e primeiros livros"),
      desc: T("Una sola pieza de cartulina envuelve el bloque de hojas. Sin cartón ni cejas.", "A single piece of card wraps the text block. No board and no squares.", "Uma só peça de cartolina envolve o miolo. Sem papelão e sem seixas."),
      pasos: [
        ["Dobla los pliegos y ordénalos.", "Fold the signatures and put them in order.", "Dobre os cadernos e coloque-os em ordem.", 0],
        ["Marca y perfora las estaciones de costura con la plantilla.", "Mark and pierce the sewing stations using the template.", "Marque e fure as estações de costura com o gabarito.", 0],
        ["Cose los pliegos (o encola el lomo si es pegado).", "Sew the signatures (or glue the spine if perfect bound).", "Costure os cadernos (ou cole a lombada se for colado).", 0],
        ["Prensa el bloque.", "Press the block.", "Prense o miolo.", 20],
        ["Marca en la cartulina los dobleces del lomo y márcalos con la plegadera.", "Mark the spine folds on the card and score them with the bone folder.", "Marque na cartolina as dobras da lombada e vinque com a dobradeira.", 0],
        ["Encola el lomo y coloca la cubierta, centrada.", "Glue the spine and fit the cover, centred.", "Cole a lombada e coloque a capa, centralizada.", 0],
        ["Prensa y deja secar.", "Press and let dry.", "Prense e deixe secar.", 60],
        ["Refila el frente si hace falta.", "Trim the fore-edge if needed.", "Refile a frente se for preciso.", 0]],
      materiales: [
        T("Cartulina de 220–300 g/m² con la fibra paralela al lomo", "220–300 gsm card with the grain parallel to the spine", "Cartolina de 220–300 g/m² com a fibra paralela à lombada"),
        T("Papel de 80–120 g/m² para el interior", "80–120 gsm paper for the text block", "Papel de 80–120 g/m² para o miolo"),
        T("Hilo encerado de lino o algodón", "Waxed linen or cotton thread", "Linha encerada de linho ou algodão"),
        T("Cola PVA (vinílica) libre de ácido", "Acid-free PVA glue", "Cola PVA sem ácido"),
        T("Aguja de encuadernar, punzón, plegadera, regla metálica, cúter", "Binding needle, awl, bone folder, metal ruler, craft knife", "Agulha de encadernação, furador, dobradeira, régua metálica, estilete")],
      errores: [
        ["La cubierta se arruga en el lomo.", "The cover wrinkles at the spine.", "A capa enruga na lombada.", "La fibra de la cartulina va en sentido contrario. Corta con la fibra paralela al lomo.", "The card grain runs the wrong way. Cut with the grain parallel to the spine.", "A fibra da cartolina está no sentido contrário. Corte com a fibra paralela à lombada."],
        ["La cubierta no cierra o queda corta.", "The cover will not close or is short.", "A capa não fecha ou fica curta.", "El lomo medido era más delgado que el real. Mide el bloque prensado y cosido.", "The spine you measured was thinner than the real one. Measure the pressed, sewn block.", "A lombada medida era mais fina que a real. Meça o miolo prensado e costurado."],
        ["Las hojas se sueltan.", "Pages come loose.", "As folhas se soltam.", "Poca cola o lomo sin raspar. Raspa el lomo y aplica cola en capa fina dos veces.", "Too little glue or an unroughened spine. Roughen the spine and apply two thin coats.", "Pouca cola ou lombada sem raspar. Raspe a lombada e aplique duas camadas finas."]] },
    { id: "carton", grupo: "basica", dif: 3, horas: 6, herr: 9, calc: "carton", guarda: "doble",
      nombre: T("Cartoné", "Case binding (hardcover)", "Cartonado"),
      tipo: T("Tapa dura con cajo", "Hardcover with joint", "Capa dura com canal"),
      ideal: T("Libros de uso diario, álbumes, cuadernos durables", "Everyday books, albums, durable notebooks", "Livros de uso diário, álbuns, cadernos duráveis"),
      desc: T("El bloque cosido se une a una tapa de cartón forrada mediante las guardas. Es la técnica base de la encuadernación de tapa dura.", "The sewn block is attached to a covered board case through the endpapers. It is the basic hardcover technique.", "O miolo costurado se une a uma capa de papelão forrada por meio das guardas. É a técnica básica da capa dura."),
      pasos: [
        ["Dobla, ordena y cose los pliegos.", "Fold, order and sew the signatures.", "Dobre, ordene e costure os cadernos.", 0],
        ["Pega las guardas al primer y último pliego con una tira de cola de 3 mm.", "Tip the endpapers onto the first and last signatures with a 3 mm strip of glue.", "Cole as guardas no primeiro e último caderno com uma faixa de cola de 3 mm.", 0],
        ["Encola el lomo, coloca gasa (y cabezadas si quieres) y prensa.", "Glue the spine, add mull (and headbands if you like) and press.", "Cole a lombada, coloque a gaze (e cabeceados se quiser) e prense.", 30],
        ["Corta los cartones con la fibra paralela al lomo, según la calculadora.", "Cut the boards with the grain parallel to the spine, using the calculator.", "Corte os papelões com a fibra paralela à lombada, conforme a calculadora.", 0],
        ["Encola el forro y ubica tapas y lomo dejando la separación de la bisagra.", "Glue the covering material and place boards and spine leaving the joint gap.", "Cole o forro e posicione capas e lombada deixando o espaço da charneira.", 0],
        ["Corta las esquinas en diagonal dejando 1,5 veces el grosor del cartón y dobla las vueltas.", "Cut the corners on the diagonal leaving 1.5 × board thickness and turn in.", "Corte os cantos na diagonal deixando 1,5 vez a espessura do papelão e dobre as viradas.", 0],
        ["Prensa la tapa entre papeles secantes.", "Press the case between blotters.", "Prense a capa entre mata-borrões.", 30],
        ["Encasa: encola una guarda, cierra, voltea y encola la otra.", "Case in: paste one endpaper, close, turn over and paste the other.", "Encaixe: cole uma guarda, feche, vire e cole a outra.", 0],
        ["Prensa con barrotillos en las bisagras durante la noche.", "Press overnight with rods in the joints.", "Prense durante a noite com varetas nas charneiras.", 480]],
      materiales: [
        T("Cartón gris de 1,5–2,5 mm", "Greyboard 1.5–2.5 mm", "Papelão cinza de 1,5–2,5 mm"),
        T("Tela de encuadernar con papel al dorso, papel de 120–170 g/m² o cuero rebajado", "Paper-backed bookcloth, 120–170 gsm paper or pared leather", "Tecido para encadernação com papel no verso, papel de 120–170 g/m² ou couro rebaixado"),
        T("Papel de guardas de 120–150 g/m²", "120–150 gsm endpaper", "Papel de guarda de 120–150 g/m²"),
        T("Gasa (tarlatana) y cabezadas", "Mull and headbands", "Gaze (tarlatana) e cabeceados"),
        T("Cola PVA y engrudo de almidón", "PVA and wheat-starch paste", "Cola PVA e grude de amido"),
        T("Prensa o dos tablas con pesos, barrotillos o agujas de tejer", "Press or two boards with weights, rods or knitting needles", "Prensa ou duas tábuas com pesos, varetas ou agulhas de tricô")],
      errores: [
        ["La tapa se curva hacia adentro o afuera.", "The board warps in or out.", "A capa empena para dentro ou para fora.", "Humedad desigual. Contracola (pega papel por dentro) y seca bajo peso, siempre con la fibra paralela al lomo.", "Uneven moisture. Line the inside with paper and dry under weight, always grain parallel to the spine.", "Umidade desigual. Contracole (cole papel por dentro) e seque sob peso, sempre com a fibra paralela à lombada."],
        ["La tapa no abre bien o se marca la bisagra.", "The cover does not open well or the joint creases.", "A capa não abre bem ou marca a charneira.", "Separación de bisagra muy chica. Usa 2 × grosor del cartón + 1 mm.", "Joint gap too narrow. Use 2 × board thickness + 1 mm.", "Espaço da charneira pequeno demais. Use 2 × espessura do papelão + 1 mm."],
        ["Las esquinas quedan gruesas.", "Corners are bulky.", "Os cantos ficam grossos.", "Cortaste la esquina muy lejos. Deja 1,5 × el grosor del cartón y presiona con la plegadera.", "The corner cut was too far out. Leave 1.5 × board thickness and tuck with the bone folder.", "O corte do canto ficou longe. Deixe 1,5 × a espessura e pressione com a dobradeira."],
        ["La ceja queda dispareja.", "The squares are uneven.", "As seixas ficam irregulares.", "El bloque no quedó centrado al encasar. Marca el centro y revisa antes de cerrar.", "The block was off-centre when cased in. Mark the centre and check before closing.", "O miolo não ficou centralizado ao encaixar. Marque o centro e confira antes de fechar."]] },
    { id: "japonesa", grupo: "basica", dif: 1, horas: 2, herr: 5, calc: "japonesa", guarda: "simple",
      nombre: T("Japonesa", "Japanese stab binding", "Japonesa"),
      tipo: T("Costura expuesta a través de hojas sueltas", "Exposed sewing through loose sheets", "Costura aparente em folhas soltas"),
      ideal: T("Hojas sueltas, cuadernos de bocetos, primeros proyectos", "Loose sheets, sketchbooks, first projects", "Folhas soltas, cadernos de esboço, primeiros projetos"),
      desc: T("Se perfora el bloque completo cerca del lomo y se cose por fuera. Las tapas van casi al ras.", "The whole block is pierced near the spine and sewn on the outside. Covers sit almost flush.", "O miolo inteiro é furado perto da lombada e costurado por fora. As capas ficam quase rentes."),
      pasos: [
        ["Junta las hojas y las tapas, alinea y sujeta con pinzas.", "Stack sheets and covers, align and clamp.", "Junte folhas e capas, alinhe e prenda com grampos.", 0],
        ["Marca los agujeros a 10–15 mm del lomo con la plantilla.", "Mark holes 10–15 mm from the spine with the template.", "Marque os furos a 10–15 mm da lombada com o gabarito.", 0],
        ["Perfora de a pocas hojas, sobre una tabla.", "Pierce a few sheets at a time, over a board.", "Fure poucas folhas por vez, sobre uma tábua.", 0],
        ["Cose siguiendo el patrón: alrededor del lomo y de cabeza y pie.", "Sew following the pattern: around the spine and around head and tail.", "Costure seguindo o padrão: ao redor da lombada e da cabeça e do pé.", 0],
        ["Anuda escondiendo el nudo en un agujero.", "Tie off, hiding the knot inside a hole.", "Dê o nó escondendo-o dentro de um furo.", 0]],
      materiales: [
        T("Cartulina o cartón delgado para tapas", "Card or thin board for covers", "Cartolina ou papelão fino para as capas"),
        T("Hilo de seda, lino o bordado, 3–4 veces el alto del libro", "Silk, linen or embroidery thread, 3–4 × the book height", "Linha de seda, linho ou bordado, 3–4 × a altura do livro"),
        T("Punzón o taladro manual, aguja, pinzas", "Awl or hand drill, needle, clamps", "Furador ou furadeira manual, agulha, grampos")],
      errores: [
        ["Las hojas se mueven al coser.", "Sheets slip while sewing.", "As folhas se movem ao costurar.", "Sujeta con pinzas a ambos lados y perfora todo junto.", "Clamp both sides and pierce everything at once.", "Prenda dos dois lados e fure tudo junto."],
        ["El libro no abre plano.", "The book does not open flat.", "O livro não abre plano.", "Es propio de esta técnica. Usa papel delgado y deja margen interior de 20 mm o más.", "That is typical of this technique. Use thin paper and leave an inner margin of 20 mm or more.", "É típico desta técnica. Use papel fino e deixe margem interna de 20 mm ou mais."],
        ["El hilo queda flojo.", "The thread is loose.", "A linha fica frouxa.", "Tensa en cada puntada en la dirección de la costura, no hacia arriba.", "Tighten each stitch along the sewing direction, not upwards.", "Aperte cada ponto na direção da costura, não para cima."]] },
    { id: "bradel", grupo: "basica", dif: 3, horas: 6, herr: 9, calc: "bradel", guarda: "doble",
      nombre: T("Bradel", "Bradel binding", "Bradel"),
      tipo: T("Tapa dura con lomo suelto de cartulina", "Hardcover with a loose card spine", "Capa dura com lombada solta de cartolina"),
      ideal: T("Libros con lomo flexible y bisagra marcada", "Books with a flexible spine and a defined groove", "Livros com lombada flexível e canal marcado"),
      desc: T("Las tapas de cartón se unen a un lomo de cartulina flexible con una separación fija. Abre mejor que el cartoné.", "Board covers join a flexible card spine with a fixed gap. It opens better than a standard case.", "As capas de papelão se unem a uma lombada de cartolina flexível com espaço fixo. Abre melhor que o cartonado."),
      pasos: [
        ["Cose el bloque y pega las guardas.", "Sew the block and attach the endpapers.", "Costure o miolo e cole as guardas.", 0],
        ["Encola el lomo con gasa y prensa.", "Glue up the spine with mull and press.", "Cole a lombada com gaze e prense.", 30],
        ["Corta tapas y lomo de cartulina según la calculadora.", "Cut boards and card spine using the calculator.", "Corte capas e lombada de cartolina conforme a calculadora.", 0],
        ["Une tapas y lomo con una tira de papel dejando 4 mm de separación.", "Join boards and spine with a paper strip leaving a 4 mm gap.", "Una capas e lombada com uma tira de papel deixando 4 mm de espaço.", 0],
        ["Forra, corta esquinas y dobla las vueltas.", "Cover, cut corners and turn in.", "Forre, corte os cantos e dobre as viradas.", 0],
        ["Marca la bisagra con la plegadera en la separación.", "Crease the groove with the bone folder in the gap.", "Marque o canal com a dobradeira no espaço.", 0],
        ["Encasa y prensa con barrotillos.", "Case in and press with rods.", "Encaixe e prense com varetas.", 480]],
      materiales: [
        T("Cartón gris de 1,5–2 mm y cartulina de 300 g/m² para el lomo", "1.5–2 mm greyboard and 300 gsm card for the spine", "Papelão cinza de 1,5–2 mm e cartolina de 300 g/m² para a lombada"),
        T("Papel o tela para forrar", "Paper or cloth to cover", "Papel ou tecido para forrar"),
        T("Papel de guardas, gasa, cola PVA", "Endpaper, mull, PVA glue", "Papel de guarda, gaze, cola PVA")],
      errores: [
        ["La bisagra queda rígida.", "The groove is stiff.", "O canal fica rígido.", "Separación menor a 4 mm o exceso de cola en la bisagra.", "Gap under 4 mm or too much glue in the groove.", "Espaço menor que 4 mm ou excesso de cola no canal."],
        ["El lomo se arruga.", "The spine wrinkles.", "A lombada enruga.", "Cartulina con la fibra cruzada. Córtala con la fibra paralela al lomo.", "Card grain runs across. Cut it with the grain parallel to the spine.", "Cartolina com a fibra cruzada. Corte com a fibra paralela à lombada."]] },
    { id: "copta", grupo: "basica", dif: 2, horas: 4, herr: 6, calc: "copta", guarda: "simple",
      nombre: T("Copta", "Coptic stitch", "Copta"),
      tipo: T("Cadeneta expuesta, lomo abierto", "Exposed chain stitch, open spine", "Correntinha aparente, lombada aberta"),
      ideal: T("Cuadernos que abren completamente planos", "Notebooks that open completely flat", "Cadernos que abrem totalmente planos"),
      desc: T("Las tapas se cosen directamente a los pliegos con una cadeneta. No hay cartón de lomo y las tapas miden lo mismo que las hojas.", "Covers are sewn straight to the signatures with a chain stitch. There is no spine board and covers match the page size.", "As capas são costuradas direto nos cadernos com correntinha. Não há papelão de lombada e as capas têm o tamanho das folhas."),
      pasos: [
        ["Dobla los pliegos y perfora las estaciones con la plantilla.", "Fold the signatures and pierce the stations with the template.", "Dobre os cadernos e fure as estações com o gabarito.", 0],
        ["Forra las tapas y perfóralas a 5–8 mm del borde, a la misma altura.", "Cover the boards and pierce them 5–8 mm from the edge, at the same heights.", "Forre as capas e fure-as a 5–8 mm da borda, na mesma altura.", 0],
        ["Cose la primera tapa al primer pliego.", "Sew the first cover to the first signature.", "Costure a primeira capa no primeiro caderno.", 0],
        ["Agrega pliegos haciendo la cadeneta con el pliego anterior.", "Add signatures, making the chain with the previous one.", "Acrescente cadernos fazendo a correntinha com o anterior.", 0],
        ["Une la última tapa y anuda por dentro.", "Attach the last cover and tie off inside.", "Una a última capa e dê o nó por dentro.", 0]],
      materiales: [
        T("Cartón de 1,5–2 mm forrado para tapas", "Covered 1.5–2 mm board for covers", "Papelão de 1,5–2 mm forrado para as capas"),
        T("Hilo de lino encerado, grueso", "Thick waxed linen thread", "Linha de linho encerada, grossa"),
        T("Aguja curva (opcional), punzón, plantilla", "Curved needle (optional), awl, template", "Agulha curva (opcional), furador, gabarito")],
      errores: [
        ["El lomo queda torcido.", "The spine skews.", "A lombada fica torta.", "Tensión desigual entre estaciones. Tensa igual en cada cadeneta.", "Uneven tension between stations. Tighten each chain equally.", "Tensão desigual entre estações. Aperte igual em cada correntinha."],
        ["La cadeneta se afloja.", "The chain loosens.", "A correntinha afrouxa.", "Hilo sin cera. Encera el hilo y pásalo siempre por debajo de la puntada anterior.", "Unwaxed thread. Wax it and always pass under the previous stitch.", "Linha sem cera. Encere e passe sempre por baixo do ponto anterior."]] },
    { id: "belga", grupo: "basica", dif: 3, horas: 5, herr: 7, calc: "belga", guarda: "simple",
      nombre: T("Belga (Secret Belgian)", "Secret Belgian", "Belga (Secret Belgian)"),
      tipo: T("Tres cartones unidos por costura cruzada", "Three boards joined by a crossed stitch", "Três papelões unidos por costura cruzada"),
      ideal: T("Cuadernos que abren plano con tapa dura", "Hardcover notebooks that open flat", "Cadernos de capa dura que abrem planos"),
      desc: T("Dos tapas y un lomo de cartón independientes se unen con una costura cruzada visible; luego se cosen los pliegos a esa estructura.", "Two covers and a separate spine board are joined with a visible crossed stitch; the signatures are then sewn to it.", "Duas capas e uma lombada de papelão independentes são unidas por uma costura cruzada visível; depois os cadernos são costurados a essa estrutura."),
      pasos: [
        ["Corta y forra los tres cartones por separado.", "Cut and cover the three boards separately.", "Corte e forre os três papelões separadamente.", 0],
        ["Perfora tapas y lomo con la plantilla.", "Pierce covers and spine with the template.", "Fure capas e lombada com o gabarito.", 0],
        ["Haz la costura cruzada que une las tres piezas.", "Sew the crossed stitch that joins the three pieces.", "Faça a costura cruzada que une as três peças.", 0],
        ["Cose cada pliego enganchando el hilo bajo la costura cruzada.", "Sew each signature, hooking the thread under the crossed stitch.", "Costure cada caderno prendendo a linha sob a costura cruzada.", 0],
        ["Anuda dentro del último pliego.", "Tie off inside the last signature.", "Dê o nó dentro do último caderno.", 0]],
      materiales: [
        T("Cartón de 1,5–2 mm", "1.5–2 mm board", "Papelão de 1,5–2 mm"),
        T("Papel o tela para forrar cada pieza", "Paper or cloth to cover each piece", "Papel ou tecido para forrar cada peça"),
        T("Hilo encerado en dos colores (opcional)", "Waxed thread, two colours (optional)", "Linha encerada em duas cores (opcional)")],
      errores: [
        ["El cuaderno no cierra.", "The book will not close.", "O caderno não fecha.", "El lomo quedó angosto. Debe medir el bloque + 2 mm.", "The spine is too narrow. It must be block + 2 mm.", "A lombada ficou estreita. Deve medir o miolo + 2 mm."],
        ["La costura cruzada se ve floja.", "The crossed stitch looks slack.", "A costura cruzada parece frouxa.", "Tensa después de cada cruce y no antes de terminar la fila.", "Tighten after each cross, not only at the end of the row.", "Aperte após cada cruzamento, não só no fim da fileira."]] },
    { id: "curvo", grupo: "curvo", dif: 5, horas: 12, herr: 12, calc: "curvo", guarda: "doble",
      nombre: T("Lomo curvo con cajos", "Rounded and backed spine", "Lombada arredondada com encaixe"),
      tipo: T("Americana, a la romana u holandesa", "American, Roman or Dutch style", "Americana, à romana ou holandesa"),
      ideal: T("Libros gruesos, de uso intenso o de colección", "Thick, heavily used or collector books", "Livros grossos, de uso intenso ou de coleção"),
      desc: T("El lomo se redondea a martillo y se forman cajos (hombros) donde descansan las tapas. Da un libro más durable que abre mejor.", "The spine is rounded with a hammer and shoulders (backing) are formed for the boards to rest on. The book lasts longer and opens better.", "A lombada é arredondada a martelo e formam-se encaixes (ombros) onde as capas se apoiam. O livro fica mais durável e abre melhor."),
      subtipos: [["americana", T("Americana con cajos", "American with shoulders", "Americana com encaixe")], ["romana", T("Cartoné con cajo a la romana", "Case with Roman joint", "Cartonado com encaixe à romana")], ["holandesa", T("Holandesa (lomo de tela)", "Dutch (cloth spine)", "Holandesa (lombada de tecido)")]],
      pasos: [
        ["Revisa la lista previa (fibra, prensado de 12–24 h, herramientas).", "Go through the checklist (grain, 12–24 h pressing, tools).", "Confira a lista prévia (fibra, prensagem de 12–24 h, ferramentas).", 0],
        ["Encola el lomo con cola diluida y deja que quede flexible, no seco del todo.", "Glue the spine with diluted glue and let it become flexible, not fully dry.", "Cole a lombada com cola diluída e deixe-a flexível, não totalmente seca.", 20],
        ["Redondea: martilla desde el centro hacia los lados y voltea el libro a menudo.", "Round: hammer from the centre outwards and turn the book often.", "Arredonde: martele do centro para os lados e vire o livro com frequência.", 0],
        ["Prensa tras redondear.", "Press after rounding.", "Prense após arredondar.", 30],
        ["Marca las líneas de cajo en ambos lados y en ambos extremos.", "Mark the shoulder lines on both sides and at both ends.", "Marque as linhas de encaixe dos dois lados e nas duas pontas.", 0],
        ["Ubica el libro en la prensa de cajos y abre el lomo en abanico.", "Set the book in the backing press and fan the spine open.", "Coloque o livro na prensa de encaixe e abra a lombada em leque.", 0],
        ["Desliza el martillo sobre el lomo; golpea suave solo al final.", "Glance the hammer across the spine; tap gently only at the end.", "Deslize o martelo sobre a lombada; bata de leve só no final.", 0],
        ["Prensa con barrotillos del grosor del cajo.", "Press with rods the thickness of the shoulder.", "Prense com varetas da espessura do encaixe.", 60],
        ["Coloca gasa, papel de lomo y cabezadas.", "Add mull, spine lining and headbands.", "Coloque gaze, papel de lombada e cabeceados.", 0],
        ["Arma la tapa con la lomera curva y encasa.", "Make the case with the curved spine strip and case in.", "Monte a capa com a lombada curva e encaixe.", 480]],
      checklist: [
        T("La fibra de todos los papeles y cartones va paralela al lomo.", "Grain of all papers and boards runs parallel to the spine.", "A fibra de todos os papéis e papelões está paralela à lombada."),
        T("El bloque estuvo prensado 12–24 h antes.", "The block was pressed 12–24 h beforehand.", "O miolo ficou prensado 12–24 h antes."),
        T("Tengo martillo de cabeza plana.", "I have a flat-faced hammer.", "Tenho martelo de cabeça plana."),
        T("Tengo prensa de cajos o dos tablas biseladas y sargentos.", "I have a backing press or two bevelled boards and clamps.", "Tenho prensa de encaixe ou duas tábuas chanfradas e grampos."),
        T("Tengo regla y escuadra metálicas.", "I have a metal ruler and square.", "Tenho régua e esquadro metálicos."),
        T("Tengo barrotillos o agujas de tejer del grosor del cajo.", "I have rods or knitting needles as thick as the shoulder.", "Tenho varetas ou agulhas de tricô da espessura do encaixe."),
        T("La cola del lomo está flexible, no seca.", "The spine glue is flexible, not dry.", "A cola da lombada está flexível, não seca."),
        T("Marqué las líneas de cajo en ambos extremos.", "I marked the shoulder lines at both ends.", "Marquei as linhas de encaixe nas duas pontas.")],
      materiales: [
        T("Cartón de 2–2,5 mm y cartulina para la lomera", "2–2.5 mm board and card for the spine strip", "Papelão de 2–2,5 mm e cartolina para a lombada"),
        T("Martillo de cabeza plana, prensa de cajos", "Flat-faced hammer, backing press", "Martelo de cabeça plana, prensa de encaixe"),
        T("Gasa, papel kraft para el lomo, cabezadas", "Mull, kraft spine lining, headbands", "Gaze, papel kraft para a lombada, cabeceados"),
        T("Tela o cuero para forrar", "Cloth or leather to cover", "Tecido ou couro para forrar")],
      errores: [
        ["El lomo queda demasiado plano.", "The spine stays too flat.", "A lombada fica plana demais.", "Redondeado insuficiente: golpea más desde el centro y voltea el libro.", "Not enough rounding: hammer more from the centre and turn the book.", "Arredondamento insuficiente: bata mais a partir do centro e vire o livro."],
        ["Los cajos quedan asimétricos.", "The shoulders are uneven.", "Os encaixes ficam assimétricos.", "Línea mal marcada o presión desigual: verifica las marcas en ambos extremos.", "Badly marked line or uneven pressure: check the marks at both ends.", "Linha mal marcada ou pressão desigual: confira as marcas nas duas pontas."],
        ["Los cajos quedan poco definidos.", "The shoulders are weak.", "Os encaixes ficam pouco definidos.", "No se deslizó el martillo: desliza primero y golpea solo al final.", "The hammer was not glanced: glance first and tap only at the end.", "O martelo não foi deslizado: deslize primeiro e bata só no final."]] }
  ];

  const CONCEPTOS = [
    [T("Sentido de fibra", "Grain direction", "Sentido da fibra"), T("Las fibras del papel y del cartón se alinean en una dirección. Si van paralelas al lomo, el libro abre bien y no se curva. Para saberlo, dobla suave en ambos sentidos: cede más en el sentido de la fibra.", "Paper and board fibres line up in one direction. If they run parallel to the spine, the book opens well and does not warp. To find it, bend gently both ways: it gives more along the grain.", "As fibras do papel e do papelão se alinham numa direção. Se ficam paralelas à lombada, o livro abre bem e não empena. Para descobrir, dobre de leve nos dois sentidos: cede mais no sentido da fibra.")],
    [T("Ceja", "Square", "Seixa"), T("Lo que la tapa sobresale del bloque de hojas en cabeza, pie y frente. Protege las hojas. Suele ser de 2–3 mm.", "How far the cover extends beyond the pages at head, tail and fore-edge. It protects the pages. Usually 2–3 mm.", "O quanto a capa passa do miolo na cabeça, no pé e na frente. Protege as folhas. Costuma ser de 2–3 mm.")],
    [T("Bisagra o cajo", "Joint or hinge", "Charneira ou canal"), T("El espacio entre la tapa y el lomo donde el libro se dobla al abrirse. Si es muy angosto, la tapa no abre; si es muy ancho, queda floja.", "The space between board and spine where the book flexes when opened. Too narrow and it will not open; too wide and it is loose.", "O espaço entre a capa e a lombada onde o livro dobra ao abrir. Se for estreito, não abre; se for largo, fica frouxo.")],
    [T("Guarda", "Endpaper", "Guarda"), T("Hoja que une el bloque de hojas con la tapa. En tapa dura es el puente mecánico que sostiene el libro.", "The leaf that joins the text block to the cover. In hardcovers it is the mechanical bridge that holds the book together.", "Folha que une o miolo à capa. Na capa dura é a ponte mecânica que sustenta o livro.")],
    [T("Vuelta", "Turn-in", "Virada"), T("La parte del forro que se dobla hacia el interior de la tapa. Suele ser de 15 mm.", "The part of the covering folded over to the inside of the board. Usually 15 mm.", "A parte do forro dobrada para dentro da capa. Costuma ser de 15 mm.")],
    [T("Pliego o cuadernillo", "Signature", "Caderno"), T("Grupo de hojas dobladas juntas por la mitad, que se cose como una unidad.", "A group of sheets folded together in half and sewn as one unit.", "Grupo de folhas dobradas juntas ao meio e costuradas como uma unidade.")],
    [T("Estación de costura", "Sewing station", "Estação de costura"), T("Cada agujero del lomo por donde pasa el hilo.", "Each hole in the fold that the thread passes through.", "Cada furo da dobra por onde passa a linha.")],
    [T("Cabezada", "Headband", "Cabeceado"), T("Cordón decorativo en cabeza y pie del lomo; también refuerza.", "A decorative band at head and tail of the spine; it also reinforces.", "Cordão decorativo na cabeça e no pé da lombada; também reforça.")],
    [T("Gasa o tarlatana", "Mull", "Gaze ou tarlatana"), T("Tela abierta que se pega al lomo y se extiende sobre las guardas para reforzar la unión.", "Open-weave cloth glued to the spine and extended onto the endpapers to strengthen the join.", "Tecido aberto colado na lombada e estendido sobre as guardas para reforçar a união.")]
  ];

  const TIPS_FLUJO = [
    T("Antes de empezar, despeja la mesa y deja solo las herramientas del paso actual.", "Before starting, clear the table and keep only the tools for the current step.", "Antes de começar, libere a mesa e deixe só as ferramentas do passo atual."),
    T("Trabaja un paso a la vez. Marca cada uno al terminar.", "Work one step at a time. Tick each one when done.", "Trabalhe um passo por vez. Marque cada um ao terminar."),
    T("Usa los tiempos de prensado como pausas: estira, toma agua, mira lejos.", "Use pressing times as breaks: stretch, drink water, look into the distance.", "Use os tempos de prensagem como pausas: alongue-se, beba água, olhe para longe."),
    T("Corta todas las piezas de una vez y rotúlalas con lápiz.", "Cut all pieces at once and label them in pencil.", "Corte todas as peças de uma vez e identifique-as a lápis."),
    T("Si te distraes, deja una nota en el proyecto: en qué paso quedaste.", "If you get distracted, leave a note in the project: which step you stopped at.", "Se você se distrair, deixe uma nota no projeto: em que passo parou."),
    T("Luz lateral y cálida cansa menos la vista que una luz fuerte de frente.", "Warm side lighting tires the eyes less than strong light from the front.", "Luz lateral e quente cansa menos a vista que uma luz forte de frente.")
  ];

  const REPARACIONES = [
    { id: "lomo", t: T("Lomo despegado", "Detached spine", "Lombada descolada"),
      sintomas: T("El bloque se separa del lomo; el lomo queda hueco o suelto.", "The block separates from the spine; the spine is hollow or loose.", "O miolo se separa da lombada; a lombada fica oca ou solta."),
      causas: T("Cola envejecida o seca, uso intenso.", "Aged or dried-out glue, heavy use.", "Cola envelhecida ou seca, uso intenso."),
      pasos: [T("Retira con cuidado los restos de cola seca.", "Carefully remove old dry glue.", "Retire com cuidado os restos de cola seca."), T("Aplica cola PVA en capa fina sobre el lomo del bloque.", "Apply a thin coat of PVA to the block spine.", "Aplique cola PVA em camada fina na lombada do miolo."), T("Coloca una gasa nueva que sobresalga 2 cm a cada lado.", "Add new mull extending 2 cm on each side.", "Coloque uma gaze nova que passe 2 cm de cada lado."), T("Vuelve a encasar y prensa con barrotillos.", "Re-case and press with rods.", "Reencaixe e prense com varetas.")],
      materiales: T("Cola PVA, gasa, espátula, prensa", "PVA, mull, spatula, press", "Cola PVA, gaze, espátula, prensa") },
    { id: "bisagra", t: T("Bisagra rota", "Broken joint", "Charneira rompida"),
      sintomas: T("La tapa cuelga o se separa en la bisagra.", "The cover hangs or splits at the joint.", "A capa pende ou se separa na charneira."),
      causas: T("Guarda rasgada o tela cortada en la bisagra.", "Torn endpaper or cloth split at the joint.", "Guarda rasgada ou tecido cortado na charneira."),
      pasos: [T("Corta una tira de papel japonés de 3 cm.", "Cut a 3 cm strip of Japanese tissue.", "Corte uma tira de papel japonês de 3 cm."), T("Pégala con engrudo a lo largo de la bisagra interior.", "Paste it along the inner joint.", "Cole-a com grude ao longo da charneira interna."), T("Si la tela exterior está cortada, refuerza con tela nueva bajo la original.", "If the outer cloth is split, reinforce with new cloth under the original.", "Se o tecido externo estiver cortado, reforce com tecido novo sob o original."), T("Seca con el libro abierto en 90° y luego prensa.", "Dry with the book open at 90°, then press.", "Seque com o livro aberto a 90° e depois prense.")],
      materiales: T("Papel japonés, engrudo, pincel, tela", "Japanese tissue, paste, brush, cloth", "Papel japonês, grude, pincel, tecido") },
    { id: "hojas", t: T("Hojas sueltas", "Loose pages", "Folhas soltas"),
      sintomas: T("Una o varias hojas se salen del libro.", "One or more pages fall out.", "Uma ou mais folhas saem do livro."),
      causas: T("Costura rota o encolado sin costura.", "Broken sewing or glue-only binding.", "Costura rompida ou só colado."),
      pasos: [T("Ordena la hoja suelta y revisa su borde.", "Put the loose page in order and check its edge.", "Ordene a folha solta e confira a borda."), T("Pega una bisagra de papel japonés de 1 cm al borde de la hoja.", "Attach a 1 cm Japanese tissue hinge to the page edge.", "Cole uma charneira de papel japonês de 1 cm na borda da folha."), T("Inserta y pega la bisagra a la hoja vecina.", "Insert it and paste the hinge to the neighbouring page.", "Insira e cole a charneira na folha vizinha."), T("Deja secar con papel secante a ambos lados.", "Let dry with blotters on both sides.", "Deixe secar com mata-borrão dos dois lados.")],
      materiales: T("Papel japonés, engrudo, secante", "Japanese tissue, paste, blotter", "Papel japonês, grude, mata-borrão") },
    { id: "mancha", t: T("Cubierta manchada", "Stained cover", "Capa manchada"),
      sintomas: T("Suciedad superficial en tela o papel.", "Surface dirt on cloth or paper.", "Sujeira superficial em tecido ou papel."),
      causas: T("Uso, polvo o contacto con las manos.", "Handling, dust or fingers.", "Uso, poeira ou contato com as mãos."),
      pasos: [T("Prueba primero en una zona escondida.", "Test first in a hidden area.", "Teste primeiro numa área escondida."), T("Usa goma de borrar blanda o esponja de limpieza en seco.", "Use a soft eraser or dry-cleaning sponge.", "Use borracha macia ou esponja de limpeza a seco."), T("No mojes papel ni tela con cola al agua.", "Do not wet paper or cloth with water-based glue.", "Não molhe papel nem tecido com cola à base de água.")],
      materiales: T("Goma blanda, esponja de limpieza en seco, brocha suave", "Soft eraser, dry-cleaning sponge, soft brush", "Borracha macia, esponja a seco, pincel macio") },
    { id: "lomoroto", t: T("Lomo roto", "Torn spine", "Lombada rasgada"),
      sintomas: T("La tela o el papel del lomo está rasgado.", "The spine cloth or paper is torn.", "O tecido ou papel da lombada está rasgado."),
      causas: T("Tirar del libro desde arriba al sacarlo del estante.", "Pulling the book from the top of the spine off the shelf.", "Puxar o livro pelo topo da lombada para tirá-lo da estante."),
      pasos: [T("Levanta con cuidado la tela original del lomo.", "Carefully lift the original spine cloth.", "Levante com cuidado o tecido original da lombada."), T("Pega una tela nueva por debajo, que entre 2 cm en cada tapa.", "Glue new cloth underneath, reaching 2 cm onto each board.", "Cole um tecido novo por baixo, entrando 2 cm em cada capa."), T("Vuelve a pegar la tela original encima.", "Glue the original cloth back on top.", "Cole de novo o tecido original por cima.")],
      materiales: T("Tela de encuadernar, cola PVA, espátula", "Bookcloth, PVA, spatula", "Tecido de encadernação, cola PVA, espátula") },
    { id: "guardas", t: T("Guardas despegadas", "Lifting endpapers", "Guardas descoladas"),
      sintomas: T("La guarda se levanta de la tapa.", "The endpaper lifts off the board.", "A guarda se levanta da capa."),
      causas: T("Poca cola o humedad.", "Too little glue or damp.", "Pouca cola ou umidade."),
      pasos: [T("Desliza un papel bajo la zona para proteger el resto.", "Slide paper under the area to protect the rest.", "Passe um papel sob a área para proteger o resto."), T("Aplica cola en capa fina con pincel.", "Brush on a thin coat of glue.", "Aplique cola em camada fina com pincel."), T("Presiona con plegadera sobre papel secante y prensa.", "Rub down with a bone folder through a blotter and press.", "Pressione com dobradeira sobre mata-borrão e prense.")],
      materiales: T("Cola PVA o engrudo, pincel, plegadera, secante", "PVA or paste, brush, bone folder, blotter", "Cola PVA ou grude, pincel, dobradeira, mata-borrão") }
  ];

  const MONEDAS = ["CLP", "USD", "EUR", "BRL", "MXN", "ARS", "COP", "PEN", "UYU"];
  const PAPELES = [["A4", 210, 297], ["Carta", 216, 279], ["Oficio", 216, 330], ["A5", 148, 210], ["A6", 105, 148]];

  window.DATOS = { T, TECNICAS, CONCEPTOS, TIPS_FLUJO, REPARACIONES, MONEDAS, PAPELES };
})();
