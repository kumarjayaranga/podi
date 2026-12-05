# Contributing to Podi

Podi by Kumar Jayaranga. Thanks for helping keep the codes correct.

## Add or fix a code

1. Open [`codes.json`](codes.json).
2. Find the network, then add or edit an entry in `actions`:

```json
{
  "id": "balance",
  "type": "check",
  "code": "*344#",
  "label": { "en": "Prepaid balance", "si": "පෙරගෙවුම් ශේෂය", "ta": "ப்ரீபெய்ட் இருப்பு" },
  "source": "https://hutch.lk/account-balance/",
  "checked": "2026-12-05"
}
```

3. Run `npm test`. It must pass.
4. Open a pull request. Say which network and SIM you tested on.

## Rules

- **`source` is required.** It must be a page on the operator's own website that shows the code. Blog posts and forums are not accepted.
- **`checked`** is the date you confirmed the code on that page, as `YYYY-MM-DD`.
- **`type`** is one of:
  - `check`: shows information only (balance, history). Free.
  - `menu`: opens the operator's menu, where the user chooses.
  - `loan`: takes a loan or spends money. Shown with a warning.
- **`label`** needs `en`, `si` and `ta`. If you cannot write one language, copy the English and say so in the pull request.
- `hint` is optional, with the same three languages.
- Codes that send money to another number, or need a PIN or amount typed in, are not accepted for now.

## Fix a translation

UI text is in [`i18n.js`](i18n.js). Code labels are in `codes.json`. Native-speaker fixes are very welcome.

## Shipping new files

If you add a file the app loads, add it to the `FILES` list in [`sw.js`](sw.js) and bump `VERSION`. The tests check that every cached file exists.
