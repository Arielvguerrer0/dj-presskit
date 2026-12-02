import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const limitar = gsap.utils.clamp(0, 1);
const suavizar = gsap.parseEase('power2.out');

/** Respiración: la foto siguiente aparece encima y se asienta de 108 % a 100 %. Con 0 no se ve y con 1 está entera. */
const respirar = (foto: HTMLElement, avance: number) => {
  const t = suavizar(limitar(avance));
  foto.style.opacity = String(t);
  foto.style.transform = `scale(${1.08 - 0.08 * t})`;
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
      if (i > 0) respirar(foto, (posicion - (i - 1) - 0.2) / 0.6);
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
    return () =>
      fotos.forEach((foto) => {
        foto.style.removeProperty('opacity');
        foto.style.removeProperty('transform');
      });
  });
}
