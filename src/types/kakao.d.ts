declare namespace kakao {
  namespace maps {
    function load(callback: () => void): void

    class Map {
      constructor(container: HTMLElement, options: MapOptions)
      setCenter(latlng: LatLng): void
      getCenter(): LatLng
      setLevel(level: number): void
      getLevel(): number
      setBounds(bounds: LatLngBounds, paddingTop?: number, paddingRight?: number, paddingBottom?: number, paddingLeft?: number): void
    }

    class LatLng {
      constructor(lat: number, lng: number)
      getLat(): number
      getLng(): number
    }

    class LatLngBounds {
      constructor()
      extend(latlng: LatLng): void
      isEmpty(): boolean
    }

    class CustomOverlay {
      constructor(options: CustomOverlayOptions)
      setMap(map: Map | null): void
      setContent(content: HTMLElement | string): void
      setPosition(latlng: LatLng): void
    }

    interface MapOptions {
      center: LatLng
      level: number
    }

    interface CustomOverlayOptions {
      position: LatLng
      content: HTMLElement | string
      map?: Map
      yAnchor?: number
      zIndex?: number
      clickable?: boolean
    }

    namespace event {
      function addListener(target: object, type: string, callback: () => void): void
      function removeListener(target: object, type: string, callback: () => void): void
    }

    namespace services {
      class Places {
        keywordSearch(
          keyword: string,
          callback: PlacesSearchCallback,
          options?: PlacesSearchOptions,
        ): void
        categorySearch(
          code: string,
          callback: PlacesSearchCallback,
          options?: PlacesSearchOptions,
        ): void
      }

      interface PlaceResult {
        id: string
        place_name: string
        category_name: string
        phone: string
        address_name: string
        road_address_name: string
        x: string
        y: string
        place_url: string
        distance?: string
      }

      interface Pagination {
        totalCount: number
        hasNextPage: boolean
        hasPrevPage: boolean
        nextPage(): void
        prevPage(): void
      }

      type PlacesSearchCallback = (
        data: PlaceResult[],
        status: Status,
        pagination: Pagination,
      ) => void

      interface PlacesSearchOptions {
        location?: LatLng
        radius?: number
        bounds?: LatLngBounds
        page?: number
        size?: number
        sort?: SortBy
      }

      enum Status {
        OK = 'OK',
        ZERO_RESULT = 'ZERO_RESULT',
        ERROR = 'ERROR',
      }

      enum SortBy {
        ACCURACY = 'accuracy',
        DISTANCE = 'distance',
      }
    }
  }
}

declare global {
  interface Window {
    kakao: typeof kakao
  }
}
