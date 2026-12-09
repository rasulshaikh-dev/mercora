
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ShoppingCart, Search, Heart, SlidersHorizontal, X } from 'lucide-react'
import { getProducts } from '../features/products/services/product.service'
import type { Product } from '../features/products/types/product.types'
import { addToCart } from '../features/cart/cartSlice'
import { toggleWishlist } from '../features/wishlist/wishlistSlice'
import { addNotification } from '../features/notifications/notificationSlice'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { formatPrice } from '../utils/formatPrice'
import { usePageMeta } from '../hooks/usePageMeta'

const PAGE_SIZE = 8

function ProductsPage() {
  usePageMeta({
  title: 'Shop Products | Mercora',
  description:
    'Browse products across different categories at Mercora. Discover your favourites, compare prices, and find products you love.',
})
  const dispatch = useAppDispatch()
  const wishlistIds = useAppSelector((state) => state.wishlist.items)

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')
  const [maxPrice, setMaxPrice] = useState(0)
  const [page, setPage] = useState(1)

  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search')?.trim().toLowerCase() ?? ''

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await getProducts()
        setProducts(data.products)
        setMaxPrice(Math.ceil(Math.max(0, ...data.products.map((item) => item.price))))
      } catch {
        setError('Unable to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    void fetchProducts()
  }, [retry])

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort(),
    [products],
  )

  const maximumPrice = Math.ceil(
    Math.max(0, ...products.map((product) => product.price)),
  )

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        !searchQuery ||
        product.title.toLowerCase().includes(searchQuery) ||
        product.category.toLowerCase().includes(searchQuery) ||
        product.brand?.toLowerCase().includes(searchQuery)

      const matchesCategory = category === 'all' || product.category === category
      const matchesPrice = product.price <= maxPrice

      return matchesSearch && matchesCategory && matchesPrice
    })

    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    if (sort === 'name') result = [...result].sort((a, b) => a.title.localeCompare(b.title))

    return result
  }, [products, searchQuery, category, maxPrice, sort])

  useEffect(() => {
    setPage(1)
  }, [searchQuery, category, maxPrice, sort])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail,
    }))

    dispatch(addNotification({
      id: crypto.randomUUID(),
      message: `${product.title} added to cart successfully!`,
      type: 'success',
    }))
  }

  const handleToggleWishlist = (product: Product) => {
    const isAlreadyWishlisted = wishlistIds.includes(product.id)

    dispatch(toggleWishlist(product.id))

    dispatch(addNotification({
      id: crypto.randomUUID(),
      message: isAlreadyWishlisted
        ? `${product.title} removed from wishlist.`
        : `${product.title} added to wishlist!`,
      type: 'success',
    }))
  }

  const clearFilters = () => {
    setCategory('all')
    setSort('default')
    setMaxPrice(maximumPrice)
  }

  const hasActiveFilters =
    category !== 'all' || sort !== 'default' || maxPrice < maximumPrice

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 px-3 py-7 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">

        <Link to="/" className="inline-flex text-sm font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
          ← Back to Home
        </Link>

        <div className="mb-6 mt-6 sm:mb-8 sm:mt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
            Explore Mercora
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Our Products
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:mt-3 sm:text-base">
            Discover products you'll love at prices you'll enjoy.
          </p>

          {searchQuery && (
            <p className="mt-4 break-words text-sm text-slate-600">
              Search results for:{' '}
              <strong className="text-slate-900">"{searchQuery}"</strong>
              {' · '}
              <Link to="/products" className="font-semibold text-blue-600 hover:underline">
                Clear search
              </Link>
            </p>
          )}
        </div>

        {loading && (
          <div className="py-20 text-center" role="status">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
            <p className="mt-4 text-slate-500">Loading products...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-5 text-center text-red-600 sm:p-6" role="alert">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              className="mt-3 rounded-lg px-3 py-2 font-semibold underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Filters */}
            <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-bold">
                  <SlidersHorizontal size={20} className="text-blue-600" />
                  Filters & Sorting
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-semibold text-red-500 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-blue-600"
                  >
                    <X size={16} />
                    Clear filters
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                <div className="min-w-0">
                  <label htmlFor="category-filter" className="mb-2 block text-sm font-semibold text-slate-700">
                    Category
                  </label>

                  <select
                    id="category-filter"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="sort-filter" className="mb-2 block text-sm font-semibold text-slate-700">
                    Sort Products
                  </label>

                  <select
                    id="sort-filter"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="default">Recommended</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </div>

                <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                  <div className="mb-2 flex flex-wrap justify-between gap-2">
                    <label htmlFor="price-filter" className="text-sm font-semibold text-slate-700">
                      Maximum Price
                    </label>

                    <span className="text-sm font-bold text-blue-600">
                      {formatPrice(maxPrice)}
                    </span>
                  </div>

                  <input
                    id="price-filter"
                    type="range"
                    min="0"
                    max={maximumPrice}
                    step="1"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(Number(event.target.value))}
                    className="mt-2 w-full cursor-pointer accent-blue-600"
                  />

                  <div className="mt-1 flex justify-between text-xs text-slate-400">
                    <span>₹0</span>
                    <span>{formatPrice(maximumPrice)}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Results information */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500 sm:text-sm">
                Showing{' '}
                {filteredProducts.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}
                –{Math.min(currentPage * PAGE_SIZE, filteredProducts.length)} of{' '}
                {filteredProducts.length} products
              </p>

              <Link
                to="/wishlist"
                className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-red-500 hover:bg-red-50 hover:text-red-600"
              >
                <Heart size={18} />
                Wishlist ({wishlistIds.length})
              </Link>
            </div>

            {/* Empty state */}
            {paginatedProducts.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center sm:px-6 sm:py-16">
                <Search size={42} className="mx-auto text-slate-300" />
                <h2 className="mt-5 text-xl font-bold">No products found</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              /* Responsive product grid */
              <div className="grid grid-cols-2 gap-3 min-[480px]:gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
                {paginatedProducts.map((product) => {
                  const isWishlisted = wishlistIds.includes(product.id)

                  return (
                    <article
                      key={product.id}
                      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:shadow-xl sm:rounded-2xl sm:hover:-translate-y-1"
                    >
                      <div className="relative flex h-36 items-center justify-center bg-slate-100 p-3 min-[480px]:h-44 sm:h-52 sm:p-5 lg:h-56">
                    
                    <img src={product.thumbnail}
                          alt={product.title}
                          width={400}
                          height={300}
                          loading="lazy"
                          decoding="async"
                          onError={(event) => {
                            const image = event.currentTarget

                            if (!image.src.endsWith('/placeholder-product.svg')) {
                              image.src = '/placeholder-product.svg'
                            }
                          }}
                          className="h-full w-full object-contain"
                        />

                        <button
                          type="button"
                          onClick={() => handleToggleWishlist(product)}
                          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
                          aria-pressed={isWishlisted}
                          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
                        >
                          <Heart
                            size={19}
                            fill={isWishlisted ? 'currentColor' : 'none'}
                            className={isWishlisted ? 'text-red-500' : 'text-slate-500'}
                          />
                        </button>
                      </div>

                      <div className="flex flex-1 flex-col p-3 sm:p-4 lg:p-5">
                        <p className="text-[10px] font-semibold capitalize text-blue-600 sm:text-xs">
                          {product.category}
                        </p>

                        <Link
                          to={`/products/${product.id}`}
                          className="mt-2 line-clamp-2 min-h-10 text-sm font-semibold text-slate-900 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-12 sm:text-base"
                        >
                          {product.title}
                        </Link>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
                          <span className="text-base font-bold text-slate-900 sm:text-xl">
                            {formatPrice(product.price)}
                          </span>

                          <span className="text-xs font-medium text-amber-500 sm:text-sm">
                            ★ {product.rating.toFixed(1)}
                          </span>
                        </div>

                        <Link
                          to={`/products/${product.id}`}
                          className="mt-3 text-xs font-semibold text-blue-600 hover:underline sm:text-sm"
                        >
                          View Details →
                        </Link>

                        <p className="mt-2 text-[10px] text-slate-400 sm:text-xs">
                          {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                        </p>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          disabled={product.stock <= 0}
                          className="mt-auto flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-2 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 sm:mt-4 sm:min-h-11 sm:gap-2 sm:px-4 sm:text-sm"
                        >
                          <ShoppingCart size={16} />
                          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > PAGE_SIZE && (
              <nav aria-label="Product pagination" className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={currentPage === 1}
                  className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
                >
                  Previous
                </button>

                <span className="text-sm font-medium text-slate-600">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                  disabled={currentPage === totalPages}
                  className="min-h-10 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default ProductsPage
