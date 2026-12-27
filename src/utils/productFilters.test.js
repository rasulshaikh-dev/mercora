import assert from 'node:assert/strict';
import test from 'node:test';
import {
  extractCategories,
  filterAndSortProducts,
  paginateItems,
} from './productFilters.js';

const catalogProducts = [
  { id: 1, title: 'Alpha Serum', brand: 'GlowCo', category: 'beauty', price: 20, rating: 4.5 },
  { id: 2, title: 'Cedar Perfume', brand: 'Aroma', category: 'fragrances', price: 85, rating: 4.9 },
  { id: 3, title: 'Oak Table', brand: 'Furni', category: 'furniture', price: 320, rating: 4.1 },
  { id: 4, title: 'Velvet Mascara', brand: 'GlowCo', category: 'beauty', price: 15, rating: 3.9 },
];

test('extractCategories returns sorted unique categories', () => {
  assert.deepEqual(extractCategories(catalogProducts), [
    'beauty',
    'fragrances',
    'furniture',
  ]);
});

test('filterAndSortProducts filters by search (title/brand/category), category, and price', () => {
  assert.equal(
    filterAndSortProducts(catalogProducts, { search: 'glowco' }).length,
    2
  );
  assert.equal(
    filterAndSortProducts(catalogProducts, { search: 'fragrances' }).length,
    1
  );
  assert.equal(
    filterAndSortProducts(catalogProducts, { category: 'beauty', priceRange: 'under-25' }).length,
    2
  );
  assert.equal(
    filterAndSortProducts(catalogProducts, { priceRange: '100-500' })[0].id,
    3
  );
});

test('filterAndSortProducts sorts accurately without mutating input', () => {
  const byPriceAsc = filterAndSortProducts(catalogProducts, { sortBy: 'price-asc' });
  assert.deepEqual(
    byPriceAsc.map((p) => p.id),
    [4, 1, 2, 3]
  );

  const byPriceDesc = filterAndSortProducts(catalogProducts, { sortBy: 'price-desc' });
  assert.deepEqual(
    byPriceDesc.map((p) => p.id),
    [3, 2, 1, 4]
  );

  const byRating = filterAndSortProducts(catalogProducts, { sortBy: 'rating-desc' });
  assert.deepEqual(
    byRating.map((p) => p.id),
    [2, 1, 3, 4]
  );

  const byName = filterAndSortProducts(catalogProducts, { sortBy: 'name-asc' });
  assert.deepEqual(
    byName.map((p) => p.title),
    ['Alpha Serum', 'Cedar Perfume', 'Oak Table', 'Velvet Mascara']
  );

  assert.equal(catalogProducts[0].id, 1);
});

test('paginateItems slices items into 8-per-page chunks and clamps page bounds', () => {
  const twenty = Array.from({ length: 20 }, (_, idx) => idx + 1);
  const page1 = paginateItems(twenty, 1, 8);
  assert.equal(page1.items.length, 8);
  assert.equal(page1.totalPages, 3);
  assert.equal(page1.startIndex, 1);
  assert.equal(page1.endIndex, 8);

  const page3 = paginateItems(twenty, 99, 8);
  assert.equal(page3.currentPage, 3);
  assert.equal(page3.items.length, 4);
  assert.equal(page3.startIndex, 17);
  assert.equal(page3.endIndex, 20);
});
