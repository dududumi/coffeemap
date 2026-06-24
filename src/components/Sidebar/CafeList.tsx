import { useAppStore } from '../../store/store'
import { CafeListItem } from './CafeListItem'
import type { Cafe } from '../../types'

interface CafeListProps {
  onSelect: (cafe: Cafe) => void
}

export function CafeList({ onSelect }: CafeListProps) {
  const { cafes, getFavoriteCafes, selectedCafe, activeTab, isLoading, error } = useAppStore()

  const displayedCafes = activeTab === 'favorites' ? getFavoriteCafes() : cafes

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-3">
        <div className="text-4xl">⚠️</div>
        <p className="text-sm text-red-600 font-medium">{error}</p>
        {error.includes('VITE_KAKAO_MAP_KEY') && (
          <p className="text-xs text-gray-500">
            프로젝트 루트에 <code className="bg-gray-100 px-1 rounded">.env</code> 파일을 만들고{' '}
            <code className="bg-gray-100 px-1 rounded">VITE_KAKAO_MAP_KEY</code>를 설정해주세요.
          </p>
        )}
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3 p-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-3 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-none" />
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-200 rounded w-3/4" />
              <div className="h-2 bg-gray-100 rounded w-1/2" />
              <div className="h-2 bg-gray-100 rounded w-full" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (displayedCafes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 text-center gap-2">
        <div className="text-5xl opacity-30">☕</div>
        <p className="text-sm font-medium text-gray-500">
          {activeTab === 'favorites' ? '즐겨찾기한 카페가 없어요' : '검색 결과가 없어요'}
        </p>
        <p className="text-xs text-gray-400">
          {activeTab === 'favorites'
            ? '카페 목록에서 ♡ 버튼을 눌러 저장해보세요'
            : '다른 위치를 검색하거나 지도를 이동해보세요'}
        </p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-gray-100">
      {displayedCafes.map((cafe) => (
        <CafeListItem
          key={cafe.id}
          cafe={cafe}
          isSelected={selectedCafe?.id === cafe.id}
          onSelect={onSelect}
        />
      ))}
    </ul>
  )
}
