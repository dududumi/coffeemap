import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Cafe, Review, TabView } from '../types'

interface AppStore {
  // Map
  center: { lat: number; lng: number }
  setCenter: (center: { lat: number; lng: number }) => void

  // Search
  query: string
  setQuery: (query: string) => void

  // Cafes
  cafes: Cafe[]
  setCafes: (cafes: Cafe[]) => void
  isLoading: boolean
  setLoading: (loading: boolean) => void
  error: string | null
  setError: (error: string | null) => void

  // Selected cafe
  selectedCafe: Cafe | null
  setSelectedCafe: (cafe: Cafe | null) => void

  // Sidebar tab
  activeTab: TabView
  setActiveTab: (tab: TabView) => void

  // Persisted: favorites (full Cafe data keyed by id)
  favoriteCafes: Record<string, Cafe>
  toggleFavorite: (cafe: Cafe) => void
  isFavorite: (cafeId: string) => boolean
  getFavoriteCafes: () => Cafe[]

  // Persisted: reviews
  reviews: Record<string, Review[]>
  addReview: (cafeId: string, review: Omit<Review, 'id' | 'cafeId' | 'createdAt'>) => void
  getCafeReviews: (cafeId: string) => Review[]
  getAverageRating: (cafeId: string) => number
}

const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      center: { lat: 37.5665, lng: 126.978 }, // 서울 시청
      setCenter: (center) => set({ center }),

      query: '',
      setQuery: (query) => set({ query }),

      cafes: [],
      setCafes: (cafes) => set({ cafes }),
      isLoading: false,
      setLoading: (isLoading) => set({ isLoading }),
      error: null,
      setError: (error) => set({ error }),

      selectedCafe: null,
      setSelectedCafe: (selectedCafe) => set({ selectedCafe }),

      activeTab: 'all',
      setActiveTab: (activeTab) => set({ activeTab }),

      favoriteCafes: {},
      toggleFavorite: (cafe) =>
        set((state) => {
          const next = { ...state.favoriteCafes }
          if (next[cafe.id]) {
            delete next[cafe.id]
          } else {
            next[cafe.id] = cafe
          }
          return { favoriteCafes: next }
        }),
      isFavorite: (cafeId) => cafeId in get().favoriteCafes,
      getFavoriteCafes: () => Object.values(get().favoriteCafes),

      reviews: {},
      addReview: (cafeId, review) => {
        const newReview: Review = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          cafeId,
          createdAt: new Date().toISOString(),
          ...review,
        }
        set((state) => ({
          reviews: {
            ...state.reviews,
            [cafeId]: [newReview, ...(state.reviews[cafeId] ?? [])],
          },
        }))
      },
      getCafeReviews: (cafeId) => get().reviews[cafeId] ?? [],
      getAverageRating: (cafeId) => {
        const cafeReviews = get().reviews[cafeId] ?? []
        if (cafeReviews.length === 0) return 0
        return cafeReviews.reduce((sum, r) => sum + r.rating, 0) / cafeReviews.length
      },
    }),
    {
      name: 'coffeemap-storage',
      partialize: (state) => ({
        favoriteCafes: state.favoriteCafes,
        reviews: state.reviews,
        center: state.center,
      }),
    },
  ),
)

export { useAppStore }
