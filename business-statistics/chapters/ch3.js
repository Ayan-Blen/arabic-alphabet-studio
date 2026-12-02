/* Chapter 3: Probability Topics. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations follow the book's definitions and rules; all problems are generated. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch3', num: 3, title: 'Probability topics', bookTitle: 'Probability Topics', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s) => { ch.skills[id] = s; ch.sections.find(x => x.id === s.section).skills.push(id); };
  sec('3.1', 'Terminology', '3-1-terminology');
  sec('3.2', 'Independent and mutually exclusive events', '3-2-independent-and-mutually-exclusive-events');
  sec('3.3', 'Two basic rules', '3-3-two-basic-rules-of-probability');
  sec('3.4', 'Contingency tables and trees', '3-4-contingency-tables-and-probability-trees');
  sec('3.5', 'Venn diagrams', '3-5-venn-diagrams');

  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (a, b) => { const g = gcd(a, b) || 1; return `${a / g}/${b / g}`; };
  const fd = (U, a, b) => `${frac(a, b)} ≈ ${U.fx(a / b, 3)}`;
  const p2 = (U, x) => U.fx(x, 2);
  const tbl = (U, head, rows) => `<div class="m-scroll"><table class="m-table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const setTxt = a => `{${a.join(', ')}}`;
  const EV = [
    ['even', x => x % 2 === 0], ['odd', x => x % 2 === 1], ['a multiple of 3', x => x % 3 === 0], ['a multiple of 4', x => x % 4 === 0],
    ['greater than K', null], ['less than K', null]
  ];
  const mkEvent = (U, N, used) => {
    for (;;) {
      const e = U.pick(EV); if (used && e[0] === used) continue;
      if (e[1]) return { name: e[0], f: e[1] };
      const K = U.R(3, N - 3); return e[0].startsWith('greater') ? { name: `greater than ${K}`, f: x => x > K } : { name: `less than ${K}`, f: x => x < K };
    }
  };
  const S1 = N => Array.from({ length: N }, (_, i) => i + 1);

  /* ================= 3.1 ================= */
  skill('p1-space', {
    title: 'Outcomes, sample spaces and events', section: '3.1',
    explain: `<p>An <b>experiment</b> is a planned operation carried out under controlled conditions; if the result is not predetermined it is a chance experiment. An <b>outcome</b> is a result of an experiment. The <b>sample space</b> S is the set of all possible outcomes, shown as a list, a tree diagram or a Venn diagram. An <b>event</b> is any combination of outcomes, written with a capital letter such as A.</p><p>The <b>probability</b> P(A) is the long-term relative frequency of the event, a number between 0 and 1 inclusive. When all outcomes are <b>equally likely</b>, P(A) = (number of outcomes in A) ÷ (number of outcomes in S). Flipping two fair coins: S = {HH, TH, HT, TT}; for A = exactly one head, P(A) = 2/4. A coin or die whose outcomes are not equally likely is <b>biased</b>.</p><p>The <b>law of large numbers</b>: as the number of repetitions grows, the relative frequency tends toward the theoretical probability.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) {
        const t = U.R(0, 2);
        if (t === 0) { const N = U.R(12, 30), e = mkEvent(U, N), A = S1(N).filter(e.f); if (!A.length) return this.gen(U);
          return U.num({ q: `<p>A box holds ${N} raffle tickets numbered 1 to ${N}. One ticket is drawn at random.</p><p>What is the probability that the number is ${e.name}?</p>`, ans: A.length / N, fmt: 'dec', tol: 0.005, ph: 'e.g. 3/10 or 0.3', show: fd(U, A.length, N),
            hint: 'Count the outcomes in the event and divide by the outcomes in S.', hint2: `S has ${N} equally likely outcomes.`,
            errs: [{ v: A.length, msg: `That is the count. Divide by the ${N} outcomes in S.` }, { v: (N - A.length) / N, msg: 'That is the probability that it does not happen.' }],
            steps: [`S = {1, 2, …, ${N}}: ${N} equally likely outcomes.`, `Outcomes ${e.name}: ${setTxt(A)}, ${A.length} of them.`, `P = ${fd(U, A.length, N)}.`] }); }
        const coins = t === 1, ev = coins ? U.pick([['exactly one head', 2, 4], ['at least one head', 3, 4], ['no heads', 1, 4], ['at most one tail', 3, 4], ['two heads', 1, 4]]) : U.pick([['at least five', 2, 6], ['an even number', 3, 6], ['a prime number', 3, 6], ['less than three', 2, 6], ['a seven', 0, 6]]);
        return U.num({ q: `<p>${coins ? 'Two fair coins are flipped.' : 'One fair six-sided die is rolled.'}</p><p>What is the probability of ${ev[0]}?</p>`, ans: ev[1] / ev[2], fmt: 'dec', tol: 0.005, show: ev[1] ? fd(U, ev[1], ev[2]) : '0',
          hint: 'List the sample space and count the outcomes in the event.', hint2: coins ? 'S = {HH, TH, HT, TT}.' : 'S = {1, 2, 3, 4, 5, 6}.',
          errs: ev[1] ? [{ v: (ev[2] - ev[1]) / ev[2], msg: 'That is the probability of the complement.' }] : [],
          steps: [coins ? 'S = {HH, TH, HT, TT}, 4 equally likely outcomes.' : 'S = {1, 2, 3, 4, 5, 6}, 6 equally likely outcomes.', `${ev[1]} outcome${ev[1] === 1 ? '' : 's'} give${ev[1] === 1 ? 's' : ''} ${ev[0]}.`, `P = ${ev[1] ? fd(U, ev[1], ev[2]) : '0: it cannot happen'}.`] });
      }
      if (k === 1) {
        const kk = U.R(2, 3), n = Math.pow(2, kk);
        return U.num({ q: `<p>A fair coin is flipped ${kk} times and the sequence of heads and tails is recorded.</p><p>How many outcomes are in the sample space?</p>`, ans: n, fmt: 'count', tol: 0, show: String(n),
          hint: 'List every possible sequence, or draw a tree.', hint2: 'Each flip doubles the number of sequences.',
          errs: [{ v: kk + 1, msg: 'That counts the possible numbers of heads, not the sequences.' }, { v: 2 * kk, msg: 'Each flip doubles the count; it does not add 2.' }],
          steps: [kk === 2 ? 'S = {HH, HT, TH, TT}.' : 'S = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}.', 'Count the sequences.', `${n} outcomes.`] });
      }
      if (k === 2) {
        const Q = U.pick([
          ['the sample space', 'All customers on the list', ['The customer who is picked', 'Customers who spent more than 50,000 KZT last month', 'The chance of picking a premium customer']],
          ['an outcome', 'The customer who is picked', ['All customers on the list', 'Customers who spent more than 50,000 KZT last month', 'The chance of picking a premium customer']],
          ['an event', 'Customers who spent more than 50,000 KZT last month', ['All customers on the list', 'The chance of picking a premium customer', 'Picking customers under controlled conditions']]
        ]);
        const why = {}; Q[2].forEach(b => { why[b] = 'Sample space: all possible outcomes. Outcome: one result. Event: a combination of outcomes.'; });
        return U.mc({ q: `<p>A marketing analyst picks one customer at random from the CRM list.</p><p>Which of these is ${Q[0]}?</p>`, ok: Q[1], bad: Q[2], why,
          hint: 'Sample space = all possible outcomes; outcome = one result; event = a combination of outcomes.', hint2: 'An event is a group of outcomes that share something.',
          steps: ['The sample space is the set of all possible outcomes.', 'An outcome is one result; an event is any combination of outcomes.', `So ${Q[0]} is: ${Q[1].toLowerCase()}.`] });
      }
      const n1 = U.R(8, 12), a1 = U.R(Math.round(n1 * 0.6), n1), n2 = U.R(15, 40) * 100, pr = U.R(78, 92) / 100, a2 = Math.round(n2 * pr);
      const ok = `${U.fx(a2 / n2, 2)}, from the ${U.fx(n2)} deliveries`, bad = [`${U.fx(a1 / n1, 2)}, from the first ${n1} deliveries`, 'The average of the two rates', '0.5, because a delivery is either on time or not'], why = {};
      if (Math.abs(a1 / n1 - a2 / n2) < 0.03) return this.gen(U);
      bad.forEach(b => { why[b] = 'By the law of large numbers, the relative frequency over many repetitions is the better estimate.'; });
      return U.mc({ q: `<p>A new courier was on time for ${a1} of the first ${n1} deliveries, and for ${U.fx(a2)} of ${U.fx(n2)} deliveries over the year.</p><p>Which is the better estimate of the probability the courier is on time?</p>`, ok, bad, why,
        hint: 'Think about the law of large numbers.', hint2: 'Relative frequency tends toward the probability as repetitions grow.',
        steps: ['The law of large numbers: relative frequency tends toward the probability as the number of repetitions grows.', `${U.fx(n2)} deliveries is far more than ${n1}.`, `So ${U.fx(a2 / n2, 2)} is the better estimate.`] });
    }
  });

  skill('p1-andor', {
    title: 'AND, OR and complement', section: '3.1',
    explain: `<p>An outcome is in the event <b>A OR B</b> (A ∪ B, the union) if it is in A, in B, or in both. It is in <b>A AND B</b> (A ∩ B, the intersection) if it is in both. With A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7, 8}: A ∪ B = {1, 2, 3, 4, 5, 6, 7, 8} and A ∩ B = {4, 5}.</p><p>The <b>complement</b> of A, written A′, is all outcomes not in A. P(A) + P(A′) = 1, so P(A′) = 1 − P(A).</p>`,
    gen(U) {
      const N = U.R(12, 20), S = S1(N), e1 = mkEvent(U, N), e2 = mkEvent(U, N, e1.name), A = S.filter(e1.f), B = S.filter(e2.f), I = A.filter(x => B.includes(x)), Un = S.filter(x => A.includes(x) || B.includes(x)), k = U.R(0, 2);
      if (!A.length || !B.length || !I.length || I.length === A.length && I.length === B.length) return this.gen(U);
      const intro = `<p>One whole number is chosen at random from 1 to ${N}. A = the number is ${e1.name}: ${setTxt(A)}. B = the number is ${e2.name}: ${setTxt(B)}.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is P(A AND B)?</p>', ans: I.length / N, fmt: 'dec', tol: 0.005, show: fd(U, I.length, N),
        hint: 'A AND B: outcomes in both A and B.', hint2: `Outcomes in both: ${setTxt(I)}.`,
        errs: [{ v: Un.length / N, msg: 'That is A OR B. AND needs outcomes in both.' }, { v: I.length, msg: `Divide the count by ${N}.` }],
        steps: [`A ∩ B = ${setTxt(I)}.`, `${I.length} of ${N} outcomes.`, `P(A AND B) = ${fd(U, I.length, N)}.`] });
      if (k === 1) return U.num({ q: intro + '<p>What is P(A OR B)?</p>', ans: Un.length / N, fmt: 'dec', tol: 0.005, show: fd(U, Un.length, N),
        hint: 'A OR B: outcomes in A, in B, or in both. Count each outcome once.', hint2: `${A.length} in A, ${B.length} in B, ${I.length} in both.`,
        errs: [{ v: (A.length + B.length) / N, msg: `Outcomes in both were counted twice. Subtract the ${I.length} in A ∩ B.` }, { v: I.length / N, msg: 'That is A AND B.' }],
        steps: [`A ∪ B = ${setTxt(Un)}.`, `${Un.length} of ${N} outcomes (${A.length} + ${B.length} − ${I.length}).`, `P(A OR B) = ${fd(U, Un.length, N)}.`] });
      return U.num({ q: intro + '<p>What is P(A′), the probability of the complement of A?</p>', ans: (N - A.length) / N, fmt: 'dec', tol: 0.005, show: fd(U, N - A.length, N),
        hint: "P(A′) = 1 − P(A).", hint2: `P(A) = ${A.length}/${N}.`,
        errs: [{ v: A.length / N, msg: 'That is P(A). The complement is everything not in A.' }, { v: (N - B.length) / N, msg: 'That is the complement of B.' }],
        steps: [`P(A) = ${frac(A.length, N)}.`, 'P(A′) = 1 − P(A).', `P(A′) = ${fd(U, N - A.length, N)}.`] });
    }
  });

  skill('p1-cond', {
    title: 'Conditional probability', section: '3.1',
    explain: `<p>P(A|B) is the probability that A occurs given that B has already occurred. A condition reduces the sample space to B. The formula is P(A|B) = P(A AND B) / P(B), where P(B) &gt; 0.</p><p>Roll a fair die. A = the face is 2 or 3, B = the face is even, {2, 4, 6}. Counting only within B: one outcome (2) out of three, so P(A|B) = 1/3. By the formula: (1/6) ÷ (3/6) = 1/3.</p>`,
    gen(U) {
      if (Math.random() < 0.5) {
        const N = U.R(12, 20), S = S1(N), e1 = mkEvent(U, N), e2 = mkEvent(U, N, e1.name), A = S.filter(e1.f), B = S.filter(e2.f), I = A.filter(x => B.includes(x));
        if (!I.length || I.length === B.length || A.length === I.length && B.length === I.length) return this.gen(U);
        return U.num({ q: `<p>One whole number is chosen at random from 1 to ${N}. A = the number is ${e1.name}. B = the number is ${e2.name}: ${setTxt(B)}.</p><p>What is P(A|B)?</p>`, ans: I.length / B.length, fmt: 'dec', tol: 0.005, show: fd(U, I.length, B.length),
          hint: 'Given B, the sample space shrinks to B.', hint2: `B has ${B.length} outcomes. How many of them are ${e1.name}?`,
          errs: [{ v: I.length / N, msg: 'That is P(A AND B). Given B, count only within B.' }, { v: I.length / A.length, msg: 'That is P(B|A). Count within B, not within A.' }],
          steps: [`Given B, the sample space is ${setTxt(B)}: ${B.length} outcomes.`, `Of these, ${e1.name}: ${setTxt(I)}, ${I.length} of them.`, `P(A|B) = ${fd(U, I.length, B.length)}.`] });
      }
      const pb = U.R(20, 70) / 100, pab = U.R(5, Math.round(pb * 100) - 3) / 100, ans = pab / pb;
      const T = U.pick([['a customer uses the mobile app', 'a customer makes a repeat purchase'], ['a ride is booked in the evening', 'a ride has surge pricing'], ['an invoice is from a corporate client', 'an invoice is paid late']]);
      return U.num({ q: `<p>For a randomly chosen record, the probability that ${T[1]} is ${p2(U, pb)}, and the probability that ${T[0]} AND ${T[1]} is ${p2(U, pab)}.</p><p>Given that ${T[1]}, what is the probability that ${T[0]}?</p>`, ans, fmt: 'dec', tol: 0.005, show: U.fx(ans, 3),
        hint: 'P(A|B) = P(A AND B) / P(B).', hint2: `${p2(U, pab)} ÷ ${p2(U, pb)}.`,
        errs: [{ v: pab * pb, msg: 'Divide P(A AND B) by P(B); do not multiply.' }, { v: pab, msg: 'That is P(A AND B). Divide it by P(B).' }],
        steps: ['P(A|B) = P(A AND B) / P(B).', `${p2(U, pab)} ÷ ${p2(U, pb)}.`, `= ${U.fx(ans, 3)}.`] });
    }
  });

  skill('p1-odds', {
    title: 'Odds', section: '3.1',
    explain: `<p>The <b>odds</b> of an event are P(A) / (1 − P(A)), where P(A) is the probability of success. Odds are written as "numerator to denominator". With odds of 2 to 1, winning is twice as likely as losing; the book gives the probability of winning as 0.66. A probability of winning of 0.60 gives odds in favour of winning of 3 to 2.</p><p>Odds are useful for gambling payoffs but not for probability or statistical theory.</p>`,
    gen(U) {
      const a = U.R(1, 9), b = U.R(1, 9);
      if (a === b || gcd(a, b) !== 1) return this.gen(U);
      if (Math.random() < 0.5) {
        const p = a / (a + b);
        return U.num({ q: `<p>The odds that a new product launch succeeds are ${a} to ${b}.</p><p>What is the probability that it succeeds?</p>`, ans: p, fmt: 'dec', tol: 0.007, show: fd(U, a, a + b),
          hint: `Odds of ${a} to ${b} mean ${a} successes for every ${b} failures.`, hint2: `Probability = ${a} ÷ (${a} + ${b}).`,
          errs: [{ v: a / b, msg: 'That is the odds as a number. Probability divides by the total, a + b.' }, { v: b / (a + b), msg: 'That is the probability of failure.' }],
          steps: [`${a} to ${b}: ${a} successes for every ${b} failures, out of ${a + b}.`, `P = ${a}/(${a} + ${b}).`, `= ${fd(U, a, a + b)}.`] });
      }
      const p = a / (a + b), odds = p / (1 - p);
      return U.num({ q: `<p>The probability that a client renews a contract is ${U.fx(p, 4).replace(/0+$/, '').replace(/\.$/, '')}.</p><p>What are the odds of renewal, as a single number (P ÷ (1 − P))? Two decimal places.</p>`, ans: odds, fmt: 'num', tol: 0.006, show: `${U.fx(odds, 2)} (${a} to ${b})`,
        hint: 'Odds = P(A) / (1 − P(A)).', hint2: `1 − P = ${U.fx(1 - p, 4)}.`,
        errs: [{ v: (1 - p) / p, msg: 'That is the odds against. Put P on top.' }, { v: p, msg: 'That is the probability. Divide it by 1 − P.' }],
        steps: [`P = ${U.fx(p, 4)}, 1 − P = ${U.fx(1 - p, 4)}.`, `Odds = ${U.fx(p, 4)} ÷ ${U.fx(1 - p, 4)} = ${U.fx(odds, 2)}.`, `That is ${a} to ${b}.`] });
    }
  });

  /* ================= 3.2 ================= */
  const nice2 = (U, x) => U.fx(x, 4).replace(/0+$/, '').replace(/\.$/, '');
  skill('p2-indep', {
    title: 'Independent events', section: '3.2',
    explain: `<p>Events A and B are <b>independent</b> if knowing that one occurred does not change the chance that the other occurs. Otherwise they are <b>dependent</b>. To show independence, show any one of these: P(A|B) = P(A); P(B|A) = P(B); P(A AND B) = P(A)P(B). If it is not known whether events are independent, assume they are dependent until shown otherwise.</p><p>When sampling <b>with replacement</b>, each item is put back before the next pick, so the picks are independent. When sampling <b>without replacement</b>, each item is picked at most once, so later probabilities depend on earlier picks and the events are dependent.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0 || k === 1) {
        const pa = U.R(2, 8) / 10, pb = U.R(2, 8) / 10, ind = Math.random() < 0.5;
        let pab = +(pa * pb).toFixed(4); if (!ind) { pab = +(pa * pb + U.pick([-1, 1]) * U.R(3, 9) / 100).toFixed(2); if (pab <= 0 || pab >= Math.min(pa, pb)) pab = +(Math.min(pa, pb) - 0.02).toFixed(2); if (Math.abs(pab - pa * pb) < 0.01) return this.gen(U); }
        if (k === 0) {
          const ok = ind ? 'Independent: P(A AND B) = P(A)P(B)' : 'Dependent: P(A AND B) ≠ P(A)P(B)', bad = [ind ? 'Dependent: P(A AND B) ≠ P(A)P(B)' : 'Independent: P(A AND B) = P(A)P(B)', 'Independent: P(A AND B) is not zero', 'Dependent: P(A AND B) is not zero'], why = {};
          bad.forEach(b => { why[b] = `Compare P(A AND B) = ${nice2(U, pab)} with P(A)P(B) = ${nice2(U, pa * pb)}. Whether it is zero is about mutual exclusivity, not independence.`; });
          return U.mc({ q: `<p>For a randomly chosen order: A = paid by card, B = delivered on the same day. P(A) = ${nice2(U, pa)}, P(B) = ${nice2(U, pb)}, P(A AND B) = ${nice2(U, pab)}.</p><p>Are A and B independent?</p>`, ok, bad, why,
            hint: 'Compare P(A AND B) with P(A) × P(B).', hint2: `P(A)P(B) = ${nice2(U, pa)} × ${nice2(U, pb)}.`,
            steps: [`P(A)P(B) = ${nice2(U, pa)} × ${nice2(U, pb)} = ${nice2(U, pa * pb)}.`, `P(A AND B) = ${nice2(U, pab)}.`, ind ? 'Equal, so A and B are independent.' : 'Not equal, so A and B are dependent.'] });
        }
        const pagb = pab / pb, okv = ind;
        const ok = okv ? 'Independent: P(A|B) = P(A)' : 'Dependent: P(A|B) ≠ P(A)', bad = [okv ? 'Dependent: P(A|B) ≠ P(A)' : 'Independent: P(A|B) = P(A)', 'Independent: P(A|B) is less than 1', 'Dependent: P(A|B) is greater than 0'], why = {};
        bad.forEach(b => { why[b] = `Compare P(A|B) = ${U.fx(pagb, 3)} with P(A) = ${nice2(U, pa)}.`; });
        return U.mc({ q: `<p>For a randomly chosen driver: A = works night shifts, B = drives an electric car. P(A) = ${nice2(U, pa)} and P(A|B) = ${U.fx(pagb, 3)}.</p><p>Are A and B independent?</p>`, ok, bad, why,
          hint: 'Independent means knowing B does not change the chance of A.', hint2: 'Compare P(A|B) with P(A).',
          steps: [`P(A|B) = ${U.fx(pagb, 3)}; P(A) = ${nice2(U, pa)}.`, okv ? 'They are equal: knowing B does not change the chance of A.' : 'They differ: knowing B changes the chance of A.', okv ? 'So A and B are independent.' : 'So A and B are dependent.'] });
      }
      if (k === 2) {
        const rep = Math.random() < 0.5, n = U.R(8, 20), d = U.R(2, 5);
        const ok = rep ? 'Independent, because the first part is put back' : 'Dependent, because the first part is not put back', bad = [rep ? 'Dependent, because the first part is put back' : 'Independent, because the first part is not put back', 'Independent, because each part can be picked only once', 'Dependent, because every part is equally likely'], why = {};
        bad.forEach(b => { why[b] = 'With replacement the picks are independent; without replacement they are dependent.'; });
        return U.mc({ q: `<p>A bin holds ${n} parts, ${d} of them faulty. An inspector picks one part at random, ${rep ? 'records it and puts it back' : 'records it and keeps it aside'}, then picks a second part.</p><p>Are the results of the two picks independent?</p>`, ok, bad, why,
          hint: 'Does the first pick change what is in the bin for the second pick?', hint2: 'With replacement → independent; without → dependent.',
          steps: [rep ? 'The first part goes back, so the bin is the same for the second pick.' : 'The first part stays out, so the bin changes for the second pick.', rep ? 'Sampling with replacement gives independent picks.' : 'Sampling without replacement gives dependent picks.', `So: ${ok.toLowerCase()}.`] });
      }
      const pa = U.R(10, 90) / 100, pb = U.R(10, 90) / 100, ans = pa * pb;
      return U.num({ q: `<p>The probability that a server fails this month is ${p2(U, pa)}, and the probability that the backup link fails is ${p2(U, pb)}. The two failures are independent.</p><p>What is the probability that both fail?</p>`, ans, fmt: 'dec', tol: 0.0005, show: U.fx(ans, 4),
        hint: 'For independent events, P(A AND B) = P(A)P(B).', hint2: `${p2(U, pa)} × ${p2(U, pb)}.`,
        errs: [{ v: pa + pb, msg: 'Multiply the probabilities for AND; do not add them.' }, { v: pa + pb - pa * pb, msg: 'That is P(A OR B).' }],
        steps: ['Independent, so P(A AND B) = P(A)P(B).', `${p2(U, pa)} × ${p2(U, pb)}.`, `= ${U.fx(ans, 4)}.`] });
    }
  });

  const CL4 = ['Independent, but not mutually exclusive', 'Mutually exclusive, but not independent', 'Both independent and mutually exclusive', 'Neither independent nor mutually exclusive'];
  skill('p2-classify', {
    title: 'Mutually exclusive or independent?', section: '3.2',
    explain: `<p>Events A and B are <b>mutually exclusive</b> if they cannot occur at the same time: they share no outcomes, so P(A AND B) = 0. If it is not known whether events are mutually exclusive, assume they are not until shown otherwise.</p><p>Roll a die: C = {3, 5} and D = {2, 4} are mutually exclusive. C = {3, 5} and E = {1, 2, 3, 4} are not, since P(C AND E) = 1/6.</p><p>Independence is a different idea: P(A AND B) = P(A)P(B). Events can be independent but not mutually exclusive (P(C) = 0.75, P(D) = 0.3, P(C AND D) = 0.225), or mutually exclusive but dependent (P(A) = 3/12, P(B) = 1/12, P(A AND B) = 0 ≠ 1/48).</p>`,
    gen(U) {
      const pa = U.R(2, 7) / 10, pb = U.R(2, 7) / 10, t = U.R(0, 2);
      let pab = t === 0 ? +(pa * pb).toFixed(4) : t === 1 ? 0 : +(pa * pb + U.pick([-1, 1]) * U.R(3, 8) / 100).toFixed(2);
      if (t === 2 && (pab <= 0 || pab >= Math.min(pa, pb) || Math.abs(pab - pa * pb) < 0.01)) return this.gen(U);
      const ok = CL4[[0, 1, 3][t]], bad = CL4.filter(x => x !== ok), why = {};
      bad.forEach(b => { why[b] = `P(A AND B) = ${nice2(U, pab)}: ${pab === 0 ? 'zero, so mutually exclusive' : 'not zero, so not mutually exclusive'}. P(A)P(B) = ${nice2(U, pa * pb)}: ${Math.abs(pab - pa * pb) < 1e-9 ? 'equal, so independent' : 'not equal, so not independent'}.`; });
      return U.mc({ q: `<p>For a randomly chosen support ticket: A = raised by a business client, B = resolved within an hour. P(A) = ${nice2(U, pa)}, P(B) = ${nice2(U, pb)}, P(A AND B) = ${nice2(U, pab)}.</p><p>How are A and B related?</p>`, ok, bad, why,
        hint: 'Two checks: is P(A AND B) zero? Does P(A AND B) equal P(A)P(B)?', hint2: `P(A)P(B) = ${nice2(U, pa * pb)}.`,
        steps: [`Mutually exclusive? P(A AND B) = ${nice2(U, pab)} → ${pab === 0 ? 'yes' : 'no'}.`, `Independent? P(A)P(B) = ${nice2(U, pa * pb)} vs ${nice2(U, pab)} → ${t === 0 ? 'yes' : 'no'}.`, `So: ${ok.toLowerCase()}.`] });
    }
  });

  /* ================= 3.3 ================= */
  const CTXM = [
    ['a customer', 'opens the email', 'clicks the link'],
    ['a rider', 'sees a surge price', 'books the ride anyway'],
    ['a sales lead', 'gets a demo', 'signs a contract'],
    ['a parcel', 'goes through hub A', 'arrives late']
  ];
  skill('p3-mult', {
    title: 'The multiplication rule', section: '3.3',
    explain: `<p>The <b>multiplication rule</b>: P(A AND B) = P(B)P(A|B). Rearranged, it gives P(A|B) = P(A AND B)/P(B).</p><p>If A and B are independent, then P(A|B) = P(A) and the rule becomes P(A AND B) = P(A)P(B).</p><p>Carlos scores on his first shot with probability 0.65, and on his second with probability 0.90 given that the first went in: P(both) = 0.65 × 0.90 = 0.585.</p>`,
    gen(U) {
      const [who, a, b] = U.pick(CTXM), k = U.R(0, 2);
      if (k < 2) {
        const pa = U.R(20, 90) / 100, pba = U.R(10, 90) / 100, ans = pa * pba;
        return U.num({ q: `<p>The probability that ${who} ${a} is ${p2(U, pa)}. Of those that do, the probability that they ${b.replace(/s /, ' ').replace(/^arrives/, 'arrive').replace(/^books/, 'book').replace(/^signs/, 'sign').replace(/^clicks/, 'click')} is ${p2(U, pba)}.</p><p>What is the probability that ${who} ${a} AND ${b}?</p>`, ans, fmt: 'dec', tol: 0.0005, show: U.fx(ans, 4),
          hint: 'P(A AND B) = P(A)P(B|A).', hint2: `${p2(U, pa)} × ${p2(U, pba)}.`,
          errs: [{ v: pba, msg: `That is P(B|A). Multiply by P(A) = ${p2(U, pa)}.` }, { v: pa + pba - pa * pba, msg: 'That uses the addition rule. AND needs the multiplication rule.' }],
          steps: [`P(A) = ${p2(U, pa)}; P(B|A) = ${p2(U, pba)}.`, `P(A AND B) = ${p2(U, pa)} × ${p2(U, pba)}.`, `= ${U.fx(ans, 4)}.`] });
      }
      const pab = U.R(5, 40) / 100, pb = U.R(Math.round(pab * 100) + 5, 90) / 100, ans = pab / pb;
      return U.num({ q: `<p>For a randomly chosen order, P(B) = ${p2(U, pb)} that it is a weekend order, and P(A AND B) = ${p2(U, pab)} that it is a weekend order paid in cash.</p><p>Use the multiplication rule to find P(A|B), the probability an order is paid in cash given it is a weekend order.</p>`, ans, fmt: 'dec', tol: 0.005, show: U.fx(ans, 3),
        hint: 'P(A|B) = P(A AND B)/P(B).', hint2: `${p2(U, pab)} ÷ ${p2(U, pb)}.`,
        errs: [{ v: pab * pb, msg: 'Divide by P(B); do not multiply.' }],
        steps: ['P(A AND B) = P(B)P(A|B), so P(A|B) = P(A AND B)/P(B).', `${p2(U, pab)} ÷ ${p2(U, pb)}.`, `= ${U.fx(ans, 3)}.`] });
    }
  });

  skill('p3-add', {
    title: 'The addition rule', section: '3.3',
    explain: `<p>The <b>addition rule</b>: P(A OR B) = P(A) + P(B) − P(A AND B). Subtracting P(A AND B) avoids counting the overlap twice.</p><p>If A and B are mutually exclusive, P(A AND B) = 0, so P(A OR B) = P(A) + P(B). Klaus can afford only one vacation: P(New Zealand) = 0.6 and P(Alaska) = 0.35, which cannot both happen, so P(New Zealand OR Alaska) = 0.95 and P(neither) = 1 − 0.95 = 0.05.</p>`,
    gen(U) {
      const k = U.R(0, 3), pa = U.R(15, 70) / 100, pb = U.R(15, 70) / 100;
      if (k === 0) {
        const pab = U.R(3, Math.round(Math.min(pa, pb) * 100) - 2) / 100, ans = pa + pb - pab;
        if (ans > 0.98) return this.gen(U);
        return U.num({ q: `<p>For a randomly chosen shopper: P(buys online) = ${p2(U, pa)}, P(uses a discount code) = ${p2(U, pb)}, P(buys online AND uses a code) = ${p2(U, pab)}.</p><p>What is P(buys online OR uses a code)?</p>`, ans, fmt: 'dec', tol: 0.0005, show: U.fx(ans, 2),
          hint: 'P(A OR B) = P(A) + P(B) − P(A AND B).', hint2: `${p2(U, pa)} + ${p2(U, pb)} − ${p2(U, pab)}.`,
          errs: [{ v: pa + pb, msg: 'The overlap was counted twice. Subtract P(A AND B).' }, { v: pa * pb, msg: 'That is a product. OR uses the addition rule.' }],
          steps: [`P(A) + P(B) = ${p2(U, pa + pb)}.`, `Subtract P(A AND B) = ${p2(U, pab)}.`, `P(A OR B) = ${U.fx(ans, 2)}.`] });
      }
      if (k === 1 || k === 2) {
        const qa = U.R(10, 60) / 100, qb = U.R(10, Math.round((0.95 - qa) * 100)) / 100, or = qa + qb, ans = k === 1 ? or : 1 - or;
        return U.num({ q: `<p>A firm will choose exactly one supplier for a contract. P(supplier X) = ${p2(U, qa)} and P(supplier Y) = ${p2(U, qb)}.</p><p>What is the probability that it chooses ${k === 1 ? 'X OR Y' : 'neither X nor Y'}?</p>`, ans, fmt: 'dec', tol: 0.0005, show: U.fx(ans, 2),
          hint: 'Only one supplier can be chosen, so the events are mutually exclusive.', hint2: k === 1 ? 'P(A OR B) = P(A) + P(B).' : 'Neither = 1 − P(A OR B).',
          errs: k === 1 ? [{ v: qa * qb, msg: 'Mutually exclusive events cannot both happen. Add the probabilities.' }] : [{ v: or, msg: 'That is P(X OR Y). Neither is its complement.' }],
          steps: ['Exactly one supplier is chosen, so X and Y are mutually exclusive: P(X AND Y) = 0.', `P(X OR Y) = ${p2(U, qa)} + ${p2(U, qb)} = ${p2(U, or)}.`, k === 1 ? `= ${p2(U, or)}.` : `P(neither) = 1 − ${p2(U, or)} = ${p2(U, 1 - or)}.`] });
      }
      const pba = U.R(20, 90) / 100, pab = pa * pba, ans = pa + pb - pab;
      if (pab > pb || ans > 0.98) return this.gen(U);
      return U.num({ q: `<p>P(a visitor watches the demo video) = ${p2(U, pa)}. P(a visitor requests a quote) = ${p2(U, pb)}. Of those who watch the video, ${p2(U, pba)} request a quote.</p><p>What is P(watches the video OR requests a quote)? Four decimal places.</p>`, ans, fmt: 'dec', tol: 0.0005, show: U.fx(ans, 4),
        hint: 'First find P(A AND B) with the multiplication rule.', hint2: `P(A AND B) = ${p2(U, pa)} × ${p2(U, pba)} = ${U.fx(pab, 4)}.`,
        errs: [{ v: pa + pb, msg: 'Subtract P(A AND B).' }, { v: pa + pb - pa * pb, msg: 'The events are not stated to be independent. Use P(A AND B) = P(A)P(B|A).' }],
        steps: [`P(A AND B) = ${p2(U, pa)} × ${p2(U, pba)} = ${U.fx(pab, 4)}.`, `P(A OR B) = ${p2(U, pa)} + ${p2(U, pb)} − ${U.fx(pab, 4)}.`, `= ${U.fx(ans, 4)}.`] });
    }
  });

  /* ================= 3.4 ================= */
  const CT = [
    { r: ['Mobile app', 'Website'], c: ['Repeat buyer', 'One-time buyer'], what: 'customers' },
    { r: ['Day shift', 'Night shift'], c: ['Incident reported', 'No incident'], what: 'shifts' },
    { r: ['Economy', 'Comfort', 'Business'], c: ['Rated 5 stars', 'Rated below 5'], what: 'rides' }
  ];
  skill('p4-table', {
    title: 'Contingency tables', section: '3.4',
    explain: `<p>A <b>contingency table</b> shows sample counts for two variables that may be dependent, and makes conditional probabilities easy to find.</p><ul><li>Probability of one category: its row or column total ÷ the grand total.</li><li>A AND B: the cell count ÷ the grand total.</li><li>A OR B: (row total + column total − cell) ÷ the grand total.</li><li>A given B: the sample space shrinks to B's row or column, so divide the cell by that row or column total.</li></ul><p>Events are independent only if P(A AND B) = P(A)P(B).</p>`,
    gen(U) {
      const c = U.pick(CT), M = c.r.map(() => c.c.map(() => U.R(8, 90))), rt = M.map(r => r[0] + r[1]), ct = [0, 1].map(j => M.reduce((a, r) => a + r[j], 0)), g = rt.reduce((a, b) => a + b, 0);
      const i = U.R(0, c.r.length - 1), j = U.R(0, 1), k = U.R(0, 3), R = c.r[i], C = c.c[j];
      const table = tbl(U, [''].concat(c.c, ['Total']), c.r.map((r, x) => [r].concat(M[x], [rt[x]])).concat([['Total', ct[0], ct[1], g]]));
      const intro = `<p>A sample of ${g} ${c.what}:</p>`;
      if (k === 0) return U.num({ q: intro, table: table + `<p>What is P(${R})?</p>`, ans: rt[i] / g, fmt: 'dec', tol: 0.005, show: fd(U, rt[i], g),
        hint: 'Row total ÷ grand total.', hint2: `${R} row total: ${rt[i]}.`, errs: [{ v: M[i][j] / g, msg: 'Use the whole row total, not one cell.' }],
        steps: [`Row total for ${R} = ${rt[i]}.`, `Grand total = ${g}.`, `P = ${fd(U, rt[i], g)}.`] });
      if (k === 1) return U.num({ q: intro, table: table + `<p>What is P(${R} AND ${C})?</p>`, ans: M[i][j] / g, fmt: 'dec', tol: 0.005, show: fd(U, M[i][j], g),
        hint: 'Cell ÷ grand total.', hint2: `The cell for ${R} and ${C} is ${M[i][j]}.`, errs: [{ v: M[i][j] / rt[i], msg: `That is P(${C} | ${R}). AND divides by the grand total.` }, { v: M[i][j] / ct[j], msg: `That is P(${R} | ${C}). AND divides by the grand total.` }],
        steps: [`Cell = ${M[i][j]}.`, `Grand total = ${g}.`, `P = ${fd(U, M[i][j], g)}.`] });
      if (k === 2) { const n = rt[i] + ct[j] - M[i][j]; return U.num({ q: intro, table: table + `<p>What is P(${R} OR ${C})?</p>`, ans: n / g, fmt: 'dec', tol: 0.005, show: fd(U, n, g),
        hint: '(Row total + column total − cell) ÷ grand total.', hint2: `${rt[i]} + ${ct[j]} − ${M[i][j]}.`, errs: [{ v: (rt[i] + ct[j]) / g, msg: 'The shared cell was counted twice. Subtract it once.' }],
        steps: [`${rt[i]} + ${ct[j]} − ${M[i][j]} = ${n}.`, `÷ ${g}.`, `P = ${fd(U, n, g)}.`] }); }
      const byRow = Math.random() < 0.5;
      return U.num({ q: intro, table: table + `<p>What is ${byRow ? `P(${C} | ${R})` : `P(${R} | ${C})`}?</p>`, ans: M[i][j] / (byRow ? rt[i] : ct[j]), fmt: 'dec', tol: 0.005, show: fd(U, M[i][j], byRow ? rt[i] : ct[j]),
        hint: `Given ${byRow ? R : C}, the sample space shrinks to that ${byRow ? 'row' : 'column'}.`, hint2: `Divide the cell by the ${byRow ? 'row' : 'column'} total, ${byRow ? rt[i] : ct[j]}.`,
        errs: [{ v: M[i][j] / g, msg: 'That is the AND probability. Given a condition, divide by that row or column total.' }, { v: M[i][j] / (byRow ? ct[j] : rt[i]), msg: 'That divides by the wrong total: use the total of the given category.' }],
        steps: [`Given ${byRow ? R : C}: total ${byRow ? rt[i] : ct[j]}.`, `Cell = ${M[i][j]}.`, `P = ${fd(U, M[i][j], byRow ? rt[i] : ct[j])}.`] });
    }
  });

  skill('p4-tree', {
    title: 'Probability trees', section: '3.4',
    explain: `<p>A <b>tree diagram</b> shows the outcomes of a multi-step experiment as branches labelled with frequencies or probabilities. Multiply along a path to get the probability of that sequence; add across paths to combine outcomes.</p><p>Draw two balls from 11 (3 red, 8 blue). <b>With replacement</b>, P(RR) = (3/11)(3/11) = 9/121, and P(one of each) = P(RB) + P(BR) = 48/121. <b>Without replacement</b>, the second branch changes: P(RR) = (3/11)(2/10) = 6/110, and P(red second | blue first) = 3/10.</p>`,
    gen(U) {
      const T = U.pick([['parts', 'faulty', 'good'], ['receipts', 'cash', 'card'], ['applications', 'approved', 'rejected'], ['parcels', 'damaged', 'intact']]), a = U.R(2, 6), b = U.R(3, 9), n = a + b, rep = Math.random() < 0.5, k = U.R(0, 2);
      const s2 = rep ? n : n - 1, aa = rep ? a * a : a * (a - 1), ab = a * b, d = n * s2;
      const intro = `<p>A box holds ${n} ${T[0]}: ${a} ${T[1]} and ${b} ${T[2]}. Two are drawn at random ${rep ? 'with replacement' : 'without replacement'}.</p>`;
      if (k === 0) return U.num({ q: intro + `<p>What is the probability that both are ${T[1]}?</p>`, ans: aa / d, fmt: 'dec', tol: 0.0005, show: fd(U, aa, d),
        hint: 'Multiply along the path.', hint2: rep ? `(${a}/${n})(${a}/${n}).` : `(${a}/${n})(${a - 1}/${n - 1}).`,
        errs: [{ v: rep ? a * (a - 1) / (n * (n - 1)) : a * a / (n * n), msg: rep ? 'With replacement, the second draw is the same as the first.' : 'Without replacement, one fewer remains for the second draw.' }],
        steps: [`First draw: ${a}/${n}.`, `Second draw: ${rep ? `${a}/${n}` : `${a - 1}/${n - 1}`}.`, `P = ${fd(U, aa, d)}.`] });
      if (k === 1) return U.num({ q: intro + `<p>What is the probability of one ${T[1]} and one ${T[2]}, in either order?</p>`, ans: 2 * ab / d, fmt: 'dec', tol: 0.0005, show: fd(U, 2 * ab, d),
        hint: 'Add the two paths: first then second, and second then first.', hint2: `(${a}/${n})(${b}/${s2}) + (${b}/${n})(${a}/${s2}).`,
        errs: [{ v: ab / d, msg: 'That is only one order. Add the other path too.' }],
        steps: [`${T[1]} then ${T[2]}: (${a}/${n})(${b}/${s2}) = ${ab}/${d}.`, `${T[2]} then ${T[1]}: (${b}/${n})(${a}/${s2}) = ${ab}/${d}.`, `Add: ${fd(U, 2 * ab, d)}.`] });
      const ans = rep ? a / n : a / (n - 1);
      return U.num({ q: intro + `<p>Given that the first is ${T[2]}, what is the probability that the second is ${T[1]}?</p>`, ans, fmt: 'dec', tol: 0.0005, show: rep ? fd(U, a, n) : fd(U, a, n - 1),
        hint: 'Read it off the second branch after the first draw.', hint2: rep ? 'The box is the same after replacement.' : `After one ${T[2]} is removed, ${n - 1} remain.`,
        errs: [{ v: rep ? a / (n - 1) : a / n, msg: rep ? 'With replacement, all items are back in the box.' : 'Without replacement, one fewer item remains.' }, { v: (b / n) * ans, msg: 'That is P(first ' + T[2] + ' AND second ' + T[1] + '). The condition means read the second branch only.' }],
        steps: [rep ? `With replacement the box still has ${a} ${T[1]} of ${n}.` : `One ${T[2]} is out: ${a} ${T[1]} of ${n - 1} remain.`, 'Read the second branch.', `P = ${rep ? fd(U, a, n) : fd(U, a, n - 1)}.`] });
    }
  });

  /* ================= 3.5 ================= */
  const venn = (U, oa, ob, both, out, la, lb) => `<svg viewBox="0 0 320 182" role="img" aria-label="Venn diagram" style="width:100%;max-width:360px;font:600 13px var(--font-sans);fill:var(--ink)"><rect x="2" y="2" width="316" height="178" fill="none" stroke="var(--rule)"/><circle cx="120" cy="100" r="62" fill="none" stroke="var(--accent)" stroke-width="2"/><circle cx="200" cy="100" r="62" fill="none" stroke="var(--accent)" stroke-width="2"/><text x="14" y="24">A: ${la}</text><text x="306" y="24" text-anchor="end">B: ${lb}</text><text x="92" y="105" text-anchor="middle">${oa}</text><text x="160" y="105" text-anchor="middle">${both}</text><text x="228" y="105" text-anchor="middle">${ob}</text><text x="306" y="172" text-anchor="end">${out}</text></svg>`;
  skill('p5-venn', {
    title: 'Venn diagrams', section: '3.5',
    explain: `<p>A <b>Venn diagram</b> is a picture of an experiment's outcomes: a rectangle represents the sample space S, and circles or ovals represent events. The overlap of two circles is A AND B. Everything inside either circle is A OR B, with the overlap counted once. The part of A outside B is in A only, and the area outside every circle is in neither.</p><p>The same rules apply: P(A OR B) = P(A) + P(B) − P(A AND B), and P(A|B) = P(A AND B)/P(B). With P(club) = 0.40, P(part-time) = 0.50 and P(both) = 0.05: P(club OR part-time) = 0.85 and P(club | part-time) = 0.05/0.50 = 0.1.</p>`,
    gen(U) {
      const pa = U.R(20, 60) / 100, pb = U.R(20, 60) / 100, pab = U.R(3, Math.round(Math.min(pa, pb) * 100) - 3) / 100, oa = pa - pab, ob = pb - pab, or = pa + pb - pab, out = 1 - or, k = U.R(0, 3);
      if (out < 0.02) return this.gen(U);
      const L = U.pick([['Loyalty', 'Newsletter', 'is a loyalty member', 'reads the newsletter'], ['Mobile', 'Corporate', 'books on mobile', 'has a corporate account'], ['Overtime', 'Training', 'worked overtime', 'attended training']]);
      const intro = `<p>For a randomly chosen person: A = ${L[2]}, B = ${L[3]}. P(A) = ${p2(U, pa)}, P(B) = ${p2(U, pb)}, P(A AND B) = ${p2(U, pab)}.</p>`;
      if (k === 0) return U.num({ q: intro + '<p>What is P(A OR B)?</p>', ans: or, fmt: 'dec', tol: 0.0005, show: p2(U, or),
        hint: 'P(A OR B) = P(A) + P(B) − P(A AND B).', hint2: `${p2(U, pa)} + ${p2(U, pb)} − ${p2(U, pab)}.`, errs: [{ v: pa + pb, msg: 'The overlap was counted twice. Subtract P(A AND B).' }],
        steps: [`${p2(U, pa)} + ${p2(U, pb)} = ${p2(U, pa + pb)}.`, `− ${p2(U, pab)}.`, `P(A OR B) = ${p2(U, or)}.`] });
      if (k === 1) return U.num({ q: intro + '<p>What is the probability that a person is in A only, that is, in A but not in B?</p>', table: venn(U, '?', p2(U, ob), p2(U, pab), p2(U, out), L[0], L[1]), ans: oa, fmt: 'dec', tol: 0.0005, show: p2(U, oa),
        hint: 'A only is the part of A outside the overlap.', hint2: `P(A) − P(A AND B) = ${p2(U, pa)} − ${p2(U, pab)}.`, errs: [{ v: pa, msg: 'That includes the overlap. Subtract P(A AND B).' }],
        steps: [`P(A) = ${p2(U, pa)}, which includes the overlap.`, `Subtract the overlap, ${p2(U, pab)}.`, `A only = ${p2(U, oa)}.`] });
      if (k === 2) return U.num({ q: '<p>The Venn diagram shows probabilities for a randomly chosen person.</p>', table: venn(U, p2(U, oa), p2(U, ob), p2(U, pab), p2(U, out), L[0], L[1]) + `<p>What is P(${L[0]} | ${L[1]})?</p>`, ans: pab / pb, fmt: 'dec', tol: 0.005, show: U.fx(pab / pb, 3),
        hint: 'P(A|B) = P(A AND B)/P(B).', hint2: `P(B) = ${p2(U, ob)} + ${p2(U, pab)} = ${p2(U, pb)}.`,
        errs: [{ v: pab, msg: 'That is P(A AND B). Divide by P(B).' }, { v: pab / pa, msg: 'That is P(B|A). Divide by P(B), the whole B circle.' }, { v: pab / ob, msg: 'P(B) is the whole B circle, including the overlap.' }],
        steps: [`P(B) = ${p2(U, ob)} + ${p2(U, pab)} = ${p2(U, pb)}.`, `P(A AND B) = ${p2(U, pab)}.`, `P(A|B) = ${p2(U, pab)} ÷ ${p2(U, pb)} = ${U.fx(pab / pb, 3)}.`] });
      return U.num({ q: '<p>The Venn diagram shows probabilities for a randomly chosen person.</p>', table: venn(U, p2(U, oa), p2(U, ob), p2(U, pab), '?', L[0], L[1]) + '<p>What is the probability that a person is in neither circle?</p>', ans: out, fmt: 'dec', tol: 0.0005, show: p2(U, out),
        hint: 'Neither = 1 − P(A OR B).', hint2: `P(A OR B) = ${p2(U, oa)} + ${p2(U, pab)} + ${p2(U, ob)}.`, errs: [{ v: or, msg: 'That is P(A OR B). Neither is everything outside both circles.' }],
        steps: [`P(A OR B) = ${p2(U, oa)} + ${p2(U, pab)} + ${p2(U, ob)} = ${p2(U, or)}.`, 'The whole sample space has probability 1.', `Neither = 1 − ${p2(U, or)} = ${p2(U, out)}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
