
import { describe, it, expect, beforeEach, vi } from 'vitest'

import cartReducer, {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  type CartItem,
} from './cartSlice'

const mockItem: CartItem = {
  id: 1,
  title: 'Wireless Headphones',
  price: 1500,
  quantity: 1,
  thumbnail: 'https://example.com/headphones.jpg',
}

describe('Cart Slice', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('adds a product to an empty cart', () => {
    const state = cartReducer(
      { items: [] },
      addToCart(mockItem),
    )

    expect(state.items).toHaveLength(1)
    expect(state.items[0]).toEqual(mockItem)
  })

  it('increases quantity when adding an existing product', () => {
    const initialState = { items: [mockItem] }

    const state = cartReducer(
      initialState,
      addToCart({ ...mockItem, quantity: 2 }),
    )

    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(3)
  })

  it('updates product quantity', () => {
    const state = cartReducer(
      { items: [mockItem] },
      updateQuantity({ id: 1, quantity: 5 }),
    )

    expect(state.items[0].quantity).toBe(5)
  })

  it('does not update quantity to an invalid value', () => {
    const state = cartReducer(
      { items: [mockItem] },
      updateQuantity({ id: 1, quantity: 0 }),
    )

    expect(state.items[0].quantity).toBe(1)
  })

  it('removes a product from the cart', () => {
    const state = cartReducer(
      { items: [mockItem] },
      removeFromCart(1),
    )

    expect(state.items).toHaveLength(0)
  })

  it('clears all products from the cart', () => {
    const secondItem: CartItem = {
      ...mockItem,
      id: 2,
      title: 'Smart Watch',
    }

    const state = cartReducer(
      { items: [mockItem, secondItem] },
      clearCart(),
    )

    expect(state.items).toHaveLength(0)
  })
})
