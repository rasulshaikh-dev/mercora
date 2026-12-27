import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatCategoryLabel,
  formatDate,
  formatPrice,
  generateOrderNumber,
  getOriginalPrice,
} from './formatPrice.js';

test('formatPrice formats numeric and invalid inputs cleanly', () => {
  assert.equal(formatPrice(19.5), '$19.50');
  assert.equal(formatPrice(1200), '$1,200.00');
  assert.equal(formatPrice('not-a-number'), '$0.00');
});

test('getOriginalPrice calculates pre-discount price when discount is valid', () => {
  assert.equal(Math.round(getOriginalPrice(80, 20)), 100);
  assert.equal(getOriginalPrice(80, 0), null);
  assert.equal(getOriginalPrice(80, 100), null);
});

test('formatCategoryLabel converts hyphenated slugs into title case', () => {
  assert.equal(formatCategoryLabel('mens-shirts'), 'Mens Shirts');
  assert.equal(formatCategoryLabel('beauty'), 'Beauty');
  assert.equal(formatCategoryLabel(''), 'General');
});

test('generateOrderNumber returns structured unique order identifier', () => {
  const fixedDate = Date.UTC(2026, 11, 27);
  assert.equal(generateOrderNumber(fixedDate, 'ab12'), 'MRC-20261227-AB12');
});

test('formatDate handles invalid dates safely', () => {
  assert.equal(formatDate('invalid-date'), 'Date unavailable');
  assert.match(formatDate('2026-12-27T00:00:00.000Z'), /2026/);
});
