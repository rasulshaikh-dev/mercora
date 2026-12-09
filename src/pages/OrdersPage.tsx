
import { Link } from 'react-router-dom'
import { Package, ShoppingBag } from 'lucide-react'

import { useAppSelector } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'
import { formatPrice } from '../utils/formatPrice'

function OrdersPage() {
  const orders = useAppSelector((state) => state.orders.items)

  usePageMeta({
    title: 'My Orders | Mercora',
    description:
      'View your previous Mercora orders, check order statuses, review purchased products, and track your order details.',
  })

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-7 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
            Your Purchases
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            View your previous orders and their details.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm sm:mt-10 sm:p-10">
            <ShoppingBag
              size={48}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-4 text-xl font-bold">
              No orders yet
            </h2>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Your completed orders will appear here.
            </p>

            <Link
              to="/products"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
            {orders.map((order) => (
              <article
                key={order.orderNumber}
                className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
              >
                <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 sm:text-sm">
                      Order Number
                    </p>

                    <h2 className="mt-1 break-all font-bold">
                      {order.orderNumber}
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(order.date).toLocaleString('en-IN')}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700 sm:text-sm">
                    <Package size={15} />
                    {order.status}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="mb-4 text-sm font-bold text-slate-700">
                    Ordered Products
                  </h3>

                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex min-w-0 items-center gap-3 sm:gap-4"
                      >
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          width={64}
                          height={64}
                          loading="lazy"
                          decoding="async"
                          onError={(event) => {
                            const image = event.currentTarget

                            if (!image.src.endsWith('/placeholder-product.svg')) {
                              image.src = '/placeholder-product.svg'
                            }
                          }}
                          className="h-14 w-14 shrink-0 rounded-lg bg-slate-100 object-contain p-1 sm:h-16 sm:w-16"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="break-words text-sm font-semibold sm:text-base">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="shrink-0 text-right text-xs font-semibold sm:text-sm">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 sm:gap-6">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Delivery Address
                    </p>

                    <p className="mt-1 break-words text-sm leading-relaxed text-slate-800">
                      {order.address}, {order.city}, {order.state} - {order.pincode}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Payment Method
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {order.paymentMethod === 'cod'
                        ? 'Cash on Delivery'
                        : 'Demo Card Payment'}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-sm font-bold sm:text-lg">
                    Order Total
                  </span>

                  <span className="shrink-0 text-base font-bold text-blue-600 sm:text-lg">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default OrdersPage
