# Registro de decisiones (ADR)

Formato: contexto → decisión → consecuencias. Las decisiones nuevas van arriba.

## ADR-025 · Política aparte para la app que publica en las páginas de contenido (18/12/2026)

- **Contexto.** DataStudio abre una red de páginas de contenido propias (Mente Estoica y las que vienen) y una app de Meta,
  «Data Studio Publicador», que publica, lee estadísticas y responde comentarios en esas páginas. La Política de Privacidad
  registrada (`/privacidad`) describe las integraciones para clientes como de **solo lectura**. Sumarle la publicación la
  contradiría y podría tumbar las verificaciones de Google, TikTok y Meta.
- **La decisión.** Dos páginas estáticas nuevas, con la misma plantilla que `/privacidad`:
  - `/privacidad-contenidos/`: la política de la app y de las páginas de contenido;
  - `/eliminar-datos/`: las instrucciones de eliminación de datos que Meta pide a cada app;
  - `/condiciones-contenidos/`: las condiciones de uso. `/terminos` también dice "solo lectura", así que tampoco sirve para
    esta app. Suma el aviso de que no es asesoría financiera, legal, médica ni psicológica, la propiedad intelectual y las
    normas para comentar.
  Las tres están en español, con un resumen en inglés para la revisión de Meta. `/privacidad` y `/terminos` no se tocan.
- **Consecuencias.** Las tres rutas se suman a la verificación de rutas críticas del workflow, a la tabla de cumplimiento de
  [seguridad.md](seguridad.md) y a `CLAUDE.md`. No van en el menú: las usa Meta, se enlazan entre sí y enlazan a `/privacidad`.

## ADR-024 · La página de la tienda es una cotización: capturas reales, rubros de ejemplo y el precio a la vista (01/12/2026)

- **Contexto.** El dueño pidió rehacer `/tienda-ecommerce/` con alto neuromarketing, ejemplos de
  varios rubros en movimiento y todas las bondades del producto: la tienda, los pedidos por WhatsApp,
  el inventario y el resto del panel. También pidió dejar claro cómo se consigue: código +
  implementación por US$ 70; el cliente se queda con todo y paga su servidor en Render (US$ 7 al mes).
- **La decisión.** La página es la cotización que la tienda le manda a un negocio por WhatsApp.
  - **Cada uno de los 10 ítems incluidos es un renglón** con su demostración: «1×», el título,
    «incluido». El total cierra: comisión US$ 0, mensualidad US$ 0, total US$ 70. Se descartó la
    página SaaS con grilla de funciones y tabla de planes.
  - **Capturas reales en marcos de celular y navegador** que se desplazan solos. En el héroe, la
    cotización se imprime renglón por renglón. Todo se detiene con el botón de pausa, fuera de la
    vista y con movimiento reducido.
  - **Bella Vista Eventos es la tienda real**, a pedido del dueño. Autopartes, moda y belleza son
    tiendas de ejemplo de la misma aplicación, rotuladas, con ilustraciones propias.
  - **El panel se capturó con pedidos y visitas simulados en el navegador.** No se escribió nada en
    la hoja de un cliente.
  - **El precio se publica**, como excepción consciente a «sin precios en el sitio» (igual que
    ADR-023). Vive en `PRECIOS_TIENDA_USD` y la página lo lee de ahí.
  - **El mensaje de WhatsApp nombra el rubro** que la persona eligió, solo si lo eligió ella.
- **Consecuencias.**
  - Si la aplicación cambia de aspecto, las capturas envejecen. Se rehacen con la tienda corriendo en
    local y datos simulados; los guiones de captura no viven en este repo.
  - Cambiar el precio es tocar `PRECIOS_TIENDA_USD`, `MENSAJES.ecommerce` y la imagen para
    compartir (`scripts/generar-recursos.mjs` + `npm run recursos`).
  - El inicio ya no usa la maqueta de la cafetería: su vitrina muestra la tienda real en un celular.

## ADR-023 · Lo que sabe el agente de WhatsApp vive en una página oculta: `/agente/portal-bi/` (08/11/2026)

- **Contexto.** WhatsApp Business permite un agente de IA de Meta que contesta solo. Aprende de
  documentos subidos o de una página web: según su propio asistente, la extracción es automática y
  «puede tardar un poco». El dueño prefirió una ruta del sitio «para controlarlo todo desde ahí».
- **La decisión.** Una página oculta: está en `ocultas.mjs`, sin indexar, fuera del sitemap y sin
  enlaces desde páginas públicas.
  - **Va en texto**, porque Meta pide texto y listas, nada dentro de imágenes.
  - **Los números salen de `sitio.ts`:** `PRECIO_LICENCIA_USD`, el nuevo `PRECIOS_PORTAL_USD`,
    `CONTACTO` y `MENSAJES.portalCompra`.
  - **La lista del ahorro se calcula** para 5 a 200 personas. En los chats de noviembre, las
    cuentas hechas a mano salieron mal justo en el mensaje del ahorro.
- **Lo que no va.** Nada que el agente no pueda repetir a un cliente: ni cómo está construido el
  portal, ni nombres de clientes, ni acuerdos con socios.
- **Los precios son una excepción consciente** a «sin precios en el sitio»
  ([contenido.md](contenido.md)). El agente los dice en el chat, que es donde se dan. Oculta no es
  privada: quien tenga la dirección los ve, igual que en la propuesta a Ribentek (ADR-020).
- **Las reglas salen de 23 chats reales** (`docs/ventas.md` del portal):
  - las dos preguntas rápidas para abrir;
  - qué hacer ante «quiero comprar el código»;
  - RLS y Microsoft, sin prometer de más;
  - nunca «seguridad».
- **Consecuencias.**
  - Cambiar la página no cambia al agente en el momento: hay que pedirle que la vuelva a leer.
  - Antes de activarlo con clientes, hay que correr las pruebas de `docs/agente-whatsapp.md` del portal.
  - La página entra en el QA (`qa.mjs`).

## ADR-022 · «A tu Power BI le faltan 3 cosas»: un anuncio que muestra cada cosa una vez (02/11/2026)

- **Lo que eligió el dueño** (el mismo día, al ver las dos): **la versión A**. Pidió borrar la B y «Power BI primero» (ADR-021) «para que no consuma espacio»; se borraron sus páginas, su código, su Action, su banco y sus videos del release. Y cambió tres cosas de la A, que quedó en **30 s**:
  - **El gancho muestra los tres pilares con su texto**, en vez de renglones tapados: «si un gerente ve desde la entrada que ya dice "Ahorro", le va a interesar». Dura 4,75 s (dos más), para leer el mapa de lo que viene: los pilares se iluminan de a uno.
  - **El segundo pilar** lo pidió como «seguridad y control total». Dice **«Control total»**: el portal decide qué ve cada uno, pero el token del visor no está acotado a un reporte (docs/seguridad.md del portal), y prometer seguridad sería prometer de más. El tercero dice «Potenciado **con** IA», como lo escribió el dueño.
  - **El chat contesta una segunda pregunta, difícil**: «Compara cada sucursal contra 2025: ¿quién subió y quién bajó?». Hace dos consultas («Consulta 1 de 2», «2 de 2», como las muestra el chat) y contesta «5 de 7 subieron; Sur y Parque Industrial bajaron. Aeropuerto sumó +127,8 mil.» con un **gráfico de pesas** (el dumbbell del portal: antes contra después), una fila por sucursal. Es una forma que el chat del portal dibuja de verdad (`services/grafico.js`). Los datos son los de ejemplo, cuadrados: las ventas 2026 del reporte y el crecimiento de cada sucursal dan las de 2025.
- **Y un defecto que vio el dueño**: en «Tú decides…», los rótulos «Ve todo», «Solo la sucursal Norte» y «2 páginas ocultas» se encimaban. Solo pasaba **reproduciendo en la página**, no en el video: los cambios de 1 ms con `step-end` no llegaban a cambiar (ver aprendizajes). Ahora van con `step-start`, en este anuncio y en la base (`anuncio.css`), donde también fallaban en vivo la firma y el login del de 55 s. El banco lo prueba en vivo.

- **Contexto**:
  - La primera campaña cerró con US$ 57,34, 44 conversaciones de WhatsApp y **una venta**: el código y la guía.
  - El comprador es gerente de una empresa en Bolivia. Dijo que lo que más le interesó fueron **los roles (darle solo lectura a algunos) y el chat con IA**. Ningún anuncio mostraba lo primero.
  - El dueño no quedó conforme con «Power BI primero» (ADR-021) porque **muestra el chat dos veces**: en la apertura «ia» y en la toma 3.
  - Pidió un anuncio de «3 cosas que le faltan a tu Power BI», general (no solo para gerentes):
    1. el ahorro, dejar de pagar por cada usuario;
    2. el control total, filtrar, ocultar o mostrar a cada usuario o cliente solo lo que debe;
    3. como lo mejor de todo, la IA, con el chip que se toca.
- **Decisión**: un anuncio aparte, de **24 s**. Los otros dos quedan intactos.
  1. **0 – 2,75 s, el gancho**: «A tu Power BI le faltan 3 cosas.» y una lista «Tu Power BI» con tres renglones tapados, que brillan como algo que carga. Lleva la cuenta «0 de 3» en rojo y tres casillas vacías que llaman sobre el pulso. El primer cuadro ya está entero.
  2. **2,5 – 7 s, 1 · Ahorro**: «Deja de pagar por cada usuario.» y un medidor con dos filas:
     - las licencias de Power BI bajan de 1.000 a 1 (la barra roja se encoge a una astilla amarilla);
     - las personas con acceso se quedan en 1.000;
     - y el sello «999 licencias que ya no pagas».
  3. **7 – 12 s, 2 · Control total**: «Tú decides qué ve cada persona.» La misma ventana del visor vista por tres personas:
     - Gerencia la ve entera;
     - Ventas, con el filtro «Sucursal: Norte», y las demás sucursales se apagan;
     - el cliente, sin dos páginas (con candado) y en solo lectura.
     Encima, un rótulo grande con lo que ve cada uno: dentro de la ventana, en un teléfono, el filtro y el candado no se leen. Y los verbos «Filtra. Oculta. Muestra solo lo que debe.», uno con cada cambio.
  4. **12 – 18 s, 3 · Lo mejor de todo: «Potenciado por IA»**: la lengüeta «Chat IA», el toque, el chat que se abre, la cámara que entra, la pregunta que se escribe, los pasos y la respuesta con el dato. Es la única vez que aparece el chat.
  5. **18 – 20,2 s, «Ahora sí, no le falta nada.»**: la lista otra vez, destapada, con una tilde por pulso y «3 de 3» en verde.
  6. **20,2 s – fin, el cierre**: el logo, «Power BI para toda tu empresa.», las fichas «1 licencia», «Control total», «Potenciado por IA» y «El código es tuyo», «Pide tu demo» con el WhatsApp, y la dirección.
- **Neuromarketing**:
  - *Un bucle abierto*: «faltan 3» y tres renglones tapados. Quien empieza una lista quiere terminarla, y la lista se cierra recién al final, con sus tres tildes.
  - *Dónde está*: un avance de tres círculos arriba, del lado opuesto a la firma, dice en qué cosa va.
  - *De lo general a lo deseado*: el ahorro le sirve a cualquiera; el control es lo que valoró el comprador; la IA va última como «lo mejor de todo», porque el final es lo que más se recuerda.
  - *Cada cosa una vez*: ninguna escena repite a otra.
  - *Sin promesas que un filtro no cumple*: dice qué ve cada persona, nunca que los datos queden aislados. El banco falla con «seguro», «aislado», «protegido» o «privado».
  - *Español neutro*, para América y España, y *sin precios*.
- **Lo que reusa, sin copiarlo**:
  - el motor (`anuncio.ts`);
  - la base de estilos (`anuncio.css`);
  - el reporte (`AnuncioReporte.astro`);
  - las piezas del chat de la toma 6;
  - la cortina y el cierre.
  Lo propio vive en `AnuncioTresCosas.astro` y `anuncio-3c.css`, y la página en `src/pages/anuncios/tres-cosas.astro`.
- **Consecuencias**:
  - Una página oculta más, `/anuncios/tres-cosas/`, dentro de `/anuncios/`: sin indexar, fuera del sitemap y en el QA.
  - Los MP4 los graba la Action «Grabar el anuncio 3 cosas» (`anuncio-tres-cosas.yml`) en el release `anuncio-tres-cosas`. La portada es el gancho armado, a 1,6 s.
  - Banco propio, `npm run anuncio:probar-3c`, en los cuatro formatos:
    - las tomas a su tiempo y el determinismo, incluida la cámara a mitad de camino;
    - el primer cuadro y la portada;
    - cada toma entera y sin pisar su texto;
    - sin precios y sin promesas de seguridad;
    - la página y el movimiento reducido.
    Se lo saboteó dos veces (la cámara agrandada de más y la palabra «seguros»), y falló las dos.
  - El motor aprendió a funcionar sin un gancho que se traga (`medir()` sin destino).
- **La versión B, cinemática** (el mismo día, a pedido del dueño: «una segunda opción con alto render y alto motion graphics, para que al volver yo decida cuál sale»). Tiene el mismo guion, las mismas tres cosas y los mismos titulares; cambia el movimiento:
  - **El gancho**: un tablero de Power BI que flota en 3D con tres huecos numerados donde faltan las piezas. Los huecos laten de a uno y el tablero orbita (solo giro, nunca escala).
  - **1 · Ahorro**: mil licencias de verdad, una por una, en una grilla de 40 × 25 que llega en ola mientras la cuenta sube a 1.000. Implotan en espiral, con estela, hasta una sola licencia dorada, con destello y onda. Alrededor se encienden mil personas en seis anillos que giran. Lo dibuja un lienzo, `src/scripts/efectos-3c.ts`.
  - **2 · Control total**: la toma de la A, con un nodo «Tú» arriba y un cable de luz a cada persona. Con cada cambio, un pulso baja por el cable de quien mira y una luz cruza la ventana, que se endereza en 3D.
  - **Una revelación** antes de la IA (11,9 – 12,95 s): se apaga la toma, chispas que convergen, una estrella con rayos que giran, una onda y «Y lo mejor de todo…».
  - **3 · IA**: la toma de la A, con un aura de luz que gira alrededor de la ventana, el dato que cuenta hasta +18,4 % y ocho chispas que se abren.
  - **Ahora sí**: el tablero del gancho otra vez. Las tres piezas («1 licencia», «Control total», «IA») vuelan, encajan en los huecos con un resorte, destellan y se ganan su tilde. Cierra el bucle con la misma imagen con que se abrió.
  - **Entre tomas**, barridos de luz: una franja inclinada cruza el cuadro y el borde del recorte de la toma que entra va por su centro (`--izq` y `--der`, propiedades registradas). Chispas de fondo en todo el anuncio y una viñeta suave.
- **Cómo se mantiene grabable**:
  - El lienzo se dibuja en función del segundo que le pasa el motor (`window.__efectos`), con semillas fijas: el mismo instante da siempre el mismo cuadro.
  - El banco de las 3 cosas prueba las dos versiones (`--solo A|B`), y en la B además:
    - que el lienzo pinte;
    - que la estrella se vea en el centro;
    - que las tres piezas queden quietas con su tilde.
  - Reusa los estilos y los tiempos de la A (`anuncio-3c.css`), y lo propio vive en `anuncio-3c-b.css` y `AnuncioTableroHuecos.astro`. La página es `/anuncios/tres-cosas-b/`; las dos páginas tienen un selector A/B. Los MP4 los graba la misma Action, en el mismo release (`tres-cosas-b-anuncio-<formato>.mp4`).

## ADR-021 · «Power BI primero»: un anuncio de 21 s que segmenta solo, con dos aperturas (26/10/2026, revisado el mismo día)

- **Retirado el 02/11/2026** a pedido del dueño, junto con la versión B de ADR-022: se borraron sus páginas (`/anuncios/power-bi/` y `/anuncios/power-bi-ia/`), su código, su Action, su banco y el release `anuncio-power-bi`. Lo que se aprendió acá sigue en aprendizajes y en el anuncio de las 3 cosas, que reusa sus piezas.

- **Revisión del dueño (26/10/2026)**: la primera escena de la apertura «ia» «no vende, se ve súper básico». Pidió «Potencia tu Power BI con IA», un tablero de Power BI con el chip que se toca, como en el de 55 s, y que se vea a la IA escribir y contestar. Y que no salga ningún precio.
  - **La apertura «ia», rehecha**: el titular «Potencia tu Power BI con IA» («IA» como el chip violeta del producto) y la ventana del visor con el reporte y la lengüeta «Chat IA» llamando desde el primer cuadro. Un toque, el chat se abre al costado (el reporte se encaja), la cámara entra al chat, la IA escribe «¿Qué sucursal creció más?», muestra sus tres pasos y contesta «Aeropuerto lidera: +18,4 %, más del doble del promedio.» con el dato grande. Son las piezas de la toma 6 del de 55 s, con sus tiempos.
  - **Dura un segundo más (22 s)** para que la respuesta se lea. El cuerpo es el mismo de la apertura «licencia», corrido ese segundo (`--t0`), así la comparación sigue siendo entre ganchos.
  - **No se la traga el portal**: sube y se apaga mientras se abre la luz del portal. Encoger el chat ya agrandado por la cámara salía distinto según desde qué instante se llegaba, y la cámara arranca recién cuando se fue la lengüeta (su texto va girado). Ver aprendizajes.
  - **Sin precios**: la ráfaga cierra con «El código es tuyo.» y «Nunca más una licencia por persona.» (las del de 55 s). El banco comprueba que no aparezca ninguno.
  - La apertura «licencia» no cambió.

- **Contexto**: la primera campaña pagada (20 al 24/10, US$ 39,43, leída con el conector de Meta Ads) trajo 29 conversaciones de WhatsApp a US$ 1,36, y ninguna venta. Lo que mostraron los datos:
  - el tiempo promedio de reproducción fue de 3 a 4 s: solo 1 de cada 5 impresiones pasó de los 3 s, y 1 de cada 8 de esas llegó a la mitad, donde aparece la IA. El producto se veía después de que la gente se iba;
  - 6 de 7 conversaciones leídas no pasaron del botón: curiosidad, no intención;
  - los intereses de la segmentación traían estudiantes (Excel, SQL, aprendizaje automático).
  - El dueño propuso un video que empiece tocando Power BI, «para que solo ese público lo vea», y que segmentar por el video saliera más barato.
- **Decisión**: un anuncio aparte (el de 55 s queda intacto, para quien ya vio algo: retargeting y la web), de **21 s**, con lo importante antes del segundo 10:
  1. **0 – 2,9 s, el gancho**, en dos aperturas con el mismo cuerpo:
     - «licencia»: el aviso de Power BI que todo usuario conoce («Necesitas una licencia de Power BI Pro / para ver este reporte»), el reporte borroso detrás y la gente que choca contra él (Ventas, Operaciones, Gerencia y «+997»). A los 2,05 s el candado se abre;
     - «ia»: primero, «Tus tableros de Power BI ahora responden preguntas.», el tablero de ventas, la pregunta y la respuesta del chat. Rehecha el mismo día (ver la revisión, arriba).
  2. **2,3 – 7,8 s, la recompensa**: el portal se traga el gancho y se abre como un iris. «Para 1.000 personas: 1.000 licencias (tachado) 1 licencia.», el sello «1 licencia de Power BI» y la misma gente entrando con su tilde.
  3. **7,65 – 13,3 s, el plus**: «+ Y ahora tus datos HABLAN» y el reporte con el chat abierto a su costado (la pregunta, los pasos, la respuesta y el gráfico del de 55 s). Sin cámara: el chat ocupa casi todo el ancho y se lee en un teléfono.
  4. **13,2 – 17,7 s, la ráfaga**: «Con tu marca.», «También en el celular.», «El código es tuyo.», «Nunca más una licencia por persona.» (la primera versión decía «Lo instalamos por ti.» y «Desde US$ 59 al mes.»; el dueño sacó el precio).
  5. **17,45 – 21 s, el cierre**: el logo, «Power BI para toda tu empresa.», el lema, el WhatsApp y la dirección.
- **Neuromarketing**:
  - *La creatividad segmenta*: «Power BI» en el primer cuadro, en palabras y en su amarillo. Se detiene quien lo usa; Meta aprende de quién se detiene. Por eso la próxima campaña va sin la lista de intereses.
  - *Un dolor que se ve, no que se calcula*: el aviso de la licencia lo reconoce quien lo vio alguna vez, sin leer cifras.
  - *La recompensa antes de los 5 s*: el candado se abre y entra toda la empresa; la cuenta 1.000 → 1 se lee como una etiqueta tachada.
  - *Continuidad*: la gente del muro es la misma que entra (las mismas iniciales y colores).
  - *Sin precio*: la primera versión lo ponía para filtrar curiosos; el dueño no quiere precios en el anuncio. Se dan en el chat.
  - *Una prueba que puede perder*: las dos aperturas comparten el cuerpo desde el segundo 2,3. Con el mismo público y el mismo presupuesto, gana la que traiga más conversaciones que respondan (no la de más reacciones). Si las dos traen lo mismo, el gancho no era el problema.
- **Lo que reusa, sin copiarlo**: el motor (`anuncio.ts`), la base de estilos (`anuncio.css`: lienzo, formatos, tomas, tipografía cinética, cortina, ráfaga, cierre) y las maquetas del portal, el reporte y el chat. Lo propio vive en `AnuncioPowerBI.astro` y `anuncio-pbi.css`; la página, en `SalaAnuncio.astro`.
- **Consecuencias**:
  - Dos páginas ocultas (`/anuncios/power-bi/` y `/anuncios/power-bi-ia/`), dentro de `/anuncios/`: sin indexar, fuera del sitemap, en el QA.
  - Los MP4 los graba la Action «Grabar el anuncio Power BI primero» (`anuncio-power-bi.yml`) en el release `anuncio-power-bi`. `grabar-anuncio.mjs` aprendió `--pagina`, `--nombre` y `--portada`; sin ellos graba el de 55 s como siempre.
  - Banco propio, `npm run anuncio:probar-pbi`: las dos aperturas en los cuatro formatos (tomas, determinismo, primer cuadro, portada, absorción, zonas seguras, cierre, página, movimiento reducido, CSP). Encontró dos defectos antes de publicar (ver aprendizajes).
  - No publica precios (pedido del dueño): ni el anuncio ni la web los muestran.
  - Las maquetas siguen al producto: si el chat del portal cambia sus rótulos, cambian también acá (ADR-014).

## ADR-020 · La propuesta a un socio es el anuncio, por páginas: la de Ribentek (17/10/2026, revisada dos veces el 18/10)

- **Segunda revisión del dueño (18/10/2026): por páginas, y con título.** Sus palabras: «que no corra todo de golpe, que sea tal como está, está perfecto, pero cada cosa con su paginación para que ellos decidan cuándo avanzar de escena/página o volver». Y arriba, un título: «nuevo producto de DataStudio, listo para ser vendido por Ribentek».
  - **El título**: «Nuevo producto de Data Studio, listo para que Ribentek lo venda.», con la segunda frase en el acento, como los titulares del sitio (`prod-acento`). Reemplaza a la firma chica y al título oculto «· 62 s».
  - **El anuncio no cambió**: se corta en 17 páginas. `PAGINAS`, en la página, dice en qué segundo termina cada una y cómo se llama; llega al HTML como `data-paginas`.
  - Cada página se arma desde donde terminó la anterior y se queda quieta en su final. Nada avanza solo.
  - **Abajo**: «Anterior», un punto por página (su nombre aparece al pasar el mouse y lo leen los lectores de pantalla), el número y «Siguiente».
  - También avanzan las flechas, el espacio, Enter y tocar la escena; Inicio y Fin van a la primera y a la última. Las flechas sirven aunque el foco haya quedado en un botón.
  - «Siguiente» con la página a medio armar la completa en vez de saltarla, para que nadie se pierda una toma por apurarse.
  - **Los cortes** se eligieron mirando el cuadro final de cada página, que tiene que leerse entero. El banco comprueba que cada final sea una sola toma, la que corresponde: si una toma se corre y deja un final a medias, avisa.
  - Con movimiento reducido cada página aparece ya armada.
  - **Teléfono acostado**: las páginas pasan a una columna al costado. Abajo le quitaban al anuncio la altura, que ahí es lo que falta: en 844×390 pasa de 414×233 a 571×321.
  - El modo por páginas vive en el motor (`anuncio.ts`) y se prende solo con `data-paginas`. El anuncio público y la grabación del video siguen de corrido; grabando, el motor ignora las páginas.
- **Primera revisión del dueño (18/10/2026): la propuesta es el anuncio.** Las láminas eran demasiado.
  - Pidió sacar lo de que Data Studio le factura a Ribentek: no se factura.
  - Pidió sacar los cálculos: «no son tontos, no necesitan eso».
  - Pidió sacar el texto, y que se viera el recorrido entero, del ingreso al tablero y al chat al costado, como en el anuncio.
  - Su frase: «todo eso de anuncios es perfecto también para ellos, úsalo el mismo».
- **Cómo quedó**: `/propuestas/portal-bi-ribentek/` muestra el anuncio en su versión para socios (`<Anuncio variante="socio" />`), a pantalla completa. Se reproducía solo y volvía a empezar, hasta la segunda revisión (arriba). El formato sigue a la pantalla: 16:9 acostada y 9:16 parada.
  - Las tomas 1 a 7 son las mismas.
  - La ráfaga cuenta lo que hacemos nosotros: «Nosotros lo instalamos», «Lo dejamos funcionando», «Y lo mantenemos al día» y «Tú vendes y cobras». El código propio y el «lo instalas tú» son del otro camino de compra.
  - Una toma nueva, la 10, dice «A ti te cobramos US$ 60 al mes, por cliente», «Tu precio lo pones tú» y «La IA la paga cada cliente, a su proveedor».
    - Desde el 09/11/2026, la última frase es «La licencia de Power BI y la IA las paga cada cliente» (página 16). El dueño lo pidió porque faltaba la licencia, que también la pone el cliente.
  - El cierre firma «Data Studio × Ribentek».
  - Dura 62 s. El motor toma la duración del reloj de `anuncio.css`, así que no puede quedar distinta del CSS.
- Las láminas, sus piezas (`src/components/propuesta/`, `propuesta.css` y `propuesta.ts`) y la calculadora del margen se borraron. Lo que sigue abajo es la primera versión, por la historia.
- El banco del anuncio suma la versión para socios:
  - cada toma a su tiempo;
  - que dure lo mismo para el script y el reloj;
  - el título de arriba;
  - que no diga «factura» en ninguna parte;
  - que elija el formato según la pantalla, y que nada se salga de ella a 320, 390 y 844×390;
  - las páginas: que cada una se arme y se quede quieta, que nada avance solo, que «Siguiente», volver, los puntos, las flechas, Inicio, Fin y tocar la escena hagan lo que dicen, y que cada final sea su toma entera;
  - con movimiento reducido, cada página ya armada.

**La primera versión (17/10):**


- **Contexto**: el dueño pidió la primera propuesta de `/propuestas/`, para **Ribentek**, una empresa de Santa Cruz que trabaja IA (Claude, Gemini), agentes, Odoo y software a medida, y que le revende servicios. El pedido:
  - que la tomen y se la ofrezcan a sus clientes;
  - elegante, con movimiento, paginada «como una ruta, una historia contada»;
  - con más detalle que el anuncio: el ahorro de licencias, el orden de los tableros, la escala, que se administra solo, la IA y cómo se usa, los filtros por persona;
  - solo lo bueno, y solo el producto terminado: nada de planillas ni de infraestructura;
  - el trato: Data Studio se encarga de todo lo del Portal BI, Ribentek vende y cobra, Data Studio le cobra US$ 60 al mes por cliente, y cada cliente paga su propia IA;
  - el discurso para que Ribentek venda: su cliente se ahorra cientos de licencias, paga una sola (la que ya tiene), y eso le deja a Ribentek un margen amplio.
- **Decisión**: una página del sitio, `/propuestas/portal-bi-ribentek/`, oculta como todo `/propuestas/`. Son 12 láminas a pantalla completa, una idea cada una, con la prueba al lado. Abajo va una ruta fija con las paradas, el contador y los botones. Se avanza con los botones, con el teclado o deslizando. La dirección cambia a `#lámina`, así se puede mandar una puntual.
- **La historia, en orden**:
  1. La portada, con el beneficio de Ribentek primero: «Tus clientes pagan Power BI por persona. Véndeles la salida.»
  2. Lo que viven sus clientes: la escena del gancho del anuncio (ADR-019).
  3. La salida: el portal se traga los reportes, se abre como un iris, y entra la pantalla de ingreso con la marca del cliente.
  4. El ahorro, con un ejemplo de 200 personas.
  5. La IA: cómo se usa, en tres pasos, y que funciona con Claude y Gemini, que es lo que Ribentek ya domina.
  6. Cada uno ve su parte: un tablero que cambia según quién lo abre, solo o tocándolo.
  7. Lo administra solo.
  8. Crece sin comprar licencias.
  9. Cómo trabajamos juntos, con flechas que corren en el sentido del dinero.
  10. Su margen: una calculadora con sus números, y la llamada justo ahí.
  11. Cómo se lo cuentan a su cliente: tres frases y las preguntas que le van a hacer.
  12. Por dónde empezamos.
- **Neuromarketing aplicado**:
  - *Lo que gana el lector, primero*: la portada habla del negocio de Ribentek, no del producto.
  - *Pérdida para el cliente, ganancia para el socio*: las licencias que se pagarían van tachadas, y el margen va en grande.
  - *La cifra propia*: la calculadora usa los números que Ribentek pone. Una cifra que uno calculó pesa más que una que le dijeron.
  - *Llamada en el pico*: el botón de WhatsApp va debajo del margen, el momento de más motivación.
  - *El final que se recuerda*: los cuatro pasos, el contacto y el lema.
  - *Objeciones desarmadas*: las preguntas que les van a hacer, con su respuesta.
  - *Progreso a la vista*: la ruta de abajo. Ver cuánto falta empuja a terminar.
  - No se inventó prueba social (ADR-007).
- **Lo que no se muestra, a propósito**:
  - Nada de cómo está hecho por dentro.
  - La maqueta del panel de administración del sitio se reemplazó por un resumen dibujado (`PanelAdmin.astro`). En la columna de la lámina, la del sitio apilaba el cuadro de asignación, con su enlace de inserción y los identificadores de reporte y workspace.
  - Los filtros por persona se llaman «vista» y no seguridad, como en el sitio.
  - Para el licenciamiento de cada caso, la fuente es el representante de Microsoft del cliente: la misma respuesta de la pregunta frecuente de `/portal-bi/`.
- **Consecuencias**:
  - **Oculta no es privada.** El costo para Ribentek (US$ 60) y su margen están a la vista de quien tenga la dirección. Es para Ribentek: no es para que se la reenvíen a sus clientes.
  - Reusa las maquetas del sitio (portal, ingreso, chat, teléfono) y el lema. Si el portal cambia, cambian también acá.
  - En las laptops de pantalla baja (menos de 52 rem de alto) el contenido se achica con `zoom`, para que cada lámina entre entera. Medido en 1440 × 900, 1536 × 864 y 1280 × 720.
  - En el teléfono, una lámina puede ser más alta que la pantalla: el salto entre láminas se vuelve suave (`proximity`) y se lee entera.
  - El QA la revisa en los seis anchos. Sus pruebas (teclado, dirección, calculadora, movimiento reducido) viven en el scratchpad de la sesión.

## ADR-019 · El gancho del anuncio: «¿Me pasas el reporte?» en vez de los mil asientos (17/10/2026)

- **Contexto**: al dueño no le convenció el gancho, los primeros 10 s del anuncio: «trata de mostrar mil cuentas de Power BI, no se comprende bien, no hay neuromarketing ahí». Pidió un gancho atractivo para los primeros 10 segundos, que además mostrara la centralización de los tableros.
- **Qué se averiguó**. Lo que dicen las plataformas sobre los primeros segundos. Los números que solo repiten blogs de agencias se tomaron como orientación, no como dato:
  - En el teléfono, una pieza recibe 1,7 s de atención en promedio, y la marca ya se recuerda a los 0,25 s (Facebook IQ, 2017). Según la misma fuente, el 47 % del valor de un video se entrega en los primeros 3 s y el 74 % en los primeros 10.
  - Meta lo llama «la audición de 3 segundos»: abrir con algo que llame la atención, no con un título quieto ni con el logo, y diseñar para verlo sin sonido.
  - Las herramientas de anuncios de TikTok miden cuánta gente se queda después del primer cuadro, y ponen la meta de atención en 2 s.
  - En LinkedIn, donde están gerencia y TI, la marca temprana pero dentro de la acción mejora el clic. El 17 % que repiten varios blogs no se encontró en una fuente de LinkedIn.
- **Por qué el gancho viejo no funcionaba**:
  - Empezaba con una pregunta de licencias («¿Pagas Power BI por cada persona?»), que hay que pensar.
  - Los mil íconos, en el teléfono, eran ruido, y el contador en letra de datos no se leía.
  - El monto tachado pedía hacer una cuenta.
  - Seguía una espiral de puntos.
  - El producto no aparecía hasta el segundo 11, y la centralización no aparecía.
- **Decisión**: tres tiempos en los mismos 10 s. De la toma 3 en adelante no cambia nada.
  1. **Reconocimiento (0 – 2,9 s)**: el primer cuadro es la miniatura y ya es el gancho. Un globo de chat enorme de Gerencia, «¿Me pasas el reporte?», con un contador de mensajes sin leer que sube de 3 a 27. Alrededor, los reportes regados: `ventas_FINAL_v3.xlsx`, `cierre_marzo (2).pdf`, `tablero_final_FINAL.pbix`, «RE: RE: RE: Reporte semanal», «¿Cuál es la versión buena?», el aviso «Necesitas una licencia de Power BI Pro» y «No me abre el tablero». Llega uno cada medio segundo, y el globo vibra como el teléfono.
  2. **Orden (2,9 – 6,3 s)**: un portal de luz se lo traga todo en remolino, se abre como un iris y muestra el portal con los tableros: «Todos tus tableros, en un solo lugar.»
  3. **Sorpresa (6,4 – 10 s)**: sobre la misma ventana, «Para 1.000 personas:», «1.000 licencias» tachado y «1 licencia.». La ventana lleva el sello «1 licencia de Power BI» y cuatro caras con «+996».
- **Principios aplicados**:
  - *Interrupción de patrón*: un mensaje de chat parece una notificación, no un anuncio.
  - *Autorrelevancia*: una escena que el público vive todos los días, con el humor de «FINAL_v3».
  - *Brecha de curiosidad*: el caos aparece sin decir quién lo resuelve.
  - *Del caos al orden*: la recompensa es ver que todo entra en un solo lugar.
  - *Fluidez*: una idea por tiempo, y todo dicho en pantalla, para verlo sin sonido.
  - *Aversión a la pérdida sin aritmética*: las mil licencias tachadas se leen como el precio viejo de una etiqueta.
  - *Marca dentro de la acción*: la firma «Portal BI» desde el primer cuadro, y el portal a los 3,5 s.
  - *Ritmo*: los cortes caen sobre el pulso de 120 BPM.
- **Lo que se descartó**:
  - El monto en dólares en el gancho: pide leer «sin el portal pagarías», la cifra y la tacha, y después hacer la cuenta. Quien multiplica por su propio número de usuarios se convence más que con el nuestro, y la calculadora de `/portal-bi/` hace esa cuenta.
  - Alejar la cámara hasta mostrar mil pantallas: volvían a ser puntos.
- **Consecuencias**:
  - El anuncio ya no usa un lienzo de dibujo. El script mide, en cada formato, cuánto viaja cada pieza hasta el centro de la ventana (`--hx`, `--hy`).
  - La portada (la foto que se ofrece como miniatura) pasó del segundo 1 al 2,45, con el gancho armado.
  - El portal dibujado es un componente, `AnuncioPortal.astro`, que comparten el gancho y la toma 4.
  - El banco suma cinco pruebas por formato:
    - el primer cuadro ya es el gancho;
    - la portada no tapa el pedido ni lo que hay que leer;
    - el portal se traga todo hasta el centro exacto de su ventana;
    - las dos tomas de la ventana entran en el cuadro (en 9:16, sobre el 79 %).
  - Para que el mismo instante dé siempre el mismo cuadro, en el gancho nada gira mientras cambia de escala (ver aprendizajes).

## ADR-018 · El lema del Portal BI: «+ Y ahora tus datos HABLAN» (14/10/2026, revisado el 15/10)

- **Contexto**: el dueño pidió que la portada, los recorridos y el anuncio tomaran algo de «Haz que tus datos hablen», «Ahora tus datos hablan» o «Conversa con tus datos», y que se eligiera con criterio de neuromarketing, para que sea el plus del servicio. El gancho de la página ya era el ahorro («Nunca más una licencia por persona»), y el chat con IA al costado del tablero es lo que el producto tiene de distinto.
- **Decisión**: el lema es **«Y ahora, tus datos hablan.»**. Va con dos frases que cumplen otras funciones: la acción, **«Conversa con tus datos»**, y la prueba, **«Pregúntale lo que el tablero no muestra»**.
- **Por qué esa y no las otras**:
  - «Haz que tus datos hablen» le pasa el trabajo al lector: el cerebro registra el esfuerzo como un costo. Además es una frase muy gastada entre consultoras de BI, y no se distingue.
  - «Conversa con tus datos» es clara, pero es la descripción de la categoría: es lo que dice cualquier herramienta de chat con datos. Sirve para explicar y para invitar, no para diferenciarse.
  - «Ahora» es una señal de novedad, y lo nuevo se atiende primero. También supone un antes (los datos callados) sin tener que decirlo.
  - El presente dice que ya pasó: es un hecho, no una promesa, y no le pide esfuerzo a nadie.
  - Que los datos hablen los convierte en alguien. Una voz se recuerda mejor que una abstracción.
  - «Tus» ata la frase a lo propio, y lo propio se recuerda mejor.
  - Son cinco palabras con el ritmo de un octosílabo, el verso más natural del español: se dice fácil y se repite.
  - La «Y» inicial la vuelve literalmente un plus: se lee después del ahorro, como «y además».
- **Dónde va y cómo**:
  - En la portada, debajo del titular, como segunda voz. El gancho sigue siendo el ahorro, que es lo que decide la compra.
  - Para que entrara, el titular de esta página bajó de 64 a 56 px de tope. Medido: los botones de compra quedaron más arriba que antes (829 px contra 875 en 1440 × 900 y en 1280 × 800), y en el teléfono siguen a la vista.
  - La sección del chat baja el lema a la acción y a la prueba: «Conversa con tus datos. Y mira de dónde sale cada número.».
  - En el anuncio aparece dos veces, porque la repetición fija la frase: la toma 6 lo presenta y el cierre lo firma.
  - En los recorridos, nombra el paso del chat.
  - La imagen para compartir lo lleva debajo del titular, porque es lo que se ve cuando se pasa el enlace por WhatsApp.
- **Revisión del dueño (15/10/2026)**: la frase sola no sonaba a plus ni decía que hay IA. Ahora es **«+ Y ahora tus datos HABLAN»**, sin la coma, con un chip «IA» en la esquina y estrellitas que titilan.
  - El «+» vuelve literal el plus.
  - Las mayúsculas cargan el peso en el verbo, que es la promesa.
  - El chip nombra la IA sin alargar la frase. Lleva el índigo de la IA del producto (el del chat de las maquetas), no el verde de la marca.
  - Es un solo componente (`Lema.astro`) para la portada y los recorridos. El anuncio y la imagen para compartir llevan su versión, con las mismas formas.
  - En el texto plano (descripción, texto alternativo) va «Y ahora tus datos hablan», sin mayúsculas: en un buscador, las mayúsculas gritan.
- **Consecuencias**: el lema es una afirmación sobre el producto. Se sostiene mientras el chat consulte el modelo y responda con sus datos (contenido.md). Fuera de `/portal-bi/` no se cambió nada, hasta que el 17/10 el dueño pidió que también lo lleve la vitrina del Portal BI del inicio: va debajo de la promesa, igual que en la portada del producto.

## ADR-017 · El recorrido del administrador: otro guion sobre el mismo motor (12/10/2026)

- **Contexto**: después del recorrido de tu equipo (ADR-015) el dueño pidió «la parte de Administrador», reusando formatos e ideas.
- **Decisión**: una página propia (`/portal-bi/como-funciona/administrador/`) con el panel de administración dibujado a tamaño real y su propio guion. Lo que no depende de la pantalla se separó para los dos: el motor (`src/scripts/recorrido-motor.ts`) recibe las duraciones, el guion y lo que hay que volver a su estado al saltar, y le presta al guion sus herramientas (cámara, cursor, esperar, escribir, contar, escena). El marco de la página (`RecorridoMarco.astro`) recibe los textos, la escena inicial y el otro recorrido que se ofrece en el cierre.
- **Por qué no una sola página con los dos**: cargaría las dos pantallas (el HTML y el CSS de las dos, unos 70 KB) para mostrar una, y el enlace de cada una no podría arrancarla sola con `#ver`.
- **Ritmo y encuadre**: el cursor del administrador viaja más (del menú a los botones de la derecha), así que el motor aceptó su velocidad como opción; con la del recorrido de tu equipo duraba 78 s, con una mano más rápida dura 72. En escritorio, toda toma del área principal va con zoom ≥ 1,26: con menos, el borde de la toma parte el menú (ver aprendizajes). En el teléfono, cada toma apunta a lo que se está llenando, no al cuadro entero.
- **Consecuencias**: el panel se dibuja dos veces en el sitio (la maqueta de `/portal-bi/` y esta pantalla) y comparten el menú en `src/data/admin.ts`. Cuando el panel real cambie, hay que actualizar `RecorridoAdmin.astro` (mismas reglas que ADR-014). Cada afirmación de la narración es algo que el panel hace hoy (ver contenido.md).

## ADR-016 · El anuncio se anima en HTML y se graba cuadro por cuadro a MP4 (11/10/2026)

- **Contexto**: el dueño pidió un motion graphics para publicidad en redes, en una URL oculta, "para grabarlo o descargarlo", en varios tamaños y con la mejor calidad posible.
- **Decisión**: el anuncio es HTML/CSS del sitio (las mismas maquetas fieles, la marca, los datos de ejemplo), con TODO el movimiento en `@keyframes` cuyo retardo se cuenta desde el segundo 0. El script pausa todas las animaciones y las lleva al instante pedido (`Animation.currentTime`); lo que no puede ser CSS (los mil asientos del lienzo, los contadores, la pregunta que se tipea) se dibuja en función del tiempo. Con eso, `scripts/grabar-anuncio.mjs` abre `?render=1` al tamaño exacto, recorre los 3.300 cuadros (55 s a 60 cps) y se los pasa a ffmpeg. La página es oculta: `Base` con `indexar={false}` (noindex) y filtrada del sitemap.
- **Por qué no grabar la pantalla**: depende de la máquina (cuadros perdidos, tirones), de la resolución del monitor y de no tocar nada durante 55 s. **Por qué no After Effects o Remotion**: otra herramienta y otra copia de la marca y del producto que mantener; así el anuncio usa el mismo CSS del portal que ya está verificado.
- **Formatos**: 9:16 (1080 × 1920) con la zona segura de Reels y TikTok (nada importante en el 8 % de arriba ni en el 21 % de abajo), 4:5 (1080 × 1350), 1:1 (1080 × 1080) y 16:9 (1920 × 1080). Los tamaños van en `--u` (1/1080 del lado corto), así que es una sola pieza; lo que cambia por formato es dónde va cada bloque.
- **Calidad y peso**: 60 cps y CRF 18 (unos 10 MB por formato cuando duraba 46 s). Las redes recodifican todo lo que se sube: un original más pesado no se ve mejor allá, solo pesa más acá. El flujo es máster sin pérdida (`--crf 0`, en una carpeta temporal) → MP4 de entrega; cambiar el peso no obliga a grabar de nuevo.
- **Entrega (cambiado el 11/10, a pedido del dueño)**: los MP4 NO viven en el repositorio ni en el sitio. Los graba la Action «Grabar el anuncio» (`.github/workflows/anuncio.yml`, en Windows por Segoe UI) cada vez que cambia el anuncio y los publica como archivos del release `anuncio-portal-bi`. La página enlaza ahí, y GitHub los sirve como descarga. Antes vivían en `public/`: la página no los cargaba (solo los enlazaba), pero cada regeneración sumaba ~35 MB a la historia de git y viajaban en cada despliegue.
- **Revisión del dueño (12/10/2026)**: el chat con IA se vendía como otra pantalla. El pedido fue mostrarlo como es en el producto, un botón al costado del tablero que se despliega, y que resolviera dos preguntas difíciles, «aunque se alargue un poquito». La toma 6 pasó de unos 5 a 16,75 s y el anuncio de 46 a 55 s. Acá el reporte queda a la vista a propósito, porque lo que se vende es que la IA vive al lado del tablero. Es otra decisión que la sección del chat de `/portal-bi/` (ADR-014), que va sin el reporte. La cámara de esa toma es un `transform` de la ventana, y cuánto se acerca en cada formato está medido: el banco comprueba que no pise la firma, que no tape el subtítulo y que en 9:16 no baje del 79 %.
- **Revisión del gancho (17/10/2026)**: los mil asientos del lienzo se reemplazaron por una escena de reportes regados que el portal se traga. Ver ADR-019.
- **Consecuencias**: el video tarda lo que tarde la Action en estar al día después de un cambio. Con movimiento reducido el anuncio no se reproduce y queda quieto en el cierre armado: el lienzo lleva `data-movimiento-propio` para que la regla global no le acorte las animaciones. Toda animación nueva tiene que ser un `@keyframes` con retardo absoluto: una `transition` corre en tiempo real y no se puede llevar a un instante. El motor guarda todas las animaciones que vio, no solo las que devuelve `getAnimations()`, que deja afuera a las que terminaron sin relleno (ver aprendizajes).

## ADR-015 · El recorrido del Portal BI es el portal dibujado y una cámara, no un video (09/10/2026)

- **Contexto**: el dueño pidió cambiar «Pide una demo» por un botón que muestre, a pantalla completa, el flujo entero como si fuera el portal real, con una narración muy animada.
- **Decisión**: una página propia (`/portal-bi/como-funciona/`) con la pantalla del portal en HTML a tamaño real (1280 × 760) y una cámara (transform por CSSOM) que encuadra y se acerca, como una grabación de pantalla. Un guion de ocho pasos con reloj propio: se pausa, se salta de paso y se reinicia sin que nada quede a medias, porque saltar es volver a dibujar y correr el guion «de golpe» hasta ahí. Desde el botón del héroe (`#ver`) arranca solo; entrando directo, espera Reproducir. La narración va al costado donde así la ventana sale más grande (escritorios de 5/3 o más y teléfonos acostados) y debajo en lo demás. En el teléfono la cámara nunca muestra la pantalla entera: la llena y se acerca hasta que se lee.
- **Por qué no un video**: pesaría megas contra un presupuesto de 150 KB por página, no se vería nítido en todos los tamaños, el texto no sería texto (ni accesible ni traducible), no respetaría «reducir movimiento», y habría que regrabarlo con cada cambio del producto. Así la página pesa ~80 KB y el guion se edita como código.
- **Lo que se acomoda alrededor de la ventana lo resuelve el CSS, no el script**: el script corre después del primer pintado, y cuando angostaba la narración al ancho de la ventana, la página saltaba (ver aprendizajes).
- **Consecuencias**: la pantalla repite el producto. Cuando el portal cambie, hay que actualizar `RecorridoPantalla.astro` (mismas reglas que ADR-014). El DOM llega a ~900 nodos porque la medida invisible de la narración repite los diez textos. Las duraciones de los pasos (`DURACION`, lo que llena cada segmento) se controlan con `npm run recorrido`.

## ADR-014 · Las maquetas del Portal BI copian pantallas reales, no las resumen (04/10/2026)

- **Contexto**: las maquetas eran esquemas (menú plano, un chat con mapa de calor que el producto ya no tiene, una tabla de asignaciones que no existe). El dueño pidió diseños "más reales y más visuales".
- **Decisión**: una pantalla real por sección, con sus mismas palabras y colores por defecto, y un único set de datos de ejemplo. La marca blanca se muestra con dos pantallas de ingreso (la pantalla más "de marca"). Un solo momento animado (la respuesta del chat). Desviaciones a propósito: grises terciarios subidos a AA, la fuente del chat (Inter) por la de sistema, y "análisis listo" sin el "· 0 ms" que el portal muestra siempre.
- **Revisión del dueño (el mismo día)**: la sección del chat vuelve a la maqueta anterior y se retira el visor con el reporte al costado: la sección tiene que centrarse solo en el chat, con movimiento, varias preguntas y gráficos. Las dos pantallas de ingreso van en Poppins: una tipografía distinta por marca se veía mal.
- **Consecuencias**: el documento comprimido pasó de 37 a ~45 KB (encima del presupuesto de 40 KB) y el DOM de ~1.170 a ~1.615 nodos. Se compensó con `content-visibility` en las maquetas de abajo y estilos globales en las maquetas (ver aprendizajes). Cuando el producto cambie, hay que volver a fotografiarlo y comparar.

## ADR-013 · Maquetas con datos de ejemplo rotulados (27/09/2026)

- **Contexto**: la revisión de diseño marcó que la maqueta de la tienda (líneas grises y formas) no mostraba nada, y que los héroes de Social Metrics y Consultoría repetían el diagrama de más abajo.
- **Decisión**: las maquetas muestran contenido de ejemplo creíble (una cafetería con productos y precios, un ranking de publicaciones, tres planillas que no cuadran frente a un reporte único), siempre con el rótulo "Datos de ejemplo". Lo que no se inventa son afirmaciones comerciales: clientes, testimonios, precios reales, cifras de resultados.
- **Consecuencias**: cada héroe enseña algo distinto a su sección principal. Si llega material real (capturas, clientes), reemplaza a la maqueta.

## ADR-012 · Menú móvil como cajón lateral con `<dialog>` (27/09/2026)

- **Contexto**: el menú móvil anterior se abría de arriba abajo y se sentía básico.
- **Decisión**: cajón lateral con `<dialog>` + `showModal()` (foco atrapado, Esc, fondo inerte gratis), entrada con `@starting-style`, cierre con clic en el fondo, bloqueo del scroll y "Estás aquí" en la página actual. En escritorio, el enlace activo lleva `aria-current="page"` y subrayado.
- **Consecuencias**: sin librerías; funciona con teclado y lector de pantalla. Requiere navegadores de 2023 en adelante para la animación (sin ella, abre igual).

## ADR-011 · Público internacional y trabajo 100 % remoto (27/09/2026)

- **Contexto**: el dueño aclaró que sus clientes son de todo el mundo y que todo se implementa en remoto.
- **Decisión**: se quitaron ciudad y país del sitio nuevo (textos, pie, JSON-LD); `CONTACTO.modalidad` = "Implementación remota en cualquier país"; `areaServed: 'Worldwide'`; locale `es_LA`. Las páginas legales no se tocan.
- **Consecuencias**: el teléfono sigue siendo boliviano (+591); es el canal real.

## ADR-010 · El inicio distribuye; cada producto tiene su subpágina (27/09/2026)

- **Contexto**: el inicio explicaba los cuatro productos a fondo y competía con sus propias páginas.
- **Decisión**: inicio = marca + índice. Portada → gráfico de soluciones → una vitrina por producto (nombre, frase, 3 puntos, enlace) → manifiesto de trabajo remoto. Los botones de WhatsApp viven solo en las subpáginas (`/portal-bi/`, `/social-metrics-bi/`, `/tienda-ecommerce/`, `/consultoria/`), que comparten `src/styles/producto.css`. El orden del logo (Consultoría, Social, Portal, Tienda) solo se usa en el gráfico; menú, pie y vitrinas usan el orden comercial (Portal BI primero).
- **Consecuencias**: el inicio mantiene la descripción de las integraciones con redes y el enlace a la Política de Privacidad (requisito de las plataformas) en la vitrina de Social Metrics.

## ADR-009 · Portada de marca a pantalla completa con telón y scroll (27/09/2026)

- **Contexto**: el dueño pidió que el inicio empiece con la marca, como la portada del Google Sites, con animación al bajar.
- **Decisión**: portada `sticky` (100svh) con el ícono y el wordmark en SVG que se arman al cargar, y un tablero en perspectiva hecho en HTML/SVG de fondo. La sección de soluciones sube como un telón; con CSS scroll-driven animations las barras del logo se vacían en el mismo tramo de scroll en que se llenan las cuatro barras del gráfico (línea de tiempo `--grafico`). Sin soporte (Firefox) o con movimiento reducido, todo queda quieto y visible.
- **Consecuencias**: cero JS para el efecto y 100 en Lighthouse. Reemplaza al hero de ADR-005: el signo de las cuatro barras sigue, ahora como sección bajo la portada, con el bisel del monitor del logo como base.

## ADR-008 · Página del Portal BI adaptada desde la página de producto del repo del Portal BI (25/09/2026)

- **Contexto**: el dueño entregó `producto.ejs`, una página de producto hecha en el repo del Portal BI, con maquetas fieles del portal y del chat con IA.
- **Decisión**: se reconstruyó como `/portal-bi/` en Astro, con la marca Data Studio (Poppins/DM Mono, paleta, tuteo), estilos en línea convertidos a clases (CSP) y maquetas como componentes reutilizables (`src/components/portal/`). Se conservan dentro de las maquetas el amarillo de Power BI y el índigo de la IA, porque así se ve el producto real. El home resume el producto y enlaza a esta página. El archivo original se borró del repo tras usarlo, a pedido del dueño.
- **Consecuencias**: el home y `/portal-bi/` usan la misma información (sin cifras contradictorias). La página es larga (≈ 900 nodos DOM) pero mantiene 100 en Lighthouse.

## ADR-007 · Sin testimonios, logos de clientes ni cifras inventadas

- **Contexto**: el sitio anterior mostraba logos de clientes que no se pudieron recuperar.
- **Decisión**: no se publica prueba social sin archivo y permiso reales. Las cifras vienen de fuentes documentadas ([contenido.md](contenido.md)).
- **Consecuencias**: menos "prueba social" hoy; se agrega apenas el dueño entregue material real.

## ADR-006 · Tuteo en todo el sitio

- **Contexto**: el sitio anterior usaba tuteo; las páginas legales y la página de producto usaban voseo en partes.
- **Decisión**: tuteo neutro en todo el contenido nuevo (más amplio para Bolivia y el resto de Latinoamérica). Las páginas legales no se tocaron.
- **Consecuencias**: unificar las legales el día que se rediseñen.

## ADR-005 · Signo visual: las cuatro barras del logo son las cuatro soluciones

- **Contexto**: el hero tenía que vender cuatro líneas de negocio sin parecer una plantilla.
- **Decisión**: el gráfico de barras del ícono, a escala y con sus proporciones exactas, funciona como navegación: cada barra es una solución, la más alta es el Portal BI. Crece al cargar; en móvil rota a barras horizontales.
- **Consecuencias**: identidad reconocible y ligada a la marca, sin imágenes (LCP rápido). Si se agrega una quinta línea de negocio, el signo se rompe: habrá que agruparla en una existente o replantear el hero.

## ADR-004 · Rutas legales y de OAuth como HTML estático preservado

- **Contexto**: `/privacidad`, `/terminos`, `/oauth/tiktok` y el archivo de Google están registrados en Google/YouTube, TikTok y Meta.
- **Decisión**: se movieron a `public/` sin cambiar un byte (verificado con hash de git). No usan el diseño nuevo.
- **Consecuencias**: aspecto distinto al resto del sitio. Rediseñarlas es una tarea aparte y cuidadosa (conservar texto, fecha y URL).

## ADR-003 · Publicación con GitHub Actions y verificación de rutas críticas

- **Contexto**: Pages publicaba la raíz de `main` sin compilar (legacy); Astro necesita un build.
- **Decisión**: workflow propio (`npm ci`, build, verificación de rutas, `deploy-pages`), acciones fijadas por SHA, permisos mínimos. Pages pasó a `build_type: workflow` y se forzó HTTPS.
- **Consecuencias**: cada push a `main` publica; un build roto nunca reemplaza al sitio en línea.

## ADR-002 · Fuentes autoalojadas con el proveedor `local` de Astro

- **Contexto**: el proveedor `npm` de Astro reescribe las URLs al CDN de jsdelivr (necesita red en el build) y solo lee el peso 400 del `index.css` de fontsource.
- **Decisión**: woff2 latinos copiados a `src/assets/fuentes/` (con su licencia OFL) y `fontProviders.local()`.
- **Consecuencias**: builds deterministas y sin red; ~60 KB de binarios en el repo.

## ADR-001 · Astro 7 estático + CSS propio (sin Tailwind ni framework JS)

- **Contexto**: sitio de marketing de alto rendimiento que va a crecer (páginas por producto) y se publica en GitHub Pages.
- **Decisión**: Astro 7.3 con salida estática, CSS con tokens y estilos con alcance, scripts mínimos.
- **Consecuencias**: 100 en Lighthouse, muy pocas dependencias (menos superficie de ataque). Requiere Node ≥ 22.12 (se usa 24 LTS).
