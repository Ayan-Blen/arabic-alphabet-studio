/* Chapter 10: Hypothesis Testing with Two Samples. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's formulas; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch10', num: 10, title: 'Hypothesis testing with two samples', bookTitle: 'Hypothesis Testing with Two Samples', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('10.1', 'Two independent means', '10-1-comparing-two-independent-population-means');
  sec('10.2', "Cohen's effect sizes", '10-2-cohens-standards-for-small-medium-and-large-effect-sizes');
  sec('10.3', 'Equal variances (pooled)', '10-3-test-for-differences-in-means-assuming-equal-population-variances');
  sec('10.4', 'Two proportions', '10-4-comparing-two-independent-population-proportions');
  sec('10.5', 'Known standard deviations', '10-5-two-population-means-with-known-standard-deviations');
  sec('10.6', 'Matched or paired samples', '10-6-matched-or-paired-samples');
  const f4 = (U, x) => U.fx(x, 4);
  const two = U => { const n1 = U.R(8, 30), n2 = U.R(8, 30), m1 = U.R(30, 90) / 10, m2 = m1 + U.R(-15, 15) / 10, s1 = U.R(5, 25) / 10, s2 = U.R(5, 25) / 10; return { n1, n2, m1, m2, s1, s2 }; };
  const grp = (U, d, a = 'Team A', b = 'Team B', unit = 'hours') => `<p>${a}: n = ${d.n1}, x̄ = ${U.fx(d.m1, 1)}, s = ${U.fx(d.s1, 1)} ${unit}. ${b}: n = ${d.n2}, x̄ = ${U.fx(d.m2, 1)}, s = ${U.fx(d.s2, 1)} ${unit}.</p>`;

  skill('t10-welch', {
    title: 'Two independent means (Aspin-Welch test)', section: '10.1',
    explain: `<p>To compare two independent population means when the standard deviations are unknown and not assumed equal:</p><p>Standard error SE = √(s<sub>1</sub>²/n<sub>1</sub> + s<sub>2</sub>²/n<sub>2</sub>); test statistic t<sub>c</sub> = ((x̄<sub>1</sub> − x̄<sub>2</sub>) − δ<sub>0</sub>)/SE, where δ<sub>0</sub> is the hypothesized difference (usually 0: H<sub>0</sub>: μ<sub>1</sub> = μ<sub>2</sub>).</p><p>Degrees of freedom (the formula developed by Aspin-Welch): df = (s<sub>1</sub>²/n<sub>1</sub> + s<sub>2</sub>²/n<sub>2</sub>)² / [(s<sub>1</sub>²/n<sub>1</sub>)²/(n<sub>1</sub> − 1) + (s<sub>2</sub>²/n<sub>2</sub>)²/(n<sub>2</sub> − 1)]. It is not always a whole number; the book's convention is to round it up. For large samples, the book also gives df = n<sub>1</sub> + n<sub>2</sub> − 2.</p><p>Shift G (n = 9, x̄ = 2, s = 0.866) against shift B (n = 16, x̄ = 3.2, s = 1.00): df ≈ 18.85.</p>`,
    chart: 'ttable',
    gen(U) {
      const d = two(U), v1 = d.s1 * d.s1 / d.n1, v2 = d.s2 * d.s2 / d.n2, se = Math.sqrt(v1 + v2), t = (d.m1 - d.m2) / se, df = (v1 + v2) * (v1 + v2) / (v1 * v1 / (d.n1 - 1) + v2 * v2 / (d.n2 - 1)), k = U.R(0, 2);
      if (Math.abs(d.m1 - d.m2) < 0.05) return this.gen(U);
      const intro = '<p>Two teams\' weekly overtime is compared; standard deviations are unknown and not assumed equal.</p>' + grp(U, d);
      if (k === 0) return U.num({ q: intro + '<p>What is the standard error SE? Four decimal places.</p>', ans: se, fmt: 'num', tol: 0.0006, show: f4(U, se),
        hint: 'SE = √(s₁²/n₁ + s₂²/n₂).', hint2: `s₁²/n₁ = ${f4(U, v1)}; s₂²/n₂ = ${f4(U, v2)}.`, errs: [{ v: v1 + v2, msg: 'Take the square root.' }, { v: Math.sqrt(d.s1 * d.s1 + d.s2 * d.s2), msg: 'Divide each variance by its sample size first.' }],
        steps: [`s₁²/n₁ = ${f4(U, v1)}; s₂²/n₂ = ${f4(U, v2)}.`, `Sum = ${f4(U, v1 + v2)}.`, `SE = ${f4(U, se)}.`] });
      if (k === 1) return U.num({ q: intro + '<p>For H0: μ₁ = μ₂, what is the test statistic t<sub>c</sub>? Two decimal places.</p>', ans: t, fmt: 'num', tol: 0.011, show: U.fx(t, 2),
        hint: 'tc = (x̄₁ − x̄₂)/SE.', hint2: `SE = ${f4(U, se)}.`, errs: [{ v: -t, msg: 'Subtract in the order x̄₁ − x̄₂.' }, { v: d.m1 - d.m2, msg: 'Divide the difference by SE.' }],
        steps: [`x̄₁ − x̄₂ = ${U.fx(d.m1 - d.m2, 1)}.`, `SE = ${f4(U, se)}.`, `tc = ${U.fx(t, 2)}.`] });
      return U.num({ q: intro + '<p>What are the Aspin-Welch degrees of freedom, before rounding? Two decimal places.</p>', ans: df, fmt: 'num', tol: 0.03, show: U.fx(df, 2),
        hint: 'df = (v₁ + v₂)² / [v₁²/(n₁ − 1) + v₂²/(n₂ − 1)], with v = s²/n.', hint2: `v₁ = ${f4(U, v1)}, v₂ = ${f4(U, v2)}.`, errs: [{ v: d.n1 + d.n2 - 2, msg: 'That is the large-sample shortcut. Use the Aspin-Welch formula.' }],
        steps: [`v₁ = ${f4(U, v1)}, v₂ = ${f4(U, v2)}.`, `(${f4(U, v1 + v2)})² / [${f4(U, v1)}²/${d.n1 - 1} + ${f4(U, v2)}²/${d.n2 - 1}].`, `df ≈ ${U.fx(df, 2)}; the book rounds this up to ${Math.ceil(df)}.`] });
    }
  });

  skill('t10-cohen', {
    title: "Cohen's d", section: '10.2',
    explain: `<p><b>Cohen's d</b> measures the size of a difference between two means: d = (x̄<sub>1</sub> − x̄<sub>2</sub>)/s<sub>pooled</sub>, with s<sub>pooled</sub> = √[((n<sub>1</sub> − 1)s<sub>1</sub>² + (n<sub>2</sub> − 1)s<sub>2</sub>²)/(n<sub>1</sub> + n<sub>2</sub> − 2)].</p><p>Cohen's standards: 0.2 small, 0.5 medium, 0.8 large. For x̄<sub>1</sub> = 4, s<sub>1</sub> = 1.5, n<sub>1</sub> = 11 and x̄<sub>2</sub> = 3.5, s<sub>2</sub> = 1, n<sub>2</sub> = 9: d = 0.384, a small effect (between 0.2 and 0.5). The sizes are only indicative; d gives no level of confidence.</p>`,
    gen(U) {
      if (Math.random() < 0.4) {
        const dv = U.pick([0.1, 0.25, 0.3, 0.45, 0.55, 0.7, 0.85, 1.2]), lab = dv < 0.2 ? 'Smaller than a small effect' : dv < 0.5 ? 'Small (between 0.2 and 0.5)' : dv < 0.8 ? 'Medium (between 0.5 and 0.8)' : 'Large (0.8 or more)';
        const all = ['Smaller than a small effect', 'Small (between 0.2 and 0.5)', 'Medium (between 0.5 and 0.8)', 'Large (0.8 or more)'], why = {}; all.filter(x => x !== lab).forEach(b => { why[b] = 'Cohen\'s standards: 0.2 small, 0.5 medium, 0.8 large.'; });
        return U.mc({ q: `<p>A comparison of two pricing pages gives Cohen's d = ${dv}.</p><p>How big is the effect?</p>`, ok: lab, bad: all.filter(x => x !== lab), why, hint: '0.2 small, 0.5 medium, 0.8 large.', hint2: `Where does ${dv} fall?`,
          steps: ['Cohen\'s standards: 0.2 small, 0.5 medium, 0.8 large.', `d = ${dv}.`, `So: ${lab.toLowerCase()}.`] });
      }
      const d = two(U), sp = Math.sqrt(((d.n1 - 1) * d.s1 * d.s1 + (d.n2 - 1) * d.s2 * d.s2) / (d.n1 + d.n2 - 2)), cd = (d.m1 - d.m2) / sp, k = Math.random() < 0.5;
      if (Math.abs(d.m1 - d.m2) < 0.05) return this.gen(U);
      return U.num({ q: grp(U, d) + `<p>What is ${k ? 'the pooled standard deviation' : "Cohen's d"}? ${k ? 'Four' : 'Three'} decimal places.</p>`, ans: k ? sp : cd, fmt: 'num', tol: k ? 0.0006 : 0.006, show: U.fx(k ? sp : cd, k ? 4 : 3),
        hint: k ? 's_pooled = √[((n₁−1)s₁² + (n₂−1)s₂²)/(n₁+n₂−2)].' : 'd = (x̄₁ − x̄₂)/s_pooled.', hint2: `s_pooled = ${f4(U, sp)}.`,
        errs: k ? [{ v: (d.s1 + d.s2) / 2, msg: 'Weight the variances by n − 1 and take the square root.' }] : [{ v: (d.m1 - d.m2) / ((d.s1 + d.s2) / 2), msg: 'Divide by the pooled standard deviation.' }, { v: -cd, msg: 'Subtract in the order x̄₁ − x̄₂.' }],
        steps: [`(n₁−1)s₁² + (n₂−1)s₂² = ${U.fx((d.n1 - 1) * d.s1 * d.s1 + (d.n2 - 1) * d.s2 * d.s2, 3)}; ÷ ${d.n1 + d.n2 - 2}.`, `s_pooled = ${f4(U, sp)}.`, k ? `= ${f4(U, sp)}.` : `d = ${U.fx(d.m1 - d.m2, 1)} / ${f4(U, sp)} = ${U.fx(cd, 3)}.`] });
    }
  });

  skill('t10-pooled', {
    title: 'Equal variances: the pooled t-test', section: '10.3',
    explain: `<p>When the two populations can be assumed to have the same variance, pool the sample variances: s<sub>p</sub>² = [(n<sub>1</sub> − 1)s<sub>1</sub>² + (n<sub>2</sub> − 1)s<sub>2</sub>²]/(n<sub>1</sub> + n<sub>2</sub> − 2).</p><p>Test statistic: t<sub>c</sub> = [(x̄<sub>1</sub> − x̄<sub>2</sub>) − δ<sub>0</sub>] / √[s<sub>p</sub>²(1/n<sub>1</sub> + 1/n<sub>2</sub>)], with df = n<sub>1</sub> + n<sub>2</sub> − 2.</p><p>Drug (n = 18, x̄ = 8, s = 5.4) against placebo (n = 11, x̄ = 4, s = 2.4): s<sub>p</sub>² = 20.4933, t<sub>c</sub> = 2.31, df = 27, critical value 1.703 at 5% one-tailed; reject H<sub>0</sub>.</p>`,
    chart: 'ttable',
    gen(U) {
      const d = two(U), sp2 = ((d.n1 - 1) * d.s1 * d.s1 + (d.n2 - 1) * d.s2 * d.s2) / (d.n1 + d.n2 - 2), t = (d.m1 - d.m2) / Math.sqrt(sp2 * (1 / d.n1 + 1 / d.n2)), k = U.R(0, 2);
      if (Math.abs(d.m1 - d.m2) < 0.05) return this.gen(U);
      const intro = '<p>Two warehouse shifts\' picking times are compared, assuming equal population variances.</p>' + grp(U, d, 'Shift 1', 'Shift 2', 'minutes');
      if (k === 0) return U.num({ q: intro + '<p>What is the pooled variance s<sub>p</sub>²? Four decimal places.</p>', ans: sp2, fmt: 'num', tol: 0.0006, show: f4(U, sp2),
        hint: 's_p² = [(n₁−1)s₁² + (n₂−1)s₂²]/(n₁+n₂−2).', hint2: `(${d.n1 - 1})(${U.fx(d.s1, 1)})² + (${d.n2 - 1})(${U.fx(d.s2, 1)})².`, errs: [{ v: Math.sqrt(sp2), msg: 'That is the pooled standard deviation. The question asks for the variance.' }, { v: (d.s1 * d.s1 + d.s2 * d.s2) / 2, msg: 'Weight each variance by n − 1.' }],
        steps: [`(n₁−1)s₁² + (n₂−1)s₂² = ${U.fx((d.n1 - 1) * d.s1 * d.s1 + (d.n2 - 1) * d.s2 * d.s2, 4)}.`, `÷ ${d.n1 + d.n2 - 2}.`, `s_p² = ${f4(U, sp2)}.`] });
      if (k === 1) return U.num({ q: intro + '<p>For H0: μ₁ = μ₂, what is t<sub>c</sub>? Two decimal places.</p>', ans: t, fmt: 'num', tol: 0.011, show: U.fx(t, 2),
        hint: 'tc = (x̄₁ − x̄₂)/√[s_p²(1/n₁ + 1/n₂)].', hint2: `s_p² = ${f4(U, sp2)}.`, errs: [{ v: (d.m1 - d.m2) / Math.sqrt(d.s1 * d.s1 / d.n1 + d.s2 * d.s2 / d.n2), msg: 'That is the Aspin-Welch statistic. With equal variances, use the pooled variance.' }],
        steps: [`s_p² = ${f4(U, sp2)}.`, `√[${f4(U, sp2)} × (1/${d.n1} + 1/${d.n2})] = ${f4(U, Math.sqrt(sp2 * (1 / d.n1 + 1 / d.n2)))}.`, `tc = ${U.fx(d.m1 - d.m2, 1)} / that = ${U.fx(t, 2)}.`] });
      return U.num({ q: intro + '<p>How many degrees of freedom does the pooled test use?</p>', ans: d.n1 + d.n2 - 2, fmt: 'count', tol: 0, show: String(d.n1 + d.n2 - 2),
        hint: 'df = n₁ + n₂ − 2.', hint2: `${d.n1} + ${d.n2} − 2.`, errs: [{ v: d.n1 + d.n2 - 1, msg: 'Subtract 2, one for each sample.' }, { v: Math.min(d.n1, d.n2) - 1, msg: 'The pooled test uses n₁ + n₂ − 2.' }],
        steps: ['df = n₁ + n₂ − 2.', `${d.n1} + ${d.n2} − 2.`, `= ${d.n1 + d.n2 - 2}.`] });
    }
  });

  skill('t10-prop', {
    title: 'Two proportions', section: '10.4',
    explain: `<p>To compare two population proportions, pool the samples: p<sub>c</sub> = (x<sub>A</sub> + x<sub>B</sub>)/(n<sub>A</sub> + n<sub>B</sub>). The test statistic is Z<sub>c</sub> = [(p′<sub>A</sub> − p′<sub>B</sub>) − δ<sub>0</sub>] / √[p<sub>c</sub>(1 − p<sub>c</sub>)(1/n<sub>A</sub> + 1/n<sub>B</sub>)].</p><p>Conditions: independent random samples; at least 5 successes and 5 failures in each sample; each population at least 10 (perhaps 20) times its sample.</p><p>Loan defaults: 20 of 200 files in area A (current customers) and 12 of 200 in area B (new customers): p<sub>c</sub> = 32/400 = 0.08, p′<sub>A</sub> − p′<sub>B</sub> = 0.04, Z<sub>c</sub> = 1.47: do not reject H<sub>0</sub>.</p>`,
    chart: 'ztable',
    gen(U) {
      const nA = U.pick([100, 150, 200, 250]), nB = U.pick([100, 150, 200, 250]), xA = U.R(Math.round(nA * 0.05), Math.round(nA * 0.4)), xB = U.R(Math.round(nB * 0.05), Math.round(nB * 0.4)), pc = (xA + xB) / (nA + nB), pa = xA / nA, pb = xB / nB, se = Math.sqrt(pc * (1 - pc) * (1 / nA + 1 / nB)), z = (pa - pb) / se, k = Math.random() < 0.5;
      if (Math.abs(pa - pb) < 0.005 || xA < 5 || xB < 5) return this.gen(U);
      return U.num({ q: `<p>Version A of a checkout page converted ${xA} of ${nA} visitors; version B converted ${xB} of ${nB}. H0: p<sub>A</sub> = p<sub>B</sub>.</p><p>What is ${k ? 'the pooled proportion p<sub>c</sub>' : 'Z<sub>c</sub>'}? ${k ? 'Four' : 'Two'} decimal places.</p>`, ans: k ? pc : z, fmt: k ? 'dec' : 'num', tol: k ? 0.0005 : 0.011, show: U.fx(k ? pc : z, k ? 4 : 2),
        hint: k ? 'p_c = (x_A + x_B)/(n_A + n_B).' : 'Zc = (p′_A − p′_B)/√[p_c(1 − p_c)(1/n_A + 1/n_B)].', hint2: `p_c = ${f4(U, pc)}; p′_A = ${f4(U, pa)}; p′_B = ${f4(U, pb)}.`,
        errs: k ? [{ v: (pa + pb) / 2, msg: 'Pool the counts: total successes over total sample size.' }] : [{ v: (pa - pb) / Math.sqrt(pa * (1 - pa) / nA + pb * (1 - pb) / nB), msg: 'Use the pooled proportion p_c in the standard error.' }, { v: -z, msg: 'Subtract in the order p′_A − p′_B.' }],
        steps: [`p_c = (${xA} + ${xB})/(${nA} + ${nB}) = ${f4(U, pc)}.`, `SE = √[${f4(U, pc)} × ${f4(U, 1 - pc)} × (1/${nA} + 1/${nB})] = ${f4(U, se)}.`, k ? `p_c = ${f4(U, pc)}.` : `Zc = (${f4(U, pa)} − ${f4(U, pb)}) / ${f4(U, se)} = ${U.fx(z, 2)}.`] });
    }
  });

  skill('t10-known', {
    title: 'Two means with known standard deviations', section: '10.5',
    explain: `<p>When the population standard deviations σ<sub>1</sub> and σ<sub>2</sub> are known (very unlikely in practice) and the populations are normal, the test statistic is z<sub>c</sub> = ((x̄<sub>1</sub> − x̄<sub>2</sub>) − δ<sub>0</sub>) / √(σ<sub>1</sub>²/n<sub>1</sub> + σ<sub>2</sub>²/n<sub>2</sub>).</p><p>Two floor waxes: means 3 and 2.9 months, σ = 0.33 and 0.36, 20 floors each. The p-value is 0.1799: not enough evidence that wax 1 lasts longer. (The book prints the test statistic as 0.1, but its p-value matches the formula's value of about 0.92.)</p><p>When the population standard deviations are unknown but the combined sample is larger than 30 (the senators' ages, 30 each), the book uses the normal approximation to the Student's t distribution.</p>`,
    chart: 'ztable',
    gen(U) {
      const n1 = U.R(15, 60), n2 = U.R(15, 60), m1 = U.R(200, 400) / 10, m2 = m1 + U.R(-30, 30) / 10, s1 = U.R(10, 60) / 10, s2 = U.R(10, 60) / 10, se = Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2), z = (m1 - m2) / se, k = Math.random() < 0.5;
      if (Math.abs(m1 - m2) < 0.1) return this.gen(U);
      return U.num({ q: `<p>Battery life of two scooter models, in hours. Model 1: n = ${n1}, x̄ = ${U.fx(m1, 1)}, σ = ${U.fx(s1, 1)}. Model 2: n = ${n2}, x̄ = ${U.fx(m2, 1)}, σ = ${U.fx(s2, 1)}. The σ values are known.</p><p>What is ${k ? 'the standard error √(σ₁²/n₁ + σ₂²/n₂)' : 'z<sub>c</sub> for H0: μ₁ = μ₂'}? ${k ? 'Four' : 'Two'} decimal places.</p>`, ans: k ? se : z, fmt: 'num', tol: k ? 0.0006 : 0.011, show: U.fx(k ? se : z, k ? 4 : 2),
        hint: 'z_c = (x̄₁ − x̄₂)/√(σ₁²/n₁ + σ₂²/n₂).', hint2: `σ₁²/n₁ = ${f4(U, s1 * s1 / n1)}; σ₂²/n₂ = ${f4(U, s2 * s2 / n2)}.`,
        errs: k ? [{ v: s1 * s1 / n1 + s2 * s2 / n2, msg: 'Take the square root.' }] : [{ v: m1 - m2, msg: 'Divide the difference by the standard error.' }, { v: (m1 - m2) / Math.sqrt(s1 * s1 + s2 * s2), msg: 'Divide each variance by its sample size.' }],
        steps: [`σ₁²/n₁ + σ₂²/n₂ = ${f4(U, s1 * s1 / n1 + s2 * s2 / n2)}.`, `SE = ${f4(U, se)}.`, k ? `= ${f4(U, se)}.` : `z_c = ${U.fx(m1 - m2, 1)} / ${f4(U, se)} = ${U.fx(z, 2)}.`] });
    }
  });

  const TESTS = ['Matched pairs t-test on the differences', 'Two independent means (Aspin-Welch t-test)', 'Two independent proportions (pooled z-test)', 'Two means with known σ (z-test)'];
  const TS = [
    ['The same 12 drivers\' weekly earnings are recorded before and after a new bonus scheme.', 0],
    ['Delivery times are compared between 25 orders from depot A and 30 different orders from depot B; standard deviations are unknown.', 1],
    ['The share of customers who renew is compared between 300 customers on plan A and 280 on plan B.', 2],
    ['Fill weights from two machines are compared; each machine\'s σ is known from years of records.', 3],
    ['Each of 15 agents handles calls with the old script one week and the new script the next; the average handling times are compared.', 0]
  ];
  skill('t10-paired', {
    title: 'Matched or paired samples', section: '10.6',
    explain: `<p>In <b>matched or paired samples</b>, each observation in one sample has a matched observation in the other, and the differences are the data: d = x<sub>1</sub> − x<sub>2</sub> for each pair.</p><p>Compute the mean of the differences x̄<sub>d</sub> and their standard deviation s<sub>d</sub> = √[Σ(d − x̄<sub>d</sub>)²/(n − 1)]. The test statistic is t<sub>c</sub> = (x̄<sub>d</sub> − μ<sub>d</sub>)/(s<sub>d</sub>/√n), with df = n − 1, where n is the number of pairs.</p><p>Training scores for 20 people: x̄<sub>d</sub> = 3.5, s<sub>d</sub> = 3.8, t<sub>c</sub> = 4.12: reject H<sub>0</sub>; the training appears to improve scores.</p>`,
    chart: 'ttable',
    gen(U) {
      const k = U.R(0, 3);
      if (k === 3) { const [t, i] = U.pick(TS), why = {}; TESTS.filter((_, j) => j !== i).forEach(b => { why[b] = 'Same subjects measured twice → paired; separate groups → independent; proportions → pooled z; known σ → z.'; });
        return U.mc({ q: `<p>${U.esc(t)}</p><p>Which test fits?</p>`, ok: TESTS[i], bad: TESTS.filter((_, j) => j !== i), why, hint: 'Are the observations paired, or are they two separate groups?', hint2: 'Also check: means or proportions? Is σ known?',
          steps: ['Paired: each observation has a match in the other sample.', 'Independent groups: compare means (Aspin-Welch or known σ) or proportions (pooled z).', `So: ${TESTS[i].toLowerCase()}.`] }); }
      const n = U.R(5, 8), before = Array.from({ length: n }, () => U.R(40, 90)), diff = before.map(() => U.R(-6, 10)), after = before.map((b, i) => b + diff[i]), d = after.map((a, i) => a - before[i]), md = d.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(d.reduce((a, x) => a + (x - md) * (x - md), 0) / (n - 1)), t = md / (sd / Math.sqrt(n));
      if (sd === 0 || Math.abs(md) < 0.1) return this.gen(U);
      const table = `<div class="m-scroll"><table class="m-table"><thead><tr><th>Store</th>${before.map((_, i) => `<th class="n">${i + 1}</th>`).join('')}</tr></thead><tbody><tr><td>Before</td>${before.map(x => `<td class="n">${x}</td>`).join('')}</tr><tr><td>After</td>${after.map(x => `<td class="n">${x}</td>`).join('')}</tr></tbody></table></div>`;
      const ask = k === 0 ? 'the mean of the differences x̄<sub>d</sub> (after − before)' : k === 1 ? 'the standard deviation of the differences s<sub>d</sub>' : 't<sub>c</sub> for H0: μ<sub>d</sub> = 0';
      const ans = k === 0 ? md : k === 1 ? sd : t;
      return U.num({ q: `<p>Daily sales (in thousands) at ${n} stores, before and after a new layout:</p>`, table: table + `<p>What is ${ask}? Two decimal places.</p>`, ans, fmt: 'num', tol: 0.011, show: U.fx(ans, 2),
        hint: k === 0 ? 'Find each difference, after − before, and average them.' : k === 1 ? 's_d = √[Σ(d − x̄_d)²/(n − 1)].' : 'tc = x̄_d/(s_d/√n), n = number of pairs.', hint2: `Differences: ${d.join(', ')}.`,
        errs: k === 0 ? [{ v: -md, msg: 'Subtract after − before.' }] : k === 1 ? [{ v: Math.sqrt(d.reduce((a, x) => a + (x - md) * (x - md), 0) / n), msg: 'Divide by n − 1.' }] : [{ v: md / sd, msg: 'Divide by s_d/√n, not s_d.' }],
        steps: [`Differences: ${d.join(', ')}.`, `x̄_d = ${U.fx(md, 3)}; s_d = ${U.fx(sd, 3)}.`, k === 0 ? `x̄_d = ${U.fx(md, 2)}.` : k === 1 ? `s_d = ${U.fx(sd, 2)}.` : `tc = ${U.fx(md, 3)} / (${U.fx(sd, 3)}/√${n}) = ${U.fx(t, 2)}, df = ${n - 1}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
