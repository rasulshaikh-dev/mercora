
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn } from 'lucide-react'

import {
  loginSchema,
  type LoginFormData,
} from '../features/auth/schemas/auth.schema'
import {
  getSavedUser,
  saveUser,
  setUser,
} from '../features/auth/authSlice'
import { useAppDispatch } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'

function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  usePageMeta({
    title: 'Login | Mercora',
    description:
      'Login to your Mercora account to access your profile, manage your wishlist, and view your shopping activity.',
  })

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginFormData) => {
    const savedUser = getSavedUser()

    if (
      !savedUser ||
      savedUser.email.toLowerCase() !== data.email.toLowerCase()
    ) {
      setError('root', {
        message:
          'No demo account found with this email. Please register first.',
      })
      return
    }

    const user = {
      name: savedUser.name,
      email: savedUser.email,
    }

    saveUser(user)
    dispatch(setUser(user))
    navigate('/account')
  }

  const fieldClass =
    'w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500'

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-4 py-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <div className="mb-6 text-center">
          <LogIn size={38} className="mx-auto text-blue-600" />

          <h1 className="mt-3 text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="mt-2 text-slate-500">
            Login to your Mercora account.
          </p>
        </div>

        <label className="mb-2 block text-sm font-semibold">
          Email Address
        </label>

        <input
          {...register('email')}
          type="email"
          placeholder="you@example.com"
          className={fieldClass}
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}

        <label className="mb-2 mt-4 block text-sm font-semibold">
          Password
        </label>

        <input
          {...register('password')}
          type="password"
          placeholder="Enter your password"
          className={fieldClass}
        />

        {errors.password && (
          <p className="mt-1 text-sm text-red-500">
            {errors.password.message}
          </p>
        )}

        {errors.root && (
          <p className="mt-4 text-sm text-red-500">
            {errors.root.message}
          </p>
        )}

        <button
          disabled={isSubmitting}
          className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          Login
        </button>

        <p className="mt-5 text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-blue-600"
          >
            Register
          </Link>
        </p>
      </form>
    </main>
  )
}

export default LoginPage
