# ArtAbout — 개발 계획 및 현황

> 마지막 업데이트: 2026-06-10

---

## 프로젝트 개요

신진 작가의 그림을 틱톡 방식 세로 숏폼 피드로 감상하는 모바일 앱.
작품마다 AI 도슨트가 정답을 알려주지 않고 질문으로 감상을 이끈다.

**핵심 원칙**
- 작가 학벌 비노출
- AI는 항상 질문형 응답
- 팔로워 기반 추천 배제

---

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 프레임워크 | Expo SDK 56 + React Native 0.85 |
| 라우팅 | Expo Router v3 (파일 기반 Stack/Tabs) |
| 백엔드 | Firebase Auth + Firestore |
| 상태 관리 | Zustand |
| 언어 | TypeScript 6 |
| 코드 품질 | ESLint + Prettier + Husky + lint-staged |

---

## 디자인 시스템

### 색상 (`src/constants/colors.ts`)

```ts
Colors.bg        = '#0E0E0E'  // 화면 배경
Colors.card      = '#1A1A1A'  // 카드/버튼 기본 배경
Colors.surface   = '#242424'  // 입력 영역, 서피스
Colors.accent    = '#E8824A'  // 주황 — 활성 버튼, 강조
Colors.accentDim = '#C4622E'  // 주황 어두운 버전
Colors.text      = '#FFFFFF'  // 기본 텍스트
Colors.sub       = '#9A9A9A'  // 보조 텍스트, placeholder
Colors.border    = '#2A2A2A'  // 구분선, 인풋 밑줄
Colors.tabBg     = '#111111'  // 탭바 배경
```

### 공통 컴포넌트 패턴

| 패턴 | 스펙 |
|---|---|
| 옵션 버튼 (선택지) | bg `#1A1A1A`, borderRadius 16, 선택 시 `#E8824A` |
| 주 액션 버튼 | bg `#E8824A`, borderRadius 14~16, height 52 |
| 밑줄 인풋 | borderBottom 1px `#2A2A2A`, height 52, bg transparent |
| 비활성 버튼 | opacity 0.4~0.5 |

---

## 라우팅 구조

```
app/
├── index.tsx                  # 진입점 — 인증 상태 분기
├── _layout.tsx                # 루트 Stack, 앱 시작 시 signOut + initAuth
│
├── (auth)/
│   ├── _layout.tsx            # Stack, headerShown: false
│   ├── entry.tsx              # 로그인/회원가입 선택 화면  ← 진입점
│   ├── login.tsx              # 로그인 (이메일/비밀번호)
│   ├── register.tsx           # 회원가입 6단계 온보딩
│   └── role-select.tsx        # (미사용 — 보존 중)
│
├── (tabs)/
│   ├── _layout.tsx            # 하단 탭바 (피드 / 마이 2개만 표시)
│   ├── home.tsx               # 피드 화면 ✅
│   ├── profile.tsx            # 마이 화면 ✅ (UI only)
│   ├── explore.tsx            # (탭바에서 숨김 — 파일 보존)
│   ├── battle.tsx             # (탭바에서 숨김 — 파일 보존)
│   ├── art-issue.tsx          # (탭바에서 숨김 — 파일 보존)
│   └── upload.tsx             # (탭바에서 숨김 — 파일 보존)
│
└── artwork/[id].tsx           # 작품 상세 (stub)
```

---

## 인증 플로우

```
앱 시작
  │
  ▼ _layout.tsx: logOut() → initAuth()  (매 시작마다 세션 초기화)
  │
  ▼ index.tsx
  ├─ user && !isAnonymous  →  /(tabs)/home
  └─ 그 외               →  /(auth)/entry
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
        [로그인]                         [회원가입]
    /(auth)/login                    /(auth)/register
    signIn(email, pw)                  6단계 온보딩
    성공 → /(tabs)/home          Step 1: 이메일 + 비밀번호
    실패 → 인라인 에러 표시       Step 2: 닉네임
                                  Step 3: 연령대
                                  Step 4: 미술 전공 여부
                                  Step 5: 미술관 방문 횟수
                                  Step 6: 앱 이용 목적
                                    │
                                    ▼ 완료
                                  signUp(email, pw)
                                  saveOnboardingData(uid, data)
                                  → /(tabs)/home
```

---

## 파일별 구현 현황

### 완료

| 파일 | 내용 |
|---|---|
| `app/_layout.tsx` | 루트 Stack, 앱 시작 시 강제 로그아웃 + Auth 리스너 초기화 |
| `app/index.tsx` | 인증 상태 분기 라우팅 (익명 유저 = 미로그인 처리) |
| `app/(auth)/entry.tsx` | 로그인/회원가입 선택 화면, ArtAbout 워드마크 |
| `app/(auth)/login.tsx` | 이메일/비밀번호 로그인, 에러 인라인 표시, 눈 아이콘 토글 |
| `app/(auth)/register.tsx` | 6단계 온보딩 (이메일·비번 → 닉네임 → 연령 → 미술배경 → 방문빈도 → 목적), 페이드 애니메이션, signUp + Firestore 저장 |
| `app/(tabs)/_layout.tsx` | 피드/마이 2탭, 주황 테마, 나머지 4탭 숨김 |
| `app/(tabs)/home.tsx` | 전체화면 FlatList 피드, flex 이미지, 더블탭 좋아요, 북마크, ArtAbout 고정 로고 |
| `app/(tabs)/profile.tsx` | 마이 화면 UI — 작품 목록, 저장/팔로우/알림 빈 상태 섹션 |
| `src/constants/colors.ts` | 검정+주황 디자인 시스템 색상 상수 |
| `src/types/index.ts` | `OnboardingData` 및 관련 유니온 타입 4개 |
| `src/services/firebase.ts` | Firebase 앱 초기화 (Auth, Firestore) |
| `src/services/auth.service.ts` | signUp / signIn / logOut / onAuthChange |
| `src/services/user.service.ts` | saveOnboardingData / getOnboardingStatus |
| `src/hooks/useAuthStore.ts` | Zustand 인증 상태 (user, loading, initialized) |
| `src/components/onboarding/Step0Credentials.tsx` | 이메일/비밀번호/확인 입력, 불일치 에러 |
| `src/components/onboarding/Step1Nickname.tsx` | 닉네임 입력, 언더라인 스타일 |
| `src/components/onboarding/Step2AgeGroup.tsx` | 연령대 2×2 그리드 선택 |
| `src/components/onboarding/Step3ArtBackground.tsx` | 미술 전공 여부 가로 2버튼 |
| `src/components/onboarding/Step4MuseumFrequency.tsx` | 미술관 방문 빈도 세로 3버튼 |
| `src/components/onboarding/Step5AppPurpose.tsx` | 앱 이용 목적 세로 2버튼 |

### 미구현 / stub

| 파일 | 현재 상태 | 비고 |
|---|---|---|
| `app/(tabs)/explore.tsx` | 빈 화면 | 탭바에서 숨김 |
| `app/(tabs)/battle.tsx` | 빈 화면 | 탭바에서 숨김 |
| `app/(tabs)/art-issue.tsx` | 빈 화면 | 탭바에서 숨김 |
| `app/(tabs)/upload.tsx` | 빈 화면 | 탭바에서 숨김 |
| `app/artwork/[id].tsx` | id만 출력 | |
| `app/(auth)/role-select.tsx` | 구 진입 화면 | 미사용, 파일 보존 |

---

## Firestore 데이터 모델

### 현재 실제 사용 중

```
users/{uid}
  nickname: string
  ageGroup: '10대' | '20대' | '30대' | '40대+'
  artBackground: 'yes' | 'no'
  museumFrequency: '거의 안 감' | '1~2번' | '3번 이상'
  appPurpose: '작품을 감상하러 왔어요' | '내 작품의 의미를 나누고 싶어요'
  onboardingDone: true
```

### 계획 (미구현)

```
artworks/{artworkId}
  title: string
  artistId: string          ← users/{uid}
  artistName: string
  question: string          ← AI 도슨트 감상 질문
  imageUrl: string
  likeCount: number
  createdAt: timestamp

likes/{uid}_{artworkId}
  userId: string
  artworkId: string

bookmarks/{uid}/items/{artworkId}
  artworkId: string
  savedAt: timestamp

battles/{battleId}
  artworkA: string
  artworkB: string
  votesA: number
  votesB: number
  endsAt: timestamp

artIssues/{issueId}
  title: string
  content: string
  imageUrl: string
  publishedAt: timestamp
```

---

## Firebase 설정 체크리스트

앱이 정상 동작하려면 Firebase 콘솔에서 아래가 활성화되어 있어야 한다.

- [ ] Authentication → Sign-in method → **Email/Password 활성화**
- [ ] Firestore Database → **생성됨**
- [ ] Firestore 보안 규칙:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

---

## 남은 작업 우선순위

### 단기 (핵심 기능 완성)

1. **홈 피드 — Firestore 실제 연동**
   - `src/services/artwork.service.ts` 생성
   - `getArtworks()` → Firestore `artworks` 컬렉션 조회
   - `home.tsx`의 목업 데이터를 실제 Firestore 데이터로 교체
   - 좋아요/북마크 Firestore 반영

2. **작품 상세 (`artwork/[id].tsx`)**
   - 전체화면 이미지
   - 제목, 작가명, 감상 질문
   - 좋아요 버튼 (실시간)

3. **마이 화면 — 실제 데이터 연동**
   - 로그인한 유저의 onboarding 데이터 표시
   - 저장한 작품 목록 (Firestore bookmarks)
   - 로그아웃 버튼

4. **작품 업로드 (`upload.tsx`)**
   - `expo-image-picker` 설치 필요
   - Firebase Storage 활성화 (`firebase.ts` 주석 해제)
   - 이미지 업로드 → Firestore 문서 생성

### 중기

5. **탐색 화면 (`explore.tsx`)**
   - 작품 그리드 (2열 FlatList)
   - 작가명 / 태그 필터

6. **배틀 화면 (`battle.tsx`)**
   - 두 작품 나란히
   - 탭으로 투표, 실시간 퍼센트

7. **Art Issue (`art-issue.tsx`)**
   - 큐레이터 아티클 목록 → 상세

### 장기

8. **AI 도슨트 연동**
   - Claude API (Anthropic) 연동
   - 작품별 감상 질문 생성
   - 대화형 인터페이스

9. **탭바에 숨겨진 화면들 복원**
   - 구현 완료 시 `_layout.tsx`에서 `href: null` 제거

---

## 알려진 기술 부채

| 항목 | 설명 |
|---|---|
| 목업 이미지 | `home.tsx`, `profile.tsx`의 picsum 이미지를 실제 Firestore 데이터로 교체 필요 |
| 에러 경계 | 네트워크 오류 시 fallback UI 없음 |
| 로딩 상태 | 피드 로딩 중 스켈레톤 UI 없음 |
| Firebase Storage | `firebase.ts`에 주석 처리됨 — 업로드 구현 시 활성화 |
| role-select.tsx | 구 흐름 파일, 향후 삭제 or 역할 선택 기능 재도입 시 활용 |
| 앱 재시작 시 강제 로그아웃 | 현재 의도적으로 매 시작마다 로그아웃 (`_layout.tsx`) — 추후 세션 유지 여부 결정 필요 |
