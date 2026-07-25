# Money Lover UI test log

Research date: 2026-07-05

## Environment

- App: `https://web.moneylover.me/`
- UI language: Vietnamese
- Logged-in account supplied by user.
- Browser: Codex in-app browser.

## Actions performed

### Opened main transaction book

Observed:

- Route: `/`
- Title: `Money Lover Web - Your personal finance manager on browser`
- Screen: `Sổ giao dịch`
- Current date tab: July 2026 range.
- Empty transaction state for current month.

### Opened wallet list

Observed:

- Route: `/my-wallets`
- Screen title: `Ví của tôi`
- Wallet list grouped under `Tính vào tổng`.
- Multiple wallets are present.

No wallet was created, edited, or deleted.

### Opened category management

Observed:

- Route: `/category`
- Screen title: `Nhóm`
- This is category management, not a multi-user group screen.
- Category sections:
  - `Khoản chi`
  - `Khoản thu`
  - `Nợ/Cho vay`

No category was created, edited, or deleted.

### Attempted add transaction

Opened `Thêm giao dịch` dialog and filled:

- Wallet: `Game` as default selected wallet.
- Category attempt 1: `Ăn uống`.
- Category attempt 2: searched and selected child category `Hoá đơn internet`.
- Amount: `12,345`.
- Date: `05/07/2026`.
- Note: `CODEX_TEST khảo sát nghiệp vụ`.

Result:

- Save action did not create a visible transaction.
- UI displayed: `Có một số dữ liệu không hợp lệ`.
- This maps to a generic invalid-data message, likely `sync_error_data_invalid` or a server-side validation error.

Interpretation:

- Client-side form looked filled and the `Lưu` button was enabled.
- The server likely requires exact category/account IDs and/or additional state from the Vue store.
- Direct DOM typing may not fully trigger the same internal component state as a normal user interaction in this old Vue/Vuetify app.

## Important implementation lessons

- UI-visible labels are not enough for persistence. Transaction creation must carry stable IDs for wallet/category.
- The category picker has parent and child categories; choosing a parent may not be sufficient.
- Validation should return field-specific errors instead of a generic invalid-data toast.
- Automated tests should verify both UI state and final API response.
- For our app, log client payload and server validation errors during development to make this kind of issue easy to diagnose.

## Suggested transaction test fixture for our app

```json
{
  "walletId": "wallet_game",
  "categoryId": "internet_bill",
  "type": "expense",
  "amount": 12345,
  "date": "2026-07-05",
  "note": "CODEX_TEST khảo sát nghiệp vụ",
  "excludeFromReports": false,
  "participants": []
}
```
