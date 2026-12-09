
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Target,
  Heart,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'

function AboutPage() {
  usePageMeta({
    title: 'About Us | Mercora',
    description:
      'Learn more about Mercora, our shopping experience, and our commitment to making online shopping simple.',
  })

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <Sparkles size={16} />
            Discover Mercora
          </span>

          <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            About Us
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
            Discover more. Shop smarter. We aim to make your online shopping
            experience simple, convenient, and enjoyable.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Story
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Making Online Shopping Simpler
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Mercora is an e-commerce platform designed to bring products
              and a convenient shopping experience together in one place.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              From discovering products to managing your wishlist and
              shopping cart, Mercora brings essential shopping features
              together in a clean and easy-to-use interface.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our goal is to make every step of the shopping journey
              straightforward and enjoyable.
            </p>
          </div>

          <div className="flex min-h-80 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 p-10">
            <div className="text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-white shadow-lg">
                <ShoppingBag size={58} className="text-blue-600" />
              </div>

              <h3 className="mt-6 text-3xl font-extrabold text-slate-900">
                Mercora<span className="text-blue-600">.</span>
              </h3>

              <p className="mt-2 text-slate-600">
                Discover More. Shop Smarter.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              What Drives Us
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Our Mission & Vision
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              We focus on creating a shopping experience that puts
              simplicity and convenience first.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Target size={28} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                Our Mission
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                To provide a simple and accessible online shopping
                experience where customers can discover products,
                manage their shopping activities, and enjoy a
                convenient interface.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <Heart size={28} />
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                Our Vision
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                To create a user-friendly shopping platform that
                makes discovering and managing products easier
                through thoughtful design and useful features.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Why Mercora
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Designed Around Your Shopping Journey
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <ShoppingBag size={30} className="text-blue-600" />

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Easy Shopping
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Browse products through a simple and organized shopping
                interface.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <Heart size={30} className="text-blue-600" />

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Personal Wishlist
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Save your favourite products and revisit them whenever
                you want.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <ShieldCheck size={30} className="text-blue-600" />

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Convenient Experience
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Access useful shopping features through a responsive
                and easy-to-use interface.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-700 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Discover More?
          </h2>

          <p className="mt-4 leading-7 text-blue-100">
            Explore Mercora and discover a simple way to browse
            and manage your favourite products.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Start Shopping
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default AboutPage
