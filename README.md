# FinTrack — Financial Dashboard

A financial activity tracker built with **Next.js 14 (App Router) + TypeScript**.

---

## Setup
```bash
git clone <repo-url>
cd fintrack
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Tech Stack

| Layer          | Choice                        |
| -------------- | ----------------------------- |
| Framework      | Next.js 14 (App Router)       |
| Language       | TypeScript                    |
| Styling        | Tailwind CSS                  |
| Charts         | Recharts                      |
| Icons          | Lucide React                  |
| State          | React Context API             |
| Persistence    | localStorage (via custom hook)|

---

## Features

### Dashboard Overview
- Summary cards — Balance, Income, Expenses, Transaction count
- Area chart — monthly income vs expense trend
- Donut chart — spending breakdown by category

### Transactions
- Full list with date, title, category, type, amount
- Search by title, note, or category
- Filter by type, category, date range
- Sort by date, amount, or category
- Pagination (10 per page)
- Filtered totals in footer
- Export to CSV or JSON

### Insights
- Auto-generated insight cards — top category, savings rate, monthly change
- Bar chart — monthly income vs expense comparison
- Category breakdown table with progress bars
- Month-over-month detail comparison

### Role-based UI
| Feature         | Viewer | Admin |
| --------------- | ------ | ----- |
| View dashboard  | ✅     | ✅    |
| View insights   | ✅     | ✅    |
| Export data     | ✅     | ✅    |
| Add transaction | ❌     | ✅    |
| Edit transaction| ❌     | ✅    |
| Delete          | ❌     | ✅    |

Switch roles via the **Viewer / Admin toggle** in the top-right header.

---

## State Management

Three React Contexts handle all app state:
```
AuthContext         → role (viewer | admin), toggle function
TransactionContext  → raw transactions[], CRUD, summary totals
FilterContext       → filter state, filteredTransactions (derived)
```

Provider nesting order in `app/layout.tsx`:
```
AuthProvider
  └── TransactionProvider
        └── FilterProvider   ← needs transactions from parent
```

Custom hooks expose each context cleanly:
- `useAuth()` — role access
- `useTransactions()` — CRUD + summary
- `useFilters()` — filters + filtered list
- `useInsights()` — computed charts and insight cards

---

## Project Structure
```
src/
├── app/
│   ├── layout.tsx                  # Provider wrapping
│   └── dashboard/
│       ├── layout.tsx              # Sidebar + Header shell
│       ├── page.tsx                # Overview
│       ├── transactions/page.tsx
│       └── insights/
│           ├── page.tsx
│           └── InsightsPageClient.tsx
├── components/
│   ├── ui/                         # Card, Badge, Button, EmptyState
│   ├── dashboard/                  # SummaryCards, Charts
│   ├── transactions/               # Table, Filters, Modal
│   ├── insights/                   # InsightCard, Charts
│   └── layout/                     # Sidebar, Header, RoleSwitcher
├── context/                        # AuthContext, TransactionContext, FilterContext
├── hooks/                          # useInsights, useLocalStorage, useTransactions
├── lib/                            # mockData, constants, formatters
└── types/index.ts                  # All TypeScript interfaces
```

---

## Assumptions

- Auth is frontend-only simulation — no backend or JWT
- Transactions are seeded with mock data on first load
- localStorage persists transactions across page refreshes
- All amounts are in Indian Rupees (₹)
- Monthly comparison uses the current system date