/* Chapter 5: Continuous Random Variables. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's definitions and formulas; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch5', num: 5, title: 'Continuous random variables', bookTitle: 'Continuous Random Variables', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('5.1', 'Continuous density functions', '5-1-properties-of-continuous-probability-density-functions');
  sec('5.2', 'Uniform distribution', '5-2-the-uniform-distribution');
  sec('5.3', 'Exponential distribution', '5-3-the-exponential-distribution');
  const f4 = (U, x) => U.fx(x, 4);
  const nice = (U, v) => U.fx(v, Number.isInteger(v) ? 0 : Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? 1 : 2);

  /* ================= 5.1 ================= */
  skill('u1-area', {
    title: 'Probability as area', section: '5.1',
    explain: `<p>For a continuous random variable, the curve is the graph of the <b>probability density function</b> f(x), and <b>probability = area</b>. The total area under the curve and above the x-axis is one.</p><p>Probability applies to intervals: P(c &lt; x &lt; d) is the area under the curve between c and d, and it is the same as P(c ≤ x ≤ d). A single point has no width, so P(X = c) = 0.</p><p>The <b>cumulative distribution function</b> gives the area to the left: P(X ≤ x), also written P(X &lt; x). The area to the right is P(X &gt; x) = 1 − P(X ≤ x).</p><p>For f(x) = 1/20 on 0 ≤ x ≤ 20 (a rectangle of base 20 and height 1/20): P(4 &lt; x &lt; 15) = (15 − 4)(1/20) = 0.55, and P(x = 15) = 0.</p>`,
    gen(U) {
      const c = U.pick([8, 10, 12, 16, 20, 25, 40]), k = U.R(0, 3);
      if (k === 3) {
        const v = U.R(2, c - 1), ok = '0', bad = [`1/${c}`, `${v}/${c}`, `${c - v}/${c}`], why = {};
        if (new Set(bad).size < 3) return this.gen(U);
        bad.forEach(b => { why[b] = 'A single point has no width, so its area, and its probability, is zero.'; });
        return U.mc({ q: `<p>f(x) = 1/${c} for 0 ≤ x ≤ ${c}.</p><p>What is P(x = ${v})?</p>`, ok, bad, why, hint: 'Probability is area. What is the area above a single point?', hint2: 'A point has no width.',
          steps: ['For a continuous distribution, probability = area.', 'A single point has width zero.', `So P(x = ${v}) = 0.`] });
      }
      let a = U.R(0, c - 2), b = U.R(a + 1, c);
      if (k === 1) a = 0;
      const ans = k === 2 ? (c - b) / c : (b - a) / c, h = `1/${c}`;
      const q = k === 2 ? `P(x &gt; ${b})` : k === 1 ? `P(x &lt; ${b})` : `P(${a} &lt; x &lt; ${b})`;
      return U.num({ q: `<p>The time, in minutes, to load a delivery van has density f(x) = 1/${c} for 0 ≤ x ≤ ${c}.</p><p>What is ${q}?</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
        hint: 'Probability = area of the rectangle: base × height.', hint2: k === 2 ? `Base from ${b} to ${c}, height ${h}.` : `Base from ${a} to ${b}, height ${h}.`,
        errs: k === 2 ? [{ v: b / c, msg: `That is P(x < ${b}). The area to the right is 1 − that.` }] : [{ v: b - a, msg: `That is the base. Multiply by the height, ${h}.` }],
        steps: [k === 2 ? `Base = ${c} − ${b} = ${c - b}.` : `Base = ${b} − ${a} = ${b - a}.`, `Height = ${h}.`, `Area = ${f4(U, ans)}.`] });
    }
  });

  /* ================= 5.2 ================= */
  const UC = [['minutes a rider waits for a pickup', 'minutes'], ['minutes to prepare a takeaway order', 'minutes'], ['hours a parcel waits at the hub', 'hours'], ['seconds for a page to load', 'seconds']];
  skill('u2-unif', {
    title: 'Uniform probabilities', section: '5.2',
    explain: `<p>The <b>uniform distribution</b> is a continuous distribution for events that are equally likely to occur. For X ~ U(a, b), where a is the lowest value and b the highest, the density is f(x) = 1/(b − a) for a ≤ x ≤ b: a rectangle of height 1/(b − a).</p><p>Probabilities are areas of rectangles: base × height. For a bus wait X ~ U(0, 15): P(x &lt; 12.5) = (12.5 − 0)(1/15) = 0.8333. Note whether the data include or exclude the endpoints.</p>`,
    gen(U) {
      const a = U.R(0, 10), b = a + U.R(6, 30), [what, unit] = U.pick(UC), k = U.R(0, 2), w = b - a;
      const c = U.R(a + 1, b - 2), d = U.R(c + 1, b - 1);
      const ans = k === 0 ? (c - a) / w : k === 1 ? (b - c) / w : (d - c) / w;
      const q = k === 0 ? `P(x &lt; ${c})` : k === 1 ? `P(x &gt; ${c})` : `P(${c} &lt; x &lt; ${d})`;
      return U.num({ q: `<p>X = the ${what}, uniformly distributed from ${a} to ${b} ${unit}: X ~ U(${a}, ${b}).</p><p>What is ${q}?</p>`, ans, fmt: 'dec', pic: { type: 'unif', a, b, lo: k === 1 ? c : k === 2 ? c : a, hi: k === 0 ? c : k === 1 ? b : d }, tol: 0.0005, show: f4(U, ans),
        hint: 'Probability = base × height, with height 1/(b − a).', hint2: `Height = 1/${w}.`,
        errs: k === 0 ? [{ v: c / b, msg: `The rectangle starts at ${a}, not 0: base = ${c} − ${a}, height = 1/${w}.` }, { v: (b - c) / w, msg: 'That is the area to the right.' }] : k === 1 ? [{ v: (c - a) / w, msg: 'That is the area to the left.' }] : [{ v: (d - c) / b, msg: `The height is 1/(b − a) = 1/${w}.` }],
        steps: [`f(x) = 1/(${b} − ${a}) = 1/${w}.`, k === 0 ? `Base = ${c} − ${a} = ${c - a}.` : k === 1 ? `Base = ${b} − ${c} = ${b - c}.` : `Base = ${d} − ${c} = ${d - c}.`, `Area = ${f4(U, ans)}.`] });
    }
  });

  skill('u2-stats', {
    title: 'Uniform mean, standard deviation and percentiles', section: '5.2',
    explain: `<p>For X ~ U(a, b): the mean is μ = (a + b)/2 and the standard deviation is σ = √((b − a)²/12).</p><p>To find a percentile, set the area to its left equal to base × height and solve. For X ~ U(0, 15), the 90th percentile k satisfies 0.90 = (k − 0)(1/15), so k = 13.5. For the same distribution, μ = 7.5 and σ ≈ 4.3.</p>`,
    gen(U) {
      const a = U.R(0, 20), b = a + U.R(5, 40), [what, unit] = U.pick(UC), k = U.R(0, 2);
      const intro = `<p>X = the ${what}, uniformly distributed from ${a} to ${b} ${unit}.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is the mean?</p>', ans: (a + b) / 2, fmt: 'num', tol: 0.001, show: nice(U, (a + b) / 2),
        hint: 'μ = (a + b)/2.', hint2: `(${a} + ${b})/2.`, errs: [{ v: (b - a) / 2, msg: 'Add a and b, then halve.' }],
        steps: ['μ = (a + b)/2.', `(${a} + ${b})/2.`, `= ${nice(U, (a + b) / 2)} ${unit}.`] });
      if (k === 1) { const s = Math.sqrt((b - a) * (b - a) / 12); return U.num({ q: intro + '<p>What is the standard deviation? Two decimal places.</p>', ans: s, fmt: 'num', tol: 0.006, show: U.fx(s, 2),
        hint: 'σ = √((b − a)²/12).', hint2: `(b − a) = ${b - a}.`, errs: [{ v: (b - a) * (b - a) / 12, msg: 'That is the variance. Take the square root.' }, { v: (b - a) / 12, msg: 'Square (b − a) before dividing by 12, then take the square root.' }],
        steps: [`(b − a)² = ${(b - a) * (b - a)}.`, `÷ 12 = ${U.fx((b - a) * (b - a) / 12, 4)}.`, `σ = ${U.fx(s, 2)} ${unit}.`] }); }
      const p = U.pick([10, 20, 25, 30, 40, 60, 70, 75, 80, 90]), kv = a + p / 100 * (b - a);
      return U.num({ q: intro + `<p>What is the ${U.ord(p)} percentile?</p>`, ans: kv, fmt: 'num', tol: 0.006, show: nice(U, kv),
        hint: `Area to the left = ${p / 100} = (k − ${a})(1/${b - a}).`, hint2: `k = ${a} + ${p / 100} × ${b - a}.`,
        errs: [{ v: p / 100 * (b - a), msg: `Add the lower end, ${a}: the rectangle starts at a.` }, { v: p / 100 * b, msg: 'Use the width b − a and start from a.' }],
        steps: [`${p / 100} = (k − ${a}) × 1/${b - a}.`, `k − ${a} = ${U.fx(p / 100 * (b - a), 2)}.`, `k = ${nice(U, kv)} ${unit}.`] });
    }
  });

  /* ================= 5.3 ================= */
  const EC = [['the time between customer arrivals', 'minutes'], ['the time until a support ticket is answered', 'minutes'], ['the lifetime of a delivery scooter battery', 'months'], ['the time between orders on an app', 'seconds']];
  skill('u3-exp', {
    title: 'Exponential probabilities', section: '5.3',
    explain: `<p>The <b>exponential distribution</b> is often used for the time until an event occurs, or the time between events. Notation: X ~ Exp(m), where m = 1/μ is the <b>decay parameter</b> and μ is the average waiting time.</p><p>Density: f(x) = m e<sup>−mx</sup> for x ≥ 0. Area to the left: P(X ≤ x) = 1 − e<sup>−mx</sup>. Area to the right: P(X ≥ x) = e<sup>−mx</sup>. Between two values: P(x<sub>0</sub> ≤ X ≤ x<sub>1</sub>) = e<sup>−x<sub>0</sub>/μ</sup> − e<sup>−x<sub>1</sub>/μ</sup>.</p><p>The distribution is <b>memoryless</b>: P(X &gt; r + t | X &gt; r) = P(X &gt; t). The extra waiting time does not depend on how long you have already waited. With m = 0.25: P(X &gt; 7 | X &gt; 4) = P(X &gt; 3) = e<sup>−0.75</sup> ≈ 0.4724.</p>`,
    gen(U) {
      const mu = U.R(2, 20), m = 1 / mu, [what, unit] = U.pick(EC), k = U.R(0, 3), x = U.R(1, Math.round(mu * 2));
      const intro = `<p>X = ${what}, exponentially distributed with mean ${mu} ${unit}.</p>`;
      if (k === 0) { const ans = 1 - Math.exp(-m * x); return U.num({ q: intro + `<p>What is P(X &lt; ${x})? Four decimal places.</p>`, ans, fmt: 'dec', pic: { type: 'exp', m, lo: null, hi: x }, tol: 0.0005, show: f4(U, ans),
        hint: 'P(X < x) = 1 − e^(−mx), with m = 1/μ.', hint2: `m = 1/${mu}.`, errs: [{ v: Math.exp(-m * x), msg: 'That is P(X > x). The area to the left is 1 − that.' }, { v: 1 - Math.exp(-mu * x), msg: `The decay parameter is m = 1/μ = 1/${mu}, not μ.` }],
        steps: [`m = 1/${mu} = ${U.fx(m, 4)}.`, `1 − e^(−${U.fx(m, 4)} × ${x}).`, `= ${f4(U, ans)}.`] }); }
      if (k === 1) { const ans = Math.exp(-m * x); return U.num({ q: intro + `<p>What is P(X &gt; ${x})? Four decimal places.</p>`, ans, fmt: 'dec', pic: { type: 'exp', m, lo: x, hi: null }, tol: 0.0005, show: f4(U, ans),
        hint: 'P(X > x) = e^(−mx).', hint2: `m = 1/${mu}.`, errs: [{ v: 1 - Math.exp(-m * x), msg: 'That is P(X < x).' }],
        steps: [`m = 1/${mu} = ${U.fx(m, 4)}.`, `e^(−${U.fx(m, 4)} × ${x}).`, `= ${f4(U, ans)}.`] }); }
      if (k === 2) { const x1 = x + U.R(1, Math.round(mu)), ans = Math.exp(-x / mu) - Math.exp(-x1 / mu); return U.num({ q: intro + `<p>What is P(${x} &lt; X &lt; ${x1})? Four decimal places.</p>`, ans, fmt: 'dec', pic: { type: 'exp', m, lo: x, hi: x1 }, tol: 0.0005, show: f4(U, ans),
        hint: 'P(x₀ < X < x₁) = e^(−x₀/μ) − e^(−x₁/μ).', hint2: `e^(−${x}/${mu}) − e^(−${x1}/${mu}).`, errs: [{ v: Math.exp(-x1 / mu) - Math.exp(-x / mu), msg: 'Subtract the other way: the smaller x gives the larger right-tail area.' }],
        steps: [`e^(−${x}/${mu}) = ${f4(U, Math.exp(-x / mu))}.`, `e^(−${x1}/${mu}) = ${f4(U, Math.exp(-x1 / mu))}.`, `Difference = ${f4(U, ans)}.`] }); }
      const r = U.R(1, Math.round(mu)), t = U.R(1, Math.round(mu)), ans = Math.exp(-m * t);
      return U.num({ q: intro + `<p>Given that ${r} ${unit} have already passed without the event, what is the probability that more than ${t} further ${unit} pass, P(X &gt; ${r + t} | X &gt; ${r})? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: f4(U, ans),
        hint: 'Use the memoryless property.', hint2: `P(X > ${r + t} | X > ${r}) = P(X > ${t}).`, errs: [{ v: Math.exp(-m * (r + t)), msg: `That is P(X > ${r + t}) without the condition. Memoryless: it equals P(X > ${t}).` }],
        steps: ['Memoryless: P(X > r + t | X > r) = P(X > t).', `P(X > ${t}) = e^(−${t}/${mu}).`, `= ${f4(U, ans)}.`] });
    }
  });

  skill('u3-stats', {
    title: 'Exponential mean, decay parameter and the Poisson link', section: '5.3',
    explain: `<p>For X ~ Exp(m): the mean is μ = 1/m and the standard deviation equals the mean, σ = μ. So m = 1/μ.</p><p>If the times between events are independent and exponential with mean μ, the number of events per unit of time follows a Poisson distribution. The exponential mean is one divided by the Poisson mean. With 30 customers per hour, the average time between arrivals is 2 minutes (m = 0.5 per minute), and the average time for 3 arrivals is 6 minutes.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) { const mu = U.R(2, 40); return U.num({ q: `<p>The time between orders is exponential with mean ${mu} seconds.</p><p>What is the decay parameter m? Four decimal places.</p>`, ans: 1 / mu, fmt: 'num', tol: 0.00006, show: f4(U, 1 / mu),
        hint: 'm = 1/μ.', hint2: `1/${mu}.`, errs: [{ v: mu, msg: 'That is μ. The decay parameter is its reciprocal.' }], steps: ['m = 1/μ.', `1/${mu}.`, `= ${f4(U, 1 / mu)}.`] }); }
      if (k === 1) { const m = U.pick([0.1, 0.125, 0.2, 0.25, 0.5, 0.04, 0.05]); return U.num({ q: `<p>The lifetime of a component, in years, is X ~ Exp(${m}).</p><p>What is the standard deviation of X?</p>`, ans: 1 / m, fmt: 'num', tol: 0.006, show: nice(U, 1 / m),
        hint: 'For the exponential, σ = μ = 1/m.', hint2: `1/${m}.`, errs: [{ v: m, msg: 'That is m. The standard deviation equals the mean, 1/m.' }, { v: Math.sqrt(1 / m), msg: 'σ equals μ itself, not its square root.' }],
        steps: ['μ = 1/m.', 'σ = μ for the exponential.', `σ = ${nice(U, 1 / m)} years.`] }); }
      if (k === 2) { const r = U.pick([10, 12, 15, 20, 30, 40, 60]), mu = 60 / r; return U.num({ q: `<p>Customers arrive at an average rate of ${r} per hour.</p><p>What is the average time between arrivals, in minutes?</p>`, ans: mu, fmt: 'num', tol: 0.006, show: nice(U, mu),
        hint: 'The exponential mean is one divided by the Poisson mean.', hint2: `${r} per hour → 1/${r} hour between arrivals.`, errs: [{ v: r / 60, msg: 'That is the rate per minute. The mean time between arrivals is its reciprocal.' }],
        steps: [`${r} arrivals per hour.`, `Average gap = 1/${r} hour = 60/${r} minutes.`, `= ${nice(U, mu)} minutes.`] }); }
      const r = U.pick([10, 12, 15, 20, 30]), mu = 60 / r, n = U.R(2, 6);
      return U.num({ q: `<p>Customers arrive at an average rate of ${r} per hour, with exponential times between arrivals.</p><p>On average, how many minutes does it take for ${n} customers to arrive?</p>`, ans: n * mu, fmt: 'num', tol: 0.006, show: nice(U, n * mu),
        hint: 'First find the average time between arrivals.', hint2: `60/${r} = ${nice(U, mu)} minutes per arrival.`, errs: [{ v: mu, msg: `That is the time for one arrival. Multiply by ${n}.` }],
        steps: [`Average gap = 60/${r} = ${nice(U, mu)} minutes.`, `× ${n} arrivals.`, `= ${nice(U, n * mu)} minutes.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
