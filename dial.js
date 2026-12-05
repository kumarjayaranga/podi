// Pure helpers, shared by the app and the tests.

// "#678#" -> "tel:%23678%23". `#` must be encoded or the browser treats it as a URL fragment.
export function telHref(code) {
  return 'tel:' + encodeURIComponent(code);
}

// A valid USSD code: starts with * or #, ends with #, only digits, * and # in between.
export function isValidCode(code) {
  return typeof code === 'string' && /^[*#][0-9*#]*#$/.test(code);
}
