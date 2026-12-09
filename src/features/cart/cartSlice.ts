
import { current, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { readStorage, writeStorage } from '../../utils/storage'

export interface CartItem {
  id: number
  title: string
  price: number
  quantity: number
  thumbnail: string
}

interface CartState {
  items: CartItem[]
}

const STORAGE_KEY = 'mercora-cart'

const isValidCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false

  const item = value as Record<string, unknown>

  return (
    typeof item.id === 'number' &&
    typeof item.title === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    typeof item.thumbnail === 'string'
  )
}

const loadCart = (): CartItem[] => {
  const saved = readStorage<unknown>(STORAGE_KEY, [])
  return Array.isArray(saved) ? saved.filter(isValidCartItem) : []
}

const initialState: CartState = { items: loadCart() }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      )

      if (existing) {
        existing.quantity += action.payload.quantity
      } else {
        state.items.push(action.payload)
      }

      writeStorage(STORAGE_KEY, current(state.items))
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>,
    ) => {
      const item = state.items.find(
        (item) => item.id === action.payload.id,
      )

      if (
        item &&
        Number.isInteger(action.payload.quantity) &&
        action.payload.quantity > 0
      ) {
        item.quantity = action.payload.quantity
        writeStorage(STORAGE_KEY, current(state.items))
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      const updatedItems = state.items.filter(
        (item) => item.id !== action.payload,
      )

      state.items = updatedItems
      writeStorage(STORAGE_KEY, updatedItems)
    },

    clearCart: (state) => {
      state.items = []
      writeStorage(STORAGE_KEY, [])
    },
  },
})

export default cartSlice.reducer

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions
