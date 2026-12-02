/* Chapter 1: Sampling and Data. Content adapted from Introductory Business Statistics 2e (OpenStax, CC BY 4.0).
   Explanations are rewritten; all problems are generated. Each skill: title, section, explain (HTML), gen(U) -> problem. */
(function () {
  const BOOK = 'https://openstax.org/books/introductory-business-statistics-2e/pages/';
  const ch = { id: 'ch1', num: 1, title: 'Sampling and data', bookTitle: 'Sampling and Data', sections: [], skills: {} };
  const sec = (id, title, slug) => ch.sections.push({ id, title, url: BOOK + slug, skills: [] });
  const skill = (id, s, after) => { ch.skills[id] = s; const arr = ch.sections.find(x => x.id === s.section).skills, i = after ? arr.indexOf(after) : -1; if (i >= 0) arr.splice(i + 1, 0, id); else arr.push(id); };

  sec('1.1', 'Key terms', '1-1-definitions-of-statistics-probability-and-key-terms');
  sec('1.2', 'Data and sampling', '1-2-data-sampling-and-variation-in-data-and-sampling');
  sec('1.3', 'Measurement and frequency', '1-3-levels-of-measurement');
  sec('1.4', 'Experiments', '1-4-experimental-design-and-ethics');

  /* ---------------- 1.1 ---------------- */
  const TERMS = ['population', 'sample', 'parameter', 'statistic', 'variable', 'data'];
  const DEF = {
    population: 'the whole group you want to learn about',
    sample: 'the part of the population you actually observe',
    parameter: 'a number describing a characteristic of the whole population, which a statistic can estimate',
    statistic: 'a number calculated from the sample, used to estimate the parameter',
    variable: 'the characteristic or measurement determined for each member',
    data: 'the actual values of the variable'
  };
  const SC = [
    { n: [20, 60], ctx: n => `A ride-hailing company wants the average fare of all rides completed in Almaty last month. An analyst picks ${n} rides at random from the trip log and records each fare.`, population: 'All rides completed in Almaty last month', sample: n => `The ${n} rides picked at random from the trip log`, parameter: 'The average fare of all rides completed last month', statistic: n => `The average fare of the ${n} sampled rides`, variable: 'X = the fare of one ride', data: 'Values such as 1,850, 2,400 and 1,320 KZT', val: U => U.fx(U.R(170, 260) * 10) + ' KZT' },
    { n: [15, 50], ctx: n => `A ride-hailing company wants to know what proportion of its active drivers would accept a new commission plan. It surveys ${n} active drivers chosen at random.`, population: 'All active drivers on the platform', sample: n => `The ${n} drivers who were surveyed`, parameter: 'The proportion of all active drivers who would accept the plan', statistic: n => `The proportion of the ${n} surveyed drivers who would accept the plan`, variable: 'X = whether one driver would accept (yes or no)', data: 'Answers such as yes, no, yes, yes', val: U => U.R(30, 75) + '%' },
    { n: [30, 90], ctx: n => `A bank wants the average monthly card spending of all its retail customers. It pulls the records of ${n} randomly selected customers.`, population: 'All retail customers of the bank', sample: n => `The ${n} randomly selected customers`, parameter: 'The average monthly card spending of all retail customers', statistic: n => `The average monthly card spending of the ${n} selected customers`, variable: 'X = the monthly card spending of one customer', data: 'Amounts such as 182,000, 95,500 and 240,300 KZT', val: U => U.fx(U.R(120, 260) * 1000) + ' KZT' },
    { n: [20, 80], ctx: n => `An online shop wants to know what share of last quarter's orders were returned. It checks ${n} orders picked at random from the order system.`, population: 'All orders placed last quarter', sample: n => `The ${n} orders picked at random`, parameter: 'The proportion of all last-quarter orders that were returned', statistic: n => `The proportion of the ${n} checked orders that were returned`, variable: 'X = whether one order was returned', data: 'Results such as returned, kept, kept, returned', val: U => U.R(4, 18) + '%' },
    { n: [4, 12], ctx: n => `A coffee chain wants the average time customers wait at its busiest branch. A manager times ${n} randomly chosen customers during one week.`, population: 'All customers served at the branch', sample: n => `The ${n} customers who were timed`, parameter: 'The average wait time of all customers at the branch', statistic: n => `The average wait time of the ${n} timed customers`, variable: 'X = the wait time of one customer', data: 'Times such as 3.2, 4.8 and 2.5 minutes', val: U => U.fx(U.R(25, 70) / 10, 1) + ' minutes' },
    { n: [20, 60], ctx: n => `A food-delivery platform wants the proportion of all its customers who rated their last order 5 stars. It looks at ${n} customers chosen at random.`, population: 'All customers of the platform', sample: n => `The ${n} customers chosen at random`, parameter: 'The proportion of all customers who gave 5 stars', statistic: n => `The proportion of the ${n} chosen customers who gave 5 stars`, variable: 'X = whether one customer gave 5 stars', data: 'Results such as yes, yes, no', val: U => U.R(40, 80) + '%' },
    { n: [5, 20], ctx: n => `A logistics firm wants the average years of service of all its employees. HR draws ${n} employee records at random.`, population: 'All employees of the firm', sample: n => `The ${n} employee records drawn`, parameter: 'The average years of service of all employees', statistic: n => `The average years of service of the ${n} sampled employees`, variable: 'X = the years of service of one employee', data: 'Values such as 2, 7 and 11 years', val: U => U.fx(U.R(30, 90) / 10, 1) + ' years' },
    { n: [30, 100], ctx: n => `A mobile operator wants the average monthly data use of all its subscribers in Astana. It samples ${n} subscribers at random.`, population: "All of the operator's subscribers in Astana", sample: n => `The ${n} sampled subscribers`, parameter: 'The average monthly data use of all Astana subscribers', statistic: n => `The average monthly data use of the ${n} sampled subscribers`, variable: 'X = the monthly data use of one subscriber', data: 'Amounts such as 14.2, 31.0 and 8.7 GB', val: U => U.fx(U.R(80, 300) / 10, 1) + ' GB' }
  ];
  const T = (s, k, n) => (typeof s[k] === 'function' ? s[k](n) : s[k]);
  const scN = (U, s) => U.fx(U.R(s.n[0], s.n[1]) * 10);

  skill('c1-terms', {
    title: 'Population, sample and the other key terms', section: '1.1',
    explain: `<p>The <b>population</b> is the whole collection of people, things or objects under study. A <b>sample</b> is a subset of the population, studied to gain information about the whole population.</p><p>A <b>parameter</b> is a numerical characteristic of the whole population. A <b>statistic</b> is a number that represents a property of the sample, and it is used to estimate the parameter.</p><p>A <b>variable</b> is a characteristic or measurement that can be determined for each member of the population, usually written with a capital letter such as X or Y. Variables are numerical or categorical. <b>Data</b> are the actual values of the variable; they may be numbers or words. A single value is a <b>datum</b>.</p>`,
    gen(U) {
      const s = U.pick(SC), n = scN(U, s), i = U.R(0, 5), name = TERMS[i];
      const all = TERMS.map(k => T(s, k, n));
      const others = U.shuffle(TERMS.map((k, j) => j).filter(j => j !== i)).slice(0, 3);
      const why = {}; others.forEach(j => { why[all[j]] = `That is the ${TERMS[j]}: ${DEF[TERMS[j]]}.`; });
      return U.mc({ q: `<p>${U.esc(s.ctx(n))}</p><p>Which of these is the <b>${name}</b>?</p>`, ok: all[i], bad: others.map(j => all[j]), why,
        hint: `The ${name} is ${DEF[name]}.`, hint2: 'Population and parameter describe everyone; sample and statistic describe only the part you looked at.',
        steps: [`The ${name} is ${DEF[name]}.`, `In this study that is: ${U.esc(all[i])}.`, `So the answer is “${U.esc(all[i])}”.`] });
    }
  });

  skill('c1-paramstat', {
    title: 'Parameter or statistic', section: '1.1',
    explain: `<p>A <b>parameter</b> is a numerical characteristic of the whole population. A <b>statistic</b> is a number that represents a property of the sample.</p><p>A statistic is used to estimate the population parameter.</p>`,
    gen(U) {
      const want = U.pick(['statistic', 'parameter']), other = want === 'statistic' ? 'parameter' : 'statistic';
      const pool = U.shuffle(SC).slice(0, 4);
      const line = (s, kind) => { const n = scN(U, s); return `${kind === 'parameter' ? s.parameter : s.statistic(n)} is ${s.val(U)}.`; };
      const ok = line(pool[0], want), bad = pool.slice(1).map(s => line(s, other));
      const why = {}; bad.forEach(b => { why[b] = other === 'parameter' ? 'This number describes a whole population, so it is a parameter.' : 'This number is calculated from a sample, so it is a statistic.'; });
      return U.mc({ q: `<p>Which of these numbers is a <b>${want}</b>?</p>`, ok, bad, why,
        hint: 'Look for the words that say whose number it is: “all …” or “the … sampled”.', hint2: `A ${want} ${want === 'statistic' ? 'is calculated from a sample' : 'describes everyone in the population'}.`,
        steps: ['A parameter describes everyone in the population; a statistic is calculated from a sample.', `Only one option ${want === 'statistic' ? 'mentions a sample' : 'describes everyone'}: “${U.esc(ok)}”.`, `So that one is the ${want}.`] });
    }
  });

  const PROP = [['sampled riders', 'paid by card'], ['surveyed drivers', 'said they would accept the new commission plan'], ['checked orders', 'had been returned'], ['reviewed deliveries', 'arrived late'], ['sampled app sessions', 'ended with a booking']];
  const MEANS = [
    { lab: 'Pickup wait times for a sample of rides, in minutes', gen: U => U.R(20, 95) / 10, d: 1, u: 'minutes', rnd: 2 },
    { lab: 'Items in a sample of shopping baskets', gen: U => U.R(1, 14), d: 0, u: 'items', rnd: 2 },
    { lab: 'Fares for a sample of rides, in KZT', gen: U => U.R(90, 380) * 10, d: 0, u: 'KZT', rnd: 0 },
    { lab: 'Rides completed yesterday by a sample of drivers', gen: U => U.R(4, 22), d: 0, u: 'rides', rnd: 2 }
  ];
  skill('c1-meanprop', {
    title: 'Mean and proportion', section: '1.1',
    explain: `<p>The <b>mean</b>, often called the average (technically the arithmetic mean), is found by adding the values and dividing by how many there are. Fares of 1,800, 2,200 and 2,600 KZT have a mean of 6,600 ÷ 3 = 2,200 KZT.</p><p>The book shows a <b>proportion</b> by example: if 22 of 40 students are men, the proportion of men is 22/40. In the same way, if 120 of 400 sampled riders paid cash, the proportion who paid cash is 120/400 = 0.30.</p>`,
    gen(U) {
      if (Math.random() < 0.5) {
        const [who, what] = U.pick(PROP), n = U.R(8, 40) * 10, k = U.R(Math.round(n * 0.15), Math.round(n * 0.85)), p = k / n;
        return U.num({ q: `<p>Of ${U.fx(n)} ${who}, ${U.fx(k)} ${what}. What is the sample proportion?</p>`, ans: p, fmt: 'dec', tol: 0.005, ph: 'e.g. 0.25 or 25%', show: `${U.fx(p, 3)} (${U.fx(p * 100, 1)}%)`,
          hint: 'Proportion = number with the attribute ÷ sample size.', hint2: `The sample size is ${U.fx(n)}.`,
          errs: [{ v: k / (n - k), msg: `You divided by ${U.fx(n - k)}, the ones without the attribute. Divide by the whole sample, ${U.fx(n)}.` }, { v: (n - k) / n, msg: `That is the share who did not. You want the ${U.fx(k)} who did.` }],
          steps: ['Proportion = number with the attribute ÷ sample size.', `${U.fx(k)} ÷ ${U.fx(n)} = ${U.fx(p, 3)}`, `As a percentage: ${U.fx(p * 100, 1)}%`] });
      }
      const m = U.pick(MEANS), n = U.R(5, 7), xs = Array.from({ length: n }, () => m.gen(U)), tot = Math.round(U.sum(xs) * 10 ** m.d) / 10 ** m.d, mean = tot / n;
      return U.num({ q: `<p>${m.lab}:</p><p class="m-datarow">${xs.map(x => U.fx(x, m.d)).join(', ')}</p><p>What is the sample mean? ${m.rnd ? `Round to ${m.rnd} decimal places.` : 'Round to the nearest whole number.'}</p>`, ans: mean, fmt: 'num', tol: m.rnd ? 0.006 : 0.51, show: `${U.fx(mean, m.rnd)} ${m.u}`,
        hint: 'Add all the values, then divide by how many there are.', hint2: `There are ${n} values.`,
        errs: [{ v: tot, msg: `${U.fx(tot, m.d)} is the total. Divide it by the number of values, ${n}.` }, { v: tot / (n - 1), msg: `You divided by ${n - 1}. Count the values again: there are ${n}.` }],
        steps: [`Add the values: ${xs.map(x => U.fx(x, m.d)).join(' + ')} = ${U.fx(tot, m.d)}`, `Count them: n = ${n}`, `Mean = ${U.fx(tot, m.d)} ÷ ${n} = ${U.fx(mean, m.rnd)} ${m.u}`] });
    }
  });

  const DI = [
    ["Last week's dashboard shows the average fare across all 81,000 rides was 2,140 KZT.", 'd'],
    ['A bar chart shows how many orders each warehouse shipped in October.', 'd'],
    ['The finance team reports that 12.4% of October invoices were paid late.', 'd'],
    ['A table lists the five districts with the most ride requests yesterday.', 'd'],
    ['The HR report gives the median tenure of the 240 people employed today.', 'd'],
    ['A survey of 400 drivers is used to estimate that about 62% of all drivers would accept a new commission plan.', 'i'],
    ['An A/B test on 3,000 riders is used to conclude that a new price display raises bookings for riders in general.', 'i'],
    ["From 150 audited invoices, the auditor concludes that 3–6% of all this year's invoices contain errors.", 'i'],
    ['Interviews with 60 shoppers are used to predict how all customers will react to a price rise.', 'i'],
    ['A bank samples 500 accounts to judge whether average balances across all accounts have risen.', 'i']
  ];
  skill('c1-descinf', {
    title: 'Descriptive or inferential', section: '1.1',
    explain: `<p>Organising and summarising data, with graphs and with numbers such as an average, is called <b>descriptive statistics</b>. The formal methods for drawing conclusions from good data are called <b>inferential statistics</b>; they use probability to judge how confident we can be that the conclusions are correct.</p><p><b>Probability</b> is a mathematical tool used to study randomness: it deals with the chance of an event occurring. Toss a fair coin four times and you may not get two heads and two tails. Toss it 4,000 times and the results will be close to half heads and half tails. The expected probability of heads on any one toss is 0.5. A few tosses are unpredictable, but many repetitions show a regular pattern.</p>`,
    chart: 'coin',
    gen(U) {
      const want = U.pick(['i', 'd']), name = want === 'i' ? 'inferential' : 'descriptive';
      const ok = U.pick(DI.filter(x => x[1] === want))[0], bad = U.shuffle(DI.filter(x => x[1] !== want)).slice(0, 3).map(x => x[0]);
      const why = {}; bad.forEach(b => { why[b] = want === 'i' ? 'This organises and summarises data, so it is descriptive.' : 'This draws a conclusion from data about a larger group, so it is inferential.'; });
      return U.mc({ q: `<p>Which statement is <b>${name}</b> statistics?</p>`, ok, bad, why,
        hint: 'Is the statement organising and summarising data, or drawing a conclusion from it?', hint2: want === 'i' ? 'Look for a sample being used to draw a conclusion about a larger group.' : 'Look for a summary of data that were collected.',
        steps: ['Descriptive statistics organise and summarise data; inferential statistics draw conclusions from data.', `“${U.esc(ok)}”`, `This ${want === 'i' ? 'draws a conclusion from its sample' : 'only summarises what was collected'}, so it is ${name}.`] });
    }
  });

  /* ---------------- 1.2 ---------------- */
  const DT = [
    ['Payment method used for a ride (cash, card or wallet)', 'q'], ['Car brand of each driver', 'q'], ['City district where a ride starts', 'q'], ['Reason a rider gives for cancelling', 'q'], ['Tariff class of a ride (Economy, Comfort, Business)', 'q'], ['Product category of each online order', 'q'], ["A customer's preferred app language", 'q'], ['Whether a delivery arrived on time (yes or no)', 'q'],
    ['Number of rides a driver completes in a day', 'd'], ['Number of items in a shopping basket', 'd'], ['Number of complaints a support team gets per week', 'd'], ['Number of times a user opens the app in a day', 'd'], ['Number of employees at each branch', 'd'], ['Number of cars waiting in the airport queue', 'd'], ['Number of orders returned per day', 'd'],
    ['Distance of a trip in kilometres', 'c'], ['Time a rider waits for pickup, in minutes', 'c'], ['Weight of a parcel in kilograms', 'c'], ['Battery energy a car uses on a trip, in kWh', 'c'], ['Temperature inside a warehouse', 'c'], ['Hours a driver is online in a week', 'c'], ['Length of a support call', 'c']
  ];
  const DTN = { q: 'qualitative (categorical)', d: 'quantitative discrete', c: 'quantitative continuous' };
  const DTW = { q: 'describes a category, so it is qualitative', d: 'comes from counting, so it is discrete', c: 'comes from measuring, so it is continuous' };
  skill('c2-types', {
    title: 'Types of data', section: '1.2',
    explain: `<p><b>Qualitative</b> (categorical) data come from categorising or describing attributes, and are described with words or letters: payment method, car brand.</p><p><b>Quantitative</b> data are always numbers, from counting or measuring. <b>Quantitative discrete</b> data are the result of counting and take only certain numerical values: rides per day. <b>Quantitative continuous</b> data usually come from measuring, such as length, weight or time, and may include fractions and decimals: trip distance, wait time.</p>`,
    gen(U) {
      const want = U.pick(['q', 'd', 'c']);
      const ok = U.pick(DT.filter(x => x[1] === want)), bad = U.shuffle(DT.filter(x => x[1] !== want)).slice(0, 3);
      const why = {}; bad.forEach(b => { why[b[0]] = `“${b[0]}” ${DTW[b[1]]}.`; });
      return U.mc({ q: `<p>Which of these variables is <b>${DTN[want]}</b>?</p>`, ok: ok[0], bad: bad.map(b => b[0]), why,
        hint: 'Categories are qualitative. Counts are discrete. Measurements are continuous.', hint2: want === 'q' ? 'Find the one described with words, not numbers.' : want === 'd' ? 'Find the one that is the result of counting.' : 'Find the one you would measure, where 3.27 is a possible value.',
        steps: ['Categories are qualitative, counts are discrete, measurements are continuous.', `“${U.esc(ok[0])}” ${DTW[want]}.`, 'The other three are of a different type.'] });
    }
  });

  const SCtx = [
    { unit: 'drivers', org: 'A ride-hailing company', N: [1200, 4000], strat: 'tariff class (Economy, Comfort, Business)', clus: 'city districts', cl: [8, 14], list: 'its driver list, sorted by registration date', conv: 'the drivers who happen to be in the support office this morning', topic: 'views on a new bonus scheme' },
    { unit: 'customers', org: 'A bank', N: [20000, 90000], strat: 'customer segment (mass, affluent, business)', clus: 'branches', cl: [20, 60], list: 'its customer file, sorted by account number', conv: 'the customers who walk into its head-office branch today', topic: 'satisfaction with the mobile app' },
    { unit: 'stores', org: 'A retail chain', N: [120, 400], strat: 'region (north, south, east, west)', clus: 'area-manager territories', cl: [10, 30], list: 'its store register, sorted by opening date', conv: 'the managers of the stores closest to head office', topic: 'stock-outs last month' },
    { unit: 'orders', org: 'An online shop', N: [30000, 120000], strat: 'delivery type (courier, pickup point, locker)', clus: 'delivery days in the quarter', cl: [60, 92], list: 'its order log, in time order', conv: 'whichever orders appear on the first screen of the order system', topic: 'packing errors' },
    { unit: 'employees', org: 'A logistics firm', N: [600, 2500], strat: 'department', clus: 'warehouses', cl: [6, 15], list: 'its payroll list, sorted alphabetically', conv: 'the first employees to reply in the company chat', topic: 'interest in a new shift pattern' }
  ];
  const MT = ['Simple random sample', 'Stratified sample', 'Cluster sample', 'Systematic sample', 'Convenience sample'];
  const MDEF = ['In a simple random sample, every group of the same size has the same chance of being selected.', 'A stratified sample divides the population into groups (strata) and takes a proportionate random sample from each.', 'A cluster sample divides the population into groups (clusters), picks some at random and includes every member of the chosen clusters.', 'A systematic sample picks a random starting point, then takes every nth member of a list.', 'A convenience sample uses results that are readily available, with no random selection.'];
  const MKEY = ['Everyone is numbered, then one random draw picks the whole sample.', 'The population is split into groups and a random sample is taken from every group.', 'Whole groups are chosen at random and everyone in them is included.', 'A random start, then every nth member of a list.', 'Whatever is readily available, with no random selection.'];
  skill('c2-methods', {
    title: 'Sampling methods', section: '1.2',
    explain: `<p>A sample should have the same characteristics as the population it represents. Five ways to pick one:</p><ul><li><b>Simple random</b>: every group of the same size has the same chance of being selected.</li><li><b>Stratified</b>: divide the population into groups called strata, then take a proportionate random sample from each stratum.</li><li><b>Cluster</b>: divide the population into groups called clusters, pick some clusters at random, and include every member of the chosen clusters.</li><li><b>Systematic</b>: pick a random starting point, then take every nth member of a list.</li><li><b>Convenience</b>: a non-random method that uses results that are readily available. The results may be very good in some cases and highly biased in others.</li></ul>`,
    chart: 'dots',
    gen(U) {
      const c = U.pick(SCtx), N = U.R(c.N[0], c.N[1]), i = U.R(0, 4); let t;
      if (i === 0) t = `It numbers all ${U.fx(N)} ${c.unit} and uses a random number generator to choose ${U.fx(U.R(5, 30) * 10)} of them.`;
      if (i === 1) t = `It splits its ${c.unit} by ${c.strat} and randomly chooses ${U.R(2, 10)}% of the ${c.unit} in each group.`;
      if (i === 2) { const m = U.R(c.cl[0], c.cl[1]), k = U.R(2, Math.max(3, Math.floor(m / 4))); t = `It lists all ${m} ${c.clus}, randomly picks ${k} of them, and includes every one of the ${c.unit} in the chosen ${c.clus}.`; }
      if (i === 3) { const st = U.R(5, 50); t = `It takes ${c.list}, picks a random starting point between 1 and ${st}, then selects every ${U.ord(st)} one after that.`; }
      if (i === 4) t = `It asks ${c.conv}.`;
      const why = {}; MT.forEach((m, j) => { if (j !== i) why[m] = `${MDEF[j]} Here: ${MKEY[i].charAt(0).toLowerCase() + MKEY[i].slice(1)}`; });
      return U.mc({ q: `<p>${U.esc(c.org)} wants to study ${U.esc(c.topic)} among its ${U.esc(c.unit)}. ${U.esc(t)}</p><p>Which sampling method is this?</p>`, ok: MT[i], bad: MT.filter((_, j) => j !== i), why,
        hint: 'Find the key move: one random draw, a random sample from every group, whole groups, every nth, or whatever is readily available.', hint2: i === 1 || i === 2 ? 'Groups are involved. Does it take some members from every group, or every member from some groups?' : i === 0 || i === 3 ? 'It is random. Is it one draw, or a starting point and then every nth?' : 'Is anything chosen at random here?',
        steps: [`Key move: ${MKEY[i].charAt(0).toLowerCase() + MKEY[i].slice(1)}`, MDEF[i], `So this is a ${MT[i].toLowerCase()}.`] });
    }
  });

  const CL = { 'Undue influence': 'the data are collected or the questions asked in a way that influences the response', 'Self-selected sample': 'only people who choose to respond are counted, which is often unreliable', 'Non-response or refusal': 'many people did not take part, so the responses may no longer represent the population', 'Causality': 'a relationship between two variables does not mean one causes the other; a third variable may explain it', 'Confounding': 'the effects of several factors on the response cannot be separated', 'Sample size issues': 'the sample is too small to be reliable', 'Problems with samples': 'the sample is not representative of the population, so the results are biased', 'Self-funded or self-interest study': 'the study was paid for by someone who gains from the result; judge it on its merits, neither trusting nor dismissing it automatically', 'Misleading use of data': 'the data are shown in a misleading way, such as an improperly displayed graph, incomplete data or missing context' };
  const CRIT = [
    ['A delivery app shows a pop-up asking “How much do you love our new faster checkout?” and reports that 92% of answers were positive.', 'Undue influence', 'The question is worded to push a positive answer.'],
    ['A radio station asks listeners to phone in and say whether ride prices are too high. 80% of callers say yes.', 'Self-selected sample', 'Only people who choose to call in are counted.'],
    ['A company emails 5,000 drivers a long survey. Only 300 reply, mostly drivers unhappy with commissions.', 'Non-response or refusal', 'Most drivers did not answer, and those who did may differ from those who did not.'],
    ['An analyst notices that districts with more billboards have more ride bookings, and concludes the billboards caused the bookings.', 'Causality', 'Busy districts may get both more billboards and more bookings.'],
    ['A chain tries a new store layout in one store during the December holidays and sees sales jump.', 'Confounding', 'The layout and the holiday season changed together.'],
    ['A start-up interviews 6 customers and announces that most users want a premium plan.', 'Sample size issues', 'Six people are too few to speak for all users.'],
    ['To learn what all city residents think about e-scooters, a team surveys visitors at a tech conference.', 'Problems with samples', 'Conference visitors differ from residents as a whole.'],
    ["A study paid for by a battery maker finds that its batteries last longer than rivals'.", 'Self-funded or self-interest study', 'A sponsor with something to gain is a reason to check the method; it does not make the result wrong by itself.'],
    ['A chart of monthly revenue starts its vertical axis at 9.8 m instead of 0, so a 2% rise looks like a doubling.', 'Misleading use of data', 'The cut-off axis makes a small change look huge.'],
    ['To find out why customers leave, a bank surveys only customers who are still with it.', 'Problems with samples', 'The customers who left are missing from the sample.'],
    ['A rider survey asks: “Don\'t you agree that surge pricing is unfair?”', 'Undue influence', 'A leading question nudges people toward agreeing.'],
    ['After an app redesign, a manager compares usage this January (new design) with last July (old design) and credits the redesign for the rise.', 'Confounding', 'The season and the design changed together.']
  ];
  skill('c2-critique', {
    title: 'Judging a study', section: '1.2',
    explain: `<p>When evaluating a statistical study, check for these problems:</p><ul><li><b>Problems with samples</b>: a sample that does not represent the population gives biased, invalid results.</li><li><b>Self-selected samples</b>: responses only from people who choose to respond, such as call-in surveys, are often unreliable.</li><li><b>Sample size issues</b>: samples that are too small may be unreliable.</li><li><b>Undue influence</b>: collecting data or asking questions in a way that influences the response.</li><li><b>Non-response or refusal</b>: when many people do not take part, the responses may no longer represent the population.</li><li><b>Causality</b>: a relationship between two variables does not mean one causes the other; a third variable may explain it.</li><li><b>Self-funded or self-interest studies</b>: a study run to support the sponsor's claim should be judged on its merits, neither trusted nor dismissed automatically.</li><li><b>Misleading use of data</b>: improperly displayed graphs, incomplete data or missing context.</li><li><b>Confounding</b>: when the effects of several factors on a response cannot be separated.</li></ul>`,
    gen(U) {
      const [t, a, w] = U.pick(CRIT), bad = U.shuffle(Object.keys(CL).filter(x => x !== a)).slice(0, 3);
      const why = {}; bad.forEach(b => { why[b] = `${b} means ${CL[b]}. That is not the main issue here: ${w.charAt(0).toLowerCase() + w.slice(1)}`; });
      return U.mc({ q: `<p>What is the main problem with this study?</p><blockquote>${U.esc(t)}</blockquote>`, ok: a, bad, why,
        hint: 'Which problem from the list fits best?', hint2: `Focus on ${a === 'Undue influence' || a === 'Misleading use of data' ? 'how the data are collected or presented' : a === 'Confounding' || a === 'Causality' ? 'what else could explain the result' : a === 'Self-funded or self-interest study' ? 'who paid for the study' : 'who is in the sample'}.`,
        steps: [w, `${a} means ${CL[a]}.`, `So the main problem is ${a.toLowerCase()}.`] });
    }
  });

  const ERR = [
    ['A survey of 50 riders puts the average pickup wait at 6.1 minutes, while the true average for all riders is 5.6, simply because of which 50 were picked.', 's'],
    ['Two analysts draw separate random samples of 200 orders and get slightly different return rates.', 's'],
    ['An estimate based on 30 stores differs from the true chain-wide figure because the sample is small.', 's'],
    ['A random poll of 1,000 riders finds 48% support; a second random poll of 1,000 finds 51%.', 's'],
    ['The GPS tracker in some cars under-records trip distance by 3%.', 'n'],
    ['Several drivers misread a survey question and answered the opposite of what they meant.', 'n'],
    ['A data-entry clerk types 15,000 instead of 1,500 for one invoice.', 'n'],
    ['The scale used to weigh parcels at one warehouse is set wrong.', 'n']
  ];
  skill('c2-errors', {
    title: 'Sampling and nonsampling error', section: '1.2',
    explain: `<p><b>Sampling error</b> is caused by the sampling process itself, for example a sample that is not large enough. As a rule, the larger the sample, the smaller the sampling error. Two random samples from the same population will likely give different results, and this is normal.</p><p><b>Nonsampling error</b> is caused by factors that are not related to sampling, such as a defective counting device.</p><p><b>Sampling bias</b> happens when some members of the population are not as likely to be chosen as others. It can lead to incorrect conclusions about the population.</p>`,
    gen(U) {
      const want = U.pick(['s', 'n']), name = want === 's' ? 'a sampling error' : 'a nonsampling error';
      const ok = U.pick(ERR.filter(x => x[1] === want))[0], bad = U.shuffle(ERR.filter(x => x[1] !== want)).slice(0, 3).map(x => x[0]);
      const why = {}; bad.forEach(b => { why[b] = want === 's' ? 'This is caused by something unrelated to sampling, such as faulty measuring or recording, so it is a nonsampling error.' : 'This is caused by the sampling process itself, so it is a sampling error.'; });
      return U.mc({ q: `<p>Which of these is <b>${name}</b>?</p>`, ok, bad, why,
        hint: 'Is the problem caused by the sampling process, or by something unrelated to sampling?', hint2: want === 's' ? 'Find the difference caused by the sampling process itself.' : 'Find the mistake in measuring or recording.',
        steps: ['Sampling error comes from looking at a sample; nonsampling error comes from measuring or recording badly.', `“${U.esc(ok)}”`, `This is ${name}.`] });
    }
  });

  /* ---------------- 1.3 ---------------- */
  const LV = [
    ['Payment method (cash, card, wallet)', 'Nominal'], ['Car brand', 'Nominal'], ['Driver ID number', 'Nominal'], ['City district of a pickup', 'Nominal'], ['Postal code of a customer', 'Nominal'], ['Product colour', 'Nominal'],
    ['Driver tier: Bronze, Silver, Gold', 'Ordinal'], ['Customer satisfaction, from very unhappy to very happy', 'Ordinal'], ['T-shirt size: S, M, L, XL', 'Ordinal'], ['Rank of districts by demand (1st, 2nd, 3rd …)', 'Ordinal'], ['Support ticket priority: low, medium, high', 'Ordinal'], ['Credit rating grade: AAA, AA, A, BBB', 'Ordinal'],
    ['Temperature inside a warehouse in °C', 'Interval'], ['The calendar year a car was made', 'Interval'], ['Outdoor temperature in °F', 'Interval'],
    ['Fare paid for a ride, in KZT', 'Ratio'], ['Trip distance in km', 'Ratio'], ['Number of rides in a day', 'Ratio'], ['Pickup wait time in minutes', 'Ratio'], ['Monthly revenue of a store', 'Ratio'], ['Age of a driver in years', 'Ratio'], ['Weight of a parcel in kg', 'Ratio']
  ];
  const LVD = { Nominal: 'Nominal values are categories or labels with no order', Ordinal: 'Ordinal values can be ordered, but differences between them cannot be measured', Interval: 'Interval values are ordered and differences can be calculated, but there is no zero starting point', Ratio: 'Ratio values are like interval values but have a zero minimum, so ratios can be calculated' };
  const LVW = { Nominal: 'The values are categories or labels with no order; even a number used as an ID is only a label.', Ordinal: 'The values can be ordered, but the differences between them cannot be measured.', Interval: 'Differences can be calculated, but there is no zero starting point, as with temperature in °C or °F.', Ratio: 'Differences can be calculated and there is a zero minimum, so ratios make sense.' };
  skill('c3-levels', {
    title: 'Levels of measurement', section: '1.3',
    explain: `<p>The way data are measured is the level of measurement. Four levels, from lowest to highest:</p><ul><li><b>Nominal</b>: categories, names or labels with no order, such as payment method. Nominal data cannot be used in calculations.</li><li><b>Ordinal</b>: data that can be ordered, but the differences between values cannot be measured, such as driver tier. Ordinal data cannot be used in calculations.</li><li><b>Interval</b>: ordered numbers where differences can be calculated, but there is no zero starting point, such as temperature in °C or °F.</li><li><b>Ratio</b>: like interval data, but with a zero minimum, so ratios can be calculated, such as fare or distance. A score of 80 is four times a score of 20.</li></ul>`,
    gen(U) {
      const [t, a] = U.pick(LV), bad = ['Nominal', 'Ordinal', 'Interval', 'Ratio'].filter(x => x !== a);
      const why = {}; bad.forEach(b => { why[b] = `${LVD[b]}. ${LVW[a]}`; });
      return U.mc({ q: `<p>What is the level of measurement?</p><blockquote>${U.esc(t)}</blockquote>`, ok: a, bad, why,
        hint: 'Can the values be ordered? Can differences be calculated? Is there a zero minimum?', hint2: a === 'Nominal' || a === 'Ordinal' ? 'Can the values be put in order?' : 'Is there a zero minimum, so that ratios make sense?',
        steps: ['No order → nominal; ordered → ordinal; differences can be calculated → interval; zero minimum → ratio.', LVW[a], `So it is ${a.toLowerCase()}.`] });
    }
  });

  const FQ = [
    { lab: 'Rides in the first online hour', unit: 'drivers', what: 'rides', v0: 0 },
    { lab: 'Items in the basket', unit: 'baskets', what: 'items', v0: 1 },
    { lab: 'Tickets closed per hour', unit: 'agents', what: 'tickets', v0: 2 },
    { lab: 'Days late on payment', unit: 'late invoices', what: 'days late', v0: 1 }
  ];
  const ftable = (U, lab, vals, f, n) => `<div class="m-scroll"><table class="m-table"><thead><tr><th class="n">${U.esc(lab)}</th><th class="n">Frequency</th></tr></thead><tbody>${vals.map((v, i) => `<tr><td class="n">${v}</td><td class="n">${f[i]}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="n">${n}</td></tr></tfoot></table></div>`;
  const freqSet = (U, small) => { const c = U.pick(FQ), vals = Array.from({ length: 6 }, (_, i) => c.v0 + i), f = vals.map(() => (small ? U.R(1, 6) : U.R(1, 12))); return { c, vals, f, n: U.sum(f) }; };

  skill('c3-relfreq', {
    title: 'Frequency and relative frequency', section: '1.3',
    explain: `<p>A <b>frequency</b> is the number of times a value of the data occurs; the frequencies add up to the sample size. A <b>relative frequency</b> is the frequency divided by the total number of outcomes, written as a fraction, percent or decimal. Relative frequencies add up to 1, though rounding can make the total slightly different.</p><p>If 11 of 40 drivers did 2 rides, the relative frequency of 2 rides is 11 ÷ 40 = 0.275, or 27.5%.</p>`,
    chart: 'freq',
    gen(U) {
      const raw = Math.random() < 0.3, { c, vals, f, n } = freqSet(U, raw), i = U.R(0, 5);
      const intro = raw ? `<p>${U.esc(c.lab)} for ${n} ${c.unit}:</p><p class="m-datarow">${U.shuffle(vals.flatMap((v, j) => Array(f[j]).fill(v))).join(', ')}</p>` : `<p>${U.esc(c.lab)} for ${n} ${c.unit}.</p>`;
      const table = raw ? '' : ftable(U, c.lab, vals, f, n);
      if (raw && Math.random() < 0.5) return U.num({ q: `${intro}<p>How many ${c.unit} had exactly ${vals[i]} ${c.what}?</p>`, ans: f[i], fmt: 'count', tol: 0, show: String(f[i]),
        hint: 'Count how many times that value appears in the list.', hint2: 'Go through the list once, ticking each match.', errs: [],
        steps: [`Go through the list and count each ${vals[i]}.`, `The value ${vals[i]} appears ${f[i]} times.`, `So its frequency is ${f[i]}.`] });
      const p = f[i] / n;
      return U.num({ q: `${intro}<p>What is the relative frequency of ${vals[i]} ${c.what}?</p>`, table, ans: p, fmt: 'dec', tol: 0.005, ph: 'e.g. 0.15 or 15%', show: `${U.fx(p, 3)} (${U.fx(p * 100, 1)}%)`,
        hint: 'Relative frequency = frequency ÷ total.', hint2: `The total is ${n}.`,
        errs: [{ v: f[i] / 6, msg: `You divided by 6, the number of different values. Divide by the total count, ${n}.` }, { v: f[i], msg: `${f[i]} is the frequency itself. Relative frequency divides it by the total, ${n}.` }, { v: f[i] / (n - f[i]), msg: `You divided by ${n - f[i]}, everyone else. Divide by the whole total, ${n}.` }],
        steps: [raw ? `Count the ${vals[i]}s: frequency = ${f[i]}. Total = ${n}.` : `Frequency of ${vals[i]} = ${f[i]}. Total = ${n}.`, `Relative frequency = ${f[i]} ÷ ${n} = ${U.fx(p, 3)}`, `As a percentage: ${U.fx(p * 100, 1)}%`] });
    }
  });

  skill('c3-cumul', {
    title: 'Cumulative relative frequency', section: '1.3',
    explain: `<p><b>Cumulative relative frequency</b> is the accumulation of the previous relative frequencies: add the relative frequency of each row to the total of the rows above it. The last entry is 1.</p><p>The cumulative entry in a row gives the share of values up to and including that row. For a range, add the frequencies of the rows in it and divide by the total, or add their relative frequencies.</p>`,
    chart: 'cumul',
    gen(U) {
      const { c, vals, f, n } = freqSet(U, false), cum = i => U.sum(f.slice(0, i + 1)), table = ftable(U, c.lab, vals, f, n), u = c.unit, w = c.what;
      const t = U.pick(['cum', 'atleast', 'between', 'fewer']);
      if (t === 'cum') { const i = U.R(1, 4), k = cum(i), p = k / n;
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${u}.</p><p>What is the cumulative relative frequency at ${vals[i]}? That is, the share with ${vals[i]} ${w} or fewer.</p>`, table, ans: p, fmt: 'dec', tol: 0.005, ph: 'e.g. 0.65 or 65%', show: `${U.fx(p, 3)} (${U.fx(p * 100, 1)}%)`,
          hint: 'Add the frequencies from the first row down to this value, then divide by the total.', hint2: `That is ${i + 1} rows: ${vals.slice(0, i + 1).join(', ')}.`,
          errs: [{ v: f[i] / n, msg: `That is the share for ${vals[i]} alone. Cumulative means ${vals[i]} or fewer: add the rows above it too.` }, { v: cum(i - 1) / n, msg: `You stopped one row short. “Or fewer” includes ${vals[i]} itself.` }],
          steps: [`Add the frequencies up to ${vals[i]}: ${f.slice(0, i + 1).join(' + ')} = ${k}`, `${k} ÷ ${n} = ${U.fx(p, 3)}`, `So ${U.fx(p * 100, 1)}% have ${vals[i]} ${w} or fewer.`] }); }
      if (t === 'atleast') { const i = U.R(1, 5), k = n - cum(i - 1), p = (k / n) * 100;
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${u}.</p><p>What percentage of ${u} had at least ${vals[i]} ${w}?</p>`, table, ans: p, fmt: 'pct', tol: 0.5, ph: 'e.g. 35%', show: `${U.fx(p, 1)}%`,
          hint: '“At least” means this value or more.', hint2: `Add the frequencies for ${vals.slice(i).join(', ')}.`,
          errs: [{ v: ((n - cum(i)) / n) * 100, msg: `That leaves out ${vals[i]} itself. “At least ${vals[i]}” includes it.` }, { v: (cum(i) / n) * 100, msg: `That is ${vals[i]} or fewer. “At least” goes the other way: ${vals[i]} or more.` }],
          steps: [`At least ${vals[i]} means ${vals.slice(i).join(', ')}: ${f.slice(i).join(' + ')} = ${k}`, `${k} ÷ ${n} = ${U.fx(k / n, 3)}`, `So ${U.fx(p, 1)}%.`] }); }
      if (t === 'between') { const a = U.R(0, 3), b = U.R(a + 2, 5), k = U.sum(f.slice(a, b + 1)), p = (k / n) * 100, inner = U.sum(f.slice(a + 1, b));
        return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${u}.</p><p>What percentage of ${u} had between ${vals[a]} and ${vals[b]} ${w}, inclusive?</p>`, table, ans: p, fmt: 'pct', tol: 0.5, ph: 'e.g. 35%', show: `${U.fx(p, 1)}%`,
          hint: 'Inclusive means both end values count.', hint2: `Add the frequencies for ${vals.slice(a, b + 1).join(', ')}.`,
          errs: [{ v: (inner / n) * 100, msg: `You left out the end values. Inclusive means ${vals[a]} and ${vals[b]} both count.` }],
          steps: [`Values ${vals.slice(a, b + 1).join(', ')}: ${f.slice(a, b + 1).join(' + ')} = ${k}`, `${k} ÷ ${n} = ${U.fx(k / n, 3)}`, `So ${U.fx(p, 1)}%.`] }); }
      const i = U.R(1, 5), k = cum(i - 1);
      return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${u}.</p><p>How many ${u} had fewer than ${vals[i]} ${w}?</p>`, table, ans: k, fmt: 'count', tol: 0, show: String(k),
        hint: '“Fewer than” does not include the value itself.', hint2: `Add the frequencies for ${vals.slice(0, i).join(', ')}.`,
        errs: [{ v: cum(i), msg: `That includes ${vals[i]}. “Fewer than ${vals[i]}” stops one row earlier.` }],
        steps: [`Fewer than ${vals[i]} means ${vals.slice(0, i).join(', ')}.`, `Add their frequencies: ${f.slice(0, i).join(' + ')} = ${k}`, `So ${k} ${u}.`] });
    }
  });

  const GQ = [{ lab: 'Trip distance (km)', unit: 'trips', w: 'km' }, { lab: 'Pickup wait (minutes)', unit: 'rides', w: 'minutes' }, { lab: 'Parcel weight (kg)', unit: 'parcels', w: 'kg' }];
  skill('c3-grouped', {
    title: 'Grouped data', section: '1.3',
    explain: `<p>Continuous data, such as trip distance, can be grouped into intervals, for example 2.95–4.95 km and 4.95–6.95 km. All values fall between the endpoints of an interval, not on them.</p><p>To find the share of a range, add the frequencies of the intervals inside it and divide by the total, or add their relative frequencies.</p>`,
    gen(U) {
      const c = U.pick(GQ), B = Array.from({ length: 7 }, (_, i) => Math.round((0.95 + 2 * i) * 100) / 100), f = Array.from({ length: 6 }, () => U.R(2, 25)), n = U.sum(f);
      const cls = i => `${U.fx(B[i], 2)}–${U.fx(B[i + 1], 2)}`;
      const table = `<div class="m-scroll"><table class="m-table"><thead><tr><th>${U.esc(c.lab)}</th><th class="n">Frequency</th></tr></thead><tbody>${f.map((x, i) => `<tr><td>${cls(i)}</td><td class="n">${x}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="n">${n}</td></tr></tfoot></table></div>`;
      const t = U.pick(['below', 'above', 'between']); let k, qt, st, errs = [];
      if (t === 'below') { const j = U.R(2, 5); k = U.sum(f.slice(0, j)); qt = `What percentage of ${c.unit} were less than ${U.fx(B[j], 2)} ${c.w}?`; st = `Less than ${U.fx(B[j], 2)} covers the first ${j} classes: ${f.slice(0, j).join(' + ')} = ${k}`;
        errs = [{ v: (U.sum(f.slice(0, j + 1)) / n) * 100, msg: `You included the class ${cls(j)}, which starts at ${U.fx(B[j], 2)}. Stop at the boundary.` }, { v: (U.sum(f.slice(0, j - 1)) / n) * 100, msg: `You left out the class ${cls(j - 1)}, which ends at ${U.fx(B[j], 2)}.` }]; }
      else if (t === 'above') { const j = U.R(1, 4); k = U.sum(f.slice(j)); qt = `What percentage of ${c.unit} were more than ${U.fx(B[j], 2)} ${c.w}?`; st = `More than ${U.fx(B[j], 2)} covers the classes from ${cls(j)} up: ${f.slice(j).join(' + ')} = ${k}`;
        errs = [{ v: (U.sum(f.slice(j - 1)) / n) * 100, msg: `You included the class ${cls(j - 1)}, which ends at ${U.fx(B[j], 2)}.` }, { v: (U.sum(f.slice(j + 1)) / n) * 100, msg: `You left out the class ${cls(j)}, which starts at ${U.fx(B[j], 2)}.` }]; }
      else { const a = U.R(0, 3), b = U.R(a + 2, 6); k = U.sum(f.slice(a, b)); qt = `What percentage of ${c.unit} were between ${U.fx(B[a], 2)} and ${U.fx(B[b], 2)} ${c.w}?`; st = `That range covers the classes ${Array.from({ length: b - a }, (_, i) => cls(a + i)).join(', ')}: ${f.slice(a, b).join(' + ')} = ${k}`;
        errs = [{ v: k, msg: `${k} is the count of ${c.unit}. The question asks for a percentage of all ${n}.` }]; }
      const p = (k / n) * 100;
      return U.num({ q: `<p>${U.esc(c.lab)} for ${n} ${c.unit}, grouped into classes. Values were recorded to one decimal place.</p><p>${qt}</p>`, table, ans: p, fmt: 'pct', tol: 0.5, ph: 'e.g. 35%', show: `${U.fx(p, 1)}%`,
        hint: 'Add the frequencies of the classes inside the range, then divide by the total.', hint2: `The total is ${n}.`, errs,
        steps: [st, `${k} ÷ ${n} = ${U.fx(k / n, 3)}`, `So ${U.fx(p, 1)}%.`] });
    }
  });

  /* ---------------- 1.4 ---------------- */
  const EX = [
    { setup: 'A ride-hailing app randomly shows each rider one of two surge messages: “Demand is high, fares are 1.4× normal” or “Fares are higher right now”. It records whether each rider goes on to book.', exp: 'The wording of the surge message', resp: 'Whether the rider books the ride', treat: 'The two message wordings', unit: 'One rider session in the app', lurk: 'Trip distance or time of day', blind: 0 },
    { setup: 'A company randomly splits 600 drivers into three groups for four weeks: a per-ride bonus, a bonus for hours online, or no bonus. It records each driver\'s hours online per week.', exp: 'The type of bonus', resp: 'Hours online per week', treat: 'Per-ride bonus, hours bonus and no bonus', unit: 'One driver', lurk: 'How experienced the driver is', ctrl: 'The drivers who get no bonus', blind: 1 },
    { setup: 'A retail chain randomly chooses 20 of its 40 stores to get a new shelf layout; the other 20 keep the old layout. It compares weekly sales per store over two months.', exp: 'The shelf layout', resp: 'Weekly sales per store', treat: 'The new layout and the old layout', unit: 'One store', lurk: 'Store size or location', ctrl: 'The 20 stores that keep the old layout', blind: 1 },
    { setup: 'An online shop sends a promotion to 10,000 customers. Half, chosen at random, get the subject line “Your 15% discount ends tonight”; the rest get “New arrivals picked for you”. It records whether each email is opened.', exp: 'The email subject line', resp: 'Whether the email is opened', treat: 'The two subject lines', unit: 'One customer', lurk: 'How often the customer usually shops', blind: 0 },
    { setup: 'A call centre randomly assigns 80 new agents to a 2-day or a 5-day training course. Customers rate each agent\'s calls in their first month without knowing which course the agent took.', exp: 'Length of training', resp: 'Customer rating of the agent\'s calls', treat: 'The 2-day course and the 5-day course', unit: 'One new agent', lurk: 'Previous call-centre experience', blind: 1 },
    { setup: 'To test whether caffeine improves data-entry accuracy, 120 employees are randomly given either a caffeine tablet or an identical-looking sugar tablet. Neither the employees nor the supervisors checking their work know who got which. Errors per 1,000 entries are recorded.', exp: 'Whether the tablet contains caffeine', resp: 'Errors per 1,000 entries', treat: 'The caffeine tablet and the sugar tablet', unit: 'One employee', lurk: 'Hours of sleep the night before', ctrl: 'The employees who get the sugar tablet (the placebo)', blind: 0 },
    { setup: 'A food-delivery platform randomly gives half of its new customers free delivery on their first three orders; the other half pay the normal fee. After 60 days it records how many orders each customer has placed.', exp: 'Whether the customer gets free delivery', resp: 'Number of orders in 60 days', treat: 'Free delivery and the normal fee', unit: 'One new customer', lurk: 'How far the customer lives from restaurants', ctrl: 'The customers who pay the normal fee', blind: 1 }
  ];
  const ROLE = { exp: 'the explanatory variable, what the researcher changes on purpose', resp: 'the response variable, the outcome that is measured', treat: 'the treatments, the versions units receive', unit: 'the experimental unit, the one thing that gets a treatment and is measured', lurk: 'a lurking variable, an additional variable that could cloud the study', ctrl: 'the control group, which does not get the active treatment' };
  const ASK = { exp: 'What is the <b>explanatory variable</b>?', resp: 'What is the <b>response variable</b>?', treat: 'What are the <b>treatments</b>?', unit: 'What is the <b>experimental unit</b>?', lurk: 'Which of these is a possible <b>lurking variable</b>?', ctrl: 'Which is the <b>control group</b>?' };
  const H1 = { exp: 'Which thing did the researchers deliberately vary?', resp: 'What outcome was recorded for each unit?', treat: 'List the versions that different units received.', unit: 'What is the one thing that gets a treatment and is measured?', lurk: 'Look for an additional variable that could cloud the study.', ctrl: 'Which group does not get the active treatment?' };
  skill('c4-design', {
    title: 'Parts of an experiment', section: '1.4',
    explain: `<p>An experiment investigates the relationship between two variables. The <b>explanatory variable</b> causes the change: the researcher manipulates it. The <b>response variable</b> is affected by it: the researcher measures it. The different values of the explanatory variable are the <b>treatments</b>. An <b>experimental unit</b> is a single object or individual to be measured.</p><p><b>Lurking variables</b> are additional variables that can cloud a study. Assigning experimental units to treatment groups <b>at random</b> spreads lurking variables evenly across the groups, so the treatment is the only systematic difference. Differences in the response can then be attributed to the treatments, which shows cause and effect.</p>`,
    gen(U) {
      const e = U.pick(EX), ks = ['exp', 'resp', 'treat', 'unit', 'lurk'].concat(e.ctrl ? ['ctrl'] : []), k = U.pick(ks);
      const others = U.shuffle(['exp', 'resp', 'treat', 'unit', 'lurk'].filter(x => x !== k)).slice(0, 3);
      const why = {}; others.forEach(o => { why[e[o]] = `That is ${ROLE[o]}.`; });
      return U.mc({ q: `<p>${U.esc(e.setup)}</p><p>${ASK[k]}</p>`, ok: e[k], bad: others.map(o => e[o]), why,
        hint: H1[k], hint2: `You want ${ROLE[k]}.`,
        steps: [`You want ${ROLE[k]}.`, `Here that is: ${U.esc(e[k])}.`, 'The other options play different roles in the same experiment.'] });
    }
  });

  const BLIND = ['Both the subjects and the people measuring results', 'Only the people measuring results', 'Only the subjects', 'Nobody'];
  const BWHY = ['Each subject sees only one version and does not know another exists, and the analysts can be kept unaware too.', 'The subjects can see which treatment they get, but the people measuring the results can still be kept unaware.'];
  const CON = [
    ['Why are units assigned to treatments at random?', 'To spread lurking variables evenly, so differences can be credited to the treatments', ['To make the sample bigger', 'So that every unit gets every treatment', 'So the researchers know who is in each group'], 'Random assignment spreads lurking variables evenly across groups; then the treatment is the only systematic difference.'],
    ['What is a placebo?', "A dummy treatment that can't directly affect the response", ['The group that gets the real treatment', 'A variable that clouds the results', 'The outcome that is measured'], 'A placebo, such as a pill with no medication in it, cannot directly affect the response.'],
    ['What does double-blind mean?', 'Neither the subjects nor the researchers working with them know who got which treatment', ["The subjects don't know the purpose of the study", 'Two separate teams analyse the data', 'The study is run twice'], 'In a double-blind experiment, both the subjects and the researchers working with them are blinded.'],
    ['A study only observes that drivers who use the demand heat map earn more; nobody is assigned to use it. What can it show?', 'A relationship, but not that the heat map causes higher earnings', ['That the heat map causes higher earnings', 'Nothing at all', 'That the heat map has no effect'], 'Without random assignment, a lurking variable such as how keen a driver is may explain both. A relationship between two variables does not show that one causes the other.'],
    ['In an experiment, what is the control group for?', 'To separate the effect of the active treatment from the effect of simply being in the study', ['To check the data for typing errors', 'To pick the sample', 'To blind the researchers'], 'The control group gets a placebo instead of the active treatment, which separates the effect of the treatment from the effect of being in the study.']
  ];
  skill('c4-control', {
    title: 'Controls, placebos and blinding', section: '1.4',
    explain: `<p>Believing you got a treatment can change the result on its own: the power of suggestion. To separate it from the real effect, researchers use a <b>control group</b> that gets a <b>placebo</b>, a treatment that cannot directly influence the response variable, such as a pill with no medication in it.</p><p><b>Blinding</b> (masking) means participants do not know whether they got the active treatment or the placebo. In a <b>double-blind</b> experiment, both the subjects and the researchers working with them are blinded. When subjects can tell which treatment they got, the researchers measuring the results can still be blinded.</p>`,
    gen(U) {
      if (Math.random() < 0.5) {
        const e = U.pick(EX), ok = BLIND[e.blind], bad = BLIND.filter((_, j) => j !== e.blind);
        const why = {}; bad.forEach(b => { why[b] = BWHY[e.blind]; });
        return U.mc({ q: `<p>${U.esc(e.setup)}</p><p>Who can be <b>blinded</b> in this study?</p>`, ok, bad, why,
          hint: 'Could the subjects tell which treatment they got? Could the people measuring be kept unaware?', hint2: e.blind === 0 ? 'Would the subjects notice anything different from a normal day?' : 'Would the subjects see or feel which version they got?',
          steps: ['Blinding is possible only for people who cannot tell which treatment a unit got.', BWHY[e.blind], `So: ${ok.toLowerCase()}.`] });
      }
      const [q, ok, bad, w] = U.pick(CON); const why = {}; bad.forEach(b => { why[b] = w; });
      return U.mc({ q: `<p>${U.esc(q)}</p>`, ok, bad, why, hint: 'Think about what makes a fair comparison between groups.', hint2: 'Which option is about keeping the comparison fair?', steps: [w, `So: ${ok.charAt(0).toLowerCase() + ok.slice(1)}.`, 'The other options describe different parts of a study.'] });
    }
  });


  /* ---------- 1.2 additions: graphs for qualitative data, replacement, variation ---------- */
  const GR = [
    { org: 'A ride-hailing app', what: 'riders by payment method', cats: ['Card', 'Cash', 'Wallet', 'Corporate', 'Voucher'] },
    { org: 'An online shop', what: 'orders by delivery option', cats: ['Courier', 'Pick-up point', 'Locker', 'Same-day', 'Post'] },
    { org: 'A bank', what: 'complaints by channel', cats: ['App', 'Phone', 'Branch', 'Email', 'Chat'] },
    { org: 'A coffee chain', what: 'sales by drink type', cats: ['Latte', 'Americano', 'Cappuccino', 'Tea', 'Flat white'] }
  ];
  const GOPT = ['Bar graph', 'Pie chart', 'Pareto chart', 'Neither a bar graph nor a pie chart'];
  skill('c2-graphs', {
    title: 'Pie charts, bar graphs and Pareto charts', section: '1.2',
    explain: `<p>Qualitative data are often shown with pie charts and bar graphs.</p><ul><li><b>Pie chart</b>: each category is a wedge of a circle, sized in proportion to the percent of individuals in that category.</li><li><b>Bar graph</b>: the length of each bar is proportional to the number or percent of individuals in that category. Bars can run vertically or horizontally.</li><li><b>Pareto chart</b>: a bar graph with the bars sorted by category size, largest to smallest. It can be easier to read than an unsorted bar graph.</li></ul><p>A pie chart needs percentages that total exactly 100%. When individuals can belong to more than one category, the percentages can total more than 100%, and when a category such as "Other/Unknown" is left out they total less. In both cases use a bar graph, not a pie chart. To make a pie chart, include the Other/Unknown category so the total is 100%.</p>`,
    gen(U) {
      const g = U.pick(GR), k = U.R(0, 2);
      const f = g.cats.map(() => U.R(4, 40) * 5), n = U.sum(f);
      const tab = (rows, head2) => `<div class="m-scroll"><table class="m-table"><thead><tr><th>Category</th><th class="n">${head2}</th></tr></thead><tbody>${rows.map(([c, v]) => `<tr><td>${U.esc(c)}</td><td class="n">${v}</td></tr>`).join('')}</tbody></table></div>`;
      if (k === 0) {
        const order = g.cats.map((c, i) => [c, f[i]]).sort((x, y) => y[1] - x[1]);
        if (new Set(f).size < f.length) return this.gen(U);
        const pos = U.R(0, 3), ok = order[pos][0], bad = U.shuffle(order.filter((_, i) => i !== pos).map(x => x[0])).slice(0, 3);
        const why = {}; bad.forEach(b => { why[b] = `${b} is in position ${order.findIndex(x => x[0] === b) + 1} when the bars are sorted largest to smallest.`; });
        return U.mc({ q: `<p>${U.esc(g.org)} counts ${U.esc(g.what)}.</p><p>In a <b>Pareto chart</b> of these data, which category is bar number ${pos + 1}, counting from the left?</p>`, table: tab(g.cats.map((c, i) => [c, f[i]]), 'Frequency'), ok, bad, why,
          hint: 'A Pareto chart sorts the bars by size.', hint2: 'Largest first, then the next largest, and so on.',
          steps: ['A Pareto chart sorts the bars from the largest category to the smallest.', `Sorted: ${order.map(x => `${x[0]} (${x[1]})`).join(', ')}.`, `Bar ${pos + 1} is ${ok}.`] });
      }
      if (k === 1) {
        const i = U.R(0, 4), pct = f[i] / n * 100;
        return U.num({ q: `<p>${U.esc(g.org)} counts ${U.esc(g.what)} and shows them in a <b>pie chart</b>.</p><p>What percent of the circle is the wedge for ${U.esc(g.cats[i])}?</p>`, table: tab(g.cats.map((c, j) => [c, f[j]]).concat([['Total', n]]), 'Frequency'), ans: pct, fmt: 'pct', tol: 0.15, ph: 'e.g. 24.5%', show: `${U.fx(pct, 1)}%`,
          hint: 'Each wedge is sized by the percent of individuals in its category.', hint2: `Divide by the total, ${n}.`,
          errs: [{ v: f[i], msg: `${f[i]} is the count. The wedge shows it as a percent of the total, ${n}.` }, { v: f[i] / n * 360, msg: 'That is the angle in degrees. The question asks for the percent of the circle.' }],
          steps: [`${U.esc(g.cats[i])}: ${f[i]} of ${n}.`, `${f[i]} ÷ ${n} = ${U.fx(f[i] / n, 4)}`, `As a percent: ${U.fx(pct, 1)}% of the circle.`] });
      }
      const over = Math.random() < 0.5;
      const pcts = over ? g.cats.map(() => U.R(15, 55)) : (() => { const t = g.cats.map(() => U.R(8, 20)); return t; })();
      const tot = U.sum(pcts);
      if (!over && tot >= 100) return this.gen(U);
      if (over && tot <= 100) return this.gen(U);
      const ctx = over ? `${U.esc(g.org)} surveyed customers about ${U.esc(g.what.split(' by ')[1])}. Customers could choose more than one answer.` : `${U.esc(g.org)} reports ${U.esc(g.what)}, but leaves out the "Other/Unknown" category.`;
      const why = { 'Pie chart': `The percentages total ${tot}%, not 100%, so a pie chart cannot be used.`, 'Pareto chart': 'A Pareto chart is a sorted bar graph, so it would work too, but the question asks which basic graph fits: the bar graph.', 'Neither a bar graph nor a pie chart': 'A bar graph still works when the percentages do not total 100%.' };
      return U.mc({ q: `<p>${ctx}</p><p>The percentages total ${tot}%. Which graph should be used?</p>`, table: tab(g.cats.map((c, j) => [c, pcts[j] + '%']), 'Percent'), ok: 'Bar graph', bad: ['Pie chart', 'Neither a bar graph nor a pie chart', 'Either a bar graph or a pie chart'], why: Object.assign(why, { 'Either a bar graph or a pie chart': `A pie chart needs percentages that total 100%. These total ${tot}%, so only the bar graph works.` }),
        hint: 'What must the percentages in a pie chart add up to?', hint2: 'A pie chart needs exactly 100%.',
        steps: [`The percentages total ${tot}%${over ? ', because customers could be in more than one category' : ', because a category is missing'}.`, 'A pie chart needs percentages that total exactly 100%.', 'So use a bar graph.'] });
    }
  }, 'c2-types');

  const REP = [
    ['A prize draw puts the ticket numbers of {n} customers in a box. A ticket is drawn, written down and put back before the next draw.', 'w'],
    ['An auditor picks invoices by drawing invoice numbers from a box, returning each number to the box after recording it, until {k} numbers are drawn from {n}.', 'w'],
    ['A survey team contacts {k} of the company\'s {n} customers, chosen at random. No customer is contacted twice.', 'L'],
    ['An analyst randomly picks {k} of {n} trips from the trip log for a quality check. Each trip can be picked only once.', 'L'],
    ['A regional manager randomly picks {k} of the {n} stores in the region for a surprise visit. A store cannot be visited twice.', 'S'],
    ['A team leader draws {k} names at random from the {n} people on the team for a feedback session. Each person can be drawn only once.', 'S']
  ];
  const ROPT = { w: 'With replacement: the same member could be picked more than once', L: 'Without replacement, from a large population: about the same as with replacement', S: 'Without replacement, from a small population: the choice of method matters' };
  const RBAD = 'With replacement, so each member can be picked only once';
  skill('c2-replace', {
    title: 'Sampling with and without replacement', section: '1.2',
    explain: `<p>In sampling <b>with replacement</b>, a member who is picked goes back into the population and can be chosen again. True random sampling is done with replacement.</p><p>In sampling <b>without replacement</b>, a member can be chosen only once. Surveys are typically done without replacement.</p><p>Most samples come from large populations and are small compared with them. Then sampling without replacement is approximately the same as sampling with replacement, because the chance of picking the same individual twice is very low. The difference becomes a mathematical issue only when the population is small.</p>`,
    gen(U) {
      const [t, kind] = U.pick(REP);
      const n = kind === 'L' ? U.R(20, 200) * 100 : kind === 'S' ? U.R(8, 20) : U.R(40, 400), k = kind === 'S' ? U.R(2, 4) : U.R(5, 30) * (kind === 'L' ? 10 : 1);
      const ok = ROPT[kind], bad = Object.values(ROPT).filter(x => x !== ok).concat([RBAD]);
      const why = {}; bad.forEach(b => { why[b] = b === RBAD ? 'With replacement means a picked member goes back and can be picked again.' : kind === 'w' ? 'Each pick is put back before the next one, so this is with replacement.' : kind === 'L' ? `No one is picked twice, so it is without replacement; with ${U.fx(n)} in the population, that is about the same as with replacement.` : `No one is picked twice, so it is without replacement; with only ${n} in the population, the method matters.`; });
      return U.mc({ q: `<p>${U.esc(t.replace('{n}', U.fx(n)).replace('{k}', U.fx(k)))}</p><p>Which description fits this sample?</p>`, ok, bad, why,
        hint: 'Can the same member be picked twice? How big is the population?', hint2: kind === 'w' ? 'What happens to a pick before the next draw?' : `The population has ${U.fx(n)} members.`,
        steps: [kind === 'w' ? 'Each pick goes back before the next draw, so the same member could be picked again.' : 'Each member can be picked only once, so this is without replacement.', kind === 'w' ? 'That is sampling with replacement.' : kind === 'L' ? `The population (${U.fx(n)}) is large compared with the sample (${U.fx(k)}), so this is about the same as sampling with replacement.` : `The population (${n}) is small, so sampling without replacement differs from sampling with replacement.`, `So: ${ok.charAt(0).toLowerCase() + ok.slice(1)}.`] });
    }
  }, 'c2-methods');

  skill('c2-variation', {
    title: 'Variation in data and samples', section: '1.2',
    explain: `<p><b>Variation is present in any set of data.</b> Eight cans labelled 16 ounces might measure 15.8, 16.1, 15.2, 14.8, 15.8, 15.9, 16.0 and 15.5 ounces. The differences can come from different people measuring, or from the exact amount in each can varying. Your data may differ from someone else's collected for the same purpose; that is natural. If two people get very different results, they should check their data-collection methods and accuracy.</p><p><b>Samples vary too.</b> Two samples from the same population will likely be different, even with the same sampling method, and neither is wrong. Larger samples may come closer to the population value, but they will still differ from each other. A sample of a few hundred is enough for many purposes; well-run random polls of 1,200 to 1,500 are considered large enough. Many large samples are still biased: call-in surveys are always biased, because people choose whether to respond.</p>`,
    gen(U) {
      const k = U.R(0, 3);
      if (k === 0) {
        const a = U.R(320, 380) * 10, b = a + U.pick([-1, 1]) * U.R(4, 12) * 10, n = U.R(15, 40) * 10;
        const ok = 'Normal variation between samples; neither result is wrong', bad = ['One of the analysts must have made a mistake', 'The average order value of all orders changed between the two samples', 'Random samples of the same size should give identical results'];
        const why = {}; bad.forEach(x => { why[x] = 'Two random samples from the same population will likely differ, and that is normal.'; });
        return U.mc({ q: `<p>Two analysts each draw a random sample of ${n} orders from last month's orders. One finds an average order value of ${U.fx(a)} KZT, the other ${U.fx(b)} KZT.</p><p>What does the difference most likely show?</p>`, ok, bad, why,
          hint: 'Would two different samples contain the same orders?', hint2: 'Think about what the book says about two samples from one population.',
          steps: ['The two samples contain different orders from the same population.', 'Two samples from the same population will likely be different, and neither is wrong.', 'So this is normal variation between samples.'] });
      }
      if (k === 1) {
        const big = U.R(5, 20) * 1000, r1 = U.R(3, 6) * 100, r2 = U.R(12, 15) * 100;
        const opts = [`A random sample of ${U.fx(r2)} drivers`, `A random sample of ${U.fx(r1)} drivers`, `A call-in survey answered by ${U.fx(big)} drivers`, `The first ${U.fx(r1)} drivers to log in on Monday`];
        const why = { [opts[1]]: 'A random sample, but a larger random sample may come closer to the population value.', [opts[2]]: 'Large, but call-in surveys are always biased: people choose whether to respond.', [opts[3]]: 'This is a convenience sample, which can be highly biased.' };
        return U.mc({ q: `<p>A ride-hailing company wants the average weekly hours worked by all its drivers.</p><p>Which sample is most likely to give a result closest to the population value?</p>`, ok: opts[0], bad: opts.slice(1), why,
          hint: 'Size helps only if the sample is not biased.', hint2: 'Rule out any sample where people choose themselves or are simply easy to reach.',
          steps: ['Call-in surveys are always biased, however large, because people choose whether to respond.', 'The first drivers to log in are a convenience sample, which can be biased.', `Of the random samples, the larger one (${U.fx(r2)}) may come closer to the population value.`] });
      }
      if (k === 2) {
        const opts = ['They should check their data-collection methods and accuracy', 'They should average the two results and report that', 'They should keep the result that looks more reasonable', 'They should assume the population changed between the two counts'];
        const t = U.pick(['count the number of cars in a car park at 9:00', 'weigh the same batch of 50 parcels', 'time the same 30 checkout transactions']);
        const why = {}; opts.slice(1).forEach(x => { why[x] = 'When two people get very different results, the book says to re-evaluate how the data were taken and how accurately.'; });
        return U.mc({ q: `<p>Two staff members ${t} and get very different results.</p><p>What should they do?</p>`, ok: opts[0], bad: opts.slice(1), why,
          hint: 'Some variation is natural. Very different results are a warning sign.', hint2: 'Look at how the data were taken.',
          steps: ['Small differences between people collecting the same data are natural.', 'Very different results suggest a problem with how the data were taken.', 'So they should check their data-collection methods and accuracy.'] });
      }
      const vals = Array.from({ length: 8 }, () => U.R(970, 1010) / 10), lab = U.pick([['bags of rice labelled 100 g', 'g'], ['bottles labelled 100 ml', 'ml']]);
      const opts = ['The amount in each item varies, and different people may measure slightly differently', 'The labels must be false', 'The measuring device is broken', 'The items come from different populations'];
      const why = {}; opts.slice(1).forEach(x => { why[x] = 'Variation is present in any set of data. Here it can come from the fill amount varying and from who measures.'; });
      return U.mc({ q: `<p>Eight ${lab[0]} are measured: ${vals.map(v => U.fx(v, 1)).join(', ')} ${lab[1]}.</p><p>What is the most likely explanation for the differences?</p>`, ok: opts[0], bad: opts.slice(1), why,
        hint: 'Is variation unusual in measured data?', hint2: 'Think of the 16-ounce cans example.',
        steps: ['Variation is present in any set of data.', 'The fill amount varies from item to item, and different people may measure differently.', 'This alone does not show the labels are false or the device is broken.'] });
    }
  }, 'c2-errors');

  /* ---------- 1.3 addition: checking a frequency table ---------- */
  skill('c3-check', {
    title: 'Checking a frequency table', section: '1.3',
    explain: `<p>Check a frequency table in three ways. The <b>frequencies</b> should add up to the sample size. Each <b>relative frequency</b> should equal its frequency divided by the sample size. Each <b>cumulative relative frequency</b> should equal the one above it plus the relative frequency in its own row, and the last entry should be 1.</p>`,
    gen(U) {
      const { c, vals, f, n } = freqSet(U, false), rel = f.map(x => x / n), cum = rel.map((_, i) => U.sum(rel.slice(0, i + 1)));
      const type = U.R(0, 2), row = type === 2 ? 5 : U.R(1, 4), F = f.slice(), REL = rel.map(x => x), CUM = cum.map(x => x);
      let err = '';
      if (type === 0) { F[row] = f[row] + U.pick([-2, 2, 3]); if (F[row] < 1) F[row] = f[row] + 3; err = `The frequency in this row is ${F[row]}, but ${F[row]} ÷ ${n} = ${U.fx(F[row] / n, 3)}, not the ${U.fx(rel[row], 3)} shown. The frequencies add up to ${U.sum(F)}, not the sample size of ${n}.`; }
      if (type === 1) { REL[row] = rel[row] + U.pick([-1, 1]) * U.R(3, 6) / 100; if (REL[row] <= 0) REL[row] = rel[row] + 0.05; err = `${f[row]} ÷ ${n} = ${U.fx(rel[row], 3)}, but the table shows ${U.fx(REL[row], 3)}.`; }
      if (type === 2) { CUM[row] = 1 - U.R(3, 6) / 100; err = `The last cumulative relative frequency should be 1 (${U.fx(cum[row - 1], 3)} + ${U.fx(rel[row], 3)} = 1.000), but the table shows ${U.fx(CUM[row], 3)}.`; }
      const table = `<div class="m-scroll"><table class="m-table"><thead><tr><th class="n">${U.esc(c.lab)}</th><th class="n">Frequency</th><th class="n">Relative frequency</th><th class="n">Cumulative relative frequency</th></tr></thead><tbody>${vals.map((v, i) => `<tr><td class="n">${v}</td><td class="n">${F[i]}</td><td class="n">${U.fx(REL[i], 3)}</td><td class="n">${U.fx(CUM[i], 3)}</td></tr>`).join('')}</tbody></table></div>`;
      const ok = `The row for ${vals[row]}`, others = U.shuffle(vals.map((_, i) => i).filter(i => i !== row)).slice(0, 3), bad = others.map(i => `The row for ${vals[i]}`);
      const why = {}; others.forEach(i => { why[`The row for ${vals[i]}`] = `In the row for ${vals[i]}, ${f[i]} ÷ ${n} = ${U.fx(rel[i], 3)} and the cumulative entry adds up, so it is consistent.`; });
      return U.mc({ q: `<p>${U.esc(c.lab)} for a sample of ${n} ${c.unit}. Exactly one row of the table contains an error.</p><p>Which row?</p>`, table, ok, bad, why,
        hint: 'Check each relative frequency (frequency ÷ sample size), then each cumulative entry (the one above plus this row).', hint2: `Start by adding the frequency column and comparing it with ${n}.`,
        steps: [`Check: frequencies should add to ${n}; each relative frequency = frequency ÷ ${n}; each cumulative entry = the one above + this row's relative frequency.`, err, `So the error is in the row for ${vals[row]}.`] });
    }
  });

  (window.COURSE_CHAPTERS = window.COURSE_CHAPTERS || []).push(ch);
})();
