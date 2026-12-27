import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isPublicRoute,
  matchRoute,
  normalizePathname,
  parseSearchParam,
} from './router.js';

test('normalizePathname strips trailing slashes and query strings', () => {
  assert.equal(normalizePathname('/products/'), '/products');
  assert.equal(normalizePathname('/products/?search=lamp'), '/products');
  assert.equal(normalizePathname('/'), '/');
});

test('matchRoute resolves static, dynamic, and not-found routes', () => {
  assert.deepEqual(matchRoute('/'), { name: 'home', params: {} });
  assert.deepEqual(matchRoute('/products'), { name: 'products', params: {} });
  assert.deepEqual(matchRoute('/products/12'), {
    name: 'product-details',
    params: { id: '12' },
  });
  assert.deepEqual(matchRoute('/order-success/MRC-20261227-1234'), {
    name: 'order-success',
    params: { orderNumber: 'MRC-20261227-1234' },
  });
  assert.equal(matchRoute('/does-not-exist').name, 'not-found');
});

test('parseSearchParam extracts query string parameters cleanly', () => {
  assert.equal(parseSearchParam('?search=mascara&sort=asc', 'search'), 'mascara');
  assert.equal(parseSearchParam('?foo=bar', 'search'), '');
});

test('isPublicRoute allows only login and register without authentication', () => {
  assert.equal(isPublicRoute('login'), true);
  assert.equal(isPublicRoute('register'), true);
  assert.equal(isPublicRoute('home'), false);
  assert.equal(isPublicRoute('products'), false);
  assert.equal(isPublicRoute('product-details'), false);
  assert.equal(isPublicRoute('cart'), false);
  assert.equal(isPublicRoute('wishlist'), false);
  assert.equal(isPublicRoute('checkout'), false);
  assert.equal(isPublicRoute('account'), false);
  assert.equal(isPublicRoute('orders'), false);
  assert.equal(isPublicRoute('order-success'), false);
  assert.equal(isPublicRoute('about'), false);
  assert.equal(isPublicRoute('contact'), false);
});
