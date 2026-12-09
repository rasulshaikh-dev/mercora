
import { beforeEach, describe, expect, it } from 'vitest'
import reviewReducer, { addReview, deleteReview } from './reviewSlice'
import type { Review } from './types/review.types'

const mockReview: Review = {
  id: 'review-1',
  productId: 1,
  name: 'Rahul',
  rating: 5,
  title: 'Excellent product',
  comment: 'Very good quality and value for money.',
  date: '2026-12-08',
}

describe('Review Slice', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds a review to an empty review list', () => {
    const state = reviewReducer([], addReview(mockReview))

    expect(state).toHaveLength(1)
    expect(state[0]).toEqual(mockReview)
  })

  it('adds multiple reviews', () => {
    const secondReview: Review = {
      ...mockReview,
      id: 'review-2',
      rating: 4,
    }

    const state = reviewReducer(
      [mockReview],
      addReview(secondReview),
    )

    expect(state).toHaveLength(2)
    expect(state[1]).toEqual(secondReview)
  })

  it('persists a newly added review to localStorage', () => {
    reviewReducer([], addReview(mockReview))

    expect(
      JSON.parse(localStorage.getItem('mercora-reviews') || '[]'),
    ).toEqual([mockReview])
  })

  it('deletes a review by its ID', () => {
    const secondReview: Review = {
      ...mockReview,
      id: 'review-2',
    }

    const state = reviewReducer(
      [mockReview, secondReview],
      deleteReview('review-1'),
    )

    expect(state).toEqual([secondReview])
  })

  it('persists review deletion to localStorage', () => {
    const secondReview: Review = {
      ...mockReview,
      id: 'review-2',
    }

    reviewReducer(
      [mockReview, secondReview],
      deleteReview('review-1'),
    )

    expect(
      JSON.parse(localStorage.getItem('mercora-reviews') || '[]'),
    ).toEqual([secondReview])
  })

  it('keeps the review list unchanged when deleting an unknown ID', () => {
    const state = reviewReducer(
      [mockReview],
      deleteReview('unknown-review'),
    )

    expect(state).toEqual([mockReview])
  })
})
