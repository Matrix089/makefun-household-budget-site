// HomeLedger data: the Chen household budget, October and November 2026.
// A fictional three-person household in Shanghai. Every figure below is the
// site's own content: no figure is fetched from anywhere at run time.
//
// Amounts are in Chinese yuan (CNY). Income is the household's take-home pay;
// each month's transactions are listed in full for November and in full for
// October, so the month switcher, the totals and the charts all agree.

export const HOUSEHOLD = {
  name: 'The Chen Household',
  members: 'Li Wei, Mei Chen and their daughter Xiao Yu (age 5), Shanghai',
  currency: '¥',
  months: ['2026-10', '2026-11'],
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#4f6df5', budget: 5200 },
  { id: 'groceries', name: 'Food & Groceries', color: '#2fa36b', budget: 3000 },
  { id: 'dining', name: 'Dining Out', color: '#e07840', budget: 800 },
  { id: 'transport', name: 'Transport', color: '#7a5fd0', budget: 900 },
  { id: 'utilities', name: 'Utilities & Phone', color: '#2b8a9e', budget: 650 },
  { id: 'childcare', name: 'Childcare & Education', color: '#d14d7a', budget: 1800 },
  { id: 'health', name: 'Health', color: '#b98a1d', budget: 500 },
  { id: 'entertainment', name: 'Entertainment', color: '#4d9de0', budget: 600 },
  { id: 'shopping', name: 'Shopping & Clothing', color: '#8a6d3b', budget: 1200 },
  { id: 'savings', name: 'Savings', color: '#3a7d44', budget: 3000 },
  { id: 'misc', name: 'Other', color: '#8a8f98', budget: 400 },
];

export const MONTHS = {
  '2026-11': {
    label: 'November 2026',
    income: [
      { date: '2026-11-05', source: 'Salary — Li Wei', amount: 11200 },
      { date: '2026-11-08', source: 'Salary — Mei Chen', amount: 7200 },
    ],
    transactions: [
      { date: '2026-11-01', desc: 'Monthly rent', cat: 'housing', amount: 5200 },
      { date: '2026-11-01', desc: 'Auto-transfer to savings', cat: 'savings', amount: 3000 },
      { date: '2026-11-01', desc: 'Hema weekly shop', cat: 'groceries', amount: 486 },
      { date: '2026-11-02', desc: 'Kindergarten monthly fee', cat: 'childcare', amount: 1200 },
      { date: '2026-11-02', desc: 'Lanzhou beef noodles', cat: 'dining', amount: 46 },
      { date: '2026-11-03', desc: 'Electricity bill', cat: 'utilities', amount: 186 },
      { date: '2026-11-03', desc: 'Didi to the office', cat: 'transport', amount: 36 },
      { date: '2026-11-04', desc: 'Wet market vegetables', cat: 'groceries', amount: 96 },
      { date: '2026-11-04', desc: 'Cinema — two tickets', cat: 'entertainment', amount: 96 },
      { date: '2026-11-05', desc: 'Water bill', cat: 'utilities', amount: 42 },
      { date: '2026-11-05', desc: 'Haircut — Li Wei', cat: 'misc', amount: 68 },
      { date: '2026-11-05', desc: 'Lunch with colleagues', cat: 'dining', amount: 68 },
      { date: '2026-11-06', desc: 'Metro card top-up', cat: 'transport', amount: 200 },
      { date: '2026-11-06', desc: 'Pharmacy — cold medicine', cat: 'health', amount: 128 },
      { date: '2026-11-07', desc: 'Hema weekly shop', cat: 'groceries', amount: 412 },
      { date: '2026-11-07', desc: 'Winter jacket — Xiao Yu', cat: 'shopping', amount: 268 },
      { date: '2026-11-07', desc: 'Gas bill', cat: 'utilities', amount: 68 },
      { date: '2026-11-08', desc: 'Hotpot with friends', cat: 'dining', amount: 286 },
      { date: '2026-11-08', desc: 'Streaming subscription', cat: 'entertainment', amount: 25 },
      { date: '2026-11-09', desc: 'Bakery and fruit', cat: 'groceries', amount: 128 },
      { date: '2026-11-09', desc: 'Picture books — Xiao Yu', cat: 'childcare', amount: 86 },
      { date: '2026-11-10', desc: 'Phone bills — two lines', cat: 'utilities', amount: 158 },
      { date: '2026-11-10', desc: 'Didi home late', cat: 'transport', amount: 58 },
      { date: '2026-11-10', desc: 'Farewell gift for a colleague', cat: 'misc', amount: 120 },
      { date: '2026-11-11', desc: 'Art class — Xiao Yu', cat: 'childcare', amount: 240 },
      { date: '2026-11-11', desc: 'Double 11 — running shoes', cat: 'shopping', amount: 189 },
      { date: '2026-11-11', desc: 'Double 11 — home goods', cat: 'shopping', amount: 156 },
      { date: '2026-11-12', desc: 'Wet market vegetables', cat: 'groceries', amount: 87 },
      { date: '2026-11-12', desc: 'Board game night', cat: 'entertainment', amount: 88 },
      { date: '2026-11-12', desc: 'Bus card top-up', cat: 'transport', amount: 50 },
      { date: '2026-11-13', desc: 'Takeaway lunch', cat: 'dining', amount: 42 },
      { date: '2026-11-13', desc: 'Dentist check-up — Mei Chen', cat: 'health', amount: 180 },
      { date: '2026-11-14', desc: 'Hema weekly shop', cat: 'groceries', amount: 438 },
      { date: '2026-11-14', desc: 'Broadband — monthly', cat: 'utilities', amount: 99 },
      { date: '2026-11-15', desc: 'Didi to the airport', cat: 'transport', amount: 72 },
      { date: '2026-11-15', desc: 'Phone case and screen protector', cat: 'shopping', amount: 68 },
      { date: '2026-11-16', desc: 'Fruit stall', cat: 'groceries', amount: 64 },
      { date: '2026-11-16', desc: 'KTV evening with friends', cat: 'entertainment', amount: 210 },
      { date: '2026-11-17', desc: 'Noodle lunch', cat: 'dining', amount: 38 },
      { date: '2026-11-17', desc: 'Stationery — Xiao Yu', cat: 'misc', amount: 42 },
      { date: '2026-11-18', desc: 'Metro card top-up', cat: 'transport', amount: 100 },
      { date: '2026-11-18', desc: 'Swimming class — Xiao Yu', cat: 'childcare', amount: 124 },
      { date: '2026-11-19', desc: 'Hema weekly shop', cat: 'groceries', amount: 389 },
      { date: '2026-11-19', desc: 'Towels and bedding', cat: 'shopping', amount: 204 },
      { date: '2026-11-20', desc: 'Family restaurant dinner', cat: 'dining', amount: 198 },
      { date: '2026-11-21', desc: 'Wet market vegetables', cat: 'groceries', amount: 112 },
      { date: '2026-11-21', desc: 'Didi to the station', cat: 'transport', amount: 44 },
      { date: '2026-11-21', desc: 'Vitamins', cat: 'health', amount: 112 },
      { date: '2026-11-22', desc: 'Electricity top-up', cat: 'utilities', amount: 35 },
      { date: '2026-11-22', desc: 'Cinema — animated film', cat: 'entertainment', amount: 93 },
      { date: '2026-11-23', desc: 'Hema weekly shop', cat: 'groceries', amount: 341 },
      { date: '2026-11-23', desc: 'Metro card top-up', cat: 'transport', amount: 100 },
      { date: '2026-11-23', desc: 'Umbrella', cat: 'misc', amount: 80 },
      { date: '2026-11-24', desc: 'Takeaway dinner', cat: 'dining', amount: 57 },
      { date: '2026-11-24', desc: 'Winter coat — Li Wei', cat: 'shopping', amount: 200 },
      { date: '2026-11-25', desc: 'Wet market vegetables', cat: 'groceries', amount: 87 },
      { date: '2026-11-25', desc: 'Didi home late', cat: 'transport', amount: 52 },
    ],
  },
  '2026-10': {
    label: 'October 2026',
    income: [
      { date: '2026-10-07', source: 'Salary — Li Wei', amount: 11200 },
      { date: '2026-10-09', source: 'Salary — Mei Chen', amount: 7200 },
    ],
    transactions: [
      { date: '2026-10-01', desc: 'Monthly rent', cat: 'housing', amount: 5200 },
      { date: '2026-10-01', desc: 'Auto-transfer to savings', cat: 'savings', amount: 3000 },
      { date: '2026-10-02', desc: 'Kindergarten monthly fee', cat: 'childcare', amount: 1200 },
      { date: '2026-10-03', desc: 'Hema weekly shop', cat: 'groceries', amount: 512 },
      { date: '2026-10-05', desc: 'Electricity bill', cat: 'utilities', amount: 204 },
      { date: '2026-10-06', desc: 'Metro card top-up', cat: 'transport', amount: 200 },
      { date: '2026-10-08', desc: 'Hotpot with family', cat: 'dining', amount: 268 },
      { date: '2026-10-10', desc: 'Hema weekly shop', cat: 'groceries', amount: 468 },
      { date: '2026-10-11', desc: 'New schoolbag — Xiao Yu', cat: 'shopping', amount: 320 },
      { date: '2026-10-12', desc: 'Phone bills — two lines', cat: 'utilities', amount: 158 },
      { date: '2026-10-14', desc: 'Art class — Xiao Yu', cat: 'childcare', amount: 240 },
      { date: '2026-10-15', desc: 'Didi to the office', cat: 'transport', amount: 48 },
      { date: '2026-10-17', desc: 'Hema weekly shop', cat: 'groceries', amount: 441 },
      { date: '2026-10-18', desc: 'Cinema — two tickets', cat: 'entertainment', amount: 102 },
      { date: '2026-10-19', desc: 'Winter boots — Mei Chen', cat: 'shopping', amount: 420 },
      { date: '2026-10-21', desc: 'Takeaway lunch', cat: 'dining', amount: 54 },
      { date: '2026-10-22', desc: 'Pharmacy', cat: 'health', amount: 96 },
      { date: '2026-10-24', desc: 'Hema weekly shop', cat: 'groceries', amount: 389 },
      { date: '2026-10-25', desc: 'Family restaurant dinner', cat: 'dining', amount: 176 },
      { date: '2026-10-26', desc: 'Metro card top-up', cat: 'transport', amount: 100 },
      { date: '2026-10-27', desc: 'Wet market vegetables', cat: 'groceries', amount: 92 },
      { date: '2026-10-28', desc: 'Dentist check-up — Li Wei', cat: 'health', amount: 150 },
      { date: '2026-10-29', desc: 'KTV evening', cat: 'entertainment', amount: 180 },
      { date: '2026-10-30', desc: 'Home goods', cat: 'shopping', amount: 210 },
      { date: '2026-10-31', desc: 'Halloween treats — Xiao Yu', cat: 'misc', amount: 86 },
    ],
  },
};

export const GOALS = [
  {
    id: 'emergency',
    name: 'Emergency fund',
    note: 'Six months of essential spending, kept in a separate savings account.',
    target: 30000,
    saved: 18500,
  },
  {
    id: 'trip',
    name: 'Family trip to Chengdu',
    note: 'Spring Festival trip: high-speed rail, five nights, panda base tickets.',
    target: 8000,
    saved: 4600,
  },
  {
    id: 'laptop',
    name: 'New laptop — Li Wei',
    note: 'Replacing a six-year-old laptop used for evening freelance work.',
    target: 6500,
    saved: 2300,
  },
];

export const BILLS = [
  { name: 'Rent', day: 1, amount: 5200, cat: 'housing', note: 'Bank transfer to the landlord' },
  { name: 'Auto-transfer to savings', day: 1, amount: 3000, cat: 'savings', note: 'Standing order, payday +1' },
  { name: 'Kindergarten fee', day: 2, amount: 1200, cat: 'childcare', note: 'Due on the 2nd of each month' },
  { name: 'Streaming subscription', day: 8, amount: 25, cat: 'entertainment', note: 'Annual plan, shared with family' },
  { name: 'Phone bills — two lines', day: 10, amount: 158, cat: 'utilities', note: 'Auto-pay from the bank card' },
  { name: 'Broadband', day: 14, amount: 99, cat: 'utilities', note: '1000M fibre, yearly contract' },
];

export function monthTotal(month, kind) {
  const m = MONTHS[month];
  if (!m) return 0;
  if (kind === 'income') return m.income.reduce((s, i) => s + i.amount, 0);
  return m.transactions.reduce((s, t) => s + t.amount, 0);
}

export function categoryTotal(month, catId) {
  const m = MONTHS[month];
  if (!m) return 0;
  return m.transactions
    .filter((t) => t.cat === catId)
    .reduce((s, t) => s + t.amount, 0);
}
