/* 배경 장부 칸: 포인터가 지나간 칸이 켜졌다 꺼지고, 빈 곳을 누르면 물결로 번진다. 가라앉으면 루프를 멈춘다(대기 중 계산 0) */
(() => {
const cv = document.getElementById('bg'); if (!cv) return;
const cx = cv.getContext('2d'), base = document.createElement('canvas'), bx = base.getContext('2d'), root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, S = 40, K = .6;   // K = 세기(옅게)
let W, H, nx, ny, h, C = {}, raf = 0, last = 0, waves = [], auto = null;
const P = { x: 0, y: 0, k: 1, in: false, move: 0 };
const rgb = v => { bx.fillStyle = v; const s = bx.fillStyle; return [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); };
const col = (n, a) => `rgba(${C[n]},${a * K})`;
const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const fall = (d, r) => d >= r ? 0 : (1 - d / r) ** 2 * (1 + 2 * d / r);
function size() {
  W = innerWidth; H = innerHeight; const R = Math.min(devicePixelRatio || 1, 1.5);
  for (const [c, g] of [[cv, cx], [base, bx]]) { c.width = W * R; c.height = H * R; g.setTransform(R, 0, 0, R, 0, 0); }
  const s = getComputedStyle(root); for (const n of ['brand', 'ink', 'bg']) C[n] = rgb(s.getPropertyValue('--' + n).trim()); C.dark = C.bg[0] < 90;
  nx = Math.ceil(W / S); ny = Math.ceil(H / S); h = new Float32Array(nx * ny);
  bx.strokeStyle = col('ink', C.dark ? .07 : .055); bx.beginPath();
  for (let i = 1; i < nx; i++) { bx.moveTo(i * S + .5, 0); bx.lineTo(i * S + .5, H); }
  for (let j = 1; j < ny; j++) { bx.moveTo(0, j * S + .5); bx.lineTo(W, j * S + .5); }
  bx.stroke(); draw(0);
}
function draw(dt) {
  let live = false; const d = Math.exp(-dt / .7), hot = P.in && P.move > 0;
  cx.clearRect(0, 0, W, H); if (W && H) cx.drawImage(base, 0, 0, W, H);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const n = j * nx + i, x = (i + .5) * S, y = (j + .5) * S; let r = 0;
    for (const w of waves) r = Math.max(r, fall(Math.abs(Math.hypot(x - w.x, y - w.y) - w.t * 900), 90) * (1 - w.t / 1.5) * .8);
    h[n] = Math.max(h[n] * d, hot ? fall(Math.hypot(x - P.x, y - P.y), 130) * P.k * (.55 + .45 * rnd(n)) : 0); if (h[n] < .012) h[n] = 0; else live = true;
    const e = Math.max(h[n], r); if (e) { cx.fillStyle = col('brand', e * (C.dark ? .5 : .4)); cx.fillRect(i * S + 1, j * S + 1, S - 1, S - 1); }
  }
  return live;
}
function frame(now) {
  const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now;
  if (auto) { auto.t += dt; const u = auto.t / 1.5; if (u >= 1) { auto = null; P.in = false; } else { P.in = true; P.move = .1; P.k = 1; P.x = W * (.12 + .8 * u); P.y = H * (.42 + .2 * Math.sin(u * 6)); } }
  P.move -= dt; waves.forEach(w => { w.t += dt; }); waves = waves.filter(w => w.t < 1.5);
  raf = draw(dt) || waves.length || auto || P.move > 0 ? requestAnimationFrame(frame) : 0;
}
const wake = () => { if (raf || document.hidden) return; last = performance.now(); raf = requestAnimationFrame(frame); };
const move = (x, y, el) => { auto = null; P.x = x; P.y = y; P.in = true; P.move = .09; P.k = el && el.closest && el.closest('h1,h2,h3,p,li,td,th,summary') ? .4 : 1; wake(); };   // 글자 위에서는 약하게
size();
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 120); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', size);
if (still) return;
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') move(e.clientX, e.clientY, e.target); }, { passive: true });
addEventListener('touchmove', e => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
addEventListener('pointerdown', e => { if (e.target.closest('a,button,summary,input')) return; waves.push({ x: e.clientX, y: e.clientY, t: 0 }); if (waves.length > 3) waves.shift(); wake(); }, { passive: true });
setTimeout(() => { if (!P.in && scrollY < 200) { auto = { t: 0 }; wake(); } }, 1200);   // 처음 한 번 훑고 지나가 반응하는 배경임을 보인다
})();
