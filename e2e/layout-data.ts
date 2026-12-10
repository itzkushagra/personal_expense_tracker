/**
 * Made-up data for the layout preview (e2e/layout.spec.ts). Every /api request the pages make is
 * answered from here, so pages render full, realistic screens without a database or sign-in.
 * Long names and big amounts are deliberate: they're what overflows on small screens.
 */
const today = new Date();
const iso = (d: Date) => d.toISOString().slice(0, 10);
const daysAgo = (n: number) => iso(new Date(today.getTime() - n * 86400000));
const month = iso(today).slice(0, 7);
const base = { user_id: "u", created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" };

const SBI = "acc-sbi";
const AIRTEL = "acc-airtel";
const CARD = "acc-card";

export const accounts = [
  { ...base, id: SBI, name: "Everyday Savings", type: "savings", institution: "Example Bank", balance: 148250.5, opening_balance: 85000, opening_date: "2026-11-01", is_default: true, is_active: true, color: "" },
  { ...base, id: AIRTEL, name: "Payments Wallet Account", type: "checking", institution: "Example Payments", balance: 1240.25, opening_balance: 1000, opening_date: "2026-11-01", is_default: false, is_active: true, color: "" },
  { ...base, id: CARD, name: "Rewards Platinum Credit Card", type: "credit_card", institution: "Example Bank", balance: 12000, opening_balance: 0, opening_date: "2026-11-01", is_default: false, is_active: true, color: "" },
];

const cats = ["Food & Dining", "Groceries", "Transport", "Shopping", "Bills & Utilities", "Rent", "Entertainment", "Health", "Personal Care", "Investments"];
const descs = [
  "Groceries from Instamart (weekly stock-up incl. vegetables and fruits)", "Bike booked from Flat to Work", "Dinner with colleagues at the new place near office",
  "Postpaid Telephone Recharge from 2/11/2026 to 10/11/2026", "Flat rent - this month", "Movie tickets", "Pharmacy", "Haircut", "SIP", "Comforter for Winters",
];
export const expenses = Array.from({ length: 36 }, (_, i) => ({
  ...base,
  id: `exp-${i}`,
  date: daysAgo(i % 28),
  amount: [349, 80, 2319.5, 170.95, 18000, 600, 412, 250, 5500, 999][i % 10] + i,
  description: descs[i % 10],
  category: cats[i % 10],
  account_id: i % 3 === 0 ? SBI : i % 3 === 1 ? AIRTEL : null,
  input_method: "manual",
  ai_categorized: false,
  is_recurring: false,
  is_reimbursable: i % 11 === 0,
  reimbursement_status: i % 11 === 0 ? "pending" : null,
  reimbursed_amount: 0,
  reimbursed_date: null,
  reimbursed_account_id: null,
  claim_reference: "",
  paid_from_deposit: false,
  // Newest first, like GET /api/expenses.
})).sort((a, b) => b.date.localeCompare(a.date));

export const incomes = [
  { ...base, id: "inc-1", date: daysAgo(3), for_month: `${month}-01`, amount: 60000, source: "Acme Technologies Private Limited", type: "salary", is_received: true, account_id: SBI, moves_balance: true, note: "" },
  { ...base, id: "inc-2", date: daysAgo(10), for_month: `${month}-01`, amount: 3000, source: "Freelance design work", type: "freelance", is_received: true, account_id: AIRTEL, moves_balance: true, note: "" },
  { ...base, id: "inc-3", date: daysAgo(-20), for_month: `${month}-01`, amount: 30000, source: "Previous employer (full & final settlement)", type: "salary", is_received: false, account_id: null, moves_balance: true, note: "includes F&F" },
];

export const transfers = [
  { ...base, id: "tr-1", date: daysAgo(6), amount: 4000, from_account_id: SBI, to_account_id: AIRTEL, note: "" },
  { ...base, id: "tr-2", date: daysAgo(2), amount: 20000, from_account_id: SBI, to_account_id: AIRTEL, note: "Self transfer" },
];

export const budgets = [
  { ...base, id: "b-1", category: "Food & Dining", amount: 6000, period: "monthly", start_date: `${month}-01`, end_date: null, alert_threshold: 80, is_active: true, spent: 5120, remaining: 880, percentage: 85.3 },
  { ...base, id: "b-2", category: "Groceries", amount: 8000, period: "monthly", start_date: `${month}-01`, end_date: null, alert_threshold: 80, is_active: true, spent: 9420, remaining: 0, percentage: 117.8 },
  { ...base, id: "b-3", category: "Transport", amount: 3000, period: "weekly", start_date: `${month}-01`, end_date: null, alert_threshold: 80, is_active: true, spent: 640, remaining: 2360, percentage: 21.3 },
];

export const goals = [
  { ...base, id: "g-1", name: "Emergency fund (6 months of expenses)", target_amount: 300000, current_amount: 148250, priority: "high", deadline: "2027-06-30", icon: "", color: "", is_completed: false },
  { ...base, id: "g-2", name: "Bike down payment", target_amount: 40000, current_amount: 8000, priority: "medium", deadline: "2027-03-31", icon: "", color: "", is_completed: false },
];

export const bills = [
  { ...base, id: "bill-1", name: "Flat Rent", amount: 18000, category: "Rent", frequency: "monthly", due_day: 1, next_due_date: daysAgo(-21), is_auto_pay: false, is_active: true, reminder_days_before: 3, account_id: SBI, kind: "expense", to_account_id: null, debt_id: null, paid_toward_due: 0 },
  { ...base, id: "bill-2", name: "Airtel Postpaid", amount: 471, category: "Bills & Utilities", frequency: "monthly", due_day: 12, next_due_date: daysAgo(-2), is_auto_pay: true, is_active: true, reminder_days_before: 2, account_id: AIRTEL, kind: "expense", to_account_id: null, debt_id: null, paid_toward_due: 0 },
  { ...base, id: "bill-3", name: "Rewards Platinum Credit Card bill", amount: 12000, category: "Bills & Utilities", frequency: "monthly", due_day: 20, next_due_date: daysAgo(-10), is_auto_pay: false, is_active: true, reminder_days_before: 5, account_id: SBI, kind: "credit_card", to_account_id: CARD, debt_id: null, paid_toward_due: 0 },
];

export const rental = {
  ...base, id: "r-1", address: "Flat 4B, Green Park Residency, Sector 12, Example City", landlord_name: "Mr. R. Mehta", landlord_contact: "90000 00000",
  monthly_rent: 20000, maintenance_charges: 2000, rent_due_day: 1, security_deposit: 40000, lease_start: "2026-10-01", lease_end: "2027-08-31",
  annual_increment_pct: 5, notice_period_days: 60, deposit_used: 0, deposit_left: 40000,
};

const entry = (id: string, type: "in" | "out", amount: number, date: string, account_id: string | null, moves = true) =>
  ({ ...base, id, held_fund_id: "", type, amount, date, note: "", account_id, moves_balance: moves });
export const loans = [
  { ...base, id: "l-1", person_name: "Asha Aunty", relation: "family", direction: "borrowed", purpose: "Helped with the move to the new city", expected_return_date: "2027-03-31", is_settled: false,
    entries: [entry("e1", "in", 10000, daysAgo(40), SBI, false), entry("e2", "in", 15000, daysAgo(20), SBI, false)], balance: 25000, total_principal: 25000, total_repaid: 0 },
  { ...base, id: "l-2", person_name: "Rohan", relation: "friend", direction: "holding", purpose: "", expected_return_date: null, is_settled: false,
    entries: [entry("e3", "in", 60000, daysAgo(16), AIRTEL), entry("e4", "out", 30000, daysAgo(16), AIRTEL)], balance: 30000, total_principal: 60000, total_repaid: 30000 },
];

export const reimbursements = expenses.filter((e) => e.is_reimbursable);

export const debts = [
  { ...base, id: "d-1", name: "Education loan", type: "loan", original_amount: 400000, current_balance: 215000, interest_rate: 9.5, minimum_payment: 8500, due_day: 5, start_date: "2023-07-01", expected_payoff_date: "2029-06-30", is_active: true, account_id: null },
];

const holding = (id: string, name: string, cat: string, invested: number, units: number, price: number) => ({
  ...base, id, name, asset_type: "mutual_fund", fund_category: cat, symbol: "", current_price: price, valued_on: daysAgo(1), note: "", is_active: true,
  transactions: [{ ...base, id: `${id}-t1`, holding_id: id, type: "buy", date: daysAgo(30), quantity: units, price: invested / units, fees: 0, account_id: SBI, sip_id: null, note: "", moves_balance: true }],
  summary: { quantity: units, invested, avg_cost: invested / units, current_value: units * price, unrealized_gain: units * price - invested, unrealized_pct: ((units * price - invested) / invested) * 100, realized_gain: 0, priced: true },
});
const holdings = [
  holding("h-1", "Example Midcap Fund Direct Growth (long fund name to test wrapping)", "mid_cap", 40000, 350.5, 125.4),
  holding("h-2", "Example Small Cap Fund Direct Growth", "small_cap", 38000, 210.25, 200.1),
  holding("h-3", "Example Flexi Cap Fund Direct Growth", "flexi_cap", 30000, 14.2, 2300),
];
export const portfolio = {
  available: true,
  sips_available: true,
  holdings,
  sips: [
    { ...base, id: "s-1", holding_id: "h-1", holding_name: holdings[0].name, amount: 2000, day_of_month: 5, account_id: SBI, start_date: "2024-12-01", is_active: true, note: "", status: { due_date: `${month}-15`, state: "due" } },
    { ...base, id: "s-2", holding_id: "h-3", holding_name: holdings[2].name, amount: 2500, day_of_month: 5, account_id: SBI, start_date: "2025-12-01", is_active: true, note: "", status: { due_date: `${month}-15`, state: "logged", logged: { id: "x", quantity: 1.09, price: 2300 } } },
    { ...base, id: "s-3", holding_id: "h-2", holding_name: holdings[1].name, amount: 1000, day_of_month: 5, account_id: null, start_date: "2024-12-01", is_active: false, note: "", status: { due_date: `${month}-15`, state: "paused" } },
  ],
  summary: {
    invested: 108000, current_value: 119621.5, unrealized_gain: 11621.5, unrealized_pct: 10.76, realized_gain: 0, holding_count: 3,
    allocation: [{ asset_type: "mutual_fund", value: 119621.5, pct: 100 }],
    by_fund_category: [{ category: "small_cap", value: 42070, pct: 35.2 }, { category: "mid_cap", value: 43951.5, pct: 36.7 }, { category: "flexi_cap", value: 33600, pct: 28.1 }],
  },
  legacy: { count: 0, total: 0 },
};

export const netWorthNow = {
  total_assets: 456789, total_liabilities: 274450, net_worth: 182339, account_count: 3,
  breakdown: { "Everyday Savings": 148250.5, "Payments Wallet Account": 1240.25, "Investment portfolio": 119621.5, "Rent security deposit": 40000 },
  adjustments: { security_deposit: 40000, pending_reimbursements: 349, pending_income: 0, owed_by_you: 55000, owed_to_you: 0, tracked_debt: 215000, investments: 119621.5 },
};
export const netWorthHistory = Array.from({ length: 6 }, (_, i) => ({
  ...base, id: `nw-${i}`, date: daysAgo((5 - i) * 30), net_worth: 140000 + i * 8000, total_assets: 400000 + i * 10000, total_liabilities: 260000 + i * 2000, breakdown: {},
}));

const byCategory = Object.fromEntries(cats.map((c, i) => [c, 1000 + i * 750]));
export const summary = {
  ...base, id: "sum-1", month: today.getMonth() + 1, year: today.getFullYear(), total_spent: 48120, category_breakdown: byCategory,
  top_expenses: expenses.slice(0, 5).map((e) => ({ description: e.description, amount: e.amount, category: e.category, date: e.date })),
  comparison: { previous_total: 42000, change_pct: 14.6 }, ai_tips: ["Groceries are 18% over budget: try one weekly order instead of several small ones."],
};

const statementEntries = expenses.slice(0, 12).map((e, i) => ({
  kind: "expense", id: e.id, date: e.date, description: e.description, detail: e.category, amount: -e.amount, running_balance: 100000 - i * 1500,
}));

/** The JSON for one API request, or undefined to fall back to an empty list. */
export function apiResponse(pathname: string, search: URLSearchParams): unknown {
  const p = pathname.replace(/\/$/, "");
  if (p === "/api/accounts") return { data: accounts };
  if (p === "/api/accounts/unlinked") return { data: { expenses: 12, incomes: 3, loan_entries: 0 } };
  if (/^\/api\/accounts\/[^/]+\/statement$/.test(p)) return { data: { account: accounts[0], entries: statementEntries, balance: 148250.5, money_in: 64943, money_out: 18120, earlier_count: 0 } };
  if (/^\/api\/accounts\/[^/]+$/.test(p)) return { data: accounts[0] };
  if (p === "/api/expenses") return { data: expenses, count: expenses.length };
  if (/^\/api\/expenses\/[^/]+$/.test(p)) return { data: expenses[0] };
  if (p === "/api/incomes") return { data: search.get("pending") ? incomes.filter((i) => !i.is_received) : incomes };
  if (p === "/api/transfers") return { data: transfers };
  if (p === "/api/budgets") return { data: budgets };
  if (p === "/api/goals") return { data: goals };
  if (p === "/api/bills") return { data: bills };
  if (/^\/api\/bills\/[^/]+\/payments$/.test(p)) return { data: [] };
  if (p === "/api/rental") return { data: rental };
  if (p === "/api/people-loans") return { data: loans };
  if (p === "/api/reimbursements") return { data: reimbursements };
  if (p === "/api/debts") return { data: debts };
  if (p === "/api/investments") return { data: portfolio };
  if (p === "/api/investments/purchases") return { data: [{ date: daysAgo(5), amount: 2750 }] };
  if (p === "/api/net-worth") return { data: search.get("current") ? netWorthNow : netWorthHistory };
  if (p === "/api/summary") return { data: summary };
  if (p === "/api/tips") return { tips: ["Groceries are 18% over budget this month.", "You saved 22% of your income: above your 20% target."] };
  return undefined;
}
