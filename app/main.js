// HomeLedger router and interactions.
// Hash routes: #/ (dashboard), #/transactions, #/budgets, #/goals, #/insights.
// State the household changes (added transactions, budget edits, goal
// contributions) is kept in localStorage under one key, so it survives a
// reload and is counted on every page. Nothing leaves the browser.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { MONTHS, CATEGORIES } from './data.js';
import { dashboard, transactionsView, budgetsView, goalsView, insightsView, notFound } from './views.js';

const app = document.getElementById('app');
const KEY = 'homeledger-v1';

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    return {
      month: MONTHS[raw.month] ? raw.month : '2026-11',
      added: Array.isArray(raw.added) ? raw.added : [],
      budgets: raw.budgets && typeof raw.budgets === 'object' ? raw.budgets : {},
      goalExtra: raw.goalExtra && typeof raw.goalExtra === 'object' ? raw.goalExtra : {},
    };
  } catch {
    return { month: '2026-11', added: [], budgets: {}, goalExtra: {} };
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or storage full: the page still works for this visit.
  }
}

function nav() {
  const links = document.querySelectorAll('nav a');
  const hash = location.hash || '#/';
  links.forEach((a) => {
    const on = a.getAttribute('href') === hash || (hash === '#/' && a.getAttribute('href') === '#/');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  let html;
  if (hash === '#/' || hash === '#') html = dashboard(state);
  else if (hash.startsWith('#/transactions')) html = transactionsView(state);
  else if (hash.startsWith('#/budgets')) html = budgetsView(state);
  else if (hash.startsWith('#/goals')) html = goalsView(state);
  else if (hash.startsWith('#/insights')) html = insightsView(state);
  else html = notFound();
  app.innerHTML = html;
  document.title = {
    '#/': 'HomeLedger — Household Budget',
    '#/transactions': 'Transactions | HomeLedger',
    '#/budgets': 'Budgets | HomeLedger',
    '#/goals': 'Savings Goals | HomeLedger',
    '#/insights': 'Insights | HomeLedger',
  }[hash.split('?')[0]] || 'HomeLedger — Household Budget';
  nav();
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire() {
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      state.month = monthSelect.value;
      saveState();
      render();
    });
  }

  const filterCat = document.getElementById('filter-cat');
  const filterText = document.getElementById('filter-text');
  const txnBody = document.getElementById('txn-body');
  const txnCount = document.getElementById('txn-count');
  function applyFilter() {
    if (!txnBody) return;
    const cat = filterCat ? filterCat.value : '';
    const q = filterText ? filterText.value.trim().toLowerCase() : '';
    let shown = 0;
    let sum = 0;
    txnBody.querySelectorAll('tr').forEach((row) => {
      const ok = (!cat || row.dataset.cat === cat) && (!q || row.dataset.desc.includes(q));
      row.style.display = ok ? '' : 'none';
      if (ok) {
        shown += 1;
        const num = row.querySelector('.num');
        if (num) sum += Number(num.textContent.replace(/[^0-9]/g, '')) || 0;
      }
    });
    if (txnCount) txnCount.textContent = `${shown} shown · ¥${sum.toLocaleString('en-US')}`;
  }
  if (filterCat) filterCat.addEventListener('change', applyFilter);
  if (filterText) filterText.addEventListener('input', applyFilter);

  txnBody?.querySelectorAll('.del').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.added = state.added.filter((t) => t.id !== btn.dataset.key);
      saveState();
      render();
    });
  });

  const addForm = document.getElementById('add-txn');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = document.getElementById('f-date').value;
      const desc = document.getElementById('f-desc').value.trim();
      const cat = document.getElementById('f-cat').value;
      const amount = Math.round(Number(document.getElementById('f-amount').value));
      if (!date || !desc || !CATEGORIES.some((c) => c.id === cat) || !(amount > 0)) return;
      state.added.push({ id: 'u' + Date.now().toString(36), date, desc, cat, amount, month: state.month, added: true });
      saveState();
      render();
    });
  }

  const budgetForm = document.getElementById('budget-form');
  if (budgetForm) {
    budgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      budgetForm.querySelectorAll('.budget-input').forEach((input) => {
        const v = Math.round(Number(input.value));
        if (Number.isFinite(v) && v >= 0) state.budgets[input.dataset.cat] = v;
      });
      saveState();
      const saved = document.getElementById('budget-saved');
      if (saved) saved.textContent = 'Saved — the dashboard uses these now.';
      render();
    });
  }

  document.querySelectorAll('.goal-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.round(Number(form.querySelector('input').value));
      if (!(amount > 0)) return;
      const id = form.dataset.goal;
      state.goalExtra[id] = (state.goalExtra[id] ?? 0) + amount;
      saveState();
      render();
    });
  });
}

window.addEventListener('hashchange', render);
render();
