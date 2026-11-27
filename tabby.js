// Pet Hostage kitten art (copied from app/art.js), recolored as a silver tabby.
// Drawing primitives, 36x38 layout, and happy-mood idle are unchanged.
(function (global) {
  function grid(w, h) { return { w, h, a: new Array(w * h).fill(null) }; }
  function set(g, x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < g.w && y < g.h) g.a[y * g.w + x] = c; }
  function get(g, x, y) { return x >= 0 && y >= 0 && x < g.w && y < g.h ? g.a[y * g.w + x] : null; }
  function ell(g, cx, cy, rx, ry, c, opt = {}) {
    for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++)
      for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
        const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy > 1) continue;
        if (opt.lower && y + 0.5 < cy) continue;
        if (opt.upper && y + 0.5 > cy) continue;
        let col = c;
        if (opt.shade) { const sx = (x + 0.5 - cx + opt.sd) / rx, sy = (y + 0.5 - cy + opt.sd) / ry; if (sx * sx + sy * sy > 1) col = opt.shade; }
        set(g, x, y, col);
      }
  }
  function tri(g, x1, y1, x2, y2, x3, y3, c) {
    const minX = Math.floor(Math.min(x1, x2, x3)), maxX = Math.ceil(Math.max(x1, x2, x3)), minY = Math.floor(Math.min(y1, y2, y3)), maxY = Math.ceil(Math.max(y1, y2, y3));
    const s = (ax, ay, bx, by, px, py) => (bx - ax) * (py - ay) - (by - ay) * (px - ax);
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const px = x + 0.5, py = y + 0.5, a = s(x1, y1, x2, y2, px, py), b = s(x2, y2, x3, y3, px, py), d = s(x3, y3, x1, y1, px, py);
      if ((a >= 0 && b >= 0 && d >= 0) || (a <= 0 && b <= 0 && d <= 0)) set(g, x, y, c);
    }
  }
  function outline(g, c) {
    const add = [];
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      if (get(g, x, y)) continue;
      if (get(g, x - 1, y) || get(g, x + 1, y) || get(g, x, y - 1) || get(g, x, y + 1)) add.push([x, y]);
    }
    for (const [x, y] of add) set(g, x, y, c);
  }
  const pointyEar = (g, x, baseY, h, half, lean, col, inner, tip) => {
    tri(g, x - half, baseY, x + half, baseY, x + lean, baseY - h, col);
    if (inner) tri(g, x - half + 1.6, baseY - 0.5, x + half - 1.6, baseY - 0.5, x + lean * 0.8, baseY - h + 2.6, inner);
    if (tip) { set(g, x + lean, baseY - h - 1, tip); set(g, x + lean - 1, baseY - h, tip); set(g, x + lean + 1, baseY - h - 1.5, tip); }
  };
  const CX = 18, HY = 18, HRX = 13, HRY = 10.5, M = x => 35 - x, MC = c => 36 - c;
  const stampL = (g, l) => { for (let i = 0; i < l.a.length; i++) if (l.a[i]) g.a[i] = l.a[i]; };
  function layer(g, draw, oc) { const l = grid(g.w, g.h); draw(l); if (oc) outline(l, oc); stampL(g, l); return l; }
  function stroke(g, pts, r0, r1, col) {
    const L = []; let tot = 0;
    for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(l); tot += l; }
    let acc = 0;
    for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.ceil(L[i] * 3);
      for (let k = 0; k <= n; k++) { const f = (acc + L[i] * k / n) / tot; ell(g, x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, r0 + (r1 - r0) * f, r0 + (r1 - r0) * f, col); }
      acc += L[i]; }
  }
  function pat(g, x, y, rows, map = {}) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = r[i]; if (c !== '.') set(g, x + i, y + j, map[c] || c); } }); }
  const both = (g, x, y, c) => { set(g, x, y, c); set(g, M(x), y, c); };

  const FIX = { t: '#ffffff', s: '#7fcfff', S: '#c4ecff', y: '#ffe27a', o: '#ff9a2a',
    x: '#4a2236', X: '#c4405e', v: '#f6efdc', V: '#d9c9a6', a: '#f2bd86', A: '#d1925c', z: '#1d1622', Z: '#3a3040' };
  const EYE = { e: '#2e1d45', i: '#5a48a6', I: '#9a86ea', j: '#d6ccff' };
  const EYES = {
    open: ['.eee.', 'ettee', 'ettee', 'eeiie', 'eiiIe', 'eiItI', '.IjI.'],
    squint: ['.....', '.....', '.eee.', 'e...e', '.....'],
    blink: ['.....', '.....', '.....', 'eeeee', '.....'],
  };

  // Original Pet Hostage kitten pal (lavender) recolored to a soft silver-grey tabby.
  // Cute features kept: pink ears/blush/nose, teal sparkly eyes, w-mouth, markings.
  const TABBY = {
    k: '#5c6068',
    w: '#dfe2e8',
    g: '#c4c8d0',
    d: '#8a8f9a',
    c: '#f6f7fa',
    p: '#ffb7cf',
    P: '#ff8fb0',
    q: '#ffa8c4',
    m: '#6a4060',
    e: '#1e2a3a',
    i: '#2f6a8a',
    I: '#5ab0d0',
    j: '#bdeeff',
  };

  const kitten = {
    pal: TABBY,
    back(l, t) { const sw = Math.sin(t * 2) * 1; stroke(l, [[25, 34], [30, 32], [32.5 + sw, 26], [31.5 + sw, 21]], 1.7, 1.9, 'w'); ell(l, 31.5 + sw, 21, 1.9, 1.9, 'd'); },
    ears(l, t, dr) { const d = dr * 2; pointyEar(l, 9.5, 12, 9.5, 4.4, -1.6 - d, 'w', 'p'); pointyEar(l, MC(9.5), 12, 9.5, 4.4, 1.6 + d, 'w', 'p'); },
    head(g) { for (const x of [15, 17, 18, 20]) { set(g, x, 8, 'd'); set(g, x, 9, 'd'); } set(g, 17, 10, 'd'); set(g, 18, 10, 'd');
      for (const [x, y] of [[5, 16], [6, 16], [5, 18], [6, 18]]) both(g, x, y, 'd'); ell(g, CX, 23.5, 4.6, 2.6, 'c'); },
    belly: 'c', whiskers: true,
  };

  function tabby(t) {
    const sp = kitten, g = grid(36, 38), k = 'k', dr = 0, sway = 0;
    const fL = 0, fR = 0, feet = 'w';
    layer(g, l => sp.back(l, t), k);
    layer(g, l => sp.ears(l, t, dr, sway), k);
    layer(g, l => { ell(l, 12.8 + fL, 35.2 - Math.max(0, fL), 3.3, 1.9, feet, { shade: 'g', sd: 0.7 }); ell(l, 23.2 + fR, 35.2 - Math.max(0, fR), 3.3, 1.9, feet, { shade: 'g', sd: 0.7 }); }, k);
    layer(g, l => { ell(l, CX, 31.2, 7.6, 5.6, 'w', { shade: 'g', sd: 1.4 }); if (sp.belly) ell(l, CX, 32.2, 4, 3.2, sp.belly); }, k);
    layer(g, l => ell(l, CX, HY, HRX, HRY, 'w', { shade: 'g', sd: 1.3 }), k);
    if (sp.head) sp.head(g, t);
    const cheer = Math.sin(t * 5) > 0.3;
    const [px, py] = cheer ? [7.5, 26] : [15, 30.4], arms = 'w';
    layer(g, l => { ell(l, px, py, 1.7, 1.5, arms); ell(l, MC(px), py, 1.7, 1.5, arms); }, k);
    const eyeX = 9, eyeY = 17;
    const blink = (t % 4.2) < 0.13;
    let ep = EYES.open;
    if (blink) ep = EYES.blink;
    else if (Math.sin(t * 1.3) > 0.85) ep = EYES.squint;
    pat(g, eyeX, eyeY, ep); pat(g, M(eyeX + 4), eyeY, ep);
    if (ep === EYES.open) both(g, eyeX - 1, eyeY + 1, 'e');
    const bx = 7.6, by = 23.6;
    ell(g, bx, by, 2.5, 1.3, 'q'); ell(g, MC(bx), by, 2.5, 1.3, 'q'); both(g, Math.round(bx - 0.6), Math.round(by - 0.6), 't');
    if (sp.whiskers) for (const [x, y] of [[3, 22], [4, 22], [3, 24], [4, 24]]) both(g, x, y, 'd');
    set(g, 17, 21, 'P'); set(g, 18, 21, 'P');
    const y = 0;
    for (const [x, dy] of [[15, 1], [17, 1], [18, 1], [20, 1], [16, 2], [19, 2]]) set(g, x, 21 + y + dy, 'm');
    g.pal = { ...FIX, ...EYE, n: '#ff8fa8', N: '#d86a8e', c: '#fff6ea', d: '#8a8098', ...sp.pal };
    g.alpha = 1;
    return g;
  }

  function blit(ctx, g, ox, oy) {
    ctx.save(); ctx.globalAlpha = g.alpha ?? 1;
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      const c = g.a[y * g.w + x]; if (!c) continue;
      ctx.fillStyle = g.pal[c] || c;
      ctx.fillRect(Math.round(ox) + x, Math.round(oy) + y, 1, 1);
    }
    ctx.restore();
  }

  global.SilverTabby = { tabby, blit, W: 36, H: 38 };
})(window);
