
import { Link, useParams, Navigate } from 'react-router-dom'
import {
  CheckCircle2,
  Package,
  ShoppingBag,
} from 'lucide-react'

import { useAppSelector } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'
import { formatPrice } from '../utils/formatPrice'

function OrderSuccessPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>()

  const order = useAppSelector((state) =>
    state.orders.items.find(
      (item) => item.orderNumber === orderNumber,
    ),
  )

  usePageMeta({
    title: 'Order Confirmed | Mercora',
    description:
      'Your Mercora demo order has been confirmed. Review your order number, total, and order details.',
  })

  if (!order) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 sm:py-12">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-8 md:p-12">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 sm:h-24 sm:w-24">
          <CheckCircle2
            size={60}
            className="text-green-500 sm:h-[76px] sm:w-[76px]"
          />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-green-600 sm:text-sm">
          Order Confirmed
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
          Thank you, {order.customerName}. Your demo order has been received.
        </p>

        <div className="mt-7 rounded-xl bg-slate-50 p-4 text-left sm:mt-8 sm:p-5">
          <div className="flex items-center gap-3">
            <Package className="shrink-0 text-blue-600" size={22} />

            <h2 className="font-semibold">
              Order Details
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-start justify-between gap-3 text-sm">
              <span className="shrink-0 text-slate-500">
                Order Number
              </span>

              <span className="break-all text-right font-semibold">
                {order.orderNumber}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-500">
                Order Total
              </span>

              <span className="shrink-0 font-bold">
                {formatPrice(order.total)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-500">
                Order Status
              </span>

              <span className="text-right font-semibold text-green-600">
                Confirmed (Demo)
              </span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-400">
          This is a portfolio demonstration. No real order or payment has been created.
        </p>

        <Link
          to="/products"
          className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:mt-8"
        >
          <ShoppingBag size={18} />
          Continue Shopping
        </Link>

        <Link
          to="/orders"
          className="mt-4 inline-flex text-sm font-semibold text-blue-600 hover:underline"
        >
          View My Orders
        </Link>
      </div>
    </main>
  )
}

export default OrderSuccessPage
