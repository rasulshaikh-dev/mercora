
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'

function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  usePageMeta({
    title: 'Contact Us | Mercora',
    description:
      'Get in touch with Mercora. We would love to hear your questions, feedback, and suggestions.',
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Demo form: no message is sent to a server.
    setSubmitted(true)

    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 px-6 py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            <MessageCircle size={16} />
            We'd Love to Hear From You
          </span>

          <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-5 leading-8 text-blue-100 sm:text-lg">
            Have a question, suggestion, or feedback?
            Get in touch with us. We're happy to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">

          {/* Contact Information */}
          <div className="lg:col-span-1">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Contact Information
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Let's Talk
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Reach out to us through the contact details below.
              We welcome your questions and suggestions.
            </p>

            <div className="mt-8 space-y-6">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Email
                  </h3>

                  <a
                    href="mailto:support@mercora.com"
                    className="mt-1 text-sm text-slate-600 hover:text-blue-600"
                  >
                    support@mercora.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Phone size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Phone
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    Customer Support
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Location
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    India
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 rounded-2xl bg-blue-50 p-6">
              <h3 className="font-bold text-slate-900">
                Explore Mercora
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Discover products and enjoy a simple shopping experience.
              </p>

              <Link
                to="/products"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Shop Now
                <Send size={15} />
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">

            <h2 className="text-2xl font-bold text-slate-900">
              Send Us a Message
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fill out the form below with your details.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
              >
                Thank you for contacting Mercora! Your demo submission
                was received in this interface. No message was sent to a server.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
              >
                Send Message
                <Send size={17} />
              </button>

            </form>
          </div>

        </div>
      </section>

    </main>
  )
}

export default ContactPage
