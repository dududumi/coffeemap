import { useState, useCallback } from 'react'

interface GeolocationState {
  loading: boolean
  error: string | null
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({ loading: false, error: null })

  const getCurrentPosition = useCallback((): Promise<{ lat: number; lng: number }> => {
    setState({ loading: true, error: null })

    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const error = '이 브라우저는 위치 서비스를 지원하지 않습니다.'
        setState({ loading: false, error })
        reject(new Error(error))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setState({ loading: false, error: null })
          resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        },
        () => {
          const error = '위치 정보를 가져올 수 없습니다. 브라우저 설정에서 위치 권한을 허용해주세요.'
          setState({ loading: false, error })
          reject(new Error(error))
        },
        { timeout: 10000, maximumAge: 60000 },
      )
    })
  }, [])

  return { ...state, getCurrentPosition }
}
