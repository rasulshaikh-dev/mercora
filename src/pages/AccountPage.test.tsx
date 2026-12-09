
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

import AccountPage from './AccountPage'
import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import authReducer from '../features/auth/authSlice'
import reviewReducer from '../features/reviews/reviewSlice'
import ordersReducer from '../features/orders/ordersSlice'
import notificationsReducer from '../features/notifications/notificationSlice'

vi.mock('../features/auth/authSlice', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../features/auth/authSlice')>()

  return {
    ...actual,
    removeSavedUser: vi.fn(),
  }
})

import { removeSavedUser } from '../features/auth/authSlice'

function renderPage() {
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
      auth: {
        user: {
          name: 'Test User',
          email: 'test@example.com',
        },
      },
    },
  })

  const result = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/account']}>
        <Routes>
          <Route path="/account" element={<AccountPage />} />
          <Route path="/login" element={<h1>Login Page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )

  return { ...result, store }
}

describe('AccountPage', () => {
  it('displays the account heading', () => {
    renderPage()

    expect(screen.getByRole('heading', {
      name: 'My Account',
    })).toBeInTheDocument()
  })

  it('displays the user name and email', () => {
    renderPage()

    expect(screen.getByText('Test User')).toBeInTheDocument()
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
  })

  it('displays account active status', () => {
    renderPage()

    expect(screen.getByText('Account active')).toBeInTheDocument()
  })

  it('links to the orders page', () => {
    renderPage()

    expect(screen.getByRole('link', {
      name: /my orders/i,
    })).toHaveAttribute('href', '/orders')
  })

  it('links to the products page', () => {
    renderPage()

    expect(screen.getByRole('link', {
      name: /continue shopping/i,
    })).toHaveAttribute('href', '/products')
  })

  it('logs out and redirects to login', () => {
    const { store } = renderPage()

    fireEvent.click(screen.getByRole('button', {
      name: 'Logout',
    }))

    expect(removeSavedUser).toHaveBeenCalled()
    expect(store.getState().auth.user).toBeNull()
    expect(screen.getByRole('heading', {
      name: 'Login Page',
    })).toBeInTheDocument()
  })
})
