export function loadKakaoMapsSDK(appKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.kakao?.maps) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&libraries=services&autoload=false`
    script.async = true
    script.onload = () => window.kakao.maps.load(resolve)
    script.onerror = () => reject(new Error('카카오맵 SDK를 불러오지 못했습니다.'))
    document.head.appendChild(script)
  })
}

export function createMarkerContent(isSelected: boolean, isFavorite: boolean): string {
  const bg = isSelected ? '#dc2626' : isFavorite ? '#7c3aed' : '#92400e'
  const size = isSelected ? '44px' : '36px'
  const fontSize = isSelected ? '20px' : '16px'
  const shadow = isSelected
    ? '0 4px 14px rgba(220,38,38,0.5)'
    : '0 2px 8px rgba(0,0,0,0.25)'

  return `
    <div style="
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      transform: translate(-50%, -100%);
      transition: transform 0.15s ease;
    ">
      <div style="
        background: ${bg};
        color: white;
        border-radius: 50%;
        width: ${size};
        height: ${size};
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${fontSize};
        box-shadow: ${shadow};
        border: 2px solid white;
      ">☕</div>
      <div style="
        width: 0;
        height: 0;
        border-left: 7px solid transparent;
        border-right: 7px solid transparent;
        border-top: 9px solid ${bg};
        margin-top: -1px;
      "></div>
    </div>
  `
}
