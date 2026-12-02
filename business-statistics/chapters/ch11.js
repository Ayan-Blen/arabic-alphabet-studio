/* Chapter 11: The Chi-Square Distribution. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's facts, formulas and test wording; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch11', num: 11, title: 'The chi-square distribution', bookTitle: 'The Chi-Square Distribution', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('11.1', 'Facts about chi-square', '11-1-facts-about-the-chi-square-distribution');
  sec('11.2', 'Test of a single variance', '11-2-test-of-a-single-variance');
  sec('11.3', 'Goodness-of-fit test', '11-3-goodness-of-fit-test');
  sec('11.4', 'Test of independence', '11-4-test-of-independence');
  sec('11.5', 'Test for homogeneity', '11-5-test-for-homogeneity');
  sec('11.6', 'Comparing the chi-square tests', '11-6-comparison-of-the-chi-square-tests');
  const tbl = (U, head, rows) => `<div class="m-scroll"><table class="m-table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const crit = (U, a, df) => U.st.chi2Inv(1 - a, df);

  skill('x1-facts', {
    title: 'Facts about the chi-square distribution', section: '11.1',
    explain: `<p>Notation: X ~ χ²<sub>df</sub>, where the degrees of freedom depend on how chi-square is being used. The chi-square random variable is a sum of squared independent standard normal variables, so it is never negative: any chi-square test statistic is ≥ 0.</p><p>The mean is μ = df and the standard deviation is σ = √(2·df). The curve is skewed to the right, with the mean just to the right of the peak; there is a different curve for each df. When df &gt; 90 the curve approximates a normal distribution: for df = 1,000, approximately N(1,000, 44.7).</p>`,
    gen(U) {
      const k = U.R(0, 2), df = U.R(2, 120);
      if (k === 0) return U.num({ q: `<p>X ~ χ² with ${df} degrees of freedom.</p><p>What is the mean of X?</p>`, ans: df, fmt: 'num', tol: 0.001, show: String(df), hint: 'μ = df.', hint2: `df = ${df}.`, errs: [{ v: Math.sqrt(2 * df), msg: 'That is the standard deviation. The mean equals df.' }], steps: ['For chi-square, μ = df.', `df = ${df}.`, `μ = ${df}.`] });
      if (k === 1) return U.num({ q: `<p>X ~ χ² with ${df} degrees of freedom.</p><p>What is the standard deviation of X? Two decimal places.</p>`, ans: Math.sqrt(2 * df), fmt: 'num', tol: 0.006, show: U.fx(Math.sqrt(2 * df), 2), hint: 'σ = √(2·df).', hint2: `√(2 × ${df}).`, errs: [{ v: 2 * df, msg: 'That is the variance. Take the square root.' }, { v: Math.sqrt(df), msg: 'Multiply df by 2 inside the square root.' }], steps: ['σ = √(2·df).', `√${2 * df}.`, `= ${U.fx(Math.sqrt(2 * df), 2)}.`] });
      const Q = U.pick([['What shape is the chi-square curve?', 'Skewed to the right', ['Symmetric and bell-shaped for every df', 'Skewed to the left', 'Uniform']], ['Which value can a chi-square test statistic never take?', 'A negative number', ['Zero', 'A number larger than df', 'A decimal']], ['For roughly what df does the chi-square curve approximate a normal curve?', 'df greater than 90', ['df of 2', 'df of 10', 'Never']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1].toLowerCase()}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'Chi-square is a sum of squares.', hint2: 'Squares are never negative; the curve is skewed right.', steps: ['χ² is a sum of squared standard normal variables, so it is ≥ 0.', 'The curve is skewed right and approaches normal when df > 90.', `So: ${Q[1].toLowerCase()}.`] });
    }
  });

  skill('x2-var', {
    title: 'Test of a single variance', section: '11.2',
    explain: `<p>To test a population variance, assuming the population is normal: χ²<sub>c</sub> = (n − 1)s²/σ<sub>0</sub>², with df = n − 1, where s² is the sample variance and σ<sub>0</sub>² the hypothesized variance.</p><p>Hypotheses can be two-tailed (H<sub>a</sub>: σ² ≠ σ<sub>0</sub>²), right-tailed (&gt;) or left-tailed (&lt;). The chi-square table gives, for each df, the value with a stated area to its right. Because the distribution is not symmetric, a left-tail critical value is read from the column for 1 − α (0.95 when α = 0.05); a two-tailed test puts α/2 in each tail. Reject H<sub>0</sub> if the test statistic falls in the tail region.</p><p>n = 25, s = 3.5, σ<sub>0</sub> = 7.2, left-tailed at 0.05: χ²<sub>c</sub> = 24(3.5)²/7.2² = 5.67, below the critical value 13.85, so reject H<sub>0</sub>.</p>`,
    chart: 'chitable',
    gen(U) {
      const n = U.R(10, 30), df = n - 1, s0 = U.R(4, 15), s = +(s0 * U.R(50, 160) / 100).toFixed(1), chi = df * s * s / (s0 * s0), k = U.R(0, 2);
      if (k === 0) return U.num({ q: `<p>Waiting times are normal. H0: σ = ${s0} minutes. A sample of ${n} gives s = ${s} minutes.</p><p>What is χ²<sub>c</sub>? Two decimal places.</p>`, ans: chi, fmt: 'num', tol: 0.011, show: U.fx(chi, 2),
        hint: 'χ² = (n − 1)s²/σ0².', hint2: `(${df})(${s})² / ${s0}².`, errs: [{ v: n * s * s / (s0 * s0), msg: 'Use n − 1, not n.' }, { v: df * s / s0, msg: 'Square s and σ0.' }],
        steps: [`n − 1 = ${df}.`, `${df} × ${s}² / ${s0}² = ${U.fx(df * s * s, 2)} / ${s0 * s0}.`, `χ²c = ${U.fx(chi, 2)}.`] });
      const left = k === 1, a = 0.05, cv = left ? crit(U, 0.95, df) : crit(U, 0.05, df), rej = left ? chi < cv : chi > cv;
      if (Math.abs(chi - cv) < 0.3) return this.gen(U);
      const ok = rej ? 'Reject H0: the test statistic is in the tail region' : 'Do not reject H0: the test statistic is not in the tail region', bad = [rej ? 'Do not reject H0: the test statistic is not in the tail region' : 'Reject H0: the test statistic is in the tail region', 'Reject H0, because χ² is positive', 'Accept H0 as proven'], why = {};
      bad.forEach(b => { why[b] = `χ²c = ${U.fx(chi, 2)}; ${left ? 'left' : 'right'}-tail critical value at 0.05 with df = ${df} is ${U.fx(cv, 3)}.`; });
      return U.mc({ q: `<p>H0: σ² ${left ? '≥' : '≤'} ${s0}²; Ha: σ² ${left ? '&lt;' : '&gt;'} ${s0}²; α = 0.05. A sample of ${n} gives s = ${s}.</p><p>What is the decision?</p>`, ok, bad, why,
        hint: `Compute χ²c, then compare with the ${left ? 'left' : 'right'}-tail critical value for df = ${df}.`, hint2: `χ²c = ${U.fx(chi, 2)}; critical value = ${U.fx(cv, 3)} (${left ? '0.95' : '0.05'} column).`,
        steps: [`χ²c = ${df}(${s})²/${s0}² = ${U.fx(chi, 2)}.`, `Critical value (df = ${df}, ${left ? 'area 0.95 to the right' : 'area 0.05 to the right'}) = ${U.fx(cv, 3)}.`, rej ? 'In the tail: reject H0.' : 'Not in the tail: do not reject H0.'] });
    }
  });

  const GC = [{ t: 'Orders by weekday (Mon–Fri) for an online shop', cats: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] }, { t: 'Support tickets by channel', cats: ['App', 'Phone', 'Email', 'Chat'] }, { t: 'Rides by tariff', cats: ['Economy', 'Comfort', 'Business'] }];
  skill('x3-gof', {
    title: 'Goodness-of-fit test', section: '11.3',
    explain: `<p>A <b>goodness-of-fit test</b> decides whether observed data fit a claimed distribution. H<sub>0</sub>: the data fit the distribution; H<sub>a</sub>: they do not.</p><p>Expected counts are the claimed proportions times the sample size (0.10 × 600 = 60). Each expected count must be at least five; small categories can be combined. The test statistic is Σ(O − E)²/E over the k categories, with df = k − 1. The test is right-tailed.</p><p>Absent days observed 15, 12, 9, 9, 15 against an equal split of 12 each: χ² = 3, df = 4, critical value 9.48 at the 0.05 level: do not reject H<sub>0</sub>.</p>`,
    chart: 'chitable',
    gen(U) {
      const g = U.pick(GC), k = g.cats.length, eq = Math.random() < 0.5, p = eq ? g.cats.map(() => 1 / k) : (() => { const w = g.cats.map(() => U.R(1, 5)), s = w.reduce((a, b) => a + b, 0); return w.map(x => x / s); })();
      const n = U.R(10, 40) * 10, E = p.map(x => x * n), O = E.map(e => Math.max(0, Math.round(e + U.R(-30, 30) / 100 * e))), N = O.reduce((a, b) => a + b, 0);
      const E2 = p.map(x => x * N); if (E2.some(e => e < 5)) return this.gen(U);
      const chi = O.reduce((a, o, i) => a + (o - E2[i]) * (o - E2[i]) / E2[i], 0), part = U.R(0, 2);
      const claim = eq ? 'The claim is that all categories are equally common.' : `The claimed shares are ${g.cats.map((c, i) => `${c} ${U.fx(p[i] * 100, 1)}%`).join(', ')}.`;
      const table = tbl(U, ['Category', 'Observed'], g.cats.map((c, i) => [c, O[i]]));
      if (part === 0) { const i = U.R(0, k - 1); return U.num({ q: `<p>${g.t}, ${N} in total. ${claim}</p>`, table: table + `<p>What is the expected count for ${g.cats[i]}? Two decimal places.</p>`, ans: E2[i], fmt: 'num', tol: 0.006, show: U.fx(E2[i], 2),
        hint: 'Expected = claimed share × total.', hint2: `${U.fx(p[i], 4)} × ${N}.`, errs: [{ v: O[i], msg: 'That is the observed count.' }], steps: [`Claimed share for ${g.cats[i]}: ${U.fx(p[i], 4)}.`, `× ${N}.`, `E = ${U.fx(E2[i], 2)}.`] }); }
      if (part === 1) return U.num({ q: `<p>${g.t}, ${N} in total. ${claim}</p>`, table: table + '<p>What is the test statistic Σ(O − E)²/E? Two decimal places.</p>', ans: chi, fmt: 'num', tol: 0.02, show: U.fx(chi, 2),
        hint: 'Find each expected count, then add (O − E)²/E across categories.', hint2: `Expected: ${E2.map(e => U.fx(e, 2)).join(', ')}.`, errs: [{ v: O.reduce((a, o, i) => a + (o - E2[i]) * (o - E2[i]), 0), msg: 'Divide each squared difference by its expected count.' }],
        steps: [`Expected: ${E2.map(e => U.fx(e, 2)).join(', ')}.`, g.cats.map((c, i) => `${c}: (${O[i]} − ${U.fx(E2[i], 2)})²/${U.fx(E2[i], 2)} = ${U.fx((O[i] - E2[i]) ** 2 / E2[i], 3)}`).join('; ') + '.', `χ² = ${U.fx(chi, 2)}.`] });
      const cv = crit(U, 0.05, k - 1), rej = chi > cv;
      if (Math.abs(chi - cv) < 0.3) return this.gen(U);
      const ok = rej ? `Reject H0: χ² = ${U.fx(chi, 2)} is above ${U.fx(cv, 3)}; the data do not fit` : `Do not reject H0: χ² = ${U.fx(chi, 2)} is below ${U.fx(cv, 3)}`, bad = [rej ? `Do not reject H0: χ² = ${U.fx(chi, 2)} is below ${U.fx(cv, 3)}` : `Reject H0: χ² = ${U.fx(chi, 2)} is above ${U.fx(cv, 3)}; the data do not fit`, `Use df = ${k} and reject H0`, 'Reject H0, because the observed counts are not exactly the expected ones'], why = {};
      bad.forEach(b => { why[b] = `df = k − 1 = ${k - 1}; critical value at 0.05 = ${U.fx(cv, 3)}; χ² = ${U.fx(chi, 2)}.`; });
      return U.mc({ q: `<p>${g.t}, ${N} in total. ${claim} α = 0.05.</p>`, table: table + '<p>What is the decision?</p>', ok, bad, why, hint: 'Compute χ², use df = k − 1, compare with the right-tail critical value.', hint2: `χ² = ${U.fx(chi, 2)}; df = ${k - 1}.`,
        steps: [`χ² = ${U.fx(chi, 2)}; df = ${k} − 1 = ${k - 1}.`, `Critical value (0.05) = ${U.fx(cv, 3)}.`, rej ? 'Above it: reject H0.' : 'Below it: do not reject H0.'] });
    }
  });

  const IC = [{ r: ['Mobile', 'Desktop'], c: ['Card', 'Wallet', 'Cash'], t: 'device and payment method' }, { r: ['Morning', 'Evening'], c: ['Economy', 'Comfort'], t: 'time of day and tariff' }, { r: ['New', 'Returning', 'Lapsed'], c: ['Opened email', 'Did not open'], t: 'customer type and email response' }];
  skill('x4-indep', {
    title: 'Test of independence', section: '11.4',
    explain: `<p>A <b>test of independence</b> decides whether two factors are independent. H<sub>0</sub>: the two factors are independent; H<sub>a</sub>: they are not independent (dependent).</p><p>The expected count for each cell of the contingency table is E = (row total)(column total)/(total surveyed), and each must be at least five. The test statistic is Σ(O − E)²/E over all cells, with df = (rows − 1)(columns − 1). The test is always right-tailed.</p><p>Of 755 drivers, 70 had speeding violations and 305 used phones: the expected count for both is (70)(305)/755 ≈ 28.3. For a 3 × 3 table, df = 4.</p>`,
    chart: 'chitable',
    gen(U) {
      const c = U.pick(IC), M = c.r.map(() => c.c.map(() => U.R(15, 80))), rt = M.map(r => r.reduce((a, b) => a + b, 0)), ct = c.c.map((_, j) => M.reduce((a, r) => a + r[j], 0)), g = rt.reduce((a, b) => a + b, 0), E = M.map((r, i) => r.map((_, j) => rt[i] * ct[j] / g));
      const chi = M.reduce((a, r, i) => a + r.reduce((b, o, j) => b + (o - E[i][j]) ** 2 / E[i][j], 0), 0), df = (c.r.length - 1) * (c.c.length - 1), k = U.R(0, 2), i = U.R(0, c.r.length - 1), j = U.R(0, c.c.length - 1);
      const table = tbl(U, [''].concat(c.c, ['Total']), c.r.map((r, x) => [r].concat(M[x], [rt[x]])).concat([['Total'].concat(ct, [g])]));
      const intro = `<p>Customers classified by ${c.t}:</p>`;
      if (k === 0) return U.num({ q: intro, table: table + `<p>Under H0 (independence), what is the expected count for ${c.r[i]} and ${c.c[j]}? Two decimal places.</p>`, ans: E[i][j], fmt: 'num', tol: 0.006, show: U.fx(E[i][j], 2),
        hint: 'E = (row total)(column total)/total.', hint2: `(${rt[i]})(${ct[j]})/${g}.`, errs: [{ v: M[i][j], msg: 'That is the observed count.' }, { v: rt[i] * ct[j], msg: `Divide by the total, ${g}.` }],
        steps: [`Row total ${rt[i]}, column total ${ct[j]}, total ${g}.`, `(${rt[i]} × ${ct[j]}) / ${g}.`, `E = ${U.fx(E[i][j], 2)}.`] });
      if (k === 1) return U.num({ q: intro, table: table + '<p>How many degrees of freedom does the test of independence have?</p>', ans: df, fmt: 'count', tol: 0, show: String(df),
        hint: 'df = (rows − 1)(columns − 1).', hint2: `${c.r.length} rows, ${c.c.length} columns (not counting totals).`, errs: [{ v: c.r.length * c.c.length - 1, msg: 'Use (rows − 1)(columns − 1).' }, { v: c.c.length - 1, msg: 'That is columns − 1 only.' }],
        steps: [`${c.r.length} rows, ${c.c.length} columns.`, `(${c.r.length} − 1)(${c.c.length} − 1).`, `df = ${df}.`] });
      const cv = crit(U, 0.05, df), rej = chi > cv;
      if (Math.abs(chi - cv) < 0.3) return this.gen(U);
      const ok = rej ? 'Reject H0: the factors are dependent' : 'Do not reject H0: no evidence the factors are dependent', bad = [rej ? 'Do not reject H0: no evidence the factors are dependent' : 'Reject H0: the factors are dependent', 'Accept H0: the factors are proven independent', 'The test is left-tailed, so reject H0'], why = {};
      bad.forEach(b => { why[b] = `χ² = ${U.fx(chi, 2)}, df = ${df}, right-tail critical value at 0.05 = ${U.fx(cv, 3)}.`; });
      return U.mc({ q: intro + '<p>Test at α = 0.05.</p>', table: table + '<p>What is the decision?</p>', ok, bad, why, hint: 'Compute the expected counts, then χ² = Σ(O − E)²/E, df = (r − 1)(c − 1).', hint2: `χ² = ${U.fx(chi, 2)}; df = ${df}; critical value ${U.fx(cv, 3)}.`,
        steps: [`Expected counts from (row total)(column total)/total.`, `χ² = ${U.fx(chi, 2)}; df = ${df}; critical value = ${U.fx(cv, 3)}.`, rej ? 'Above the critical value: reject H0.' : 'Below the critical value: do not reject H0.'] });
    }
  });

  skill('x5-homog', {
    title: 'Test for homogeneity', section: '11.5',
    explain: `<p>A <b>test for homogeneity</b> decides whether two populations have the same distribution, which a goodness-of-fit test cannot do. H<sub>0</sub>: the distributions of the two populations are the same; H<sub>a</sub>: they are not the same.</p><p>The book says the test statistic is computed in the same way as the test for independence: Σ(O − E)²/E, with expected counts from the row and column totals, and every expected count must be at least five. For the two-population table, df = number of columns − 1. It is used for comparisons such as men versus women, before versus after, or east versus west, with a categorical variable of more than two values.</p><p>Living arrangements of 250 men and 300 women in four categories: df = 3, critical value 7.815, χ² = 10.129: reject H<sub>0</sub>.</p>`,
    chart: 'chitable',
    gen(U) {
      const cats = U.pick([['Card', 'Cash', 'Wallet', 'Voucher'], ['Economy', 'Comfort', 'Business'], ['App', 'Phone', 'Email', 'Chat', 'Branch']]), pops = U.pick([['City A', 'City B'], ['Before redesign', 'After redesign'], ['Weekday', 'Weekend']]);
      const M = pops.map(() => cats.map(() => U.R(20, 90))), rt = M.map(r => r.reduce((a, b) => a + b, 0)), ct = cats.map((_, j) => M[0][j] + M[1][j]), g = rt[0] + rt[1], E = M.map((r, i) => r.map((_, j) => rt[i] * ct[j] / g)), chi = M.reduce((a, r, i) => a + r.reduce((b, o, j) => b + (o - E[i][j]) ** 2 / E[i][j], 0), 0), k = U.R(0, 2);
      const table = tbl(U, [''].concat(cats, ['Total']), pops.map((p, i) => [p].concat(M[i], [rt[i]])));
      if (k === 0) { const ok = `H0: the distributions for ${pops[0]} and ${pops[1]} are the same; Ha: they are not the same`, bad = [`H0: the distributions are different; Ha: they are the same`, `H0: the two factors are dependent; Ha: they are independent`, `H0: ${pops[0]} fits a uniform distribution; Ha: it does not`], why = {};
        bad.forEach(b => { why[b] = 'A test for homogeneity asks whether two populations have the same distribution; H0 says they do.'; });
        return U.mc({ q: `<p>An analyst compares the mix of ${cats.join('/')} between ${pops[0]} and ${pops[1]}.</p><p>Which hypotheses fit a test for homogeneity?</p>`, ok, bad, why, hint: 'H0 is the "no difference" statement.', hint2: 'Two populations, one categorical variable.',
          steps: ['Two populations, one categorical variable: test for homogeneity.', 'H0: the two distributions are the same.', 'Ha: they are not the same.'] }); }
      if (k === 1) return U.num({ q: `<p>The mix of ${cats.join('/')} for two groups:</p>`, table: table + '<p>How many degrees of freedom does the test for homogeneity use?</p>', ans: cats.length - 1, fmt: 'count', tol: 0, show: String(cats.length - 1),
        hint: 'df = number of columns − 1.', hint2: `${cats.length} categories.`, errs: [{ v: cats.length, msg: 'Subtract 1.' }, { v: 2 * cats.length - 1, msg: 'df = number of columns − 1.' }],
        steps: [`${cats.length} category columns.`, 'df = columns − 1.', `df = ${cats.length - 1}.`] });
      return U.num({ q: `<p>The mix of ${cats.join('/')} for two groups:</p>`, table: table + '<p>What is the test statistic Σ(O − E)²/E? Two decimal places.</p>', ans: chi, fmt: 'num', tol: 0.02, show: U.fx(chi, 2),
        hint: 'E = (row total)(column total)/total for each cell.', hint2: `Total = ${g}; column totals ${ct.join(', ')}.`, errs: [{ v: M.reduce((a, r, i) => a + r.reduce((b, o, j) => b + (o - E[i][j]) ** 2, 0), 0), msg: 'Divide each squared difference by its expected count.' }],
        steps: [`Expected counts: ${E.map(r => r.map(e => U.fx(e, 2)).join(', ')).join(' | ')}.`, 'Add (O − E)²/E over every cell.', `χ² = ${U.fx(chi, 2)}.`] });
    }
  });

  const CT = ['Goodness-of-fit test', 'Test of independence', 'Test for homogeneity', 'Test of a single variance'];
  const CS = [
    ['Do this year\'s support tickets by channel match last year\'s known percentages?', 0],
    ['Is payment method related to device type, from one survey of 400 customers?', 1],
    ['Do customers in Almaty and Astana have the same distribution of preferred tariffs?', 2],
    ['Is the variation in delivery times greater than the target standard deviation of 6 minutes?', 3],
    ['Are orders spread equally across the five weekdays?', 0],
    ['Is staff satisfaction level related to department, from one employee survey?', 1]
  ];
  skill('x6-which', {
    title: 'Choosing a chi-square test', section: '11.6',
    explain: `<ul><li><b>Goodness-of-fit</b>: does one population fit a known distribution? One qualitative question or experiment. H<sub>0</sub>: it fits.</li><li><b>Independence</b>: are two variables independent? Two qualitative questions, summarized in a contingency table. H<sub>0</sub>: independent.</li><li><b>Homogeneity</b>: do two populations have the same distribution? One qualitative question given to two populations. H<sub>0</sub>: same distribution.</li><li><b>Single variance</b> (section 11.2): is the population variance equal to, above or below a stated value?</li></ul>`,
    gen(U) {
      const [t, i] = U.pick(CS), why = {}; CT.filter((_, j) => j !== i).forEach(b => { why[b] = 'One population vs a known distribution → goodness-of-fit; two variables in one sample → independence; two populations, one variable → homogeneity; a spread claim → single variance.'; });
      return U.mc({ q: `<p>${U.esc(t)}</p><p>Which test fits?</p>`, ok: CT[i], bad: CT.filter((_, j) => j !== i), why, hint: 'How many populations, and how many variables?', hint2: 'Is the question about a distribution, a relationship, or the spread?',
        steps: ['Count the populations and variables.', 'Fit to a known distribution → goodness-of-fit; relationship between two variables → independence; two populations compared → homogeneity; spread → single variance.', `So: ${CT[i].toLowerCase()}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
