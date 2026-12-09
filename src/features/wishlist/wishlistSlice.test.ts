
import { beforeEach, describe, expect, it, vi } from 'vitest'
import wishlistReducer, { toggleWishlist } from './wishlistSlice'

describe('Wishlist Slice', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('adds a product to an empty wishlist', () => {
    const state = wishlistReducer({ items: [] }, toggleWishlist(1))

    expect(state.items).toEqual([1])
  })

  it('adds another product to the wishlist', () => {
    const state = wishlistReducer(
      { items: [1] },
      toggleWishlist(2),
    )

    expect(state.items).toEqual([1, 2])
  })

  it('removes a product that already exists in the wishlist', () => {
    const state = wishlistReducer(
      { items: [1, 2] },
      toggleWishlist(1),
    )

    expect(state.items).toEqual([2])
  })

  it('allows adding a product again after removing it', () => {
    const initialState = { items: [1] }

    const removedState = wishlistReducer(initialState, toggleWishlist(1))
    const addedState = wishlistReducer(removedState, toggleWishlist(1))

    expect(addedState.items).toEqual([1])
  })

  it('persists wishlist changes to localStorage', () => {
    wishlistReducer({ items: [] }, toggleWishlist(5))

    expect(JSON.parse(localStorage.getItem('mercora-wishlist') || '[]'))
      .toEqual([5])
  })

  it('does not modify the original state', () => {
    const initialState = { items: [1, 2] }

    wishlistReducer(initialState, toggleWishlist(3))

    expect(initialState.items).toEqual([1, 2])
  })
})
