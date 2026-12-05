// Podi by Kumar Jayaranga. MIT licence.
import { LANGS, STRINGS } from './i18n.js';
import { telHref } from './dial.js';

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem('podi.' + key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('podi.' + key, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const state = {
  data: null,
  lang: store.get('lang', guessLang()),
  op: store.get('op', null),
  pins: store.get('pins', []), // ["dialog/data-menu", ...]
};

function guessLang() {
  const l = (navigator.language || 'en').slice(0, 2);
  return LANGS.includes(l) ? l : 'en';
}

const t = (key) => STRINGS[state.lang][key] ?? STRINGS.en[key];
const pick = (obj) => (obj ? obj[state.lang] || obj.en : '');
const $ = (sel) => document.querySelector(sel);

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v);
  }
  for (const c of children) if (c !== null && c !== undefined) node.append(c);
  return node;
}

function toast(msg) {
  const box = $('#toast');
  box.textContent = msg;
  box.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => box.classList.remove('show'), 1600);
}

async function copy(code) {
  try {
    await navigator.clipboard.writeText(code);
  } catch {
    const ta = el('textarea', { readonly: '' });
    ta.value = code;
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  toast(`${t('copied')}: ${code}`);
}

function togglePin(key) {
  state.pins = state.pins.includes(key)
    ? state.pins.filter((p) => p !== key)
    : [...state.pins, key];
  store.set('pins', state.pins);
  render();
}

function actionItem(op, action) {
  const key = `${op.id}/${action.id}`;
  const pinned = state.pins.includes(key);
  const badge = action.type === 'loan'
    ? el('span', { class: 'badge loan' }, t('loan'))
    : action.type === 'menu'
      ? el('span', { class: 'badge' }, t('menu'))
      : null;

  return el('li', { class: `action ${action.type}` },
    el('a', { class: 'dial', href: telHref(action.code), 'aria-label': `${t('dial')} ${action.code}` },
      el('span', { class: 'what' },
        el('span', { class: 'name' }, pick(action.label)),
        action.hint ? el('span', { class: 'hint' }, pick(action.hint)) : null,
        badge),
      el('span', { class: 'code' }, action.code)),
    el('div', { class: 'tools' },
      el('button', { type: 'button', onclick: () => copy(action.code) }, t('copy')),
      el('button', { type: 'button', 'aria-pressed': String(pinned), onclick: () => togglePin(key) },
        pinned ? `★ ${t('unpin')}` : `☆ ${t('pin')}`),
      el('a', { href: action.source, target: '_blank', rel: 'noopener', class: 'src' },
        `${t('source')} · ${t('checked')} ${action.checked}`)));
}

function render() {
  const { data } = state;
  document.documentElement.lang = state.lang;

  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));
  $('#ios-note').hidden = !isIOS;

  const op = data.operators.find((o) => o.id === state.op) || data.operators[0];
  state.op = op.id;

  $('#operators').replaceChildren(...data.operators.map((o) =>
    el('button', {
      type: 'button', role: 'tab', 'aria-selected': String(o.id === op.id),
      onclick: () => { state.op = o.id; store.set('op', o.id); render(); },
    }, o.name)));

  const note = $('#op-note');
  note.hidden = !op.note;
  note.textContent = pick(op.note);

  // Pinned actions, across all operators, in pin order.
  const pinnedItems = state.pins.map((key) => {
    const [opId, actionId] = key.split('/');
    const o = data.operators.find((x) => x.id === opId);
    const a = o?.actions.find((x) => x.id === actionId);
    return a ? actionItem(o, a) : null;
  }).filter(Boolean);
  $('#pinned-wrap').hidden = pinnedItems.length === 0;
  $('#pinned').replaceChildren(...pinnedItems);

  // Pinned actions already show above, so leave them out of the list.
  $('#actions').replaceChildren(...op.actions
    .filter((a) => !state.pins.includes(`${op.id}/${a.id}`))
    .map((a) => actionItem(op, a)));
}

document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  state.lang = b.dataset.lang;
  store.set('lang', state.lang);
  render();
}));

async function start() {
  const res = await fetch('codes.json');
  state.data = await res.json();
  render();

  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('sw.js');
      await navigator.serviceWorker.ready;
      $('#offline').hidden = false;
    } catch { /* offline support is optional */ }
  }
}

start();
