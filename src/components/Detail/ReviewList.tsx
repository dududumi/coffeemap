import { useAppStore } from '../../store/store'
import { StarRating } from '../common/StarRating'

interface ReviewListProps {
  cafeId: string
}

export function ReviewList({ cafeId }: ReviewListProps) {
  const { getCafeReviews } = useAppStore()
  const reviews = getCafeReviews(cafeId)

  if (reviews.length === 0) {
    return (
      <p className="text-sm text-gray-400 text-center py-4">아직 리뷰가 없어요. 첫 리뷰를 남겨보세요!</p>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {reviews.map((review) => (
        <li key={review.id} className="bg-gray-50 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-coffee-200 text-coffee-800 flex items-center justify-center text-xs font-bold">
              {review.author.charAt(0)}
            </div>
            <span className="text-xs font-medium text-gray-700">{review.author}</span>
            <StarRating value={review.rating} size="sm" readonly />
            <span className="text-xs text-gray-400 ml-auto">
              {new Date(review.createdAt).toLocaleDateString('ko-KR', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          {review.text && <p className="text-xs text-gray-600 mt-1 pl-9">{review.text}</p>}
        </li>
      ))}
    </ul>
  )
}
