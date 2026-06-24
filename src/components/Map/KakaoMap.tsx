import { useEffect, useRef, useState, useCallback } from 'react'
import { useAppStore } from '../../store/store'
import { loadKakaoMapsSDK, createMarkerContent } from '../../utils/kakao'

const APP_KEY = import.meta.env.VITE_KAKAO_MAP_KEY as string | undefined

export function KakaoMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<kakao.maps.Map | null>(null)
  const overlaysRef = useRef<Map<string, kakao.maps.CustomOverlay>>(new Map())
  const searchRef = useRef<kakao.maps.services.Places | null>(null)
  const isMovingRef = useRef(false)

  const [sdkReady, setSdkReady] = useState(false)
  const [showResearchBtn, setShowResearchBtn] = useState(false)

  const { cafes, setCafes, setLoading, setError, selectedCafe, setSelectedCafe, center, setCenter, query, isFavorite } =
    useAppStore()

  // SDK 로드
  useEffect(() => {
    if (!APP_KEY) {
      setError('VITE_KAKAO_MAP_KEY 환경변수가 설정되지 않았습니다. .env 파일을 확인해주세요.')
      return
    }
    loadKakaoMapsSDK(APP_KEY)
      .then(() => setSdkReady(true))
      .catch((e: Error) => setError(e.message))
  }, [setError])

  // 카페 검색 함수
  const searchCafes = useCallback(
    (map: kakao.maps.Map, keyword?: string) => {
      if (!searchRef.current) return
      setLoading(true)
      setError(null)

      const mapCenter = map.getCenter()
      const opts: kakao.maps.services.PlacesSearchOptions = {
        location: mapCenter,
        radius: 1000,
        size: 15,
      }

      const callback: kakao.maps.services.PlacesSearchCallback = (data, status) => {
        setLoading(false)
        if (status === kakao.maps.services.Status.OK) {
          setCafes(
            data.map((d) => ({
              id: d.id,
              place_name: d.place_name,
              category_name: d.category_name,
              phone: d.phone,
              address_name: d.address_name,
              road_address_name: d.road_address_name,
              x: d.x,
              y: d.y,
              place_url: d.place_url,
              distance: d.distance,
            })),
          )
        } else if (status === kakao.maps.services.Status.ZERO_RESULT) {
          setCafes([])
        } else {
          setError('검색 중 오류가 발생했습니다.')
        }
        setShowResearchBtn(false)
      }

      if (keyword) {
        searchRef.current.keywordSearch(keyword, callback, opts)
      } else {
        searchRef.current.categorySearch('CE7', callback, opts)
      }
    },
    [setCafes, setError, setLoading],
  )

  // 지도 초기화
  useEffect(() => {
    if (!sdkReady || !containerRef.current) return

    const map = new kakao.maps.Map(containerRef.current, {
      center: new kakao.maps.LatLng(center.lat, center.lng),
      level: 4,
    })
    mapRef.current = map
    searchRef.current = new kakao.maps.services.Places()

    kakao.maps.event.addListener(map, 'idle', () => {
      if (isMovingRef.current) {
        isMovingRef.current = false
        return
      }
      const c = map.getCenter()
      setCenter({ lat: c.getLat(), lng: c.getLng() })
      setShowResearchBtn(true)
    })

    searchCafes(map)

    return () => {
      mapRef.current = null
      searchRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sdkReady])

  // query 변경 시 재검색
  useEffect(() => {
    if (!mapRef.current || !sdkReady) return
    searchCafes(mapRef.current, query || undefined)
  }, [query, sdkReady, searchCafes])

  // 마커 업데이트
  useEffect(() => {
    if (!mapRef.current || !sdkReady) return

    const map = mapRef.current
    const prevIds = new Set(overlaysRef.current.keys())
    const nextIds = new Set(cafes.map((c) => c.id))

    // 없어진 마커 제거
    prevIds.forEach((id) => {
      if (!nextIds.has(id)) {
        overlaysRef.current.get(id)?.setMap(null)
        overlaysRef.current.delete(id)
      }
    })

    // 추가/업데이트
    cafes.forEach((cafe) => {
      const isSelected = selectedCafe?.id === cafe.id
      const fav = isFavorite(cafe.id)
      const content = createMarkerContent(isSelected, fav)
      const position = new kakao.maps.LatLng(parseFloat(cafe.y), parseFloat(cafe.x))

      if (overlaysRef.current.has(cafe.id)) {
        const overlay = overlaysRef.current.get(cafe.id)!
        overlay.setContent(content)
      } else {
        const overlay = new kakao.maps.CustomOverlay({
          position,
          content,
          map,
          yAnchor: 1,
          zIndex: isSelected ? 10 : 1,
          clickable: true,
        })

        // 클릭 이벤트 — overlay content의 div에 직접 바인딩
        const el = document.createElement('div')
        el.innerHTML = content
        el.style.cssText = 'cursor:pointer'
        el.addEventListener('click', () => {
          setSelectedCafe(cafe)
        })
        overlay.setContent(el)
        overlaysRef.current.set(cafe.id, overlay)
      }
    })

    // 카페 목록이 있으면 지도 범위 맞춤 (처음 로드 시에만)
    if (cafes.length > 0 && prevIds.size === 0) {
      const bounds = new kakao.maps.LatLngBounds()
      cafes.forEach((c) =>
        bounds.extend(new kakao.maps.LatLng(parseFloat(c.y), parseFloat(c.x))),
      )
      map.setBounds(bounds, 60, 60, 60, 60)
    }
  }, [cafes, selectedCafe, sdkReady, isFavorite, setSelectedCafe])

  // 선택된 카페로 지도 이동
  useEffect(() => {
    if (!mapRef.current || !selectedCafe) return
    isMovingRef.current = true
    const pos = new kakao.maps.LatLng(parseFloat(selectedCafe.y), parseFloat(selectedCafe.x))
    mapRef.current.setCenter(pos)
  }, [selectedCafe])

  const handleResearch = () => {
    if (!mapRef.current) return
    searchCafes(mapRef.current, query || undefined)
  }

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />

      {showResearchBtn && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
          <button
            onClick={handleResearch}
            className="px-4 py-2 bg-white rounded-full shadow-lg text-sm font-medium text-coffee-800 hover:bg-coffee-50 transition-colors border border-coffee-200"
          >
            현 지도에서 검색
          </button>
        </div>
      )}
    </div>
  )
}
