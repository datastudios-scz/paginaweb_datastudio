/**
 * Contenido de /tienda-ecommerce/. La página se arma como LA COTIZACIÓN que la tienda le manda
 * a un negocio por WhatsApp: cada ítem es una sección con su demostración y el total cierra.
 * Cada afirmación describe lo que la aplicación hace hoy (repo ecommerce-datastudio); los
 * precios están en src/data/sitio.ts. Ver docs/contenido.md y ADR-024.
 */

export interface ItemCotizacion {
  id: string;
  /** Renglón corto: la cotización del héroe y el índice lateral. */
  corto: string;
  titulo: string;
  texto: string;
  puntos: string[];
}

export const ITEMS: ItemCotizacion[] = [
  {
    id: 'tienda',
    corto: 'Tienda con tu marca',
    titulo: 'Una tienda online con tu marca',
    texto:
      'Catálogo con categorías, colecciones, buscador y fichas con fotos. En el celular se usa como una app; en la computadora, como una tienda grande.',
    puntos: [
      'Colores, tipografía, logo y portada: cada tienda se ve distinta',
      'Busca por nombre, código o característica',
      'Para lo que vendes, lo que alquilas y los servicios con turno',
    ],
  },
  {
    id: 'pedidos',
    corto: 'Pedidos por WhatsApp',
    titulo: 'Pedidos que te llegan cotizados a WhatsApp',
    texto:
      'Tu cliente arma el carrito, responde lo que necesitas saber y te envía el pedido con productos, cantidades y total. Nadie anota nada a mano.',
    puntos: [
      'Las preguntas del pedido las eliges tú: fecha, entrega, talla…',
      'Cada pedido también queda guardado en tu panel',
      'Sin comisión por venta: cobras como ya cobras',
    ],
  },
  {
    id: 'tablero',
    corto: 'Tablero de pedidos',
    titulo: 'Un tablero para atender cada pedido',
    texto:
      'Cada pedido entra solo y lo mueves por tus etapas, con los nombres que tú elijas, hasta cerrarlo. Lo que se cotizó, lo que se cobró y lo que cambió queda en su historial.',
    puntos: [
      'Atrasados, para hoy y con saldo, de un vistazo',
      'Cargas también los pedidos que llegan por otro lado',
      'Le escribes al cliente desde el pedido',
    ],
  },
  {
    id: 'agenda',
    corto: 'Agenda y turnos',
    titulo: 'Agenda de entregas, citas y turnos',
    texto:
      'Los pedidos con fecha caen solos en el calendario: por mes, semana o día, y una lista de lo que viene. Lo mueves arrastrando.',
    puntos: [
      'Cada persona de tu equipo con su columna',
      'Avisa cuando dos turnos se pisan',
      'Los servicios ocupan lo que duran',
    ],
  },
  {
    id: 'inventario',
    corto: 'Inventario',
    titulo: 'Inventario para lo que vendes y lo que alquilas',
    texto:
      'Lo que se vende se descuenta del stock al cerrar la venta, solo o con un toque. Lo que se alquila se cuenta por día: sabes cuántas quedan libres cada fecha según los pedidos agendados.',
    puntos: [
      'Avisa qué reponer y qué falta para un pedido',
      'Registra entradas, salidas, mermas y conteos',
      'Lo que no volvió de un alquiler sale del inventario',
    ],
  },
  {
    id: 'cobros',
    corto: 'Cobros y saldos',
    titulo: 'Cobros, saldos y comprobantes con tu logo',
    texto:
      'Anotas cada pago con su fecha y su medio: la seña, el saldo, lo que falta. El comprobante sale con tu marca, en hoja o en ticket.',
    puntos: [
      'Lo cobrado y lo pendiente de cada pedido',
      'Comprobante para imprimir o guardar en PDF',
      'El resumen del pedido, al WhatsApp del cliente',
    ],
  },
  {
    id: 'analitica',
    corto: 'Analítica',
    titulo: 'Qué se mira, qué se pide y qué se vende',
    texto:
      'Las visitas de tu tienda, de dónde llegan y dónde se quedan, junto a tus ventas, cobros, productos y clientes, en un solo lugar.',
    puntos: [
      'De la visita al pedido, paso a paso',
      'Lo que buscan y no encuentran',
      'Qué reponer al ritmo de lo que vendes',
    ],
  },
  {
    id: 'marca',
    corto: 'Personalización',
    titulo: 'Tu marca, sin tocar código',
    texto:
      'Colores, tipografía, logo, portada, menú y las preguntas del pedido se cambian desde el panel, viendo la tienda mientras la cambias.',
    puntos: [
      'Bloques de portada: banners, categorías, colecciones y más',
      'Productos uno por uno o desde un Excel',
      'La moneda y el número de WhatsApp, los tuyos',
    ],
  },
  {
    id: 'implementacion',
    corto: 'Implementación',
    titulo: 'La dejamos funcionando, a tu nombre',
    texto:
      'No tienes que instalar nada. Coordinamos contigo la cuenta de Google donde viven tus datos y la cuenta de Render donde corre la tienda, las dos a tu nombre, y te la entregamos andando.',
    puntos: [
      'Todo a distancia, desde cualquier país',
      'Tu catálogo y tus pedidos, en tu Google',
      'El servidor, en tu cuenta de Render',
    ],
  },
  {
    id: 'codigo',
    corto: 'Código fuente',
    titulo: 'Y el código fuente, completo',
    texto: 'La tienda no se alquila: el código queda contigo. Lo puedes modificar cuando quieras, o pedirnos los cambios.',
    puntos: [],
  },
];

export interface Rubro {
  id: 'eventos' | 'autopartes' | 'moda' | 'belleza';
  nombre: string;
  tienda: string;
  /** true = tienda en uso hoy; false = diseño de ejemplo armado con la misma aplicación. */
  real: boolean;
  frase: string;
  puntos: string[];
}

export const RUBROS: Rubro[] = [
  {
    id: 'eventos',
    nombre: 'Eventos',
    tienda: 'Bella Vista Eventos',
    real: true,
    frase: 'Alquiler de mobiliario para eventos, vendiendo hoy con esta tienda.',
    puntos: ['Lo que se alquila, libre por fecha', 'La fecha del evento llega con el pedido', 'Comprobante con su logo'],
  },
  {
    id: 'autopartes',
    nombre: 'Autopartes',
    tienda: 'Torque Repuestos',
    real: false,
    frase: 'Un catálogo grande que se encuentra por código, nombre o compatibilidad.',
    puntos: ['Busca por código o por palabras', 'Stock con aviso para reponer', 'Compatibilidad en cada ficha'],
  },
  {
    id: 'moda',
    nombre: 'Moda',
    tienda: 'Alma Atelier',
    real: false,
    frase: 'Colecciones, ofertas y fichas con talla y color.',
    puntos: ['Tallas y colores en la ficha', 'Precio anterior tachado en las ofertas', 'Colecciones para cada temporada'],
  },
  {
    id: 'belleza',
    nombre: 'Belleza',
    tienda: 'Nova Studio',
    real: false,
    frase: 'Servicios con duración que se reservan y caen en tu agenda.',
    puntos: ['Servicios con duración y botón Reservar', 'Cada profesional con su agenda', 'Avisa si dos turnos se pisan'],
  },
];

/** El mensaje que llega a WhatsApp, en el formato real de la tienda (capturado de la aplicación). */
export const MENSAJE_PEDIDO = {
  cliente: 'Ana Rojas',
  iniciales: 'AR',
  hora: '10:42',
  respuestas: [
    ['Tipo de entrega', 'Recoger en tienda'],
    ['Fecha del evento', '12/12/2026'],
    ['Invitados', '80'],
  ],
  productos: [
    { nombre: 'Color Negro', cantidad: 4, unitario: 'Bs 90', subtotal: 'Bs 360' },
    { nombre: 'Vaso Sodero', cantidad: 40, unitario: 'Bs 2', subtotal: 'Bs 80' },
  ],
  total: 'Bs 440',
} as const;
