import { useState } from 'react'
import { useAppStore } from '../../store/store'
import { FavoriteButton } from '../common/FavoriteButton'
import { StarRating } from '../common/StarRating'
import { ReviewList } from './ReviewList'
import { ReviewForm } from './ReviewForm'

export function CafeDetail() {
  const { selectedCafe, setSelectedCafe, isFavorite, toggleFavorite, getAverageRating, getCafeReviews } =
    useAppStore()
  const [showReviewForm, setShowReviewForm] = useState(false)

  if (!selectedCafe) return null

  const fav = isFavorite(selectedCafe.id)
  const rating = getAverageRating(selectedCafe.id)
  const reviewCount = getCafeReviews(selectedCafe.id).length
  const shortCategory = selectedCafe.category_name.split(' > ').pop() ?? selectedCafe.category_name

  return (
    <aside className="flex flex-col h-full bg-white border-l border-gray-100 shadow-xl overflow-hidden">
      {/* 헤더 */}
      <div className="relative bg-gradient-to-br from-coffee-800 to-coffee-950 px-5 pt-5 pb-6">
        <button
          onClick={() => {
            setSelectedCafe(null)
            setShowReviewForm(false)
          }}
          aria-label="닫기"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center text-lg transition-colors"
        >
          ×
        </button>

        <div className="w-14 h-14 rounded-2xl bg-coffee-600 flex items-center justify-center text-2xl mb-3 shadow-lg">
          ☕
        </div>

        <h2 className="text-lg font-bold text-white leading-tight">{selectedCafe.place_name}</h2>
        <p className="text-coffee-300 text-sm mt-0.5">{shortCategory}</p>

        <div className="flex items-center gap-3 mt-3">
          {reviewCount > 0 ? (
            <div className="flex items-center gap-1.5">
              <StarRating value={Math.round(rating)} size="sm" readonly />
              <span className="text-coffee-200 text-xs">
                {rating.toFixed(1)} ({reviewCount}개)
              </span>
            </div>
          ) : (
            <span className="text-coffee-300 text-xs">아직 리뷰 없음</span>
          )}

          <FavoriteButton
            isFavorite={fav}
            onToggle={() => toggleFavorite(selectedCafe)}
            size="md"
            className="ml-auto bg-white/10 hover:bg-white/20 text-white"
          />
        </div>
      </div>

      {/* 상세 정보 */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-5 flex flex-col gap-4">
          {/* 주소 */}
          <section>
            <dl className="flex flex-col gap-2">
              {selectedCafe.road_address_name && (
                <div className="flex gap-2 text-sm">
                  <dt className="text-gray-400 flex-none w-14">도로명</dt>
                  <dd className="text-gray-700">{selectedCafe.road_address_name}</dd>
                </div>
              )}
              <div className="flex gap-2 text-sm">
                <dt className="text-gray-400 flex-none w-14">지번</dt>
                <dd className="text-gray-700">{selectedCafe.address_name}</dd>
              </div>
              {selectedCafe.phone && (
                <div className="flex gap-2 text-sm">
                  <dt className="text-gray-400 flex-none w-14">전화</dt>
                  <dd>
                    <a
                      href={`tel:${selectedCafe.phone}`}
                      className="text-coffee-700 hover:underline font-medium"
                    >
                      {selectedCafe.phone}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </section>

          {/* 외부 링크 */}
          <a
            href={selectedCafe.place_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-coffee-200 text-coffee-700 text-sm font-medium hover:bg-coffee-50 transition-colors"
          >
            <span>카카오맵에서 보기</span>
            <span className="text-xs">↗</span>
          </a>

          {/* 리뷰 섹션 */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-800">리뷰 {reviewCount > 0 ? `(${reviewCount})` : ''}</h3>
              {!showReviewForm && (
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="text-xs text-coffee-700 font-medium hover:text-coffee-900 transition-colors"
                >
                  + 리뷰 쓰기
                </button>
              )}
            </div>

            {showReviewForm && (
              <ReviewForm cafeId={selectedCafe.id} onClose={() => setShowReviewForm(false)} />
            )}

            <ReviewList cafeId={selectedCafe.id} />
          </section>
        </div>
      </div>
    </aside>
  )
}
