/* Chapter 7: The Central Limit Theorem. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's statements and formulas; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch7', num: 7, title: 'The central limit theorem', bookTitle: 'The Central Limit Theorem', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('7.1', 'The CLT for sample means', '7-1-the-central-limit-theorem-for-sample-means');
  sec('7.2', 'Using the central limit theorem', '7-2-using-the-central-limit-theorem');
  sec('7.3', 'The CLT for proportions', '7-3-the-central-limit-theorem-for-proportions');
  sec('7.4', 'Finite population correction', '7-4-finite-population-correction-factor');
  const f4 = (U, x) => U.fx(x, 4);
  const r2 = x => Math.round(x * 100) / 100;
  const area0 = (U, z) => Math.max(0, U.st.normCdf(Math.abs(z)) - 0.5);
  const MC = [['order value', 'USD', 40, 120, 10, 40], ['delivery time', 'minutes', 25, 50, 6, 15], ['daily screen time of app users', 'minutes', 60, 200, 20, 60], ['basket size', 'items', 6, 20, 2, 6]];

  skill('c71-se', {
    title: 'Sampling distribution of the mean', section: '7.1',
    explain: `<p>The <b>central limit theorem</b>: whatever the shape of the population's distribution, the distribution of sample means is normal when the sample size is large enough, 30 observations or more.</p><p>The mean of the sample means is the population mean μ. Their standard deviation is σ/√n, sometimes called the <b>standard error of the mean</b>. A sample mean is standardized with z = (x̄ − μ)/(σ/√n).</p>`,
    gen(U) {
      const c = U.pick(MC), mu = U.R(c[2], c[3]), sd = U.R(c[4], c[5]), n = U.pick([25, 30, 36, 40, 49, 50, 64, 80, 100, 144]), se = sd / Math.sqrt(n), k = U.R(0, 3);
      const intro = `<p>The ${c[0]} has mean ${mu} and standard deviation ${sd} ${c[1]}. Samples of ${n} are taken.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is the standard error of the mean? Two decimal places.</p>', ans: se, fmt: 'num', tol: 0.006, show: U.fx(se, 2),
        hint: 'Standard error = σ/√n.', hint2: `√${n} = ${U.fx(Math.sqrt(n), 3)}.`, errs: [{ v: sd / n, msg: 'Divide by √n, not n.' }, { v: sd, msg: 'That is the population standard deviation. Divide by √n.' }],
        steps: ['σ/√n.', `${sd} / √${n} = ${sd} / ${U.fx(Math.sqrt(n), 3)}.`, `= ${U.fx(se, 2)} ${c[1]}.`] });
      if (k === 1) return U.num({ q: intro + '<p>What is the mean of the sampling distribution of x̄?</p>', ans: mu, fmt: 'num', tol: 0.001, show: String(mu),
        hint: 'The mean of the sample means equals the population mean.', hint2: 'It does not depend on n.', errs: [{ v: mu / Math.sqrt(n), msg: 'Only the standard deviation is divided by √n; the mean stays μ.' }],
        steps: ['E(x̄) = μ.', `μ = ${mu}.`, `So the sample means are centred on ${mu} ${c[1]}.`] });
      if (k === 2) { const xb = r2(mu + U.R(-25, 25) / 10 * se), z = (xb - mu) / se; if (Math.abs(z) < 0.1) return this.gen(U);
        return U.num({ q: intro + `<p>One sample has mean x̄ = ${xb}. What is its z-score? Two decimal places.</p>`, ans: z, fmt: 'num', tol: 0.011, show: U.fx(z, 2),
          hint: 'z = (x̄ − μ)/(σ/√n).', hint2: `σ/√n = ${U.fx(se, 3)}.`, errs: [{ v: (xb - mu) / sd, msg: 'For a sample mean, divide by the standard error σ/√n, not σ.' }],
          steps: [`σ/√n = ${U.fx(se, 3)}.`, `(${xb} − ${mu}) / ${U.fx(se, 3)}.`, `z = ${U.fx(z, 2)}.`] }); }
      const ok = 'Approximately normal, because n is 30 or more', bad = ['Skewed right, the same shape as the population', 'Approximately normal, but only if the population is normal', 'Uniform, because each sample is equally likely'], why = {};
      bad.forEach(b => { why[b] = 'By the central limit theorem, sample means are approximately normal for n of 30 or more, whatever the population\'s shape.'; });
      return U.mc({ q: `<p>Individual ${c[0]}s are strongly skewed to the right. An analyst takes many samples of ${Math.max(n, 30)} and records each sample mean.</p><p>What shape will the distribution of the sample means have?</p>`, ok, bad, why,
        hint: 'What does the central limit theorem say about sample means?', hint2: 'It holds regardless of the population\'s shape, for large enough n.',
        steps: ['The CLT applies regardless of the population\'s distribution.', 'Large enough means 30 or more observations.', 'So the sample means are approximately normal.'] });
    }
  });

  skill('c72-prob', {
    title: 'Probabilities for a sample mean', section: '7.2',
    explain: `<p>The sample means tend to be normally distributed, with mean μ and standard deviation σ/√n; these two numbers are what you need to calculate probabilities for x̄. Put them into the standardizing formula from section 7.1, z = (x̄ − μ)/(σ/√n), and use the standard normal table as in Chapter 6.</p><p>As the sample size increases, σ/√n gets smaller, so the sampling distribution of the means gets narrower around μ.</p>`,
    chart: 'ztable',
    gen(U) {
      const c = U.pick(MC), mu = U.R(c[2], c[3]), sd = U.R(c[4], c[5]), n = U.pick([30, 36, 40, 49, 50, 64, 81, 100]), se = sd / Math.sqrt(n), k = U.R(0, 2);
      if (k === 2) {
        const n2 = n * 4, ok = 'It gets narrower: σ/√n gets smaller', bad = ['It gets wider: σ/√n gets larger', 'It stays the same: σ/√n does not depend on n', 'It moves to a higher mean'], why = {};
        bad.forEach(b => { why[b] = `σ/√n falls from ${U.fx(se, 2)} to ${U.fx(sd / Math.sqrt(n2), 2)}; the mean stays μ = ${mu}.`; });
        return U.mc({ q: `<p>The ${c[0]} has mean ${mu} and standard deviation ${sd} ${c[1]}. The sample size is raised from ${n} to ${n2}.</p><p>What happens to the sampling distribution of the sample mean?</p>`, ok, bad, why,
          hint: 'Compare σ/√n for the two sample sizes.', hint2: `σ/√${n} = ${U.fx(se, 2)}; σ/√${n2} = ${U.fx(sd / Math.sqrt(n2), 2)}.`, steps: [`σ/√${n} = ${U.fx(se, 2)}.`, `σ/√${n2} = ${U.fx(sd / Math.sqrt(n2), 2)}.`, 'A larger n gives a smaller σ/√n: the distribution gets narrower around μ.'] });
      }
      const gt = k === 0, xb = r2(mu + (gt ? 1 : -1) * U.R(5, 25) / 10 * se), z = r2((xb - mu) / se), ans = gt ? 1 - U.st.normCdf(z) : U.st.normCdf(z);
      return U.num({ q: `<p>The ${c[0]} has mean ${mu} and standard deviation ${sd} ${c[1]}. A random sample of ${n} is taken.</p><p>What is the probability that the sample mean is ${gt ? 'more' : 'less'} than ${xb}? Four decimal places.</p>`, ans, fmt: 'dec', pic: { type: 'normal', mu, sd: se, lo: gt ? xb : null, hi: gt ? null : xb, xv: 'x̄', dp: 2 }, tol: 0.002, show: f4(U, ans),
        hint: 'z = (x̄ − μ)/(σ/√n), then use the table.', hint2: `σ/√n = ${U.fx(se, 3)}; z = ${z.toFixed(2)}.`,
        errs: [{ v: gt ? 1 - U.st.normCdf((xb - mu) / sd) : U.st.normCdf((xb - mu) / sd), msg: 'For a sample mean, divide by σ/√n, not σ.' }, { v: 1 - ans, msg: 'That is the other tail.' }],
        steps: [`σ/√n = ${sd}/√${n} = ${U.fx(se, 3)}.`, `z = (${xb} − ${mu}) / ${U.fx(se, 3)} = ${z.toFixed(2)}; table area ${f4(U, area0(U, z))}.`, `P = 0.5 − ${f4(U, area0(U, z))} = ${f4(U, ans)}.`] });
    }
  });

  skill('c73-prop', {
    title: 'Sampling distribution of a proportion', section: '7.3',
    explain: `<p>For a sample of size n with x successes, the sample proportion is p′ = x/n. By the central limit theorem p′ is normally distributed, with mean equal to the population proportion p and standard deviation σ<sub>p′</sub> = √(p(1 − p)/n).</p><p>As n increases, σ<sub>p′</sub> decreases, so the sampling distribution gets narrower. Probabilities for p′ are found by standardizing in the same way, z = (p′ − p)/σ<sub>p′</sub>, as the book does for tests of a proportion in section 9.4.</p>`,
    chart: 'ztable',
    gen(U) {
      const p = U.R(10, 70) / 100, n = U.pick([50, 100, 150, 200, 250, 400, 500]), s = Math.sqrt(p * (1 - p) / n), k = U.R(0, 2);
      const intro = `<p>${Math.round(p * 100)}% of a company's customers use the mobile app. A random sample of ${n} customers is taken.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is the standard deviation of the sample proportion? Four decimal places.</p>', ans: s, fmt: 'num', tol: 0.0006, show: f4(U, s),
        hint: 'σp′ = √(p(1 − p)/n).', hint2: `p(1 − p) = ${U.fx(p * (1 - p), 4)}.`, errs: [{ v: p * (1 - p) / n, msg: 'Take the square root.' }, { v: Math.sqrt(p * (1 - p)), msg: `Divide by n = ${n} inside the square root.` }],
        steps: [`p(1 − p) = ${U.fx(p * (1 - p), 4)}.`, `÷ ${n} = ${U.fx(p * (1 - p) / n, 6)}.`, `√ = ${f4(U, s)}.`] });
      if (k === 1) return U.num({ q: intro + '<p>What is the mean of the sampling distribution of p′?</p>', ans: p, fmt: 'dec', tol: 0.0005, show: U.fx(p, 2),
        hint: 'E(p′) = p.', hint2: 'The mean of the sample proportions is the population proportion.', errs: n === 100 ? [] : [{ v: p * n, msg: 'That is the expected count np. The mean of p′ is p.' }],
        steps: ['E(p′) = p.', `p = ${U.fx(p, 2)}.`, `So the sample proportions centre on ${U.fx(p, 2)}.`] });
      const gt = Math.random() < 0.5, pp = Math.round((p + (gt ? 1 : -1) * U.R(5, 22) / 10 * s) * 1000) / 1000, z = r2((pp - p) / s), ans = gt ? 1 - U.st.normCdf(z) : U.st.normCdf(z);
      if (pp <= 0 || pp >= 1) return this.gen(U);
      return U.num({ q: intro + `<p>What is the probability that the sample proportion is ${gt ? 'more' : 'less'} than ${pp}? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.002, show: f4(U, ans),
        hint: 'z = (p′ − p)/√(p(1 − p)/n).', hint2: `σp′ = ${f4(U, s)}; z = ${z.toFixed(2)}.`, errs: [{ v: 1 - ans, msg: 'That is the other tail.' }, { v: area0(U, z), msg: 'Combine the table area with 0.5.' }],
        steps: [`σp′ = ${f4(U, s)}.`, `z = (${pp} − ${U.fx(p, 2)}) / ${f4(U, s)} = ${z.toFixed(2)}.`, `P = ${f4(U, ans)}.`] });
    }
  });

  skill('c74-fpc', {
    title: 'Finite population correction factor', section: '7.4',
    explain: `<p>When more than 5% of the population is sampled (n/N &gt; 0.05) and the population size N is known, multiply the standard error by the <b>finite population correction factor</b> √((N − n)/(N − 1)).</p><p>For means: (σ/√n) × √((N − n)/(N − 1)). For proportions: √(p(1 − p)/n) × √((N − n)/(N − 1)).</p><p>The book's Example 7.1 applies it with N = 4,000 and n = 225, giving Z ≈ 2.978 and a probability of 0.997.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const N = U.R(5, 80) * 100, n = U.pick([20, 30, 50, 100, 150, 200, 300, 500]), r = n / N, ok = r > 0.05 ? 'Yes: more than 5% of the population is sampled' : 'No: 5% or less of the population is sampled';
        if (n >= N || Math.abs(r - 0.05) < 0.003) return this.gen(U);
        const bad = [r > 0.05 ? 'No: 5% or less of the population is sampled' : 'Yes: more than 5% of the population is sampled', 'Yes: it is always needed when N is known', 'No: it is only for proportions'], why = {};
        bad.forEach(b => { why[b] = `n/N = ${n}/${N} = ${U.fx(r, 3)}. Use the correction when this is more than 0.05 and N is known.`; });
        return U.mc({ q: `<p>An auditor samples ${n} invoices from a known total of ${U.fx(N)}.</p><p>Should the finite population correction factor be used?</p>`, ok, bad, why, hint: 'Compare n/N with 0.05.', hint2: `${n}/${U.fx(N)} = ${U.fx(r, 3)}.`,
          steps: [`n/N = ${U.fx(r, 3)}.`, 'Use the correction when n/N > 0.05 and N is known.', ok + '.'] });
      }
      const N = U.R(5, 40) * 100, n = U.R(Math.ceil(N * 0.06), Math.floor(N * 0.3)), f = Math.sqrt((N - n) / (N - 1));
      if (k === 1) return U.num({ q: `<p>A sample of ${n} is drawn from a population of ${U.fx(N)}.</p><p>What is the finite population correction factor? Four decimal places.</p>`, ans: f, fmt: 'num', tol: 0.0006, show: f4(U, f),
        hint: '√((N − n)/(N − 1)).', hint2: `(${U.fx(N)} − ${n}) / (${U.fx(N)} − 1).`, errs: [{ v: (N - n) / (N - 1), msg: 'Take the square root.' }, { v: Math.sqrt(n / N), msg: 'Use (N − n)/(N − 1) inside the square root.' }],
        steps: [`N − n = ${U.fx(N - n)}; N − 1 = ${U.fx(N - 1)}.`, `${U.fx(N - n)} / ${U.fx(N - 1)} = ${U.fx((N - n) / (N - 1), 5)}.`, `√ = ${f4(U, f)}.`] });
      const sd = U.R(5, 40), se = sd / Math.sqrt(n) * f;
      return U.num({ q: `<p>A sample of ${n} is drawn from ${U.fx(N)} employees; overtime hours have σ = ${sd}.</p><p>What is the corrected standard error of the mean? Four decimal places.</p>`, ans: se, fmt: 'num', tol: 0.0006, show: f4(U, se),
        hint: '(σ/√n) × √((N − n)/(N − 1)).', hint2: `σ/√n = ${f4(U, sd / Math.sqrt(n))}; factor = ${f4(U, f)}.`, errs: [{ v: sd / Math.sqrt(n), msg: `n/N = ${U.fx(n / N, 3)} > 0.05, so apply the correction factor.` }],
        steps: [`σ/√n = ${sd}/√${n} = ${f4(U, sd / Math.sqrt(n))}.`, `Factor = ${f4(U, f)}.`, `Corrected = ${f4(U, se)}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
