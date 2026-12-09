import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

function HomePage() {
      usePageMeta({
      title: 'Mercora | Discover More. Shop Smarter.',
      description:
        'Explore products you will love, discover new favourites, and enjoy a smarter online shopping experience with Mercora.',
})
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Welcome to Mercora
        </p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Discover More.
          <br />
          <span className="text-blue-500">Shop Smarter.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-slate-400">
          Explore products you'll love, discover new favourites, and enjoy
          a smarter shopping experience.
        </p>

        <Link
          to="/products"
          className="mt-8 rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700"
        >
          Explore Products
        </Link>
      </section>
    </main>
  )
}

export default HomePage