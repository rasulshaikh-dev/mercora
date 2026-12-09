
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Heart,
  ShoppingCart,
  ArrowLeft,
  Star,
  Minus,
  Plus,
} from 'lucide-react'

import { getProductById } from '../features/products/services/product.service'
import type { Product } from '../features/products/types/product.types'
import { addToCart } from '../features/cart/cartSlice'
import { toggleWishlist } from '../features/wishlist/wishlistSlice'
import { addNotification } from '../features/notifications/notificationSlice'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { formatPrice } from '../utils/formatPrice'
import ReviewForm from '../features/reviews/components/ReviewForm'
import ReviewList from '../features/reviews/components/ReviewList'
import { usePageMeta } from '../hooks/usePageMeta'

function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()

  const wishlistIds = useAppSelector((state) => state.wishlist.items)
  const allReviews = useAppSelector((state) => state.reviews)

  const reviews = useMemo(
    () => allReviews.filter((review) => review.productId === Number(id)),
    [allReviews, id],
  )

  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true

    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError('')
        setProduct(null)
        setSelectedImage('')
        setQuantity(1)

        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
          throw new Error('Invalid product ID')
        }

        const data = await getProductById(Number(id))

        if (active) {
          setProduct(data)
          setSelectedImage(data.thumbnail)
          setQuantity(1)
        }
      } catch {
        if (active) {
          setError('Product not found or unable to load. Please try again.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void fetchProduct()

    return () => {
      active = false
    }
  }, [id, retry])

  usePageMeta({
    title: product
      ? `${product.title} | Mercora`
      : 'Product Details | Mercora',
    description: product
      ? product.description
      : 'Explore product details, prices and customer reviews at Mercora.',
  })

  const isWishlisted = product ? wishlistIds.includes(product.id) : false

  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0

  const notify = (message: string) => {
    dispatch(
      addNotification({
        id: crypto.randomUUID(),
        message,
        type: 'success',
      }),
    )
  }

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        quantity,
        thumbnail: product.thumbnail,
      }),
    )

    notify(`${product.title} added to cart successfully!`)
  }

  const handleToggleWishlist = () => {
    if (!product) return

    dispatch(toggleWishlist(product.id))

    notify(
      isWishlisted
        ? `${product.title} removed from wishlist.`
        : `${product.title} added to wishlist!`,
    )
  }

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="text-center" role="status">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="mt-4 text-sm text-slate-500">
            Loading product...
          </p>
        </div>
      </main>
    )
  }

  if (error || !product) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Product unavailable
        </h1>

        <p
          className="mt-3 max-w-md text-sm text-slate-500"
          role="alert"
        >
          {error || 'This product could not be found.'}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setRetry((value) => value + 1)}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Retry
          </button>

          <Link
            to="/products"
            className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Back to Products
          </Link>
        </div>
      </main>
    )
  }

  const images = [
    ...new Set([product.thumbnail, ...product.images].filter(Boolean)),
  ]

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 px-3 py-6 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        {/* Product information */}
        <div className="mt-6 grid min-w-0 gap-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:mt-8 sm:gap-8 sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-10">
          {/* Product gallery */}
          <section className="min-w-0">
            <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-4 min-[480px]:h-80 sm:h-96 sm:rounded-2xl sm:p-6">
              <img
                src={selectedImage || product.thumbnail}
                alt={product.title}
                width={400}
                height={400}
                decoding="async"
                onError={(event) => {
                  const image = event.currentTarget

                  if (!image.src.endsWith('/placeholder-product.svg')) {
                    image.src = '/placeholder-product.svg'
                  }
                }}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 sm:gap-3">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={selectedImage === image}
                  className={`h-16 w-16 shrink-0 rounded-lg border-2 bg-slate-100 p-2 transition sm:h-20 sm:w-20 sm:rounded-xl ${
                    selectedImage === image
                      ? 'border-blue-600'
                      : 'border-transparent hover:border-slate-300'
                  } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
                >
                  <img
                    src={image}
                    alt=""
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      const imageElement = event.currentTarget

                      if (!imageElement.src.endsWith('/placeholder-product.svg')) {
                        imageElement.src = '/placeholder-product.svg'
                      }
                    }}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </section>

          {/* Product details */}
          <section className="flex min-w-0 flex-col justify-center">
            <p className="text-xs font-semibold capitalize text-blue-600 sm:text-sm">
              {product.category}
            </p>

            <h1 className="mt-2 break-words text-2xl font-bold leading-tight sm:mt-3 sm:text-3xl lg:text-4xl">
              {product.title}
            </h1>

            {product.brand && (
              <p className="mt-3 text-sm text-slate-500 sm:text-base">
                Brand:{' '}
                <span className="font-semibold text-slate-800">
                  {product.brand}
                </span>
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-amber-500">
              <Star size={19} fill="currentColor" />
              <span className="font-semibold">
                {reviews.length
                  ? averageRating.toFixed(1)
                  : product.rating.toFixed(1)}
              </span>
              <span className="text-xs text-slate-400 sm:text-sm">
                {reviews.length
                  ? `(${reviews.length} customer reviews)`
                  : 'Product rating from API'}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6">
              <span className="text-2xl font-bold sm:text-3xl">
                {formatPrice(product.price)}
              </span>

              {product.discountPercentage > 0 && (
                <>
                  <span className="text-sm text-slate-400 line-through">
                    {formatPrice(
                      product.price /
                        (1 - product.discountPercentage / 100),
                    )}
                  </span>

                  <span className="rounded-lg bg-green-50 px-2 py-1 text-xs font-semibold text-green-700 sm:text-sm">
                    {product.discountPercentage.toFixed(0)}% off
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base">
              {product.description}
            </p>

            <p
              className={`mt-4 text-sm font-semibold ${
                product.stock > 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {product.stock > 0
                ? `${product.stock} items available`
                : 'Currently out of stock'}
            </p>

            {/* Quantity selector */}
            <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">
              <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((value) => Math.max(1, value - 1))
                  }
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="rounded p-1 text-slate-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-30"
                >
                  <Minus size={18} />
                </button>

                <span
                  className="min-w-6 text-center font-semibold"
                  aria-live="polite"
                >
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((value) => Math.min(product.stock, value + 1))
                  }
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                  className="rounded p-1 text-slate-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-30"
                >
                  <Plus size={18} />
                </button>
              </div>

              <span className="text-sm text-slate-500">Quantity</span>
            </div>

            {/* Action buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-7">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300 sm:text-base"
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-pressed={isWishlisted}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-base"
              >
                <Heart
                  size={19}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  className={isWishlisted ? 'text-red-500' : 'text-slate-600'}
                />
                {isWishlisted ? 'Saved' : 'Wishlist'}
              </button>
            </div>
          </section>
        </div>

        {/* Customer reviews */}
        <section className="mt-8 space-y-6 sm:mt-10 sm:space-y-8">
          <ReviewForm productId={product.id} />
          <ReviewList productId={product.id} />
        </section>
      </div>
    </main>
  )
}

export default ProductDetailsPage
