/* Chapter 6: The Normal Distribution. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's definitions and method; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch6', num: 6, title: 'The normal distribution', bookTitle: 'The Normal Distribution', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('6.1', 'The standard normal distribution', '6-1-the-standard-normal-distribution');
  sec('6.2', 'Using the normal distribution', '6-2-using-the-normal-distribution');
  sec('6.3', 'Normal approximation to the binomial', '6-3-estimating-the-binomial-with-the-normal-distribution');
  const f4 = (U, x) => U.fx(x, 4);
  const r2 = x => Math.round(x * 100) / 100;
  const nice = (U, v) => U.fx(v, Number.isInteger(v) ? 0 : Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? 1 : 2);
  const area0 = (U, z) => Math.max(0, U.st.normCdf(Math.abs(z)) - 0.5);
  const NC = [['monthly spend per customer', 'KZT', 18000, 60000, 2000, 9000], ['delivery time', 'minutes', 25, 50, 3, 9], ['call duration', 'seconds', 150, 400, 20, 70], ['order value', 'USD', 40, 120, 6, 25], ['battery life of a scooter', 'hours', 20, 40, 2, 5]];
  const pickN = U => { const c = U.pick(NC), mu = U.R(c[2], c[3]), sd = U.R(c[4], c[5]); return { what: c[0], unit: c[1], mu, sd }; };

  /* ================= 6.1 ================= */
  skill('n1-z', {
    title: 'z-scores', section: '6.1',
    explain: `<p>X ~ N(μ, σ) is a normal random variable with mean μ and standard deviation σ. The <b>standard normal distribution</b> is Z ~ N(0, 1).</p><p>The <b>z-score</b> z = (x − μ)/σ tells you how many standard deviations the value x is above (to the right of) or below (to the left of) the mean. Positive z: above the mean; negative z: below; z = 0: equal to the mean. For X ~ N(5, 6), x = 17 gives z = 2, two standard deviations above the mean; x = 1 gives z ≈ −0.67.</p><p>Section 6.2 rearranges this to find a value from its z-score: x = μ + zσ.</p>`,
    gen(U) {
      const { what, unit, mu, sd } = pickN(U), k = U.R(0, 2);
      if (k === 0) { const x = mu + U.pick([-1, 1]) * U.R(1, 3 * sd), z = (x - mu) / sd; return U.num({ q: `<p>The ${what} is normally distributed: X ~ N(${U.fx(mu)}, ${U.fx(sd)}) ${unit}.</p><p>What is the z-score of x = ${U.fx(x)}? Two decimal places.</p>`, ans: z, fmt: 'num', tol: 0.006, show: U.fx(z, 2),
        hint: 'z = (x − μ)/σ.', hint2: `(${U.fx(x)} − ${U.fx(mu)}) / ${U.fx(sd)}.`, errs: [{ v: -z, msg: 'Check the sign: x − μ.' }, { v: x - mu, msg: `Divide by σ = ${U.fx(sd)}.` }],
        steps: [`x − μ = ${U.fx(x - mu)}.`, `÷ ${U.fx(sd)}.`, `z = ${U.fx(z, 2)}: ${Math.abs(z).toFixed(2)} standard deviations ${z < 0 ? 'below' : 'above'} the mean.`] }); }
      if (k === 1) { const z = U.pick([-2.5, -2, -1.5, -1.25, -0.5, 0.5, 1, 1.5, 2, 2.25, 3]), x = mu + z * sd; return U.num({ q: `<p>The ${what} is normally distributed: X ~ N(${U.fx(mu)}, ${U.fx(sd)}) ${unit}.</p><p>What value of x has z = ${z}?</p>`, ans: x, fmt: 'num', tol: 0.006, show: nice(U, x),
        hint: 'x = μ + zσ.', hint2: `${U.fx(mu)} + (${z})(${U.fx(sd)}).`, errs: [{ v: mu - z * sd, msg: 'Use x = μ + zσ; a negative z gives a value below the mean.' }],
        steps: ['x = μ + zσ.', `${U.fx(mu)} + (${z})(${U.fx(sd)}).`, `x = ${nice(U, x)} ${unit}.`] }); }
      const z = U.pick([-2, -1.5, -0.8, 0, 0.8, 1.5, 2]), az = Math.abs(z) || 1, sdw = `${az} standard deviation${az === 1 ? '' : 's'}`, ok = z === 0 ? 'It equals the mean' : `It is ${sdw} ${z < 0 ? 'below' : 'above'} the mean`;
      const pool = ['It equals the mean', `It is ${sdw} above the mean`, `It is ${sdw} below the mean`, `It is ${az} ${az === 1 ? 'unit' : 'units'} ${z < 0 ? 'below' : 'above'} the mean`, `It is ${az}% of the mean`];
      const bad = pool.filter(x => x !== ok).slice(0, 3), why = {}; bad.forEach(b => { why[b] = 'A z-score counts standard deviations from the mean: positive above, negative below, zero at the mean.'; });
      return U.mc({ q: `<p>A value has z-score ${z}. What does this tell you?</p>`, ok, bad, why, hint: 'z counts standard deviations from the mean.', hint2: 'The sign says above or below.',
        steps: ['A z-score is the number of standard deviations from the mean.', 'Positive: above; negative: below; zero: at the mean.', `${ok}.`] });
    }
  });

  skill('n1-emp', {
    title: 'The Empirical Rule for normal data', section: '6.1',
    explain: `<p>For a normal distribution: about 68% of the x values lie within one standard deviation of the mean (z between −1 and 1), about 95% within two (z between −2 and 2), and about 99.7% within three (z between −3 and 3). With mean 50 and σ = 6: about 68% lie between 44 and 56, about 95% between 38 and 62, and about 99.7% between 32 and 68.</p>`,
    gen(U) {
      const { what, unit, mu, sd } = pickN(U), kk = U.R(1, 3), pct = [68, 95, 99.7][kk - 1], k = U.R(0, 1);
      if (k === 0) { const up = Math.random() < 0.5, ans = up ? mu + kk * sd : mu - kk * sd; return U.num({ q: `<p>The ${what} is normally distributed with mean ${U.fx(mu)} and standard deviation ${U.fx(sd)} ${unit}.</p><p>About ${pct}% of values lie between two limits. What is the ${up ? 'upper' : 'lower'} limit?</p>`, ans, fmt: 'num', tol: 0.001, show: U.fx(ans),
        hint: `${pct}% → within ${kk} standard deviation${kk > 1 ? 's' : ''}.`, hint2: `${U.fx(mu)} ${up ? '+' : '−'} ${kk} × ${U.fx(sd)}.`, errs: [{ v: up ? mu - kk * sd : mu + kk * sd, msg: `That is the ${up ? 'lower' : 'upper'} limit.` }, { v: up ? mu + sd : mu - sd, msg: `${pct}% means ${kk} standard deviations.` }],
        steps: [`About ${pct}% lie within ${kk} standard deviation${kk > 1 ? 's' : ''}.`, `${U.fx(mu)} ${up ? '+' : '−'} ${kk}(${U.fx(sd)}).`, `= ${U.fx(ans)} ${unit}.`] }); }
      return U.num({ q: `<p>The ${what} is normally distributed with mean ${U.fx(mu)} and standard deviation ${U.fx(sd)} ${unit}.</p><p>About what percent of values lie between ${U.fx(mu - kk * sd)} and ${U.fx(mu + kk * sd)}?</p>`, ans: pct, fmt: 'pct', tol: 0.05, show: `${pct}%`,
        hint: 'How many standard deviations from the mean are the limits?', hint2: `(${U.fx(mu + kk * sd)} − ${U.fx(mu)}) / ${U.fx(sd)} = ${kk}.`, errs: kk === 2 ? [{ v: 75, msg: "That is Chebyshev's minimum. For normal data, about 95% lie within two standard deviations." }] : [],
        steps: [`The limits are μ ± ${kk}σ.`, `Empirical Rule: ${kk === 1 ? 'about 68%' : kk === 2 ? 'about 95%' : 'about 99.7%'}.`, `${pct}%.`] });
    }
  });

  /* ================= 6.2 ================= */
  skill('n2-prob', {
    title: 'Normal probabilities', section: '6.2',
    explain: `<p>To find a normal probability, standardize with z = (x − μ)/σ and use the standard normal table. The book's table gives the <b>area between the mean (z = 0) and z</b>; the curve is symmetric and each half has area 0.5.</p><p>The book's examples show how: for X ~ N(63, 5), P(X &gt; 65) has z = 0.4 and table area 0.1554, so P = 0.5 − 0.1554 = 0.3446. For an interval, standardize both ends and work with their table areas: for X ~ N(2, 0.5), P(1.8 &lt; X &lt; 2.75) = 0.5886. Because the curve is symmetric, a negative z has the same table area as the positive one. For a z far beyond the table, such as 4.4, the probability below it is approximately one.</p>`,
    chart: 'ztable',
    gen(U) {
      const { what, unit, mu, sd } = pickN(U), k = U.R(0, 2), N = z => U.st.normCdf(z);
      const xv = () => mu + Math.round(U.R(-220, 220) / 100 * sd);
      if (k < 2) {
        const x = xv(), z = r2((x - mu) / sd), gt = k === 0, ans = gt ? 1 - N(z) : N(z), A = area0(U, z);
        if (z === 0) return this.gen(U);
        const how = gt ? (z > 0 ? `0.5 − ${f4(U, A)}` : `0.5 + ${f4(U, A)}`) : (z > 0 ? `0.5 + ${f4(U, A)}` : `0.5 − ${f4(U, A)}`);
        return U.num({ q: `<p>The ${what} is normally distributed: X ~ N(${U.fx(mu)}, ${U.fx(sd)}) ${unit}.</p><p>What is P(X ${gt ? '&gt;' : '&lt;'} ${U.fx(x)})? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.002, show: f4(U, ans), pic: { type: 'normal', mu, sd, lo: gt ? x : null, hi: gt ? null : x },
          hint: 'Standardize, then use the area between 0 and z.', hint2: `z = (${U.fx(x)} − ${U.fx(mu)})/${U.fx(sd)} = ${z.toFixed(2)}; table area ${f4(U, A)}.`,
          errs: [{ v: 1 - ans, msg: 'That is the other tail.' }, { v: A, msg: 'That is the table area between 0 and z. Add it to or subtract it from 0.5.' }],
          steps: [`z = (${U.fx(x)} − ${U.fx(mu)}) / ${U.fx(sd)} = ${z.toFixed(2)}.`, `Table area between 0 and ${Math.abs(z).toFixed(2)}: ${f4(U, A)}.`, `P = ${how} = ${f4(U, ans)}.`] });
      }
      let a = xv(), b = xv(); if (a > b) [a, b] = [b, a]; if (b - a < sd / 2) return this.gen(U);
      const za = r2((a - mu) / sd), zb = r2((b - mu) / sd), ans = N(zb) - N(za);
      return U.num({ q: `<p>The ${what} is normally distributed: X ~ N(${U.fx(mu)}, ${U.fx(sd)}) ${unit}.</p><p>What is P(${U.fx(a)} &lt; X &lt; ${U.fx(b)})? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.002, show: f4(U, ans), pic: { type: 'normal', mu, sd, lo: a, hi: b },
        hint: 'Standardize both ends.', hint2: `z = ${za.toFixed(2)} and ${zb.toFixed(2)}. ${za < 0 && zb > 0 ? 'Opposite sides of the mean: add the two areas.' : 'Same side of the mean: subtract the smaller area from the larger.'}`,
        errs: [{ v: area0(U, za) + area0(U, zb), msg: 'Both ends are on the same side of the mean: subtract the areas, do not add.' }, { v: Math.abs(area0(U, zb) - area0(U, za)), msg: 'The ends are on opposite sides of the mean: add the two areas.' }],
        steps: [`z = ${za.toFixed(2)} and ${zb.toFixed(2)}.`, `Areas from 0: ${f4(U, area0(U, za))} and ${f4(U, area0(U, zb))}.`, `${za < 0 && zb > 0 ? 'Add' : 'Subtract'}: ${f4(U, ans)}.`] });
    }
  });

  skill('n2-pct', {
    title: 'Normal percentiles', section: '6.2',
    explain: `<p>To find the value at a given percentile, find the z whose area matches, then compute x = μ + zσ. For the 25th percentile of X ~ N(2, 0.5): the area below is 0.25, so the area between z and 0 is 0.25 and z ≈ −0.675; x = 2 + (−0.675)(0.5) ≈ 1.66.</p><p>For the middle 20% of X ~ N(5.85, 0.24): 10% lies on each side of the mean, so z = ±0.25 and the limits are 5.85 ± 0.25(0.24), from 5.79 to 5.91.</p>`,
    chart: 'ztable',
    gen(U) {
      const { what, unit, mu, sd } = pickN(U);
      if (Math.random() < 0.6) {
        const p = U.pick([5, 10, 15, 20, 25, 30, 40, 60, 70, 75, 80, 85, 90, 95]), z = U.st.normInv(p / 100), x = mu + z * sd;
        return U.num({ q: `<p>The ${what} is normally distributed: X ~ N(${U.fx(mu)}, ${U.fx(sd)}) ${unit}.</p><p>What is the ${U.ord(p)} percentile? Two decimal places.</p>`, ans: x, fmt: 'num', pic: { type: 'normal', mu, sd, hi: x, dp: 2, cap: `X ~ N(${mu}, ${sd}). The ${U.ord(p)} percentile leaves ${p}% of the area to its left: z = ${z.toFixed(2)}.` }, tol: 0.006 * sd + 0.006, show: U.fx(x, 2),
          hint: `Find z with ${p}% of the area below it, then x = μ + zσ.`, hint2: `Area between 0 and z: ${f4(U, Math.abs(p / 100 - 0.5))}; z ≈ ${z.toFixed(3)}.`,
          errs: [{ v: mu - z * sd, msg: p < 50 ? 'Below the 50th percentile, z is negative.' : 'Above the 50th percentile, z is positive.' }, { v: mu + (p / 100) * sd, msg: 'Convert the percentile to a z-score first.' }],
          steps: [`Area between 0 and z = |${p / 100} − 0.5| = ${f4(U, Math.abs(p / 100 - 0.5))}, so z ≈ ${z.toFixed(3)}.`, `x = ${U.fx(mu)} + (${z.toFixed(3)})(${U.fx(sd)}).`, `x ≈ ${U.fx(x, 2)} ${unit}.`] });
      }
      const mid = U.pick([20, 40, 50, 60, 80, 90]), z = U.st.normInv(0.5 + mid / 200), up = Math.random() < 0.5, x = mu + (up ? z : -z) * sd;
      return U.num({ q: `<p>The ${what} is normally distributed: X ~ N(${U.fx(mu)}, ${U.fx(sd)}) ${unit}.</p><p>The middle ${mid}% of values lie between two limits. What is the ${up ? 'upper' : 'lower'} limit? Two decimal places.</p>`, ans: x, fmt: 'num', pic: { type: 'normal', mu, sd, lo: mu - z * sd, hi: mu + z * sd, dp: 2, cap: `X ~ N(${mu}, ${sd}). The middle ${mid}% lies between z = ±${z.toFixed(2)}.` }, tol: 0.006 * sd + 0.006, show: U.fx(x, 2),
        hint: `The middle ${mid}% leaves ${mid / 2}% on each side of the mean.`, hint2: `Area between 0 and z = ${f4(U, mid / 200)}; z ≈ ±${z.toFixed(3)}.`,
        errs: [{ v: mu + (up ? -z : z) * sd, msg: `That is the ${up ? 'lower' : 'upper'} limit.` }, { v: mu + (up ? 1 : -1) * U.st.normInv(0.5 + mid / 100) * sd, msg: `Split the ${mid}% in half: ${mid / 2}% on each side of the mean.` }],
        steps: [`${mid / 2}% on each side: area between 0 and z = ${f4(U, mid / 200)}, so z ≈ ±${z.toFixed(3)}.`, `x = ${U.fx(mu)} ${up ? '+' : '−'} ${z.toFixed(3)}(${U.fx(sd)}).`, `≈ ${U.fx(x, 2)} ${unit}.`] });
    }
  });

  /* ================= 6.3 ================= */
  skill('n3-binorm', {
    title: 'Estimating the binomial with the normal', section: '6.3',
    explain: `<p>A binomial distribution can be estimated with a normal distribution when <b>both np and n(1 − p) are greater than five</b> (a rule of thumb). Use μ = np and σ = √(npq), then standardize: z = (x − μ)/σ.</p><p>If 10% of births have a trait and a kennel has 100 births, np = 10 and n(1 − p) = 90, both above five. μ = 10 and σ = √(100 × 0.1 × 0.9) = 3. For more than 16: z = (16 − 10)/3 = 2, and P(X &gt; 16) ≈ P(Z &gt; 2) = 0.5 − 0.4772 = 0.0228.</p>`,
    chart: 'ztable',
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const n = U.R(10, 200), p = U.pick([0.01, 0.02, 0.03, 0.05, 0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 0.95]), np = n * p, nq = n * (1 - p), okv = np > 5 && nq > 5;
        const ok = okv ? 'Yes: np and n(1 − p) are both greater than five' : `No: ${np <= 5 ? 'np' : 'n(1 − p)'} is not greater than five`;
        const bad = [okv ? `No: ${np < nq ? 'np' : 'n(1 − p)'} is not greater than five` : 'Yes: np and n(1 − p) are both greater than five', 'Yes: n is greater than 30', 'No: the binomial can never be estimated with the normal'];
        if (Math.abs(np - 5) < 0.01 || Math.abs(nq - 5) < 0.01) return this.gen(U);
        const why = {}; bad.forEach(b => { why[b] = `np = ${U.fx(np, 2)} and n(1 − p) = ${U.fx(nq, 2)}; both must be greater than five.`; });
        return U.mc({ q: `<p>A binomial experiment has n = ${n} and p = ${p}.</p><p>Can it be estimated with a normal distribution?</p>`, ok, bad, why, hint: 'Check np and n(1 − p).', hint2: 'Both must be greater than five.',
          steps: [`np = ${n} × ${p} = ${U.fx(np, 2)}.`, `n(1 − p) = ${U.fx(nq, 2)}.`, okv ? 'Both exceed five, so the normal estimate is reasonable.' : 'Not both exceed five, so do not use the normal estimate.'] });
      }
      const n = U.R(40, 400), p = U.R(10, 60) / 100, mu = n * p, sd = Math.sqrt(n * p * (1 - p));
      if (k === 1) return U.num({ q: `<p>Each of ${n} customers redeems a voucher with probability ${U.fx(p, 2)}, independently.</p><p>For the normal estimate, what is σ? Two decimal places.</p>`, ans: sd, fmt: 'num', tol: 0.006, show: U.fx(sd, 2),
        hint: 'σ = √(npq).', hint2: `${n} × ${U.fx(p, 2)} × ${U.fx(1 - p, 2)}.`, errs: [{ v: sd * sd, msg: 'That is npq, the variance. Take the square root.' }, { v: mu, msg: 'That is the mean, np.' }],
        steps: [`μ = np = ${U.fx(mu, 2)}.`, `npq = ${U.fx(sd * sd, 4)}.`, `σ = √${U.fx(sd * sd, 4)} = ${U.fx(sd, 2)}.`] });
      const x = Math.round(mu + U.R(50, 220) / 100 * sd), z = r2((x - mu) / sd), ans = 1 - U.st.normCdf(z);
      return U.num({ q: `<p>Each of ${n} customers redeems a voucher with probability ${U.fx(p, 2)}, independently.</p><p>Using the normal estimate, what is the probability that more than ${x} redeem? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.002, show: f4(U, ans),
        hint: 'μ = np, σ = √(npq); then z = (x − μ)/σ.', hint2: `μ = ${U.fx(mu, 2)}, σ = ${U.fx(sd, 2)}, z = ${z.toFixed(2)}.`,
        errs: [{ v: U.st.normCdf(z), msg: 'That is the area below. "More than" is the area above.' }, { v: area0(U, z), msg: 'Subtract the table area from 0.5.' }],
        steps: [`μ = ${U.fx(mu, 2)}, σ = ${U.fx(sd, 2)}.`, `z = (${x} − ${U.fx(mu, 2)}) / ${U.fx(sd, 2)} = ${z.toFixed(2)}.`, `P(Z > ${z.toFixed(2)}) = 0.5 − ${f4(U, area0(U, z))} = ${f4(U, ans)}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
