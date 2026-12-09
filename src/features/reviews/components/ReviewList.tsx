
import { useMemo } from 'react'
import { Star } from 'lucide-react'
import { useAppSelector } from '../../../hooks/redux'

interface Props {
  productId: number
}

function ReviewList({ productId }: Props) {
  const allReviews = useAppSelector((state) => state.reviews)

  const reviews = useMemo(
    () => allReviews.filter((review) => review.productId === productId),
    [allReviews, productId],
  )

  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0

  return (
    <section className="space-y-5">
      <div>
        <h3 className="text-2xl font-bold">
          Customer Reviews ({reviews.length})
        </h3>

        {reviews.length > 0 && (
          <p className="mt-2 flex items-center gap-2 text-amber-500">
            <Star size={19} fill="currentColor" />
            {average.toFixed(1)} out of 5
          </p>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="rounded-xl bg-slate-100 p-6 text-slate-500">
          No reviews yet. Be the first to review this product!
        </p>
      ) : (
        reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold">{review.title}</h4>

              <span className="text-sm text-slate-400">
                {new Date(review.date).toLocaleDateString('en-IN')}
              </span>
            </div>

            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  fill={star <= review.rating ? '#F59E0B' : 'none'}
                  className={
                    star <= review.rating
                      ? 'text-amber-500'
                      : 'text-slate-300'
                  }
                />
              ))}
            </div>

            <p className="mt-3 text-slate-600">{review.comment}</p>

            <p className="mt-3 text-sm font-semibold text-slate-800">
              — {review.name}
            </p>
          </article>
        ))
      )}
    </section>
  )
}

export default ReviewList
