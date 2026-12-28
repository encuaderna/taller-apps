# Apps del taller

Apps libres para aprender oficios textiles y de encuadernación. Cada app:

- funciona en celular, tablet y computador, y **sin internet** después de la primera visita;
- guarda los datos **solo en el dispositivo** (sin cuentas, publicidad ni seguimiento);
- está en español latinoamericano, inglés y portugués de Brasil;
- trae modo oscuro, contraste suave o alto, letra para dislexia (OpenDyslexic), letra legible (Atkinson Hyperlegible), tamaño de texto, espacio entre líneas y modo enfoque.

## Estructura

- `index.html`: página de inicio con todas las apps.
- `kit/`: base común (estilos, accesibilidad, idiomas, guardado, copia de seguridad, privacidad) y fuentes con licencia SIL OFL.
- `telares/`: Guía de Telares y Tejidos.
- `maqueteo/`: Maqueteo Pro (texto pegado → libro con portadas, índice, capítulos, notas y folio; PDF por impresión y Word .docx generados en el navegador). Incluye la tipografía EB Garamond (SIL OFL, `maqueteo/fonts/`). También abre la fic desde EPUB, HTML, MOBI, AZW3, PDF o texto, impone las páginas para encuadernar a mano y descarga en EPUB, HTML, texto y Markdown. Para leer PDF usa pdf.js de Mozilla (`maqueteo/vendor/pdfjs/`, licencia Apache 2.0).
- `cajalibro/`: CajaLibro Fácil (cajas a medida para libros: estuche, tapa separada, almeja, abatible y caja de almacenamiento; lista de cortes, vista 3D, plantilla 1:1, aprovechamiento de lámina, costo, proyectos con versiones y fotos).
- `puntocruz/`: Punto Cruz Studio (imagen → patrón de punto cruz con hilos DMC, editor, modo bordado con avance por puntada, impresión por partes, cálculo de hilo, fotos de avance y guías por nivel). Los colores DMC (`puntocruz/dmc.js`) son datos de Meltbead (https://meltbead.com/), licencia CC BY 4.0; solo cambió el formato.
- `encuadernacion/`: Encuadernación Artesanal (calculadora de cortes con diagrama, pasos con temporizador, proyectos, costos, reparaciones, plantilla de perforación).
- `ruta/`: Ruta Textil (camino de aprendizaje textil armable por módulos, como Rayuela: cada módulo es gradual y cierra con una pieza; el orden entre módulos es libre si se respetan los requisitos. Marca el avance de sábado, domingo y ratos, y anota proyectos en curso). No trae datos personales: cursos, tableros y libros de cada persona se cargan desde un archivo propio en Más › Tus recursos personales.
- `sw.js`: guarda los archivos para uso sin internet. Se genera con `python3 herramientas/armar_sw.py` después de cada cambio.

Las ilustraciones de `telares/img/` se generaron con IA en la versión anterior de la app y son referenciales.

## Licencia

CC BY-NC-SA 4.0 (ver `LICENSE`): se puede copiar y adaptar sin fines comerciales, citando la fuente y compartiendo con la misma licencia. Las fuentes de `kit/fonts/` y `maqueteo/fonts/` mantienen su licencia SIL OFL 1.1, y pdf.js (`maqueteo/vendor/pdfjs/`) su licencia Apache 2.0.
