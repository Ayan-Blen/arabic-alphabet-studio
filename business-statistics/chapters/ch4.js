/* Chapter 4: Discrete Random Variables. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's definitions and formulas; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch4', num: 4, title: 'Discrete random variables', bookTitle: 'Discrete Random Variables', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('4', 'Introduction: random variables', '4-introduction');
  sec('4.1', 'Hypergeometric distribution', '4-1-hypergeometric-distribution');
  sec('4.2', 'Binomial distribution', '4-2-binomial-distribution');
  sec('4.3', 'Geometric distribution', '4-3-geometric-distribution');
  sec('4.4', 'Poisson distribution', '4-4-poisson-distribution');

  const f4 = (U, x) => U.fx(x, 4);
  const tbl = (U, head, rows) => `<div class="m-scroll"><table class="m-table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* shared: which distribution fits? */
  const DN = ['Hypergeometric', 'Binomial', 'Geometric', 'Poisson'];
  const DS = {
    Hypergeometric: ['An auditor picks 8 invoices without replacement from a batch of 60, of which 12 have errors, and counts the invoices with errors.', 'A manager picks 5 of the 20 staff, without replacement, for a pilot; 7 of the 20 work remotely. X = the number of remote workers picked.'],
    Binomial: ['Each of 15 independent customers accepts an upgrade offer with probability 0.3. X = the number who accept.', 'A courier makes 20 deliveries; each is late with probability 0.1, independently. X = the number of late deliveries.'],
    Geometric: ['A sales rep calls leads one after another until the first one agrees to a meeting; each agrees with probability 0.15. X = the call on which the first meeting is booked.', 'A machine produces items until the first defective one; each item is defective with probability 0.02. X = the number of items made up to and including the first defect.'],
    Poisson: ['A support desk receives on average 6 calls per hour. X = the number of calls in the next hour.', 'A website records on average 2.4 failed logins per minute. X = the number of failed logins in a given minute.']
  };
  const DW = {
    Hypergeometric: 'Two groups, a fixed sample drawn without replacement, X counts one group: hypergeometric.',
    Binomial: 'A fixed number of independent trials with the same p, X counts successes: binomial.',
    Geometric: 'Independent trials repeated until the first success, X is the trial of the first success: geometric.',
    Poisson: 'A count of events in a fixed interval at a known average rate: Poisson.'
  };
  const which = (U, t) => { const why = {}; DN.filter(x => x !== t).forEach(x => { why[x] = DW[t]; }); return U.mc({ q: `<p>${U.esc(U.pick(DS[t]))}</p><p>Which distribution fits X?</p>`, ok: t, bad: DN.filter(x => x !== t), why, hint: 'Is the sample drawn without replacement? Is the number of trials fixed? Do you stop at the first success? Is it a count over an interval?', hint2: 'Without replacement → hypergeometric; fixed n, independent → binomial; until first success → geometric; rate per interval → Poisson.', steps: ['Check how the data arise.', DW[t], `So: ${t.toLowerCase()}.`] }); };

  /* ================= intro ================= */
  skill('r0-pdf', {
    title: 'Random variables and probability distributions', section: '4',
    explain: `<p>A <b>random variable</b> describes the outcomes of a statistical experiment in words. A capital letter such as X denotes the random variable; a lower-case letter such as x denotes one of its values. For X = the number of heads in three fair coin tosses, x = 0, 1, 2, 3.</p><p>A <b>discrete</b> random variable takes only values you can count, such as whole numbers. A <b>probability distribution function</b> has two properties: each probability is between zero and one, inclusive, and the probabilities add up to one.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) {
        const n = U.R(4, 6), ps = Array.from({ length: n }, () => U.R(3, 30)), miss = U.R(0, n - 1), tot = ps.reduce((a, b) => a + b, 0) - ps[miss];
        if (tot >= 95) return this.gen(U);
        const ans = (100 - tot) / 100, rows = ps.map((p, i) => [i, i === miss ? '?' : U.fx(p / 100, 2)]);
        return U.num({ q: '<p>X = the number of returns a store handles in an hour. Its probability distribution function:</p>', table: tbl(U, ['x', 'P(x)'], rows) + `<p>What is P(X = ${miss})?</p>`, ans, fmt: 'dec', tol: 0.0005, show: U.fx(ans, 2),
          hint: 'The probabilities in a distribution add up to one.', hint2: `The known probabilities add up to ${U.fx(tot / 100, 2)}.`,
          errs: [{ v: tot / 100, msg: 'That is the sum of the known probabilities. The missing one is what makes the total equal one.' }],
          steps: [`Known probabilities add up to ${U.fx(tot / 100, 2)}.`, 'All probabilities must add up to one.', `P(X = ${miss}) = 1 − ${U.fx(tot / 100, 2)} = ${U.fx(ans, 2)}.`] });
      }
      if (k === 1) {
        const good = [0.2, 0.35, 0.3, 0.15], bad1 = [0.3, 0.4, 0.2, 0.2], bad2 = [0.5, -0.1, 0.4, 0.2], bad3 = [0.1, 0.2, 0.3, 0.2];
        const opts = [[good, 'ok'], [bad1, 'They add up to 1.1, not one.'], [bad2, 'A probability cannot be negative.'], [bad3, 'They add up to 0.8, not one.']].map(([p, w]) => [`P(0) = ${p[0]}, P(1) = ${p[1]}, P(2) = ${p[2]}, P(3) = ${p[3]}`, w]);
        const why = {}; opts.slice(1).forEach(([t, w]) => { why[t] = w; });
        return U.mc({ q: '<p>Which of these is a valid probability distribution function for X = 0, 1, 2, 3?</p>', ok: opts[0][0], bad: opts.slice(1).map(x => x[0]), why,
          hint: 'Check both properties.', hint2: 'Each probability between 0 and 1, and all of them adding up to one.',
          steps: ['Each probability must be between zero and one, inclusive.', 'The probabilities must add up to one.', 'Only 0.2, 0.35, 0.3, 0.15 meets both.'] });
      }
      const Q = U.pick([['In "P(X = 3)", what does X stand for?', 'The random variable', ['One particular value of the random variable', 'The probability', 'The sample size']], ['In "P(X = x)", what does the lower-case x stand for?', 'A value of the random variable', ['The random variable itself', 'The mean', 'The number of trials']], ['Which of these is a discrete random variable?', 'The number of complaints received in a day', ['The time taken to answer a call', 'The weight of a parcel', 'The distance of a trip']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1].toLowerCase()}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'Capital X is the random variable; lower-case x is one of its values.', hint2: 'Discrete means values you can count.', steps: ['A capital letter denotes the random variable; a lower-case letter one of its values.', 'Discrete random variables take values you can count.', `So: ${Q[1].toLowerCase()}.`] });
    }
  });

  skill('r0-comb', {
    title: 'Combinations', section: '4',
    explain: `<p>The <b>combinatorial formula</b> counts the ways to choose x items from n, without regard to order: <sub>n</sub>C<sub>x</sub> = n! / (x!(n − x)!). For example, <sub>4</sub>C<sub>2</sub> = 4! / (2! 2!) = 6. The same formula counts, for example, the number of 5-card hands from a 52-card deck. The book applies it to the hypergeometric distribution (section 4.1), and it also appears in the binomial formula (section 4.2).</p>`,
    gen(U) {
      const n = U.R(4, 12), x = U.R(1, Math.min(n - 1, 5)), c = U.st.comb(n, x), fact = m => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
      const ctx = U.pick([`A manager chooses ${x} of ${n} stores for a pilot`, `A committee of ${x} is chosen from ${n} employees`, `${x} of ${n} candidate suppliers are shortlisted`]);
      return U.num({ q: `<p>${ctx}. How many different groups are possible?</p>`, ans: c, fmt: 'count', tol: 0, show: U.fx(c),
        hint: `Use nCx = n! / (x!(n − x)!) with n = ${n}, x = ${x}.`, hint2: `${n}! / (${x}! × ${n - x}!).`,
        errs: [{ v: fact(n) / fact(n - x), msg: 'That counts ordered arrangements. Divide by x! as well, since order does not matter.' }, { v: n * x, msg: 'Use the combinatorial formula, not n × x.' }],
        steps: [`n = ${n}, x = ${x}.`, `${n}! / (${x}! × ${n - x}!).`, `= ${U.fx(c)}.`] });
    }
  });

  /* ================= 4.1 ================= */
  skill('r1-hyper', {
    title: 'Hypergeometric distribution', section: '4.1',
    explain: `<p>A <b>hypergeometric</b> experiment has three features: the population splits into exactly two groups, and X counts the items from the group of interest; the sample is drawn without replacement, so the chance of success changes from draw to draw; and X is discrete.</p><p>With N = population size, A = number in the group of interest, n = sample size and x = number from the group of interest in the sample:</p><p>h(x) = [<sub>A</sub>C<sub>x</sub> × <sub>N−A</sub>C<sub>n−x</sub>] / <sub>N</sub>C<sub>n</sub></p><p>For a candy dish of 30 jelly beans and 20 gumdrops, picking 10, the probability of exactly 5 gumdrops is about 0.215.</p>`,
    gen(U) {
      if (Math.random() < 0.25) return which(U, 'Hypergeometric');
      const N = U.R(15, 40), A = U.R(4, Math.floor(N / 2)), n = U.R(3, Math.min(8, N - A)), x = U.R(1, Math.min(A, n - 1)), C = U.st.comb, h = C(A, x) * C(N - A, n - x) / C(N, n);
      if (h < 0.002) return this.gen(U);
      const ctx = U.pick([['crates', 'damaged'], ['invoices', 'with errors'], ['applications', 'incomplete'], ['devices', 'faulty']]);
      return U.num({ q: `<p>A batch of ${N} ${ctx[0]} contains ${A} ${ctx[1]}. An inspector picks ${n} at random, without replacement.</p><p>What is the probability that exactly ${x} of them are ${ctx[1]}? Four decimal places.</p>`, ans: h, fmt: 'dec', tol: 0.0005, show: f4(U, h),
        hint: 'h(x) = [ACx × (N−A)C(n−x)] / NCn.', hint2: `N = ${N}, A = ${A}, n = ${n}, x = ${x}.`,
        errs: [{ v: U.st.binomPmf(n, A / N, x), msg: 'That treats the draws as independent (binomial). Without replacement, use the hypergeometric formula.' }, { v: C(A, x) / C(N, n), msg: `Multiply by ${N - A}C${n - x} for the other group too.` }],
        steps: [`N = ${N}, A = ${A}, n = ${n}, x = ${x}.`, `${A}C${x} = ${C(A, x)}; ${N - A}C${n - x} = ${U.fx(C(N - A, n - x))}; ${N}C${n} = ${U.fx(C(N, n))}.`, `h(${x}) = ${C(A, x)} × ${U.fx(C(N - A, n - x))} / ${U.fx(C(N, n))} = ${f4(U, h)}.`] });
    }
  });

  /* ================= 4.2 ================= */
  const BC = [['customers', 'accepts the upgrade offer', 'accept the upgrade offer'], ['deliveries', 'is late', 'are late'], ['calls', 'ends in a sale', 'end in a sale'], ['applicants', 'passes the screening test', 'pass the screening test']];
  skill('r2-binom', {
    title: 'Binomial probabilities', section: '4.2',
    explain: `<p>A <b>binomial</b> experiment has a fixed number of trials n; X, the number of successes, is discrete; each trial has two outcomes, success with probability p and failure with probability q = 1 − p; and the n trials are independent and repeated under identical conditions. A trial with these properties and n = 1 is a <b>Bernoulli trial</b>.</p><p>b(x) = <sub>n</sub>C<sub>x</sub> p<sup>x</sup> q<sup>n−x</sup>.</p><p>"At least" means ≥, "greater than" means &gt;, and "less than" means &lt;. For an altered coin with p = 0.25 tossed 5 times: P(x &gt; 3) = P(4) + P(5) = 0.0146 + 0.0007 = 0.0153.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) return which(U, 'Binomial');
      const n = U.R(5, 12), p = U.R(1, 9) / 10, [who, ev, evp] = U.pick(BC), B = (x) => U.st.binomPmf(n, p, x);
      const intro = `<p>Each of ${n} ${who} independently ${ev} with probability ${p}.</p>`;
      if (k === 1) {
        const x = U.R(1, n - 1), ans = B(x);
        if (ans < 0.001) return this.gen(U);
        return U.num({ q: intro + `<p>What is the probability that exactly ${x} of them ${evp}? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
          hint: 'b(x) = nCx p^x q^(n−x).', hint2: `n = ${n}, x = ${x}, p = ${p}, q = ${U.fx(1 - p, 1)}.`,
          errs: [{ v: Math.pow(p, x) * Math.pow(1 - p, n - x), msg: `Multiply by ${n}C${x} = ${U.st.comb(n, x)} for the number of ways to arrange the successes.` }, { v: U.st.binomCdf(n, p, x), msg: `That is P(X ≤ ${x}). The question asks for exactly ${x}.` }],
          steps: [`${n}C${x} = ${U.st.comb(n, x)}.`, `${U.st.comb(n, x)} × ${p}^${x} × ${U.fx(1 - p, 1)}^${n - x}.`, `= ${f4(U, ans)}.`] });
      }
      const atl = k === 2, x = atl ? U.R(n - 3, n - 1) : U.R(1, 3);
      const ans = atl ? 1 - U.st.binomCdf(n, p, x - 1) : U.st.binomCdf(n, p, x - 1), terms = atl ? Array.from({ length: n - x + 1 }, (_, i) => x + i) : Array.from({ length: x }, (_, i) => i);
      if (ans < 0.001 || ans > 0.999) return this.gen(U);
      return U.num({ q: intro + `<p>What is the probability that ${atl ? 'at least' : 'fewer than'} ${x} of them do? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
        hint: atl ? `"At least ${x}" means x ≥ ${x}.` : `"Fewer than ${x}" means x < ${x}.`, hint2: `Add b(x) for x = ${terms.join(', ')}.`,
        errs: [{ v: atl ? 1 - U.st.binomCdf(n, p, x) : U.st.binomCdf(n, p, x), msg: atl ? `"At least ${x}" includes ${x} itself.` : `"Fewer than ${x}" does not include ${x}.` }],
        steps: [`${atl ? 'At least' : 'Fewer than'} ${x}: x = ${terms.join(', ')}.`, terms.map(t => `b(${t}) = ${f4(U, B(t))}`).join('; ') + '.', `Sum = ${f4(U, ans)}.`] });
    }
  });

  skill('r2-binstats', {
    title: 'Binomial mean and standard deviation', section: '4.2',
    explain: `<p>For a binomial random variable with n trials and probability of success p (q = 1 − p): the mean is μ = np, the variance is σ² = npq, and the standard deviation is σ = √(npq). For the altered coin with p = 0.25 tossed 5 times, μ = 5 × 0.25 = 1.25.</p>`,
    gen(U) {
      const n = U.R(10, 200), p = U.R(5, 95) / 100, q = 1 - p, k = U.R(0, 2), [who, ev] = U.pick(BC);
      const intro = `<p>Each of ${n} ${who} independently ${ev} with probability ${U.fx(p, 2)}.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is the mean number of successes?</p>', ans: n * p, fmt: 'num', tol: 0.006, show: U.fx(n * p, 2),
        hint: 'μ = np.', hint2: `${n} × ${U.fx(p, 2)}.`, errs: [{ v: n * q, msg: 'That is the mean number of failures. Use p, not q.' }],
        steps: ['μ = np.', `${n} × ${U.fx(p, 2)}.`, `= ${U.fx(n * p, 2)}.`] });
      if (k === 1) return U.num({ q: intro + '<p>What is the standard deviation of the number of successes? Two decimal places.</p>', ans: Math.sqrt(n * p * q), fmt: 'num', tol: 0.006, show: U.fx(Math.sqrt(n * p * q), 2),
        hint: 'σ = √(npq).', hint2: `npq = ${n} × ${U.fx(p, 2)} × ${U.fx(q, 2)}.`, errs: [{ v: n * p * q, msg: 'That is the variance. Take its square root.' }, { v: Math.sqrt(n * p), msg: 'Multiply by q as well: σ = √(npq).' }],
        steps: [`npq = ${U.fx(n * p * q, 4)}.`, 'Take the square root.', `σ = ${U.fx(Math.sqrt(n * p * q), 2)}.`] });
      return U.num({ q: intro + '<p>What is the variance of the number of successes? Two decimal places.</p>', ans: n * p * q, fmt: 'num', tol: 0.006, show: U.fx(n * p * q, 2),
        hint: 'σ² = npq.', hint2: `${n} × ${U.fx(p, 2)} × ${U.fx(q, 2)}.`, errs: [{ v: Math.sqrt(n * p * q), msg: 'That is the standard deviation. The variance is npq.' }, { v: n * p, msg: 'That is the mean. Multiply by q too.' }],
        steps: ['σ² = npq.', `${n} × ${U.fx(p, 2)} × ${U.fx(q, 2)}.`, `= ${U.fx(n * p * q, 2)}.`] });
    }
  });

  /* ================= 4.3 ================= */
  skill('r3-geom', {
    title: 'Geometric distribution', section: '4.3',
    explain: `<p>A <b>geometric</b> experiment repeats independent trials until the first success, then stops. The probability of success p (and of failure q = 1 − p) is the same on every trial. Notation: X ~ G(p).</p><p><b>Case I</b>: X = the number of trials until the first success, including the successful trial (x = 1, 2, 3, …). P(X = x) = (1 − p)<sup>x−1</sup> p, μ = 1/p, σ = √((1/p)(1/p − 1)).</p><p><b>Case II</b>: X = the number of failures before the first success (x = 0, 1, 2, …). P(X = x) = (1 − p)<sup>x</sup> p, μ = (1 − p)/p, σ² = (1 − p)/p².</p><p class="m-caption">Note: the book's printed Case II standard deviation formula reads √((1 − p)/p), but its own worked examples (σ² = 2,450 at p = 0.02) use σ² = (1 − p)/p², which is what this course uses.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) return which(U, 'Geometric');
      const p = U.R(5, 40) / 100, q = 1 - p, ctx = U.pick([['a sales rep calls leads', 'agrees to a meeting'], ['an inspector checks parts', 'is faulty'], ['a recruiter screens CVs', 'is a match']]);
      if (k === 1) {
        const c1 = Math.random() < 0.5, x = c1 ? U.R(2, 7) : U.R(1, 6), ans = c1 ? Math.pow(q, x - 1) * p : Math.pow(q, x) * p;
        return U.num({ q: `<p>${U.esc(ctx[0].charAt(0).toUpperCase() + ctx[0].slice(1))} one after another; each one ${ctx[1]} with probability ${U.fx(p, 2)}, independently.</p><p>What is the probability that ${c1 ? `the first success happens on trial ${x}` : `there are exactly ${x} failures before the first success`}? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
          hint: c1 ? 'Case I: P(X = x) = (1 − p)^(x−1) p.' : 'Case II: P(X = x) = (1 − p)^x p.', hint2: c1 ? `${x - 1} failures, then a success.` : `${x} failures, then a success.`,
          errs: [{ v: c1 ? Math.pow(q, x) * p : Math.pow(q, x - 1) * p, msg: c1 ? `Trial ${x} is the success, so there are ${x - 1} failures before it.` : `${x} failures come before the success, so raise q to the power ${x}.` }, { v: Math.pow(p, x) * q, msg: 'Swap p and q: failures have probability q = 1 − p.' }],
          steps: [c1 ? `First success on trial ${x}: ${x - 1} failures, then a success.` : `${x} failures, then a success.`, `(${U.fx(q, 2)})^${c1 ? x - 1 : x} × ${U.fx(p, 2)}.`, `= ${f4(U, ans)}.`] });
      }
      const c1 = Math.random() < 0.5, sd = Math.random() < 0.4, mu = c1 ? 1 / p : q / p, sig = c1 ? Math.sqrt((1 / p) * (1 / p - 1)) : Math.sqrt(q / (p * p));
      return U.num({ q: `<p>Each trial succeeds with probability ${U.fx(p, 2)}, independently. X = ${c1 ? 'the number of trials until the first success, including it' : 'the number of failures before the first success'}.</p><p>What is the ${sd ? 'standard deviation' : 'mean'} of X? Two decimal places.</p>`, ans: sd ? sig : mu, fmt: 'num', tol: 0.006, show: U.fx(sd ? sig : mu, 2),
        hint: sd ? (c1 ? 'σ = √((1/p)(1/p − 1)).' : 'σ = √((1 − p)/p²).') : (c1 ? 'μ = 1/p.' : 'μ = (1 − p)/p.'), hint2: `p = ${U.fx(p, 2)}.`,
        errs: sd ? [{ v: sig * sig, msg: 'That is the variance. Take the square root.' }] : [{ v: c1 ? q / p : 1 / p, msg: c1 ? 'Counting trials including the success: μ = 1/p.' : 'Counting failures only: μ = (1 − p)/p.' }],
        steps: [c1 ? 'Case I: counting trials, including the success.' : 'Case II: counting failures before the success.', sd ? (c1 ? `σ = √((1/${U.fx(p, 2)})(1/${U.fx(p, 2)} − 1))` : `σ = √(${U.fx(q, 2)}/${U.fx(p, 2)}²)`) : (c1 ? `μ = 1/${U.fx(p, 2)}` : `μ = ${U.fx(q, 2)}/${U.fx(p, 2)}`), `= ${U.fx(sd ? sig : mu, 2)}.`] });
    }
  });

  /* ================= 4.4 ================= */
  skill('r4-pois', {
    title: 'Poisson distribution', section: '4.4',
    explain: `<p>A <b>Poisson</b> experiment gives the probability of a number of events occurring in a fixed interval of time or space, when the events happen at a known average rate and independently of the time since the last event. X = the number of occurrences in the interval. Notation: X ~ P(μ), where μ is the mean number of occurrences in the interval.</p><p>P(x) = μ<sup>x</sup> e<sup>−μ</sup> / x!, with e ≈ 2.718. The standard deviation is σ = √μ.</p><p><b>Rescale the mean to the interval you need.</b> 6 calls per 2 hours is (1/8)(6) = 0.75 calls per 15 minutes.</p><p>The binomial approaches the Poisson when n is large and p small, with μ = np. Rules of thumb include n &gt; 20 and p &lt; 0.05. For n = 500 and p = 0.01, μ = 5.</p>`,
    gen(U) {
      const k = U.R(0, 4);
      if (k === 0) return which(U, 'Poisson');
      if (k === 1) {
        const mu = U.R(5, 60) / 10, x = U.R(0, 6), ans = U.st.poisPmf(mu, x);
        if (ans < 0.002) return this.gen(U);
        return U.num({ q: `<p>A help desk receives on average ${U.fx(mu, 1)} tickets per hour.</p><p>What is the probability of exactly ${x} tickets in an hour? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
          hint: 'P(x) = μ^x e^(−μ) / x!.', hint2: `μ = ${U.fx(mu, 1)}, x = ${x}.`,
          errs: [{ v: U.st.poisCdf(mu, x), msg: `That is P(X ≤ ${x}). The question asks for exactly ${x}.` }, { v: Math.pow(mu, x) * Math.exp(-mu), msg: `Divide by ${x}! as well.` }],
          steps: [`μ = ${U.fx(mu, 1)}.`, `${U.fx(mu, 1)}^${x} × e^(−${U.fx(mu, 1)}) / ${x}!.`, `= ${f4(U, ans)}.`] });
      }
      if (k === 2) {
        const r = U.R(4, 24), per = U.pick([[60, 15, 'hour', '15 minutes'], [60, 20, 'hour', '20 minutes'], [120, 30, '2 hours', '30 minutes'], [24, 6, 'day', '6 hours']]), mu = r * per[1] / per[0];
        return U.num({ q: `<p>Orders arrive at an average rate of ${r} per ${per[2]}.</p><p>What is the mean number of orders in ${per[3]}?</p>`, ans: mu, fmt: 'num', tol: 0.006, show: U.fx(mu, 2),
          hint: 'Rescale the mean to the new interval.', hint2: `${per[3]} is ${U.fx(per[1] / per[0], 4)} of ${per[2]}.`,
          errs: [{ v: r * per[0] / per[1], msg: 'You scaled the wrong way: the shorter interval has the smaller mean.' }],
          steps: [`${per[3]} is ${per[1]}/${per[0]} of ${per[2]}.`, `${r} × ${per[1]}/${per[0]}.`, `μ = ${U.fx(mu, 2)}.`] });
      }
      if (k === 3) {
        const mu = U.R(5, 40) / 10, x = U.R(1, 3), ans = 1 - U.st.poisCdf(mu, x);
        return U.num({ q: `<p>A shop has on average ${U.fx(mu, 1)} walk-in customers per 10 minutes.</p><p>What is the probability of more than ${x} walk-ins in a 10-minute period? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
          hint: `More than ${x} = 1 − P(X ≤ ${x}).`, hint2: `P(X ≤ ${x}) = P(0) + … + P(${x}).`,
          errs: [{ v: 1 - U.st.poisCdf(mu, x - 1), msg: `"More than ${x}" does not include ${x}.` }, { v: U.st.poisCdf(mu, x), msg: `That is P(X ≤ ${x}). Subtract it from 1.` }],
          steps: [`P(X ≤ ${x}) = ${f4(U, U.st.poisCdf(mu, x))}.`, `1 − ${f4(U, U.st.poisCdf(mu, x))}.`, `= ${f4(U, ans)}.`] });
      }
      const n = U.R(10, 50) * 10, p = U.R(2, 40) / 1000, mu = n * p, x = U.R(0, 4), ans = U.st.poisPmf(mu, x);
      if (mu > 10 || ans < 0.002) return this.gen(U);
      return U.num({ q: `<p>A warehouse ships ${n} parcels; each is mis-routed with probability ${U.fx(p, 3)}, independently.</p><p>Use the Poisson approximation to find the probability that exactly ${x} are mis-routed. Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
        hint: 'Use μ = np in the Poisson formula.', hint2: `μ = ${n} × ${U.fx(p, 3)} = ${U.fx(mu, 2)}.`,
        errs: [{ v: U.st.poisPmf(p, x), msg: `The Poisson mean is μ = np = ${U.fx(mu, 2)}, not p.` }],
        steps: [`μ = np = ${n} × ${U.fx(p, 3)} = ${U.fx(mu, 2)}.`, `P(${x}) = ${U.fx(mu, 2)}^${x} e^(−${U.fx(mu, 2)}) / ${x}!.`, `≈ ${f4(U, ans)}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
