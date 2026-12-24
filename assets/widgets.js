/* Eng Math 2 — interactive figures. Each widget mounts into <div class="w" data-w="name" data-o='{...}'>. */
(function(){
"use strict";
const R = {};
const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();

function canvas(el, h){
  const c = document.createElement('canvas'); c.style.height = h + 'px'; el.appendChild(c);
  const ctx = c.getContext('2d');
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); c.width = c.clientWidth * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); return [c.clientWidth, h]; };
  return { c, ctx, fit };
}
function ctl(el, html){ const d = document.createElement('div'); d.className = 'wc'; d.innerHTML = html; el.appendChild(d); return d; }
function note(el, t){ const d = document.createElement('div'); d.className = 'wn'; d.textContent = t; el.appendChild(d); return d; }
function title(el, t){ if (!t) return; const d = document.createElement('div'); d.className = 'wt'; d.textContent = t; el.appendChild(d); }
function onResize(el, f){ let t; const h = () => { if (!document.body.contains(el)){ removeEventListener('resize', h); return; } clearTimeout(t); t = setTimeout(f, 120); }; addEventListener('resize', h); }

/* generic 2D plot frame */
function frame(ctx, W, H, xr, yr, el, opt = {}){
  const pad = { l: 30, r: 10, t: 10, b: 22 };
  const X = x => pad.l + (x - xr[0]) / (xr[1] - xr[0]) * (W - pad.l - pad.r);
  const Y = y => H - pad.b - (y - yr[0]) / (yr[1] - yr[0]) * (H - pad.t - pad.b);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = css(el, '--rule'); ctx.lineWidth = 1;
  ctx.beginPath();
  if (yr[0] < 0 && yr[1] > 0){ ctx.moveTo(pad.l, Y(0)); ctx.lineTo(W - pad.r, Y(0)); }
  if (xr[0] < 0 && xr[1] > 0){ ctx.moveTo(X(0), pad.t); ctx.lineTo(X(0), H - pad.b); }
  ctx.stroke();
  ctx.fillStyle = css(el, '--ink-3'); ctx.font = '11px ' + css(el, '--ui');
  (opt.xt || []).forEach(([v, l]) => { ctx.fillText(l, X(v) - ctx.measureText(l).width / 2, H - 6); });
  (opt.yt || []).forEach(([v, l]) => { ctx.fillText(l, 2, Y(v) + 4); });
  return { X, Y, pad };
}
function curve(ctx, f, X, Y, a, b, n, color, w, dash){
  ctx.strokeStyle = color; ctx.lineWidth = w || 2; ctx.setLineDash(dash || []); ctx.beginPath();
  let pen = false;
  for (let i = 0; i <= n; i++){ const x = a + (b - a) * i / n, y = f(x); if (!isFinite(y)){ pen = false; continue; } pen ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); pen = true; }
  ctx.stroke(); ctx.setLineDash([]);
}

/* ---------- Fourier partial sums ---------- */
const FS = {
  square: { name: 'Square wave', f: x => x < 0 ? -1 : 1, term: (n, x) => n % 2 ? 4 / (Math.PI * n) * Math.sin(n * x) : 0, a0: 0, yr: [-1.5, 1.5] },
  saw: { name: 'f(x) = x (sawtooth)', f: x => x, term: (n, x) => 2 * Math.pow(-1, n + 1) / n * Math.sin(n * x), a0: 0, yr: [-4, 4] },
  tri: { name: 'f(x) = |x| (triangle)', f: x => Math.abs(x), term: (n, x) => n % 2 ? -4 / (Math.PI * n * n) * Math.cos(n * x) : 0, a0: Math.PI / 2, yr: [-0.5, 3.6] },
  para: { name: 'f(x) = x²', f: x => x * x, term: (n, x) => 4 * Math.pow(-1, n) / (n * n) * Math.cos(n * x), a0: Math.PI * Math.PI / 3, yr: [-1, 11] },
  pulse: { name: 'Pulse on |x| < π/2', f: x => Math.abs(x) < Math.PI / 2 ? 1 : 0, term: (n, x) => 2 / (Math.PI * n) * Math.sin(n * Math.PI / 2) * Math.cos(n * x), a0: 0.5, yr: [-0.4, 1.4] }
};
R.fourier = (el, o) => {
  title(el, o.title || 'Fourier partial sums on [−π, π]');
  const { ctx, fit } = canvas(el, 210);
  const c = ctl(el, `<select aria-label="Function">${Object.entries(FS).map(([k, v]) => `<option value="${k}" ${k === (o.f || 'square') ? 'selected' : ''}>${v.name}</option>`).join('')}</select>
    <label>N</label><input type="range" min="1" max="60" value="${o.n || 5}" aria-label="Number of terms"><output></output>
    <label><input type="checkbox" ${o.periodic ? 'checked' : ''}> show 3 periods</label>
    ${o.filter ? `<select aria-label="Filter" data-k="flt"><option value="none">No filter</option><option value="ces">Cesàro, Z = 1 − |t|</option><option value="ham">Hamming, Z = 0.54 + 0.46 cos πt</option><option value="gau">Gauss, Z = e^(−π²t²)</option></select>` : ''}`);
  const [sel, rng, out, chk] = [c.querySelector('select'), c.querySelector('input[type=range]'), c.querySelector('output'), c.querySelector('input[type=checkbox]')];
  const flt = c.querySelector('[data-k=flt]');
  const ZF = { none: () => 1, ces: t => 1 - t, ham: t => 0.54 + 0.46 * Math.cos(Math.PI * t), gau: t => Math.exp(-Math.PI * Math.PI * t * t) };
  const n1 = note(el, '');
  const draw = () => {
    const [W, H] = fit(); const F = FS[sel.value], N = +rng.value; out.textContent = N;
    const P = chk.checked ? 3 : 1, xr = [-Math.PI * P, Math.PI * P];
    const { X, Y } = frame(ctx, W, H, xr, F.yr, el, { xt: [[-Math.PI, '−π'], [0, '0'], [Math.PI, 'π']] });
    const per = x => { let t = ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return t; };
    curve(ctx, x => F.f(per(x)), X, Y, xr[0], xr[1], 1200, css(el, '--ink-3'), 1.3, [4, 4]);
    const Z = ZF[flt ? flt.value : 'none'];
    curve(ctx, x => { let s = F.a0; for (let n = 1; n <= N; n++) s += Z(n / N) * F.term(n, x); return s; }, X, Y, xr[0], xr[1], 1400, css(el, '--u'), 2.2);
    n1.textContent = `Dashed: the function extended periodically. Solid: the sum through n = ${N}. At a jump the series converges to the midpoint, and near it the overshoot (Gibbs) does not shrink, it only narrows.`;
  };
  [sel, rng, chk, flt].forEach(e => e && e.addEventListener('input', draw)); onResize(el, draw); draw();
};

/* ---------- vector field with divergence / curl hint ---------- */
const VF = {
  source: { name: 'F = x i + y j (source, div = 2)', f: (x, y) => [x, y] },
  rot: { name: 'F = −y i + x j (rotation, curl = 2k)', f: (x, y) => [-y, x] },
  shear: { name: 'F = y i (shear, curl = −k)', f: (x, y) => [y, 0] },
  saddle: { name: 'F = x i − y j (div 0, curl 0)', f: (x, y) => [x, -y] },
  vortex: { name: 'F = (−y i + x j)/(x²+y²) (curl 0 away from origin)', f: (x, y) => { const r = x * x + y * y; return r < 0.05 ? [NaN, NaN] : [-y / r, x / r]; } },
};
R.vfield = (el, o) => {
  title(el, o.title || 'Vector fields: spread versus swirl');
  const { c, ctx, fit } = canvas(el, 300);
  const cc = ctl(el, `<select aria-label="Field">${Object.entries(VF).filter(([k]) => !o.only || o.only.includes(k)).map(([k, v]) => `<option value="${k}" ${k === (o.f || 'source') ? 'selected' : ''}>${v.name}</option>`).join('')}</select>`);
  const sel = cc.querySelector('select');
  note(el, 'Tap or drag on the plot to drop a paddle wheel. It spins when the curl is nonzero there. Arrow length is scaled.');
  let probe = null, ang = 0, raf;
  const draw = () => {
    const [W, H] = fit(); ctx.clearRect(0, 0, W, H);
    const F = VF[sel.value].f, s = Math.min(W, H) / 6.2, cx = W / 2, cy = H / 2;
    ctx.strokeStyle = css(el, '--rule'); ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
    const col = css(el, '--u'); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.4;
    let mx = 0; const pts = [];
    for (let px = 14; px < W; px += 26) for (let py = 14; py < H; py += 26){ const x = (px - cx) / s, y = (cy - py) / s, v = F(x, y); if (!isFinite(v[0])) continue; const m = Math.hypot(v[0], v[1]); mx = Math.max(mx, m); pts.push([px, py, v, m]); }
    pts.forEach(([px, py, v, m]) => { if (!m) return; const L = 9 + 9 * Math.min(1, m / (mx || 1)), ux = v[0] / m, uy = -v[1] / m; const ex = px + ux * L, ey = py + uy * L; ctx.globalAlpha = .35 + .65 * Math.min(1, m / (mx || 1)); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - ux * 5 - uy * 3, ey - uy * 5 + ux * 3); ctx.lineTo(ex - ux * 5 + uy * 3, ey - uy * 5 - ux * 3); ctx.fill(); });
    ctx.globalAlpha = 1;
    if (probe){
      const [px, py] = probe, x = (px - cx) / s, y = (cy - py) / s, h = 1e-3;
      const curl = ((F(x + h, y)[1] - F(x - h, y)[1]) - (F(x, y + h)[0] - F(x, y - h)[0])) / (2 * h);
      const div = ((F(x + h, y)[0] - F(x - h, y)[0]) + (F(x, y + h)[1] - F(x, y - h)[1])) / (2 * h);
      ang += 0.03 * (isFinite(curl) ? curl : 0);
      ctx.strokeStyle = css(el, '--ink'); ctx.lineWidth = 2;
      for (let k = 0; k < 4; k++){ const a = ang + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 16 * Math.cos(a), py - 16 * Math.sin(a)); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(px, py, 16, 0, 7); ctx.stroke();
      ctx.fillStyle = css(el, '--ink'); ctx.font = '12px ' + css(el, '--ui');
      const t = `at (${x.toFixed(1)}, ${y.toFixed(1)}): div ≈ ${div.toFixed(2)}, curl ≈ ${curl.toFixed(2)}`;
      ctx.fillText(t, 8, H - 8);
      raf = requestAnimationFrame(draw);
    }
  };
  const put = e => { const r = c.getBoundingClientRect(); probe = [e.clientX - r.left, e.clientY - r.top]; cancelAnimationFrame(raf); draw(); };
  c.addEventListener('pointerdown', e => { put(e); c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (e.buttons) put(e); });
  sel.addEventListener('input', () => { cancelAnimationFrame(raf); draw(); });
  onResize(el, draw); draw();
};

/* ---------- 1D heat equation (series solution) ---------- */
const HEAT = {
  tri: { name: 'Triangle f(x)', b: n => 8 / (n * n * Math.PI * Math.PI) * Math.sin(n * Math.PI / 2), f: x => x < .5 ? 2 * x : 2 - 2 * x },
  const: { name: 'Constant f(x) = 1', b: n => n % 2 ? 4 / (n * Math.PI) : 0, f: x => 1 },
  bump: { name: 'f(x) = x(1 − x)·4', b: n => n % 2 ? 32 / (Math.pow(n * Math.PI, 3)) : 0, f: x => 4 * x * (1 - x) },
  mix: { name: 'sin πx + ½ sin 5πx', b: n => n === 1 ? 1 : n === 5 ? .5 : 0, f: x => Math.sin(Math.PI * x) + .5 * Math.sin(5 * Math.PI * x) }
};
R.heat = (el, o) => {
  title(el, o.title || 'Heat flow in a bar with both ends held at 0');
  const { ctx, fit } = canvas(el, 210);
  const c = ctl(el, `<select aria-label="Initial temperature">${Object.entries(HEAT).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('')}</select>
    <label>time</label><input type="range" min="0" max="100" value="0" aria-label="Time"><output></output><button class="btn" type="button">Play</button>`);
  const [sel, rng, out, btn] = [c.querySelector('select'), c.querySelector('input'), c.querySelector('output'), c.querySelector('button')];
  note(el, 'u(x,t) = Σ bₙ sin(nπx) e^(−n²π²kt) with L = 1. High modes (wiggles) die first because their decay rate grows like n². Ends stay at 0, so heat leaks out and u → 0.');
  let play = null;
  const draw = () => {
    const [W, H] = fit(); const t = Math.pow(+rng.value / 100, 2) * 0.35, F = HEAT[sel.value]; out.textContent = 't = ' + t.toFixed(3);
    const { X, Y } = frame(ctx, W, H, [0, 1], [-0.15, 1.3], el, { xt: [[0, '0'], [1, 'L']] });
    curve(ctx, F.f, X, Y, 0, 1, 300, css(el, '--ink-3'), 1.2, [4, 4]);
    curve(ctx, x => { let s = 0; for (let n = 1; n <= 80; n++){ const b = F.b(n); if (b) s += b * Math.sin(n * Math.PI * x) * Math.exp(-n * n * Math.PI * Math.PI * t); } return s; }, X, Y, 0, 1, 400, css(el, '--u'), 2.4);
  };
  btn.onclick = () => { if (play){ clearInterval(play); play = null; btn.textContent = 'Play'; return; } if (+rng.value >= 100) rng.value = 0; btn.textContent = 'Pause'; play = setInterval(() => { if (!document.body.contains(el) || +rng.value >= 100){ clearInterval(play); play = null; btn.textContent = 'Play'; return; } rng.value = +rng.value + 1; draw(); }, 50); };
  [sel, rng].forEach(e => e.addEventListener('input', draw)); onResize(el, draw); draw();
};

/* ---------- vibrating string (series, fixed ends) ---------- */
R.wave = (el, o) => {
  title(el, o.title || 'A plucked string with fixed ends');
  const { ctx, fit } = canvas(el, 200);
  const c = ctl(el, `<label>pluck point</label><input type="range" min="10" max="90" value="${o.p || 30}" aria-label="Pluck point"><output></output><button class="btn" type="button">Play</button>`);
  const [rng, out, btn] = [c.querySelector('input'), c.querySelector('output'), c.querySelector('button')];
  note(el, 'y(x,t) = Σ bₙ sin(nπx/L) cos(nπct/L). The initial triangle splits into two halves moving in opposite directions (d’Alembert), reflecting upside down at the fixed ends. One period is 2L/c.');
  let t = 0, raf = null;
  const draw = () => {
    const [W, H] = fit(); const p = +rng.value / 100; out.textContent = p.toFixed(2) + 'L';
    const { X, Y } = frame(ctx, W, H, [0, 1], [-1.2, 1.2], el, { xt: [[0, '0'], [1, 'L']] });
    const b = n => 2 * Math.sin(n * Math.PI * p) / (n * n * Math.PI * Math.PI * p * (1 - p));
    curve(ctx, x => x < p ? x / p : (1 - x) / (1 - p), X, Y, 0, 1, 200, css(el, '--ink-3'), 1, [3, 4]);
    curve(ctx, x => { let s = 0; for (let n = 1; n <= 60; n++) s += b(n) * Math.sin(n * Math.PI * x) * Math.cos(n * Math.PI * t); return s; }, X, Y, 0, 1, 400, css(el, '--u'), 2.4);
  };
  const loop = () => { if (!document.body.contains(el)){ raf = null; return; } t += 0.006; draw(); raf = requestAnimationFrame(loop); };
  btn.onclick = () => { if (raf){ cancelAnimationFrame(raf); raf = null; btn.textContent = 'Play'; } else { btn.textContent = 'Pause'; loop(); } };
  rng.addEventListener('input', () => { t = 0; draw(); }); onResize(el, draw); draw();
};

/* ---------- complex mapping: grid in z-plane and its image ---------- */
const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const CM = {
  sq: { name: 'w = z²', f: z => cmul(z, z), z: [[0, 2], [0, 2]], w: [[-4.5, 4.5], [-.5, 8.5]] },
  exp: { name: 'w = eᶻ', f: z => [Math.exp(z[0]) * Math.cos(z[1]), Math.exp(z[0]) * Math.sin(z[1])], z: [[-1.5, 1], [0, 3.1416]], w: [[-3, 3], [-.5, 3]] },
  inv: { name: 'w = 1/z', f: z => cdiv([1, 0], z), z: [[0.3, 2.3], [-1, 1]], w: [[-.2, 3.6], [-1.8, 1.8]] },
  joukowski: { name: 'w = z + 1/z', f: z => { const i = cdiv([1, 0], z); return [z[0] + i[0], z[1] + i[1]]; }, z: [[-2, 2], [0.15, 2]], w: [[-4.5, 4.5], [-.3, 3]] },
  bil: { name: 'w = (z − i)/(z + i)', f: z => cdiv([z[0], z[1] - 1], [z[0], z[1] + 1]), z: [[-2, 2], [0.05, 3]], w: [[-1.3, 1.3], [-1.3, 1.3]] }
};
R.cmap = (el, o) => {
  title(el, o.title || 'How a complex function moves the plane');
  const { ctx, fit } = canvas(el, 250);
  const c = ctl(el, `<select aria-label="Mapping">${Object.entries(CM).filter(([k]) => !o.only || o.only.includes(k)).map(([k, v]) => `<option value="${k}" ${k === (o.f || 'sq') ? 'selected' : ''}>${v.name}</option>`).join('')}</select>`);
  const sel = c.querySelector('select');
  note(el, 'Left: a grid in the z-plane. Right: its image. Grid lines still meet at right angles wherever f′(z) ≠ 0, which is what "conformal" means.');
  const draw = () => {
    const [W, H] = fit(); ctx.clearRect(0, 0, W, H);
    const M = CM[sel.value], half = W / 2 - 6;
    const panel = (x0, rx, ry) => { const s = Math.min(half / (rx[1] - rx[0]), (H - 10) / (ry[1] - ry[0])); return p => [x0 + (p[0] - rx[0]) * s, H - 5 - (p[1] - ry[0]) * s]; };
    const P1 = panel(0, M.z[0], M.z[1]), P2 = panel(half + 12, M.w[0], M.w[1]);
    ctx.strokeStyle = css(el, '--rule'); ctx.strokeRect(0.5, 0.5, half, H - 1); ctx.strokeRect(half + 12.5, 0.5, half, H - 1);
    const u = css(el, '--u'), k = css(el, '--ink-3');
    const N = 10, S = 80;
    const line = (g, P, col, f) => { ctx.strokeStyle = col; ctx.beginPath(); let pen = false; for (let i = 0; i <= S; i++){ let z = g(i / S); if (f) z = f(z); if (!isFinite(z[0]) || Math.abs(z[0]) > 50 || Math.abs(z[1]) > 50){ pen = false; continue; } const q = P(z); pen ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); pen = true; } ctx.stroke(); };
    ctx.lineWidth = 1.2;
    for (let j = 0; j <= N; j++){
      const x = M.z[0][0] + (M.z[0][1] - M.z[0][0]) * j / N, y = M.z[1][0] + (M.z[1][1] - M.z[1][0]) * j / N;
      line(t => [x, M.z[1][0] + (M.z[1][1] - M.z[1][0]) * t], P1, u); line(t => [M.z[0][0] + (M.z[0][1] - M.z[0][0]) * t, y], P1, k);
      line(t => [x, M.z[1][0] + (M.z[1][1] - M.z[1][0]) * t], P2, u, M.f); line(t => [M.z[0][0] + (M.z[0][1] - M.z[0][0]) * t, y], P2, k, M.f);
    }
    ctx.fillStyle = css(el, '--ink-2'); ctx.font = '12px ' + css(el, '--ui'); ctx.fillText('z-plane', 6, 15); ctx.fillText('w-plane', half + 18, 15);
  };
  sel.addEventListener('input', draw); onResize(el, draw); draw();
};

/* ---------- special functions plotter ---------- */
function legendre(n, x){ let p0 = 1, p1 = x; if (n === 0) return 1; for (let k = 1; k < n; k++){ const p2 = ((2 * k + 1) * x * p1 - k * p0) / (k + 1); p0 = p1; p1 = p2; } return p1; }
function besselJ(nu, x){ // series, fine for x < ~25
  let s = 0, term = Math.pow(x / 2, nu) / gamma(nu + 1);
  for (let k = 0; k < 80; k++){ s += term; term *= -(x * x / 4) / ((k + 1) * (k + 1 + nu)); if (Math.abs(term) < 1e-16) break; }
  return s;
}
function gamma(z){ if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z)); z -= 1; const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; let x = c[0]; for (let i = 1; i < g + 2; i++) x += c[i] / (z + i); const t = z + g + 0.5; return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x; }
window.EMmath = { legendre, besselJ, gamma };
R.special = (el, o) => {
  const kind = o.kind || 'legendre';
  title(el, kind === 'legendre' ? 'Legendre polynomials Pₙ(x)' : 'Bessel functions Jₙ(x)');
  const { ctx, fit } = canvas(el, 230);
  const c = ctl(el, `<label>highlight n</label><input type="range" min="0" max="${kind === 'legendre' ? 8 : 5}" value="${kind === 'legendre' ? 3 : 0}"><output></output>`);
  const [rng, out] = [c.querySelector('input'), c.querySelector('output')];
  const n1 = note(el, '');
  const draw = () => {
    const [W, H] = fit(); const h = +rng.value; out.textContent = h;
    if (kind === 'legendre'){
      const { X, Y } = frame(ctx, W, H, [-1, 1], [-1.15, 1.15], el, { xt: [[-1, '−1'], [0, '0'], [1, '1']], yt: [[1, '1'], [-1, '−1']] });
      for (let n = 0; n <= 8; n++) if (n !== h) curve(ctx, x => legendre(n, x), X, Y, -1, 1, 300, css(el, '--rule'), 1.2);
      curve(ctx, x => legendre(h, x), X, Y, -1, 1, 400, css(el, '--u'), 2.6);
      n1.textContent = `P${h} has exactly ${h} zeros in (−1, 1), Pₙ(1) = 1 and Pₙ(−1) = (−1)ⁿ. Different Pₙ are orthogonal on [−1, 1].`;
    } else {
      const { X, Y } = frame(ctx, W, H, [0, 20], [-0.5, 1.05], el, { xt: [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20']], yt: [[1, '1']] });
      for (let n = 0; n <= 5; n++) if (n !== h) curve(ctx, x => besselJ(n, x), X, Y, 0, 20, 400, css(el, '--rule'), 1.2);
      curve(ctx, x => besselJ(h, x), X, Y, 0, 20, 500, css(el, '--u'), 2.6);
      const z = []; let prev = besselJ(h, 0.01); for (let x = 0.02; x < 20 && z.length < 4; x += 0.01){ const v = besselJ(h, x); if (prev * v < 0) z.push(x.toFixed(2)); prev = v; }
      n1.textContent = `J${h} looks like a damped cosine with amplitude about √(2/(πx)). First positive zeros: ${z.join(', ')}. These zeros set the drum's frequencies.`;
    }
  };
  rng.addEventListener('input', draw); onResize(el, draw); draw();
};

/* ---------- drum (circular membrane) mode shape as a shaded disk ---------- */
const J0Z = [[2.4048, 5.5201, 8.6537], [3.8317, 7.0156, 10.1735], [5.1356, 8.4172, 11.6198]];
R.drum = (el, o) => {
  title(el, o.title || 'Normal modes of a circular drum');
  const { ctx, fit } = canvas(el, 240);
  const c = ctl(el, `<label>n (angular)</label><select>${[0, 1, 2].map(n => `<option>${n}</option>`).join('')}</select><label>k (radial)</label><select>${[1, 2, 3].map(n => `<option>${n}</option>`).join('')}</select><button class="btn" type="button">Play</button>`);
  const [sn, sk] = c.querySelectorAll('select'), btn = c.querySelector('button');
  const n1 = note(el, '');
  let t = 0, raf = null, img = null;
  const shape = () => { const n = +sn.value, k = +sk.value, j = J0Z[n][k - 1]; const S = 120; img = { S, d: new Float32Array(S * S) };
    for (let i = 0; i < S; i++) for (let m = 0; m < S; m++){ const x = (m / (S - 1)) * 2 - 1, y = (i / (S - 1)) * 2 - 1, r = Math.hypot(x, y); img.d[i * S + m] = r > 1 ? NaN : besselJ(n, j * r) * Math.cos(n * Math.atan2(y, x)); }
    n1.textContent = `z = Jₙ(jₙₖ r/R) cos(nθ) cos(jₙₖ c t/R), with jₙₖ = ${j}. Nodal circles: ${k - 1}. Nodal diameters: ${n}. Frequencies are not whole-number multiples of the lowest one, which is why a drum does not sound like a string.`; };
  const draw = () => {
    const [W, H] = fit(); ctx.clearRect(0, 0, W, H); if (!img) shape();
    const D = Math.min(W, H) - 8, x0 = (W - D) / 2, y0 = (H - D) / 2, S = img.S, cell = D / S, amp = Math.cos(t);
    const u = css(el, '--u'), r2 = css(el, '--pde');
    for (let i = 0; i < S; i++) for (let m = 0; m < S; m++){ const v = img.d[i * S + m] * amp; if (!isFinite(v)) continue; ctx.fillStyle = v >= 0 ? u : r2; ctx.globalAlpha = Math.min(1, Math.abs(v) * 1.6); ctx.fillRect(x0 + m * cell, y0 + i * cell, cell + .6, cell + .6); }
    ctx.globalAlpha = 1; ctx.strokeStyle = css(el, '--ink-3'); ctx.beginPath(); ctx.arc(W / 2, H / 2, D / 2, 0, 7); ctx.stroke();
  };
  const loop = () => { if (!document.body.contains(el)){ raf = null; return; } t += 0.06; draw(); raf = requestAnimationFrame(loop); };
  btn.onclick = () => { if (raf){ cancelAnimationFrame(raf); raf = null; btn.textContent = 'Play'; } else { btn.textContent = 'Pause'; loop(); } };
  [sn, sk].forEach(s => s.addEventListener('input', () => { shape(); draw(); })); onResize(el, draw); draw();
};

/* ---------- Fourier transform pair: pulse width vs spectrum width ---------- */
R.ftpulse = (el, o) => {
  title(el, o.title || 'Narrow in time means wide in frequency');
  const { ctx, fit } = canvas(el, 220);
  const c = ctl(el, `<label>half-width k</label><input type="range" min="2" max="40" value="10"><output></output>`);
  const [rng, out] = [c.querySelector('input'), c.querySelector('output')];
  note(el, 'Left: f(t) = 1 for |t| ≤ k, else 0. Right: its transform f̂(ω) = 2 sin(kω)/ω. Shrinking the pulse spreads the spectrum.');
  const draw = () => {
    const [W, H] = fit(); ctx.clearRect(0, 0, W, H); const k = +rng.value / 10; out.textContent = k.toFixed(1);
    const half = W / 2 - 6;
    ctx.save(); let f = frame(ctx, half, H, [-4, 4], [-0.3, 1.3], el, { xt: [[-4, '−4'], [0, '0'], [4, '4']] }); curve(ctx, t => Math.abs(t) <= k ? 1 : 0, f.X, f.Y, -4, 4, 800, css(el, '--u'), 2.2); ctx.restore();
    ctx.save(); ctx.translate(half + 12, 0); const g = frame(ctx, half, H, [-12, 12], [-2.2, 8.4], el, { xt: [[-10, '−10'], [0, '0'], [10, '10']] }); ctx.clearRect(-1, 0, 0, 0); curve(ctx, w => Math.abs(w) < 1e-9 ? 2 * k : 2 * Math.sin(k * w) / w, g.X, g.Y, -12, 12, 900, css(el, '--u'), 2.2); ctx.restore();
  };
  rng.addEventListener('input', draw); onResize(el, draw); draw();
};

/* ---------- Laplace on a disk: Poisson integral from boundary data ---------- */
R.diskheat = (el, o) => {
  title(el, o.title || 'Steady temperature in a disk from its edge values');
  const { ctx, fit } = canvas(el, 250);
  const c = ctl(el, `<select><option value="half">Top half edge 1, bottom 0</option><option value="cos">Edge f(θ) = cos 3θ</option><option value="spot">Hot spot on the edge</option></select>`);
  const sel = c.querySelector('select');
  note(el, 'u(r,θ) = a₀/2 + Σ (r/R)ⁿ (aₙ cos nθ + bₙ sin nθ). Each boundary wiggle fades toward the center like rⁿ, and the center value is the average of the edge.');
  const draw = () => {
    const [W, H] = fit(); ctx.clearRect(0, 0, W, H);
    const f = { half: th => (Math.sin(th) > 0 ? 1 : 0), cos: th => Math.cos(3 * th) * .5 + .5, spot: th => Math.exp(-8 * (1 - Math.cos(th - 1)))}[sel.value];
    const M = 256, a = [], b = []; for (let n = 0; n < 40; n++){ let A = 0, B = 0; for (let j = 0; j < M; j++){ const th = 2 * Math.PI * j / M; A += f(th) * Math.cos(n * th); B += f(th) * Math.sin(n * th); } a.push(2 * A / M); b.push(2 * B / M); }
    const D = Math.min(W, H) - 8, x0 = (W - D) / 2, y0 = (H - D) / 2, S = 90, cell = D / S;
    const hot = css(el, '--pde'), cold = css(el, '--vec');
    for (let i = 0; i < S; i++) for (let m = 0; m < S; m++){
      const x = m / (S - 1) * 2 - 1, y = 1 - i / (S - 1) * 2, r = Math.hypot(x, y); if (r > 1) continue; const th = Math.atan2(y, x);
      let u = a[0] / 2; for (let n = 1; n < 40; n++){ const rn = Math.pow(r, n); u += rn * (a[n] * Math.cos(n * th) + b[n] * Math.sin(n * th)); }
      ctx.fillStyle = u > .5 ? hot : cold; ctx.globalAlpha = Math.min(1, Math.abs(u - .5) * 2 + .05); ctx.fillRect(x0 + m * cell, y0 + i * cell, cell + .6, cell + .6);
    }
    ctx.globalAlpha = 1; ctx.strokeStyle = css(el, '--ink-3'); ctx.beginPath(); ctx.arc(W / 2, H / 2, D / 2, 0, 7); ctx.stroke();
  };
  sel.addEventListener('input', draw); onResize(el, draw); draw();
};

window.EMW = {
  mount(root){
    root.querySelectorAll('.w[data-w]:not([data-on])').forEach(el => {
      const f = R[el.dataset.w]; if (!f) return; el.dataset.on = 1;
      let o = {}; try { o = el.dataset.o ? JSON.parse(el.dataset.o) : {}; } catch(e){}
      try { f(el, o); } catch(e){ console.warn('widget', el.dataset.w, e); }
    });
  }
};
})();
