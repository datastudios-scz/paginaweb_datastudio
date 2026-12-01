/**
 * El movimiento de /tienda-ecommerce/ (estilos en tienda.css):
 *  · Lo que se mueve solo corre solo a la vista (.tn-en-vista) y se detiene con «Pausar
 *    movimiento» (WCAG 2.2.2). Con movimiento reducido no corre nada: tienda.css lo apaga.
 *  · Rubros: pestañas con flechas; rotan solas al llenarse la barra, hasta que alguien elige.
 *  · Cómo vende: los pasos avanzan al llenarse su barra y se eligen con un toque.
 *  · El índice lateral marca el ítem que se está leyendo.
 *  · Al elegir un rubro a mano, los botones de WhatsApp lo nombran en el mensaje.
 * Sin lecturas de layout al iniciar (docs/aprendizajes.md): todo espera a un evento.
 */

const raiz = document.documentElement;
const reducir = matchMedia('(prefers-reduced-motion: reduce)');

// ── Pausa ─────────────────────────────────────────────────────────────
const botonesPausa = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-tn-pausa]'));
function pintarPausa(): void {
  const quieto = raiz.hasAttribute('data-tn-quieto');
  for (const b of botonesPausa) {
    b.setAttribute('aria-pressed', String(quieto));
    const texto = b.querySelector('span');
    if (texto) texto.textContent = quieto ? 'Reanudar movimiento' : 'Pausar movimiento';
  }
}
for (const b of botonesPausa) {
  b.addEventListener('click', () => {
    raiz.toggleAttribute('data-tn-quieto');
    pintarPausa();
  });
}

// ── Solo se mueve lo que está a la vista ─────────────────────────────
const escenas = Array.from(document.querySelectorAll<HTMLElement>('[data-tn-escena]'));
if ('IntersectionObserver' in window) {
  const vista = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) e.target.classList.toggle('tn-en-vista', e.isIntersecting);
    },
    { threshold: 0.15 },
  );
  escenas.forEach((e) => vista.observe(e));
} else {
  escenas.forEach((e) => e.classList.add('tn-en-vista'));
}

// ── El mensaje de WhatsApp nombra el rubro elegido ───────────────────
const botonesWa = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-tn-wa]'));
function mensajePara(rubro: string): void {
  for (const a of botonesWa) {
    const base = a.dataset.tnWa ?? '';
    const texto = rubro ? base.replace('mi tienda e-commerce', `mi tienda e-commerce para ${rubro}`) : base;
    const url = new URL(a.href);
    a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(texto)}`;
  }
}

/** Reinicia la barra que avanza: quitar y poner la clase la vuelve a correr desde cero. */
function reiniciar(caja: HTMLElement): void {
  caja.classList.remove('tn-corre');
  void caja.offsetWidth;
  caja.classList.add('tn-corre');
}

// ── Rubros (pestañas) ────────────────────────────────────────────────
for (const caja of Array.from(document.querySelectorAll<HTMLElement>('[data-rubros]'))) {
  const tabs = Array.from(caja.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const paneles = Array.from(caja.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  let actual = 0;

  const mostrar = (i: number, foco = false): void => {
    actual = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => {
      const si = k === actual;
      t.setAttribute('aria-selected', String(si));
      t.tabIndex = si ? 0 : -1;
    });
    paneles.forEach((p, k) => {
      const si = k === actual;
      p.classList.toggle('es-activo', si);
      p.inert = !si;
    });
    if (foco) tabs[actual].focus();
    reiniciar(caja);
  };

  const elegir = (i: number, foco = false): void => {
    caja.dataset.elegido = '';
    mostrar(i, foco);
    mensajePara(tabs[actual].dataset.nombre ?? '');
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => elegir(i));
    t.addEventListener('keydown', (e) => {
      const ir = { ArrowRight: actual + 1, ArrowLeft: actual - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (ir === undefined) return;
      e.preventDefault();
      elegir(ir, true);
    });
  });

  caja.addEventListener('animationend', (e) => {
    if (e.animationName !== 'tn-progreso' || 'elegido' in caja.dataset) return;
    if (!(e.target as HTMLElement).closest('.tn-rubros__progreso')) return;
    mostrar(actual + 1);
  });

  if (!reducir.matches) caja.classList.add('tn-corre');
}

// ── Cómo vende (pasos) ───────────────────────────────────────────────
for (const caja of Array.from(document.querySelectorAll<HTMLElement>('[data-flujo]'))) {
  const pasos = Array.from(caja.querySelectorAll<HTMLButtonElement>('[data-paso]'));
  const vistas = Array.from(caja.querySelectorAll<HTMLElement>('[data-vista]'));
  let actual = 0;

  const mostrar = (i: number): void => {
    actual = (i + pasos.length) % pasos.length;
    pasos.forEach((p, k) => p.setAttribute('aria-pressed', String(k === actual)));
    vistas.forEach((v, k) => v.classList.toggle('es-activa', k === actual));
  };

  pasos.forEach((p, i) =>
    p.addEventListener('click', () => {
      caja.dataset.elegido = '';
      mostrar(i);
    }),
  );

  caja.addEventListener('animationend', (e) => {
    if (e.animationName !== 'tn-progreso' || 'elegido' in caja.dataset) return;
    if (!(e.target as HTMLElement).closest('.tn-flujo__barra')) return;
    mostrar(actual + 1);
  });
}

// ── Índice lateral: el ítem que se está leyendo ──────────────────────
const enlaces = new Map(
  Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-rail]')).map((a) => [a.dataset.rail ?? '', a]),
);
if (enlaces.size && 'IntersectionObserver' in window) {
  const lectura = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        for (const a of enlaces.values()) a.removeAttribute('aria-current');
        enlaces.get(e.target.id)?.setAttribute('aria-current', 'true');
      }
    },
    { rootMargin: '-35% 0px -60% 0px' },
  );
  for (const id of enlaces.keys()) {
    const s = document.getElementById(id);
    if (s) lectura.observe(s);
  }
}

pintarPausa();
