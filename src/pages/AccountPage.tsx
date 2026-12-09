
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  LogOut,
  Package,
  ShoppingBag,
  UserRound,
} from 'lucide-react'

import { logout, removeSavedUser } from '../features/auth/authSlice'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'

function AccountPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const user = useAppSelector((state) => state.auth.user)

  usePageMeta({
    title: 'My Account | Mercora',
    description:
      'Manage your Mercora profile, view your shopping activity, check your orders, and continue exploring products.',
  })

  const handleLogout = () => {
    removeSavedUser()
    dispatch(logout())
    navigate('/login')
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
            My Mercora
          </p>

          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            My Account
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Manage your profile and shopping activity.
          </p>
        </div>

        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:mt-8 sm:p-8">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <UserRound size={30} />
            </div>

            <div className="min-w-0">
              <h2 className="break-words text-xl font-bold sm:text-2xl">
                {user?.name || 'Mercora User'}
              </h2>

              <p className="mt-1 break-all text-sm text-slate-500 sm:text-base">
                {user?.email}
              </p>

              <p className="mt-2 text-xs font-medium text-emerald-600">
                Account active
              </p>
            </div>
          </div>

          <div className="my-7 border-t border-slate-100" />

          <div>
            <h3 className="text-base font-bold sm:text-lg">
              Your Shopping Activity
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              <Link
                to="/orders"
                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-500 hover:bg-blue-50 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-white">
                    <Package size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900">
                      My Orders
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      View your purchases
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </Link>

              <Link
                to="/products"
                className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-500 hover:bg-blue-50 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition group-hover:bg-white">
                    <ShoppingBag size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900">
                      Continue Shopping
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Explore more products
                    </p>
                  </div>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </Link>
            </div>
          </div>

          <div className="mt-7 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-5 py-3 font-semibold text-red-600 transition hover:bg-red-50 sm:w-auto"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default AccountPage
