import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const BARRAS = 48;
// Cada barra arranca en un momento distinto, como los picos de una forma de onda.
const retrasos = Array.from({ length: BARRAS }, (_, i) => 0.5 + 0.5 * Math.sin(i * 0.7) * Math.sin(i * 0.23 + 1));
const limitar = gsap.utils.clamp(0, 1);

/** Recorte en barras que crecen desde el centro. Con 0 no se ve nada y con 1 se ve la foto entera. */
const recorte = (avance: number) => {
  if (avance <= 0) return 'inset(50%)';
  if (avance >= 1) return 'none';
  const arriba: string[] = [];
  const abajo: string[] = [];
  retrasos.forEach((retraso, i) => {
    const alto = limitar(avance * 1.9 - retraso * 0.9) * 50;
    const x0 = (i / BARRAS) * 100;
    const x1 = ((i + 1) / BARRAS) * 100;
    arriba.push(`${x0}% ${50 - alto}%`, `${x1}% ${50 - alto}%`);
    abajo.push(`${x0}% ${50 + alto}%`, `${x1}% ${50 + alto}%`);
  });
  // El borde inferior se recorre de derecha a izquierda.
  return `polygon(${[...arriba, ...abajo.reverse()].join(',')})`;
};

// La biografía se fija y el scroll mezcla una foto con la siguiente. La condición es la misma que en global.css.
export function mezclarBiografia() {
  const bio = document.querySelector<HTMLElement>('[data-bio]');
  if (!bio) return;
  const fotos = [...bio.querySelectorAll<HTMLElement>('[data-bio-foto]')];
  const textos = [...bio.querySelectorAll<HTMLElement>('[data-bio-texto]')];

  const pintar = (progreso: number) => {
    // El último paso llega antes del final para que dé tiempo a leerlo.
    const posicion = Math.min(1, progreso * 1.1) * (textos.length - 1);
    fotos.forEach((foto, i) => {
      if (i > 0) foto.style.clipPath = recorte(limitar((posicion - (i - 1) - 0.3) / 0.4));
    });
    textos.forEach((texto, i) => texto.classList.toggle('is-on', i === Math.round(posicion)));
  };

  gsap.matchMedia().add('(min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
    const recorrido = ScrollTrigger.create({
      trigger: bio,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => pintar(self.progress),
      onRefresh: (self) => pintar(self.progress),
    });
    pintar(recorrido.progress);
    return () => fotos.forEach((foto) => foto.style.removeProperty('clip-path'));
  });
}
