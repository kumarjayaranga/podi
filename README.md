<p align="center"><img src="icons/icon.svg" width="88" alt="Podi logo"></p>

<h1 align="center">Podi</h1>
<p align="center"><b>by Kumar Jayaranga</b></p>
<p align="center">Sri Lankan mobile USSD codes as one-tap buttons, in Sinhala, Tamil and English.<br>Works offline. Needs no data and no app store.</p>

<p align="center"><a href="https://kumarjayaranga.github.io/podi/"><b>Open Podi →</b></a></p>

---

## The problem

To check your balance or open a data menu you either memorise codes like `*344#` or open a large operator app that needs data and a login. USSD codes work with zero data, but almost nobody remembers them.

Podi puts the official ones on one small page. Tap a button and your phone dialler opens with the code filled in. Press call.

## Features

- **Four networks:** Dialog, SLT-Mobitel, Hutch and Airtel.
- **Three languages:** සිංහල, தமிழ், English.
- **Offline:** after the first visit it works with no connection. Add it to your home screen to use it like an app.
- **Pin favourites:** keep the codes you use most at the top.
- **Every code has a source:** each button links to the operator page it came from, with the date it was checked.
- **Loan warnings:** codes that take a loan are marked, because they cost money.
- **Tiny:** about 35 KB, no framework, no tracking, no ads.

## Supported codes

| Network | Code | What it does | Source |
|---|---|---|---|
| Dialog | `#678#` | Data and broadband menu (data balance, plans, credit services) | [dialog.lk](https://dialog.lk/support/self-help-channel/dial-codes) |
| Dialog | `#107#` | Mobile services menu | [dialog.lk](https://dialog.lk/support/self-help-channel/dial-codes) |
| Dialog | `#356#` | Reload loan and data loan ⚠️ | [dialog.lk](https://www.dialog.lk/value-added-services/dialog-reload-loan) |
| SLT-Mobitel | `*100#` | Prepaid balance (reply by SMS) | [sltmobitel.lk](https://www.sltmobitel.lk/support?type=mobile&firstTab=prepaid&secondTab=check-balance) |
| SLT-Mobitel | `#1456#` | Postpaid bill update | [sltmobitel.lk](https://www.sltmobitel.lk/support?type=mobile&firstTab=postpaid&secondTab=usage-and-balance) |
| SLT-Mobitel | `#170#` | Internet plans menu (view and activate) | [sltmobitel.lk](https://www.sltmobitel.lk/support?type=mobile&firstTab=broadband&secondTab=broadband-diy-codes) |
| SLT-Mobitel | `#888#` | Self-care menu | [sltmobitel.lk](https://www.sltmobitel.lk/support?type=mobile&firstTab=prepaid&secondTab=self-help-code) |
| Hutch | `*344#` | Prepaid balance | [hutch.lk](https://hutch.lk/account-balance/) |
| Hutch | `*444#` | Postpaid balance | [hutch.lk](https://hutch.lk/account-balance/) |
| Hutch | `*123#` | Main menu | [hutch.lk](https://hutch.lk/ultimate-code/) |
| Hutch | `*5510#` | Last 5 transactions | [hutch.lk](https://hutch.lk/account-balance/) |
| Hutch | `*232#` | Airtime advance ⚠️ | [hutch.lk](https://hutch.lk/credit-management/) |
| Airtel | `*345#` | Data loan ⚠️ | [airtel.lk](https://www.airtel.lk/airtel-services/) |

All codes were checked against the operators' own websites on 2026-12-05. ⚠️ means the code takes a loan and fees apply.

**Known gaps:** we could not find a direct balance-check code on the Dialog or Airtel websites, so Podi does not include one. If you know an official one, please send it with a link.

## iPhone

iPhones do not let web pages dial `*` and `#` codes. On iPhone, tap **Copy** and paste the code into the Phone app.

## Fix a wrong code

Codes change. If one does not work:

1. [Open an issue](https://github.com/kumarjayaranga/podi/issues/new?template=wrong-code.md), or
2. Edit [`codes.json`](codes.json) and open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

Every code needs a link to the operator's own website. Codes without a source are not merged.

## Run it locally

```bash
git clone https://github.com/kumarjayaranga/podi.git
cd podi
npm test        # checks every code in codes.json
npm start       # serves the app at http://localhost:3000
```

No build step. The files in the repo are the app.

## Project layout

```
index.html            page
app.js                rendering, pins, language, copy
dial.js               tel: link helper (shared with tests)
i18n.js               UI text in en / si / ta
codes.json            all codes, one place
sw.js                 offline cache
manifest.webmanifest  home-screen install
tests/                node:test checks for codes.json
```

## Help wanted

- **Sinhala and Tamil review.** The translations were machine-written. Native speakers, please correct them in `i18n.js` and `codes.json`.
- **Testing on real SIMs.** Tell us which codes you tried and on which network.

## Disclaimer

Podi is an independent project by Kumar Jayaranga. It is not affiliated with, endorsed by or connected to Dialog Axiata, SLT-Mobitel, Hutchison Telecommunications Lanka, Airtel or any other operator. Network names are used only to say which codes belong to which network. Codes can change at any time: check the linked source before relying on one, especially loan codes.

## License

[MIT](LICENSE) © 2026 Kumar Jayaranga
