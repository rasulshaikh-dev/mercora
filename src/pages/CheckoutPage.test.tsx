
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import { store } from '../app/store'
import { addToCart, clearCart } from '../features/cart/cartSlice'
import CheckoutPage from './CheckoutPage'

function renderCheckout() {
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/checkout']}>
        <Routes>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/order-success/:orderNumber"
            element={<p>Order success page</p>}
          />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

function addTestProduct() {
  store.dispatch(
    addToCart({
      id: 1,
      title: 'Test Product',
      price: 50,
      quantity: 2,
      thumbnail: 'https://example.com/product.jpg',
    }),
  )
}

function fillCheckoutForm() {
  fireEvent.change(screen.getByLabelText(/Full Name/i), {
    target: { value: 'Test Customer' },
  })

  fireEvent.change(screen.getByLabelText(/Email Address/i), {
    target: { value: 'test@example.com' },
  })

  fireEvent.change(screen.getByLabelText(/Mobile Number/i), {
    target: { value: '9876543210' },
  })

  fireEvent.change(screen.getByLabelText(/Full Address/i), {
    target: { value: '123 Main Street, Pune' },
  })

  fireEvent.change(screen.getByLabelText('City'), {
    target: { value: 'Pune' },
  })

  fireEvent.change(screen.getByLabelText('State'), {
    target: { value: 'Maharashtra' },
  })

  fireEvent.change(screen.getByLabelText(/PIN Code/i), {
    target: { value: '411001' },
  })
}

afterEach(() => {
  cleanup()
  store.dispatch(clearCart())
  vi.restoreAllMocks()
})

describe('CheckoutPage', () => {
  it('shows an empty cart message when there are no products', () => {
    renderCheckout()

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Explore Products' }),
    ).toBeInTheDocument()
  })

  it('displays checkout form and order summary', () => {
    addTestProduct()
    renderCheckout()

    expect(screen.getByRole('heading', { name: 'Checkout' })).toBeInTheDocument()
    expect(screen.getByText('Customer Information')).toBeInTheDocument()
    expect(screen.getByText('Shipping Address')).toBeInTheDocument()
    expect(screen.getByText('Payment Method')).toBeInTheDocument()
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Place Demo Order' }),
    ).toBeInTheDocument()
  })

  it('shows validation errors when submitting an empty form', async () => {
    addTestProduct()
    renderCheckout()

    fireEvent.click(screen.getByRole('button', { name: 'Place Demo Order' }))

    expect(
      await screen.findByText('Enter your full name'),
    ).toBeInTheDocument()

    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument()
    expect(
      screen.getByText('Enter a valid 10-digit Indian mobile number'),
    ).toBeInTheDocument()
  })

  it('places an order successfully with valid details', async () => {
    addTestProduct()
    renderCheckout()

    fillCheckoutForm()

    fireEvent.click(screen.getByRole('button', { name: 'Place Demo Order' }))

    await waitFor(() => {
      expect(screen.getByText('Order success page')).toBeInTheDocument()
    })

    expect(store.getState().cart.items).toHaveLength(0)
    expect(store.getState().orders.items).toHaveLength(1)

    expect(store.getState().orders.items[0]).toMatchObject({
      customerName: 'Test Customer',
      email: 'test@example.com',
      phone: '9876543210',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
      paymentMethod: 'cod',
      total: 100,
    })
  })

  it('allows selecting card payment', () => {
    addTestProduct()
    renderCheckout()

    const cardOption = screen.getByRole('radio', { name: /Credit \/ Debit Card/i })

    fireEvent.click(cardOption)

    expect(cardOption).toBeChecked()
  })
})
