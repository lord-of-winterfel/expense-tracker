# Expense Tracker

A responsive React expense tracker with login, categories, income/expense tracking, dashboard charts, and Excel export.

## Features

- **Auth**: Login & Signup (default user: **john@example.com** / **123456** — pre-filled on login)
- **Expenses**: Add expenses by category, date; view by month/year
- **Income**: Add income entries; view by month/year
- **Categories**: Default categories + create custom ones with color
- **Dashboard**: Total income, expenses, balance; bar chart and doughnut chart by category; month/year filter
- **Export**: Export filtered expenses to Excel (.xlsx)
- **Persistence**: All data stored in localStorage

## Tech Stack

- React 18, Vite
- Redux Toolkit (state)
- React Router 6.4
- Styled Components (design system)
- React Hook Form
- Recharts (bar & doughnut)
- xlsx (Excel export)

## Setup

Requires **Node 18+** (recommended: 20 LTS).

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Log in with **john@example.com** / **123456** (form is pre-filled).

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build

## Project Structure

- `src/theme/` — design system (theme, GlobalStyles)
- `src/store/` — Redux slices (auth, categories, expenses, income)
- `src/components/` — reusable UI and layout components
- `src/hooks/` — custom hooks (useAuth, useExpensesByPeriod, useExpenseSummary, etc.)
- `src/pages/` — Login, Signup, Dashboard, Expenses, Income, Categories
- `src/utils/` — exportToExcel
