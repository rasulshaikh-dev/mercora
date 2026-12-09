
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { readStorage, writeStorage } from '../../utils/storage'

const STORAGE_KEY = 'mercora-wishlist'

const loadWishlist = (): number[] => {
  const saved = readStorage<unknown>(STORAGE_KEY, [])

  if (!Array.isArray(saved)) return []

  return [...new Set(saved.filter(
    (id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0
  ))]
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: loadWishlist() },
  reducers: {
    toggleWishlist: (state, action: PayloadAction<number>) => {
      const id = action.payload

      if (state.items.includes(id)) {
        state.items = state.items.filter((itemId) => itemId !== id)
      } else {
        state.items.push(id)
      }

      writeStorage(STORAGE_KEY, state.items)
    },
  },
})

export default wishlistSlice.reducer
export const { toggleWishlist } = wishlistSlice.actions
