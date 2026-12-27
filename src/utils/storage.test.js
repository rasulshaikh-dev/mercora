import assert from 'node:assert/strict';
import test from 'node:test';
import { getStorageItem, removeStorageItem, setStorageItem } from './storage.js';

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
}

test('storage saves, reads, and removes JSON values safely', () => {
  const mem = createMemoryStorage();
  assert.equal(setStorageItem('cart', [{ id: 1, qty: 2 }], mem), true);
  assert.deepEqual(getStorageItem('cart', [], mem), [{ id: 1, qty: 2 }]);
  assert.equal(removeStorageItem('cart', mem), true);
  assert.deepEqual(getStorageItem('cart', [], mem), []);
});

test('storage returns fallback on invalid JSON or missing keys', () => {
  const mem = createMemoryStorage({ broken: '{bad-json' });
  assert.deepEqual(getStorageItem('broken', { ok: false }, mem), { ok: false });
  assert.equal(getStorageItem('missing', 'default', mem), 'default');
});

test('storage handles throwing storage implementations without crashing', () => {
  const throwingStorage = {
    getItem: () => {
      throw new Error('Blocked');
    },
    setItem: () => {
      throw new Error('QuotaExceeded');
    },
    removeItem: () => {
      throw new Error('Blocked');
    },
  };
  assert.equal(getStorageItem('key', 'fallback', throwingStorage), 'fallback');
  assert.equal(setStorageItem('key', 'val', throwingStorage), false);
  assert.equal(removeStorageItem('key', throwingStorage), false);
});
