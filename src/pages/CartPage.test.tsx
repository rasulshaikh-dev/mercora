
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import CartPage from './CartPage'
import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import authReducer from '../features/auth/authSlice'
import reviewReducer from '../features/reviews/reviewSlice'
import ordersReducer from '../features/orders/ordersSlice'
import notificationsReducer from '../features/notifications/notificationSlice'

function renderPage(items: {
  id: number
  title: string
  price: number
  quantity: number
  thumbnail: string
}[] = []) {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      auth: authReducer,
      reviews: reviewReducer,
      orders: ordersReducer,
      notifications: notificationsReducer,
    },
    preloadedState: {
      cart: { items },
    },
  })

  const result = render(
    <Provider store={store}>
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>
    </Provider>,
  )

  return { ...result, store }
}

const item = {
  id: 1,
  title: 'Wireless Headphones',
  price: 150,
  quantity: 2,
  thumbnail: 'https://example.com/headphones.jpg',
}

describe('CartPage', () => {
  it('shows the empty cart message', () => {
    renderPage()

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument()
  })

  it('displays cart products', () => {
    renderPage([item])

    expect(screen.getByText('Wireless Headphones')).toBeInTheDocument()
    expect(screen.getByText('2 items in your cart')).toBeInTheDocument()
  })

  it('increases item quantity', () => {
    const { store } = renderPage([item])

    fireEvent.click(screen.getByRole('button', {
      name: 'Increase quantity of Wireless Headphones',
    }))

    expect(store.getState().cart.items[0].quantity).toBe(3)
  })

  it('decreases item quantity', () => {
    const { store } = renderPage([item])

    fireEvent.click(screen.getByRole('button', {
      name: 'Decrease quantity of Wireless Headphones',
    }))

    expect(store.getState().cart.items[0].quantity).toBe(1)
  })

  it('removes an item from the cart', () => {
    const { store } = renderPage([item])

    fireEvent.click(screen.getByRole('button', {
      name: 'Remove Wireless Headphones from cart',
    }))

    expect(store.getState().cart.items).toHaveLength(0)
  })

  it('clears the entire cart', () => {
    const { store } = renderPage([item])

    fireEvent.click(screen.getByRole('button', {
      name: 'Clear entire cart',
    }))

    expect(store.getState().cart.items).toHaveLength(0)
  })

  it('shows the checkout link', () => {
    renderPage([item])

    expect(screen.getByRole('link', {
      name: 'Proceed to Checkout',
    })).toHaveAttribute('href', '/checkout')
  })
})
