
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'

import {
  registerSchema,
  type RegisterFormData,
} from '../features/auth/schemas/auth.schema'
import { saveUser, setUser } from '../features/auth/authSlice'
import { useAppDispatch } from '../hooks/redux'
import { usePageMeta } from '../hooks/usePageMeta'

function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  usePageMeta({
    title: 'Create Account | Mercora',
    description:
      'Create your Mercora demo account and start exploring products, saving favourites, and managing your shopping activity.',
  })

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data: RegisterFormData) => {
    const user = {
      name: data.name,
      email: data.email,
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
          <UserPlus size={38} className="mx-auto text-blue-600" />

          <h1 className="mt-3 text-3xl font-bold">
            Create Account
          </h1>

          <p className="mt-2 text-slate-500">
            Join Mercora and start shopping.
          </p>
        </div>

        <label className="mb-2 block text-sm font-semibold">
          Full Name
        </label>

        <input
          {...register('name')}
          placeholder="Enter your name"
          className={fieldClass}
        />

        {errors.name && (
          <p className="mt-1 text-sm text-red-500">
            {errors.name.message}
          </p>
        )}

        <label className="mb-2 mt-4 block text-sm font-semibold">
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
          placeholder="At least 8 characters"
          className={fieldClass}
        />

        {errors.password && (
          <p className="mt-1 text-sm text-red-500">
            {errors.password.message}
          </p>
        )}

        <label className="mb-2 mt-4 block text-sm font-semibold">
          Confirm Password
        </label>

        <input
          {...register('confirmPassword')}
          type="password"
          placeholder="Enter password again"
          className={fieldClass}
        />

        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-500">
            {errors.confirmPassword.message}
          </p>
        )}

        <button
          disabled={isSubmitting}
          className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          Create Account
        </button>

        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-blue-600"
          >
            Login
          </Link>
        </p>
      </form>
    </main>
  )
}

export default RegisterPage
