export interface Cafe {
  id: string
  place_name: string
  category_name: string
  phone: string
  address_name: string
  road_address_name: string
  x: string // longitude
  y: string // latitude
  place_url: string
  distance?: string
}

export interface Review {
  id: string
  cafeId: string
  rating: number
  text: string
  author: string
  createdAt: string
}

export type TabView = 'all' | 'favorites'
