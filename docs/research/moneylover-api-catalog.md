# Money Lover API catalog

Research date: 2026-07-05

Source: public production JavaScript bundle from `https://web.moneylover.me/static/js/app.5b4b1d6ce89b2d6a7178.js?date=1765854978637`.

## Hosts

- App root: `https://web.moneylover.me`
- API base: `https://web.moneylover.me/api`
- OAuth: `https://oauth.moneylover.me`
- Socket: `https://socket.moneylover.me`
- Static images: `https://static.moneylover.me/img`
- Legacy image host: `https://s3-img.moneylover.me`
- Upload/image API: `https://revoapi.moneylover.me`

## Request helper

The app calls `Utils_Request.postData(path, payload, callback)` for most API operations. Paths below are relative to `/api` unless noted.

Image upload uses `Utils_Request.postImageV2(...)`; delete uses `Utils_Request.deleteImageV2(...)`, apparently against the Revo upload host.

## Wallet endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/wallet/list` | Load all wallets for the user. |
| POST | `/wallet/add` | Create wallet. |
| POST | `/wallet/edit` | Edit wallet. |
| POST | `/wallet/delete` | Delete wallet. |
| POST | `/wallet/balance` | Get wallet balance by `walletId`. |
| POST | `/wallet/share` | Share wallet. |
| POST | `/wallet/share/list` | List shared-wallet members grouped by wallet. |
| POST | `/wallet/awaiting-shared` | List pending shared-wallet invitations. |
| POST | `/wallet/accept` | Accept/reject shared wallet invitation. |
| POST | `/wallet/accept-invite` | Accept invite by `sharedToken`. |

Observed wallet success messages:

- `get_list_account_success`
- `web_wallet_create_success`
- `wallet_edit_success`
- `wallet_delete_success`
- `share_wallet_success`
- `list_share_wallet_success`
- `awaiting_shared_success`
- `accept_reject_share_wallet_success`

## Transaction endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/transaction/list` | Load transactions for wallet/date range. |
| POST | `/transaction/add` | Create one transaction. |
| POST | `/transaction/edit` | Edit one transaction. |
| POST | `/transaction/add-multi` | Create multiple related transactions, e.g. transfer/debt flows. |
| POST | `/transaction/delete` | Delete transaction. |
| POST | `/transaction/related` | Get transactions related to a transaction. |
| POST | `/transaction/related-by-wallet` | Get related transactions by wallet. |
| POST | `/transaction/related-by-category` | Get related transactions by category. |
| POST | `/transaction/search/balance` | Search transaction balance. |
| POST | `/transaction/search` | Search transactions. |
| POST | `/transaction/debts` | Load debt/loan transaction records. |
| POST | `/transaction/config-search` | Load transaction search config. |

Observed transaction list payload:

```json
{
  "walletId": "wallet_id_or_all",
  "startDate": "ISO datetime start of day",
  "endDate": "ISO datetime end of day",
  "type": "present|future|all"
}
```

Observed add transaction payload:

```json
{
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
}
```

Observed success messages:

- `get_transaction_success`
- `cashbook_no_data`
- `transaction_add_success`
- `transaction_edit_success`
- `transaction_delete_success`
- `transaction_create_multi_success`
- `transaction_add_multi_success`

## Category endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/category/list` | Load categories for transaction module. |
| POST | `/category/list-all` | Load all categories. |
| POST | `/category/add` | Create category. |
| POST | `/category/edit` | Edit category. |
| POST | `/category/delete` | Delete category. |
| POST | `/category/merge` | Merge category into another category. |

Observed category success messages:

- `get_cate_success`
- `category_create_success`
- `category_edit_success`
- `category_delete_success`
- `category_merge_success`

## Budget endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/budget/list/all` | Load all budgets. |
| POST | `/budget/add` | Create budget. |
| POST | `/budget/edit` | Edit budget. |
| POST | `/budget/delete` | Delete budget. |
| POST | `/budget/list/:walletID` | Load budgets for a wallet. |

Observed budget success messages:

- `budget_list_success`
- `budget_create_success`
- `edit_budget_success`
- `budget_delete_success`
- `create_budget_message_duplicate_DB`

## Report, debt, event, user, misc endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/report/:walletId` | Load report data for wallet. |
| POST | `/debt/list/:walletId` | Load debt/loan overview. |
| POST | `/event/list/:walletId` | Load wallet events. |
| POST | `/linked/accounts` | Linked account operations. |
| POST | `/linked/provider` | Load linked providers. |
| POST | `/user/info` | Load user info. |
| POST | `/user/account` | Load account details. |
| POST | `/user/logout` | Logout. |
| POST | `/user/valid-pin` | Validate PIN. |
| POST | `/user/reset-password` | Reset password. |
| POST | `/user/remove-device` | Remove device. |
| POST | `/user/update` | Update user. |
| POST | `/user/get-profile` | Load profile. |
| POST | `/user/decode-hash` | Decode auth hash. |
| POST | `/user/login-url` | Generate login URL. |
| GET | `/other/exchanger` | Exchange rates. |
| POST | `/other/config` | App config. |
| POST | `/icon/data` | Icon metadata. |
| POST | `/icon/download` | Icon download. |

## Notes for implementation

For our app, mirror the API surface with clearer resource names:

- `GET /api/wallets`
- `POST /api/wallets`
- `POST /api/wallets/:id/share`
- `GET /api/wallets/:id/members`
- `GET /api/transactions`
- `POST /api/transactions`
- `PATCH /api/transactions/:id`
- `DELETE /api/transactions/:id`
- `POST /api/transfers`
- `GET /api/categories`
- `POST /api/categories`
- `GET /api/budgets`
- `POST /api/budgets`
- `GET /api/reports/summary`
