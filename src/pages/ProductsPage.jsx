import { useEffect, useState } from 'react';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { ProductGridSkeleton } from '../components/common/LoadingState.jsx';
import { ProductCard } from '../components/common/ProductCard.jsx';
import { AlertIcon, SearchIcon } from '../components/ui/Icons.jsx';
import { useRouter } from '../routes/RouterContext.jsx';
import { parseSearchParam } from '../routes/router.js';
import { fetchProducts } from '../services/productService.js';
import { formatCategoryLabel } from '../utils/formatPrice.js';
import {
  PRICE_RANGES,
  PRODUCTS_PER_PAGE,
  SORT_OPTIONS,
  extractCategories,
  filterAndSortProducts,
  paginateItems,
} from '../utils/productFilters.js';

export function ProductsPage() {
  const { search, navigate } = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState(() => parseSearchParam(search, 'search'));
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const queryFromUrl = parseSearchParam(search, 'search');
    setSearchQuery(queryFromUrl);
    setCurrentPage(1);
  }, [search]);

  async function loadProducts(signal) {
    setLoading(true);
    setError('');
    try {
      const list = await fetchProducts(20, { signal });
      if (!signal?.aborted) {
        setProducts(list);
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        return;
      }
      if (!signal?.aborted) {
        setError(err.message || 'Unable to load products right now.');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, []);

  const categories = extractCategories(products);

  const filteredProducts = filterAndSortProducts(products, {
    search: searchQuery,
    category: selectedCategory,
    priceRange: selectedPriceRange,
    sortBy,
  });

  const pagination = paginateItems(filteredProducts, currentPage, PRODUCTS_PER_PAGE);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedPriceRange !== 'all' ||
    sortBy !== 'default';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedPriceRange('all');
    setSortBy('default');
    setCurrentPage(1);
    if (search) {
      navigate('/products', { replace: true, scrollTop: false });
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">Our Products</h1>
          <p className="mercora-page-subtitle">
            Discover products you&apos;ll love at prices you&apos;ll enjoy.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="mercora-filter-bar mb-4">
            <div className="row g-3 align-items-end">
              <div className="col-12 col-md-6 col-lg-4">
                <label htmlFor="catalog-search" className="mercora-label">
                  Search
                </label>
                <input
                  id="catalog-search"
                  type="search"
                  className="mercora-input"
                  placeholder="Title, brand, or category..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <label htmlFor="catalog-category" className="mercora-label">
                  Category
                </label>
                <select
                  id="catalog-category"
                  className="mercora-select"
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {formatCategoryLabel(cat)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <label htmlFor="catalog-price" className="mercora-label">
                  Price
                </label>
                <select
                  id="catalog-price"
                  className="mercora-select"
                  value={selectedPriceRange}
                  onChange={(e) => {
                    setSelectedPriceRange(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  {PRICE_RANGES.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <label htmlFor="catalog-sort" className="mercora-label">
                  Sort By
                </label>
                <select
                  id="catalog-sort"
                  className="mercora-select"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-2">
                <button
                  type="button"
                  className="btn-mercora-outline w-100"
                  onClick={handleClearFilters}
                  disabled={!hasActiveFilters}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          {!loading && !error && (
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <p className="small text-secondary mb-0 tabular-nums">
                {pagination.totalItems === 0
                  ? 'No products found'
                  : `Showing ${pagination.startIndex}–${pagination.endIndex} of ${pagination.totalItems} products`}
              </p>
              {pagination.totalPages > 1 && (
                <p className="small text-secondary mb-0 tabular-nums">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </p>
              )}
            </div>
          )}

          {loading ? (
            <ProductGridSkeleton count={PRODUCTS_PER_PAGE} />
          ) : error ? (
            <EmptyState
              icon={<AlertIcon size={26} />}
              title="Could not load products"
              description={error}
              action={
                <button
                  type="button"
                  className="btn-mercora-primary"
                  onClick={() => loadProducts()}
                >
                  Retry
                </button>
              }
            />
          ) : pagination.items.length === 0 ? (
            <EmptyState
              icon={<SearchIcon size={24} />}
              title="No matching products"
              description="Try adjusting your search query, category, or price filter to see more items."
              action={
                <button
                  type="button"
                  className="btn-mercora-primary"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </button>
              }
            />
          ) : (
            <>
              <div className="row g-4" data-testid="products-grid">
                {pagination.items.map((product) => (
                  <div key={product.id} className="col-12 col-sm-6 col-lg-3">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <nav
                  className="d-flex justify-content-center align-items-center flex-wrap gap-2 mt-5"
                  aria-label="Product pagination"
                >
                  <button
                    type="button"
                    className="mercora-page-btn"
                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                    disabled={pagination.currentPage <= 1}
                  >
                    Previous
                  </button>
                  {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                    const page = idx + 1;
                    return (
                      <button
                        key={page}
                        type="button"
                        className={`mercora-page-btn ${
                          page === pagination.currentPage ? 'active' : ''
                        }`}
                        aria-current={page === pagination.currentPage ? 'page' : undefined}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    className="mercora-page-btn"
                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                    disabled={pagination.currentPage >= pagination.totalPages}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
