
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

import ProtectedRoute from './ProtectedRoute'
import cartReducer from '../../features/cart/cartSlice'
import wishlistReducer from '../../features/wishlist/wishlistSlice'
import authReducer from '../../features/auth/authSlice'
import reviewReducer from '../../features/reviews/reviewSlice'
import ordersReducer from '../../features/orders/ordersSlice'
import notificationsReducer from '../../features/notifications/notificationSlice'

function renderRoute(user: { name: string; email: string } | null) {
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
      auth: { user },
    },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/account']}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/account" element={<h1>Account Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('ProtectedRoute', () => {
  it('redirects unauthenticated users to login', () => {
    renderRoute(null)

    expect(screen.getByRole('heading', {
      name: 'Login Page',
    })).toBeInTheDocument()
  })

  it('allows authenticated users to access protected pages', () => {
    renderRoute({
      name: 'Test User',
      email: 'test@example.com',
    })

    expect(screen.getByRole('heading', {
      name: 'Account Page',
    })).toBeInTheDocument()
  })
})
