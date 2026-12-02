/* Applied activities: a practice dataset made for this course (simulated ride-hailing trips), tasks with answer checks,
   and a CSV to repeat the work in Google Sheets. Data is generated from a fixed seed, so every visit shows the same rows. */
(function () {
  const S = window.STATS;
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function normal(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  const r2 = x => Math.round(x * 100) / 100, r1 = x => Math.round(x * 10) / 10;
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
  const med = a => { const b = a.slice().sort((p, q) => p - q), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; };
  const quart = a => { const b = a.slice().sort((p, q) => p - q), n = b.length; return [med(b.slice(0, Math.floor(n / 2))), med(b.slice(Math.ceil(n / 2)))]; };
  const f = (x, d = 2) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const num = (q, ans, dp, tol, hint, steps) => ({ q, ans, dp, tol, hint, steps });
  const mc = (q, opts, ok, steps) => ({ q, opts, ok, steps });
  const trip = (r, i) => { const d = r1(Math.min(30, Math.max(0.8, Math.exp(1.55 + 0.55 * normal(r))))); return { d, fare: r2(Math.max(3, 2.5 + 1.1 * d + 1.2 * normal(r))) }; };
  const A = {};

  /* Chapter 2: describe a week of trips */
  (() => {
    const r = rng(202), rows = Array.from({ length: 120 }, (_, i) => { const t = trip(r, i); return { trip: i + 1, distance_km: t.d, fare_usd: t.fare }; });
    const fare = rows.map(x => x.fare_usd), dist = rows.map(x => x.distance_km), [q1, q3] = quart(fare);
    A[2] = { title: 'Describe a week of trips', sec: '2.2–2.7', intro: '120 trips from one week of a ride-hailing service. Summarise the fares and distances the way the chapter does.', cols: ['trip', 'distance_km', 'fare_usd'], rows,
      tasks: [
        num('What is the mean fare, in USD? Two decimal places.', r2(mean(fare)), 2, 0.011, 'Add the fares and divide by n = 120. In Sheets: =AVERAGE(C2:C121).', [`Σ fare = ${f(fare.reduce((s, x) => s + x, 0))}`, `x̄ = ${f(fare.reduce((s, x) => s + x, 0))} / 120 = ${f(mean(fare))}`]),
        num('What is the median fare, in USD?', med(fare), 2, 0.011, 'With n = 120, the median is the average of the 60th and 61st ordered fares. In Sheets: =MEDIAN(C2:C121).', [`Sort the fares; the 60th and 61st values average to ${f(med(fare))}.`]),
        num('Using the book’s method (medians of the lower and upper halves), what is the interquartile range of the fares?', r2(q3 - q1), 2, 0.011, 'Q1 is the median of the lowest 60 fares, Q3 the median of the highest 60; IQR = Q3 − Q1. Sheets’ QUARTILE interpolates and can differ slightly.', [`Q1 = ${f(q1)}, Q3 = ${f(q3)}`, `IQR = ${f(q3)} − ${f(q1)} = ${f(q3 - q1)}`]),
        num('What is the sample standard deviation of the distances, in km? Two decimal places.', r2(sd(dist)), 2, 0.011, 's = √(Σ(x − x̄)² / (n − 1)). In Sheets: =STDEV.S(B2:B121).', [`x̄ = ${f(mean(dist))} km`, `s = ${f(sd(dist))} km`]),
        mc('Compare the mean and median distance. How is the distribution of distances shaped?', ['Skewed right', 'Skewed left', 'Symmetrical'], mean(dist) > med(dist) + 0.05 ? 0 : mean(dist) < med(dist) - 0.05 ? 1 : 2, [`Mean ${f(mean(dist))} km, median ${f(med(dist))} km.`, 'When the mean is greater than the median, the data are skewed right.'])
      ] };
  })();

  /* Chapter 7: sampling distribution of the average fare */
  (() => {
    const r = rng(707), pop = Array.from({ length: 2000 }, (_, i) => trip(r, i).fare), mu = r2(mean(pop)), sig = r2(Math.sqrt(pop.reduce((s, x) => s + (x - mean(pop)) ** 2, 0) / pop.length));
    const n = 40, se = sig / Math.sqrt(n), x0 = r2(mu + 0.6), z = (x0 - mu) / se, p = 1 - S.normCdf(z);
    const rows = pop.slice(0, 200).map((v, i) => ({ trip: i + 1, fare_usd: v }));
    A[7] = { title: 'How sample means of fares behave', sec: '7.1–7.2', intro: `A month of 2,000 trips has mean fare μ = ${f(mu)} USD and standard deviation σ = ${f(sig)} USD, and the fares are skewed right. The CSV holds the first 200 trips.`, cols: ['trip', 'fare_usd'], rows, sim: { pop, n, mu, sig },
      tasks: [
        num(`What is the standard deviation of the sample mean for samples of n = ${n} trips? Three decimal places.`, Math.round(se * 1000) / 1000, 3, 0.002, 'The sample means have standard deviation σ/√n.', [`σ/√n = ${f(sig)}/√${n} = ${f(se, 3)}`]),
        num(`What is the probability that a sample of ${n} trips has a mean fare above ${f(x0)} USD? Four decimal places.`, Math.round(p * 1e4) / 1e4, 4, 0.003, 'Standardize with z = (x̄ − μ)/(σ/√n), then take the area to the right. In Sheets: =1 − NORM.DIST(x̄, μ, σ/SQRT(n), TRUE).', [`z = (${f(x0)} − ${f(mu)})/${f(se, 3)} = ${f(z)}`, `P(x̄ > ${f(x0)}) = ${f(p, 4)}`]),
        mc('Draw 200 samples with the button below. How does the spread of the 200 sample means compare with σ/√n?', ['About the same as σ/√n', 'About the same as σ', 'Much larger than σ'], 0, ['The central limit theorem says the sample means have standard deviation σ/√n, even though the fares themselves are skewed.'])
      ] };
  })();

  /* Chapter 8: estimate the average tip and the share of card payments */
  (() => {
    const r = rng(808), rows = Array.from({ length: 80 }, (_, i) => { const t = trip(r, i), card = r() < 0.62 ? 'card' : 'cash'; return { trip: i + 1, payment: card, fare_usd: t.fare, tip_usd: card === 'card' ? r2(Math.max(0, t.fare * (0.12 + 0.05 * normal(r)))) : 0 }; });
    const tips = rows.map(x => x.tip_usd), xb = mean(tips), s = sd(tips), n = tips.length, e = 1.96 * s / Math.sqrt(n);
    const x = rows.filter(t => t.payment === 'card').length, pp = x / n, ep = 1.96 * Math.sqrt(pp * (1 - pp) / n);
    A[8] = { title: 'Estimate the average tip and the card share', sec: '8.1, 8.3', intro: '80 trips with payment type and tip. With n ≥ 30, the sample standard deviation can stand in for σ. Use 95% confidence (z = 1.96).', cols: ['trip', 'payment', 'fare_usd', 'tip_usd'], rows,
      tasks: [
        num('What is the plus/minus term for a 95% confidence interval for the mean tip? Three decimal places.', Math.round(e * 1000) / 1000, 3, 0.004, 'Plus/minus term = z × s/√n with z = 1.96. In Sheets: =CONFIDENCE.NORM(0.05, STDEV.S(D2:D81), 80).', [`x̄ = ${f(xb, 3)}, s = ${f(s, 3)}`, `1.96 × ${f(s, 3)}/√80 = ${f(e, 3)}`]),
        num('What is the upper limit of that 95% interval, in USD? Two decimal places.', r2(xb + e), 2, 0.011, 'Upper limit = x̄ + plus/minus term.', [`${f(xb, 3)} + ${f(e, 3)} = ${f(xb + e)}`]),
        num('What share of trips were paid by card (p′)? Four decimal places.', Math.round(pp * 1e4) / 1e4, 4, 0.0006, 'p′ = x/n. In Sheets: =COUNTIF(B2:B81, "card") / 80.', [`x = ${x} card trips, p′ = ${x}/80 = ${f(pp, 4)}`]),
        num('What is the lower limit of the 95% interval for the card share? Four decimal places.', Math.round((pp - ep) * 1e4) / 1e4, 4, 0.002, 'p′ − z√(p′q′/n), with q′ = 1 − p′.', [`√(${f(pp, 4)} × ${f(1 - pp, 4)}/80) = ${f(Math.sqrt(pp * (1 - pp) / n), 4)}`, `${f(pp, 4)} − 1.96 × ${f(Math.sqrt(pp * (1 - pp) / n), 4)} = ${f(pp - ep, 4)}`])
      ] };
  })();

  /* Chapter 10: weekend against weekday tip percentages */
  (() => {
    const r = rng(1010), we = Array.from({ length: 35 }, () => r1(15.5 + 4.2 * normal(r))), wd = Array.from({ length: 45 }, () => r1(13.4 + 3.1 * normal(r)));
    const m1 = mean(we), m2 = mean(wd), s1 = sd(we), s2 = sd(wd), n1 = we.length, n2 = wd.length, v1 = s1 * s1 / n1, v2 = s2 * s2 / n2;
    const t = (m1 - m2) / Math.sqrt(v1 + v2), df = (v1 + v2) ** 2 / (v1 * v1 / (n1 - 1) + v2 * v2 / (n2 - 1)), p = 2 * (1 - S.tCdf(Math.abs(t), df));
    const rows = we.map((v, i) => ({ trip: i + 1, day: 'weekend', tip_pct: v })).concat(wd.map((v, i) => ({ trip: n1 + i + 1, day: 'weekday', tip_pct: v })));
    A[10] = { title: 'Do weekend riders tip a different percentage?', sec: '10.1', intro: 'Tip as a percentage of fare for 35 weekend and 45 weekday card trips. Test H₀: μ₁ = μ₂ against Hₐ: μ₁ ≠ μ₂ at the 5% level with the Aspin-Welch t-test.', cols: ['trip', 'day', 'tip_pct'], rows,
      tasks: [
        num('What is the test statistic t? Two decimal places.', r2(t), 2, 0.02, 't = (x̄₁ − x̄₂)/√(s₁²/n₁ + s₂²/n₂).', [`Weekend: x̄₁ = ${f(m1)}, s₁ = ${f(s1)}, n₁ = ${n1}`, `Weekday: x̄₂ = ${f(m2)}, s₂ = ${f(s2)}, n₂ = ${n2}`, `t = ${f(m1 - m2)}/√(${f(v1, 4)} + ${f(v2, 4)}) = ${f(t)}`]),
        num('What are the Aspin-Welch degrees of freedom, before rounding? One decimal place.', r1(df), 1, 0.3, 'df = (s₁²/n₁ + s₂²/n₂)² / [(s₁²/n₁)²/(n₁ − 1) + (s₂²/n₂)²/(n₂ − 1)].', [`df = ${f(df, 1)}`]),
        num('What is the two-tailed p-value? Four decimal places.', Math.round(p * 1e4) / 1e4, 4, 0.003, 'Twice the area beyond |t| under Student’s t with those degrees of freedom. In Sheets: =T.TEST(C2:C36, C37:C81, 2, 3).', [`p-value = 2 × P(t > ${f(Math.abs(t))}) = ${f(p, 4)}`]),
        mc('What is the decision at the 5% level?', ['Reject H₀: the tip percentages differ', 'Do not reject H₀: no evidence of a difference'], p < 0.05 ? 0 : 1, [`p-value ${f(p, 4)} ${p < 0.05 ? '<' : '≥'} 0.05.`])
      ] };
  })();

  /* Chapter 11: is payment type related to the time of day? */
  (() => {
    const bands = ['Morning', 'Afternoon', 'Evening', 'Night'], pc = [0.70, 0.64, 0.58, 0.48], counts = [[0, 0, 0, 0], [0, 0, 0, 0]], r = rng(1111), rows = [];
    for (let i = 0; i < 240; i++) { const b = Math.floor(r() * 4), card = r() < pc[b]; counts[card ? 0 : 1][b]++; rows.push({ trip: i + 1, time_band: bands[b], payment: card ? 'card' : 'cash' }); }
    const rt = counts.map(r0 => r0.reduce((s, x) => s + x, 0)), ct = bands.map((_, j) => counts[0][j] + counts[1][j]), N = 240;
    let chi = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const E = rt[i] * ct[j] / N; chi += (counts[i][j] - E) ** 2 / E; }
    const e02 = rt[0] * ct[2] / N;
    A[11] = { title: 'Is payment type related to the time of day?', sec: '11.4', intro: `240 trips by time band and payment type. Test whether payment type is independent of time of day at the 5% level. Card trips: ${bands.map((b, j) => `${b} ${counts[0][j]}`).join(', ')}; cash trips: ${bands.map((b, j) => `${b} ${counts[1][j]}`).join(', ')}.`, cols: ['trip', 'time_band', 'payment'], rows,
      tasks: [
        num('What is the expected count of card trips in the Evening band? Two decimal places.', r2(e02), 2, 0.011, 'E = (row total)(column total)/total surveyed.', [`Card row total ${rt[0]}, Evening column total ${ct[2]}`, `E = ${rt[0]} × ${ct[2]} / 240 = ${f(e02)}`]),
        num('What is the test statistic χ²? Two decimal places.', r2(chi), 2, 0.05, 'Σ(O − E)²/E over all 8 cells. In Sheets, CHISQ.TEST gives the p-value from the observed and expected tables.', [`χ² = ${f(chi)}`]),
        num('How many degrees of freedom does the test have?', 3, 0, 0.01, 'df = (rows − 1)(columns − 1).', ['(2 − 1)(4 − 1) = 3']),
        mc('The critical value for α = 0.05 and df = 3 is 7.815. What is the decision?', ['Reject H₀: payment type depends on time of day', 'Do not reject H₀: no evidence of a relationship'], chi > 7.815 ? 0 : 1, [`χ² = ${f(chi)} ${chi > 7.815 ? '>' : '≤'} 7.815.`])
      ] };
  })();

  /* Chapter 12: fare per km across three time bands */
  (() => {
    const r = rng(1212), names = ['Morning', 'Evening', 'Night'], mus = [1.62, 1.78, 1.70], groups = mus.map(m => Array.from({ length: 8 }, () => r2(m + 0.14 * normal(r))));
    const all = groups.flat(), gm = mean(all), k = 3, n = all.length;
    const ssb = groups.reduce((s, g) => s + g.length * (mean(g) - gm) ** 2, 0), ssw = groups.reduce((s, g) => s + g.reduce((t, x) => t + (x - mean(g)) ** 2, 0), 0);
    const F = (ssb / (k - 1)) / (ssw / (n - k));
    const rows = groups.flatMap((g, i) => g.map((v, j) => ({ trip: i * 8 + j + 1, time_band: names[i], fare_per_km: v })));
    A[12] = { title: 'Does fare per km differ across times of day?', sec: '12.2–12.3', intro: 'Fare per km for 8 trips in each of three time bands. Test H₀: all three means are equal, with a one-way ANOVA at the 5% level.', cols: ['trip', 'time_band', 'fare_per_km'], rows,
      tasks: [
        num('What is the grand mean of all 24 values? Three decimal places.', Math.round(gm * 1000) / 1000, 3, 0.002, 'Add all 24 values and divide by 24.', [`Grand mean = ${f(gm, 3)}`]),
        num('What is the F statistic? Two decimal places.', r2(F), 2, 0.05, 'F = MS(between)/MS(within), with MS = SS/df; df between = k − 1 = 2, df within = n − k = 21.', [`SS(between) = ${f(ssb, 4)}, SS(within) = ${f(ssw, 4)}`, `F = (${f(ssb, 4)}/2)/(${f(ssw, 4)}/21) = ${f(F)}`]),
        mc('The critical value F(2, 21) at α = 0.05 is 3.47. What is the decision?', ['Reject H₀: at least one mean differs', 'Do not reject H₀: no evidence the means differ'], F > 3.47 ? 0 : 1, [`F = ${f(F)} ${F > 3.47 ? '>' : '≤'} 3.47.`])
      ] };
  })();

  /* Chapter 13: how much does each extra km add to the fare? */
  (() => {
    const r = rng(1313), rows = Array.from({ length: 20 }, (_, i) => { const t = trip(r, i); return { trip: i + 1, distance_km: t.d, fare_usd: t.fare }; });
    const x = rows.map(t => t.distance_km), y = rows.map(t => t.fare_usd), mx = mean(x), my = mean(y);
    const sxy = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0), sxx = x.reduce((s, v) => s + (v - mx) ** 2, 0), syy = y.reduce((s, v) => s + (v - my) ** 2, 0);
    const b1 = sxy / sxx, b0 = my - b1 * mx, rr = sxy / Math.sqrt(sxx * syy), yh = b0 + b1 * 6;
    A[13] = { title: 'How much does each extra km add to the fare?', sec: '13.1–13.6', intro: '20 trips with distance and fare. Fit the least-squares line ŷ = b₀ + b₁x, with distance as x and fare as y.', cols: ['trip', 'distance_km', 'fare_usd'], rows,
      tasks: [
        num('What is the correlation coefficient r? Four decimal places.', Math.round(rr * 1e4) / 1e4, 4, 0.002, 'In Sheets: =CORREL(B2:B21, C2:C21).', [`r = ${f(rr, 4)}`]),
        num('What is the slope b₁, in USD per km? Three decimal places.', Math.round(b1 * 1000) / 1000, 3, 0.005, 'b₁ = r × s_y/s_x. In Sheets: =SLOPE(C2:C21, B2:B21).', [`b₁ = ${f(rr, 4)} × ${f(sd(y), 3)}/${f(sd(x), 3)} = ${f(b1, 3)}`]),
        num('What is the intercept b₀, in USD? Two decimal places.', r2(b0), 2, 0.03, 'b₀ = ȳ − b₁x̄. In Sheets: =INTERCEPT(C2:C21, B2:B21).', [`b₀ = ${f(my)} − ${f(b1, 3)} × ${f(mx)} = ${f(b0)}`]),
        num('What fare does the line predict for a 6 km trip? Two decimal places.', r2(yh), 2, 0.05, 'Put x = 6 into ŷ = b₀ + b₁x. In Sheets: =FORECAST(6, C2:C21, B2:B21).', [`ŷ = ${f(b0)} + ${f(b1, 3)} × 6 = ${f(yh)}`])
      ] };
  })();
  window.ACTS = A;
})();
