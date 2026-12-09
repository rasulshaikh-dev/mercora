
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ContactPage from './ContactPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <ContactPage />
    </MemoryRouter>,
  )
}

describe('ContactPage', () => {
  it('renders the Contact Us heading', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: 'Contact Us' })).toBeInTheDocument()
  })

  it('displays the support email address', () => {
    renderPage()
    expect(screen.getByText('support@mercora.com')).toBeInTheDocument()
  })

  it('renders all contact form fields', () => {
    renderPage()
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/subject/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
  })

  it('marks contact form fields as required', () => {
    renderPage()
    expect(screen.getByLabelText(/name/i)).toBeRequired()
    expect(screen.getByLabelText(/email/i)).toBeRequired()
    expect(screen.getByLabelText(/subject/i)).toBeRequired()
    expect(screen.getByLabelText(/message/i)).toBeRequired()
  })

  it('shows a confirmation after submitting the form', () => {
    renderPage()

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'Test User' },
    })
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByLabelText(/subject/i), {
      target: { value: 'Order enquiry' },
    })
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'I need help with an order.' },
    })

    fireEvent.click(screen.getByRole('button', { name: /send message/i }))

    expect(screen.getByText(/thank you/i)).toBeInTheDocument()
  })

  it('provides a link to the products page', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /shop now/i })).toHaveAttribute(
      'href',
      '/products',
    )
  })
})
