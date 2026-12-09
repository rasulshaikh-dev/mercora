
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Heart,
  ShoppingCart,
  Trash2,
} from 'lucide-react'

import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'
import { toggleWishlist } from '../features/wishlist/wishlistSlice'
import { addToCart } from '../features/cart/cartSlice'
import { getProducts } from '../features/products/services/product.service'
import type { Product } from '../features/products/types/product.types'
import { formatPrice } from '../utils/formatPrice'

function WishlistPage() {
  const dispatch = useAppDispatch()

  const wishlistIds = useAppSelector((state) => state.wishlist.items)

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  usePageMeta({
    title: 'My Wishlist | Mercora',
    description:
      'View your favourite products saved on Mercora. Explore your wishlist, add products to your cart, and shop your favourites.',
  })

  useEffect(() => {
    let active = true

    const fetchProducts = async () => {
      try {
        const data = await getProducts()

        if (active) {
          setProducts(data.products)
        }
      } catch {
        if (active) {
          setError('Unable to load wishlist products. Please try again.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void fetchProducts()

    return () => {
      active = false
    }
  }, [])

  const wishlistProducts = products.filter((product) =>
    wishlistIds.includes(product.id),
  )

  const handleAddToCart = (product: Product) => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity: 1,
        thumbnail: product.thumbnail,
      }),
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-7 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/products"
          className="inline-flex text-sm font-medium text-blue-600 hover:underline"
        >
          ← Continue Shopping
        </Link>

        <div className="mb-7 mt-7 sm:mb-8 sm:mt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
            Your Favourites
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            My Wishlist
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            {wishlistIds.length} saved{' '}
            {wishlistIds.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 text-center">
            <div
              className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600"
              role="status"
              aria-label="Loading wishlist"
            />

            <p className="mt-4 text-sm text-slate-500">
              Loading your wishlist...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="mt-8 rounded-xl border border-red-100 bg-red-50 p-5 text-center text-sm text-red-600 sm:p-6"
          >
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && wishlistProducts.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm sm:mt-10 sm:p-10">
            <Heart
              size={48}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-4 text-xl font-bold">
              Your wishlist is empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 sm:text-base">
              Save products you love and find them here later.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </div>
        )}

        {/* Wishlist Products */}
        {!loading && !error && wishlistProducts.length > 0 && (
          <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {wishlistProducts.map((product) => (
              <article
                key={product.id}
                className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-48 items-center justify-center bg-slate-100 p-5 sm:h-52 lg:h-56">
                  <img
                    src={product.thumbnail}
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
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-xs font-medium capitalize text-blue-600">
                    {product.category}
                  </p>

                  <h2 className="mt-2 min-h-12 break-words font-semibold text-slate-900">
                    {product.title}
                  </h2>

                  <p className="mt-3 text-xl font-bold text-slate-900">
                    {formatPrice(product.price)}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock <= 0}
                    className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    <ShoppingCart size={18} />
                    {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>

                  <button
                    type="button"
                    onClick={() => dispatch(toggleWishlist(product.id))}
                    aria-label={`Remove ${product.title} from wishlist`}
                    className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                    Remove from Wishlist
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default WishlistPage
