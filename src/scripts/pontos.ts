/** Grade de pontos que acende em azul e menta perto do cursor (fundo da abertura). */
export function iniciarPontos(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const passo = 34;
  let w = 0, h = 0, dpr = 1;
  let mx = -9999, my = -9999, alvoX = -9999, alvoY = -9999;
  let ativo = true;

  const medir = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  medir();
  new ResizeObserver(medir).observe(canvas);

  canvas.parentElement?.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    alvoX = e.clientX - r.left; alvoY = e.clientY - r.top;
  });
  canvas.parentElement?.addEventListener('pointerleave', () => { alvoX = -9999; alvoY = -9999; });
  new IntersectionObserver(([e]) => { ativo = e.isIntersecting; if (ativo) requestAnimationFrame(desenhar); }).observe(canvas);

  let t = 0;
  function desenhar() {
    if (!ativo) return;
    t += 1;
    mx += (alvoX - mx) * 0.12; my += (alvoY - my) * 0.12;
    if (alvoX < -1000) { mx = alvoX; my = alvoY; }
    ctx!.clearRect(0, 0, w, h);
    for (let y = passo / 2; y < h; y += passo) {
      for (let x = passo / 2; x < w; x += passo) {
        const onda = reduzir ? 0 : Math.sin((x + y) / 140 + t / 50) * 0.5 + 0.5;
        const d = Math.hypot(x - mx, y - my);
        const perto = Math.max(0, 1 - d / 220);
        const raio = 1 + perto * 2.2;
        const alfa = 0.1 + onda * 0.08 + perto * 0.75;
        const cor = (x / w) < 0.5 ? `rgba(96,165,250,${alfa})` : `rgba(110,231,183,${alfa})`;
        ctx!.beginPath();
        ctx!.arc(x + (perto ? (x - mx) * perto * 0.08 : 0), y + (perto ? (y - my) * perto * 0.08 : 0), raio, 0, Math.PI * 2);
        ctx!.fillStyle = cor;
        ctx!.fill();
      }
    }
    if (!reduzir) requestAnimationFrame(desenhar);
  }
  requestAnimationFrame(desenhar);
}
