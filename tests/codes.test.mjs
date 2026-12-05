// Checks every entry in codes.json. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { telHref, isValidCode } from '../dial.js';

const root = new URL('../', import.meta.url);
const data = JSON.parse(readFileSync(new URL('codes.json', root), 'utf8'));
const LANGS = ['en', 'si', 'ta'];
const TYPES = ['check', 'menu', 'loan'];

test('telHref encodes # so the dialler gets the full code', () => {
  assert.equal(telHref('#678#'), 'tel:%23678%23');
  assert.equal(telHref('*344#'), 'tel:*344%23');
});

test('isValidCode rejects bad codes', () => {
  assert.ok(isValidCode('*100#'));
  assert.ok(!isValidCode('*100'));
  assert.ok(!isValidCode('100#'));
  assert.ok(!isValidCode('*10a#'));
});

test('operators have unique ids and at least one action', () => {
  const ids = data.operators.map((o) => o.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const op of data.operators) {
    assert.ok(op.name, `${op.id}: name`);
    assert.ok(op.actions.length > 0, `${op.id}: actions`);
    if (op.note) for (const l of LANGS) assert.ok(op.note[l], `${op.id}: note.${l}`);
  }
});

for (const op of data.operators) {
  for (const a of op.actions) {
    test(`${op.id}/${a.id} (${a.code})`, () => {
      assert.ok(isValidCode(a.code), 'code format');
      assert.ok(TYPES.includes(a.type), `type must be one of ${TYPES}`);
      for (const l of LANGS) assert.ok(a.label?.[l], `label.${l}`);
      if (a.hint) for (const l of LANGS) assert.ok(a.hint[l], `hint.${l}`);
      assert.match(a.source, /^https:\/\//, 'source must be an https link to the operator page');
      assert.match(a.checked, /^\d{4}-\d{2}-\d{2}$/, 'checked must be YYYY-MM-DD');
    });
  }
  test(`${op.id}: action ids are unique`, () => {
    const ids = op.actions.map((a) => a.id);
    assert.equal(new Set(ids).size, ids.length);
  });
}

test('service worker caches files that exist', () => {
  const sw = readFileSync(new URL('sw.js', root), 'utf8');
  const files = [...sw.matchAll(/^\s+'([^']+)',$/gm)].map((m) => m[1]).filter((f) => f !== './');
  assert.ok(files.length > 5);
  for (const f of files) assert.ok(existsSync(new URL(f, root)), `missing ${f}`);
});
