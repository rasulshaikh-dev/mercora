
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'

import NotificationContainer from './NotificationContainer'
import cartReducer from '../../features/cart/cartSlice'
import wishlistReducer from '../../features/wishlist/wishlistSlice'
import authReducer from '../../features/auth/authSlice'
import reviewReducer from '../../features/reviews/reviewSlice'
import ordersReducer from '../../features/orders/ordersSlice'
import notificationsReducer from '../../features/notifications/notificationSlice'

function renderNotifications(items: {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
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
      notifications: { items },
    },
  })

  const result = render(
    <Provider store={store}>
      <NotificationContainer />
    </Provider>,
  )

  return { ...result, store }
}

describe('NotificationContainer', () => {
  it('renders a notification message', () => {
    renderNotifications([
      {
        id: '1',
        message: 'Product added successfully!',
        type: 'success',
      },
    ])

    expect(screen.getByText('Product added successfully!')).toBeInTheDocument()
  })

  it('renders multiple notifications', () => {
    renderNotifications([
      { id: '1', message: 'Success message', type: 'success' },
      { id: '2', message: 'Information message', type: 'info' },
    ])

    expect(screen.getByText('Success message')).toBeInTheDocument()
    expect(screen.getByText('Information message')).toBeInTheDocument()
  })

  it('dismisses a notification when its button is clicked', () => {
    const { store } = renderNotifications([
      {
        id: '1',
        message: 'Dismiss this message',
        type: 'success',
      },
    ])

    fireEvent.click(screen.getByRole('button', {
      name: 'Dismiss notification',
    }))

    expect(store.getState().notifications.items).toHaveLength(0)
    expect(screen.queryByText('Dismiss this message')).not.toBeInTheDocument()
  })

  it('renders nothing when there are no notifications', () => {
    const { container } = renderNotifications()

    expect(container.querySelector('[role="status"]')).not.toBeInTheDocument()
  })
})
