
import { beforeEach, describe, expect, it } from 'vitest'
import ordersReducer, { addOrder, type Order } from './ordersSlice'

const mockOrder: Order = {
  orderNumber: 'MERC-1001',
  customerName: 'Rahul Sharma',
  email: 'rahul@example.com',
  phone: '9876543210',
  address: '123 MG Road',
  city: 'Pune',
  state: 'Maharashtra',
  pincode: '411001',
  paymentMethod: 'cod',
  items: [
    {
      id: 1,
      title: 'Wireless Headphones',
      price: 1500,
      quantity: 2,
      thumbnail: 'https://example.com/headphones.jpg',
    },
  ],
  subtotal: 3000,
  shipping: 0,
  total: 3000,
  status: 'Confirmed',
  date: '2026-12-08',
}

describe('Orders Slice', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds a new order to an empty order list', () => {
    const state = ordersReducer(
      { items: [] },
      addOrder(mockOrder),
    )

    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toEqual(mockOrder)
  })

  it('adds a new order at the beginning of the list', () => {
    const secondOrder: Order = {
      ...mockOrder,
      orderNumber: 'MERC-1002',
    }

    const state = ordersReducer(
      { items: [mockOrder] },
      addOrder(secondOrder),
    )

    expect(state.items).toHaveLength(2)
    expect(state.items[0].orderNumber).toBe('MERC-1002')
    expect(state.items[1].orderNumber).toBe('MERC-1001')
  })

  it('persists a new order to localStorage', () => {
    ordersReducer({ items: [] }, addOrder(mockOrder))

    expect(
      JSON.parse(localStorage.getItem('mercora-orders') || '[]'),
    ).toEqual([mockOrder])
  })

  it('preserves order details when adding an order', () => {
    const state = ordersReducer(
      { items: [] },
      addOrder(mockOrder),
    )

    expect(state.items[0].customerName).toBe('Rahul Sharma')
    expect(state.items[0].paymentMethod).toBe('cod')
    expect(state.items[0].total).toBe(3000)
    expect(state.items[0].items[0].quantity).toBe(2)
  })

  it('supports card payment orders', () => {
    const cardOrder: Order = {
      ...mockOrder,
      orderNumber: 'MERC-1003',
      paymentMethod: 'card',
    }

    const state = ordersReducer(
      { items: [] },
      addOrder(cardOrder),
    )

    expect(state.items[0].paymentMethod).toBe('card')
  })

  it('does not modify the original order list', () => {
    const initialState = { items: [mockOrder] }

    ordersReducer(
      initialState,
      addOrder({ ...mockOrder, orderNumber: 'MERC-1004' }),
    )

    expect(initialState.items).toHaveLength(1)
    expect(initialState.items[0].orderNumber).toBe('MERC-1001')
  })
})
