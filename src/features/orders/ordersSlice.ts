
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { readStorage, writeStorage } from '../../utils/storage'

export interface Order {
  orderNumber: string
  customerName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  paymentMethod: 'cod' | 'card'
  items: {
    id: number
    title: string
    price: number
    quantity: number
    thumbnail: string
  }[]
  subtotal: number
  shipping: number
  total: number
  status: 'Confirmed'
  date: string
}

interface OrdersState {
  items: Order[]
}

const STORAGE_KEY = 'mercora-orders'

const isValidOrder = (value: unknown): value is Order => {
  if (typeof value !== 'object' || value === null) return false

  const order = value as Record<string, unknown>

  return (
    typeof order.orderNumber === 'string' &&
    typeof order.customerName === 'string' &&
    typeof order.email === 'string' &&
    typeof order.phone === 'string' &&
    typeof order.address === 'string' &&
    typeof order.city === 'string' &&
    typeof order.state === 'string' &&
    typeof order.pincode === 'string' &&
    (order.paymentMethod === 'cod' || order.paymentMethod === 'card') &&
    Array.isArray(order.items) &&
    typeof order.subtotal === 'number' &&
    typeof order.shipping === 'number' &&
    typeof order.total === 'number' &&
    order.status === 'Confirmed' &&
    typeof order.date === 'string'
  )
}

const loadOrders = (): Order[] => {
  const saved = readStorage<unknown>(STORAGE_KEY, [])
  return Array.isArray(saved) ? saved.filter(isValidOrder) : []
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { items: loadOrders() } as OrdersState,
  reducers: {
    addOrder: (state, action: PayloadAction<Order>) => {
      state.items.unshift(action.payload)
      writeStorage(STORAGE_KEY, state.items)
    },
  },
})

export const { addOrder } = ordersSlice.actions
export default ordersSlice.reducer
