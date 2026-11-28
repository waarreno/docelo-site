import Lenis from 'lenis';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Rolagem suave (desligada para quem prefere menos movimento).
if (!reduzir) {
  const lenis = new Lenis({lerp: 0.1, anchors: {offset: -74}});
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).lenis = lenis;
}

// Títulos que surgem palavra por palavra.
document.querySelectorAll<HTMLElement>('[data-titulo-palavras]').forEach((el) => {
  const quebrar = (no: Node): Node[] => {
    if (no.nodeType === Node.TEXT_NODE) {
      return (no.textContent || '').split(/(\s+)/).map((p) => {
        if (!p.trim()) return document.createTextNode(p);
        const s = document.createElement('span');
        s.className = 'palavra';
        s.innerHTML = `<span>${p}</span>`;
        return s;
      });
    }
    const clone = no.cloneNode(false) as HTMLElement;
    no.childNodes.forEach((c) => quebrar(c).forEach((n) => clone.appendChild(n)));
    return [clone];
  };
  const novos: Node[] = [];
  el.childNodes.forEach((c) => novos.push(...quebrar(c)));
  el.replaceChildren(...novos);
  const partes = el.querySelectorAll('.palavra > span');
  if (reduzir) return;
  const imediato = el.closest('.abertura');
  gsap.from(partes, {
    yPercent: 110, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, delay: imediato ? 0.15 : 0,
    scrollTrigger: imediato ? undefined : {trigger: el, start: 'top 85%'},
  });
});

if (!reduzir) {
  gsap.from('[data-entrada]', {y: 26, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.35});
  gsap.from('[data-inclinar]', {y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.4});

  gsap.utils.toArray<HTMLElement>('[data-revelar]').forEach((el) => {
    gsap.to(el, {opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: Number(el.dataset.atraso || 0),
      scrollTrigger: {trigger: el, start: 'top 88%'}});
  });
}

// Números que contam.
document.querySelectorAll<HTMLElement>('[data-contar]').forEach((el) => {
  const fim = Number(el.dataset.contar);
  if (reduzir) { el.textContent = String(fim); return; }
  const obj = {v: 0};
  gsap.to(obj, {v: fim, duration: 1.6, ease: 'power2.out', scrollTrigger: {trigger: el, start: 'top 90%'},
    onUpdate: () => { el.textContent = String(Math.round(obj.v)); }});
});

// Brilho que segue o cursor nos cartões.
document.querySelectorAll<HTMLElement>('[data-brilho]').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

export {gsap, ScrollTrigger, reduzir};
