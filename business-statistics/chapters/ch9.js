/* Chapter 9: Hypothesis Testing with One Sample. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's definitions, formulas and decision rules; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch9', num: 9, title: 'Hypothesis testing with one sample', bookTitle: 'Hypothesis Testing with One Sample', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('9.1', 'Null and alternative hypotheses', '9-1-null-and-alternative-hypotheses');
  sec('9.2', 'Type I and Type II errors', '9-2-outcomes-and-the-type-i-and-type-ii-errors');
  sec('9.3', 'Distribution needed for testing', '9-3-probability-distribution-needed-for-hypothesis-testing');
  sec('9.4', 'Full hypothesis tests', '9-4-full-hypothesis-test-examples');
  const f4 = (U, x) => U.fx(x, 4);
  const r2 = x => Math.round(x * 100) / 100;

  /* ================= 9.1 ================= */
  const HC = [
    ['A supplier claims its parts last at least 500 hours on average. You suspect they last less.', 'μ', 500, '≥', '<'],
    ['A bank says no more than 20% of loan applications are rejected. A regulator suspects the rate is higher.', 'p', 0.2, '≤', '>'],
    ['A café wants to know whether the mean wait time differs from 4 minutes.', 'μ', 4, '=', '≠'],
    ['A courier claims at most 5% of parcels arrive late. A client suspects it is more.', 'p', 0.05, '≤', '>'],
    ['A training firm says its course takes 30 hours on average. A manager wants to test whether the true mean is different.', 'μ', 30, '=', '≠'],
    ['An app says users spend at least 12 minutes per session on average. An analyst suspects less.', 'μ', 12, '≥', '<'],
    ['A store manager wants to show that the mean basket value is now more than 45 USD.', 'μ', 45, '≤', '>']
  ];
  skill('h1-hyp', {
    title: 'Writing the hypotheses', section: '9.1',
    explain: `<p>The <b>null hypothesis</b> H<sub>0</sub> is a statement of no difference: the status quo. The <b>alternative hypothesis</b> H<sub>a</sub> contradicts it; it is usually what the researcher wants to show, and it needs significant evidence to win.</p><p>By convention, H<sub>0</sub> always contains an equal sign and H<sub>a</sub> never does. The pairs are: H<sub>0</sub>: = with H<sub>a</sub>: ≠; H<sub>0</sub>: ≥ with H<sub>a</sub>: &lt;; H<sub>0</sub>: ≤ with H<sub>a</sub>: &gt;. Which pair to use depends on the wording.</p><p>"No more than 30%" against "more than 30%": H<sub>0</sub>: p ≤ 0.30, H<sub>a</sub>: p &gt; 0.30. Does the mean GPA differ from 2.0? H<sub>0</sub>: μ = 2.0, H<sub>a</sub>: μ ≠ 2.0.</p>`,
    gen(U) {
      const [t, par, v, h0, ha] = U.pick(HC), pair = (a, b) => `H0: ${par} ${a} ${v}; Ha: ${par} ${b} ${v}`;
      const ok = pair(h0, ha), pool = [...new Set([pair('=', '≠'), pair('≥', '<'), pair('≤', '>'), pair(ha, h0), pair('≠', '='), pair('>', '≤')])].filter(x => x !== ok), bad = U.shuffle(pool).slice(0, 3), why = {};
      bad.forEach(b => { why[b] = 'H0 always contains the equal sign (=, ≤ or ≥); Ha never does, and Ha matches what is suspected or to be shown.'; });
      return U.mc({ q: `<p>${U.esc(t)}</p><p>Which hypotheses fit?</p>`, ok, bad, why, hint: 'H0 always has an equal sign; Ha is what you want to show.', hint2: 'Pairs: = with ≠; ≥ with <; ≤ with >.',
        steps: ['H0 contains the equal sign; Ha never does.', `The suspicion or claim to show is "${ha === '≠' ? 'different from' : ha === '<' ? 'less than' : 'more than'} ${v}", so Ha: ${par} ${ha} ${v}.`, `So: ${ok}.`] });
    }
  });

  /* ================= 9.2 ================= */
  const EC = [
    ['A food inspector tests H0: the batch is safe.', 'Deciding the batch is unsafe when it is actually safe', 'Deciding the batch is safe when it is actually unsafe'],
    ['A bank tests H0: the transaction is genuine.', 'Flagging the transaction as fraud when it is genuine', 'Treating the transaction as genuine when it is fraud'],
    ['A manager tests H0: the new process has no effect on output.', 'Concluding the process changes output when it does not', 'Concluding the process has no effect when it does'],
    ['A quality team tests H0: the machine fills bottles correctly.', 'Stopping the machine for repair when it fills correctly', 'Leaving the machine running when it fills incorrectly']
  ];
  skill('h2-errors', {
    title: 'Type I and Type II errors', section: '9.2',
    explain: `<p>A test can end in four ways. If H<sub>0</sub> is true and is not rejected, or false and is rejected, the decision is correct. Otherwise there is an error:</p><ul><li><b>Type I error</b>: rejecting H<sub>0</sub> when it is true. Its probability is α, which the researcher sets.</li><li><b>Type II error</b>: failing to reject H<sub>0</sub> when it is false. Its probability is β.</li></ul><p>The <b>power</b> of a test is 1 − β. Which error is worse depends on the context: if H<sub>0</sub> is "the climbing equipment is safe", a Type II error (using unsafe gear) is the more serious one.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 2) { const b = U.R(5, 40) / 100, pw = Math.random() < 0.6;
        return U.num({ q: `<p>A test has α = ${U.pick([0.01, 0.05, 0.1])} and β = ${b}.</p><p>What is ${pw ? 'the power of the test' : 'the probability of a Type II error'}?</p>`, ans: pw ? 1 - b : b, fmt: 'dec', tol: 0.0005, show: U.fx(pw ? 1 - b : b, 2),
          hint: pw ? 'Power = 1 − β.' : 'β is the probability of a Type II error.', hint2: `β = ${b}.`, errs: pw ? [{ v: b, msg: 'That is β. Power is 1 − β.' }] : [{ v: 1 - b, msg: 'That is the power, 1 − β.' }],
          steps: [`β = ${b}.`, pw ? 'Power = 1 − β.' : 'P(Type II error) = β.', `= ${U.fx(pw ? 1 - b : b, 2)}.`] }); }
      const [t, e1, e2] = U.pick(EC), type1 = k === 0, ok = type1 ? e1 : e2, bad = [type1 ? e2 : e1, 'Correctly rejecting H0 when it is false', 'Correctly keeping H0 when it is true'], why = {};
      bad.forEach(x => { why[x] = 'Type I: rejecting a true H0. Type II: failing to reject a false H0.'; });
      return U.mc({ q: `<p>${U.esc(t)}</p><p>Which is a <b>Type ${type1 ? 'I' : 'II'} error</b>?</p>`, ok, bad, why, hint: 'Type I rejects a true H0; Type II keeps a false H0.', hint2: 'Start from what H0 says.',
        steps: [`H0: ${t.split('H0: ')[1].replace(/\.$/, '')}.`, type1 ? 'Type I: rejecting H0 when it is true.' : 'Type II: not rejecting H0 when it is false.', `So: ${ok.toLowerCase()}.`] });
    }
  });

  /* ================= 9.3 ================= */
  skill('h3-stat', {
    title: 'Choosing and computing the test statistic', section: '9.3',
    explain: `<ul><li><b>Mean, σ known</b>: normal distribution, Z<sub>c</sub> = (x̄ − μ<sub>0</sub>)/(σ/√n).</li><li><b>Mean, σ unknown, small sample (n &lt; 30)</b>: Student's t with df = n − 1, t<sub>c</sub> = (x̄ − μ<sub>0</sub>)/(s/√n). The population should be approximately normal.</li><li><b>Mean, σ unknown, large sample (30 or more)</b>: substitute s for σ and use the normal distribution.</li><li><b>Proportion</b>: the normal approximation P′ ~ N(p, √(pq/n)), when np &gt; 5 and nq &gt; 5. In its section 9.4 examples the book standardizes p′ with the hypothesized p<sub>0</sub>: Z<sub>c</sub> = (p′ − p<sub>0</sub>)/√(p<sub>0</sub>q<sub>0</sub>/n). Example 9.11: p′ = 0.53, p<sub>0</sub> = 0.50 and n = 100 give Z<sub>c</sub> = 0.60.</li></ul><p>All tests assume a simple random sample.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) { const mu0 = U.R(20, 80), sd = U.R(4, 15), n = U.pick([30, 36, 49, 64, 100]), xb = r2(mu0 + U.R(-25, 25) / 10 * sd / Math.sqrt(n)), z = (xb - mu0) / (sd / Math.sqrt(n));
        if (Math.abs(z) < 0.2) return this.gen(U);
        return U.num({ q: `<p>H0: μ = ${mu0}. σ is known to be ${sd}. A sample of ${n} gives x̄ = ${xb}.</p><p>What is Z<sub>c</sub>? Two decimal places.</p>`, ans: z, fmt: 'num', tol: 0.011, show: U.fx(z, 2),
          hint: 'Zc = (x̄ − μ0)/(σ/√n).', hint2: `σ/√n = ${U.fx(sd / Math.sqrt(n), 4)}.`, errs: [{ v: (xb - mu0) / sd, msg: 'Divide by σ/√n, not σ.' }, { v: -z, msg: 'Check the sign: x̄ − μ0.' }],
          steps: [`σ/√n = ${sd}/√${n} = ${U.fx(sd / Math.sqrt(n), 4)}.`, `(${xb} − ${mu0}) / ${U.fx(sd / Math.sqrt(n), 4)}.`, `Zc = ${U.fx(z, 2)}.`] }); }
      if (k === 1) { const mu0 = U.R(50, 150), s = U.R(5, 20), n = U.R(8, 25), xb = r2(mu0 + U.R(-30, 30) / 10 * s / Math.sqrt(n)), t = (xb - mu0) / (s / Math.sqrt(n));
        if (Math.abs(t) < 0.2) return this.gen(U);
        return U.num({ q: `<p>H0: μ = ${mu0}. A sample of ${n} gives x̄ = ${xb} and s = ${s}; σ is unknown.</p><p>What is t<sub>c</sub>? Two decimal places.</p>`, ans: t, fmt: 'num', tol: 0.011, show: U.fx(t, 2),
          hint: 'tc = (x̄ − μ0)/(s/√n).', hint2: `s/√n = ${U.fx(s / Math.sqrt(n), 4)}; df = ${n - 1}.`, errs: [{ v: (xb - mu0) / s, msg: 'Divide by s/√n, not s.' }],
          steps: [`s/√n = ${s}/√${n} = ${U.fx(s / Math.sqrt(n), 4)}.`, `(${xb} − ${mu0}) / ${U.fx(s / Math.sqrt(n), 4)}.`, `tc = ${U.fx(t, 2)} with df = ${n - 1}.`] }); }
      if (k === 2) { const p0 = U.R(10, 60) / 100, n = U.pick([100, 150, 200, 250, 400]), x = Math.round(n * (p0 + U.R(-8, 8) / 100)), pp = x / n, z = (pp - p0) / Math.sqrt(p0 * (1 - p0) / n);
        if (Math.abs(z) < 0.2 || x <= 0) return this.gen(U);
        return U.num({ q: `<p>H0: p = ${p0}. In a sample of ${n}, ${x} customers had the characteristic.</p><p>What is Z<sub>c</sub>? Two decimal places.</p>`, ans: z, fmt: 'num', tol: 0.011, show: U.fx(z, 2),
          hint: 'Zc = (p′ − p0)/√(p0q0/n).', hint2: `p′ = ${x}/${n} = ${f4(U, pp)}.`, errs: [{ v: (pp - p0) / Math.sqrt(pp * (1 - pp) / n), msg: 'In the test, use the hypothesized p0 in the standard deviation.' }, { v: (pp - p0) / (p0 * (1 - p0) / n), msg: 'Take the square root of p0q0/n.' }],
          steps: [`p′ = ${f4(U, pp)}.`, `√(${p0} × ${U.fx(1 - p0, 2)} / ${n}) = ${f4(U, Math.sqrt(p0 * (1 - p0) / n))}.`, `Zc = (${f4(U, pp)} − ${p0}) / ${f4(U, Math.sqrt(p0 * (1 - p0) / n))} = ${U.fx(z, 2)}.`] }); }
      const C = U.pick([['A mean, σ known, n = 20, normal population', 'Normal (z) with σ'], ['A mean, σ unknown, n = 15, roughly normal population', "Student's t with df = 14"], ['A mean, σ unknown, n = 80', 'Normal (z) with s in place of σ'], ['A proportion, n = 200, p0 = 0.3', 'Normal approximation for p′']]);
      const pool = ['Normal (z) with σ', "Student's t with df = 14", 'Normal (z) with s in place of σ', 'Normal approximation for p′', "Student's t with df = 15", 'Binomial table only'], bad = U.shuffle(pool.filter(x => x !== C[1])).slice(0, 3), why = {};
      bad.forEach(b => { why[b] = 'σ known → z; σ unknown, n < 30 → t with df = n − 1; σ unknown, n ≥ 30 → z with s; proportion → normal approximation.'; });
      return U.mc({ q: `<p>Test about: ${U.esc(C[0])}.</p><p>Which distribution should the test use?</p>`, ok: C[1], bad, why, hint: 'Is it a mean or a proportion? Is σ known? Is n under 30?', hint2: 't uses df = n − 1.',
        steps: ['Means: σ known → z; σ unknown and n < 30 → t (df = n − 1); σ unknown and n ≥ 30 → z with s.', 'Proportions: normal approximation when np and nq exceed 5.', `So: ${C[1]}.`] });
    }
  });

  skill('h3-pval', {
    title: 'p-values and the decision', section: '9.3',
    explain: `<p>The <b>p-value</b> is the probability of getting a sample result at least as far from the hypothesized value as the one observed, assuming H<sub>0</sub> is true. Find it as the area in the tail beyond Z<sub>c</sub> in the standard normal table. In a one-tailed test all of α is in one tail; in a two-tailed test α is split, α/2 in each tail.</p><p><b>Decision rule</b>: if α &gt; p-value, reject H<sub>0</sub>; if α ≤ p-value, do not reject H<sub>0</sub>. With critical values in a two-tailed test: if |Z<sub>c</sub>| &gt; Z<sub>α/2</sub>, reject H<sub>0</sub>; otherwise do not. The two rules always agree. Failing to reject H<sub>0</sub> does not prove it is true.</p>`,
    chart: 'ztable',
    gen(U) {
      const k = U.R(0, 1);
      if (k === 0) { const z = r2(U.pick([-1, 1]) * U.R(80, 300) / 100), ans = 1 - U.st.normCdf(Math.abs(z)), side = z < 0 ? 'left' : 'right';
        return U.num({ q: `<p>A ${side}-tailed z-test gives Z<sub>c</sub> = ${z.toFixed(2)}.</p><p>What is the p-value? Four decimal places.</p>`, ans, fmt: 'dec', pic: { type: 'tail', z, side }, tol: 0.001, show: f4(U, ans),
          hint: 'The p-value is the tail area beyond Zc.', hint2: `Table area between 0 and ${Math.abs(z).toFixed(2)}: ${f4(U, U.st.normCdf(Math.abs(z)) - 0.5)}.`, errs: [{ v: 1 - ans, msg: 'That is the area on the other side. The p-value is the tail beyond Zc.' }, { v: U.st.normCdf(Math.abs(z)) - 0.5, msg: 'Subtract the table area from 0.5.' }],
          steps: [`Table area between 0 and ${Math.abs(z).toFixed(2)} = ${f4(U, U.st.normCdf(Math.abs(z)) - 0.5)}.`, `Tail area = 0.5 − that.`, `p-value = ${f4(U, ans)}.`] }); }
      const a = U.pick([0.01, 0.05, 0.1]), pv = U.pick([U.R(1, 9) / 1000, U.R(11, 49) / 1000, U.R(51, 99) / 1000, U.R(101, 400) / 1000]), rej = a > pv;
      const ok = rej ? 'Reject H0, because α is greater than the p-value' : 'Do not reject H0, because α is not greater than the p-value', bad = [rej ? 'Do not reject H0, because α is not greater than the p-value' : 'Reject H0, because α is greater than the p-value', 'Accept H0 as proven true', 'Reject H0, because the p-value is greater than zero'], why = {};
      bad.forEach(b => { why[b] = `Compare α = ${a} with the p-value ${U.fx(pv, 3)}: reject only if α > p-value. Not rejecting never proves H0.`; });
      return U.mc({ q: `<p>A test at α = ${a} gives a p-value of ${U.fx(pv, 3)}.</p><p>What is the decision?</p>`, ok, bad, why, hint: 'Reject H0 if α > p-value.', hint2: `Is ${a} > ${U.fx(pv, 3)}?`,
        steps: [`α = ${a}; p-value = ${U.fx(pv, 3)}.`, rej ? 'α > p-value.' : 'α ≤ p-value.', `${ok}.`] });
    }
  });

  /* ================= 9.4 ================= */
  skill('h4-full', {
    title: 'Full hypothesis tests', section: '9.4',
    explain: `<p>A full test follows these steps: (1) state H<sub>0</sub> and H<sub>a</sub>; (2) choose the significance level and find the critical value; (3) compute the sample statistics and the test statistic; (4) compare the test statistic with the critical value; (5) state the conclusion in context.</p><p>Critical values come from the tables: two-tailed z at α = 0.05 is ±1.96 and at α = 0.01 is ±2.575; a one-tailed t at α = 0.05 with df = 15 is 1.753. If the test statistic is further from zero than the critical value, in the direction of H<sub>a</sub>, reject H<sub>0</sub>; otherwise you cannot reject it.</p><p>Word the conclusion in context: "At a 5% level of significance we cannot reject the null hypothesis…", or "At a 99% level of confidence we conclude that the machine is under-filling."</p>`,
    chart: 'ztable ttable',
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) { const two = Math.random() < 0.5, a = U.pick([0.01, 0.05, 0.1]), cv = two ? U.st.normInv(1 - a / 2) : U.st.normInv(1 - a);
        return U.num({ q: `<p>A ${two ? 'two' : 'right'}-tailed z-test uses α = ${a}.</p><p>What is the critical value${two ? ' (positive one)' : ''}? Two or three decimal places.</p>`, ans: cv, fmt: 'num', tol: 0.011, show: U.fx(cv, 3),
          hint: two ? 'Two-tailed: α/2 in each tail.' : 'One-tailed: all of α in one tail.', hint2: `Table area between 0 and z = ${f4(U, 0.5 - (two ? a / 2 : a))}.`, errs: [{ v: two ? U.st.normInv(1 - a) : U.st.normInv(1 - a / 2), msg: two ? 'Split α between the two tails.' : 'In a one-tailed test, all of α is in one tail.' }],
          steps: [two ? `α/2 = ${a / 2} in each tail.` : `α = ${a} in the right tail.`, `Area between 0 and z = ${f4(U, 0.5 - (two ? a / 2 : a))}.`, `Critical value ≈ ${U.fx(cv, 3)}.`] }); }
      if (k === 1) {
        const mu0 = U.R(100, 500), s = U.R(10, 40), n = U.R(10, 25), df = n - 1, a = 0.05, cv = U.st.tInv(0.95, df), xb = r2(mu0 + U.R(5, 35) / 10 * s / Math.sqrt(n)), t = (xb - mu0) / (s / Math.sqrt(n)), rej = t > cv;
        if (Math.abs(t - cv) < 0.05) return this.gen(U);
        const ok = rej ? `Reject H0: tc = ${U.fx(t, 2)} is beyond ${U.fx(cv, 3)}; the mean is greater than ${mu0}` : `Cannot reject H0: tc = ${U.fx(t, 2)} is not beyond ${U.fx(cv, 3)}`, bad = [rej ? `Cannot reject H0: tc = ${U.fx(t, 2)} is not beyond ${U.fx(cv, 3)}` : `Reject H0: tc = ${U.fx(t, 2)} is beyond ${U.fx(cv, 3)}; the mean is greater than ${mu0}`, `Reject H0: tc is positive`, `Accept H0 as proven: the mean equals ${mu0}`], why = {};
        bad.forEach(b => { why[b] = `Compare tc = ${U.fx(t, 2)} with the critical value t = ${U.fx(cv, 3)} (df = ${df}, one tail, α = 0.05).`; });
        return U.mc({ q: `<p>H0: μ ≤ ${mu0}; Ha: μ &gt; ${mu0}; α = 0.05. A sample of ${n} daily orders gives x̄ = ${xb} and s = ${s}; σ is unknown and the data are roughly normal.</p><p>What is the conclusion?</p>`, ok, bad, why,
          hint: 'Compute tc = (x̄ − μ0)/(s/√n), then compare with t for df = n − 1, one tail 0.05.', hint2: `tc = ${U.fx(t, 2)}; critical t = ${U.fx(cv, 3)}.`,
          steps: [`tc = (${xb} − ${mu0}) / (${s}/√${n}) = ${U.fx(t, 2)}.`, `Critical value: t(df = ${df}, one tail 0.05) = ${U.fx(cv, 3)}.`, rej ? 'tc is beyond the critical value: reject H0.' : 'tc is not beyond the critical value: cannot reject H0.'] });
      }
      const p0 = U.R(20, 60) / 100, n = U.pick([100, 150, 200, 300]), x = Math.round(n * (p0 + U.R(-10, 10) / 100)), pp = x / n, z = (pp - p0) / Math.sqrt(p0 * (1 - p0) / n), a = U.pick([0.05, 0.01]), cv = a === 0.05 ? 1.96 : 2.575, rej = Math.abs(z) > cv;
      if (Math.abs(Math.abs(z) - cv) < 0.05) return this.gen(U);
      const ok = rej ? `Reject H0: |Zc| = ${U.fx(Math.abs(z), 2)} is beyond ${cv}` : `Cannot reject H0: |Zc| = ${U.fx(Math.abs(z), 2)} is within ±${cv}`, bad = [rej ? `Cannot reject H0: |Zc| = ${U.fx(Math.abs(z), 2)} is within ±${cv}` : `Reject H0: |Zc| = ${U.fx(Math.abs(z), 2)} is beyond ${cv}`, 'Reject H0, because p′ is not exactly p0', 'Accept H0 as proven true'], why = {};
      bad.forEach(b => { why[b] = `Zc = ${U.fx(z, 2)}; two-tailed critical values at α = ${a} are ±${cv}.`; });
      return U.mc({ q: `<p>H0: p = ${p0}; Ha: p ≠ ${p0}; α = ${a}. In a sample of ${n} borrowers, ${x} were first-time borrowers.</p><p>What is the conclusion?</p>`, ok, bad, why,
        hint: 'Zc = (p′ − p0)/√(p0q0/n); two-tailed critical values ±z(α/2).', hint2: `p′ = ${f4(U, pp)}; Zc = ${U.fx(z, 2)}.`,
        steps: [`p′ = ${x}/${n} = ${f4(U, pp)}.`, `Zc = (${f4(U, pp)} − ${p0}) / √(${p0} × ${U.fx(1 - p0, 2)}/${n}) = ${U.fx(z, 2)}.`, rej ? `|Zc| > ${cv}: reject H0.` : `|Zc| < ${cv}: cannot reject H0.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
