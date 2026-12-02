/* Chapter 13: Linear Regression and Correlation. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's formulas and interpretations; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch13', num: 13, title: 'Linear regression and correlation', bookTitle: 'Linear Regression and Correlation', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('13.1', 'The correlation coefficient r', '13-1-the-correlation-coefficient-r');
  sec('13.2', 'Testing the significance of r', '13-2-testing-the-significance-of-the-correlation-coefficient');
  sec('13.3', 'Linear equations', '13-3-linear-equations');
  sec('13.4', 'The regression equation', '13-4-the-regression-equation');
  sec('13.5', 'Interpreting coefficients and elasticity', '13-5-interpretation-of-regression-coefficients-elasticity-and-logarithmic-transformation');
  sec('13.6', 'Predicting with a regression equation', '13-6-predicting-with-a-regression-equation');
  sec('13.7', 'Reading regression output', '13-7-how-to-use-microsoft-excel-r-for-regression-analysis');
  const f4 = (U, x) => U.fx(x, 4);
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  const pairs = U => { const n = U.R(5, 7), b = U.R(-30, 40) / 10, a = U.R(5, 40), x = Array.from({ length: n }, () => U.R(1, 20)); const y = x.map(v => Math.round(a + b * v + U.R(-6, 6))); return { n, x, y }; };
  const stats = (x, y) => { const mx = mean(x), my = mean(y), sxy = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0), sxx = x.reduce((s, v) => s + (v - mx) ** 2, 0), syy = y.reduce((s, v) => s + (v - my) ** 2, 0); return { mx, my, sxy, sxx, syy, r: sxy / Math.sqrt(sxx * syy), b1: sxy / sxx, b0: my - sxy / sxx * mx }; };
  const ptable = (U, x, y, lx = 'x', ly = 'y') => `<div class="m-scroll"><table class="m-table"><thead><tr><th>${lx}</th>${x.map(v => `<td class="n">${v}</td>`).join('')}</tr></thead><tbody><tr><th>${ly}</th>${y.map(v => `<td class="n">${v}</td>`).join('')}</tr></tbody></table></div>`;

  skill('g1-r', {
    title: 'The correlation coefficient r', section: '13.1',
    explain: `<p>The sample correlation coefficient measures the strength and direction of a <b>linear</b> relationship:</p><p>r = Σ(x − x̄)(y − ȳ) / √[Σ(x − x̄)² · Σ(y − ȳ)²].</p><p>−1 ≤ r ≤ 1. Values closer to −1 or +1 mean a stronger linear relationship. Positive r: y tends to increase as x increases; negative r: y tends to decrease. r = 0 means no linear correlation; r = ±1 means all points lie on a straight line. r does not give the slope, and it can be 0 even when there is a strong nonlinear relationship, such as points in a circle.</p><p>Correlation tells you about the co-movement of two variables but nothing about why it happens: correlation does not imply causation.</p>`,
    gen(U) {
      const k = U.R(0, 2);
      if (k === 0) { const { n, x, y } = pairs(U), s = stats(x, y); if (!isFinite(s.r) || s.sxx === 0 || s.syy === 0) return this.gen(U);
        return U.num({ q: `<p>Ad spend (x, thousand USD) and weekly orders (y) for ${n} weeks:</p>`, table: ptable(U, x, y) + '<p>What is the correlation coefficient r? Three decimal places.</p>', ans: s.r, fmt: 'num', tol: 0.003, show: U.fx(s.r, 3),
          hint: 'r = Σ(x − x̄)(y − ȳ) / √[Σ(x − x̄)² Σ(y − ȳ)²].', hint2: `x̄ = ${U.fx(s.mx, 3)}, ȳ = ${U.fx(s.my, 3)}.`, errs: [{ v: s.b1, msg: 'That is the slope b₁. r divides by √[Σ(x − x̄)² Σ(y − ȳ)²].' }, { v: s.r * s.r, msg: 'That is r². Take the square root, keeping the sign.' }],
          steps: [`x̄ = ${U.fx(s.mx, 3)}, ȳ = ${U.fx(s.my, 3)}.`, `Σ(x − x̄)(y − ȳ) = ${U.fx(s.sxy, 3)}; Σ(x − x̄)² = ${U.fx(s.sxx, 3)}; Σ(y − ȳ)² = ${U.fx(s.syy, 3)}.`, `r = ${U.fx(s.sxy, 3)} / √(${U.fx(s.sxx, 3)} × ${U.fx(s.syy, 3)}) = ${U.fx(s.r, 3)}.`] }); }
      if (k === 1) { const r = U.pick([-0.95, -0.8, -0.3, 0, 0.35, 0.82, 0.97]), ok = r === 0 ? 'No linear correlation' : `${Math.abs(r) >= 0.8 ? 'Strong' : 'Weak'} ${r > 0 ? 'positive' : 'negative'} linear relationship`;
        const pool = ['Strong positive linear relationship', 'Weak positive linear relationship', 'Strong negative linear relationship', 'Weak negative linear relationship', 'No linear correlation'], bad = U.shuffle(pool.filter(x => x !== ok)).slice(0, 3), why = {};
        bad.forEach(b => { why[b] = 'The sign gives the direction; closeness to −1 or +1 gives the strength; 0 means no linear correlation.'; });
        return U.mc({ q: `<p>The correlation between delivery distance and fare is r = ${r}.</p><p>Which description fits best?</p>`, ok, bad, why, hint: 'Look at the sign, then how close r is to ±1.', hint2: 'Closer to ±1 is stronger.',
          steps: [`r = ${r}.`, r === 0 ? 'r = 0: no linear correlation.' : `Sign ${r > 0 ? 'positive' : 'negative'}; |r| = ${Math.abs(r)}.`, `So: ${ok.toLowerCase()}.`] }); }
      const Q = U.pick([['Stores that run more promotions have higher sales, with r = 0.85. What can you conclude?', 'There is a strong positive linear relationship, but not that promotions cause higher sales', ['Promotions cause higher sales', 'Higher sales cause more promotions', 'There is no relationship']], ['A scatter plot of points forms a circle, and r = 0. What does this tell you?', 'There is no linear correlation, though a nonlinear relationship may exist', ['There is no relationship of any kind', 'The variables are perfectly correlated', 'The slope of the line is 0']], ['Two data sets both have r = 0.9. Which statement is true?', 'Both have strong positive linear relationships, but r does not give their slopes', ['Both lines have slope 0.9', 'Both lines have the same slope', 'Both have 90% of points on the line']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1]}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'r measures linear co-movement only.', hint2: 'It says nothing about cause, slope or nonlinear patterns.', steps: ['r measures the strength and direction of a linear relationship.', 'It does not show causation or the slope, and misses nonlinear patterns.', `So: ${Q[1].toLowerCase()}.`] });
    }
  });

  skill('g2-rtest', {
    title: 'Testing the significance of r', section: '13.2',
    explain: `<p>H<sub>0</sub>: ρ = 0 (no significant linear relationship); H<sub>a</sub>: ρ ≠ 0. The test statistic is t<sub>c</sub> = r√(n − 2)/√(1 − r²), with df = n − 2. Compare t<sub>c</sub> with the critical value from the t table: if it falls in the tail, reject H<sub>0</sub>; otherwise do not.</p><p>Shorthand: if |r| ≥ 2/√n, the linear relationship is significant at about the 0.05 level (n = 10: 0.6325; n = 30: 0.3651; n = 100: 0.2).</p>`,
    chart: 'ttable',
    gen(U) {
      const n = U.R(8, 60), r = U.pick([-1, 1]) * U.R(15, 90) / 100, t = r * Math.sqrt(n - 2) / Math.sqrt(1 - r * r), k = U.R(0, 2);
      if (k === 0) return U.num({ q: `<p>A sample of ${n} stores gives r = ${r} between staff count and monthly sales.</p><p>What is t<sub>c</sub>? Two decimal places.</p>`, ans: t, fmt: 'num', tol: 0.011, show: U.fx(t, 2),
        hint: 'tc = r√(n − 2)/√(1 − r²).', hint2: `√(n − 2) = √${n - 2}; 1 − r² = ${f4(U, 1 - r * r)}.`, errs: [{ v: r * Math.sqrt(n) / Math.sqrt(1 - r * r), msg: 'Use n − 2.' }, { v: r * Math.sqrt(n - 2), msg: 'Divide by √(1 − r²).' }],
          steps: [`√(${n} − 2) = ${f4(U, Math.sqrt(n - 2))}.`, `√(1 − ${r}²) = ${f4(U, Math.sqrt(1 - r * r))}.`, `tc = ${U.fx(t, 2)} with df = ${n - 2}.`] });
      if (k === 1) { const cut = 2 / Math.sqrt(n); return U.num({ q: `<p>Using the shorthand rule, how large must |r| be for a sample of ${n} to show a significant linear relationship at about the 0.05 level? Four decimal places.</p>`, ans: cut, fmt: 'num', tol: 0.0006, show: f4(U, cut),
        hint: '|r| ≥ 2/√n.', hint2: `2/√${n}.`, errs: [{ v: 2 / n, msg: 'Divide 2 by √n, not n.' }], steps: ['Shorthand: |r| ≥ 2/√n.', `2/√${n} = 2/${f4(U, Math.sqrt(n))}.`, `= ${f4(U, cut)}.`] }); }
      const cv = U.st.tInv(0.975, n - 2), rej = Math.abs(t) > cv;
      if (Math.abs(Math.abs(t) - cv) < 0.1) return this.gen(U);
      const ok = rej ? 'Reject H0: there is a significant linear relationship' : 'Do not reject H0: no significant linear relationship', bad = [rej ? 'Do not reject H0: no significant linear relationship' : 'Reject H0: there is a significant linear relationship', 'Reject H0, because r is not exactly zero', 'Conclude that x causes y'], why = {};
      bad.forEach(b => { why[b] = `tc = ${U.fx(t, 2)}; two-tailed critical value at 0.05 with df = ${n - 2} is ±${U.fx(cv, 3)}.`; });
      return U.mc({ q: `<p>n = ${n}, r = ${r}. Test H0: ρ = 0 against Ha: ρ ≠ 0 at α = 0.05.</p><p>What is the decision?</p>`, ok, bad, why, hint: 'Compute tc and compare with t for df = n − 2.', hint2: `tc = ${U.fx(t, 2)}; critical value ±${U.fx(cv, 3)}.`,
        steps: [`tc = ${U.fx(t, 2)}, df = ${n - 2}.`, `Critical value (95%, two tails) = ±${U.fx(cv, 3)}.`, rej ? 'In the tail: reject H0.' : 'Not in the tail: do not reject H0.'] });
    }
  });

  const LC = [['A courier charges a one-time pickup fee of {a} USD plus {b} USD per km.', 'km', 'cost (USD)'], ['A consultant charges {a} USD to open a project plus {b} USD per hour.', 'hours', 'fee (USD)'], ['A warehouse pays a fixed {a} USD per day plus {b} USD per pallet stored.', 'pallets', 'daily cost (USD)']];
  skill('g3-line', {
    title: 'Linear equations', section: '13.3',
    explain: `<p>A linear equation has the form <b>y = a + bx</b>, where a and b are constants, x is the independent variable and y the dependent variable.</p><p>The <b>slope</b> b describes how steep the line is: positive slopes rise to the right, zero is horizontal, negative slopes fall to the right. The <b>y-intercept</b> a is where the line crosses the y-axis, at the point (0, a).</p><p>A tutor charges a $25 one-time fee plus $15 per hour: y = 25 + 15x. Hours is the independent variable, dollars earned the dependent variable; the intercept is 25 and the slope 15.</p>`,
    gen(U) {
      const [t, xu, yu] = U.pick(LC), a = U.R(5, 60), b = U.R(2, 40), k = U.R(0, 2), txt = t.replace('{a}', a).replace('{b}', b);
      if (k === 0) { const x = U.R(2, 30); return U.num({ q: `<p>${txt}</p><p>What is the ${yu} for ${x} ${xu}?</p>`, ans: a + b * x, fmt: 'num', tol: 0.001, show: String(a + b * x),
        hint: 'y = a + bx.', hint2: `y = ${a} + ${b}(${x}).`, errs: [{ v: b * x, msg: `Add the fixed amount a = ${a}.` }, { v: (a + b) * x, msg: 'Only b multiplies x.' }], steps: [`y = ${a} + ${b}x.`, `x = ${x}.`, `y = ${a} + ${b * x} = ${a + b * x}.`] }); }
      const which = k === 1 ? 'slope' : 'y-intercept', ok = String(k === 1 ? b : a), bad = [String(k === 1 ? a : b), String(a + b), String(b * 10)].filter(x => x !== ok);
      if (new Set(bad).size < 3) return this.gen(U);
      const why = {}; bad.forEach(v => { why[v] = `In y = ${a} + ${b}x, the intercept is ${a} and the slope is ${b}.`; });
      return U.mc({ q: `<p>${txt}</p><p>Written as y = a + bx, what is the ${which}?</p>`, ok, bad, why, hint: 'The intercept is the fixed amount; the slope is the rate per unit of x.', hint2: `y = ${a} + ${b}x.`,
        steps: [`The fixed amount is ${a}; the rate per ${xu.replace(/s$/, '')} is ${b}.`, `So y = ${a} + ${b}x.`, `The ${which} is ${ok}.`] });
    }
  });

  skill('g4-reg', {
    title: 'The least-squares regression line', section: '13.4',
    explain: `<p>The estimated regression line is ŷ = b<sub>0</sub> + b<sub>1</sub>x, with</p><ul><li>slope b<sub>1</sub> = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)², equivalently b<sub>1</sub> = r(s<sub>y</sub>/s<sub>x</sub>)</li><li>intercept b<sub>0</sub> = ȳ − b<sub>1</sub>x̄; the line always passes through (x̄, ȳ).</li></ul><p>The <b>residual</b> for a point is e = y − ŷ; a positive residual means the point is above the line. Least squares minimises SSE = Σe². The standard error of the estimate is s<sub>e</sub> = √[Σe²/(n − 2)] in simple regression. The coefficient of determination is R² = SSR/SST, with SSR = Σ(ŷ − ȳ)².</p><p>To test the slope, H<sub>0</sub>: β<sub>1</sub> = 0, use t<sub>c</sub> = b<sub>1</sub>/S<sub>b1</sub> with S<sub>b1</sub> = s<sub>e</sub>/√Σ(x − x̄)².</p>`,
    gen(U) {
      const k = U.R(0, 4);
      if (k === 3) { const r = U.R(-90, 90) / 100, sx = U.R(2, 20), sy = U.R(5, 80), b1 = r * sy / sx; if (Math.abs(r) < 0.1) return this.gen(U);
        return U.num({ q: `<p>For x = training hours and y = monthly sales: r = ${r}, s<sub>x</sub> = ${sx}, s<sub>y</sub> = ${sy}.</p><p>What is the slope b<sub>1</sub>? Three decimal places.</p>`, ans: b1, fmt: 'num', tol: 0.002, show: U.fx(b1, 3),
          hint: 'b₁ = r(s_y/s_x).', hint2: `${r} × ${sy}/${sx}.`, errs: [{ v: r * sx / sy, msg: 'Put s_y on top: b₁ = r(s_y/s_x).' }], steps: ['b₁ = r(s_y/s_x).', `${r} × ${sy}/${sx}.`, `= ${U.fx(b1, 3)}.`] }); }
      if (k === 4) { const b0 = U.R(-50, 50), b1 = U.R(5, 60) / 10, x = U.R(1, 30), yh = b0 + b1 * x, y = Math.round(yh + U.R(-15, 15)); if (Math.abs(y - yh) < 0.5) return this.gen(U);
        return U.num({ q: `<p>The fitted line is ŷ = ${b0} + ${b1}x. One store has x = ${x} and y = ${y}.</p><p>What is its residual? One decimal place.</p>`, ans: y - yh, fmt: 'num', tol: 0.051, show: U.fx(y - yh, 1),
          hint: 'e = y − ŷ.', hint2: `ŷ = ${b0} + ${b1}(${x}) = ${U.fx(yh, 1)}.`, errs: [{ v: yh - y, msg: 'Residual = observed − predicted, y − ŷ.' }], steps: [`ŷ = ${U.fx(yh, 1)}.`, `e = ${y} − ${U.fx(yh, 1)}.`, `= ${U.fx(y - yh, 1)}: the point is ${y > yh ? 'above' : 'below'} the line.`] }); }
      const { n, x, y } = pairs(U), s = stats(x, y);
      if (s.sxx === 0 || s.syy === 0) return this.gen(U);
      const tb = ptable(U, x, y, 'x: promo days', 'y: orders');
      if (k === 0) return U.num({ q: `<p>Data for ${n} weeks:</p>`, table: tb + '<p>What is the least-squares slope b<sub>1</sub>? Three decimal places.</p>', ans: s.b1, fmt: 'num', tol: 0.002, show: U.fx(s.b1, 3),
        hint: 'b₁ = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)².', hint2: `x̄ = ${U.fx(s.mx, 3)}, ȳ = ${U.fx(s.my, 3)}.`, errs: [{ v: s.r, msg: 'That is r. The slope divides by Σ(x − x̄)² only.' }, { v: s.sxy / s.syy, msg: 'Divide by Σ(x − x̄)², not Σ(y − ȳ)².' }],
        steps: [`x̄ = ${U.fx(s.mx, 3)}, ȳ = ${U.fx(s.my, 3)}.`, `Σ(x − x̄)(y − ȳ) = ${U.fx(s.sxy, 3)}; Σ(x − x̄)² = ${U.fx(s.sxx, 3)}.`, `b₁ = ${U.fx(s.b1, 3)}.`] });
      if (k === 1) return U.num({ q: `<p>Data for ${n} weeks:</p>`, table: tb + `<p>The slope is b<sub>1</sub> = ${U.fx(s.b1, 4)}. What is the intercept b<sub>0</sub>? Two decimal places.</p>`, ans: s.b0, fmt: 'num', tol: 0.011, show: U.fx(s.b0, 2),
        hint: 'b₀ = ȳ − b₁x̄.', hint2: `x̄ = ${U.fx(s.mx, 3)}, ȳ = ${U.fx(s.my, 3)}.`, errs: [{ v: s.my + s.b1 * s.mx, msg: 'Subtract b₁x̄ from ȳ.' }, { v: s.my, msg: 'That is ȳ. Subtract b₁x̄.' }],
        steps: [`ȳ = ${U.fx(s.my, 3)}; x̄ = ${U.fx(s.mx, 3)}.`, `b₀ = ${U.fx(s.my, 3)} − ${U.fx(s.b1, 4)} × ${U.fx(s.mx, 3)}.`, `= ${U.fx(s.b0, 2)}.`] });
      const sst = s.syy, ssr = s.b1 * s.b1 * s.sxx, r2 = ssr / sst;
      return U.num({ q: `<p>Data for ${n} weeks:</p>`, table: tb + `<p>The fitted line is ŷ = ${U.fx(s.b0, 3)} + ${U.fx(s.b1, 4)}x. What is R² = SSR/SST? Three decimal places.</p>`, ans: r2, fmt: 'dec', tol: 0.002, show: U.fx(r2, 3),
        hint: 'SSR = Σ(ŷ − ȳ)², SST = Σ(y − ȳ)².', hint2: `SST = ${U.fx(sst, 3)}; SSR = ${U.fx(ssr, 3)}.`, errs: [{ v: Math.sqrt(r2), msg: 'That is |r|. R² is SSR/SST.' }, { v: 1 - r2, msg: 'That is SSE/SST. R² is SSR/SST.' }],
        steps: [`SST = Σ(y − ȳ)² = ${U.fx(sst, 3)}.`, `SSR = Σ(ŷ − ȳ)² = ${U.fx(ssr, 3)}.`, `R² = ${U.fx(r2, 3)}.`] });
    }
  });

  const MT = [['Y = a + bX (linear-linear)', 'A one-unit increase in X changes Y by b units'], ['log Y = a + bX (log-linear)', 'A one-unit increase in X changes Y by about 100b percent'], ['Y = a + b log X (linear-log)', 'A one percent increase in X changes Y by b/100 units'], ['log Y = a + b log X (log-log)', 'A one percent increase in X changes Y by about b percent: b is the elasticity']];
  skill('g5-interp', {
    title: 'Interpreting coefficients and elasticity', section: '13.5',
    explain: `<ul><li><b>Linear-linear</b>, Y = a + bX: a one-unit change in X changes Y by b units of Y.</li><li><b>Log-linear</b>, log Y = a + bX: 100b is the percentage change in Y from a one-unit change in X.</li><li><b>Linear-log</b>, Y = a + b log X: b/100 is the change in Y, in units, from a one percent increase in X.</li><li><b>Log-log</b>, log Y = a + b log X: the coefficient is the elasticity, the percent change in Y from a one percent change in X.</li></ul><p>For a linear model the book gives the price elasticity at the means, η<sub>p</sub> = b(P̄/Q̄), and says the same method applies to other variables using their means. A price rise of about 16% that cuts consumption by 4% gives an elasticity of 0.04/0.16 = 0.25: inelastic. On a straight-line demand curve the elasticity changes along the line even though the slope is constant.</p>`,
    gen(U) {
      if (Math.random() < 0.55) { const i = U.R(0, 3), why = {}; MT.filter((_, j) => j !== i).forEach(m => { why[m[1]] = 'Linear-linear: units per unit; log-linear: 100b % per unit; linear-log: b/100 units per 1%; log-log: b % per 1% (elasticity).'; });
        return U.mc({ q: `<p>A demand model is estimated as ${MT[i][0]}.</p><p>How is the coefficient b interpreted?</p>`, ok: MT[i][1], bad: MT.filter((_, j) => j !== i).map(m => m[1]), why, hint: 'Where are the logs: on Y, on X, on both, or neither?', hint2: 'Logs turn changes into percentages.',
          steps: ['Identify which variables are in logs.', MT[i][0] + ': ' + MT[i][1].toLowerCase() + '.', 'Interpret b accordingly.'] }); }
      const b = -U.R(5, 60) / 10, P = U.R(20, 200), Q = U.R(100, 2000), eta = b * P / Q;
      return U.num({ q: `<p>A linear demand model gives a price coefficient b = ${b} (units per USD). The mean price is ${P} USD and the mean quantity ${Q} units.</p><p>What is the price elasticity at the means? Three decimal places.</p>`, ans: eta, fmt: 'num', tol: 0.002, show: U.fx(eta, 3),
        hint: 'η = b(P̄/Q̄).', hint2: `${b} × ${P}/${Q}.`, errs: [{ v: b * Q / P, msg: 'Use P̄/Q̄, not Q̄/P̄.' }, { v: -eta, msg: 'Keep the sign of b.' }],
        steps: ['η = b × P̄/Q̄.', `${b} × ${P}/${Q}.`, `= ${U.fx(eta, 3)}${Math.abs(eta) < 1 ? ': inelastic' : ': elastic'}.`] });
    }
  });

  skill('g6-predict', {
    title: 'Predicting with a regression equation', section: '13.6',
    explain: `<p>To predict, substitute the chosen x into ŷ = b<sub>0</sub> + b<sub>1</sub>x. The result is a point estimate with no level of confidence attached; intervals give a sense of precision. A <b>confidence interval</b> estimates the mean of y at a given x; a <b>prediction interval</b> estimates a single y and is always wider.</p><p>Predictions are most reliable within the range of the x data used to fit the line. Intervals widen as x moves away from x̄, and predictions outside the data range are dangerous. For ŷ = −173.51 + 4.83x fitted on x from 65 to 75: x = 73 gives 179.08, but x = 90 gives 261.19, which is impossible when the maximum score is 200.</p>`,
    gen(U) {
      const b0 = U.R(-100, 100), b1 = U.R(5, 80) / 10, lo = U.R(10, 40), hi = lo + U.R(10, 30);
      if (Math.random() < 0.6) { const x = U.R(lo, hi), yh = b0 + b1 * x;
        return U.num({ q: `<p>Monthly revenue (thousand USD) is modelled as ŷ = ${b0} + ${b1}x, where x is the number of sales staff (data from ${lo} to ${hi}).</p><p>What is the predicted revenue for x = ${x}? One decimal place.</p>`, ans: yh, fmt: 'num', tol: 0.051, show: U.fx(yh, 1),
          hint: 'Substitute x into ŷ = b₀ + b₁x.', hint2: `${b0} + ${b1} × ${x}.`, errs: [{ v: b1 * x, msg: `Add the intercept, ${b0}.` }], steps: [`ŷ = ${b0} + ${b1}(${x}).`, `= ${b0} + ${U.fx(b1 * x, 1)}.`, `= ${U.fx(yh, 1)}.`] }); }
      const x = hi + U.R(15, 40), ok = `Unreliable: ${x} is outside the range of the data (${lo} to ${hi})`, bad = [`Reliable, because the equation gives a number for any x`, `Reliable, because the slope is positive`, `Unreliable, because predictions are never reliable`], why = {};
      bad.forEach(b => { why[b] = 'Predictions are most reliable within the range of x used to fit the line; outside it, intervals grow and results can be impossible.'; });
      return U.mc({ q: `<p>A model ŷ = ${b0} + ${b1}x was fitted for x from ${lo} to ${hi}. A manager wants a prediction for x = ${x}.</p><p>How reliable is it?</p>`, ok, bad, why, hint: 'Compare x with the range of the data.', hint2: `The data run from ${lo} to ${hi}.`,
        steps: [`x = ${x} is outside ${lo}–${hi}.`, 'Predictions are most reliable within the data range.', 'So the prediction is unreliable.'] });
    }
  });

  skill('g7-output', {
    title: 'Reading regression output', section: '13.7',
    explain: `<p>Regression output has three blocks.</p><ul><li><b>Overall fit</b>: R², adjusted R² (adjusted for degrees of freedom), the standard error of the estimate and the number of observations. An adjusted R² of 0.699 means about 70% of the variation in y is explained by the predictors. There is no statistical test of the significance of R².</li><li><b>ANOVA block</b>: the F statistic tests H<sub>0</sub>: all slopes are zero against H<sub>a</sub>: at least one is not; "Significance F" is its p-value.</li><li><b>Coefficient table</b>: each slope is the change in y for a one-unit change in that x. Its t stat is (b − 0)/S<sub>b</sub>, the number of standard errors from zero. Compare |t| with the critical t at df = n − k − 1, or the p-value with α.</li></ul><p>Signs should match the theory set out before running the regression. Coefficients are sample estimates, not the true β values.</p>`,
    chart: 'ttable',
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) { const b = U.pick([-1, 1]) * U.R(5, 400) / 100, se = U.R(10, 120) / 100, t = b / se;
        return U.num({ q: `<p>In a regression output, the coefficient on price is ${b} with standard error ${se}.</p><p>What is its t stat? Two decimal places.</p>`, ans: t, fmt: 'num', tol: 0.011, show: U.fx(t, 2), hint: 't = (b − 0)/S_b.', hint2: `${b} / ${se}.`, errs: [{ v: b * se, msg: 'Divide the coefficient by its standard error.' }], steps: ['t = (b − 0)/S_b.', `${b} / ${se}.`, `t = ${U.fx(t, 2)}.`] }); }
      if (k === 1) { const n = U.R(20, 60), kk = U.R(1, 4); return U.num({ q: `<p>A regression has n = ${n} observations and ${kk} independent variable${kk > 1 ? 's' : ''}.</p><p>How many degrees of freedom are used for the t tests on the coefficients?</p>`, ans: n - kk - 1, fmt: 'count', tol: 0, show: String(n - kk - 1),
        hint: 'df = n − k − 1.', hint2: `${n} − ${kk} − 1.`, errs: [{ v: n - 1, msg: 'Subtract the number of independent variables too.' }, { v: n - kk, msg: 'Subtract one more for the intercept.' }], steps: ['df = n − k − 1.', `${n} − ${kk} − 1.`, `= ${n - kk - 1}.`] }); }
      if (k === 2) { const a = U.R(100, 900), b1 = -U.R(5, 50) / 10, b2 = U.R(5, 40) / 10, ok = `Each 1 USD rise in price lowers quantity by ${Math.abs(b1)} units`;
        const bad = [`Each 1 USD rise in price lowers quantity by ${Math.abs(b1)} percent`, `Each 1 USD rise in price raises quantity by ${Math.abs(b1)} units`, `Price explains ${Math.abs(b1)}% of the variation in quantity`], why = {};
        bad.forEach(x => { why[x] = 'In a linear model, a slope is the change in y, in units, for a one-unit change in that x.'; });
        return U.mc({ q: `<p>Estimated demand: Quantity = ${a} − ${Math.abs(b1)}(Price) + ${b2}(Income).</p><p>How is the price coefficient interpreted?</p>`, ok, bad, why, hint: 'A slope is units of y per unit of x.', hint2: 'Check the sign.',
          steps: [`The price coefficient is ${b1}.`, 'It is the change in quantity per 1 USD of price.', `So: ${ok.toLowerCase()}.`] }); }
      const ar = U.R(30, 95) / 100, sf = U.pick([0.00003, 0.002, 0.03, 0.2]), Q = U.pick([[`Adjusted R² = ${ar}. What does it mean?`, `About ${Math.round(ar * 100)}% of the variation in y is explained by the predictors`, [`${Math.round(ar * 100)}% of the predictions are correct`, `The slopes are ${ar}`, `The model is significant at the ${Math.round(ar * 100)}% level`]], [`The F statistic has Significance F = ${sf}. At α = 0.05, what do you conclude?`, sf < 0.05 ? 'Reject H0: at least one slope is not zero' : 'Do not reject H0: no evidence any slope is non-zero', [sf < 0.05 ? 'Do not reject H0: no evidence any slope is non-zero' : 'Reject H0: at least one slope is not zero', 'All slopes are significant', 'R² is significant']]]);
      const why = {}; Q[2].forEach(b => { why[b] = `Correct answer: ${Q[1]}.`; });
      return U.mc({ q: `<p>${Q[0]}</p>`, ok: Q[1], bad: Q[2], why, hint: 'Adjusted R²: share of variation explained. Significance F: p-value of the joint test of all slopes.', hint2: 'Reject H0 if the p-value is below α.',
        steps: ['Adjusted R² is the share of variation in y explained, adjusted for degrees of freedom.', 'The F test checks whether all slopes are zero; Significance F is its p-value.', `So: ${Q[1]}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
