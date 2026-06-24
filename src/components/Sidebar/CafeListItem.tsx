import clsx from 'clsx'
import { FavoriteButton } from '../common/FavoriteButton'
import { StarRating } from '../common/StarRating'
import { useAppStore } from '../../store/store'
import type { Cafe } from '../../types'

interface CafeListItemProps {
  cafe: Cafe
  isSelected: boolean
  onSelect: (cafe: Cafe) => void
}

export function CafeListItem({ cafe, isSelected, onSelect }: CafeListItemProps) {
  const { isFavorite, toggleFavorite, getAverageRating, getCafeReviews } = useAppStore()
  const fav = isFavorite(cafe.id)
  const rating = getAverageRating(cafe.id)
  const reviewCount = getCafeReviews(cafe.id).length

  const shortCategory = cafe.category_name.split(' > ').pop() ?? cafe.category_name

  return (
    <li
      className={clsx(
        'flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors',
        isSelected
          ? 'bg-coffee-50 border-l-4 border-coffee-600'
          : 'hover:bg-gray-50 border-l-4 border-transparent',
      )}
      onClick={() => onSelect(cafe)}
    >
      {/* 아이콘 */}
      <div
        className={clsx(
          'w-10 h-10 rounded-full flex items-center justify-center text-lg flex-none mt-0.5',
          isSelected ? 'bg-coffee-600 text-white' : 'bg-coffee-100 text-coffee-700',
        )}
      >
        ☕
      </div>

      {/* 정보 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-1">
          <p className={clsx('font-semibold text-sm truncate', isSelected ? 'text-coffee-800' : 'text-gray-900')}>
            {cafe.place_name}
          </p>
          <FavoriteButton isFavorite={fav} onToggle={() => toggleFavorite(cafe)} size="sm" className="flex-none" />
        </div>
        <p className="text-xs text-gray-400 truncate mt-0.5">{shortCategory}</p>
        <p className="text-xs text-gray-500 truncate mt-0.5">
          {cafe.road_address_name || cafe.address_name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          {reviewCount > 0 ? (
            <>
              <StarRating value={rating} size="sm" readonly />
              <span className="text-xs text-gray-400">({reviewCount})</span>
            </>
          ) : (
            <span className="text-xs text-gray-300">리뷰 없음</span>
          )}
          {cafe.distance && (
            <span className="text-xs text-gray-400 ml-auto">{Number(cafe.distance) >= 1000 ? `${(Number(cafe.distance) / 1000).toFixed(1)}km` : `${cafe.distance}m`}</span>
          )}
        </div>
      </div>
    </li>
  )
}
