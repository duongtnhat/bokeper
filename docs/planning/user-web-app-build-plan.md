# Bokeper User Web App Build Plan

## 1. Context

Bokeper is a personal/multi-user expense management web app. This plan covers the end-user web app only.

Backend is already deployed:

- Parse Server URL: `https://backend.weekendcoding.net/parse`
- Parse Dashboard URL: `https://backend.weekendcoding.net/dashboard/`
- Database: PostgreSQL behind Parse Server
- Auth: Parse `_User`
- User-facing data classes:
  - `GlobalConfig`
  - `CustomerConfig`
  - `AccountType`
  - `Account`
  - `TransactionType`
  - `Transaction`

Reference backend schema:

- `docs/backend/business-schema.md`

## 1.1. Review Incorporation

This plan incorporates external review feedback dated `2026-07-15`.

Accepted changes:

- Use a hybrid balance model: store `Account.amount` for fast reads, but mutate it only through backend-controlled transaction logic.
- Make `createTransaction` a required backend dependency for the transactions milestone.
- Keep the API abstraction layer mandatory; UI components must not call Parse SDK directly.
- Define uniqueness scopes:
  - `Account.code`: unique per user.
  - `CustomerConfig.key`: unique per user.
  - `Transaction.RRN`: unique per account when present.
- Use soft delete for financial records instead of hard delete.
- Add global handling for Parse session-expired error `209`.
- Merge reference data and accounts into one milestone because account forms depend on reference data.

## 2. Explicit Scope

This app is for normal end users.

### In Scope

- Register, login, logout
- Restore authenticated session on page reload
- Protected application routes
- Dashboard summary for the current user
- Read global configuration
- Read account type definitions
- Read transaction type definitions
- Manage the current user's accounts
- Manage the current user's personal config
- Create and browse the current user's transactions
- Filter transactions by account, type, source, currency, date range, and text
- Present balances and amounts in a consistent money format
- Client-side validation before calling Parse Server
- Loading, empty, and error states

### Out Of Scope

- Admin screens
- Managing `GlobalConfig`
- Managing `AccountType`
- Managing `TransactionType`
- Parse Dashboard replacement
- Master key usage in frontend
- Server deployment changes
- Mobile app
- Bank integration / real external account sync
- Multi-currency exchange-rate service
- Analytics/reporting beyond the initial dashboard summary

Admin screens will be built later in a separate web app.

## 3. Product Goals

### Primary Goal

Let a logged-in user manage their own accounts and transactions with a clean, reliable, fast interface.

### MVP Outcomes

By the end of MVP, a user can:

- Create an account with currency `704` for VND or another ISO 4217 numeric code.
- See account balances.
- Create a transaction against an account through a backend Cloud Function.
- See transaction history.
- Configure simple personal preferences.
- Log out and return later with the same data intact.
- Trust that account balance changes are applied atomically by the backend, not by client-side writes.

## 4. Tech Stack

- React
- Vite
- TypeScript
- shadcn/ui
- Tailwind CSS
- Parse JavaScript SDK
- React Router
- TanStack Query
- React Hook Form
- Zod
- Lucide React
- date-fns

Optional later:

- Recharts for charts
- Zustand only if local state grows beyond React Query + component state
- Playwright for end-to-end tests
- Vitest + React Testing Library for component/unit tests

## 5. Project Structure

Recommended structure:

```text
src/
  app/
    App.tsx
    router.tsx
    providers.tsx
  components/
    layout/
      app-layout.tsx
      app-sidebar.tsx
      app-header.tsx
      user-menu.tsx
    shared/
      empty-state.tsx
      error-state.tsx
      loading-state.tsx
      confirm-dialog.tsx
    ui/
      shadcn generated components
  config/
    env.ts
    navigation.ts
  features/
    auth/
      auth-provider.tsx
      auth-queries.ts
      login-page.tsx
      register-page.tsx
      protected-route.tsx
    dashboard/
      dashboard-page.tsx
      balance-summary.tsx
      recent-transactions.tsx
    accounts/
      account-api.ts
      account-forms.ts
      account-list-page.tsx
      account-detail-page.tsx
      account-form-page.tsx
      account-table.tsx
    transactions/
      transaction-api.ts
      transaction-forms.ts
      transaction-list-page.tsx
      transaction-form-page.tsx
      transaction-table.tsx
      transaction-filters.tsx
    settings/
      settings-page.tsx
      customer-config-api.ts
      customer-config-form.tsx
    reference-data/
      global-config-api.ts
      account-type-api.ts
      transaction-type-api.ts
  lib/
    parse.ts
    parse-errors.ts
    money.ts
    currency.ts
    dates.ts
    ids.ts
  types/
    domain.ts
    parse.ts
```

## 6. Environment Variables

Frontend should use only public client credentials:

```text
VITE_PARSE_SERVER_URL=https://backend.weekendcoding.net/parse
VITE_PARSE_APP_ID=e0c78ff34e374881a1448b6df0fb7a36c565a140d95bed06
VITE_PARSE_JAVASCRIPT_KEY=1ccc23875624e8e37be714e728cf88a0fce77edeb8cbb3f827c6807cc0e87501
```

Never put the Parse master key in this app.

## 7. Parse SDK Setup

Create `src/lib/parse.ts`:

```ts
import Parse from "parse";

Parse.initialize(
  import.meta.env.VITE_PARSE_APP_ID,
  import.meta.env.VITE_PARSE_JAVASCRIPT_KEY,
);

Parse.serverURL = import.meta.env.VITE_PARSE_SERVER_URL;

export { Parse };
```

All Parse access should go through feature API files, not directly from UI components.

## 8. Domain Model

Use TypeScript interfaces for app-level data.

```ts
export type CurrencyCode = string; // ISO 4217 numeric code, e.g. "704"

export interface GlobalConfig {
  id: string;
  key: string;
  value: unknown;
}

export interface CustomerConfig {
  id: string;
  key: string;
  description?: string;
  value: unknown;
}

export interface AccountType {
  id: string;
  name: string;
  description?: string;
  code: string;
  tag?: string[];
}

export interface Account {
  id: string;
  name: string;
  description?: string;
  code: string;
  tag?: string[];
  accountType?: AccountType;
  currency: CurrencyCode;
  amount: number;
  ext_account?: Account;
  metadata?: Record<string, unknown>;
  isDeleted?: boolean;
  deletedAt?: Date;
}

export type TransactionAction = "add" | "sub" | "set" | "reset";

export interface TransactionType {
  id: string;
  name: string;
  description?: string;
  code: string;
  tag?: string[];
  accountType: AccountType;
  action: TransactionAction;
  allowNegative: boolean;
}

export interface Transaction {
  id: string;
  account: Account;
  transactionType: TransactionType;
  originalAmount: number;
  baseAmount: number;
  trans_detail?: Record<string, unknown>;
  originalCurrency: CurrencyCode;
  baseCurrency: CurrencyCode;
  source?: string;
  RRN?: string;
  amount_before: number;
  amount_after: number;
  metadata?: Record<string, unknown>;
  isDeleted?: boolean;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## 9. Routes

```text
/login
/register
/
/accounts
/accounts/new
/accounts/:id
/accounts/:id/edit
/transactions
/transactions/new
/transactions/:id
/settings
```

Route behavior:

- `/login` and `/register` redirect to `/` if already logged in.
- All other routes require a Parse user session.
- Unknown routes show a not-found page with a link back to dashboard.

No `/admin/*` routes in this app.

## 10. Layout

Use a quiet operational app layout, not a marketing layout.

Desktop:

- Left sidebar
- Main content area
- Top header with current page title, quick create button, and user menu

Mobile:

- Top app bar
- Drawer navigation
- Floating or prominent create transaction button where useful

Navigation items:

- Dashboard
- Accounts
- Transactions
- Settings

## 11. UI Components

Use shadcn/ui for:

- `button`
- `input`
- `textarea`
- `select`
- `dialog`
- `sheet`
- `dropdown-menu`
- `table`
- `badge`
- `card`
- `tabs`
- `form`
- `calendar`
- `popover`
- `toast` or `sonner`
- `skeleton`
- `alert`

Use lucide icons for:

- Dashboard
- Accounts
- Transactions
- Settings
- Add
- Edit
- Delete
- Search
- Filter
- Calendar
- Log out

## 12. Feature Details

### Auth

Pages:

- `LoginPage`
- `RegisterPage`

Behavior:

- Register with username, email, password.
- Login with username/email and password.
- Store Parse session using Parse SDK default storage.
- Restore `Parse.User.current()` on app load.
- Logout clears current user and query cache.

Validation:

- Username required
- Password required
- Register password minimum length, recommended 8+
- Email valid when provided

### Dashboard

Dashboard should show:

- Total balance by currency
- Number of accounts
- Recent transactions
- Quick action buttons:
  - New account
  - New transaction

Initial calculations can be client-side from the user's loaded `Account` and recent `Transaction` objects.

### Accounts

List page:

- Table/list of accounts
- Columns:
  - Name
  - Currency
  - Amount
  - Tags
  - Updated date
- Search by name/code/tag
- Filter by currency

Create/edit form:

- `name`
- `description`
- `accountType`
- `currency`
- `amount` on create only, used as opening balance
- `tag`
- `ext_account`
- `metadata`

Generated fields:

- `code`: UUID generated client-side on create
- `user`: handled by Cloud Code

Validation:

- `name` required
- `currency` required, 3-digit numeric string
- `amount` required, integer
- `tag` array of strings

Account detail:

- Account profile summary
- Current balance
- Recent transactions for that account
- Edit account action

Balance rule:

- `Account.amount` is a stored read model for fast UI rendering.
- After account creation, the frontend must not update `Account.amount` directly.
- All later balance changes must go through backend transaction logic.

### Transactions

List page:

- Transaction table
- Filters:
  - Account
  - Transaction type
  - Source
  - Currency
  - Date range
  - RRN/text search
- Sort newest first by default

Create form:

- `account`
- `transactionType`
- `originalAmount`
- `originalCurrency`
- `baseAmount`
- `baseCurrency`
- `source`
- `RRN`
- `trans_detail.note`
- `metadata`

Computed fields:

- `amount_before`: account amount before transaction
- `amount_after`: computed from `TransactionType.action`

Action rules:

- `add`: `amount_after = amount_before + baseAmount`
- `sub`: `amount_after = amount_before - baseAmount`
- `set`: `amount_after = baseAmount`
- `reset`: `amount_after = 0`

Negative balance rule:

- If `TransactionType.allowNegative` is false and `amount_after < 0`, block submission.

Required backend behavior:

- MVP transaction creation must call a backend Cloud Function, such as `createTransaction`.
- The frontend may compute a preview for UX, but it must not write `Transaction` directly for balance-changing operations.
- The backend must atomically create the transaction and update `Account.amount`.
- This avoids race conditions, interrupted client requests, and tampered client-side balances.

### Settings

Settings page should manage current user's `CustomerConfig`.

Initial config candidates:

- `defaultCurrency`: default `704`
- `dateFormat`
- `firstDayOfWeek`
- `compactMode`

Implementation options:

- Store each config row as one `CustomerConfig` object by key.
- Use flexible `value` object.

Example:

```json
{
  "key": "preferences",
  "description": "User UI and money preferences",
  "value": {
    "defaultCurrency": "704",
    "dateFormat": "dd/MM/yyyy",
    "firstDayOfWeek": 1,
    "compactMode": false
  }
}
```

## 13. Data Access Design

Use one API module per feature.

Example:

```text
features/accounts/account-api.ts
features/transactions/transaction-api.ts
features/reference-data/account-type-api.ts
```

API modules should:

- Build Parse queries.
- Convert `Parse.Object` to typed domain objects.
- Hide Parse SDK details from React components.
- Throw normalized app errors.
- Route balance-changing operations through Cloud Functions instead of direct class writes.

React Query keys:

```ts
["currentUser"]
["globalConfigs"]
["customerConfigs", userId]
["accountTypes"]
["transactionTypes"]
["accounts", userId, filters]
["account", accountId]
["transactions", userId, filters]
["transaction", transactionId]
```

Mutation behavior:

- On create/update/soft-delete account, invalidate accounts and dashboard queries.
- On create transaction through `createTransaction`, invalidate transactions, account detail, account list, dashboard.
- On soft delete, invalidate affected list/detail/dashboard queries and keep local filters excluding deleted objects by default.

## 14. Money Handling

Rules:

- Store money as integer minor units.
- Do not use floating point for persisted money.
- Currency uses ISO 4217 numeric code as string.
- VND is `704`.

Display:

- Map `704` to `VND`.
- Use `Intl.NumberFormat`.
- VND has 0 minor decimal digits.

Utility candidates:

```ts
formatMoney(amount: number, currencyCode: string): string
parseMoneyInput(input: string, currencyCode: string): number
getCurrencyAlphaCode(currencyCode: string): string
```

Initial currency map:

```ts
{
  "704": { alpha: "VND", name: "Vietnamese dong", minorDigits: 0 },
  "840": { alpha: "USD", name: "US dollar", minorDigits: 2 },
  "978": { alpha: "EUR", name: "Euro", minorDigits: 2 }
}
```

## 15. Validation

Use Zod schemas for forms.

Account:

- `name`: non-empty string
- `description`: optional string
- `currency`: regex `/^\d{3}$/`
- `accountTypeId`: required pointer id
- `amount`: integer
- `tag`: string array
- `ext_account`: optional pointer id
- `metadata`: optional JSON object

Transaction:

- `accountId`: required
- `transactionTypeId`: required
- `originalAmount`: integer
- `baseAmount`: integer
- `originalCurrency`: 3-digit numeric string
- `baseCurrency`: 3-digit numeric string
- `amount_before`: integer
- `amount_after`: integer
- `source`: optional string
- `RRN`: optional string
- `trans_detail`: object
- `metadata`: optional JSON object

## 16. Data Integrity Rules

### Account Balance

Use the hybrid model:

- `Account.amount` is stored for fast reads and dashboard rendering.
- Transaction history remains the audit source.
- Client code must not mutate `Account.amount` directly after account creation.
- `createTransaction` must update `Account.amount` and create `Transaction` in one backend-controlled operation.

### Unique Constraints

Recommended uniqueness scope:

- `Account.code`: unique per user.
- `CustomerConfig.key`: unique per user.
- `Transaction.RRN`: unique per account when `RRN` is present.

Implementation options:

- Enforce in Cloud Code before save.
- Add PostgreSQL unique indexes where Parse schema and deployment process allow it.
- Return friendly validation errors for duplicate keys/codes/RRNs.

### Soft Delete

Financial records should not be hard-deleted by normal user flows.

Recommended fields:

```text
isDeleted: Boolean
deletedAt: Date
deletedBy: Pointer<_User>
```

Apply soft delete to:

- `Account`
- `Transaction`

Normal queries should filter `isDeleted != true`.

Hard delete should be reserved for admin maintenance scripts or explicit data-retention workflows.

### Audit

For MVP, Parse default fields are enough:

- `createdAt`
- `updatedAt`

Add a dedicated audit log later if household/shared-account workflows are introduced.

## 17. Security Rules

Frontend:

- Never store or use master key.
- Never expose dashboard credentials.
- Do not attempt to write admin-managed classes from this app.
- Treat all client-side permissions as convenience only; backend remains source of truth.

Backend already enforces:

- Admin-only writes for `GlobalConfig`, `AccountType`, `TransactionType`
- User-owned writes for `CustomerConfig`, `Account`, `Transaction`
- ACLs per owner object

## 18. Error Handling

Normalize Parse errors into app-friendly messages.

Common cases:

- Invalid session / Parse error `209`: clear Parse session, clear React Query cache, redirect to login
- Permission denied: show "You do not have permission for this action"
- Validation error: show exact field/action error
- Network error: show retry action

Use toast for mutation success/failure and inline form errors for validation.

Implement a shared Parse error handler in `src/lib/parse-errors.ts`, and call it from every API module. UI components should not parse raw Parse error objects directly.

## 19. Loading And Empty States

Dashboard:

- Skeleton cards while loading
- Empty state: "Create your first account"

Accounts:

- Empty state with "New account" button

Transactions:

- Empty state with "Create transaction" button
- Filter empty state should include "Clear filters"

Settings:

- Show defaults if no `CustomerConfig` exists yet

## 20. Testing Plan

### Unit Tests

- Money formatting/parsing
- Currency mapping
- Transaction amount calculation
- Zod schemas
- Parse object mappers
- Parse error normalization, especially error `209`

### Integration Tests

- Auth login/register flow against test backend
- Account create/list/update/soft-delete
- Account soft delete hides records from normal lists
- Transaction create/list through `createTransaction`
- Duplicate `Account.code`, `CustomerConfig.key`, and `Transaction.RRN` are rejected in the expected scope
- CustomerConfig create/update

### E2E Tests

Recommended Playwright flows:

1. Register new user.
2. Create account.
3. Create add transaction.
4. Verify transaction appears in list.
5. Verify account balance and dashboard balance update.
6. Logout.
7. Login again and verify data remains.

## 21. Build Milestones

### Milestone 1: Scaffold

- Create Vite React TypeScript app.
- Install Tailwind and shadcn/ui.
- Install dependencies.
- Configure env.
- Configure Parse SDK.
- Add base layout.

Acceptance:

- App runs locally.
- shadcn button renders.
- Parse SDK initializes without error.

### Milestone 2: Auth

- Register page.
- Login page.
- Logout action.
- Session restore.
- Protected routes.

Acceptance:

- User can register and reach dashboard.
- User can log out.
- User can log back in.
- Protected pages redirect unauthenticated users.

### Milestone 3: Reference Data + Accounts

- Fetch `GlobalConfig`.
- Fetch `AccountType`.
- Fetch `TransactionType`.
- Cache with React Query.
- Account list.
- Account create form.
- Account detail.
- Account edit.
- Account soft delete with confirmation.

Acceptance:

- Logged-in user can read reference data.
- Errors are shown cleanly.
- User can create account.
- User can edit only their own account.
- User can see account list and detail.
- Account forms can use reference data where needed.

### Milestone 4: Transactions + `createTransaction`

- Add backend Cloud Function `createTransaction`.
- Add backend balance mutation and transaction creation in one operation.
- Add backend duplicate checks for `Transaction.RRN` within an account.
- Transaction list.
- Transaction filters.
- Transaction create form.
- Amount preview based on action.
- Negative-balance guard.

Acceptance:

- User can create transaction for their own account through `createTransaction`.
- `Account.amount` updates atomically with the transaction.
- Transaction appears in list.
- Filters work.

### Milestone 5: Dashboard

- Balance by currency.
- Account count.
- Recent transactions.
- Quick actions.

Acceptance:

- Dashboard reflects account and transaction data.

### Milestone 6: Settings

- Read/create/update user preferences in `CustomerConfig`.
- Default currency preference.
- Enforce one `CustomerConfig.key` per user.

Acceptance:

- User can change preferences.
- Preferences persist after reload.

### Milestone 7: Polish

- Responsive layout.
- Loading states.
- Empty states.
- Toasts.
- Error copy.
- Basic tests.

Acceptance:

- App is usable on desktop and mobile widths.
- Main flows are tested.

## 22. Implementation Checklist

- [ ] Initialize React app
- [ ] Configure TypeScript paths
- [ ] Configure Tailwind
- [ ] Configure shadcn/ui
- [ ] Add Parse SDK setup
- [ ] Add env validation
- [ ] Add router
- [ ] Add app providers
- [ ] Add auth provider
- [ ] Add protected route
- [ ] Add login page
- [ ] Add register page
- [ ] Add app layout
- [ ] Add reference data APIs
- [ ] Add account APIs
- [ ] Add account pages
- [ ] Add account soft delete behavior
- [ ] Add backend uniqueness checks for `Account.code`
- [ ] Add backend uniqueness checks for `CustomerConfig.key`
- [ ] Add backend uniqueness checks for `Transaction.RRN`
- [ ] Add backend Cloud Function `createTransaction`
- [ ] Add transaction APIs
- [ ] Add transaction pages
- [ ] Route transaction creation through `createTransaction`
- [ ] Add dashboard page
- [ ] Add settings page
- [ ] Add money utilities
- [ ] Add currency utilities
- [ ] Add form schemas
- [ ] Add global Parse error handler for error `209`
- [ ] Add loading/empty/error states
- [ ] Add tests for utilities
- [ ] Add Playwright smoke flow

## 23. Open Questions

These should be reviewed before production hardening:

- Should normal users be able to export their data?
- Do we need household/shared account support in this user app?
- Should account opening balance be represented as an explicit opening `Transaction` instead of only the initial `Account.amount`?
- Should soft-deleted accounts be restorable by the user or only by support/admin tooling?

## 24. Required Backend Follow-Up

Before Milestone 4 is considered complete, add Cloud Functions and integrity checks for consistency:

### `createTransaction`

Input:

```json
{
  "accountId": "...",
  "transactionTypeId": "...",
  "originalAmount": 100000,
  "baseAmount": 100000,
  "originalCurrency": "704",
  "baseCurrency": "704",
  "source": "manual",
  "RRN": "...",
  "trans_detail": {}
}
```

Server responsibilities:

- Verify current user owns account.
- Fetch transaction type.
- Compute `amount_before`.
- Compute `amount_after`.
- Enforce `allowNegative`.
- Create `Transaction`.
- Update `Account.amount`.
- Return created transaction and updated account.

Reason:

- Avoid race conditions.
- Keep account balance consistent.
- Avoid trusting client-calculated balances.

### Integrity Checks

Add backend enforcement for:

- `Account.code` unique per user.
- `CustomerConfig.key` unique per user.
- `Transaction.RRN` unique per account when present.
- Soft delete fields for `Account` and `Transaction`.
- Normal user deletes should set `isDeleted`, `deletedAt`, and `deletedBy`, not hard-delete rows.

## 25. Review Notes For Gemini / Claude

Please review:

- Whether the data model is sufficient for user-owned finance data.
- Whether the route structure is clean.
- Whether the security model is enough for a normal-user app.
- Whether additional fields are needed before UI implementation begins.
- Whether the hybrid balance model needs an explicit reconciliation job.
- Whether opening balance should be stored as a first transaction.
- Whether soft-deleted financial records should be user-restorable.
- Whether user data export should be in MVP or later.
