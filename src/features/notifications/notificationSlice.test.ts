
import { describe, it, expect } from 'vitest'
import notificationReducer, {
  addNotification,
  removeNotification,
  clearNotifications,
  type Notification,
} from './notificationSlice'

const mockNotification: Notification = {
  id: 'notification-1',
  message: 'Product added to cart successfully!',
  type: 'success',
}

describe('Notification Slice', () => {
  it('adds a notification to an empty list', () => {
    const state = notificationReducer(
      { items: [] },
      addNotification(mockNotification),
    )

    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toEqual(mockNotification)
  })

  it('adds multiple notifications', () => {
    const secondNotification: Notification = {
      id: 'notification-2',
      message: 'Something went wrong.',
      type: 'error',
    }

    const state = notificationReducer(
      { items: [mockNotification] },
      addNotification(secondNotification),
    )

    expect(state.items).toHaveLength(2)
    expect(state.items[1]).toEqual(secondNotification)
  })

  it('supports success, error, and info notification types', () => {
    const notifications: Notification[] = [
      mockNotification,
      { id: '2', message: 'Error occurred', type: 'error' },
      { id: '3', message: 'New update available', type: 'info' },
    ]

    const state = notificationReducer(
      { items: [] },
      addNotification(notifications[0]),
    )

    const nextState = notificationReducer(
      state,
      addNotification(notifications[1]),
    )

    const finalState = notificationReducer(
      nextState,
      addNotification(notifications[2]),
    )

    expect(finalState.items.map((item) => item.type)).toEqual([
      'success',
      'error',
      'info',
    ])
  })

  it('removes a notification by ID', () => {
    const secondNotification: Notification = {
      id: 'notification-2',
      message: 'Item added to wishlist',
      type: 'info',
    }

    const state = notificationReducer(
      { items: [mockNotification, secondNotification] },
      removeNotification('notification-1'),
    )

    expect(state.items).toEqual([secondNotification])
  })

  it('clears all notifications', () => {
    const state = notificationReducer(
      { items: [mockNotification] },
      clearNotifications(),
    )

    expect(state.items).toEqual([])
  })

  it('keeps notifications unchanged when removing an unknown ID', () => {
    const state = notificationReducer(
      { items: [mockNotification] },
      removeNotification('unknown-id'),
    )

    expect(state.items).toEqual([mockNotification])
  })
})
