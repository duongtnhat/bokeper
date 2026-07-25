# Money Lover business notes

Research date: 2026-07-05

## Scope

Observed the logged-in Money Lover Web app at `https://web.moneylover.me/` and inspected the public production bundle downloaded from the same app. The account was treated as a sandbox per user instruction. UI mutation was attempted through the add-transaction flow; the server rejected the test transaction with a generic invalid-data message, so no confirmed transaction was created.

## Main modules

### Transaction book

The default screen is `Sổ giao dịch`.

Visible concepts:

- Current wallet selector, including an aggregate wallet named `Tổng cộng`.
- Total balance for the current wallet scope.
- Date range navigation: `Tháng trước`, `Tháng này`, `Tương lai`.
- Add transaction action: `Thêm giao dịch`.
- Empty state when the selected range has no transactions.

The source route is `/`, with wallet-specific route support at `/wallet/:id`.

### Wallets

The `Ví của tôi` screen is routed at `/my-wallets`.

Observed concepts:

- A user may own multiple wallets.
- Each wallet has a name, icon, balance/currency, and support policy.
- Wallets may be included in or excluded from aggregate totals through `exclude_total`.
- A synthetic aggregate wallet is built client-side with `_id: "all"`.
- Shared wallets are supported. If a wallet is owned by another user, the client forces `exclude_total = true`.

Useful domain fields from bundle:

- `_id`
- `name`
- `icon`
- `account_type`
- `currency_id`
- `balance`
- `metadata`
- `owner`
- `archived`
- `exclude_total`
- `policy`
- `listUser`

### Categories

The menu item translated as `Nhóm` is category management, routed at `/category`.

Category types:

- `Khoản chi` / expense, type `2`.
- `Khoản thu` / income, type `1`.
- `Nợ/Cho vay` / debt and loan categories.

Categories can be nested: parent category plus child category. In the add transaction form, selecting a concrete child category such as `Hoá đơn internet` updated the displayed category, but the server still rejected the attempted payload.

Common metadata constants:

- `IS_OTHER_EXPENSE`
- `IS_OTHER_INCOME`
- `IS_DEBT`
- `IS_LOAN`
- `IS_DEBT_COLLECTION`
- `IS_REPAYMENT`
- `IS_PAY_INTEREST`
- `IS_COLLECT_INTEREST`
- `IS_OUTGOING_TRANSFER`
- `IS_INCOMING_TRANSFER`
- `IS_UNCATEGORIZED_EXPENSE`
- `IS_UNCATEGORIZED_INCOME`

### Add transaction

Fields observed in the add transaction dialog:

- Wallet
- Category/group
- Amount
- Date
- Note
- More details
- With/contact
- Reminder
- Location
- Event
- Image attachment
- Exclude from reports

Client-side add payload shape from the bundle:

```json
{
  "transInfo": {
    "with": [],
    "account": "wallet_id",
    "category": "category_id",
    "amount": 12345,
    "note": "text",
    "displayDate": "YYYY-MM-DD",
    "event": "",
    "exclude_report": false,
    "longtitude": 0,
    "latitude": 0,
    "addressName": "",
    "addressDetails": "",
    "addressIcon": "",
    "image": ""
  },
  "image": {}
}
```

Client validation checks:

- Category must exist and not be `"none"`.
- Amount must be non-empty and non-zero.
- Note max length is 255 characters.
- Debt/loan categories restrict `with` to one contact.

### Multi-user and sharing

Money Lover Web models multi-user behavior primarily through shared wallets, not a global household/team workspace.

Observed sharing concepts in source:

- Share a wallet.
- List members by shared wallet.
- Awaiting shared invitations.
- Accept/reject wallet share.
- Accept invite by shared token.
- Wallet policies drive add/edit/delete rights.

This suggests our own app should model multi-user support explicitly:

- `users`
- `households` or `workspaces`
- `wallets`
- `wallet_memberships`
- `roles` and permissions
- `transactions`
- `categories`
- `budgets`

## UX takeaways for our app

- Keep transaction entry as the primary workflow.
- Wallet selector and date range should be top-level controls.
- Aggregate all-wallet view is useful, but shared/foreign wallets need clear inclusion rules.
- Category picker should support type tabs, search, and parent/child categories.
- Add transaction can start simple and progressively reveal details such as contact, event, reminder, image, and location.
- For multiple users, make permissions visible instead of implicit.
