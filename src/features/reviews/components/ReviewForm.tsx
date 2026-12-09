import { useState, type FormEvent } from 'react'
import { Star } from 'lucide-react'
import { useAppDispatch } from '../../../hooks/redux'
import { addReview } from '../reviewSlice'

interface Props { productId: number }

function ReviewForm({ productId }: Props) {
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !title.trim() || !comment.trim()) { setMessage('Please complete all fields.'); return }
    dispatch(addReview({ id: crypto.randomUUID(), productId, name: name.trim(), rating, title: title.trim(), comment: comment.trim(), date: new Date().toISOString() }))
    setName(''); setTitle(''); setComment(''); setRating(5); setMessage('Thank you! Your review has been submitted.')
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-xl font-bold">Write a Review</h3>
      <label className="mt-4 block text-sm font-medium">Your Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-500" placeholder="Enter your name" maxLength={60} />
      <label className="mt-4 block text-sm font-medium">Your Rating</label>
      <div className="mt-2 flex gap-2">{[1, 2, 3, 4, 5].map((star) => <button key={star} type="button" onClick={() => setRating(star)} aria-label={`Rate ${star} stars`}><Star size={25} fill={star <= rating ? '#F59E0B' : 'none'} className={star <= rating ? 'text-amber-500' : 'text-slate-300'} /></button>)}</div>
      <label className="mt-4 block text-sm font-medium">Review Title</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-500" placeholder="Summarize your experience" maxLength={100} />
      <label className="mt-4 block text-sm font-medium">Your Review</label>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-blue-500" rows={4} placeholder="Tell us what you think..." maxLength={1000} />
      {message && <p role="status" className="mt-3 text-sm text-blue-600">{message}</p>}
      <button type="submit" className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Submit Review</button>
    </form>
  )
}

export default ReviewForm