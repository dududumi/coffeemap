import { useState, useRef } from 'react'
import { useAppStore } from '../store/store'
import { useGeolocation } from '../hooks/useGeolocation'
import clsx from 'clsx'

export function Header() {
  const { query, setQuery, setCenter, activeTab, setActiveTab, favoriteCafes } = useAppStore()
  const { getCurrentPosition, loading: geoLoading } = useGeolocation()
  const [inputValue, setInputValue] = useState(query)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setQuery(inputValue.trim())
  }

  const handleLocate = async () => {
    try {
      const pos = await getCurrentPosition()
      setCenter(pos)
      setQuery('')
      setInputValue('')
    } catch {
      // 오류는 useGeolocation 내부에서 처리
    }
  }

  return (
    <header className="flex items-center gap-3 px-4 h-14 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm z-20">
      {/* 로고 */}
      <div className="flex items-center gap-2 flex-none">
        <div className="w-8 h-8 rounded-lg bg-coffee-700 flex items-center justify-center text-sm shadow">
          ☕
        </div>
        <span className="font-bold text-coffee-900 text-base tracking-tight hidden sm:block">
          CoffeeMap
        </span>
      </div>

      {/* 탭 */}
      <nav className="flex rounded-full bg-gray-100 p-0.5 flex-none">
        {(['all', 'favorites'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              'px-3 py-1 rounded-full text-xs font-medium transition-all',
              activeTab === tab
                ? 'bg-white text-coffee-800 shadow-sm'
                : 'text-gray-500 hover:text-gray-700',
            )}
          >
            {tab === 'all' ? '전체' : `즐겨찾기 ${Object.keys(favoriteCafes).length > 0 ? `(${Object.keys(favoriteCafes).length})` : ''}`}
          </button>
        ))}
      </nav>

      {/* 검색창 */}
      <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2 max-w-sm">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
            🔍
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="카페 이름 검색"
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-coffee-400 focus:bg-white transition-all"
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue('')
                setQuery('')
                inputRef.current?.focus()
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
              aria-label="검색어 지우기"
            >
              ✕
            </button>
          )}
        </div>
      </form>

      {/* 내 위치 버튼 */}
      <button
        onClick={handleLocate}
        disabled={geoLoading}
        title="내 위치에서 검색"
        className="flex-none w-9 h-9 rounded-full bg-gray-100 hover:bg-coffee-100 transition-colors flex items-center justify-center text-base disabled:opacity-50"
        aria-label="내 위치에서 검색"
      >
        {geoLoading ? (
          <span className="animate-spin text-xs">⏳</span>
        ) : (
          '📍'
        )}
      </button>
    </header>
  )
}
