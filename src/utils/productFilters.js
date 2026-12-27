/**
 * Pure filtering, searching, sorting, and pagination helpers for product catalog.
 */

export const PRODUCTS_PER_PAGE = 8;

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-25', label: 'Under $25', min: 0, max: 25 },
  { id: '25-100', label: '$25 to $100', min: 25, max: 100 },
  { id: '100-500', label: '$100 to $500', min: 100, max: 500 },
  { id: 'over-500', label: 'Over $500', min: 500, max: Infinity },
];

export const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price Low to High' },
  { value: 'price-desc', label: 'Price High to Low' },
  { value: 'rating-desc', label: 'Highest Rating' },
  { value: 'name-asc', label: 'Name' },
];

export function extractCategories(products) {
  if (!Array.isArray(products)) {
    return [];
  }
  const unique = new Set();
  for (const product of products) {
    if (product?.category && typeof product.category === 'string') {
      unique.add(product.category);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortProducts(products, options = {}) {
  if (!Array.isArray(products)) {
    return [];
  }
  const {
    search = '',
    category = 'all',
    priceRange = 'all',
    sortBy = 'default',
  } = options;

  const query = search.trim().toLowerCase();
  const activeRange =
    PRICE_RANGES.find((range) => range.id === priceRange) || PRICE_RANGES[0];

  const filtered = products.filter((product) => {
    if (!product) {
      return false;
    }

    if (query) {
      const title = String(product.title ?? '').toLowerCase();
      const brand = String(product.brand ?? '').toLowerCase();
      const cat = String(product.category ?? '').toLowerCase();
      if (!title.includes(query) && !brand.includes(query) && !cat.includes(query)) {
        return false;
      }
    }

    if (category !== 'all' && product.category !== category) {
      return false;
    }

    const price = Number(product.price ?? 0);
    if (price < activeRange.min || price > activeRange.max) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => Number(a.price ?? 0) - Number(b.price ?? 0));
      break;
    case 'price-desc':
      sorted.sort((a, b) => Number(b.price ?? 0) - Number(a.price ?? 0));
      break;
    case 'rating-desc':
      sorted.sort((a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0));
      break;
    case 'name-asc':
      sorted.sort((a, b) =>
        String(a.title ?? '').localeCompare(String(b.title ?? ''))
      );
      break;
    default:
      break;
  }

  return sorted;
}

export function paginateItems(items, page = 1, perPage = PRODUCTS_PER_PAGE) {
  const safeList = Array.isArray(items) ? items : [];
  const totalItems = safeList.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const startIndex = (currentPage - 1) * perPage;
  const pageItems = safeList.slice(startIndex, startIndex + perPage);

  return {
    items: pageItems,
    currentPage,
    totalPages,
    totalItems,
    startIndex: totalItems === 0 ? 0 : startIndex + 1,
    endIndex: Math.min(startIndex + perPage, totalItems),
  };
}
