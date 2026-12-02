/* Chapter 2: Descriptive Statistics. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's definitions and methods; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch2', num: 2, title: 'Descriptive statistics', bookTitle: 'Descriptive Statistics', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };

  sec('2.1', 'Displaying data', '2-1-display-data');
  sec('2.2', 'Measures of location', '2-2-measures-of-the-location-of-the-data');
  sec('2.3', 'Measures of center', '2-3-measures-of-the-center-of-the-data');
  sec('2.4', 'Sigma notation and the mean', '2-4-sigma-notation-and-calculating-the-arithmetic-mean');
  sec('2.5', 'Geometric mean', '2-5-geometric-mean');
  sec('2.6', 'Skewness', '2-6-skewness-and-the-mean-median-and-mode');
  sec('2.7', 'Measures of spread', '2-7-measures-of-the-spread-of-the-data');

  /* ---------- helpers ---------- */
  const srt = a => a.slice().sort((x, y) => x - y);
  const med = s => { const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const halves = s => { const n = s.length, h = Math.floor(n / 2); return [s.slice(0, h), s.slice(n % 2 ? h + 1 : h)]; };
  const quart = s => { const [lo, hi] = halves(s); return { q1: med(lo), q2: med(s), q3: med(hi) }; };
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const svar = a => { const m = mean(a); return a.reduce((x, y) => x + (y - m) * (y - m), 0) / (a.length - 1); };
  const pvar = a => { const m = mean(a); return a.reduce((x, y) => x + (y - m) * (y - m), 0) / a.length; };
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const nice = (U, v) => U.fx(v, Number.isInteger(v) ? 0 : Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? 1 : 2);
  const list = (U, a, d = 0) => `<p class="m-datarow">${a.map(x => U.fx(x, d)).join(', ')}</p>`;
  const tbl = (U, head, rows) => `<div class="m-scroll"><table class="m-table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const CTX = [
    { lab: 'Pickup wait times', unit: 'minutes', who: 'rides', lo: 2, hi: 18 },
    { lab: 'Rides completed per driver yesterday', unit: 'rides', who: 'drivers', lo: 6, hi: 28 },
    { lab: 'Delivery times', unit: 'minutes', who: 'orders', lo: 18, hi: 55 },
    { lab: 'Orders per hour at a café', unit: 'orders', who: 'hours', lo: 9, hi: 40 },
    { lab: 'Items per basket', unit: 'items', who: 'baskets', lo: 1, hi: 14 },
    { lab: 'Support calls handled per agent', unit: 'calls', who: 'agents', lo: 12, hi: 45 }
  ];
  const data = (U, c, n) => Array.from({ length: n }, () => U.R(c.lo, c.hi));

  /* ================= 2.1 ================= */
  const stemplot = (U, a, d) => {
    const s = srt(a), f = d ? (x => [Math.floor(x), Math.round((x - Math.floor(x)) * 10)]) : (x => [Math.floor(x / 10), x % 10]);
    const lo = f(s[0])[0], hi = f(s[s.length - 1])[0], rows = [];
    for (let st = lo; st <= hi; st++) rows.push(`${String(st).padStart(3)} | ${s.filter(x => f(x)[0] === st).map(x => f(x)[1]).join(' ')}`);
    return `<pre class="m-code">${rows.join('\n')}</pre><p class="m-caption">Key: ${d ? `${lo} | ${f(s[0])[1]} means ${U.fx(s[0], 1)}` : `${lo} | ${f(s[0])[1]} means ${s[0]}`}</p>`;
  };
  skill('d1-stem', {
    title: 'Stem-and-leaf graphs', section: '2.1',
    explain: `<p>A <b>stem-and-leaf graph</b> (stemplot) comes from exploratory data analysis and is a good choice when the data set is small. Each value is split into a <b>stem</b> and a <b>leaf</b>: the leaf is the final significant digit. So 23 has stem 2 and leaf 3; 432 has stem 43 and leaf 2; 9.3 has stem 9 and leaf 3.</p><p>Write the stems in a vertical column from smallest to largest, draw a vertical line to their right, and write each leaf beside its stem in increasing order.</p><p>An <b>outlier</b> (extreme value) is an observation that does not fit the rest of the data. Some outliers are errors, such as 50 written for 500; others point to something unusual.</p>`,
    gen(U) {
      const k = U.R(0, 4);
      if (k === 4) {
        const T = U.pick([['432', '43', '2', [['4', '32'], ['2', '43'], ['432', '0']]], ['23', '2', '3', [['3', '2'], ['23', '0'], ['0', '23']]], ['9.3', '9', '3', [['3', '9'], ['93', '0'], ['0', '93']]], ['67.4', '67', '4', [['6', '74'], ['4', '67'], ['674', '0']]], ['158', '15', '8', [['1', '58'], ['8', '15'], ['158', '0']]]]);
        const ok = `Stem ${T[1]}, leaf ${T[2]}`, bad = T[3].map(([a, b]) => `Stem ${a}, leaf ${b}`), why = {};
        bad.forEach(b => { why[b] = `The leaf is the final significant digit (${T[2]}); everything before it is the stem (${T[1]}).`; });
        return U.mc({ q: `<p>In a stem-and-leaf graph, how is the value <b>${T[0]}</b> split?</p>`, ok, bad, why,
          hint: 'The leaf is the final significant digit.', hint2: 'Everything before the final digit is the stem.',
          steps: ['The leaf is the final significant digit.', `For ${T[0]}, that digit is ${T[2]}.`, `The rest, ${T[1]}, is the stem.`] });
      }
      const c = U.pick(CTX.filter(x => x.hi >= 28)), n = U.R(14, 22);
      if (k === 3) {
        const base = Array.from({ length: n }, () => U.R(45, 89)), out = U.R(12, 26), a = U.shuffle(base.concat([out]));
        const others = U.shuffle(base).filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3);
        const why = {}; others.forEach(o => { why[String(o)] = `${o} sits with the bulk of the data.`; });
        return U.mc({ q: `<p>${U.esc(c.lab)} for ${n + 1} ${c.who}, in a stem-and-leaf graph:</p>`, table: stemplot(U, a, 0) + '<p>Which value is a possible outlier?</p>', ok: String(out), bad: others.map(String), why,
          hint: 'Look for a value that does not fit the rest of the data.', hint2: 'Look for empty stems between one value and the others.',
          steps: ['An outlier is an observation that does not fit the rest of the data.', `Most values are between ${Math.min(...base)} and ${Math.max(...base)}.`, `${out} is far below them, with empty stems in between, so it is a possible outlier.`] });
      }
      const lo = Math.max(c.lo, 10), a = Array.from({ length: n }, () => U.R(lo, Math.max(c.hi, lo + 30))), s = srt(a), plot = stemplot(U, a, 0);
      const stems = [...new Set(s.map(x => Math.floor(x / 10)))];
      if (k === 0) {
        const st = U.pick(stems), cnt = s.filter(x => Math.floor(x / 10) === st).length, adj = s.filter(x => Math.floor(x / 10) === st + 1).length;
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who}:</p>`, table: plot + `<p>How many ${c.who} had values from ${st * 10} to ${st * 10 + 9}?</p>`, ans: cnt, fmt: 'count', tol: 0, show: String(cnt),
          hint: `Values from ${st * 10} to ${st * 10 + 9} all have stem ${st}.`, hint2: `Count the leaves on the row for stem ${st}.`,
          errs: [{ v: adj, msg: `That is the count for stem ${st + 1}. Use the row for stem ${st}.` }],
          steps: [`Values from ${st * 10} to ${st * 10 + 9} have stem ${st}.`, `The leaves on that row: ${s.filter(x => Math.floor(x / 10) === st).map(x => x % 10).join(' ')}.`, `That is ${cnt} values.`] });
      }
      if (k === 1) {
        const mx = s[s.length - 1];
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who}:</p>`, table: plot + '<p>What is the largest value in the data?</p>', ans: mx, fmt: 'num', tol: 0, show: String(mx),
          hint: 'Look at the last row.', hint2: 'Put the stem and the largest leaf on that row together.',
          errs: [{ v: mx % 10, msg: 'That is only the leaf. Put the stem in front of it.' }, { v: Math.floor(mx / 10) * 10, msg: 'Add the leaf to the stem.' }],
          steps: [`The last row has stem ${Math.floor(mx / 10)}.`, `Its largest leaf is ${mx % 10}.`, `So the largest value is ${mx}.`] });
      }
      const T = U.pick(stems.slice(1)) * 10, cnt = s.filter(x => x >= T).length, only = s.filter(x => Math.floor(x / 10) === T / 10).length;
      return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who}:</p>`, table: plot + `<p>How many ${c.who} had a value of ${T} or more?</p>`, ans: cnt, fmt: 'count', tol: 0, show: String(cnt),
        hint: `${T} or more means stem ${T / 10} and every stem below it in the graph.`, hint2: 'Count the leaves on those rows.',
        errs: [{ v: only, msg: `That counts only stem ${T / 10}. Include the rows below it too.` }, { v: n - cnt, msg: `That counts the values below ${T}.` }],
        steps: [`${T} or more means stems ${T / 10} and up.`, `Count the leaves on those rows.`, `That is ${cnt} values.`] });
    }
  });

  skill('d1-hist', {
    title: 'Histograms', section: '2.1',
    explain: `<p>A <b>histogram</b> is made of adjoining boxes. The horizontal axis shows the data and the vertical axis shows frequency or relative frequency (RF = f/n). A histogram is a good choice when the data set has 100 values or more. Many histograms have five to 15 bars, or classes.</p><p><b>Starting point:</b> choose a value just below the smallest data value, carried out to one more decimal place than the value with the most decimal places. Smallest value 6.1 → start at 6.05. Values with two decimals, smallest 1.50 → start at 1.495. Whole numbers, smallest 2 → start at 1.5.</p><p><b>Class width:</b> subtract the starting point from the ending value (just above the largest value, worked out the same way) and divide by the number of bars. Then round up to a convenient width so that no value falls on a boundary. For 100 heights from 60 to 74 recorded to one decimal place: start 59.95, end 74.05, width = 14.1 ÷ 8 = 1.76, rounded up to 2.</p><p>One guideline for the number of bars: take the square root of the number of values and round to the nearest whole number. A value that lands exactly on a boundary is counted in the class where it is the left boundary.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) {
        const d = U.R(0, 2), sm = d === 0 ? U.R(2, 60) : d === 1 ? U.R(10, 300) / 10 : U.R(100, 3000) / 100, h = 5 * Math.pow(10, -(d + 1)), ans = +(sm - h).toFixed(d + 1);
        const dec = ['whole numbers', 'numbers with one decimal place', 'numbers with two decimal places'][d];
        return U.num({ q: `<p>A data set of delivery distances is recorded as ${dec}. The smallest value is ${U.fx(sm, d)}.</p><p>What starting point should the histogram use?</p>`, ans, fmt: 'num', tol: Math.pow(10, -(d + 2)), ph: 'e.g. 1.5', show: U.fx(ans, d + 1),
          hint: 'Go just below the smallest value, with one more decimal place than the data.', hint2: `Subtract ${U.fx(h, d + 1)} from ${U.fx(sm, d)}.`,
          errs: [{ v: sm - 0.5, msg: 'Too far below. The extra decimal place means subtracting half of the smallest unit of the data.' }, { v: sm - 1, msg: 'Subtract half of the smallest unit, not a whole unit.' }, { v: sm, msg: 'The starting point must be just below the smallest value.' }],
          steps: [`The data have ${['no', 'one', 'two'][d]} decimal place${d === 1 ? '' : 's'}, so the starting point has ${d + 1}.`, `Go just below the smallest value: ${U.fx(sm, d)} − ${U.fx(h, d + 1)}.`, `Starting point = ${U.fx(ans, d + 1)}.`] });
      }
      if (k === 1) {
        const d = U.R(0, 1), h = d ? 0.05 : 0.5, sm = d ? U.R(100, 400) / 10 : U.R(10, 50), lg = d ? sm + U.R(80, 300) / 10 : sm + U.R(15, 60), bars = U.R(5, 10);
        const st = sm - h, en = lg + h, w = (en - st) / bars;
        return U.num({ q: `<p>${d ? 'Trip distances in km, recorded to one decimal place' : 'Daily orders per store, whole numbers'}: the smallest value is ${U.fx(sm, d)} and the largest is ${U.fx(lg, d)}. You want ${bars} bars.</p><p>Before rounding up, what is the class width? Give two decimal places.</p>`, ans: w, fmt: 'num', tol: 0.006, ph: 'e.g. 1.76', show: U.fx(w, 2),
          hint: 'Width = (ending value − starting point) ÷ number of bars.', hint2: `Starting point ${U.fx(st, d + 1)}, ending value ${U.fx(en, d + 1)}.`,
          errs: [{ v: (lg - sm) / bars, msg: 'Use the starting point and ending value, not the smallest and largest values.' }, { v: en - st, msg: `That is the full range. Divide it by the number of bars, ${bars}.` }],
          steps: [`Starting point = ${U.fx(sm, d)} − ${h} = ${U.fx(st, d + 1)}; ending value = ${U.fx(lg, d)} + ${h} = ${U.fx(en, d + 1)}.`, `(${U.fx(en, d + 1)} − ${U.fx(st, d + 1)}) ÷ ${bars} = ${U.fx(w, 4)}.`, `About ${U.fx(w, 2)}; then round up to a convenient width.`] });
      }
      if (k === 2) {
        const n = U.R(30, 300), b = Math.round(Math.sqrt(n)), fl = Math.floor(Math.sqrt(n));
        return U.num({ q: `<p>A data set has ${n} values. Using the square-root guideline, how many bars should the histogram have?</p>`, ans: b, fmt: 'count', tol: 0, show: String(b),
          hint: 'Take the square root of the number of values.', hint2: 'Round to the nearest whole number.',
          errs: fl !== b ? [{ v: fl, msg: `√${n} = ${U.fx(Math.sqrt(n), 2)}. Round to the nearest whole number, not down.` }] : [],
          steps: [`√${n} = ${U.fx(Math.sqrt(n), 2)}.`, 'Round to the nearest whole number.', `${b} bars.`] });
      }
      const w = U.pick([5, 10, 20]), kk = U.R(1, 3), v = kk * w, iv = j => `${j * w}–${(j + 1) * w}`;
      const ok = iv(kk), bad = [iv(kk - 1), iv(kk + 1), `Both ${iv(kk - 1)} and ${iv(kk)}`], why = {};
      bad.forEach(b => { why[b] = `${v} is the left boundary of ${iv(kk)}, so it is counted there and only there.`; });
      return U.mc({ q: `<p>A histogram of hours worked per week uses the classes ${[0, 1, 2, 3, 4].map(iv).join(', ')}.</p><p>One employee worked exactly ${v} hours. Which class is this value counted in?</p>`, ok, bad, why,
        hint: `${v} is a boundary between two classes.`, hint2: 'A value on a boundary goes in the class where it is the left boundary.',
        steps: [`${v} is the right boundary of ${iv(kk - 1)} and the left boundary of ${iv(kk)}.`, 'A value on a boundary is counted in the class where it is the left boundary.', `So it goes in ${iv(kk)}.`] });
    }
  });

  const GT = ['Stem-and-leaf graph', 'Line graph', 'Bar graph', 'Histogram', 'Frequency polygons', 'Time series graph'];
  const GS = [
    ['Monthly revenue of a store for each month of the last three years, to see how it moved over time.', 'Time series graph', 'Values in chronological order go on a time series graph, with time on the horizontal axis.'],
    ['The daily closing share price for each trading day of the year.', 'Time series graph', 'Values in chronological order go on a time series graph.'],
    ['Order values from 18 corporate clients, keeping every individual value visible.', 'Stem-and-leaf graph', 'A stem-and-leaf graph suits small data sets and keeps every value.'],
    ['Delivery times for 1,200 orders.', 'Histogram', 'With 100 values or more, a histogram is a good choice.'],
    ['Ages of 350 employees.', 'Histogram', 'With 100 values or more, a histogram is a good choice.'],
    ['The number of customers who chose each payment method.', 'Bar graph', 'Separate categories are shown with separated bars.'],
    ['How many times per week 40 customers order (0 to 5), with the frequency of each answer.', 'Line graph', 'Data values on the x-axis and frequency points joined by lines make a line graph.'],
    ['The distributions of wait times at two branches, shown on the same axes.', 'Frequency polygons', 'Overlaying frequency polygons compares two distributions.']
  ];
  const MISL = ['A pie chart with 12 slices', 'A pie chart used to show how sales changed month by month', 'A histogram whose bars have different widths', 'A time series graph whose vertical scale changes halfway along'];
  const FINE = ['A bar graph of sales by region', 'A time series graph of monthly sales with one consistent scale', 'A histogram with equal bar widths', 'A pie chart with four slices that total 100%', 'A stem-and-leaf graph of 20 order values'];
  skill('d1-graphs', {
    title: 'Choosing and reading graphs', section: '2.1',
    explain: `<ul><li><b>Line graph</b>: data values on the x-axis, frequency points on the y-axis, joined by line segments.</li><li><b>Bar graph</b>: separated bars, vertical or horizontal.</li><li><b>Histogram</b>: adjoining bars; a good choice for 100 values or more.</li><li><b>Frequency polygon</b>: like a line graph, with a point plotted in the middle of each class, such as 54.5 for the class 49.5–59.5, and the points joined by line segments. Add an empty class at each end so the graph touches the x-axis. Overlaying frequency polygons compares distributions.</li><li><b>Time series graph</b>: values in chronological order, with time on the horizontal axis and the variable on the vertical axis, points joined in time order.</li></ul><p>Graphs can mislead. Avoid pie charts with more than five or six slices and pie charts that show change over time; avoid histograms with bars of different widths; in time series graphs, do not change the scale partway or start the vertical axis at a misleading baseline.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const [t, ok, w] = U.pick(GS), bad = U.shuffle(GT.filter(x => x !== ok)).slice(0, 3), why = {};
        bad.forEach(b => { why[b] = w; });
        return U.mc({ q: `<p>${U.esc(t)}</p><p>Which graph fits best?</p>`, ok, bad, why,
          hint: 'Is it a few values, many values, categories, or values over time?', hint2: 'Time order → time series; categories → bar graph; 100+ values → histogram; small data set → stem-and-leaf.',
          steps: [U.esc(t), w, `So: ${ok.toLowerCase()}.`] });
      }
      if (k === 1) {
        const w = U.pick([5, 10, 20]), a = U.R(2, 9) * w - 0.5, b = a + w, m = (a + b) / 2;
        return U.num({ q: `<p>A frequency polygon of exam scores uses the class ${U.fx(a, 1)}–${U.fx(b, 1)}.</p><p>At what x-value is the point for this class plotted?</p>`, ans: m, fmt: 'num', tol: 0.001, show: U.fx(m, 1),
          hint: 'Each point is plotted in the middle of its class.', hint2: `(${U.fx(a, 1)} + ${U.fx(b, 1)}) ÷ 2.`,
          errs: [{ v: a, msg: 'That is the lower boundary. Use the middle of the class.' }, { v: b, msg: 'That is the upper boundary. Use the middle of the class.' }],
          steps: ['Each frequency polygon point is plotted in the middle of its class.', `(${U.fx(a, 1)} + ${U.fx(b, 1)}) ÷ 2 = ${U.fx(m, 1)}.`, `Plot it at x = ${U.fx(m, 1)}.`] });
      }
      const ok = U.pick(MISL), bad = U.shuffle(FINE).slice(0, 3), why = {};
      bad.forEach(b => { why[b] = 'This follows good practice.'; });
      return U.mc({ q: '<p>Which of these graphs could mislead?</p>', ok, bad, why,
        hint: 'Think about the cautions for pie charts, histograms and time series graphs.', hint2: 'Too many slices, change over time in a pie, unequal bar widths, a changing scale.',
        steps: ['Pie charts: no more than five or six slices, and not for change over time.', 'Histograms: equal bar widths. Time series: one consistent scale.', `So "${ok}" could mislead.`] });
    }
  });

  const CR = [
    { rows: ['Weekday', 'Weekend'], cols: ['Card', 'Cash', 'Wallet'], unit: 'orders', ask: (r, c) => `Of the ${r.toLowerCase()} orders, what proportion were paid by ${c.toLowerCase()}?` },
    { rows: ['New customers', 'Returning customers'], cols: ['Economy', 'Comfort', 'Business'], unit: 'riders', ask: (r, c) => `Among ${r.toLowerCase()}, what proportion chose ${c}?` },
    { rows: ['Branch A', 'Branch B', 'Branch C'], cols: ['Resolved', 'Escalated', 'Open'], unit: 'tickets', ask: (r, c) => `Of the tickets at ${r}, what proportion are ${c.toLowerCase()}?` }
  ];
  skill('d1-cond', {
    title: 'Conditional distributions', section: '2.1',
    explain: `<p>The book's pet example builds a <b>conditional distribution</b> from a table that counts people by two variables. Of 8 men who own pets, 4 own dogs, 2 cats and 2 fish, so the men's conditional distribution is dogs 4/8 = 0.5, cats 2/8 = 0.25 and fish 2/8 = 0.25; together they add up to one. The same division by a row's total gives the distribution for each row, and the rows can then be compared with bar graphs.</p>`,
    gen(U) {
      const c = U.pick(CR), M = c.rows.map(() => c.cols.map(() => U.R(4, 60))), ri = U.R(0, c.rows.length - 1), ci = U.R(0, 2);
      const rt = M[ri].reduce((a, b) => a + b, 0), ct = M.reduce((a, r) => a + r[ci], 0), gt = M.flat().reduce((a, b) => a + b, 0), p = M[ri][ci] / rt;
      const table = tbl(U, [''].concat(c.cols, ['Total']), c.rows.map((r, i) => [r].concat(M[i], [M[i].reduce((a, b) => a + b, 0)])));
      return U.num({ q: `<p>${U.esc(c.unit.charAt(0).toUpperCase() + c.unit.slice(1))} counted by two variables:</p>`, table: table + `<p>${U.esc(c.ask(c.rows[ri], c.cols[ci]))}</p>`, ans: p, fmt: 'dec', tol: 0.005, ph: 'e.g. 0.25', show: U.fx(p, 3),
        hint: 'Divide the cell by its row total.', hint2: `The row total for ${c.rows[ri]} is ${rt}.`,
        errs: [{ v: M[ri][ci] / gt, msg: `You divided by the grand total, ${gt}. Divide by the row total, ${rt}.` }, { v: M[ri][ci] / ct, msg: `You divided by the column total, ${ct}. Divide by the row total, ${rt}.` }],
        steps: [`Cell: ${M[ri][ci]}. Row total for ${c.rows[ri]}: ${rt}.`, `${M[ri][ci]} ÷ ${rt} = ${U.fx(p, 3)}.`, 'The row\'s conditional distribution adds up to one.'] });
    }
  });

  /* ================= 2.2 ================= */
  skill('d2-quart', {
    title: 'Median and quartiles', section: '2.2',
    explain: `<p><b>Quartiles</b> divide ordered data into four parts. Q1 has about 25% of the data at or below it, Q2 (the <b>median</b>) about 50%, and Q3 about 75%.</p><p>First put the data in order. The median is the middle value; with an even number of values it is the average of the two middle values. <b>Q1</b> is the median of the lower half of the data and <b>Q3</b> is the median of the upper half. In the book's example with 13 values, Q1 and Q3 come from the six values below and the six values above the median, so the median itself is in neither half.</p>`,
    gen(U) {
      const c = U.pick(CTX), n = U.R(9, 16), a = data(U, c, n), s = srt(a), { q1, q2, q3 } = quart(s), k = U.R(0, 2);
      const name = ['the median', 'Q1', 'Q3'][k], ans = [q2, q1, q3][k];
      const errs = [];
      if (n % 2 && k) { const h = Math.floor(n / 2), lo2 = med(s.slice(0, h + 1)), hi2 = med(s.slice(h)); errs.push({ v: k === 1 ? lo2 : hi2, msg: 'With an odd number of values, leave the median out of both halves.' }); }
      if (k === 0) { errs.push({ v: med(a), msg: 'Put the data in order first.' }); errs.push({ v: mean(a), msg: 'That is the mean. The median is the middle value of the ordered data.' }); }
      const [lo, hi] = halves(s);
      return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who} (${c.unit}):</p>${list(U, a)}<p>What is ${name}?</p>`, ans, fmt: 'num', tol: 0.001, show: nice(U, ans),
        hint: k === 0 ? 'Order the data and find the middle.' : `${name} is the median of the ${k === 1 ? 'lower' : 'upper'} half.`, hint2: `Ordered: ${s.join(', ')}.`, errs,
        steps: [`Ordered (${n} values): ${s.join(', ')}.`, k === 0 ? (n % 2 ? `The middle value is in position ${(n + 1) / 2}.` : `The two middle values are ${s[n / 2 - 1]} and ${s[n / 2]}.`) : `${k === 1 ? 'Lower' : 'Upper'} half${n % 2 ? ' (median left out)' : ''}: ${(k === 1 ? lo : hi).join(', ')}.`, `${name.charAt(0).toUpperCase() + name.slice(1)} = ${nice(U, ans)}.`] });
    }
  });

  skill('d2-iqr', {
    title: 'Interquartile range and outliers', section: '2.2',
    explain: `<p>The <b>interquartile range</b> is IQR = Q3 − Q1, the spread of the middle 50% of the data.</p><p>A value is a <b>potential outlier</b> if it is less than Q1 − 1.5(IQR) or greater than Q3 + 1.5(IQR). Potential outliers always need further investigation.</p><p>The <b>five-number summary</b> lists the minimum, Q1, median, Q3 and maximum.</p>`,
    gen(U) {
      const k = U.R(0, 3), c = U.pick(CTX);
      if (k === 0) {
        const n = U.R(9, 15), a = data(U, c, n), s = srt(a), { q1, q3 } = quart(s), iqr = q3 - q1;
        if (iqr === 0) return this.gen(U);
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who} (${c.unit}):</p>${list(U, a)}<p>What is the interquartile range?</p>`, ans: iqr, fmt: 'num', tol: 0.001, show: nice(U, iqr),
          hint: 'IQR = Q3 − Q1.', hint2: `Ordered: ${s.join(', ')}.`,
          errs: [{ v: s[n - 1] - s[0], msg: 'That is the range (largest − smallest). The IQR uses Q3 and Q1.' }],
          steps: [`Ordered: ${s.join(', ')}.`, `Q1 = ${nice(U, q1)}, Q3 = ${nice(U, q3)}.`, `IQR = ${nice(U, q3)} − ${nice(U, q1)} = ${nice(U, iqr)}.`] });
      }
      if (k === 1 || k === 2) {
        const q1 = U.R(10, 60), iqr = U.R(4, 30), q3 = q1 + iqr, up = k === 1, ans = up ? q3 + 1.5 * iqr : q1 - 1.5 * iqr;
        return U.num({ q: `<p>For a set of ${c.lab.toLowerCase()}, Q1 = ${q1} and Q3 = ${q3} ${c.unit}.</p><p>What is the ${up ? 'upper' : 'lower'} boundary for potential outliers?</p>`, ans, fmt: 'num', tol: 0.001, show: nice(U, ans),
          hint: up ? 'Upper boundary = Q3 + 1.5(IQR).' : 'Lower boundary = Q1 − 1.5(IQR).', hint2: `IQR = ${q3} − ${q1} = ${iqr}.`,
          errs: [{ v: up ? q3 + iqr : q1 - iqr, msg: 'Multiply the IQR by 1.5.' }, { v: up ? q1 + 1.5 * iqr : q3 - 1.5 * iqr, msg: up ? 'Start from Q3, not Q1.' : 'Start from Q1, not Q3.' }],
          steps: [`IQR = ${q3} − ${q1} = ${iqr}.`, `1.5 × ${iqr} = ${nice(U, 1.5 * iqr)}.`, up ? `${q3} + ${nice(U, 1.5 * iqr)} = ${nice(U, ans)}.` : `${q1} − ${nice(U, 1.5 * iqr)} = ${nice(U, ans)}.`] });
      }
      for (let t = 0; t < 50; t++) {
        const n = U.R(10, 14), base = data(U, c, n), bs = srt(base), q = quart(bs), out = Math.round(q.q3 + 1.5 * (q.q3 - q.q1) + U.R(8, 25)), a = base.concat([out]), s = srt(a), Q = quart(s), I = Q.q3 - Q.q1, lf = Q.q1 - 1.5 * I, uf = Q.q3 + 1.5 * I;
        if (I === 0 || !(out > uf) || s.some(x => x !== out && (x > uf || x < lf))) continue;
        const others = [...new Set(base)].sort((x, y) => y - x).slice(0, 3);
        if (others.length < 3) continue;
        const why = {}; others.forEach(o => { why[String(o)] = `${o} is inside the boundaries ${nice(U, lf)} to ${nice(U, uf)}.`; });
        return U.mc({ q: `<p>${U.esc(c.lab)} for ${n + 1} ${c.who} (${c.unit}):</p>${list(U, U.shuffle(a))}<p>Which value is a potential outlier?</p>`, ok: String(out), bad: others.map(String), why,
          hint: 'Find Q1, Q3 and the IQR, then the boundaries Q1 − 1.5(IQR) and Q3 + 1.5(IQR).', hint2: `Q1 = ${nice(U, Q.q1)}, Q3 = ${nice(U, Q.q3)}.`,
          steps: [`Q1 = ${nice(U, Q.q1)}, Q3 = ${nice(U, Q.q3)}, IQR = ${nice(U, I)}.`, `Boundaries: ${nice(U, lf)} and ${nice(U, uf)}.`, `${out} is above ${nice(U, uf)}, so it is a potential outlier.`] });
      }
      return this.gen(U);
    }
  });

  const PI = [
    ['A driver\'s acceptance rate', 'drivers', 'acceptance rate'], ['A store\'s monthly sales', 'stores', 'monthly sales'], ['An agent\'s average call time', 'agents', 'average call time'], ['A courier\'s deliveries per day', 'couriers', 'deliveries per day']
  ];
  skill('d2-pctl', {
    title: 'Percentiles', section: '2.2',
    explain: `<p><b>Percentiles</b> divide ordered data into hundredths: about p% of the values are at or below the pth percentile.</p><p><b>Finding the kth percentile.</b> Order the data and compute i = (k/100)(n + 1), where n is the number of values. If i is a whole number, the kth percentile is the value in position i. If not, round i down and up and average the values in those two positions.</p><p><b>Finding the percentile of a value.</b> Let x be the number of values below it, y the number of values equal to it, and n the total. Compute (x + 0.5y)/n × 100 and round to the nearest whole number.</p><p><b>Interpreting.</b> Low percentiles go with low values and high percentiles with high values. Whether that is good or bad depends on the context: a low time can be good, a high score can be good. A full interpretation gives the context, the value, the percent of data below it and the percent above it.</p>`,
    gen(U) {
      const k = U.R(0, 2), c = U.pick(CTX);
      if (k === 0) {
        const n = U.R(15, 29), s = srt(data(U, c, n)), K = U.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90].filter(x => x * (n + 1) / 100 >= 1 && x * (n + 1) / 100 <= n)), i = K * (n + 1) / 100;
        const isInt = Math.abs(i - Math.round(i)) < 1e-9, ans = isInt ? s[Math.round(i) - 1] : (s[Math.floor(i) - 1] + s[Math.ceil(i) - 1]) / 2;
        const j = Math.max(1, Math.min(n, Math.round(K * n / 100)));
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who}, in order:</p>${list(U, s)}<p>What is the ${U.ord(K)} percentile?</p>`, ans, fmt: 'num', tol: 0.001, show: nice(U, ans),
          hint: 'Location i = (k/100)(n + 1).', hint2: `i = (${K}/100)(${n + 1}) = ${U.fx(i, 2)}.`,
          errs: [{ v: s[j - 1], msg: 'Use n + 1 in the location formula, not n.' }].concat(isInt ? [] : [{ v: s[Math.round(i) - 1], msg: 'When i is not a whole number, average the values in the two neighbouring positions.' }]),
          steps: [`i = (${K}/100)(${n} + 1) = ${U.fx(i, 2)}.`, isInt ? `i is a whole number, so take position ${Math.round(i)}.` : `Average positions ${Math.floor(i)} and ${Math.ceil(i)}: ${s[Math.floor(i) - 1]} and ${s[Math.ceil(i) - 1]}.`, `${U.ord(K)} percentile = ${nice(U, ans)}.`] });
      }
      if (k === 1) {
        const n = U.R(15, 29), s = srt(data(U, c, n)), v = s[U.R(2, n - 3)], x = s.filter(z => z < v).length, y = s.filter(z => z === v).length, raw = (x + 0.5 * y) / n * 100, ans = Math.round(raw);
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who}, in order:</p>${list(U, s)}<p>What percentile is the value ${v}? Round to the nearest whole number.</p>`, ans, fmt: 'num', tol: 0.5, show: String(ans),
          hint: 'Percentile = (x + 0.5y)/n × 100.', hint2: `x = values below ${v}; y = values equal to ${v}; n = ${n}.`,
          errs: [{ v: x / n * 100, msg: `Add half of the values equal to ${v} (0.5y) to the count below it.` }, { v: (x + y) / n * 100, msg: 'Count only half of the values equal to it (0.5y).' }],
          steps: [`x = ${x} values below ${v}; y = ${y} equal to it; n = ${n}.`, `(${x} + 0.5 × ${y}) ÷ ${n} × 100 = ${U.fx(raw, 2)}.`, `Rounded: the ${U.ord(ans)} percentile.`] });
      }
      const [who, grp, what] = U.pick(PI), p = U.pick([10, 15, 20, 25, 30, 70, 75, 80, 85, 90]);
      const ok = `About ${p}% of ${grp} have a ${what} at or below this one`, bad = [`This one's ${what} is ${p}% of the maximum`, `About ${p}% of ${grp} have a higher ${what}`, `It is in the ${p < 50 ? 'top' : 'bottom'} ${p}% of ${grp}`];
      const why = {}; bad.forEach(b => { why[b] = `The ${U.ord(p)} percentile means about ${p}% of values are at or below it and about ${100 - p}% above it.`; });
      return U.mc({ q: `<p>${U.esc(who)} is at the ${U.ord(p)} percentile.</p><p>Which interpretation is right?</p>`, ok, bad, why,
        hint: 'A percentile tells you how much of the data is at or below a value.', hint2: `${p}% at or below, ${100 - p}% above.`,
        steps: [`The ${U.ord(p)} percentile has about ${p}% of the data at or below it.`, `About ${100 - p}% of ${grp} have a higher ${what}.`, 'Whether that is good depends on the context.'] });
    }
  });

  /* ================= 2.3 ================= */
  skill('d3-center', {
    title: 'Mean, median and mode', section: '2.3',
    explain: `<p>The <b>mean</b> is the sum of the values divided by the number of values. The sample mean is written x̄ and the population mean μ; the sample mean estimates μ only if the sample is truly random.</p><p>The <b>median</b> is the middle value of the ordered data. Its location is (n + 1)/2; with an even number of values it is the average of the two middle values. The <b>mode</b> is the most frequent value. A data set can have more than one mode; with two it is <b>bimodal</b>. The mode can be used with qualitative data.</p><p>The median is better when there are extreme values or outliers, because it is not affected by their exact size. For a town of 50 where one person earns $5,000,000 and 49 earn $30,000, the mean is $129,400 but the median is $30,000. The mean is the most common measure of center. The mode can mislead: a program with a mean weight loss of six pounds but a mode of two pounds.</p>`,
    gen(U) {
      const k = U.R(0, 4), c = U.pick(CTX);
      if (k === 0) {
        const n = U.R(6, 12), a = data(U, c, n), m = mean(a), md = med(srt(a));
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who} (${c.unit}):</p>${list(U, a)}<p>What is the mean? Round to two decimal places.</p>`, ans: m, fmt: 'num', tol: 0.006, show: U.fx(m, 2),
          hint: 'Add the values and divide by how many there are.', hint2: `There are ${n} values.`,
          errs: [{ v: md, msg: 'That is the median. The mean adds all values and divides by n.' }, { v: a.reduce((x, y) => x + y, 0) / (n - 1), msg: `Divide by n = ${n}, not ${n - 1}.` }],
          steps: [`Sum = ${a.reduce((x, y) => x + y, 0)}.`, `n = ${n}.`, `Mean = ${a.reduce((x, y) => x + y, 0)} ÷ ${n} = ${U.fx(m, 2)}.`] });
      }
      if (k === 1) {
        const n = U.R(7, 14), a = data(U, c, n), s = srt(a), md = med(s);
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who} (${c.unit}):</p>${list(U, a)}<p>What is the median?</p>`, ans: md, fmt: 'num', tol: 0.001, show: nice(U, md),
          hint: 'Order the data. The median is at location (n + 1)/2.', hint2: `Location = (${n} + 1)/2 = ${U.fx((n + 1) / 2, 1)}.`,
          errs: [{ v: med(a), msg: 'Put the data in order first.' }, { v: (n + 1) / 2, msg: 'That is the location of the median, not its value.' }, { v: mean(a), msg: 'That is the mean.' }],
          steps: [`Ordered: ${s.join(', ')}.`, `Location = (${n} + 1)/2 = ${U.fx((n + 1) / 2, 1)}.`, `Median = ${nice(U, md)}.`] });
      }
      if (k === 2) {
        const n = U.R(8, 13), base = Array.from({ length: n - 3 }, () => U.R(c.lo, c.hi)), m0 = U.R(c.lo, c.hi), a = U.shuffle(base.concat([m0, m0, m0]));
        const cnt = v => a.filter(x => x === v).length, top = Math.max(...a.map(cnt)), modes = [...new Set(a.filter(x => cnt(x) === top))];
        if (modes.length !== 1) return this.gen(U);
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.who} (${c.unit}):</p>${list(U, a)}<p>What is the mode?</p>`, ans: modes[0], fmt: 'num', tol: 0, show: String(modes[0]),
          hint: 'The mode is the most frequent value.', hint2: 'Count how often each value appears.',
          errs: [{ v: med(srt(a)), msg: 'That is the median. The mode is the most frequent value.' }, { v: top, msg: `That is how many times the mode appears (${top}). Give the value itself.` }],
          steps: ['Count how often each value appears.', `${modes[0]} appears ${top} times, more than any other value.`, `Mode = ${modes[0]}.`] });
      }
      if (k === 3) {
        const A = U.R(c.lo, c.hi - 3), B = A + U.R(2, 3), extra = U.shuffle([...Array(c.hi - c.lo + 1).keys()].map(x => x + c.lo).filter(x => x !== A && x !== B)).slice(0, 4), a = U.shuffle([A, A, A, B, B, B].concat(extra));
        const md = med(srt(a)), ok = `${A} and ${B} (bimodal)`, bad = [`${A} only`, `${B} only`, `${nice(U, md)}, the middle value`];
        if (bad.includes(ok) || new Set(bad).size < 3) return this.gen(U);
        const why = {}; bad.forEach(b => { why[b] = `${A} and ${B} each appear three times, more than any other value, so both are modes.`; });
        return U.mc({ q: `<p>${U.esc(c.lab)} (${c.unit}):</p>${list(U, a)}<p>What is the mode?</p>`, ok, bad, why,
          hint: 'Count how often each value appears.', hint2: 'More than one value can share the highest count.',
          steps: ['Count how often each value appears.', `${A} and ${B} each appear 3 times.`, 'Two modes: the data are bimodal.'] });
      }
      const n = U.R(9, 15), pay = U.R(30, 60) * 1000, top = U.R(15, 40) * 100000, m = ((n - 1) * pay + top) / n;
      const ok = 'The median, because the director\'s pay is an outlier', bad = ['The mean, because it uses every value', 'The mean, because the median ignores the director', 'The mode, because it is the most common measure'];
      const why = { [bad[0]]: `The mean, ${U.fx(m)}, is pulled far above what almost everyone earns.`, [bad[1]]: 'The median is not affected by the exact size of an outlier, which is why it is better here.', [bad[2]]: 'The mean is the most common measure of center, not the mode.' };
      return U.mc({ q: `<p>A firm has ${n} employees: ${n - 1} earn ${U.fx(pay)} KZT a month and the director earns ${U.fx(top)} KZT.</p><p>Which measure best describes a typical salary?</p>`, ok, bad, why,
        hint: 'Is there an extreme value?', hint2: 'Which measure is not affected by the exact size of an outlier?',
        steps: [`Mean = ${U.fx(m)} KZT; median = ${U.fx(pay)} KZT.`, 'The director\'s pay is an outlier that pulls the mean up.', 'The median is better when there are outliers.'] });
    }
  });

  skill('d3-freq', {
    title: 'Center from a frequency table', section: '2.3',
    explain: `<p>When values repeat, multiply each value by its frequency, add the products and divide by the total count: (3(1) + 2(2) + 1(3) + 5(4)) / 11 = 2.7.</p><p>For <b>grouped data</b>, use the midpoint of each interval, (lower boundary + upper boundary)/2. The mean of the frequency table is Σfm / Σf, where f is the interval frequency and m the midpoint. Means from grouped data are estimates.</p><p>The median is at location (n + 1)/2 in the ordered data.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const v0 = U.R(0, 3), vals = [0, 1, 2, 3, 4].map(i => v0 + i), f = vals.map(() => U.R(1, 12)), n = f.reduce((a, b) => a + b, 0), sfx = vals.reduce((a, v, i) => a + v * f[i], 0), m = sfx / n;
        return U.num({ q: '<p>Drivers were asked how many breaks they took on their last shift.</p>', table: tbl(U, ['Breaks', 'Frequency'], vals.map((v, i) => [v, f[i]])) + '<p>What is the mean number of breaks? Round to two decimal places.</p>', ans: m, fmt: 'num', tol: 0.006, show: U.fx(m, 2),
          hint: 'Multiply each value by its frequency, add, then divide by the total count.', hint2: `Total count = ${n}.`,
          errs: [{ v: mean(vals), msg: 'Weight each value by its frequency.' }, { v: sfx / 5, msg: `Divide by the total count, ${n}, not by the number of rows.` }],
          steps: [`Σfx = ${vals.map((v, i) => `${f[i]}(${v})`).join(' + ')} = ${sfx}.`, `Σf = ${n}.`, `Mean = ${sfx} ÷ ${n} = ${U.fx(m, 2)}.`] });
      }
      if (k === 1) {
        const w = U.pick([5, 10]), st = U.R(2, 6) * w - 0.5, f = [0, 1, 2, 3, 4].map(() => U.R(1, 15)), cls = f.map((_, i) => [st + i * w, st + (i + 1) * w]), mids = cls.map(([a, b]) => (a + b) / 2), n = f.reduce((a, b) => a + b, 0), sfm = mids.reduce((a, m, i) => a + m * f[i], 0), m = sfm / n;
        return U.num({ q: '<p>Delivery times, in minutes, grouped into classes:</p>', table: tbl(U, ['Class', 'Frequency'], cls.map(([a, b], i) => [`${U.fx(a, 1)}–${U.fx(b, 1)}`, f[i]])) + '<p>Estimate the mean delivery time. Round to two decimal places.</p>', ans: m, fmt: 'num', tol: 0.006, show: U.fx(m, 2),
          hint: 'Use the midpoint of each class: (lower + upper)/2.', hint2: `Midpoints: ${mids.map(x => U.fx(x, 1)).join(', ')}.`,
          errs: [{ v: cls.reduce((a, c, i) => a + c[0] * f[i], 0) / n, msg: 'Use the class midpoints, not the lower boundaries.' }, { v: sfm / 5, msg: `Divide by Σf = ${n}, not by the number of classes.` }],
          steps: [`Midpoints: ${mids.map(x => U.fx(x, 1)).join(', ')}.`, `Σfm = ${U.fx(sfm, 1)}; Σf = ${n}.`, `Mean ≈ ${U.fx(sfm, 1)} ÷ ${n} = ${U.fx(m, 2)}.`] });
      }
      const v0 = U.R(1, 4), vals = [0, 1, 2, 3, 4].map(i => v0 + i), f = vals.map(() => U.R(1, 9)), n = f.reduce((a, b) => a + b, 0), flat = vals.flatMap((v, i) => Array(f[i]).fill(v)), md = med(flat), loc = (n + 1) / 2;
      return U.num({ q: '<p>Customers rated a new app feature from ' + vals[0] + ' to ' + vals[4] + '.</p>', table: tbl(U, ['Rating', 'Frequency'], vals.map((v, i) => [v, f[i]])) + '<p>What is the median rating?</p>', ans: md, fmt: 'num', tol: 0.001, show: nice(U, md),
        hint: `The median is at location (n + 1)/2 = ${U.fx(loc, 1)}.`, hint2: 'Count down the frequencies until you reach that position.',
        errs: [{ v: loc, msg: 'That is the location of the median, not its value.' }, { v: vals[2], msg: 'The middle row is not the median. Count positions using the frequencies.' }],
        steps: [`n = ${n}; location = (${n} + 1)/2 = ${U.fx(loc, 1)}.`, `Running counts: ${vals.map((v, i) => `${v}: up to ${f.slice(0, i + 1).reduce((a, b) => a + b, 0)}`).join('; ')}.`, `Median = ${nice(U, md)}.`] });
    }
  });

  /* ================= 2.4 ================= */
  skill('d4-sigma', {
    title: 'Sigma notation', section: '2.4',
    explain: `<p>The symbol <b>Σ</b> (capital sigma) tells you to add a specific list of numbers. Each observation gets an index number: x<sub>1</sub>, x<sub>2</sub>, … The <b>index</b> i says which observations to add; in the book's notation it starts at i = 1 and runs to N for a population or n for a sample.</p><p>Written this way, the population mean is μ = (1/N) Σ x<sub>i</sub>, adding from i = 1 to N, and the sample mean is x̄ = (1/n) Σ x<sub>i</sub>, adding from i = 1 to n. For ages 9, 1, 8.5, 10.5, 10, 8.5, 12, 8, 1, 9.5: Σx = 78, n = 10, x̄ = 7.8.</p>`,
    gen(U) {
      const k = U.R(0, 2), n = U.R(6, 8), x = Array.from({ length: n }, () => U.R(2, 40)), tab = tbl(U, ['i'].concat(x.map((_, i) => i + 1)), [['x<sub>i</sub>'].concat(x)]);
      if (k === 0) {
        const a = 1, b = U.R(3, n - 1), s = x.slice(a - 1, b).reduce((p, q) => p + q, 0);
        return U.num({ q: '<p>Daily returns logged by a store:</p>', table: tab + `<p>Evaluate Σ x<sub>i</sub> for i = ${a} to ${b}.</p>`, ans: s, fmt: 'num', tol: 0, show: String(s),
          hint: `Add x${sub(a)} through x${sub(b)}.`, hint2: `That is ${b - a + 1} values.`,
          errs: [{ v: x.reduce((p, q) => p + q, 0), msg: `Add only i = ${a} to ${b}, not every value.` }, { v: x.slice(a, b).reduce((p, q) => p + q, 0), msg: `Include x${sub(a)}: the limits are inclusive.` }],
          steps: [`i runs from ${a} to ${b}.`, `${x.slice(a - 1, b).join(' + ')}.`, `= ${s}.`] });
      }
      if (k === 1) {
        const s = x.reduce((p, q) => p + q, 0), m = s / n;
        return U.num({ q: `<p>A sample of ${n} daily returns:</p>`, table: tab + '<p>Compute x̄ = (1/n) Σ x<sub>i</sub>. Round to two decimal places.</p>', ans: m, fmt: 'num', tol: 0.006, show: U.fx(m, 2),
          hint: 'Add all the values, then multiply by 1/n.', hint2: `n = ${n}.`,
          errs: [{ v: s, msg: `That is Σx. Multiply by 1/n, that is, divide by ${n}.` }],
          steps: [`Σx = ${s}.`, `n = ${n}.`, `x̄ = ${s}/${n} = ${U.fx(m, 2)}.`] });
      }
      const Q = U.pick([['In μ = (1/N) Σ x<sub>i</sub>, what does N stand for?', 'The number of values in the population', ['The number of values in the sample', 'The sum of the values', 'The index of each value']], ['In x̄ = (1/n) Σ x<sub>i</sub>, what does n stand for?', 'The number of values in the sample', ['The number of values in the population', 'The sum of the values', 'The largest index in the population']], ['What does the symbol Σ tell you to do?', 'Add a specific list of numbers', ['Multiply the numbers together', 'Find the largest number', 'Count how many numbers there are']], ['In Σ x<sub>i</sub>, what does the index i tell you?', 'Which observations to add', ['How many times to add each value', 'The mean of the values', 'The size of the population']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1].toLowerCase()}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why,
        hint: 'Σ adds; the index says which values; N is for populations, n for samples.', hint2: 'μ is the population mean, x̄ the sample mean.',
        steps: ['Σ means add the listed values.', 'The index i runs from the lower limit to the upper limit: N for a population, n for a sample.', `So: ${Q[1].toLowerCase()}.`] });
    }
  });

  /* ================= 2.5 ================= */
  skill('d5-geo', {
    title: 'Geometric mean', section: '2.5',
    explain: `<p>The <b>geometric mean</b> of n values is the nth root of their product: x̃ = (x<sub>1</sub> · x<sub>2</sub> ··· x<sub>n</sub>)<sup>1/n</sup>. It answers the question: if all the values were the same, what would that value have to be to give the same product? For 10, 51.2 and 8 the product is 4,096, and the cube root is 16. All values must be greater than zero.</p><p>It is used for growth: of markets, investments, populations and sales. Convert each percentage change to a multiplier (+12% → 1.12, −8% → 0.92, +2% → 1.02), take the geometric mean of the multipliers, and subtract 1 to get the average rate of return: here about 1.0167 − 1 = 1.67%. Use the multipliers, not the percentages themselves. For growth from a<sub>0</sub> to a<sub>n</sub> over n equal periods, x̃ = (a<sub>n</sub>/a<sub>0</sub>)<sup>1/n</sup>.</p><p>The arithmetic mean does not account for compounding, so it gives a different, higher answer for growth.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const n = U.R(2, 4), a = Array.from({ length: n }, () => U.R(2, 60)), g = Math.pow(a.reduce((p, q) => p * q, 1), 1 / n);
        return U.num({ q: `<p>Find the geometric mean of ${a.join(', ')}. Round to two decimal places.</p>`, ans: g, fmt: 'num', tol: 0.006, show: U.fx(g, 2),
          hint: 'Multiply the values, then take the nth root.', hint2: `n = ${n}, so take the ${n === 2 ? 'square' : n === 3 ? 'cube' : 'fourth'} root.`,
          errs: [{ v: mean(a), msg: 'That is the arithmetic mean. Multiply the values and take the nth root.' }, { v: a.reduce((p, q) => p * q, 1), msg: `That is the product. Take its ${n === 2 ? 'square' : n === 3 ? 'cube' : 'fourth'} root.` }],
          steps: [`Product = ${a.join(' × ')} = ${U.fx(a.reduce((p, q) => p * q, 1))}.`, `Take the ${n === 2 ? 'square' : n === 3 ? 'cube' : 'fourth'} root.`, `x̃ = ${U.fx(g, 2)}.`] });
      }
      if (k === 1) {
        for (let t = 0; t < 100; t++) {
          const n = U.R(3, 5), r = Array.from({ length: n }, () => U.R(-12, 25)), mult = r.map(x => 1 + x / 100), g = Math.pow(mult.reduce((p, q) => p * q, 1), 1 / n), ans = (g - 1) * 100, ar = mean(r);
          if (ans < 1.2 || ans > 15 || Math.abs(ar - ans) < 0.1) continue;
          return U.num({ q: `<p>A fund returned ${r.map(x => (x >= 0 ? '+' : '−') + Math.abs(x) + '%').join(', ')} in ${n} consecutive years.</p><p>What is the average annual rate of return? Give a percentage to two decimal places.</p>`, ans, fmt: 'pct', tol: 0.02, ph: 'e.g. 1.67%', show: `${U.fx(ans, 2)}%`,
            hint: 'Turn each return into a multiplier, take the geometric mean, subtract 1.', hint2: `Multipliers: ${mult.map(x => U.fx(x, 2)).join(', ')}.`,
            errs: [{ v: ar, msg: 'That is the arithmetic mean of the percentages, which ignores compounding.' }, { v: g * 100, msg: 'Subtract 1 from the geometric mean of the multipliers.' }],
            steps: [`Multipliers: ${mult.map(x => U.fx(x, 2)).join(', ')}.`, `Geometric mean = (${mult.map(x => U.fx(x, 2)).join(' × ')})^(1/${n}) = ${U.fx(g, 4)}.`, `${U.fx(g, 4)} − 1 = ${U.fx(ans, 2)}% a year.`] });
        }
      }
      for (let t = 0; t < 100; t++) {
        const n = U.R(3, 8), a0 = U.R(20, 90) * 1000, an = Math.round(a0 * U.R(115, 260) / 100 / 1000) * 1000, g = Math.pow(an / a0, 1 / n), ans = (g - 1) * 100;
        if (ans < 2 || ans > 20) continue;
        return U.num({ q: `<p>A company's monthly orders grew from ${U.fx(a0)} to ${U.fx(an)} over ${n} years.</p><p>What was the average annual growth rate? Give a percentage to two decimal places.</p>`, ans, fmt: 'pct', tol: 0.02, ph: 'e.g. 8.5%', show: `${U.fx(ans, 2)}%`,
          hint: 'x̃ = (aₙ/a₀)^(1/n); then subtract 1.', hint2: `${U.fx(an)}/${U.fx(a0)} = ${U.fx(an / a0, 4)}; n = ${n}.`,
          errs: [{ v: (an / a0 - 1) / n * 100, msg: 'Dividing the total growth by n ignores compounding. Take the nth root.' }, { v: (an / a0 - 1) * 100, msg: `That is the total growth over all ${n} years.` }],
          steps: [`aₙ/a₀ = ${U.fx(an)}/${U.fx(a0)} = ${U.fx(an / a0, 4)}.`, `(${U.fx(an / a0, 4)})^(1/${n}) = ${U.fx(g, 4)}.`, `${U.fx(g, 4)} − 1 = ${U.fx(ans, 2)}% a year.`] });
      }
      return this.gen(U);
    }
  });

  /* ================= 2.6 ================= */
  const SH = ['Skewed to the left', 'Skewed to the right', 'Symmetrical', 'Symmetrical with two modes (bimodal)'];
  const SKC = [
    ['Most deliveries take 20 to 30 minutes, but a few take over two hours.', 'Skewed right, with the mean greater than the median'],
    ['Most employees earn a modest salary, while a few executives earn many times more.', 'Skewed right, with the mean greater than the median'],
    ['Most scores on an easy staff exam are between 85 and 100, with a few very low scores.', 'Skewed left, with the mean less than the median'],
    ['Most new cars pass inspection with close to full marks; a few score very low.', 'Skewed left, with the mean less than the median'],
    ['Package weights cluster evenly around the target, with equal spread on both sides.', 'Symmetrical, with the mean equal to the median']
  ];
  const SKO = ['Skewed right, with the mean greater than the median', 'Skewed right, with the mean less than the median', 'Skewed left, with the mean less than the median', 'Symmetrical, with the mean equal to the median'];
  skill('d6-skew', {
    title: 'Skewness and the mean, median and mode', section: '2.6',
    explain: `<p>A distribution is <b>symmetrical</b> if a vertical line through the histogram leaves two mirror-image halves; then the mean and median are equal (for 4, 5, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 10 the mean, median and mode are all 7). A symmetrical distribution with two modes (bimodal) has modes that differ from the mean and median.</p><p>A distribution <b>skewed to the left</b> is pulled out to the left: the mean is less than the median, and both are less than the mode (4, 5, 6, 6, 6, 7, 7, 7, 7, 8: mean 6.3, median 6.5, mode 7). A distribution <b>skewed to the right</b> is pulled out to the right: the mean is the largest and the mode the smallest (6, 7, 7, 7, 7, 8, 8, 8, 9, 10: mean 7.7, median 7.5, mode 7). The mean is affected by outliers; the median is not. These patterns do not hold for every data set, especially discrete data.</p><p>Sample skewness can be measured as a<sub>3</sub> = Σ(x<sub>i</sub> − x̄)³ / (n s³). Negative means skewed left, positive skewed right, and zero symmetrical. It has no units.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const t = U.R(0, 3), mo = U.R(20, 60), d1 = U.R(2, 6), d2 = U.R(1, d1 - 1 || 1);
        let mean_, median_, mode_;
        if (t === 0) { mode_ = mo; median_ = mo - d2; mean_ = mo - d1 - 1; }
        if (t === 1) { mode_ = mo; median_ = mo + d2; mean_ = mo + d1 + 1; }
        if (t === 2) { mode_ = mean_ = median_ = mo; }
        if (t === 3) { mean_ = median_ = mo; mode_ = `${mo - d1 - 2} and ${mo + d1 + 2}`; }
        const ok = SH[t], bad = SH.filter(x => x !== ok), why = {};
        bad.forEach(b => { why[b] = t === 0 ? 'Mean < median < mode points to a left skew.' : t === 1 ? 'Mean > median > mode points to a right skew.' : t === 2 ? 'Mean = median = mode points to a symmetrical distribution.' : 'Mean = median with two different modes points to a symmetrical, bimodal distribution.'; });
        return U.mc({ q: `<p>For the delivery times at one warehouse: mean = ${mean_}, median = ${median_}, mode = ${mode_} minutes.</p><p>Which shape do these measures suggest?</p>`, ok, bad, why,
          hint: 'Compare the mean with the median, and both with the mode.', hint2: 'The mean is pulled toward the long tail.',
          steps: [`Mean ${mean_}, median ${median_}, mode ${mode_}.`, t === 0 ? 'Mean < median < mode.' : t === 1 ? 'Mean > median > mode.' : t === 2 ? 'All three are equal.' : 'Mean equals median, with two modes either side.', `So: ${ok.toLowerCase()}.`] });
      }
      if (k === 1) {
        const t = U.R(0, 2), v = t === 0 ? -U.R(30, 150) / 100 : t === 1 ? U.R(30, 150) / 100 : 0, ok = SH[t], bad = SH.filter(x => x !== ok), why = {};
        bad.forEach(b => { why[b] = 'Negative skewness means skewed left, positive means skewed right, zero means symmetrical.'; });
        return U.mc({ q: `<p>The sample skewness of a set of order values is a<sub>3</sub> = ${U.fx(v, 2)}.</p><p>Which shape does this indicate?</p>`, ok, bad, why,
          hint: 'Look at the sign of a₃.', hint2: 'Negative → left; positive → right; zero → symmetrical.',
          steps: [`a₃ = ${U.fx(v, 2)}.`, 'Negative means skewed left, positive skewed right, zero symmetrical.', `So: ${ok.toLowerCase()}.`] });
      }
      const [t, ok] = U.pick(SKC), bad = SKO.filter(x => x !== ok), why = {};
      bad.forEach(b => { why[b] = 'A long tail pulls the mean toward it: right tail → mean above median; left tail → mean below median.'; });
      return U.mc({ q: `<p>${U.esc(t)}</p><p>Which description fits these data?</p>`, ok, bad, why,
        hint: 'Which side has the long tail?', hint2: 'The mean is pulled toward the tail; the median is not.',
        steps: ['Find the side with the few extreme values.', 'The mean is pulled toward them; the median is not.', `So: ${ok.toLowerCase()}.`] });
    }
  });

  /* ================= 2.7 ================= */
  skill('d7-sd', {
    title: 'Variance and standard deviation', section: '2.7',
    explain: `<p>A <b>deviation</b> is how far a value is from the mean: x − x̄ for a sample, x − μ for a population. Deviations always add up to zero, so they cannot simply be added to measure spread.</p><p>The <b>variance</b> is the average squared deviation: divide the sum of squared deviations by n − 1 for a sample, or by N for a population. The <b>standard deviation</b> is the square root of the variance. It is zero or positive and in the same units as the data.</p><p>Sample: s = √[Σ(x − x̄)² / (n − 1)]. Population: σ = √[Σ(x − μ)² / N]. If two supermarkets both have a mean wait of 5 minutes but standard deviations of 2 and 4 minutes, waits at the second are more spread out.</p>`,
    gen(U) {
      const k = U.R(0, 3), n = U.R(5, 7), a = Array.from({ length: n }, () => U.R(2, 20)), m = mean(a), sv = svar(a), pv = pvar(a);
      if (sv === 0) return this.gen(U);
      const devs = a.map(x => x - m), ss = devs.reduce((p, q) => p + q * q, 0);
      const st = [`x̄ = ${U.fx(m, 2)}.`, `Σ(x − x̄)² = ${U.fx(ss, 2)}.`];
      if (k === 0) return U.num({ q: `<p>A sample of ${n} daily ride counts:</p>${list(U, a)}<p>What is the sample standard deviation? Round to two decimal places.</p>`, ans: Math.sqrt(sv), fmt: 'num', tol: 0.011, show: U.fx(Math.sqrt(sv), 2),
        hint: 's = √[Σ(x − x̄)² / (n − 1)].', hint2: `x̄ = ${U.fx(m, 2)}.`,
        errs: [{ v: Math.sqrt(pv), msg: `For a sample, divide by n − 1 = ${n - 1}, not by n.` }, { v: sv, msg: 'That is the variance. Take its square root.' }],
        steps: st.concat([`s = √(${U.fx(ss, 2)} / ${n - 1}) = ${U.fx(Math.sqrt(sv), 2)}.`]) });
      if (k === 1) return U.num({ q: `<p>A sample of ${n} order sizes:</p>${list(U, a)}<p>What is the sample variance? Round to two decimal places.</p>`, ans: sv, fmt: 'num', tol: 0.011, show: U.fx(sv, 2),
        hint: 's² = Σ(x − x̄)² / (n − 1).', hint2: `x̄ = ${U.fx(m, 2)}.`,
        errs: [{ v: pv, msg: `For a sample, divide by n − 1 = ${n - 1}.` }, { v: Math.sqrt(sv), msg: 'That is the standard deviation. The variance is its square.' }],
        steps: st.concat([`s² = ${U.fx(ss, 2)} / ${n - 1} = ${U.fx(sv, 2)}.`]) });
      if (k === 2) return U.num({ q: `<p>A company has exactly ${n} stores. Their weekly returns are:</p>${list(U, a)}<p>Treating these as the whole population, what is the population standard deviation? Round to two decimal places.</p>`, ans: Math.sqrt(pv), fmt: 'num', tol: 0.011, show: U.fx(Math.sqrt(pv), 2),
        hint: 'σ = √[Σ(x − μ)² / N].', hint2: `μ = ${U.fx(m, 2)}, N = ${n}.`,
        errs: [{ v: Math.sqrt(sv), msg: `For a population, divide by N = ${n}, not N − 1.` }, { v: pv, msg: 'That is the variance. Take its square root.' }],
        steps: [`μ = ${U.fx(m, 2)}.`, `Σ(x − μ)² = ${U.fx(ss, 2)}.`, `σ = √(${U.fx(ss, 2)} / ${n}) = ${U.fx(Math.sqrt(pv), 2)}.`] });
      const Q = U.pick([['What do the deviations x − x̄ of a data set always add up to?', 'Zero', ['The variance', 'The standard deviation', 'n − 1']], ['When you calculate the variance of a sample, what do you divide the sum of squared deviations by?', 'n − 1', ['n', 'N', 'n + 1']], ['Which of these can never be negative?', 'The standard deviation', ['A deviation', 'The sum of the deviations minus one', 'The mean minus the median']], ['In what units is the standard deviation measured?', 'The same units as the data', ['The units of the data, squared', 'Percent', 'It has no units']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1]}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'Think about how deviations, variance and standard deviation are defined.', hint2: 'Deviations add to zero; the variance squares them; the standard deviation is its square root.', steps: ['Deviations always add up to zero.', 'Sample variance divides by n − 1; the standard deviation is its square root, zero or positive, in the data\'s units.', `So: ${Q[1]}.`] });
    }
  });

  skill('d7-freqsd', {
    title: 'Standard deviation from a frequency table', section: '2.7',
    explain: `<p>When data come in a frequency table, weight each squared deviation by its frequency f: s = √[Σf(x − x̄)² / (n − 1)] for a sample. For 20 ages with x̄ = 10.525 and Σf(x − x̄)² = 9.7375, s² = 9.7375/19 = 0.5125 and s ≈ 0.72.</p><p>For grouped data, use the class midpoints m: x̄ = Σfm / Σf and s = √[Σf(m − x̄)² / (n − 1)]. Exact values cannot be found from grouped data, so these are estimates. For 24 values with x̄ = 6.88 and Σf(m − x̄)² = 152.62, s² ≈ 6.64 and s ≈ 2.58.</p>`,
    gen(U) {
      const grouped = Math.random() < 0.4, w = 5, st = U.R(1, 5) * 5 - 0.5;
      const xs = grouped ? [0, 1, 2, 3, 4].map(i => st + i * w + w / 2) : (() => { const v0 = U.R(1, 6); return [0, 1, 2, 3, 4].map(i => v0 + i); })();
      const f = xs.map(() => U.R(1, 10)), n = f.reduce((a, b) => a + b, 0), m = xs.reduce((a, x, i) => a + x * f[i], 0) / n, ss = xs.reduce((a, x, i) => a + f[i] * (x - m) * (x - m), 0), s = Math.sqrt(ss / (n - 1));
      const table = grouped ? tbl(U, ['Class', 'Frequency'], xs.map((x, i) => [`${U.fx(x - w / 2, 1)}–${U.fx(x + w / 2, 1)}`, f[i]])) : tbl(U, ['Value', 'Frequency'], xs.map((x, i) => [x, f[i]]));
      return U.num({ q: `<p>${grouped ? 'Minutes late for a sample of deliveries, grouped' : 'Number of app sessions per day for a sample of users'}:</p>`, table: table + `<p>${grouped ? 'Estimate' : 'Find'} the sample standard deviation. Round to two decimal places.</p>`, ans: s, fmt: 'num', tol: 0.02, show: U.fx(s, 2),
        hint: `s = √[Σf(${grouped ? 'm' : 'x'} − x̄)² / (n − 1)].`, hint2: `n = ${n}; x̄ = ${U.fx(m, 3)}${grouped ? `; midpoints ${xs.map(x => U.fx(x, 1)).join(', ')}` : ''}.`,
        errs: [{ v: Math.sqrt(ss / n), msg: `For a sample, divide by n − 1 = ${n - 1}.` }, { v: ss / (n - 1), msg: 'That is the variance. Take its square root.' }],
        steps: [`n = ${n}; x̄ = ${U.fx(m, 3)}.`, `Σf(${grouped ? 'm' : 'x'} − x̄)² = ${U.fx(ss, 3)}.`, `s = √(${U.fx(ss, 3)} / ${n - 1}) = ${U.fx(s, 2)}.`] });
    }
  });

  skill('d7-z', {
    title: 'Number of standard deviations', section: '2.7',
    explain: `<p>The number of standard deviations a value is from the mean is z = (x − x̄)/s for a sample, or z = (x − μ)/σ for a population. Rearranged: x = x̄ + z·s, or x = μ + z·σ. A negative z means the value is below the mean.</p><p>To compare values from data sets with different means and standard deviations, compare their z values. John's GPA of 2.85 at a school with mean 3.0 and standard deviation 0.7 gives z = −0.21; Ali's score of 77 at a school with mean 80 and standard deviation 10 gives z = −0.3. John's z is higher, so relative to his school he did better.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const mu = U.R(20, 80), sd = U.R(3, 15), x = mu + U.pick([-1, 1]) * U.R(1, 30), z = (x - mu) / sd;
        return U.num({ q: `<p>Weekly sales calls per agent have mean ${mu} and standard deviation ${sd}. One agent made ${x} calls.</p><p>How many standard deviations from the mean is this? Give z to two decimal places.</p>`, ans: z, fmt: 'num', tol: 0.006, show: U.fx(z, 2),
          hint: 'z = (x − x̄)/s.', hint2: `(${x} − ${mu}) / ${sd}.`,
          errs: [{ v: -z, msg: 'Check the sign: subtract the mean from the value.' }, { v: x - mu, msg: `Divide the difference by the standard deviation, ${sd}.` }],
          steps: [`x − x̄ = ${x} − ${mu} = ${x - mu}.`, `÷ ${sd}.`, `z = ${U.fx(z, 2)}.`] });
      }
      if (k === 1) {
        const mu = U.R(20, 80), sd = U.R(2, 12), z = U.pick([-2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3]), x = mu + z * sd;
        return U.num({ q: `<p>Delivery times have mean ${mu} and standard deviation ${sd} minutes.</p><p>What delivery time is ${Math.abs(z)} standard deviations ${z < 0 ? 'below' : 'above'} the mean?</p>`, ans: x, fmt: 'num', tol: 0.001, show: nice(U, x),
          hint: 'x = x̄ + z·s.', hint2: `z = ${z}.`,
          errs: [{ v: mu - z * sd, msg: z < 0 ? 'Below the mean means a negative z: subtract.' : 'Above the mean means a positive z: add.' }, { v: mu + z, msg: `Multiply z by the standard deviation, ${sd}.` }],
          steps: [`z = ${z}.`, `x = ${mu} + (${z})(${sd}).`, `x = ${nice(U, x)} minutes.`] });
      }
      for (let t = 0; t < 50; t++) {
        const m1 = U.R(40, 80), s1 = U.R(4, 12), x1 = m1 + U.R(-10, 15), m2 = U.R(40, 80), s2 = U.R(4, 12), x2 = m2 + U.R(-10, 15), z1 = (x1 - m1) / s1, z2 = (x2 - m2) / s2;
        if (Math.abs(z1 - z2) < 0.15) continue;
        const ok = z1 > z2 ? 'Aigerim' : 'Daniyar', bad = [z1 > z2 ? 'Daniyar' : 'Aigerim', 'They did equally well', 'They cannot be compared, because the groups differ'], why = {};
        bad.forEach(b => { why[b] = `Compare z values: Aigerim ${U.fx(z1, 2)}, Daniyar ${U.fx(z2, 2)}.`; });
        return U.mc({ q: `<p>Two sales reps work in different regions. Aigerim closed ${x1} deals; her region's mean is ${m1} with standard deviation ${s1}. Daniyar closed ${x2}; his region's mean is ${m2} with standard deviation ${s2}.</p><p>Relative to their own region, who did better?</p>`, ok, bad, why,
          hint: 'Compare z values, not raw counts.', hint2: 'z = (x − mean)/standard deviation for each.',
          steps: [`Aigerim: z = (${x1} − ${m1})/${s1} = ${U.fx(z1, 2)}.`, `Daniyar: z = (${x2} − ${m2})/${s2} = ${U.fx(z2, 2)}.`, `More deals are better, so the higher z wins: ${ok}.`] });
      }
      return this.gen(U);
    }
  });

  skill('d7-rules', {
    title: "Chebyshev's rule and the Empirical Rule", section: '2.7',
    explain: `<p><b>Chebyshev's rule</b> holds for any distribution: at least 75% of the data lie within 2 standard deviations of the mean, at least 89% within 3, and at least 95% within 4.5.</p><p><b>The Empirical Rule</b> holds only for bell-shaped, symmetric distributions: about 68% of the data lie within 1 standard deviation of the mean, about 95% within 2, and more than 99% within 3.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) {
        const kk = U.pick([2, 3, 4.5]), ans = { 2: 75, 3: 89, 4.5: 95 }[kk];
        return U.num({ q: `<p>The shape of a distribution of invoice amounts is unknown.</p><p>At least what percent of the invoices lie within ${kk} standard deviations of the mean?</p>`, ans, fmt: 'pct', tol: 0.5, ph: 'e.g. 75%', show: `${ans}%`,
          hint: 'With an unknown shape, use Chebyshev\'s rule.', hint2: 'Chebyshev: 75% within 2, 89% within 3, 95% within 4.5.',
          errs: kk === 2 ? [{ v: 95, msg: 'That is the Empirical Rule, which needs a bell-shaped distribution.' }] : kk === 3 ? [{ v: 99, msg: 'That is the Empirical Rule, which needs a bell-shaped distribution.' }, { v: 99.7, msg: 'That is the Empirical Rule, which needs a bell-shaped distribution.' }] : [],
          steps: ['The shape is unknown, so use Chebyshev\'s rule.', 'At least 75% within 2, 89% within 3, 95% within 4.5 standard deviations.', `At least ${ans}%.`] });
      }
      if (k === 1) {
        const kk = U.pick([1, 2]), ans = kk === 1 ? 68 : 95;
        return U.num({ q: `<p>Package weights follow a bell-shaped, symmetric distribution.</p><p>About what percent of packages lie within ${kk} standard deviation${kk > 1 ? 's' : ''} of the mean?</p>`, ans, fmt: 'pct', tol: 0.5, ph: 'e.g. 68%', show: `${ans}%`,
          hint: 'Bell-shaped and symmetric: use the Empirical Rule.', hint2: 'About 68% within 1, about 95% within 2.',
          errs: kk === 2 ? [{ v: 75, msg: 'That is Chebyshev\'s rule. For a bell-shaped distribution, use the Empirical Rule.' }] : [],
          steps: ['Bell-shaped and symmetric, so use the Empirical Rule.', 'About 68% within 1, about 95% within 2, more than 99% within 3.', `About ${ans}%.`] });
      }
      if (k === 2) {
        const mu = U.R(30, 90), sd = U.R(2, 10), kk = U.pick([1, 2, 3]), up = Math.random() < 0.5, ans = up ? mu + kk * sd : mu - kk * sd;
        return U.num({ q: `<p>Call durations have mean ${mu} and standard deviation ${sd} seconds.</p><p>What is the ${up ? 'upper' : 'lower'} end of the range within ${kk} standard deviation${kk > 1 ? 's' : ''} of the mean?</p>`, ans, fmt: 'num', tol: 0.001, show: String(ans),
          hint: `Mean ${up ? '+' : '−'} ${kk} × standard deviation.`, hint2: `${kk} × ${sd} = ${kk * sd}.`,
          errs: [{ v: up ? mu - kk * sd : mu + kk * sd, msg: `That is the ${up ? 'lower' : 'upper'} end.` }, { v: up ? mu + sd : mu - sd, msg: `Multiply the standard deviation by ${kk}.` }],
          steps: [`${kk} × ${sd} = ${kk * sd}.`, `${mu} ${up ? '+' : '−'} ${kk * sd}.`, `= ${ans} seconds.`] });
      }
      const bell = Math.random() < 0.5, ok = bell ? 'About 95%, by the Empirical Rule' : "At least 75%, by Chebyshev's rule", bad = bell ? ["At least 75%, by Chebyshev's rule, and nothing more precise", 'Exactly 50%', 'About 68%, by the Empirical Rule'] : ['About 95%, by the Empirical Rule', 'Exactly 50%', 'About 68%, by the Empirical Rule'];
      const why = {}; bad.forEach(b => { why[b] = bell ? 'For a bell-shaped, symmetric distribution, the Empirical Rule gives about 95% within 2 standard deviations.' : 'With an unknown or skewed shape, only Chebyshev\'s rule applies: at least 75% within 2 standard deviations.'; });
      return U.mc({ q: `<p>${bell ? 'Monthly utility bills follow a bell-shaped, symmetric distribution.' : 'Customer spending is strongly skewed to the right.'}</p><p>What can you say about the share of values within 2 standard deviations of the mean?</p>`, ok, bad, why,
        hint: 'Which rule fits the shape?', hint2: 'Empirical Rule: bell-shaped and symmetric only. Chebyshev: any shape.',
        steps: [bell ? 'The distribution is bell-shaped and symmetric.' : 'The distribution is skewed, not bell-shaped.', bell ? 'So the Empirical Rule applies.' : 'So only Chebyshev\'s rule applies.', `${ok}.`] });
    }
  });

  skill('d7-cv', {
    title: 'Coefficient of variation', section: '2.7',
    explain: `<p>The <b>coefficient of variation</b> is CV = (s / x̄) × 100, for a mean that is not zero. It expresses the standard deviation as a percentage of the mean, so it adjusts for differences in the scale of the data and allows a direct comparison of spread.</p>`,
    gen(U) {
      if (Math.random() < 0.55) {
        const m = U.R(20, 400), s = Math.max(1, Math.round(m * U.R(5, 45) / 100)), cv = s / m * 100;
        return U.num({ q: `<p>Daily orders at a warehouse have mean ${m} and standard deviation ${s}.</p><p>What is the coefficient of variation? Give a percentage to one decimal place.</p>`, ans: cv, fmt: 'pct', tol: 0.06, ph: 'e.g. 12.5%', show: `${U.fx(cv, 1)}%`,
          hint: 'CV = (s / x̄) × 100.', hint2: `${s} ÷ ${m} × 100.`,
          errs: [{ v: m / s * 100, msg: 'Divide the standard deviation by the mean, not the other way round.' }],
          steps: [`s / x̄ = ${s} / ${m} = ${U.fx(s / m, 4)}.`, '× 100.', `CV = ${U.fx(cv, 1)}%.`] });
      }
      for (let t = 0; t < 50; t++) {
        const m1 = U.R(5, 60) * 1000, s1 = Math.round(m1 * U.R(5, 40) / 100), m2 = U.R(10, 90), s2 = Math.max(1, Math.round(m2 * U.R(5, 40) / 100)), c1 = s1 / m1 * 100, c2 = s2 / m2 * 100;
        if (Math.abs(c1 - c2) < 2) continue;
        const ok = c1 > c2 ? 'Order values' : 'Delivery times', bad = [c1 > c2 ? 'Delivery times' : 'Order values', 'They vary equally', 'They cannot be compared, because the scales differ'], why = {};
        bad.forEach(b => { why[b] = `CV: order values ${U.fx(c1, 1)}%, delivery times ${U.fx(c2, 1)}%. The CV adjusts for scale, so the two can be compared directly.`; });
        return U.mc({ q: `<p>Order values have mean ${U.fx(m1)} KZT and standard deviation ${U.fx(s1)} KZT. Delivery times have mean ${m2} minutes and standard deviation ${s2} minutes.</p><p>Which varies more relative to its mean?</p>`, ok, bad, why,
          hint: 'Compare coefficients of variation.', hint2: 'CV = (s / x̄) × 100 for each.',
          steps: [`Order values: ${U.fx(s1)} / ${U.fx(m1)} × 100 = ${U.fx(c1, 1)}%.`, `Delivery times: ${s2} / ${m2} × 100 = ${U.fx(c2, 1)}%.`, `Higher CV: ${ok.toLowerCase()}.`] });
      }
      return this.gen(U);
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
