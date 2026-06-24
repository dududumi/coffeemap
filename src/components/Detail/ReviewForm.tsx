import { useState } from 'react'
import { StarRating } from '../common/StarRating'
import { useAppStore } from '../../store/store'

interface ReviewFormProps {
  cafeId: string
  onClose: () => void
}

export function ReviewForm({ cafeId, onClose }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')
  const [author, setAuthor] = useState('')
  const { addReview } = useAppStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) return

    addReview(cafeId, { rating, text: text.trim(), author: author.trim() || '익명' })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 bg-coffee-50 rounded-xl">
      <p className="text-sm font-semibold text-coffee-900">리뷰 작성</p>

      <div>
        <label className="block text-xs text-gray-500 mb-1">별점 *</label>
        <StarRating value={rating} onChange={setRating} size="lg" />
      </div>

      <div>
        <label className="block text-xs text-gray-500 mb-1">닉네임</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="익명"
          maxLength={20}
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-coffee-400 bg-white"
        />
      </div>

      <div>
        <label className="block text-xs text-gray-500 mb-1">한줄 리뷰</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="이 카페는 어떠셨나요?"
          maxLength={200}
          rows={3}
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-coffee-400 bg-white resize-none"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-2 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={rating === 0}
          className="flex-1 py-2 text-sm rounded-lg bg-coffee-700 text-white font-medium hover:bg-coffee-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          등록
        </button>
      </div>
    </form>
  )
}
