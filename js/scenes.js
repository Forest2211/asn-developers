// Живые пиксельные сценки для четырёх уровней и появление блоков при прокрутке.
(() => {
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, W = 128, H = 80;
const C = { red: '#ff4a35', cy: '#22d3ee', ye: '#ffc53d', gr: '#4ade80', pu: '#a78bfa', wh: '#edf1ff', dk: '#0b1022' };
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return 1 - (1 - x) ** 3; };
const draw = {
  games(R, t) {
    for (let i = 0; i < 14; i++) R((i * 37) % W, (i * 23) % 44, 1, 1, '#b7c5f2');
    const o = t * 34; for (let i = -1; i < 5; i++) { const x = i * 36 - (o * .4 % 36); R(x + 12, 40, 12, 24, '#33246e'); R(x + 6, 48, 24, 16, '#33246e'); }
    R(0, 64, W, 16, '#1a1440'); R(0, 64, W, 2, C.cy);
    const p = t % 1.7 / 1.7, bx = 128 - p * 116, j = p > .52 && p < .92 ? Math.sin((p - .52) / .4 * Math.PI) * 25 : 0;
    R(bx, 56, 12, 8, C.pu); R(bx + 2, 58, 2, 3, C.wh); R(bx + 7, 58, 2, 3, C.wh);
    const y = 64 - j; R(34, y - 6, 3, j ? 4 : 6, '#3a4f8c'); R(39, y - (j ? 7 : 6), 3, 6, '#2c3c6e'); R(29, y - 15, 4, 8, C.ye); R(32, y - 16, 11, 10, '#1aa7c9'); R(32, y - 25, 11, 9, '#f2b48a'); R(31, y - 27, 12, 4, '#2b1a16'); R(33, y - 23, 3, 4, C.red); R(40, y - 21, 1, 2, '#111');
    const cx = bx + 3; if (cx > 44) { R(cx, 28, 6, 8, C.cy); R(cx + 2, 30, 2, 3, C.wh); }
  },
  apps(R, t) {
    R(40, 4, 48, 80, '#0a0f1f'); R(43, 9, 42, 71, '#12324a'); R(58, 6, 12, 1, '#2b3868');
    const k = [C.red, C.ye, C.gr, C.pu, C.cy, '#ec4899'], c = t % 5;
    for (let i = 0; i < 6; i++) { const s = ease((c - i * .35) / .3) * (c > 4.5 ? 1 - ease((c - 4.5) / .4) : 1), z = 10 * s, x = 53 + (i % 2) * 22, y = 22 + (i / 2 | 0) * 19; R(x - z / 2 - 1, y - z / 2 - 1, z + 2, z + 2, k[i]); if (s > .9) R(x - 2, y - 2, 4, 4, C.wh); }
    const n = c > 2.6 && c < 4.5 ? ease((c - 2.6) / .3) : 0; R(88 - 4 * n, 14, 36 * n, 15, C.wh); if (n === 1) { R(88, 18, 6, 6, C.red); R(97, 18, 20, 2, '#26345e'); R(97, 22, 13, 2, '#8fa0c8'); }
  },
  sites(R, t) {
    const c = t % 6, p = [[18, 20, 92, 9, C.red], [18, 32, 42, 26, C.cy], [64, 32, 46, 5, '#26345e'], [64, 40, 34, 4, '#8fa0c8'], [64, 48, 26, 10, C.ye], [18, 61, 92, 8, C.pu]];
    R(11, 5, 106, 70, C.dk); R(14, 8, 100, 64, C.wh); R(14, 8, 100, 9, '#26345e'); [C.red, C.ye, C.gr].forEach((k, i) => R(17 + i * 6, 11, 3, 3, k));
    p.forEach(([x, y, w, h, k], i) => { const q = ease((c - .2 - i * .45) / .35), out = c > 5.5 ? ease((c - 5.5) / .4) : 0; if (q > 0 && c - .2 - i * .45 > 0) R(x, y - (1 - q) * 34 + out * 70, w, Math.min(h, 72 - (y - (1 - q) * 34 + out * 70)), k); });
    if (c > 1.2 && c < 5.5) { R(24, 46, 28, 8, '#0e8fa8'); R(44, 35, 5, 5, C.ye); }
    const m = ease((c - 3.2) / .9); if (c > 3.2 && c < 5.5) { const x = 112 - 30 * m, y = 72 - 18 * m; R(x, y, 2, 9, C.dk); R(x + 2, y + 2, 2, 6, C.dk); R(x + 4, y + 4, 2, 4, C.dk); }
  },
  programs(R, t) {
    R(0, 60, W, 5, '#5b6488'); for (let i = -1; i < 12; i++) R(i * 12 + (t * 26 % 12), 61, 6, 2, '#8b95bd'); R(0, 65, W, 2, '#30385a');
    for (let i = 0; i < 4; i++) { const x = (t * 26 + i * 40) % 160 - 16; if (x < 60) { R(x, 44, 12, 16, C.wh); for (let k = 0; k < 3; k++) R(x + 2, 47 + k * 4, k % 2 ? 5 : 8, 1, '#8fa0c8'); } else if (x > 68) { R(x, 47, 13, 13, C.gr); R(x + 3, 53, 2, 2, '#064d20'); R(x + 5, 55, 2, 2, '#064d20'); R(x + 7, 51, 2, 4, '#064d20'); } }
    const s = Math.floor(t * 12) % 2; R(43 + s, 12, 42, 48, '#0a0f1f'); R(45 + s, 14, 38, 44, '#3b4a7a'); R(49 + s, 18, 30, 20, '#07121f');
    const b = t % 3 < .12 ? 1 : 4; R(55 + s, 23, 4, b, C.cy); R(69 + s, 23, 4, b, C.cy); R(58 + s, 32, 12, 2, C.cy); R(56 + s, 30, 2, 2, C.cy); R(70 + s, 30, 2, 2, C.cy);
    R(49 + s, 42, 30, 4, '#07121f'); R(50 + s, 43, 28 * (t % 3 / 3), 2, C.ye); for (let i = 0; i < 4; i++) R(50 + i * 7 + s, 50, 4, 3, (Math.floor(t * 6) + i) % 4 ? '#26345e' : [C.red, C.ye, C.gr, C.cy][i]);
  },
};
const live = new Set();
const paint = (cv, t) => { const g = cv.getContext('2d'); g.clearRect(0, 0, W, H); draw[cv.dataset.scene]((x, y, w, h, c) => { if (w > 0 && h > 0) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); } }, t); };
document.querySelectorAll('canvas[data-scene]').forEach((cv) => { cv.width = W; cv.height = H; paint(cv, 3.4); live.add(cv); });
if (calm || !('IntersectionObserver' in window)) return;
const seen = new Set(), io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))));
live.forEach((c) => io.observe(c));
(function tick(n) { if (!document.hidden) seen.forEach((c) => paint(c, n / 1000)); requestAnimationFrame(tick); })(performance.now());
// Блоки ниже экрана появляются при прокрутке. Без скрипта они видны сразу.
const show = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); show.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.rise,.bars').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); show.observe(el); } });
})();
