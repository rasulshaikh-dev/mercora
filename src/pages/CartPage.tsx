
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react'

import {
  clearCart,
  removeFromCart,
  updateQuantity,
} from '../features/cart/cartSlice'

import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'
import { formatPrice } from '../utils/formatPrice'

function CartPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)

  usePageMeta({
    title: 'Shopping Cart | Mercora',
    description:
      'Review your shopping cart at Mercora. Manage product quantities, check your order total, and continue to checkout.',
  })

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 10
  const total = subtotal + shipping

  const handleIncrease = (id: number, quantity: number) => {
    dispatch(updateQuantity({ id, quantity: quantity + 1 }))
  }

  const handleDecrease = (id: number, quantity: number) => {
    if (quantity > 1) {
      dispatch(updateQuantity({ id, quantity: quantity - 1 }))
    } else {
      dispatch(removeFromCart(id))
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </Link>

        <div className="mb-7 mt-7 sm:mb-8 sm:mt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
            Your Shopping Bag
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            Shopping Cart
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm sm:px-6 sm:py-20">
            <ShoppingBag
              size={52}
              className="mx-auto text-slate-300 sm:h-14 sm:w-14"
            />

            <h2 className="mt-6 text-xl font-bold sm:text-2xl">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 sm:text-base">
              Looks like you haven't added anything to your cart yet.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 sm:mt-8 sm:px-8"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
            <section className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-2">
              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5"
                >
                  <div className="flex h-36 w-full shrink-0 items-center justify-center rounded-xl bg-slate-100 p-3 sm:h-28 sm:w-28 md:h-32 md:w-32">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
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
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="min-w-0">
                      <h2 className="break-words font-semibold text-slate-900">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-lg font-bold text-blue-600">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-5">
                      <div className="flex shrink-0 items-center gap-3 rounded-lg border border-slate-200 px-2 py-2 sm:px-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleDecrease(item.id, item.quantity)
                          }
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-5 text-center font-semibold tabular-nums">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            handleIncrease(item.id, item.quantity)
                          }
                          aria-label={`Increase quantity of ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-bold">
                          {formatPrice(item.price * item.quantity)}
                        </p>

                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item.id))}
                          aria-label={`Remove ${item.title} from cart`}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-red-500 transition hover:text-red-700"
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              <button
                type="button"
                onClick={() => dispatch(clearCart())}
                className="py-2 text-sm font-semibold text-red-500 transition hover:text-red-700"
              >
                Clear entire cart
              </button>
            </section>

            <aside className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-bold">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between gap-3 text-slate-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="shrink-0 font-medium">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-slate-600">
                  <span>Shipping</span>
                  <span className="shrink-0 font-medium">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>

                {subtotal > 0 && subtotal < 100 && (
                  <p className="rounded-lg bg-blue-50 p-3 text-xs leading-relaxed text-blue-700">
                    Add {formatPrice(100 - subtotal)} more for free shipping.
                  </p>
                )}

                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between gap-3 text-lg font-bold">
                    <span>Total</span>
                    <span className="shrink-0">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-7 flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-4 text-center font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Proceed to Checkout
              </Link>

              <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">
                Demo checkout. No real payment will be processed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default CartPage
