import { useAppStore } from './store/store'
import { Header } from './components/Header'
import { KakaoMap } from './components/Map/KakaoMap'
import { CafeList } from './components/Sidebar/CafeList'
import { CafeDetail } from './components/Detail/CafeDetail'

export default function App() {
  const { setSelectedCafe, selectedCafe, cafes } = useAppStore()

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* 사이드바 */}
        <aside className="w-72 xl:w-80 flex-none flex flex-col bg-white border-r border-gray-100 overflow-hidden shadow-sm">
          {/* 카페 수 표시 */}
          {cafes.length > 0 && (
            <div className="px-4 py-2 border-b border-gray-100 bg-gray-50">
              <p className="text-xs text-gray-500">카페 {cafes.length}곳</p>
            </div>
          )}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <CafeList onSelect={setSelectedCafe} />
          </div>
        </aside>

        {/* 지도 */}
        <main className="flex-1 relative overflow-hidden">
          <KakaoMap />
        </main>

        {/* 상세 패널 */}
        <div
          className={`
            flex-none w-80 xl:w-96 transition-all duration-300 overflow-hidden
            ${selectedCafe ? 'max-w-xs xl:max-w-sm opacity-100' : 'max-w-0 opacity-0'}
          `}
        >
          <CafeDetail />
        </div>
      </div>
    </div>
  )
}
