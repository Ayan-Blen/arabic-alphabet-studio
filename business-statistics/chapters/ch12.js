/* Chapter 12: F Distribution and One-Way ANOVA. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's formulas and conventions; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch12', num: 12, title: 'F distribution and one-way ANOVA', bookTitle: 'F Distribution and One-Way ANOVA', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('12.1', 'Test of two variances', '12-1-test-of-two-variances');
  sec('12.2', 'One-way ANOVA', '12-2-one-way-anova');
  sec('12.3', 'The F-ratio', '12-3-the-f-distribution-and-the-f-ratio');
  sec('12.4', 'Facts about the F distribution', '12-4-facts-about-the-f-distribution');
  const f4 = (U, x) => U.fx(x, 4);

  skill('f1-var', {
    title: 'Test of two variances', section: '12.1',
    explain: `<p>To compare two population variances (H<sub>0</sub>: σ<sub>1</sub>² = σ<sub>2</sub>²), use F<sub>c</sub> = s<sub>1</sub>²/s<sub>2</sub>², which follows F(n<sub>1</sub> − 1, n<sub>2</sub> − 1). The book's shorthand: put the <b>larger</b> sample variance on top, so F<sub>c</sub> ≥ 1 and only the right-tail critical value is needed. The sample on top is then sample 1 in F(n<sub>1</sub> − 1, n<sub>2</sub> − 1).</p><p>The populations must be approximately normal and the samples independent; the test is very sensitive to departures from normality. An F near 1 supports H<sub>0</sub>; if F<sub>c</sub> falls in a tail, the book says we cannot accept H<sub>0</sub>, which means rejecting it.</p><p>Two instructors, 10 grades each: s² = 52.3 and 89.9. F<sub>c</sub> = 89.9/52.3 = 1.719; the critical value F<sub>9,9</sub> at 0.01 is 5.35, so do not reject H<sub>0</sub>.</p>`,
    chart: 'ftable',
    gen(U) {
      const n1 = U.R(6, 21), n2 = U.R(6, 21), v1 = U.R(100, 900) / 10, v2 = U.R(100, 900) / 10, big = v1 >= v2, F = big ? v1 / v2 : v2 / v1, d1 = (big ? n1 : n2) - 1, d2 = (big ? n2 : n1) - 1, k = U.R(0, 2);
      if (Math.abs(v1 - v2) < 1) return this.gen(U);
      const intro = `<p>Delivery-time variances at two depots. Depot 1: n = ${n1}, s² = ${U.fx(v1, 1)}. Depot 2: n = ${n2}, s² = ${U.fx(v2, 1)}. H0: σ₁² = σ₂².</p>`;
      if (k === 0) return U.num({ q: intro + '<p>Putting the larger variance on top, what is F<sub>c</sub>? Three decimal places.</p>', ans: F, fmt: 'num', tol: 0.002, show: U.fx(F, 3),
        hint: 'Fc = larger s² / smaller s².', hint2: `${U.fx(Math.max(v1, v2), 1)} / ${U.fx(Math.min(v1, v2), 1)}.`, errs: [{ v: 1 / F, msg: 'Put the larger variance in the numerator.' }, { v: Math.sqrt(F), msg: 'Use the variances, not the standard deviations.' }],
        steps: [`Larger s² = ${U.fx(Math.max(v1, v2), 1)} (depot ${big ? 1 : 2}).`, `${U.fx(Math.max(v1, v2), 1)} / ${U.fx(Math.min(v1, v2), 1)}.`, `Fc = ${U.fx(F, 3)}.`] });
      if (k === 1) { const ok = `${d1} and ${d2}`, bad = [`${d2} and ${d1}`, `${n1} and ${n2}`, `${n1 + n2 - 2} and 1`].filter(x => x !== ok); if (new Set(bad).size < 3) return this.gen(U); const why = {}; bad.forEach(b => { why[b] = 'Numerator df = (n of the sample on top) − 1; denominator df = (n of the other sample) − 1.'; });
        return U.mc({ q: intro + '<p>With the larger variance on top, what are the numerator and denominator degrees of freedom?</p>', ok, bad, why, hint: 'Each df is that sample\'s n − 1.', hint2: `The larger variance is depot ${big ? 1 : 2}'s.`,
          steps: [`Depot ${big ? 1 : 2} goes on top: numerator df = ${d1}.`, `Denominator df = ${d2}.`, `So: ${ok}.`] }); }
      const a = U.pick([0.05, 0.01]), cv = U.st.fInv(1 - a, d1, d2), rej = F > cv;
      if (Math.abs(F - cv) < 0.08) return this.gen(U);
      const ok = rej ? 'Reject H0: Fc is in the right tail' : 'Do not reject H0: Fc is not in the tail', bad = [rej ? 'Do not reject H0: Fc is not in the tail' : 'Reject H0: Fc is in the right tail', 'Reject H0, because Fc is greater than 1', 'Accept H0 as proven'], why = {};
      bad.forEach(b => { why[b] = `Fc = ${U.fx(F, 3)}; critical value F(${d1}, ${d2}) at ${a} = ${U.fx(cv, 2)}.`; });
      return U.mc({ q: intro + `<p>At α = ${a}, using the larger variance on top and the right-tail critical value, what is the decision?</p>`, ok, bad, why, hint: 'Compute Fc and compare with F(df₁, df₂) from the table.', hint2: `Fc = ${U.fx(F, 3)}; df = ${d1}, ${d2}.`,
        steps: [`Fc = ${U.fx(F, 3)}.`, `Critical value F(${d1}, ${d2}) at ${a} = ${U.fx(cv, 2)}.`, rej ? 'Fc is beyond it: reject H0.' : 'Fc is below it: do not reject H0.'] });
    }
  });

  skill('f2-anova', {
    title: 'One-way ANOVA: hypotheses and assumptions', section: '12.2',
    explain: `<p><b>One-way ANOVA</b> determines whether there is a statistically significant difference among several group means, using variances to decide.</p><p>H<sub>0</sub>: μ<sub>1</sub> = μ<sub>2</sub> = … = μ<sub>k</sub> (all group means are the same). H<sub>a</sub>: at least two of the group means are not equal.</p><p>Assumptions: each population sampled is normal; samples are random and independent; the populations have equal standard deviations (variances); the factor is categorical; the response is numerical.</p>`,
    gen(U) {
      const Q = U.pick([
        ['A firm compares mean daily sales at its 4 regions with one-way ANOVA. Which is the alternative hypothesis?', 'At least two of the regional means are not equal', ['All four regional means are different from each other', 'All four regional means are equal', 'The regional variances are not equal']],
        ['Which is the null hypothesis for a one-way ANOVA comparing 3 training programs?', 'μ₁ = μ₂ = μ₃', ['μ₁ ≠ μ₂ ≠ μ₃', 'At least two means differ', 'σ₁² = σ₂² = σ₃²']],
        ['Which of these is NOT an assumption of one-way ANOVA?', 'The group sample sizes must be equal', ['Each population is normal', 'The populations have equal variances', 'Samples are random and independent']],
        ['In a one-way ANOVA comparing delivery times across 5 courier companies, which is the factor?', 'The courier company (categorical)', ['The delivery time (numerical)', 'The number of deliveries', 'The F-ratio']],
        ['What does one-way ANOVA use to decide whether group means differ?', 'Variances: the variation between groups compared with the variation within groups', ['The medians of the groups', 'Only the largest and smallest means', 'The sample sizes of the groups']]
      ]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1]}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'H0: all means equal; Ha: at least two differ.', hint2: 'Assumptions: normal populations, equal variances, independent random samples, categorical factor, numerical response.',
        steps: ['H0: μ₁ = μ₂ = … = μk; Ha: at least two means are not equal.', 'Assumptions: normal, independent random samples, equal variances, categorical factor, numerical response.', `So: ${Q[1]}.`] });
    }
  });

  skill('f3-ratio', {
    title: 'Computing the F-ratio', section: '12.3',
    explain: `<p>F = MS(between)/MS(within). With s<sub>j</sub> the sum of the values in group j, n<sub>j</sub> its size, n the total count and k the number of groups:</p><ul><li>SS(total) = Σx² − (Σx)²/n</li><li>SS(between) = Σ[(s<sub>j</sub>)²/n<sub>j</sub>] − (Σs<sub>j</sub>)²/n</li><li>SS(within) = SS(total) − SS(between)</li><li>MS(between) = SS(between)/(k − 1); MS(within) = SS(within)/(n − k)</li></ul><p>The degrees of freedom are k − 1 (between), n − k (within) and n − 1 (total). With equal group sizes there is a shortcut: F = n·s²<sub>x̄</sub>/s²<sub>pooled</sub>, where s²<sub>x̄</sub> is the variance of the sample means, s²<sub>pooled</sub> the mean of the sample variances, and n the size of each group. The test is always right-tailed.</p>`,
    gen(U) {
      const k = U.R(3, 4), ns = Array.from({ length: k }, () => U.R(3, 5)), G = ns.map(n => { const base = U.R(10, 30); return Array.from({ length: n }, () => base + U.R(-5, 5)); }), all = G.flat(), n = all.length;
      const sx = all.reduce((a, b) => a + b, 0), sx2 = all.reduce((a, b) => a + b * b, 0), sj = G.map(g => g.reduce((a, b) => a + b, 0));
      const sst = sx2 - sx * sx / n, ssb = sj.reduce((a, s, j) => a + s * s / ns[j], 0) - sx * sx / n, ssw = sst - ssb, msb = ssb / (k - 1), msw = ssw / (n - k), F = msb / msw, part = U.R(0, 3);
      if (ssw <= 0 || ssb <= 0) return this.gen(U);
      const table = `<div class="m-scroll"><table class="m-table"><thead><tr><th>Group</th><th>Values</th><th class="n">Sum</th></tr></thead><tbody>${G.map((g, j) => `<tr><td>${String.fromCharCode(65 + j)}</td><td>${g.join(', ')}</td><td class="n">${sj[j]}</td></tr>`).join('')}</tbody></table></div><p class="m-caption">n = ${n}; Σx = ${sx}; Σx² = ${U.fx(sx2)}.</p>`;
      const intro = `<p>Orders handled per shift by staff on ${k} different rotas:</p>`;
      if (part === 0) return U.num({ q: intro, table: table + '<p>What is SS(between)? Two decimal places.</p>', ans: ssb, fmt: 'num', tol: 0.02, show: U.fx(ssb, 2),
        hint: 'SS(between) = Σ[(sⱼ)²/nⱼ] − (Σsⱼ)²/n.', hint2: `Σ[(sⱼ)²/nⱼ] = ${U.fx(sj.reduce((a, s, j) => a + s * s / ns[j], 0), 3)}; (Σx)²/n = ${U.fx(sx * sx / n, 3)}.`, errs: [{ v: sst, msg: 'That is SS(total).' }, { v: ssw, msg: 'That is SS(within).' }],
        steps: [sj.map((s, j) => `${s}²/${ns[j]}`).join(' + ') + ` = ${U.fx(sj.reduce((a, s, j) => a + s * s / ns[j], 0), 3)}.`, `(Σx)²/n = ${sx}²/${n} = ${U.fx(sx * sx / n, 3)}.`, `SS(between) = ${U.fx(ssb, 2)}.`] });
      if (part === 1) return U.num({ q: intro, table: table + '<p>What is SS(within)? Two decimal places.</p>', ans: ssw, fmt: 'num', tol: 0.02, show: U.fx(ssw, 2),
        hint: 'SS(within) = SS(total) − SS(between).', hint2: `SS(total) = Σx² − (Σx)²/n = ${U.fx(sst, 3)}.`, errs: [{ v: ssb, msg: 'That is SS(between).' }, { v: sst, msg: 'That is SS(total). Subtract SS(between).' }],
        steps: [`SS(total) = ${U.fx(sx2)} − ${sx}²/${n} = ${U.fx(sst, 3)}.`, `SS(between) = ${U.fx(ssb, 3)}.`, `SS(within) = ${U.fx(ssw, 2)}.`] });
      if (part === 2) return U.num({ q: intro, table: table + `<p>SS(between) = ${U.fx(ssb, 3)} and SS(within) = ${U.fx(ssw, 3)}. What is F? Three decimal places.</p>`, ans: F, fmt: 'num', tol: 0.003, show: U.fx(F, 3),
        hint: 'F = [SS(between)/(k − 1)] / [SS(within)/(n − k)].', hint2: `k − 1 = ${k - 1}; n − k = ${n - k}.`, errs: [{ v: ssb / ssw, msg: 'Divide each SS by its degrees of freedom first.' }, { v: msw / msb, msg: 'MS(between) goes on top.' }],
        steps: [`MS(between) = ${U.fx(ssb, 3)}/${k - 1} = ${U.fx(msb, 4)}.`, `MS(within) = ${U.fx(ssw, 3)}/${n - k} = ${U.fx(msw, 4)}.`, `F = ${U.fx(F, 3)}.`] });
      const eqn = 5, means = Array.from({ length: 3 }, () => U.R(200, 300) / 10), vars = Array.from({ length: 3 }, () => U.R(50, 250) / 10), mm = means.reduce((a, b) => a + b, 0) / 3, sxb = means.reduce((a, m) => a + (m - mm) ** 2, 0) / 2, sp = vars.reduce((a, b) => a + b, 0) / 3, Fs = eqn * sxb / sp;
      return U.num({ q: `<p>Three groups of ${eqn} plants each have means ${means.map(m => U.fx(m, 1)).join(', ')} and variances ${vars.map(v => U.fx(v, 1)).join(', ')}.</p><p>Using the equal-size shortcut, what is F? Three decimal places.</p>`, ans: Fs, fmt: 'num', tol: 0.003, show: U.fx(Fs, 3),
        hint: 'F = n·s²(x̄)/s²(pooled).', hint2: `s²(x̄) = variance of the three means = ${U.fx(sxb, 4)}; s²(pooled) = mean of the variances = ${U.fx(sp, 4)}.`, errs: [{ v: sxb / sp, msg: `Multiply by the group size n = ${eqn}.` }],
        steps: [`Variance of the means = ${U.fx(sxb, 4)}.`, `Mean of the variances = ${U.fx(sp, 4)}.`, `F = ${eqn} × ${U.fx(sxb, 4)} / ${U.fx(sp, 4)} = ${U.fx(Fs, 3)}.`] });
    }
  });

  skill('f3-decide', {
    title: 'ANOVA degrees of freedom and decisions', section: '12.3',
    explain: `<p>An ANOVA table lists, for the factor (between) and the error (within): SS, df, MS = SS/df, and F = MS(between)/MS(within). df(between) = k − 1, df(within) = n − k, df(total) = n − 1. F follows F(k − 1, n − k), and the test is always right-tailed.</p><p>The book decides by comparing the p-value with α: if α &gt; p-value, we cannot accept H<sub>0</sub>. Comparing F with the right-tail critical value from the F table, as in section 12.1, gives the same decision. Tomato mulches: F = 4.4810 with p-value 0.0248; at α = 0.05, reject H<sub>0</sub>: at least one mulch gives a different mean yield.</p>`,
    chart: 'ftable',
    gen(U) {
      const k = U.R(3, 6), n = k * U.R(4, 10), part = U.R(0, 2);
      if (part === 0) { const wb = Math.random() < 0.5; return U.num({ q: `<p>A one-way ANOVA compares ${k} groups with ${n} observations in total.</p><p>What is df(${wb ? 'between' : 'within'})?</p>`, ans: wb ? k - 1 : n - k, fmt: 'count', tol: 0, show: String(wb ? k - 1 : n - k),
        hint: wb ? 'df(between) = k − 1.' : 'df(within) = n − k.', hint2: `k = ${k}, n = ${n}.`, errs: [{ v: wb ? n - k : k - 1, msg: wb ? 'That is df(within).' : 'That is df(between).' }, { v: n - 1, msg: 'That is df(total).' }],
        steps: [`k = ${k} groups, n = ${n}.`, wb ? 'df(between) = k − 1.' : 'df(within) = n − k.', `= ${wb ? k - 1 : n - k}.`] }); }
      if (part === 1) { const a = U.pick([0.05, 0.01]), F = U.R(50, 600) / 100, cv = U.st.fInv(1 - a, k - 1, n - k), rej = F > cv; if (Math.abs(F - cv) < 0.1) return this.gen(U);
        const ok = rej ? 'Reject H0: at least two group means differ' : 'Do not reject H0: no evidence the group means differ', bad = [rej ? 'Do not reject H0: no evidence the group means differ' : 'Reject H0: at least two group means differ', 'Reject H0: all group means are different', 'Accept H0: the means are proven equal'], why = {};
        bad.forEach(b => { why[b] = `F = ${U.fx(F, 2)}; critical value F(${k - 1}, ${n - k}) at ${a} = ${U.fx(cv, 2)}.`; });
        return U.mc({ q: `<p>A one-way ANOVA of ${k} groups (n = ${n}) gives F = ${U.fx(F, 2)}. α = ${a}.</p><p>What is the decision?</p>`, ok, bad, why, hint: `Compare F with the right-tail critical value F(${k - 1}, ${n - k}).`, hint2: `Critical value = ${U.fx(cv, 2)}.`,
          steps: [`df = ${k - 1} and ${n - k}.`, `Critical value at ${a} = ${U.fx(cv, 2)}.`, rej ? 'F is beyond it: reject H0.' : 'F is below it: do not reject H0.'] }); }
      const pv = U.pick([0.003, 0.012, 0.024, 0.041, 0.068, 0.124, 0.35]), a = U.pick([0.01, 0.05]), rej = a > pv;
      const ok = rej ? 'Reject H0: at least one group mean differs' : 'Do not reject H0', bad = [rej ? 'Do not reject H0' : 'Reject H0: at least one group mean differs', 'Reject H0, because F is positive', 'Accept H0 as proven'], why = {};
      bad.forEach(b => { why[b] = `Reject H0 only if α > p-value: α = ${a}, p-value = ${pv}.`; });
      return U.mc({ q: `<p>An ANOVA comparing ${k} ad campaigns gives a p-value of ${pv}. α = ${a}.</p><p>What is the decision?</p>`, ok, bad, why, hint: 'Reject H0 if α > p-value.', hint2: `Is ${a} > ${pv}?`,
        steps: [`α = ${a}; p-value = ${pv}.`, rej ? 'α > p-value.' : 'α ≤ p-value.', `${ok}.`] });
    }
  });

  skill('f4-facts', {
    title: 'Facts about the F distribution', section: '12.4',
    explain: `<p>The F distribution is not symmetric: it is skewed to the right. There is a different curve for each pair of degrees of freedom (numerator and denominator). The F statistic is greater than or equal to zero. As both degrees of freedom grow, the curve approximates the normal, but it never has a left tail running to negative values. The F distribution is also used to compare two variances and in two-way analysis of variance.</p>`,
    gen(U) {
      const Q = U.pick([['What shape is the F distribution?', 'Skewed to the right', ['Symmetric', 'Skewed to the left', 'Uniform']], ['How many degrees of freedom define an F curve?', 'Two: numerator and denominator', ['One: n − 1', 'Three: between, within and total', 'None']], ['Which value can an F statistic never take?', 'A negative value', ['Zero', 'A value above 1', 'A value below 1']], ['What happens to the F curve as both degrees of freedom get larger?', 'It approximates a normal curve', ['It becomes skewed to the left', 'It becomes uniform', 'It gains a left tail of negative values']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1].toLowerCase()}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'F is a ratio of variances.', hint2: 'Variances are never negative.', steps: ['F is a ratio of variances, so F ≥ 0.', 'The curve is skewed right and depends on two df.', `So: ${Q[1].toLowerCase()}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
