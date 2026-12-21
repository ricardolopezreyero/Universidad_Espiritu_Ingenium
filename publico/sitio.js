// RLR · tamaño de letra (A− / A+), guardado en el navegador. Ricardo López Reyero
(() => { const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181218, P = [0.9, 1, 1.12, 1.25, 1.4]; let i = 1;
  try { i = Math.min(4, Math.max(0, +(localStorage.getItem('universidad:letra') ?? 1))); } catch {}
  const pon = () => { document.documentElement.style.setProperty('--z', P[i]); try { localStorage.setItem('universidad:letra', i); } catch {} dispatchEvent(new Event('resize')); };
  document.querySelectorAll('.letra button').forEach((b, k) => b.addEventListener('click', () => { i = Math.min(4, Math.max(0, i + (k ? 1 : -1))); pon(); })); pon(); })();
