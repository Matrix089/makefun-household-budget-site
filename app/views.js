// Views: one render function per hash route. Each returns an HTML string;
// main.js wires up the controls after inserting it. All figures come from
// data.js plus whatever the household added in this browser (localStorage).

import { CATEGORIES, GOALS, BILLS, MONTHS, monthTotal, categoryTotal } from './data.js';
import { donut, hbar, compareBars } from './charts.js';

export const fmt = (n) => '¥' + Math.round(n).toLocaleString('en-US');

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#8a8f98';
}

export function monthPicker(month) {
  return `<label class="month-picker">Month
    <select id="month-select" aria-label="Choose month">
      ${Object.keys(MONTHS).map((m) => `<option value="${m}"${m === month ? ' selected' : ''}>${MONTHS[m].label}</option>`).join('')}
    </select></label>`;
}

export function dashboard(state) {
  const { month, added, budgets } = state;
  const m = MONTHS[month];
  const income = monthTotal(month, 'income');
  const txns = [...m.transactions, ...added.filter((t) => t.month === month)];
  const spent = txns.reduce((s, t) => s + t.amount, 0);
  const left = income - spent;
  const saved = txns.filter((t) => t.cat === 'savings').reduce((s, t) => s + t.amount, 0);
  const rate = income > 0 ? Math.round((saved / income) * 100) : 0;
  const day = month === '2026-11' ? 26 : 31;
  const daysInMonth = month === '2026-11' ? 30 : 31;
  const pace = Math.round((spent / day) * daysInMonth);

  const segments = CATEGORIES.filter((c) => c.id !== 'savings').map((c) => ({
    label: c.name,
    color: c.color,
    value: txns.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0),
  }));
  const maxCat = Math.max(1, ...segments.map((s) => s.value));
  const recent = [...txns].sort((a, b) => (b.date + b.desc).localeCompare(a.date + a.desc)).slice(0, 8);
  const upcoming = BILLS.filter((b) => b.day > day).slice(0, 4);

  return `<section class="hero">
    <div>
      <h1>${m.label} at a glance</h1>
      <p class="lede">Income, spending and savings for ${esc('the Chen household')} — every figure below comes from the transactions on this site.</p>
    </div>
    ${monthPicker(month)}
  </section>

  <section class="cards" aria-label="Month summary">
    <article class="card stat"><span class="stat-label">Take-home pay</span><strong>${fmt(income)}</strong><span class="muted">2 salaries, paid ${month === '2026-11' ? '5 and 8 Nov' : '7 and 9 Oct'}</span></article>
    <article class="card stat"><span class="stat-label">Spent so far</span><strong>${fmt(spent)}</strong><span class="muted">${txns.length} transactions · on pace for ${fmt(pace)} this month</span></article>
    <article class="card stat"><span class="stat-label">Left to spend</span><strong class="${left < 0 ? 'over' : ''}">${fmt(left)}</strong><span class="muted">${left < 0 ? 'Over income — see Budgets' : 'of this month’s pay, after everything'}</span></article>
    <article class="card stat"><span class="stat-label">Saved this month</span><strong>${fmt(saved)}</strong><span class="muted">${rate}% savings rate</span></article>
  </section>

  <section class="grid-two">
    <article class="card">
      <h2>Where the money went</h2>
      ${donut(segments)}
      <ul class="legend">
        ${segments.filter((s) => s.value > 0).sort((a, b) => b.value - a.value).map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<strong>${fmt(s.value)}</strong></li>`).join('')}
      </ul>
    </article>
    <article class="card">
      <h2>Budget vs actual</h2>
      <p class="muted">Bars show actual spending against the budget set for each category.</p>
      <ul class="budget-bars">
        ${CATEGORIES.map((c) => {
          const actual = txns.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0);
          const budget = budgets[c.id] ?? c.budget;
          const pct = budget > 0 ? Math.round((actual / budget) * 100) : 0;
          return `<li><div class="bb-head"><span>${c.name}</span><span>${fmt(actual)} of ${fmt(budget)} · ${pct}%</span></div>${hbar(actual, budget, pct > 100 ? '#c0392b' : c.color)}${pct > 100 ? '<span class="over">Over budget</span>' : ''}</li>`;
        }).join('')}
      </ul>
      <p><a class="btn" href="#/budgets">Adjust budgets</a></p>
    </article>
  </section>

  <section class="grid-two">
    <article class="card">
      <h2>Recent spending</h2>
      <table class="txns"><tbody>
        ${recent.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.desc)}</td><td><span class="tag" style="--c:${catColor(t.cat)}">${catName(t.cat)}</span></td><td class="num">${fmt(t.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p><a class="btn" href="#/transactions">All transactions</a></p>
    </article>
    <article class="card">
      <h2>Still to come in ${m.label.split(' ')[0]}</h2>
      ${upcoming.length ? `<ul class="bills">${upcoming.map((b) => `<li><span>${b.name}</span><span>${b.day} ${m.label.split(' ')[0]} · ${fmt(b.amount)}</span></li>`).join('')}</ul>` : '<p class="muted">No scheduled bills left this month — the rent, savings transfer and kindergarten fee are already paid.</p>'}
      <h2 class="sub">Savings goals</h2>
      ${GOALS.map((g) => {
        const extra = state.goalExtra[g.id] ?? 0;
        const pct = Math.min(100, Math.round(((g.saved + extra) / g.target) * 100));
        return `<div class="goal-mini"><div class="bb-head"><span>${g.name}</span><span>${fmt(g.saved + extra)} of ${fmt(g.target)}</span></div>${hbar(g.saved + extra, g.target, '#3a7d44')}</div>`;
      }).join('')}
      <p><a class="btn" href="#/goals">See goals</a></p>
    </article>
  </section>`;
}

export function transactionsView(state) {
  const { month, added } = state;
  const m = MONTHS[month];
  const all = [...m.transactions, ...added.filter((t) => t.month === month)]
    .sort((a, b) => b.date.localeCompare(a.date) || b.desc.localeCompare(a.desc));
  const total = all.reduce((s, t) => s + t.amount, 0);
  return `<section class="hero"><div><h1>Transactions</h1>
    <p class="lede">${all.length} transactions in ${m.label}, ${fmt(total)} in total. Filter by category, search by name, or add one of your own — it is saved in this browser and counted everywhere.</p></div>
    ${monthPicker(month)}</section>

  <section class="card">
    <div class="filters">
      <label>Category
        <select id="filter-cat">
          <option value="">All categories</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}
        </select></label>
      <label>Search
        <input id="filter-text" type="search" placeholder="e.g. Hema, Didi, rent" aria-label="Search transactions"></label>
    </div>
    <table class="txns full"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody id="txn-body">
      ${all.map((t) => `<tr data-cat="${t.cat}" data-desc="${esc(t.desc.toLowerCase())}"><td>${t.date}</td><td>${esc(t.desc)}</td><td><span class="tag" style="--c:${catColor(t.cat)}">${catName(t.cat)}</span></td><td class="num">${fmt(t.amount)}</td><td>${t.added ? `<button class="del" data-key="${esc(t.id || '')}" aria-label="Delete ${esc(t.desc)}">Delete</button>` : ''}</td></tr>`).join('')}
    </tbody></table>
    <p class="muted" id="txn-count">${all.length} shown · ${fmt(total)}</p>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-txn" class="add-form">
      <label>Date <input type="date" id="f-date" value="${month}-26" min="${month}-01" max="${month}-28" required></label>
      <label>What <input type="text" id="f-desc" placeholder="e.g. Wet market vegetables" maxlength="60" required></label>
      <label>Category <select id="f-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount (¥) <input type="number" id="f-amount" min="1" max="100000" step="1" placeholder="120" required></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
    <p class="muted">Added transactions are stored in this browser only (localStorage) and are included in the dashboard, budgets and insights at once.</p>
  </section>`;
}

export function budgetsView(state) {
  const { month, added, budgets } = state;
  const m = MONTHS[month];
  const txns = [...m.transactions, ...added.filter((t) => t.month === month)];
  const income = monthTotal(month, 'income');
  const totalBudget = CATEGORIES.reduce((s, c) => s + (budgets[c.id] ?? c.budget), 0);
  return `<section class="hero"><div><h1>Budgets for ${m.label}</h1>
    <p class="lede">Set a monthly cap per category. The site warns you the moment spending passes it — change any number and the dashboard updates with it.</p></div>
    ${monthPicker(month)}</section>

  <section class="card">
    <p class="budget-total">Planned spending <strong>${fmt(totalBudget)}</strong> of ${fmt(income)} income · <strong>${fmt(income - totalBudget)}</strong> left unbudgeted</p>
    <form id="budget-form">
    <table class="txns full"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th style="width:38%">Progress</th><th></th></tr></thead>
    <tbody>
      ${CATEGORIES.map((c) => {
        const actual = txns.filter((t) => t.cat === c.id).reduce((s, t) => s + t.amount, 0);
        const budget = budgets[c.id] ?? c.budget;
        const pct = budget > 0 ? Math.round((actual / budget) * 100) : 0;
        return `<tr><td><span class="dot" style="background:${c.color}"></span> ${c.name}</td>
          <td class="num">${fmt(actual)}</td>
          <td class="num"><input type="number" class="budget-input" data-cat="${c.id}" value="${budget}" min="0" max="100000" step="10" aria-label="Budget for ${c.name}"></td>
          <td>${hbar(actual, budget, pct > 100 ? '#c0392b' : c.color)}<span class="muted">${pct}%</span></td>
          <td>${pct > 100 ? '<span class="over">Over by ' + fmt(actual - budget) + '</span>' : pct >= 90 ? '<span class="warn">Nearly there</span>' : '<span class="ok">On track</span>'}</td></tr>`;
      }).join('')}
    </tbody></table>
    <p><button class="btn primary" type="submit">Save budgets</button> <span class="muted" id="budget-saved"></span></p>
    </form>
    <h2 class="sub">Recurring bills</h2>
    <p class="muted">The fixed payments that land every month, so they never surprise the budget.</p>
    <ul class="bills">${BILLS.map((b) => `<li><span>${b.name} <span class="muted">— ${b.note}</span></span><span>Day ${b.day} · ${fmt(b.amount)}</span></li>`).join('')}</ul>
  </section>`;
}

export function goalsView(state) {
  const { goalExtra } = state;
  return `<section class="hero"><div><h1>Savings goals</h1>
    <p class="lede">Three things the household is saving for. Add to a goal and the progress bar, the dashboard and the total saved all move together.</p></div></section>
  <section class="cards goals">
    ${GOALS.map((g) => {
      const extra = goalExtra[g.id] ?? 0;
      const saved = g.saved + extra;
      const pct = Math.min(100, Math.round((saved / g.target) * 100));
      const left = Math.max(0, g.target - saved);
      return `<article class="card goal">
        <h2>${g.name}</h2>
        <p class="muted">${g.note}</p>
        <p class="goal-nums"><strong>${fmt(saved)}</strong> of ${fmt(g.target)} · ${pct}%</p>
        ${hbar(saved, g.target, '#3a7d44')}
        <p class="muted">${left > 0 ? fmt(left) + ' to go' : 'Goal reached!'}</p>
        <form class="goal-form" data-goal="${g.id}">
          <label>Add ¥ <input type="number" min="10" max="100000" step="10" value="500" aria-label="Amount to add to ${g.name}"></label>
          <button class="btn primary" type="submit">Add to goal</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <section class="card">
    <h2>How the goals are funded</h2>
    <p>The ¥3,000 monthly auto-transfer lands on the 1st and is split by a standing rule: ¥1,800 to the emergency fund, ¥700 to the Chengdu trip and ¥500 to the laptop. Anything left over at month end — November is on track for about ¥1,500 — goes to the emergency fund first.</p>
  </section>`;
}

export function insightsView(state) {
  const { month, added } = state;
  const other = month === '2026-11' ? '2026-10' : '2026-11';
  const rows = CATEGORIES.map((c) => ({
    label: c.name,
    oct: categoryTotal('2026-10', c.id) + added.filter((t) => t.month === '2026-10' && t.cat === c.id).reduce((s, t) => s + t.amount, 0),
    nov: categoryTotal('2026-11', c.id) + added.filter((t) => t.month === '2026-11' && t.cat === c.id).reduce((s, t) => s + t.amount, 0),
  }));
  const spent = (mm) => monthTotal(mm, 'spending') + added.filter((t) => t.month === mm).reduce((s, t) => s + t.amount, 0);
  const novSpent = spent('2026-11');
  const octSpent = spent('2026-10');
  const diff = novSpent - octSpent;
  const top = rows.filter((r) => r.nov > 0).sort((a, b) => b.nov - a.nov)[0];
  const dining = rows.find((r) => r.label === 'Dining Out');
  const shopping = rows.find((r) => r.label === 'Shopping & Clothing');
  const groceries = rows.find((r) => r.label === 'Food & Groceries');
  const grocShare = Math.round((groceries.nov / novSpent) * 100);
  return `<section class="hero"><div><h1>Insights</h1>
    <p class="lede">What October and November actually say about this household’s money — computed from the transactions, not guessed.</p></div></section>

  <section class="cards">
    <article class="card stat"><span class="stat-label">November vs October</span><strong>${diff >= 0 ? '+' : '−'}${fmt(Math.abs(diff))}</strong><span class="muted">${diff >= 0 ? 'more spent than October' : 'less spent than October'} (${fmt(octSpent)} → ${fmt(novSpent)})</span></article>
    <article class="card stat"><span class="stat-label">Biggest category</span><strong>${top.label}</strong><span class="muted">${fmt(top.nov)} in November, rent included</span></article>
    <article class="card stat"><span class="stat-label">Groceries share</span><strong>${grocShare}%</strong><span class="muted">of all November spending went on food at home</span></article>
  </section>

  <section class="card">
    <h2>October vs November, by category</h2>
    <p class="muted"><span class="swatch oct"></span> October &nbsp; <span class="swatch nov"></span> November</p>
    ${compareBars(rows)}
  </section>

  <section class="grid-two">
    <article class="card">
      <h2>What stands out</h2>
      <ul class="notes">
        <li><strong>Dining out rose ${fmt(dining.nov - dining.oct)}</strong> in November (${fmt(dining.oct)} → ${fmt(dining.nov)}): one hotpot night with friends (¥286) and a family dinner (¥198) account for most of it. One fewer takeaway a week would keep it comfortably under the ¥800 budget.</li>
        <li><strong>Shopping rose ${fmt(shopping.nov - shopping.oct)}</strong> on Double 11 buying (${fmt(shopping.oct)} → ${fmt(shopping.nov)}), but stayed inside the ¥1,200 cap: the sale purchases — shoes, home goods and a winter coat — were planned, unlike October’s one-off boots (¥420) and schoolbag (¥320).</li>
        <li><strong>Groceries are the steadiest line:</strong> four Hema shops a month at ¥340–¥490 plus wet-market top-ups, ${fmt(groceries.nov)} in November against a ¥3,000 budget — the one category with room to spare every month.</li>
        <li><strong>Transport is predictable:</strong> two ¥100 metro top-ups plus a handful of Didi rides, ${fmt(rows.find((r) => r.label === 'Transport').nov)} of a ¥900 budget. Nothing to fix here.</li>
      </ul>
    </article>
    <article class="card">
      <h2>Three moves for December</h2>
      <ol class="notes">
        <li><strong>Cap dining at ¥700.</strong> November finished at ${fmt(dining.nov)}; a ¥100 cut is one fewer takeaway a week.</li>
        <li><strong>Move the spare ¥1,500 to the emergency fund.</strong> November ends about ${fmt(monthTotal('2026-11', 'income') - novSpent)} ahead — that closes the gap to the ¥30,000 target to under ¥10,000.</li>
        <li><strong>Keep the Double 11 habit:</strong> sale buying inside a fixed cap worked. Set the December shopping budget to ¥900 now, before the sales start.</li>
      </ol>
      <h2 class="sub">How this site works</h2>
      <p class="muted">All data lives in the site’s own files and in this browser: add a transaction, change a budget or feed a goal and every page updates. Nothing is sent anywhere — there is no account, no tracking and no network request.</p>
    </article>
  </section>`;
}

export function notFound() {
  return `<section class="card"><h1>Page not found</h1><p class="muted">That address is not part of this site. Try the dashboard, transactions, budgets, goals or insights from the menu above.</p><p><a class="btn primary" href="#/">Back to the dashboard</a></p></section>`;
}
