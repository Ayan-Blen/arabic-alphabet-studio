/* Chapter 8: Confidence Intervals. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's formulas and conventions; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch8', num: 8, title: 'Confidence intervals', bookTitle: 'Confidence Intervals', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('8', 'Introduction: estimates', '8-introduction');
  sec('8.1', 'σ known or large sample', '8-1-a-confidence-interval-when-the-population-standard-deviation-is-known-or-large-sample-size');
  sec('8.2', 'σ unknown, small sample', '8-2-a-confidence-interval-when-the-population-standard-deviation-is-unknown-and-small-sample-case');
  sec('8.3', 'Interval for a proportion', '8-3-a-confidence-interval-for-a-population-proportion');
  sec('8.4', 'Choosing the sample size', '8-4-calculating-the-sample-size-n-continuous-and-binary-random-variables');
  const f4 = (U, x) => U.fx(x, 4);
  const Z = { 90: 1.645, 95: 1.96, 99: 2.576 };
  const zc = (U, cl) => Z[cl] || U.st.normInv(1 - (1 - cl / 100) / 2);
  const MC = [['average order value', 'USD', 40, 150, 8, 40], ['average delivery time', 'minutes', 20, 60, 4, 15], ['average monthly spend', 'thousand KZT', 20, 90, 5, 25], ['average call length', 'seconds', 150, 400, 30, 90]];

  skill('e0-point', {
    title: 'Point estimates and confidence', section: '8',
    explain: `<p>A <b>point estimate</b> is a single value calculated from sample data to estimate a population parameter: the sample mean x̄ estimates μ, the sample standard deviation s estimates σ, and the sample proportion estimates p. It is most likely not the exact value of the parameter, but close to it.</p><p>An <b>interval estimate</b> is a range of values calculated from the sample; a <b>confidence interval</b> is one type. It is the point estimate plus or minus a term based on the confidence level and the standard deviation of the sampling distribution of means: X̄ ± Z<sub>α</sub>(σ/√n).</p><p>With 95% confidence, the interval contains the population mean for 95% of well-chosen samples; for the other 5% of samples it does not, even when correct procedures are followed. The interval is a random variable; the population parameter is fixed. Exactly 95% uses 1.96 standard deviations, not 2.</p>`,
    gen(U) {
      const Q = U.pick([
        ['Which is the point estimate of the population mean μ?', 'The sample mean x̄', ['The sample standard deviation s', 'The population standard deviation σ', 'The confidence level']],
        ['Which is the point estimate of the population standard deviation σ?', 'The sample standard deviation s', ['The sample mean x̄', 'The population mean μ', 'The sample size n']],
        ['Which is the point estimate of a population proportion p?', 'The sample proportion p′', ['The sample mean x̄', 'The number of successes x', 'The confidence level']],
        ['A 95% confidence interval for mean order value is 52 to 58 USD. Which statement matches the book\'s meaning of 95% confidence?', 'For 95% of well-chosen samples, an interval made this way contains the population mean', ['There is a 95% chance the population mean changes to lie between 52 and 58', '95% of all orders are between 52 and 58 USD', 'The sample mean is wrong 5% of the time']],
        ['In a confidence interval, which is fixed and which is random?', 'The population parameter is fixed; the interval is random', ['The interval is fixed; the population parameter is random', 'Both are random', 'Both are fixed']],
        ['To capture exactly 95% of a normal distribution around the mean, how many standard deviations are needed?', '1.96', ['2', '1.645', '3']]
      ]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1]}.`; });
      return U.mc({ q: `<p>${U.esc(Q[0])}</p>`, ok: Q[1], bad: Q[2], why, hint: 'Point estimates: x̄ for μ, s for σ, p′ for p.', hint2: 'The parameter is fixed; intervals vary from sample to sample.',
        steps: ['A point estimate is one value from the sample that estimates a parameter.', 'A confidence interval contains the parameter for the stated share of well-chosen samples.', `So: ${Q[1]}.`] });
    }
  });

  skill('e1-ci', {
    title: 'Interval for a mean: σ known or n ≥ 30', section: '8.1',
    explain: `<p>When σ is known, the confidence interval for μ is</p><p>x̄ − z<sub>α/2</sub>(σ/√n) ≤ μ ≤ x̄ + z<sub>α/2</sub>(σ/√n).</p><p>With 30 or more observations, the sample standard deviation s can be substituted for σ. The book calls the term added and subtracted the plus/minus term.</p><p>To find z, divide the confidence level in half, find that probability in the body of the standard normal table, and read z from the margins: 90% → 0.45 → 1.645; 95% → 0.475 → 1.96; 92% → 0.46 → 1.75.</p><p>For n = 36, x̄ = 68 and σ = 3 at 90%: 68 ± 1.645(3/√36), from 67.18 to 68.82. "We estimate with 90% confidence that the true population mean exam score for all statistics students is between 67.18 and 68.82."</p>`,
    chart: 'ztable',
    gen(U) {
      const c = U.pick(MC), xb = U.R(c[2], c[3]), sd = U.R(c[4], c[5]), n = U.pick([30, 36, 40, 49, 50, 64, 80, 100, 121]), cl = U.pick([90, 95, 95, 99]), z = zc(U, cl), se = sd / Math.sqrt(n), e = z * se, k = U.R(0, 2);
      const intro = `<p>A sample of ${n} gives an ${c[0]} of x̄ = ${xb} ${c[1]}; σ = ${sd} ${c[1]}. Build a ${cl}% confidence interval for μ.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is the plus/minus term? Three decimal places.</p>', ans: e, fmt: 'num', tol: Math.max(0.006, se * 0.006), show: U.fx(e, 3),
        hint: 'Plus/minus term = z(α/2) × σ/√n.', hint2: `z = ${z === 2.576 ? '2.576' : U.fx(z, 3)}; σ/√n = ${U.fx(se, 4)}.`, errs: [{ v: z * sd / n, msg: 'Divide σ by √n, not n.' }, { v: se, msg: `That is σ/√n. Multiply by z = ${U.fx(z, 3)}.` }],
        steps: [`σ/√n = ${sd}/√${n} = ${U.fx(se, 4)}.`, `z for ${cl}% = ${U.fx(z, 3)}.`, `Plus/minus term = ${U.fx(z, 3)} × ${U.fx(se, 4)} = ${U.fx(e, 3)}.`] });
      const lo = k === 1;
      return U.num({ q: intro + `<p>What is the ${lo ? 'lower' : 'upper'} limit? Two decimal places.</p>`, ans: lo ? xb - e : xb + e, fmt: 'num', tol: Math.max(0.011, se * 0.006), show: U.fx(lo ? xb - e : xb + e, 2),
        hint: `x̄ ${lo ? '−' : '+'} z(α/2) × σ/√n.`, hint2: `Plus/minus term = ${U.fx(z, 3)} × ${U.fx(se, 4)} = ${U.fx(e, 3)}.`, errs: [{ v: lo ? xb + e : xb - e, msg: `That is the ${lo ? 'upper' : 'lower'} limit.` }, { v: lo ? xb - z * sd : xb + z * sd, msg: 'Divide σ by √n: use σ/√n, not σ.' }],
        steps: [`Plus/minus term = ${U.fx(z, 3)} × ${sd}/√${n} = ${U.fx(e, 3)}.`, `${xb} ${lo ? '−' : '+'} ${U.fx(e, 3)}.`, `= ${U.fx(lo ? xb - e : xb + e, 2)} ${c[1]}.`] });
    }
  });

  skill('e1-props', {
    title: 'Reading and adjusting intervals', section: '8.1',
    explain: `<p>A higher confidence level gives a wider interval; a lower level a narrower one. A larger sample gives a narrower interval; a smaller sample a wider one. The confidence level must be chosen before the interval is calculated.</p><p>Every interval is the point estimate minus and plus the same term, so you can work back from its limits, as the book does in section 8.3: the point estimate is the midpoint, and the plus/minus term is half the width.</p><p>To find z<sub>α/2</sub> for any level, divide the confidence level in half and find that probability in the body of the table: for 92%, 0.46 gives z = 1.75.</p>`,
    chart: 'ztable',
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) { const lo = U.R(400, 900) / 10, w = U.R(10, 80) / 10, hi = lo + 2 * w, mid = Math.random() < 0.5;
        return U.num({ q: `<p>A confidence interval for mean delivery time is ${U.fx(lo, 1)} to ${U.fx(hi, 1)} minutes.</p><p>What is ${mid ? 'the point estimate x̄' : 'the plus/minus term'}?</p>`, ans: mid ? (lo + hi) / 2 : w, fmt: 'num', tol: 0.006, show: U.fx(mid ? (lo + hi) / 2 : w, 2),
          hint: mid ? 'The point estimate is the midpoint.' : 'The plus/minus term is half the width.', hint2: mid ? `(${U.fx(lo, 1)} + ${U.fx(hi, 1)})/2.` : `(${U.fx(hi, 1)} − ${U.fx(lo, 1)})/2.`, errs: [{ v: mid ? w : (lo + hi) / 2, msg: mid ? 'That is the plus/minus term. The point estimate is the midpoint.' : 'That is the midpoint. The plus/minus term is half the width.' }, { v: hi - lo, msg: 'That is the full width.' }],
          steps: [`Width = ${U.fx(hi - lo, 1)}.`, mid ? `Midpoint = (${U.fx(lo, 1)} + ${U.fx(hi, 1)})/2.` : `Half the width = ${U.fx(hi - lo, 1)}/2.`, `= ${U.fx(mid ? (lo + hi) / 2 : w, 2)}.`] }); }
      if (k === 1) { const cl = U.pick([80, 85, 88, 92, 94, 96, 98]), z = U.st.normInv(1 - (1 - cl / 100) / 2), a = 1 - cl / 100;
        return U.num({ q: `<p>What is z<sub>α/2</sub> for a ${cl}% confidence interval? Two decimal places.</p>`, ans: z, fmt: 'num', tol: 0.011, show: U.fx(z, 2),
          hint: 'α = 1 − CL; the table area between 0 and z is 0.5 − α/2.', hint2: `α = ${U.fx(a, 2)}; area = ${f4(U, 0.5 - a / 2)}.`, errs: [{ v: U.st.normInv(1 - a), msg: 'Split α between the two tails: use α/2.' }],
          steps: [`α = 1 − ${cl / 100} = ${U.fx(a, 2)}; α/2 = ${U.fx(a / 2, 3)}.`, `Area between 0 and z = 0.5 − ${U.fx(a / 2, 3)} = ${f4(U, 0.5 - a / 2)}.`, `z ≈ ${U.fx(z, 2)}.`] }); }
      const Q = k === 2 ? U.pick([['The confidence level is raised from 90% to 99%, with the same sample. What happens to the interval?', 'It gets wider', ['It gets narrower', 'It stays the same width', 'It moves but keeps its width']], ['The confidence level is lowered from 95% to 90%, with the same sample. What happens to the interval?', 'It gets narrower', ['It gets wider', 'It stays the same width', 'It doubles in width']]]) : U.pick([['The sample size is increased from 50 to 200, at the same confidence level. What happens to the interval?', 'It gets narrower', ['It gets wider', 'It stays the same width', 'It moves to a higher value']], ['The sample size is cut from 100 to 25, at the same confidence level. What happens to the interval?', 'It gets wider', ['It gets narrower', 'It stays the same width', 'It moves to a lower value']]]);
      const why = {}; Q[2].forEach(b => { why[b] = 'Higher confidence → wider; larger sample → narrower.'; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: k === 2 ? 'A higher confidence level needs a larger z.' : 'A larger n makes σ/√n smaller.', hint2: 'Plus/minus term = z × σ/√n.',
        steps: ['Plus/minus term = z(α/2) × σ/√n.', k === 2 ? 'Higher confidence → larger z → larger plus/minus term.' : 'Larger n → smaller σ/√n → smaller plus/minus term.', `So: ${Q[1].toLowerCase()}.`] });
    }
  });

  skill('e2-t', {
    title: 'Interval for a mean: σ unknown, small sample', section: '8.2',
    explain: `<p>When σ is unknown and the sample is small (under 30), use the <b>Student's t-distribution</b>, assuming the population is normal. The degrees of freedom are df = n − 1. The interval is</p><p>x̄ − t<sub>α/2</sub>(s/√n) ≤ μ ≤ x̄ + t<sub>α/2</sub>(s/√n).</p><p>The t-distribution is symmetric and centred at zero, like the standard normal, but with heavier tails and a lower, wider centre. As df increases it approaches the normal; at infinite df the 95% value is 1.96. Find t in the t table by the df row and the confidence-level column.</p><p>For n = 10, x̄ = 1.851, s = 0.395 at 99%: df = 9, t = 3.2498, plus/minus term = 3.2498 × 0.395/√10 ≈ 0.406, interval 1.445 to 2.257.</p>`,
    chart: 'ttable',
    gen(U) {
      const k = U.R(0, 3), n = U.R(6, 25), df = n - 1, cl = U.pick([90, 95, 99]), t = U.st.tInv(1 - (1 - cl / 100) / 2, df);
      if (k === 3) { const opts = [['σ unknown, n = 12, population roughly normal', 't'], ['σ known, n = 12', 'z'], ['σ unknown, n = 200', 'z'], ['σ known, n = 64', 'z']], pickd = U.pick([0, 0, 1, 2, 3]);
        const ok = opts[pickd][1] === 't' ? `Student's t with df = 11` : 'The standard normal (z)', bad = opts[pickd][1] === 't' ? ['The standard normal (z)', `Student's t with df = 12`, 'The binomial distribution'] : [`Student's t with df = ${pickd === 1 ? 11 : pickd === 2 ? 199 : 63}`, 'The binomial distribution', 'The exponential distribution'];
        const why = {}; bad.forEach(b => { why[b] = 'Use t (df = n − 1) when σ is unknown and n < 30; otherwise use z.'; });
        return U.mc({ q: `<p>A confidence interval for a mean is built with ${opts[pickd][0]}.</p><p>Which distribution gives the critical value?</p>`, ok, bad, why, hint: 'Is σ known? Is the sample under 30?', hint2: 't for σ unknown and n < 30, with df = n − 1.',
          steps: ['σ unknown and n < 30 → Student\'s t with df = n − 1.', 'σ known, or n ≥ 30 → standard normal.', `So: ${ok}.`] }); }
      if (k === 0) return U.num({ q: `<p>A sample of ${n} store managers is used to build a ${cl}% confidence interval for mean weekly overtime; σ is unknown.</p><p>What is t<sub>α/2</sub>? Three decimal places.</p>`, ans: t, fmt: 'num', tol: 0.006, show: U.fx(t, 3),
        hint: 'Use df = n − 1 in the t table.', hint2: `df = ${df}, column ${cl}%.`, errs: [{ v: U.st.tInv(1 - (1 - cl / 100) / 2, n), msg: `df = n − 1 = ${df}, not ${n}.` }, { v: zc(U, cl), msg: 'That is the z value. With σ unknown and a small sample, use t.' }],
        steps: [`df = ${n} − 1 = ${df}.`, `Row ${df}, column ${cl}%.`, `t = ${U.fx(t, 3)}.`] });
      const xb = U.R(200, 900) / 10, s = U.R(15, 120) / 10, e = t * s / Math.sqrt(n), lo = k === 1;
      return U.num({ q: `<p>A sample of ${n} invoices has mean processing time x̄ = ${U.fx(xb, 1)} hours and s = ${U.fx(s, 1)} hours; σ is unknown and times are roughly normal.</p><p>What is the ${lo ? 'lower' : 'upper'} limit of a ${cl}% confidence interval for μ? Two decimal places.</p>`, ans: lo ? xb - e : xb + e, fmt: 'num', tol: 0.02, show: U.fx(lo ? xb - e : xb + e, 2),
        hint: 'x̄ ± t(α/2) × s/√n, df = n − 1.', hint2: `df = ${df}; t = ${U.fx(t, 3)}; s/√n = ${U.fx(s / Math.sqrt(n), 4)}.`, errs: [{ v: lo ? xb - zc(U, cl) * s / Math.sqrt(n) : xb + zc(U, cl) * s / Math.sqrt(n), msg: 'With σ unknown and n < 30, use t, not z.' }, { v: lo ? xb + e : xb - e, msg: `That is the ${lo ? 'upper' : 'lower'} limit.` }],
        steps: [`df = ${df}; t = ${U.fx(t, 3)}.`, `Plus/minus term = ${U.fx(t, 3)} × ${U.fx(s, 1)}/√${n} = ${U.fx(e, 3)}.`, `${U.fx(xb, 1)} ${lo ? '−' : '+'} ${U.fx(e, 3)} = ${U.fx(lo ? xb - e : xb + e, 2)} hours.`] });
    }
  });

  skill('e3-prop', {
    title: 'Interval for a proportion', section: '8.3',
    explain: `<p>For a proportion, p′ = x/n (x successes in a sample of n) and q′ = 1 − p′. The confidence interval is</p><p>p′ − z<sub>α/2</sub>√(p′q′/n) ≤ p ≤ p′ + z<sub>α/2</sub>√(p′q′/n).</p><p>The variable follows a binomial distribution, and np′ and nq′ must be greater than 5. For n = 500 and x = 421 at 95%: p′ = 0.842, interval 0.810 to 0.874: "with 95% confidence, between 81% and 87.4% of all adult residents of this city have smartphones".</p><p>Reverse problem: limits 0.08 and 0.16 from n = 150 give p′ = 0.12 (the midpoint) and a plus/minus term of 0.04.</p>`,
    chart: 'ztable',
    gen(U) {
      const n = U.pick([100, 150, 200, 300, 400, 500, 800]), x = U.R(Math.round(n * 0.1), Math.round(n * 0.9)), p = x / n, q = 1 - p, cl = U.pick([90, 95, 99]), z = zc(U, cl), e = z * Math.sqrt(p * q / n), k = U.R(0, 3);
      const intro = `<p>In a sample of ${n} customers, ${x} said they would recommend the service.</p>`;
      if (k === 0) return U.num({ q: intro + `<p>What is the plus/minus term of a ${cl}% confidence interval for p? Four decimal places.</p>`, ans: e, fmt: 'num', tol: 0.0006, show: f4(U, e),
        hint: 'z(α/2) √(p′q′/n).', hint2: `p′ = ${f4(U, p)}, z = ${U.fx(z, 3)}.`, errs: [{ v: z * p * q / n, msg: 'Take the square root of p′q′/n.' }, { v: Math.sqrt(p * q / n), msg: `Multiply by z = ${U.fx(z, 3)}.` }],
        steps: [`p′ = ${x}/${n} = ${f4(U, p)}; q′ = ${f4(U, q)}.`, `√(p′q′/n) = ${f4(U, Math.sqrt(p * q / n))}.`, `× ${U.fx(z, 3)} = ${f4(U, e)}.`] });
      if (k === 1 || k === 2) { const lo = k === 1; return U.num({ q: intro + `<p>What is the ${lo ? 'lower' : 'upper'} limit of a ${cl}% confidence interval for p? Three decimal places.</p>`, ans: lo ? p - e : p + e, fmt: 'dec', tol: 0.0015, show: U.fx(lo ? p - e : p + e, 3),
        hint: 'p′ ± z(α/2) √(p′q′/n).', hint2: `p′ = ${f4(U, p)}; plus/minus term = ${f4(U, e)}.`, errs: [{ v: lo ? p + e : p - e, msg: `That is the ${lo ? 'upper' : 'lower'} limit.` }],
        steps: [`p′ = ${f4(U, p)}.`, `Plus/minus term = ${U.fx(z, 3)} × √(${f4(U, p)} × ${f4(U, q)} / ${n}) = ${f4(U, e)}.`, `${f4(U, p)} ${lo ? '−' : '+'} ${f4(U, e)} = ${U.fx(lo ? p - e : p + e, 3)}.`] }); }
      const a = U.R(5, 60) / 100, m = U.R(2, 6) / 100, b = a + 2 * m, mid = Math.random() < 0.5;
      return U.num({ q: `<p>A confidence interval for the share of overdue accounts runs from ${U.fx(a, 2)} to ${U.fx(b, 2)}.</p><p>What is ${mid ? 'p′' : 'the plus/minus term'}?</p>`, ans: mid ? (a + b) / 2 : m, fmt: 'dec', tol: 0.0005, show: U.fx(mid ? (a + b) / 2 : m, 2),
        hint: mid ? 'p′ is the midpoint.' : 'The plus/minus term is half the width.', hint2: mid ? `(${U.fx(a, 2)} + ${U.fx(b, 2)})/2.` : `(${U.fx(b, 2)} − ${U.fx(a, 2)})/2.`, errs: [{ v: mid ? m : (a + b) / 2, msg: mid ? 'That is the plus/minus term.' : 'That is p′, the midpoint.' }, { v: b - a, msg: 'That is the full width.' }],
        steps: [`Limits ${U.fx(a, 2)} and ${U.fx(b, 2)}.`, mid ? 'Midpoint = (lower + upper)/2.' : 'Plus/minus term = (upper − lower)/2.', `= ${U.fx(mid ? (a + b) / 2 : m, 2)}.`] });
    }
  });

  skill('e4-n', {
    title: 'Choosing the sample size', section: '8.4',
    explain: `<p>To estimate a mean within an acceptable error, or tolerance, e: n = Z²σ²/e², with Z = z<sub>α/2</sub>. σ is usually unknown; use a pre-survey's sample standard deviation or earlier data.</p><p>To estimate a proportion within e: n = Z²p′q′/e². If p′ is unknown, use 0.5 for both p′ and q′, which gives the largest required sample.</p><p>Always round the answer up to the next whole number. For 90% confidence and e = 0.03 with p′ = 0.5: n = (1.645)²(0.5)(0.5)/(0.03)² = 751.7, so 752.</p>`,
    gen(U) {
      const cl = U.pick([90, 95]), z = Z[cl];
      if (Math.random() < 0.5) {
        const sd = U.R(5, 60), e = U.R(1, Math.max(2, Math.round(sd / 3))), raw = z * z * sd * sd / (e * e), n = Math.ceil(raw - 1e-9);
        if (Number.isInteger(raw)) return this.gen(U);
        return U.num({ q: `<p>An analyst wants to estimate mean order value to within ${e} USD with ${cl}% confidence. A pre-survey gives a standard deviation of ${sd} USD.</p><p>How many orders should be sampled?</p>`, ans: n, fmt: 'count', tol: 0, show: String(n),
          hint: 'n = Z²σ²/e², then round up.', hint2: `Z = ${z}.`, errs: [{ v: Math.round(raw), msg: `n = ${U.fx(raw, 2)}: always round up to the next whole number.` }, { v: Math.ceil(z * sd / e), msg: 'Square Z, σ and e.' }],
          steps: [`Z = ${z}.`, `n = ${z}² × ${sd}² / ${e}² = ${U.fx(raw, 2)}.`, `Round up: ${n}.`] });
      }
      const e = U.pick([0.02, 0.03, 0.04, 0.05, 0.06]), known = Math.random() < 0.5, p = known ? U.R(10, 40) / 100 : 0.5, raw = z * z * p * (1 - p) / (e * e), n = Math.ceil(raw - 1e-9);
      return U.num({ q: `<p>A team wants to estimate the share of customers who would switch plans, to within ${Math.round(e * 100)} percentage points with ${cl}% confidence. ${known ? `An earlier survey found p′ = ${p}.` : 'There is no earlier estimate.'}</p><p>How many customers should be surveyed?</p>`, ans: n, fmt: 'count', tol: 0, show: U.fx(n),
        hint: `n = Z²p′q′/e²${known ? '' : ', with p′ = q′ = 0.5'}; round up.`, hint2: `Z = ${z}; e = ${e}.`, errs: [{ v: Math.round(raw), msg: `n = ${U.fx(raw, 2)}: round up to the next whole number.` }].concat(known ? [{ v: Math.ceil(z * z * 0.25 / (e * e) - 1e-9), msg: `Use the earlier estimate p′ = ${p}, not 0.5.` }] : []),
        steps: [`p′ = ${p}, q′ = ${U.fx(1 - p, 2)}, Z = ${z}.`, `n = ${z}² × ${p} × ${U.fx(1 - p, 2)} / ${e}² = ${U.fx(raw, 2)}.`, `Round up: ${U.fx(n)}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
