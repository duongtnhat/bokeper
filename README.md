# Bokeper Web

Bokeper Web is the end-user expense management app for the Bokeper backend. It is built with React, Vite, TypeScript, Tailwind CSS, shadcn/ui-style components, TanStack Query, React Hook Form, Zod, and Parse JavaScript SDK.

The current homepage is intentionally minimal and only shows a login button. The richer homepage will be designed later.

## Backend

The app uses the deployed Parse Server backend:

```text
https://backend.weekendcoding.net/parse
```

Frontend credentials are public Parse client credentials:

```text
VITE_PARSE_SERVER_URL=https://backend.weekendcoding.net/parse
VITE_PARSE_APP_ID=e0c78ff34e374881a1448b6df0fb7a36c565a140d95bed06
VITE_PARSE_JAVASCRIPT_KEY=1ccc23875624e8e37be714e728cf88a0fce77edeb8cbb3f827c6807cc0e87501
```

Never put the Parse master key in this frontend app.

## Setup

Install dependencies:

```bash
npm install
```

Create local environment config:

```bash
cp .env.example .env.local
```

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Scripts

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Preview production build:

```bash
npm run preview
```

## Current Routes

Public:

```text
/
/login
/register
```

Authenticated:

```text
/app
/app/accounts
/app/transactions
/app/settings
```

Compatibility redirects:

```text
/accounts -> /app/accounts
/transactions -> /app/transactions
/settings -> /app/settings
```

## Current Features

- Minimal homepage with login button
- Register with Parse `_User`
- Login/logout with Parse session
- Protected app routes
- App shell with sidebar/header
- Dashboard summary shell
- Account list query
- Account creation form
- Account creation requires an `AccountType` and uses a currency dropdown
- Transaction list query
- Transaction creation form through backend Cloud Function `createTransaction`
- Settings placeholder
- Money formatting utility
- Parse error normalization

## Not In This App

Admin screens are intentionally excluded. Admin configuration for `GlobalConfig`, `AccountType`, and `TransactionType` will be built in a separate app.

## Project Structure

```text
src/
  app/
  components/
    layout/
    shared/
    ui/
  config/
  features/
    accounts/
    auth/
    dashboard/
    home/
    not-found/
    settings/
    transactions/
  lib/
  styles/
  types/
```

## Documentation

Planning and backend notes live in:

```text
docs/backend/business-schema.md
docs/deployment/parse-server-postgres.md
docs/planning/user-web-app-build-plan.md
docs/research/
```

## Notes

- Money is represented as integer minor units.
- Currency uses ISO 4217 numeric codes, for example `704` for VND.
- `Account.metadata` and `Transaction.metadata` are available as JSON/Object fields.
- Transaction creation goes through backend Cloud Function `createTransaction` so account balances are updated server-side.
