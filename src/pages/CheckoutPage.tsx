
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'
import { clearCart } from '../features/cart/cartSlice'
import { formatPrice } from '../utils/formatPrice'
import {
  checkoutSchema,
  type CheckoutFormData,
} from '../schemas/checkout.schema'
import { addOrder } from '../features/orders/ordersSlice'
import { addNotification } from '../features/notifications/notificationSlice'

const inputClass =
  'mt-2 w-full min-w-0 rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

const labelClass = 'block text-sm font-semibold text-slate-700'

function CheckoutPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const cartItems = useAppSelector((state) => state.cart.items)

  usePageMeta({
    title: 'Checkout | Mercora',
    description:
      'Complete your Mercora demo order. Review your products, enter your delivery details, and select a payment method.',
  })

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 10
  const total = subtotal + shipping

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'cod',
    },
  })

  const paymentMethod = watch('paymentMethod')

  const onSubmit = (data: CheckoutFormData) => {
    const orderNumber = `MER-${Date.now().toString().slice(-8)}`

    dispatch(
      addOrder({
        orderNumber,
        customerName: data.fullName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
        paymentMethod: data.paymentMethod,
        items: cartItems,
        subtotal,
        shipping,
        total,
        status: 'Confirmed',
        date: new Date().toISOString(),
      }),
    )

    dispatch(clearCart())

    dispatch(
      addNotification({
        id: crypto.randomUUID(),
        message: `Order ${orderNumber} placed successfully!`,
        type: 'success',
      }),
    )

    navigate(`/order-success/${orderNumber}`)
  }

  if (cartItems.length === 0) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-12 text-center">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Your cart is empty
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Add products before checkout.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore Products
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/cart"
          className="inline-flex text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Cart
        </Link>

        <div className="mb-7 mt-7 sm:mb-8 sm:mt-8">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Checkout
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Enter your details to complete your demo order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8"
        >
          <div className="min-w-0 space-y-5 sm:space-y-7 lg:col-span-2">
            {/* Customer Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold sm:text-xl">
                Customer Information
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:mt-6">
                <label className={labelClass}>
                  Full Name

                  <input
                    {...register('fullName')}
                    placeholder="Your full name"
                    autoComplete="name"
                    className={inputClass}
                    aria-invalid={!!errors.fullName}
                  />

                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.fullName.message}
                    </p>
                  )}
                </label>

                <label className={labelClass}>
                  Email Address

                  <input
                    {...register('email')}
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputClass}
                    aria-invalid={!!errors.email}
                  />

                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </label>

                <label className={`${labelClass} sm:col-span-2`}>
                  Mobile Number

                  <div className="mt-2 flex min-w-0">
                    <span className="flex shrink-0 items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 px-3 text-sm">
                      +91
                    </span>

                    <input
                      {...register('phone')}
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      autoComplete="tel-national"
                      className="w-full min-w-0 rounded-r-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      aria-invalid={!!errors.phone}
                    />
                  </div>

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </label>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold sm:text-xl">
                Shipping Address
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:grid-cols-2">
                <label className={`${labelClass} sm:col-span-2`}>
                  Full Address

                  <textarea
                    {...register('address')}
                    rows={3}
                    placeholder="House number, street, area, landmark"
                    autoComplete="street-address"
                    className={`${inputClass} resize-y`}
                    aria-invalid={!!errors.address}
                  />

                  {errors.address && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.address.message}
                    </p>
                  )}
                </label>

                <label className={labelClass}>
                  City

                  <input
                    {...register('city')}
                    placeholder="e.g. Pune"
                    autoComplete="address-level2"
                    className={inputClass}
                    aria-invalid={!!errors.city}
                  />

                  {errors.city && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.city.message}
                    </p>
                  )}
                </label>

                <label className={labelClass}>
                  State

                  <select
                    {...register('state')}
                    autoComplete="address-level1"
                    className={inputClass}
                    aria-invalid={!!errors.state}
                  >
                    <option value="">Select state</option>

                    {[
                      'Andhra Pradesh',
                      'Assam',
                      'Bihar',
                      'Chhattisgarh',
                      'Goa',
                      'Gujarat',
                      'Haryana',
                      'Himachal Pradesh',
                      'Jharkhand',
                      'Karnataka',
                      'Kerala',
                      'Madhya Pradesh',
                      'Maharashtra',
                      'Manipur',
                      'Meghalaya',
                      'Mizoram',
                      'Nagaland',
                      'Odisha',
                      'Punjab',
                      'Rajasthan',
                      'Sikkim',
                      'Tamil Nadu',
                      'Telangana',
                      'Tripura',
                      'Uttar Pradesh',
                      'Uttarakhand',
                      'West Bengal',
                      'Delhi',
                      'Jammu and Kashmir',
                      'Ladakh',
                    ].map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>

                  {errors.state && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.state.message}
                    </p>
                  )}
                </label>

                <label className={labelClass}>
                  PIN Code

                  <input
                    {...register('pincode')}
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="6-digit PIN code"
                    autoComplete="postal-code"
                    className={inputClass}
                    aria-invalid={!!errors.pincode}
                  />

                  {errors.pincode && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.pincode.message}
                    </p>
                  )}
                </label>
              </div>
            </section>

            {/* Payment Method */}
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="text-lg font-bold sm:text-xl">
                Payment Method
              </h2>

              <div className="mt-5 space-y-3">
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    paymentMethod === 'cod'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    {...register('paymentMethod')}
                    type="radio"
                    value="cod"
                    className="mt-1 shrink-0 accent-blue-600"
                  />

                  <span className="min-w-0">
                    <strong className="block text-sm sm:text-base">
                      Cash on Delivery
                    </strong>

                    <span className="mt-1 block text-xs text-slate-500 sm:text-sm">
                      Demo selection only
                    </span>
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    paymentMethod === 'card'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    {...register('paymentMethod')}
                    type="radio"
                    value="card"
                    className="mt-1 shrink-0 accent-blue-600"
                  />

                  <span className="min-w-0">
                    <strong className="block text-sm sm:text-base">
                      Credit / Debit Card
                    </strong>

                    <span className="mt-1 block text-xs text-slate-500 sm:text-sm">
                      Demo selection only; no card details required
                    </span>
                  </span>
                </label>
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <aside className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-6">
            <h2 className="text-lg font-bold sm:text-xl">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4 sm:mt-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex min-w-0 items-center gap-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      const image = event.currentTarget

                      if (!image.src.endsWith('/placeholder-product.svg')) {
                        image.src = '/placeholder-product.svg'
                      }
                    }}
                    className="h-14 w-14 shrink-0 rounded-lg bg-slate-100 object-contain p-1"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-medium">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="shrink-0 text-right text-xs font-semibold sm:text-sm">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}

              <div className="space-y-3 border-t border-slate-200 pt-4 text-sm">
                <div className="flex justify-between gap-3 text-slate-600">
                  <span>Subtotal</span>
                  <span className="shrink-0">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-slate-600">
                  <span>Shipping</span>
                  <span className="shrink-0">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>

                <div className="flex justify-between gap-3 border-t border-slate-200 pt-4 text-lg font-bold">
                  <span>Total</span>
                  <span className="shrink-0">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Place Demo Order
            </button>

            <p className="mt-4 text-center text-xs leading-relaxed text-slate-400">
              Demo only. No real payment will be processed.
            </p>
          </aside>
        </form>
      </div>
    </main>
  )
}

export default CheckoutPage
