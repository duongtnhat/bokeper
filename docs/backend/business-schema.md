# Bokeper business schema

This backend uses Parse Server classes on PostgreSQL. Field names are intentionally stable for API clients.

## Authorization Model

- `Admin` role: can configure global/admin-managed data.
- Normal users:
  - Can read admin-managed definitions after login.
  - Can create/update/delete only their own personal data.
- Ownership is enforced with object ACLs plus Cloud Code validation.

## Classes

### GlobalConfig

Admin-managed app configuration. App users can read only.

| Field | Type | Notes |
| --- | --- | --- |
| `key` | `String` | Required |
| `value` | `Object` | Required, flexible JSON value |

### CustomerConfig

User-owned configuration. A user can update only their own config.

| Field | Type | Notes |
| --- | --- | --- |
| `key` | `String` | Required |
| `description` | `String` | Optional |
| `value` | `Object` | Required, flexible JSON value |
| `user` | `Pointer<_User>` | Auto-filled from session when created by app user |

### AccountType

Admin-managed account type definitions. App users can read only.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `String` | Required |
| `description` | `String` | Optional |
| `code` | `String` | Required |
| `tag` | `Array<String>` | Optional |

### Account

User-owned account. This maps the requested `Acount` entity to the corrected class name `Account`.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `String` | Required |
| `description` | `String` | Optional |
| `code` | `String` | Required UUID |
| `tag` | `Array<String>` | Optional |
| `accountType` | `Pointer<AccountType>` | Required |
| `currency` | `String` | Required ISO 4217 numeric code, for example `704` for VND |
| `amount` | `Number` | Required safe integer minor-unit amount |
| `ext_account` | `Pointer<Account>` | Optional external/linked account |
| `metadata` | `Object` | Optional flexible JSON metadata |
| `user` | `Pointer<_User>` | Auto-filled from session when created by app user |

### TransactionType

Admin-managed transaction type definitions. App users can read only.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `String` | Required |
| `description` | `String` | Optional |
| `code` | `String` | Required UUID |
| `tag` | `Array<String>` | Optional |
| `accountType` | `Pointer<AccountType>` | Required |
| `action` | `String` | Required enum: `add`, `sub`, `set`, `reset` |
| `allowNegative` | `Boolean` | Defaults to `false` |

### Transaction

User-owned transaction.

| Field | Type | Notes |
| --- | --- | --- |
| `account` | `Pointer<Account>` | Required |
| `transactionType` | `Pointer<TransactionType>` | Required |
| `originalAmount` | `Number` | Required safe integer original-currency amount |
| `baseAmount` | `Number` | Required safe integer base-currency amount |
| `trans_detail` | `Object` | Optional flexible transaction detail |
| `originalCurrency` | `String` | Required ISO 4217 numeric code |
| `baseCurrency` | `String` | Required ISO 4217 numeric code |
| `source` | `String` | Optional source system/channel |
| `RRN` | `String` | Optional retrieval/reference number |
| `amount_before` | `Number` | Required safe integer balance before transaction |
| `amount_after` | `Number` | Required safe integer balance after transaction |
| `metadata` | `Object` | Optional flexible JSON metadata |
| `user` | `Pointer<_User>` | Auto-filled from the linked account owner |

## Verified Smoke Test

- Master/admin created `GlobalConfig`, `AccountType`, and `TransactionType`.
- A normal app user could read `GlobalConfig`.
- A normal app user was denied when trying to create `GlobalConfig`.
- A normal app user created their own `CustomerConfig`, `Account`, and `Transaction`.
