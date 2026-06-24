# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # 의존성 설치
npm run dev        # 개발 서버 (localhost:3000)
npm run build      # 프로덕션 빌드 (tsc + vite build)
npm run preview    # 빌드 결과 미리보기
npm run lint       # ESLint 검사
```

## Setup

1. `.env.example`을 `.env`로 복사
2. [카카오 개발자 콘솔](https://developers.kakao.com)에서 앱 생성
3. 플랫폼 > Web에 `http://localhost:3000` 등록
4. JavaScript 키를 `VITE_KAKAO_MAP_KEY`에 입력

## Architecture

**React 18 + Vite + TypeScript + TailwindCSS**

```
src/
  components/
    Header.tsx           # 검색바, 탭(전체/즐겨찾기), 내 위치 버튼
    Map/KakaoMap.tsx     # 지도 초기화·마커 관리·카페 검색 (핵심)
    Sidebar/             # CafeList + CafeListItem (왼쪽 목록 패널)
    Detail/              # CafeDetail + ReviewForm + ReviewList (오른쪽 상세 패널)
    common/              # StarRating, FavoriteButton
  store/store.ts         # Zustand — 전역 상태 + localStorage 퍼시스트
  types/
    index.ts             # Cafe, Review, TabView
    kakao.d.ts           # Kakao Maps SDK 타입 선언
  utils/kakao.ts         # SDK 동적 로드, 마커 HTML 생성
  hooks/useGeolocation.ts
```

**상태 흐름**
- `KakaoMap`이 Kakao Maps `services.Places`로 카페를 검색 → `setCafes`
- 마커 클릭 → `setSelectedCafe` → `CafeDetail` 패널 표시
- `favorites`·`reviews`는 Zustand `persist`로 localStorage에 저장

**Kakao Maps SDK 초기화**
- `autoload=false`로 스크립트 로드 후 `kakao.maps.load(callback)` 패턴 사용
- `KakaoMap.tsx`의 두 번째 `useEffect`에서 지도 인스턴스 생성
- `services.Places`의 `categorySearch('CE7', ...)` = 카페 카테고리 검색
- `keywordSearch`는 사용자가 검색어 입력 시 사용

**레이아웃 구조**
```
Header (h-14, z-20)
└── flex row
    ├── Sidebar (w-72/80, 왼쪽 고정)
    ├── Map (flex-1, 나머지 공간)
    └── CafeDetail (w-80/96, 카페 선택 시 슬라이드인)
```
