/* Charts for explanations and practice pictures. Drawn as SVG from each skill's numbers; no outside library.
   Colours come from the Margin tokens so light and dark themes both work. */
(function () {
  const S = window.STATS || {};
  const W = 480, H = 210, L = 26, R = 14, T = 18, B = 36;
  const st = (k, v) => `style="${k}:var(${v})"`;
  const f = (x, d = 2) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const f4 = x => f(x, 4);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lin = (d0, d1, r0, r1) => v => r0 + (v - d0) / (d1 - d0) * (r1 - r0);
  const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(Math.abs(v) || 1))); return Math.round(v / p * 10) / 10 * p; };
  const normPdf = (x, mu, sd) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
  const tPdf = (x, df) => Math.exp(S.lgamma((df + 1) / 2) - S.lgamma(df / 2) - 0.5 * Math.log(df * Math.PI) - (df + 1) / 2 * Math.log(1 + x * x / df));
  const chiPdf = (x, k) => x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - S.lgamma(k / 2));
  const fPdf = (x, a, b) => x <= 0 ? 0 : Math.exp(0.5 * (a * Math.log(a * x) + b * Math.log(b) - (a + b) * Math.log(a * x + b)) - Math.log(x) - (S.lgamma(a / 2) + S.lgamma(b / 2) - S.lgamma((a + b) / 2)));
  const fig = (body, label, cap, ctl = '') => `<figure class="viz" aria-label="${esc(label)}">${ctl}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${body}</svg>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  const axis = (x0, x1, y, ticks, X, fmt) => `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" ${st('stroke', '--ink-muted')} stroke-width="1"/>` + ticks.map(t => `<line x1="${X(t)}" x2="${X(t)}" y1="${y}" y2="${y + 4}" ${st('stroke', '--ink-muted')}/><text x="${X(t)}" y="${y + 17}" text-anchor="middle">${fmt(t)}</text>`).join('');

  /* a continuous curve with an optional shaded region [lo, hi] (null = open end) */
  function curve(pdf, x0, x1, lo, hi, opts = {}) {
    const N = 160, xs = Array.from({ length: N + 1 }, (_, i) => x0 + (x1 - x0) * i / N);
    const ys = xs.map(pdf), ymax = opts.ymax || Math.max(...ys.filter(isFinite)) * 1.08;
    const X = lin(x0, x1, L, W - R), Y = lin(0, ymax, H - B, T);
    const pts = xs.map((x, i) => `${X(x).toFixed(1)},${Y(Math.min(ys[i], ymax)).toFixed(1)}`).join(' ');
    let shade = '';
    const shadeOne = (a, b) => { const sx = xs.filter(x => x >= a && x <= b); if (sx.length < 2) return ''; return `<polygon points="${X(a).toFixed(1)},${Y(0)} ${sx.map(x => `${X(x).toFixed(1)},${Y(Math.min(pdf(x), ymax)).toFixed(1)}`).join(' ')} ${X(b).toFixed(1)},${Y(0)}" ${st('fill', '--chart-main')} fill-opacity="0.28"/>`; };
    if (lo != null || hi != null) shade = shadeOne(lo == null ? x0 : Math.max(lo, x0), hi == null ? x1 : Math.min(hi, x1));
    (opts.extra || []).forEach(([a, b]) => { shade += shadeOne(a, b); });
    return { X, Y, svg: shade + `<polyline points="${pts}" fill="none" ${st('stroke', '--ink')} stroke-width="1.6"/>` };
  }
  const mark = (X, Y, x, label, y0 = H - B, strong) => `<line x1="${X(x)}" x2="${X(x)}" y1="${T + 6}" y2="${y0}" ${st('stroke', strong ? '--accent' : '--ink-muted')} stroke-dasharray="4 3"/>${label ? `<text x="${X(x)}" y="${T + 2}" text-anchor="middle" class="k">${esc(label)}</text>` : ''}`;

  function normal(s) {
    const { mu, sd } = s, x0 = mu - 3.6 * sd, x1 = mu + 3.6 * sd;
    if (s.bands) {
      const c = curve(x => normPdf(x, mu, sd), x0, x1, null, null, { extra: [[mu - sd, mu + sd]] });
      const ticks = [-3, -2, -1, 0, 1, 2, 3].map(k => mu + k * sd);
      const br = (k, y, txt) => `<line x1="${c.X(mu - k * sd)}" x2="${c.X(mu + k * sd)}" y1="${y}" y2="${y}" ${st('stroke', '--accent')} stroke-width="1.5"/><text x="${c.X(mu)}" y="${y - 5}" text-anchor="middle" class="k">${txt}</text>`;
      return fig(c.svg + axis(L, W - R, H - B, ticks, c.X, t => f(t, 0)) + br(1, 112, 'about 68%') + br(2, 70, 'about 95%') + br(3, 32, 'about 99.7%'), `Normal curve N(${mu}, ${sd}) with the 68, 95 and 99.7 percent ranges`, `X ~ N(${mu}, ${sd}): about 68% of values within one standard deviation, 95% within two, 99.7% within three.`);
    }
    const c = curve(x => normPdf(x, mu, sd), x0, x1, s.lo, s.hi);
    const pr = (s.hi == null ? 1 : S.normCdf((s.hi - mu) / sd)) - (s.lo == null ? 0 : S.normCdf((s.lo - mu) / sd));
    const ticks = [-3, -2, -1, 0, 1, 2, 3].map(k => mu + k * sd);
    let body = c.svg + axis(L, W - R, H - B, ticks, c.X, t => f(t, Math.abs(sd) < 1 ? 2 : 0));
    if (s.lo != null) body += mark(c.X, c.Y, s.lo, s.loLabel || f(s.lo, s.dp || 0), H - B, true);
    if (s.hi != null) body += mark(c.X, c.Y, s.hi, s.hiLabel || f(s.hi, s.dp || 0), H - B, true);
    const what = s.lo != null && s.hi != null ? `P(${f(s.lo, s.dp || 0)} < ${s.xv || 'X'} < ${f(s.hi, s.dp || 0)})` : s.lo != null ? `P(${s.xv || 'X'} > ${f(s.lo, s.dp || 0)})` : s.hi != null ? `P(${s.xv || 'X'} < ${f(s.hi, s.dp || 0)})` : '';
    const zs = [s.lo, s.hi].filter(v => v != null).map(v => `z = ${f((v - mu) / sd)}`).join(', ');
    const cap = s.cap || `${s.xv === 'x̄' ? `Sample means ~ N(${f(mu, 0)}, ${f(sd, 3)})` : `X ~ N(${f(mu, mu % 1 ? 2 : 0)}, ${f(sd, sd % 1 ? 2 : 0)})`}. Shaded: ${what} = ${f4(pr)}${zs ? ` (${zs})` : ''}.`;
    return fig(body, cap, cap);
  }
  function tail(s) {
    const z = s.z, two = s.side === 'two', x0 = -3.8, x1 = 3.8;
    const pdf = x => normPdf(x, 0, 1);
    let c, cap;
    if (s.crit != null) {
      const cr = s.crit;
      c = curve(pdf, x0, x1, null, null, { extra: two ? [[x0, -cr], [cr, x1]] : s.side === 'left' ? [[x0, -cr]] : [[cr, x1]] });
      cap = `Shaded: the rejection region for α = ${s.alpha} (${two ? `two tails, ±${f(cr)}` : `${s.side} tail, ${s.side === 'left' ? '−' : ''}${f(cr)}`}).${z != null ? ` The test statistic ${f(z)} ${Math.abs(z) > cr && (two || (s.side === 'right' ? z > 0 : z < 0)) ? 'falls in it: reject H₀' : 'falls outside it: do not reject H₀'}.` : ''}`;
    } else {
      c = curve(pdf, x0, x1, s.side === 'left' ? null : Math.abs(z), s.side === 'left' ? -Math.abs(z) : null);
      cap = `Shaded: the p-value, the area beyond Zc = ${f(z)} in the ${s.side} tail = ${f4(1 - S.normCdf(Math.abs(z)))}.`;
    }
    let body = c.svg + axis(L, W - R, H - B, [-3, -2, -1, 0, 1, 2, 3], c.X, t => f(t, 0));
    if (z != null) body += mark(c.X, c.Y, Math.max(x0, Math.min(x1, z)), `Zc = ${f(z)}`, H - B, true);
    return fig(body, cap, cap);
  }
  function unif(s) {
    const { a, b } = s, pad = (b - a) * 0.12, X = lin(a - pad, b + pad, L, W - R), h = 1 / (b - a), Y = lin(0, h * 1.6, H - B, T);
    const lo = s.lo == null ? a : s.lo, hi = s.hi == null ? b : s.hi;
    let body = `<rect x="${X(lo)}" y="${Y(h)}" width="${X(hi) - X(lo)}" height="${Y(0) - Y(h)}" ${st('fill', '--chart-main')} fill-opacity="0.28"/>`;
    body += `<polyline points="${X(a - pad)},${Y(0)} ${X(a)},${Y(0)} ${X(a)},${Y(h)} ${X(b)},${Y(h)} ${X(b)},${Y(0)} ${X(b + pad)},${Y(0)}" fill="none" ${st('stroke', '--ink')} stroke-width="1.6"/>`;
    const ticks = [...new Set([a, b, lo, hi])].sort((p, q) => p - q);
    body += axis(L, W - R, H - B, ticks, X, t => f(t, t % 1 ? 1 : 0)) + `<text x="${X(a) + 4}" y="${Y(h) - 6}">height 1/(${f(b, 0)} − ${f(a, 0)})</text>`;
    const pr = (hi - lo) / (b - a), cap = s.cap || `X ~ U(${a}, ${b}). Shaded area = (${f(hi, hi % 1 ? 1 : 0)} − ${f(lo, lo % 1 ? 1 : 0)}) × 1/(${b} − ${a}) = ${f4(pr)}.`;
    return fig(body, cap, cap);
  }
  function expo(s) {
    const m = s.m, x1 = Math.max(5 / m, (s.hi || s.lo || 0) * 1.3);
    const c = curve(x => m * Math.exp(-m * x), 0, x1, s.lo == null ? 0 : s.lo, s.hi);
    const lo = s.lo == null ? 0 : s.lo, pr = Math.exp(-m * lo) - (s.hi == null ? 0 : Math.exp(-m * s.hi));
    const ticks = Array.from({ length: 6 }, (_, i) => nice(x1 * i / 5));
    let body = c.svg + axis(L, W - R, H - B, ticks, c.X, t => f(t, t % 1 ? 1 : 0));
    if (s.lo) body += mark(c.X, c.Y, s.lo, f(s.lo, 0), H - B, true);
    if (s.hi != null) body += mark(c.X, c.Y, s.hi, f(s.hi, 0), H - B, true);
    const cap = s.cap || `X ~ Exp(${f(m, 3)}), mean ${f(1 / m, 1)}. Shaded area = ${f4(pr)}.`;
    return fig(body, cap, cap);
  }
  function bars(vals, labels, hl, cap, overlay) {
    const n = vals.length, ymax = Math.max(...vals) * 1.15, bw = (W - L - R) / n, Y = lin(0, ymax, H - B, T);
    let body = vals.map((v, i) => `<rect x="${(L + i * bw + bw * 0.12).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(bw * 0.76).toFixed(1)}" height="${(Y(0) - Y(v)).toFixed(1)}" ${st('fill', hl && hl(i) ? '--chart-main' : '--chart-context')} fill-opacity="${hl && hl(i) ? 0.85 : 0.45}"><title>${esc(labels[i])}: ${f4(v)}</title></rect>`).join('');
    const every = Math.ceil(n / 16);
    body += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" ${st('stroke', '--ink-muted')}/>` + labels.map((t, i) => i % every ? '' : `<text x="${(L + i * bw + bw / 2).toFixed(1)}" y="${H - B + 17}" text-anchor="middle">${esc(t)}</text>`).join('');
    if (overlay) { const pts = overlay.map(([i, v]) => `${(L + i * bw + bw / 2).toFixed(1)},${Y(v).toFixed(1)}`).join(' '); body += `<polyline points="${pts}" fill="none" ${st('stroke', '--ink')} stroke-width="1.6"/>`; }
    return fig(body, cap, cap);
  }
  function pmf(s) {
    let xs, ps, name;
    if (s.dist === 'binom') { xs = [...Array(s.n + 1).keys()]; ps = xs.map(x => S.binomPmf(s.n, s.p, x)); name = `B(${s.n}, ${s.p})`; }
    else if (s.dist === 'geom') { xs = Array.from({ length: s.max || 12 }, (_, i) => i + 1); ps = xs.map(x => S.geomPmf(s.p, x)); name = `G(${s.p})`; }
    else if (s.dist === 'pois') { xs = [...Array(s.max || 13).keys()]; ps = xs.map(x => S.poisPmf(s.mu, x)); name = `P(${s.mu})`; }
    else { xs = s.xs; ps = s.ps; name = 'the distribution'; }
    const hl = s.hl ? i => xs[i] >= s.hl[0] && xs[i] <= s.hl[1] : null;
    const tot = hl ? ps.filter((p, i) => hl(i)).reduce((a, b) => a + b, 0) : 0;
    const cap = s.cap || `X ~ ${name}. ${hl ? `Highlighted: P(${s.hl[0] === s.hl[1] ? `X = ${s.hl[0]}` : `${s.hl[0]} ≤ X ≤ ${s.hl[1]}`}) = ${f4(tot)}.` : ''}`;
    return bars(ps, xs.map(String), hl, cap);
  }
  function binorm(s) {
    const mu = s.n * s.p, sd = Math.sqrt(s.n * s.p * (1 - s.p)), lo = Math.max(0, Math.floor(mu - 4 * sd)), hi = Math.ceil(mu + 4 * sd);
    const xs = []; for (let x = lo; x <= hi; x++) xs.push(x);
    const ps = xs.map(x => S.binomPmf(s.n, s.p, x));
    const ov = xs.map((x, i) => [i, normPdf(x, mu, sd)]);
    return bars(ps, xs.map(String), null, `Bars: binomial B(${s.n}, ${s.p}). Curve: normal with μ = np = ${f(mu, 0)} and σ = √(npq) = ${f(sd)}.`, ov);
  }
  function hist(s) {
    const cls = s.classes, fs = cls.map(c => c[2]), ymax = Math.max(...fs) * 1.15, x0 = cls[0][0], x1 = cls[cls.length - 1][1];
    const span = x1 - x0, X = lin(x0 - (s.poly ? span / cls.length : 0), x1 + (s.poly ? span / cls.length : 0), L, W - R), Y = lin(0, ymax, H - B, T);
    let body = s.bars === false ? '' : cls.map(c => `<rect x="${X(c[0]).toFixed(1)}" y="${Y(c[2]).toFixed(1)}" width="${(X(c[1]) - X(c[0])).toFixed(1)}" height="${(Y(0) - Y(c[2])).toFixed(1)}" ${st('fill', '--chart-context')} fill-opacity="0.45" ${st('stroke', '--paper')}><title>${c[0]}–${c[1]}: ${c[2]}</title></rect>`).join('');
    if (s.poly) { const w = cls[0][1] - cls[0][0], pts = [[x0 - w / 2, 0], ...cls.map(c => [(c[0] + c[1]) / 2, c[2]]), [x1 + w / 2, 0]]; body += `<polyline points="${pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" ${st('stroke', '--accent')} stroke-width="2"/>` + pts.slice(1, -1).map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3" ${st('fill', '--accent')}/>`).join(''); }
    const ticks = [...new Set(cls.flatMap(c => [c[0], c[1]]))];
    body += axis(L, W - R, H - B, ticks, X, t => f(t, t % 1 ? 1 : 0)) + `<text x="${L}" y="${T}">${esc(s.ylab || 'Frequency')}</text>`;
    return fig(body, s.cap, s.cap);
  }
  function skew() {
    const sets = [['Symmetrical', [4, 5, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 10]], ['Skewed left', [3, 5, 6, 7, 7, 8, 8, 8, 9, 9, 9, 9, 10, 10, 10, 10]], ['Skewed right', [4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 7, 7, 8, 9, 11]]];
    const pw = (W - 20) / 3; let body = '';
    sets.forEach(([name, d], k) => {
      const ox = 10 + k * pw, cnt = {}; d.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
      const lo = 3, hi = 11, bw = (pw - 20) / (hi - lo + 1), Y = lin(0, 7, H - B, T + 22);
      for (let v = lo; v <= hi; v++) { const c = cnt[v] || 0; if (c) body += `<rect x="${(ox + 10 + (v - lo) * bw).toFixed(1)}" y="${Y(c).toFixed(1)}" width="${(bw - 1).toFixed(1)}" height="${(Y(0) - Y(c)).toFixed(1)}" ${st('fill', '--chart-context')} fill-opacity="0.45"/>`; }
      const mean = S.mean(d), med = S.median(d), Xm = v => ox + 10 + (v - lo + 0.5) * bw;
      body += `<line x1="${Xm(mean)}" x2="${Xm(mean)}" y1="${T + 26}" y2="${H - B}" ${st('stroke', '--accent')} stroke-width="2"/><line x1="${Xm(med)}" x2="${Xm(med)}" y1="${T + 26}" y2="${H - B}" ${st('stroke', '--ink')} stroke-dasharray="4 3"/>`;
      body += `<text x="${ox + pw / 2}" y="${T + 6}" text-anchor="middle" class="k">${name}</text><text x="${ox + pw / 2}" y="${H - B + 17}" text-anchor="middle">mean ${f(mean, 1)} · median ${f(med, 1)}</text><line x1="${ox + 10}" x2="${ox + pw - 10}" y1="${H - B}" y2="${H - B}" ${st('stroke', '--ink-muted')}/>`;
    });
    const cap = 'Solid line: mean. Dashed line: median. Skewed left: the mean is less than the median. Skewed right: the mean is greater than the median. Example data; the symmetrical set is the one in the explanation.';
    return fig(body, cap, cap);
  }
  function quart(d) { const a = d.slice().sort((p, q) => p - q), n = a.length, med = x => { const m = x.length; return m % 2 ? x[(m - 1) / 2] : (x[m / 2 - 1] + x[m / 2]) / 2; }; const lowH = a.slice(0, Math.floor(n / 2)), upH = a.slice(Math.ceil(n / 2)); return [a[0], med(lowH), med(a), med(upH), a[n - 1]]; }
  function box(s) {
    const [mn, q1, md, q3, mx] = quart(s.data), iqr = q3 - q1, pad = (mx - mn) * 0.12 || 1, X = lin(mn - pad, mx + pad, L, W - R), y = 96;
    let body = `<line x1="${X(mn)}" x2="${X(q1)}" y1="${y}" y2="${y}" ${st('stroke', '--ink')}/><line x1="${X(q3)}" x2="${X(mx)}" y1="${y}" y2="${y}" ${st('stroke', '--ink')}/>`;
    body += `<rect x="${X(q1)}" y="${y - 28}" width="${X(q3) - X(q1)}" height="56" ${st('fill', '--chart-main')} fill-opacity="0.18" ${st('stroke', '--ink')}/><line x1="${X(md)}" x2="${X(md)}" y1="${y - 28}" y2="${y + 28}" ${st('stroke', '--accent')} stroke-width="2.5"/>`;
    body += [mn, mx].map(v => `<line x1="${X(v)}" x2="${X(v)}" y1="${y - 12}" y2="${y + 12}" ${st('stroke', '--ink')}/>`).join('');
    body += [['Min', mn], ['Q1', q1], ['Median', md], ['Q3', q3], ['Max', mx]].map(([t, v], i) => `<text x="${X(v)}" y="${i % 2 ? y + 50 : y - 38}" text-anchor="middle" class="k">${t} ${f(v, v % 1 ? 1 : 0)}</text>`).join('');
    body += s.data.map(v => `<circle cx="${X(v).toFixed(1)}" cy="${H - 34}" r="3" ${st('fill', '--chart-context')} fill-opacity="0.7"/>`).join('');
    const cap = s.cap || `Box plot of ${s.data.length} values: the box runs from Q1 = ${f(q1, 1)} to Q3 = ${f(q3, 1)}, so IQR = ${f(iqr, 1)}; dots below show every value.`;
    return fig(body, cap, cap);
  }
  function scatter(s) {
    const { x, y } = s, n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n;
    const sxy = x.reduce((a, v, i) => a + (v - mx) * (y[i] - my), 0), sxx = x.reduce((a, v) => a + (v - mx) ** 2, 0), syy = y.reduce((a, v) => a + (v - my) ** 2, 0);
    const b1 = sxy / sxx, b0 = my - b1 * mx, r = sxy / Math.sqrt(sxx * syy);
    const xa = Math.min(...x) - 2, xb = Math.max(...x) + 2, ya = Math.min(...y) - 15, yb = Math.max(...y) + 15;
    const X = lin(xa, xb, L + 10, W - R), Y = lin(ya, yb, H - B, T);
    let body = x.map((v, i) => `<circle cx="${X(v).toFixed(1)}" cy="${Y(y[i]).toFixed(1)}" r="4.5" ${st('fill', '--chart-context')} fill-opacity="0.8"><title>(${v}, ${y[i]})</title></circle>`).join('');
    if (s.line) body += `<line x1="${X(xa)}" y1="${Y(b0 + b1 * xa)}" x2="${X(xb)}" y2="${Y(b0 + b1 * xb)}" ${st('stroke', '--accent')} stroke-width="2"/>`;
    if (s.predict != null) { const yp = b0 + b1 * s.predict; body += `<line x1="${X(s.predict)}" x2="${X(s.predict)}" y1="${H - B}" y2="${Y(yp)}" ${st('stroke', '--ink-muted')} stroke-dasharray="4 3"/><circle cx="${X(s.predict)}" cy="${Y(yp)}" r="5" ${st('fill', '--accent')}/><text x="${X(s.predict) + 8}" y="${Y(yp) + 20}" class="k">ŷ = ${f(yp, 0)} at x = ${s.predict}</text>`; }
    const xt = Array.from({ length: 6 }, (_, i) => Math.round(xa + (xb - xa) * i / 5));
    body += axis(L + 10, W - R, H - B, xt, X, t => f(t, 0)) + `<text x="${L + 10}" y="${T}">${esc(s.ylab || 'y')}</text><text x="${W - R}" y="${H - 6}" text-anchor="end">${esc(s.xlab || 'x')}</text>`;
    const cap = s.cap || `${n} points${s.line ? `, fitted line ŷ = ${f(b0)} + ${f(b1)}x` : ''}; r = ${f(r, 4)}.`;
    return fig(body, cap, cap);
  }
  /* interactive charts: state per figure id */
  const VS = {};
  const chips = (id, key, opts, cur, fmt) => `<div class="chips" role="group">${opts.map(o => `<button type="button" class="chip" data-vizid="${id}" data-vizk="${key}" data-vizv="${o}" aria-pressed="${String(o) === String(cur)}">${fmt(o)}</button>`).join('')}</div>`;
  function seeded(n) { let x = n * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
  function clt(s, id) {
    const v = VS[id] || (VS[id] = { n: s.kind === 'prop' ? 20 : 2 });
    const rnd = seeded(v.n + (s.kind === 'prop' ? 7 : 3)), reps = 600, vals = [];
    for (let r = 0; r < reps; r++) {
      if (s.kind === 'prop') { let c = 0; for (let i = 0; i < v.n; i++) if (rnd() < 0.3) c++; vals.push(c / v.n); }
      else { let t = 0; for (let i = 0; i < v.n; i++) t += -Math.log(1 - rnd()) * 10; vals.push(t / v.n); }
    }
    const lo = s.kind === 'prop' ? 0 : 0, hi = s.kind === 'prop' ? 0.8 : 40, k = 32, w = (hi - lo) / k, cnt = Array(k).fill(0);
    vals.forEach(x => { const i = Math.min(k - 1, Math.max(0, Math.floor((x - lo) / w))); cnt[i]++; });
    const labels = cnt.map((_, i) => f(lo + (i + 0.5) * w, s.kind === 'prop' ? 2 : 0));
    const mean = vals.reduce((a, b) => a + b) / reps, sd = Math.sqrt(vals.reduce((a, b) => a + (b - mean) ** 2, 0) / (reps - 1));
    const theory = s.kind === 'prop' ? Math.sqrt(0.3 * 0.7 / v.n) : 10 / Math.sqrt(v.n);
    const cap = s.kind === 'prop' ? `${reps} samples of n = ${v.n} from a population with p = 0.3. The sample proportions centre on ${f(mean)} with spread ${f(sd, 3)}; √(pq/n) = ${f(theory, 3)}.` : `${reps} samples of n = ${v.n} from a right-skewed population with mean 10 and standard deviation 10. The sample means centre on ${f(mean, 1)} with spread ${f(sd)}; σ/√n = ${f(theory)}. Larger n: narrower and more normal.`;
    const opts = s.kind === 'prop' ? [20, 50, 200] : [2, 10, 30];
    return bars(cnt, labels, null, cap).replace('<figure class="viz"', `<figure class="viz" id="${id}"`).replace('<svg', chips(id, 'n', opts, v.n, o => `n = ${o}`) + '<svg');
  }
  function ci(s, id) {
    const v = VS[id] || (VS[id] = { n: 36, cl: 90 }), xb = 68, sd = 3, z = S.normInv(0.5 + v.cl / 200), e = z * sd / Math.sqrt(v.n);
    const X = lin(64, 72, L + 10, W - R), y = 104;
    let body = `<line x1="${X(xb - e)}" x2="${X(xb + e)}" y1="${y}" y2="${y}" ${st('stroke', '--accent')} stroke-width="6" stroke-linecap="round"/><circle cx="${X(xb)}" cy="${y}" r="6" ${st('fill', '--ink')}/>`;
    body += `<text x="${X(xb - e)}" y="${y - 16}" text-anchor="middle" class="k">${f(xb - e)}</text><text x="${X(xb + e)}" y="${y - 16}" text-anchor="middle" class="k">${f(xb + e)}</text>`;
    body += axis(L + 10, W - R, H - B, [64, 65, 66, 67, 68, 69, 70, 71, 72], X, t => f(t, 0));
    const cap = `x̄ = 68, σ = 3, n = ${v.n}, ${v.cl}% confidence: plus/minus term ${f(z, 3)} × 3/√${v.n} = ${f(e, 3)}, interval ${f(xb - e)} to ${f(xb + e)}. The book's example is n = 36 at 90%.`;
    const ctl = chips(id, 'n', [9, 36, 144], v.n, o => `n = ${o}`) + chips(id, 'cl', [90, 95, 99], v.cl, o => `${o}%`);
    return fig(body, cap, cap, ctl).replace('<figure class="viz"', `<figure class="viz" id="${id}"`);
  }
  function tcurve(s, id) {
    const v = VS[id] || (VS[id] = { df: 2 });
    const c = curve(x => normPdf(x, 0, 1), -4, 4, null, null, { ymax: 0.44 });
    const ct = curve(x => tPdf(x, v.df), -4, 4, null, null, { ymax: 0.44 });
    const body = c.svg.replace(/var\(--ink\)/, 'var(--ink-muted)').replace('stroke-width="1.6"', 'stroke-width="1.2" stroke-dasharray="5 4"') + ct.svg.replace(/var\(--ink\)/, 'var(--accent)') + axis(L, W - R, H - B, [-3, -2, -1, 0, 1, 2, 3], c.X, t => f(t, 0));
    const cap = `Solid: Student's t with df = ${v.df}. Dashed: standard normal. With few degrees of freedom the t curve has heavier tails; as df grows it approaches the normal. t for 95%, df = ${v.df}: ${f(S.tInv(0.975, v.df), 3)} (normal: 1.960).`;
    return fig(body, cap, cap, chips(id, 'df', [2, 5, 30], v.df, o => `df = ${o}`)).replace('<figure class="viz"', `<figure class="viz" id="${id}"`);
  }
  function chi(s, id) {
    const v = VS[id] || (VS[id] = { df: s.df0 || 4 });
    const x1 = Math.max(16, v.df * 2.6), cr = s.alpha ? S.chi2Inv(1 - s.alpha, v.df) : null;
    const c = curve(x => chiPdf(x, v.df), 0.01, x1, cr, null);
    let body = c.svg + axis(L, W - R, H - B, Array.from({ length: 6 }, (_, i) => Math.round(x1 * i / 5)), c.X, t => f(t, 0));
    if (cr) body += mark(c.X, c.Y, cr, `critical ${f(cr)}`, H - B, true);
    const cap = `Chi-square curve with df = ${v.df}: skewed right, never negative, mean ${v.df}.${cr ? ` Shaded: the right tail of area ${s.alpha} beyond ${f(cr)}.` : ''}`;
    return fig(body, cap, cap, chips(id, 'df', s.dfs || [2, 4, 10], v.df, o => `df = ${o}`)).replace('<figure class="viz"', `<figure class="viz" id="${id}"`);
  }
  function fdist(s, id) {
    const pairs = s.pairs || ['2,10', '5,20', '10,30'];
    const v = VS[id] || (VS[id] = { p: s.p0 || pairs[1] });
    const [a, b] = String(v.p).split(',').map(Number), cr = s.alpha ? S.fInv(1 - s.alpha, a, b) : null;
    const c = curve(x => fPdf(x, a, b), 0.01, 5, cr, null, { ymax: Math.max(1.1, ...[0.2, 0.5, 0.8, 1].map(x => fPdf(x, a, b))) * 1.05 });
    let body = c.svg + axis(L, W - R, H - B, [0, 1, 2, 3, 4, 5], c.X, t => f(t, 0));
    if (cr) body += mark(c.X, c.Y, cr, `critical ${f(cr)}`, H - B, true);
    const cap = `F(${a}, ${b}): skewed right, never negative, with a different curve for each pair of degrees of freedom.${cr ? ` Shaded: right tail of area ${s.alpha} beyond ${f(cr)}.` : ''}`;
    return fig(body, cap, cap, chips(id, 'p', pairs, v.p, o => `F(${o.replace(',', ', ')})`)).replace('<figure class="viz"', `<figure class="viz" id="${id}"`);
  }
  const DRAW = { normal, tail, unif, exp: expo, pmf, binorm, hist, skew, box, scatter, clt, ci, tcurve, chi, f: fdist };
  function html(spec, id) { const specs = Array.isArray(spec) ? spec : [spec]; return specs.map((s, i) => { try { return DRAW[s.type](s, id + '-' + i); } catch (e) { return ''; } }).join(''); }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vizid]'); if (!b) return;
    const id = b.dataset.vizid, k = b.dataset.vizk, v = b.dataset.vizv; const st0 = VS[id] || (VS[id] = {}); st0[k] = isNaN(+v) || v.includes(',') ? v : +v;
    const el = document.getElementById(id); if (!el) return;
    const base = id.replace(/-\d+$/, ''), idx = +id.split('-').pop(), skill = base.replace(/^ex-/, '');
    const spec = [].concat(VIZ.explain[skill] || [])[idx]; if (!spec) return;
    const tmp = document.createElement('div'); tmp.innerHTML = DRAW[spec.type](spec, id); el.replaceWith(tmp.firstElementChild);
    const nb = document.querySelector(`[data-vizid="${id}"][data-vizk="${k}"][data-vizv="${v}"]`); if (nb) nb.focus({ preventScroll: true });
  });
  const EX = [[59.95, 61.95, 5], [61.95, 63.95, 3], [63.95, 65.95, 15], [65.95, 67.95, 40], [67.95, 69.95, 17], [69.95, 71.95, 12], [71.95, 73.95, 7], [73.95, 75.95, 1]];
  const EXD = [12, 14, 15, 16, 17, 18, 18, 20, 21, 22, 24, 25, 27, 30, 41];
  const EXAM = { x: [65, 67, 71, 71, 66, 75, 67, 70, 71, 69, 69], y: [175, 133, 185, 163, 126, 198, 153, 163, 159, 151, 159], xlab: 'Third exam score', ylab: 'Final exam score' };
  const VIZ = {
    html,
    explain: {
      'd1-hist': { type: 'hist', classes: EX, cap: 'Example histogram: heights of 100 people in classes 2 units wide, drawn as adjoining boxes.' },
      'd1-graphs': { type: 'hist', classes: EX, poly: true, bars: false, cap: 'Frequency polygon of the same example data: a point in the middle of each class, with an empty class added at each end so the line meets the axis.' },
      'd6-skew': { type: 'skew' },
      'd2-quart': { type: 'box', data: EXD, cap: 'Example: 15 delivery times. Q1 and Q3 are the medians of the lower and upper halves, leaving the median out because n is odd.' },
      'd2-iqr': { type: 'box', data: EXD.slice(0, 14).concat([41]) },
      'r0-pdf': { type: 'pmf', dist: 'table', xs: [0, 1, 2, 3], ps: [0.1, 0.3, 0.4, 0.2], cap: 'Example probability distribution: each P(x) is between 0 and 1, and together they add up to one.' },
      'r2-binom': { type: 'pmf', dist: 'binom', n: 10, p: 0.3, hl: [0, 2] },
      'r3-geom': { type: 'pmf', dist: 'geom', p: 0.2, max: 15, hl: [1, 3] },
      'r4-pois': { type: 'pmf', dist: 'pois', mu: 3, max: 12, hl: [2, 2] },
      'u1-area': { type: 'unif', a: 0, b: 15, lo: 0, hi: 12.5, cap: 'Probability is area: for X ~ U(0, 15), P(X < 12.5) is the shaded rectangle, (12.5 − 0)(1/15) = 0.8333. The total area is one.' },
      'u2-unif': { type: 'unif', a: 0, b: 15, lo: 0, hi: 12.5 },
      'u3-exp': { type: 'exp', m: 0.25, lo: null, hi: 4, cap: 'X ~ Exp(0.25), mean 4. Shaded: P(X < 4) = 1 − e^(−0.25 × 4) = 0.6321. The curve decreases as x increases.' },
      'n1-z': { type: 'normal', mu: 5, sd: 6, hi: 17, cap: 'X ~ N(5, 6): x = 17 is two standard deviations above the mean, z = (17 − 5)/6 = 2.' },
      'n1-emp': { type: 'normal', mu: 0, sd: 1, bands: true },
      'n2-prob': { type: 'normal', mu: 63, sd: 5, lo: 65 },
      'n2-pct': { type: 'normal', mu: 63, sd: 5, hi: 63 + 1.2816 * 5, dp: 2, cap: 'X ~ N(63, 5). The 90th percentile leaves 0.90 of the area to its left: z = 1.28, x = 63 + 1.28 × 5 = 69.41.' },
      'n3-binorm': { type: 'binorm', n: 100, p: 0.1 },
      'c71-se': { type: 'clt', kind: 'mean' },
      'c72-prob': { type: 'clt', kind: 'mean' },
      'c73-prop': { type: 'clt', kind: 'prop' },
      'e1-ci': { type: 'ci' },
      'e1-props': { type: 'ci' },
      'e2-t': { type: 'tcurve' },
      'h3-stat': { type: 'tail', side: 'two', crit: 1.96, alpha: 0.05 },
      'h3-pval': { type: 'tail', z: 1.9, side: 'right' },
      'h4-full': { type: 'tail', side: 'two', crit: 1.96, alpha: 0.05, z: 2.3 },
      'x1-facts': { type: 'chi', dfs: [2, 4, 10], df0: 4 },
      'x3-gof': { type: 'chi', dfs: [2, 4, 10], df0: 4, alpha: 0.05 },
      'f1-var': { type: 'f', pairs: ['2,10', '5,20', '10,30'], p0: '5,20', alpha: 0.05 },
      'f4-facts': { type: 'f', pairs: ['2,10', '5,20', '10,30'], p0: '2,10' },
      'g1-r': Object.assign({ type: 'scatter' }, EXAM),
      'g4-reg': Object.assign({ type: 'scatter', line: true }, EXAM),
      'g6-predict': Object.assign({ type: 'scatter', line: true, predict: 73 }, EXAM)
    },
    pic(p) { const s = p.pic; if (!s) return ''; return html(s, 'pic'); }
  };
  window.VIZ = VIZ;
})();
