
import { current, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Review } from './types/review.types'
import { readStorage, writeStorage } from '../../utils/storage'

const STORAGE_KEY = 'mercora-reviews'

const isValidReview = (value: unknown): value is Review => {
  if (typeof value !== 'object' || value === null) return false

  const review = value as Record<string, unknown>

  return (
    typeof review.id === 'string' &&
    typeof review.productId === 'number' &&
    typeof review.name === 'string' &&
    typeof review.rating === 'number' &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.title === 'string' &&
    typeof review.comment === 'string' &&
    typeof review.date === 'string'
  )
}

const loadReviews = (): Review[] => {
  const saved = readStorage<unknown>(STORAGE_KEY, [])
  return Array.isArray(saved) ? saved.filter(isValidReview) : []
}

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: loadReviews(),
  reducers: {
    addReview: (state, action: PayloadAction<Review>) => {
      state.push(action.payload)
      writeStorage(STORAGE_KEY, current(state))
    },
    deleteReview: (state, action: PayloadAction<string>) => {
      const updated = state.filter((review) => review.id !== action.payload)
      writeStorage(STORAGE_KEY, updated)
      return updated
    },
  },
})

export const { addReview, deleteReview } = reviewSlice.actions
export default reviewSlice.reducer
