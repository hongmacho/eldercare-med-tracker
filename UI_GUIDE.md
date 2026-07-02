# 어르신 약물 관리 앱 - UI/UX 설계 가이드

**문서 버전:** 1.0  
**작성일:** 2026-07-02  
**대상:** Next.js 16 · shadcn/ui (Tailwind v4) 구현팀  
**접근성 레벨:** WCAG 2.2 AAA (고령층 특화)

---

## 목차

1. [설계 철학](#설계-철학)
2. [접근성 원칙](#접근성-원칙)
3. [색상 팔레트](#색상-팔레트)
4. [타이포그래피](#타이포그래피)
5. [shadcn/ui 컴포넌트 매핑](#shadcnui-컴포넌트-매핑)
6. [레이아웃 그리드 & 간격](#레이아웃-그리드--간격)
7. [어르신 앱 페이지 설계](#어르신-앱-페이지-설계)
8. [보호자 앱 페이지 설계](#보호자-앱-페이지-설계)
9. [상태 디자인 (Empty/Loading/Error)](#상태-디자인-emptyloadingerror)
10. [컴포넌트 상세 설계](#컴포넌트-상세-설계)
11. [인터랙션 & 애니메이션](#인터랙션--애니메이션)
12. [다크 모드 지원](#다크-모드-지원)

---

## 설계 철학

### 핵심 가치

**"어르신이 2-3회 사용으로 익힐 수 있는 직관적 인터페이스"**

- **명확성 우선:** 모든 요소가 기능의 목적을 명확히 전달
- **최소 인지 부하:** 네비게이션 3개 이하, 한 화면에 1-2개 주요 액션
- **신뢰감:** 큰 글씨, 높은 대비, 예측 가능한 배치
- **감정적 연결:** 보호자 실시간 알림이 "매일 쓸 이유"

### 디자인 제약

| 제약 | 이유 | 구현 |
|------|------|------|
| **글꼴 크기 18pt 이상** | 노안 + 백내장 사용자 | 본문 18pt, 제목 24pt+ |
| **명도비 7:1 이상** | WCAG AAA, 황반변성 대응 | 검정/흰색 기본, 회색 배제 |
| **터치 버튼 48px 이상** | 손떨림 고려 | 최소 48x48px, 스페이싱 8px |
| **메뉴 3개 이하** | 인지 부하 경감 | 하단 탭/상단 버튼만 사용 |
| **한국어만** | 초기 지역화 범위 | 모든 텍스트 한국어 |

---

## 접근성 원칙

### 시각 접근성 (Sight)

#### 색상 대비

```css
/* WCAG AAA 명도비 7:1 이상 준수 */
--text-primary: #000000;           /* 명도비 21:1 (흰색 배경) */
--text-secondary: #333333;         /* 명도비 12.6:1 */
--text-disabled: #666666;          /* 피하기: 명도비 3:1 미만 */

--bg-primary: #FFFFFF;             /* 배경: 흰색 */
--bg-secondary: #F5F5F5;           /* 밝은 회색 배경 */
--bg-dark: #1A1A1A;                /* 다크 모드 */
```

**금지 사항:**
- ❌ 회색 텍스트 (읽기 어려움)
- ❌ 밝은 파랑 + 밝은 배경 조합
- ❌ 색상으로만 정보 전달 ("빨간 약" → "약A (빨강)")

#### 글꼴 선택

```css
/* Noto Sans KR: 한글 가독성 높음 */
font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;

/* 글꼴 크기 */
--font-xs: 14px;       /* 라벨, 힌트 (피하기) */
--font-sm: 16px;       /* 버튼 텍스트, 부제 */
--font-base: 18px;     /* 본문, 입력 필드 */
--font-lg: 20px;       /* 소제목 */
--font-xl: 24px;       /* 제목 */
--font-2xl: 32px;      /* 대제목 */

/* 줄 높이: 가독성 */
line-height: 1.6;      /* 본문 */
line-height: 1.3;      /* 제목 */
```

#### 아이콘 & 이미지

- 최소 크기: 44x44px (선택 가능), 48x48px (버튼)
- 텍스트 라벨 필수 (아이콘만으로 정보 전달 금지)
- 예: `[약 아이콘] 약 먹음` (O) vs `[약 아이콘]` (X)

### 청각 접근성 (Hearing)

#### 음성 안내

- 모든 음성 알림 → 텍스트 자막 동시 표시
- 예: TTS "아침 9시에 혈압약을 먹을 시간입니다" + 팝업 텍스트
- 진동 피드백 (음성만 의존 금지)

### 운동 접근성 (Motor)

#### 터치 타겟

```
최소 크기: 44x44px (Apple HIG)
버튼 권장: 48x48px (고령층)
간격: 최소 8px (실수 방지)

예시:
┌──────┐  8px  ┌──────┐
│ 48px │       │ 48px │
│  ×   │───────│  ×   │
│ 48px │       │ 48px │
└──────┘       └──────┘
```

#### 입력 간소화

- 텍스트 입력 최소화 (음성, 자동완성 활용)
- 드롭다운 > 텍스트 입력
- 예: "약 먹음" 버튼 1개 > "언제 먹었나요?" 시간 입력

#### 손떨림 대응

- "실행 취소" 버튼 배치 (위험한 액션 후)
- 더블 탭 확인 (삭제 기능)
- 예: "삭제" 클릭 → "정말 삭제하시겠어요?" 재확인

### 인지 접근성 (Cognition)

#### 네비게이션

- **어르신 앱:** 하단 탭 3개 (📋 기록 | 🔍 약 찾기 | ⚙️ 설정)
- **보호자 앱:** 하단 탭 4개 (홈 | 통계 | 알림 | 설정)
- 최대 3단계 이내 클릭으로 목표 도달

#### 언어

- 의료 용어 최소화
  - ❌ "복약 이력 조회"
  - ✅ "지난 약 먹은 기록"
- 명확한 에러 메시지
  - ❌ "유효성 검사 실패"
  - ✅ "약을 선택해주세요"

#### 일관성

- 모든 화면에서 네비게이션 위치 동일
- 같은 액션은 같은 버튼 색상/위치
- 예: "저장" 버튼은 항상 파랑 + 오른쪽 하단

---

## 색상 팔레트

### CSS 변수 정의

```css
/* :root 또는 tailwind.config.ts에서 정의 */

:root {
  /* 기본 색상 */
  --color-primary: #2563eb;        /* 파랑 - 주요 액션 (저장, 약 먹음 X) */
  --color-primary-dark: #1e40af;   /* 파랑 다크 - 호버 */
  --color-primary-light: #60a5fa;  /* 파랑 라이트 - 비활성 */

  --color-success: #16a34a;        /* 초록 - 완료, 복약함 */
  --color-success-light: #86efac;  /* 초록 라이트 - 배경 */

  --color-warning: #dc2626;        /* 빨강 - 응급, 삭제, 누락 */
  --color-warning-light: #fca5a5;  /* 빨강 라이트- 배경 */

  --color-info: #0891b2;           /* 청록 - 정보 메시지 */
  --color-info-light: #a5f3fc;     /* 청록 라이트- 배경 */

  /* 배경 */
  --color-bg-white: #FFFFFF;
  --color-bg-light: #F5F5F5;       /* 카드 배경 */
  --color-bg-lighter: #FAFAFA;     /* 섹션 배경 */
  --color-bg-dark: #1A1A1A;        /* 다크 모드 */

  /* 텍스트 */
  --color-text-primary: #000000;   /* 명도비 21:1 */
  --color-text-secondary: #333333; /* 명도비 12.6:1 */
  --color-text-tertiary: #666666;  /* 명도비 4:1 (피하기) */
  --color-text-disabled: #999999;  /* 비활성 텍스트 */
  --color-text-dark: #FFFFFF;      /* 다크 모드 텍스트 */

  /* 테두리 */
  --color-border: #E5E5E5;
  --color-border-dark: #333333;

  /* 상태별 색상 */
  --color-taken: #16a34a;          /* 복약함 - 초록 */
  --color-missed: #dc2626;         /* 복약 안함 - 빨강 */
  --color-pending: #f59e0b;        /* 예정 - 주황 */
}
```

### Tailwind v4 설정 예시

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          500: '#2563eb',  // 주요 파랑
          600: '#1e40af',
          900: '#172554',
        },
        success: {
          50: '#f0fdf4',
          500: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50: '#fef2f2',
          500: '#dc2626',
          700: '#b91c1c',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          400: '#9ca3af',
          900: '#111827',
        },
      },
      fontSize: {
        base: '18px',    // 기본 18pt
        lg: '20px',
        xl: '24px',
        '2xl': '32px',
      },
      spacing: {
        4: '16px',       // 기본 간격
        6: '24px',
        8: '32px',
      },
    },
  },
};
```

### 색상 사용 규칙

| 요소 | 색상 | 예 |
|------|------|-----|
| **주요 버튼** | 파랑 (#2563eb) | [약 먹음], [저장하기], [로그인] |
| **긴급 버튼** | 빨강 (#dc2626) | [도움이 필요해요], [삭제하기] |
| **성공 상태** | 초록 (#16a34a) | ✓ 복약함, "저장되었습니다" |
| **경고 상태** | 주황 (#f59e0b) | ⚠️ 복약 누락, "아직 복약하지 않음" |
| **배경** | 흰색 (#FFFFFF) 또는 밝은 회색 (#F5F5F5) | 카드, 섹션 |
| **텍스트** | 검정 (#000000) 또는 짙은 회색 (#333333) | 모든 읽기 텍스트 |

---

## 타이포그래피

### 글꼴 스택

```css
/* Noto Sans KR: Google Fonts에서 제공 */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap');

body {
  font-family: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 18px;
  line-height: 1.6;
  color: #000000;
}
```

### 텍스트 스타일 정의

#### 제목 (Heading)

```
H1 - 대제목 (페이지 상단)
  크기: 32px
  굵기: 700 (Bold)
  줄높이: 1.3
  예: "어르신 약 관리", "어르신 건강 현황"

H2 - 소제목 (섹션)
  크기: 24px
  굵기: 700
  줄높이: 1.3
  예: "오늘의 약", "약물별 통계"

H3 - 소항목
  크기: 20px
  굵이: 600 (SemiBold)
  줄높이: 1.4
  예: "혈압약", "2026년 7월"
```

#### 본문 (Body)

```
Body Regular
  크기: 18px (기본)
  굵기: 400 (Regular)
  줄높이: 1.6
  예: 약물 설명, 메시지

Body Emphasis
  크기: 18px
  굵기: 600 (SemiBold)
  예: 카드 제목, 상태 메시지

Small (피하기, 필요할 때만)
  크기: 16px
  굵기: 400
  줄높이: 1.5
  예: 보조 텍스트, 라벨

Label
  크기: 16px
  굵기: 500
  예: 폼 라벨, 버튼 텍스트
```

### 글꼴 테스트

모든 화면에서 다음을 검증:

- [ ] 본문 텍스트 18px 이상
- [ ] 제목 24px 이상
- [ ] 줄높이 1.5 이상
- [ ] 문자 간격 (letter-spacing) 정상 (변형 금지)
- [ ] 텍스트 그림자 금지 (읽기 어려움)

---

## shadcn/ui 컴포넌트 매핑

### 설치 컴포넌트 목록

| 컴포넌트 | 용도 | 주요 수정사항 | 상태 |
|---------|------|-------------|------|
| **Button** | 모든 버튼 | 크기 48px, 글꼴 18px | 필수 |
| **Card** | 카드 컨테이너 | 기본값 사용 | 필수 |
| **Input** | 텍스트 입력 | 크기 18px, 라벨 필수 | 필수 |
| **Checkbox** | 체크박스 | 크기 24px | 선택 |
| **Radio** | 라디오 버튼 | 크기 24px | 선택 |
| **Select** | 드롭다운 | 글꼴 18px, 옵션 44px 높이 | 필수 |
| **Modal** (Dialog) | 모달 창 | 최소 높이 제약 제거 | 필수 |
| **Toast** | 토스트 알림 | 큰 텍스트, 음성 알림 + 텍스트 | 필수 |
| **Avatar** | 사용자 아바타 | 최소 44x44px | 선택 |
| **Badge** | 상태 배지 | 글꼴 16px, 스타일 명확 | 필수 |
| **Tabs** | 탭 네비게이션 | 탭 높이 56px, 아이콘 24px | 필수 |
| **Progress** | 진행률 바 | 높이 8px, 명확한 색상 | 필수 |
| **Separator** | 구분선 | 기본값 사용 | 선택 |

### 사용 금지 컴포넌트

- ❌ Tooltip (작은 글꼴)
- ❌ Popover (복잡한 상호작용)
- ❌ Dropdown Menu (다단계 네비게이션)
- ❌ Sheet/Drawer (모바일 전용, 혼동 우려)

### 커스텀 컴포넌트 (shadcn/ui 기반)

#### 1. AccessibleButton (Button 확장)

```typescript
// components/ui/AccessibleButton.tsx
import * as React from "react"
import { Button } from "@/components/ui/button"

export interface AccessibleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg"  // sm: 44px, md: 48px (기본), lg: 56px
  variant?: "primary" | "success" | "warning" | "secondary"
  ariaLabel?: string         // 스크린 리더용
}

export const AccessibleButton = React.forwardRef<
  HTMLButtonElement,
  AccessibleButtonProps
>(({ className, size = "md", variant = "primary", ariaLabel, ...props }, ref) => (
  <Button
    ref={ref}
    className={`
      ${size === "sm" ? "h-11 px-6 text-base" : ""}
      ${size === "md" ? "h-12 px-8 text-lg" : ""}
      ${size === "lg" ? "h-14 px-10 text-xl" : ""}
      ${variant === "primary" ? "bg-blue-600 hover:bg-blue-700" : ""}
      ${variant === "success" ? "bg-green-600 hover:bg-green-700" : ""}
      ${variant === "warning" ? "bg-red-600 hover:bg-red-700" : ""}
      font-semibold
      ${className}
    `}
    aria-label={ariaLabel}
    {...props}
  />
))
```

#### 2. AccessibleCard (Card 확장)

```typescript
// components/ui/AccessibleCard.tsx
import * as React from "react"
import { Card } from "@/components/ui/card"

export interface AccessibleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  subtitle?: string
  ariaLabel?: string
}

export const AccessibleCard = React.forwardRef<
  HTMLDivElement,
  AccessibleCardProps
>(({ className, title, subtitle, ariaLabel, children, ...props }, ref) => (
  <Card
    ref={ref}
    className={`p-6 ${className}`}
    aria-label={ariaLabel}
    role="article"
    {...props}
  >
    {title && <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>}
    {subtitle && <p className="text-base text-gray-600 mb-4">{subtitle}</p>}
    {children}
  </Card>
))
```

#### 3. MedicationCard (약물 정보 카드)

```typescript
// components/elderly/MedicationCard.tsx
import { AccessibleCard } from "@/components/ui/AccessibleCard"
import { AccessibleButton } from "@/components/ui/AccessibleButton"
import { Badge } from "@/components/ui/badge"

interface MedicationCardProps {
  name: string
  time: string
  dosage: string
  status: "taken" | "pending" | "missed"
  onTake: () => void
}

export function MedicationCard({
  name,
  time,
  dosage,
  status,
  onTake,
}: MedicationCardProps) {
  const statusLabel = {
    taken: "✓ 복용함",
    pending: "🔔 아직 아님",
    missed: "⚠️ 복용 안함",
  }

  const statusColor = {
    taken: "bg-green-100 text-green-900",
    pending: "bg-yellow-100 text-yellow-900",
    missed: "bg-red-100 text-red-900",
  }

  return (
    <AccessibleCard
      title={name}
      subtitle={`${dosage} · ${time}`}
      className="min-h-32 flex flex-col justify-between"
      ariaLabel={`${name} 약물 카드, 상태: ${statusLabel[status]}`}
    >
      <div>
        <Badge className={`text-base px-3 py-2 ${statusColor[status]}`}>
          {statusLabel[status]}
        </Badge>
      </div>

      {status !== "taken" && (
        <AccessibleButton
          onClick={onTake}
          variant="success"
          size="md"
          ariaLabel={`${name} 약물 복용 기록`}
        >
          약 먹음
        </AccessibleButton>
      )}
    </AccessibleCard>
  )
}
```

---

## 레이아웃 그리드 & 간격

### 그리드 시스템

```css
/* 8px 기반 그리드 */
:root {
  --spacing-xs: 4px;       /* 매우 좁은 간격 (피하기) */
  --spacing-sm: 8px;       /* 요소 간 최소 간격 */
  --spacing-md: 16px;      /* 기본 섹션 간격 */
  --spacing-lg: 24px;      /* 섹션 구분 간격 */
  --spacing-xl: 32px;      /* 큰 섹션 간격 */
  --spacing-2xl: 48px;     /* 페이지 구분 간격 */
}

/* Tailwind: p-4, p-6, p-8, p-12, p-16 */
```

### 안전 영역 (Safe Area)

```css
/* 모바일 디바이스에서 상단/하단 안전 영역 고려 */
.page-container {
  padding-top: max(1rem, env(safe-area-inset-top));    /* 상단 노치 */
  padding-bottom: max(4rem, env(safe-area-inset-bottom)); /* 하단 홈 버튼 */
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}

/* 네비게이션 바 높이 */
.bottom-nav {
  height: 64px;    /* 터치 타겟 56px + 패딩 */
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
}
```

### 반응형 레이아웃

```css
/* 모바일 우선 */
@media (min-width: 640px) {
  /* sm: 스마트폰 가로 */
  .card {
    width: 100%;
    padding: 1.5rem;
  }
}

@media (min-width: 768px) {
  /* md: 타블릿 */
  .card-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}
```

---

## 어르신 앱 페이지 설계

### 1. 로그인 화면 (`/auth/login`)

#### 레이아웃

```
┌─────────────────────────┐
│                         │
│    어르신 약 관리       │  H1, 32px, 중앙
│    약을 먹고 안심하세요  │  Body, 18px, 중앙, 회색
│                         │
├─────────────────────────┤
│                         │
│  [ 핸드폰 번호 입력 ]   │  Input, 18px
│  010-1234-5678         │
│                         │
│ 인증 번호를 문자로      │  Body, 18px, 보조 설명
│ 받으실 거예요          │
│                         │
│  [인증 번호 받기]       │  Button (48x48px), 파랑
│                         │
├─────────────────────────┤
│ 기존 사용자이신가요?    │  Body, 18px
│ [로그인]                │  Link
│                         │
└─────────────────────────┘
```

#### 설계 요소

- **하단 집중:** 입력 필드는 화면 하반부 (팝업 키보드 고려)
- **한 입력만:** 핸드폰 번호만 입력 (간소화)
- **명확한 안내:** "인증 번호를 받으실 거예요" (불안감 해소)
- **진행 상황:** 2단계 표시 (1/2 - 핸드폰 입력 / 2/2 - 인증 코드)

#### 상태 관리

```
상태 1: 초기
  - [인증 번호 받기] 버튼 활성화 (입력 유효할 때)

상태 2: 로딩
  - [인증 번호 받기] → "잠깐만요..." (비활성)
  - 스피너 표시

상태 3: 성공
  - "문자로 발송되었습니다"
  - 인증 코드 입력 화면으로 이동

상태 4: 오류
  - "인터넷 연결을 확인해주세요"
  - [다시 시도] 버튼
```

### 2. 대시보드 (`/elderly/dashboard`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]        오늘의 약   [🔊 ON]  │  Header: 뒤로가기, 제목, 음성토글
├─────────────────────────────────┤
│                                 │
│  [ 혈압약 ]        [ 당뇨약 ]  │
│  아침 9시          점심 12시
│  ✓ 복용함         🔔 아직
│  [약 먹음]        [약 먹음]    │  MedicationCard × N (1-2 열)
│                                 │
│  [ 감기약 ]                     │
│  저녁 6시                       │
│  ⚠️ 안 먹음                     │
│  [약 먹음]                      │
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │  Bottom Navigation (56px 높이)
└─────────────────────────────────┘
```

#### 컴포넌트

- **MedicationCard:** 약명, 시간, 상태, 버튼 포함 (한 카드 최소 120px 높이)
- **VoiceToggle:** 음성 안내 ON/OFF (우상단)
- **BottomNav:** 3개 탭 (각 56px 높이, 터치 타겟 48px)

#### 상호작용

- "약 먹음" 클릭 → 확인 모달
  ```
  "혈압약을 먹었어요"
  [맞습니다]  [취소]
  ```
- 음성 안내 ON → 대시보드 로드 시 자동 재생
  ```
  "오늘의 약은 혈압약, 당뇨약, 감기약입니다"
  ```

### 3. 복약 이력 (`/elderly/history`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]        복약 이력      [≡]   │  Header
├─────────────────────────────────┤
│  [< 지난주]  [이번주]  [다음주>]  │  날짜 네비게이션 (버튼, 중앙)
├─────────────────────────────────┤
│ 7월 1일 (월)                    │  날짜 헤더
│                                 │
│ ✓ 혈압약 · 아침 9:30           │  복약 아이템 (18px)
│ ✓ 당뇨약 · 점심 12:15          │
│ ⚠️ 감기약 · 저녁 6시 (안 먹음)  │
│                                 │
│ 7월 2일 (화)                    │
│                                 │
│ ✓ 혈압약 · 아침 9:00           │
│ ⚠️ 당뇨약 · 점심 (기록 없음)   │
│ ...                             │
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 상태 표시

| 상태 | 아이콘 | 색상 | 텍스트 |
|------|--------|------|--------|
| 복용함 | ✓ | 초록 | "복용함" |
| 안함 | ⚠️ | 빨강 | "복용 안함" |
| 기록 없음 | - | 회색 | "(기록 없음)" |

### 4. 약 검색 (`/elderly/search`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]        약 찾기        [×]   │  Header
├─────────────────────────────────┤
│                                 │
│  [🎤 약 이름 말씀해주세요]      │  Voice Input Button (48px 높이)
│                                 │
│  또는                           │  Body, 18px, 중앙
│                                 │
│  [약 이름 입력 .............]   │  Text Input (18px)
│                                 │
├─────────────────────────────────┤
│ 검색 결과                       │  H3, 24px
│                                 │
│ • 혈압약 (복용 중)              │  Link, 18px
│ • 혈압약 (처방약)               │
│ • ...                           │
│                                 │
│ [이 약을 먹었어요]              │  Button, 48px, 초록
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 음성 입력 상태

```
상태 1: 대기
  - [🎤 약 이름 말씀해주세요] 버튼

상태 2: 청취 중
  - [🎙️ 듣고 있어요...] 동적 표시
  - 마이크 아이콘 애니메이션 (맥박)

상태 3: 처리 중
  - "혈압약 인식했습니다" 텍스트
  - [다시 듣기] 버튼

상태 4: 검색 결과
  - "혈압약과 일치하는 약물" 표시
  - 약물 목록 표시
```

### 5. 긴급 연락처 (`/elderly/emergency-contacts`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]      긴급 연락처             │  Header
├─────────────────────────────────┤
│                                 │
│  [🚨 도움이 필요해요]            │  Button (56px, 빨강, 매우 큼)
│                                 │
│  설명: 자녀에게 도움을 요청     │  Body, 18px, 중앙
│        합니다                   │
│                                 │
├─────────────────────────────────┤
│ 긴급 연락처 목록                 │  H2, 24px
│                                 │
│ [📞 아들 - 010-1234-5678]      │  Button, 48px 높이
│ [📞 딸 - 010-9876-5432]        │
│ [📞 간병사 - 02-123-4567]      │
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 상호작용

- "[🚨 도움이 필요해요]" 클릭 → 확인 모달
  ```
  어머니께 도움을 요청합니다
  [확인]  [취소]
  ```
- "[📞 아들]" 클릭 → 전화 앱 실행 (tel: URI)

### 6. 설정 (`/elderly/settings`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]          설정                │  Header
├─────────────────────────────────┤
│                                 │
│ 알림 설정                       │  Section Header, 24px
│ ────────────────────────────     │
│ 알림 시간                       │  Label, 18px
│ [오전 9:00]  [오후 2:00] [저녁 7:00] │ Time Buttons
│                                 │
│ [+ 시간 추가]                   │  Link, 18px
│                                 │
├─────────────────────────────────┤
│                                 │
│ 음성 안내 설정                   │  Section Header
│ ────────────────────────────     │
│ 음성 속도                       │  Label
│ [느림 - 보통 - 빠름]            │  Radio Group, 18px
│                                 │
│ 음성 음량                       │  Label
│ [────────●───────] 중간          │  Slider (큼)
│                                 │
├─────────────────────────────────┤
│ 보호자 추가                     │  Section Header
│ ────────────────────────────     │
│ [QR 코드 표시] [코드 입력]      │  Buttons, 48px
│                                 │
├─────────────────────────────────┤
│                                 │
│ [로그아웃]                       │  Button, 48px, 회색
│                                 │
└─────────────────────────────────┘
```

---

## 보호자 앱 페이지 설계

### 1. 대시보드 (`/caregiver/dashboard`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  어르신 건강 현황        [⚙️]    │  Header, 24px
├─────────────────────────────────┤
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 어머니 (이은주)             │ │
│ │                             │ │
│ │       [원형차트]            │ │  Card (ElderlyCareCard)
│ │       오늘 복약률: 83%      │ │
│ │                             │ │
│ │ 마지막 약: 11시 30분        │ │
│ │ ⚠️ 혈압약 안 먹음           │ │
│ │                             │ │
│ │ [상세보기]                  │ │  Button, 44px
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 아버지 (박영준)             │ │
│ │                             │ │
│ │       [원형차트]            │ │
│ │       오늘 복약률: 100%     │ │
│ │                             │ │
│ │ 마지막 약: 14시 45분        │ │
│ │ ✓ 모두 복용함              │ │
│ │                             │ │
│ │ [상세보기]                  │ │
│ └─────────────────────────────┘ │
│                                 │
│ [+ 어르신 추가]                 │  Button, 48px, 파랑
│                                 │
├─────────────────────────────────┤
│ 홈 │ 통계 │ 알림 │ 설정         │  Bottom Navigation
└─────────────────────────────────┘
```

#### ElderlyCareCard 상세

```
┌──────────────────────────────────┐
│ 어머니 (이은주)                 │  H3, 20px, 굵음
├──────────────────────────────────┤
│                                  │
│        ╭─────────╮               │
│        │   83%   │  ← 원형차트   │  ComplianceChart (React)
│        │ 복약률  │  (초록, 작음) │
│        ╰─────────╯               │
│                                  │
│ 마지막 약: 11시 30분             │  Body, 18px
│                                  │
│ ⚠️ 혈압약 안 먹음                │  Warning Badge, 18px
│                                  │
│ [상세보기]                       │  Button, 44px
│                                  │
└──────────────────────────────────┘
```

### 2. 약물별 통계 (`/caregiver/statistics/:elderlyId`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]      어머니 복약 현황        │  Header
├─────────────────────────────────┤
│                                 │
│ 기간 선택                       │  Label, 18px
│ [<] 2026년 7월 [>]              │  Date Navigator
│                                 │
│ [월간뷰] [주간뷰]               │  Tab Buttons, 44px
│                                 │
├─────────────────────────────────┤
│                                 │
│ 약물별 복약률                   │  H2, 24px
│ ─────────────────────────────   │
│ 약 이름        복약률            │  Table Header, 18px
│                                 │
│ 혈압약    ████████░░ 85%        │  Progress Bar, 18px
│ 당뇨약    ███████░░░ 75%        │
│ 소화제    ██░░░░░░░░ 25%        │
│                                 │
├─────────────────────────────────┤
│                                 │
│ 월간 추이                       │  H2, 24px
│ [선 그래프 - Chart.js]          │
│                                 │
│ 6월: 78%                        │  Legend, 18px
│ 7월: 82%                        │
│                                 │
│ 지난달보다 ↑ 4% 증가했습니다   │  Insight, 초록, 18px
│                                 │
├─────────────────────────────────┤
│ 홈 │ 통계 │ 알림 │ 설정         │
└─────────────────────────────────┘
```

#### 차트 설계

**원형 차트 (ComplianceChart)**
```
크기: 140×140px
배경: 밝은 회색 (#F5F5F5)
복약함: 초록 (#16a34a)
미복약: 빨강 (#dc2626)
중앙: 큰 텍스트 (24px) "83%"
하단: "복약률" (18px)
```

**선 그래프 (TrendChart)**
```
높이: 240px
X축: 월 (6월, 7월, 8월)
Y축: 복약률 (0-100%)
선: 파랑 (#2563eb)
점: 파랑 (호버 시 확대)
격자: 밝은 회색
```

### 3. 복약 이력 (`/caregiver/history/:elderlyId`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]      어머니 이력             │  Header
├─────────────────────────────────┤
│                                 │
│ 날짜 선택                       │  Label
│ ┌────────────────────────┐      │
│ │ [달력 UI]              │      │
│ │ 2026년 7월             │      │
│ │ [1] [2] [3] [4] ...    │      │  선택된 날짜: 3 (진하게)
│ └────────────────────────┘      │
│                                 │
├─────────────────────────────────┤
│ 7월 3일 (목)                    │  H2, 24px
│                                 │
│ ✓ 혈압약 · 아침 9:15           │  복약 아이템, 18px
│   (약 정보)                     │
│                                 │
│ ✓ 당뇨약 · 점심 12:30          │
│                                 │
│ ⚠️ 감기약 · 저녁 6시 (기록 없음) │
│                                 │
├─────────────────────────────────┤
│ 홈 │ 통계 │ 알림 │ 설정         │
└─────────────────────────────────┘
```

### 4. 알림 로그 (`/caregiver/notifications`)

#### 레이아웃

```
┌─────────────────────────────────┐
│  [←]        알림 기록             │  Header
├─────────────────────────────────┤
│                                 │
│ 필터                           │  Label, 18px
│ [모두]  [복약함]  [미복약]  [응급] │  Tabs/Buttons, 44px
│                                 │
├─────────────────────────────────┤
│                                 │
│ 7월 2일 (화)                    │  Date Group, 20px, 굵음
│                                 │
│ ✓ 14:30 어머니가 혈압약을      │  Notification Item, 18px
│        먹었습니다               │
│   [읽음]                        │
│                                 │
│ ⚠️ 12:00 어머니의 당뇨약 복약  │
│        누락 (1시간 경과)        │
│   [읽음]                        │
│                                 │
│ 🚨 09:15 어머니가 도움 요청     │  Emergency Alert, 빨강
│   [긴급 호출]                   │
│                                 │
│ 7월 1일 (월)                    │
│ ...                             │
│                                 │
├─────────────────────────────────┤
│ 홈 │ 통계 │ 알림 │ 설정         │
└─────────────────────────────────┘
```

---

## 상태 디자인 (Empty/Loading/Error)

### 1. 빈 상태 (Empty State)

#### 첫 방문 (약물 없음)

```
┌─────────────────────────────────┐
│  [←]        오늘의 약             │
├─────────────────────────────────┤
│                                 │
│           [📋]                  │  Icon, 48px, 회색
│                                 │
│       아직 약물이 없어요        │  H2, 24px, 중앙
│                                 │
│    약물을 추가해주세요          │  Body, 18px, 중앙, 회색
│                                 │
│      [약물 추가하기]            │  Button, 48px, 파랑
│                                 │
│  또는 설정에서 보호자의         │  Body, 18px, 힌트
│  QR 코드를 스캔하세요           │
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 검색 결과 없음

```
┌─────────────────────────────────┐
│  [←]        약 찾기                │
├─────────────────────────────────┤
│                                 │
│  [🎤 약 이름 말씀해주세요]      │
│                                 │
│  검색어: "감기약"               │  Body, 18px
│                                 │
│           [🔍]                  │  Icon, 48px, 회색
│                                 │
│    일치하는 약물이 없어요       │  H2, 24px, 중앙
│                                 │
│  • 약 이름을 확인해주세요       │  Body, 18px
│  • 다른 이름으로 검색해주세요   │  • Tips, 18px
│                                 │
│      [약물 직접 추가하기]       │  Button, 48px
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 복약 이력 없음 (첫 주)

```
┌─────────────────────────────────┐
│  [←]        복약 이력             │
├─────────────────────────────────┤
│  [< 지난주]  [이번주]  [다음주>] │
├─────────────────────────────────┤
│                                 │
│           [📅]                  │  Icon, 48px, 회색
│                                 │
│      아직 복약 기록이 없어요     │  H2, 24px, 중앙
│                                 │
│    약물을 추가한 후            │  Body, 18px, 중앙
│    복약 버튼을 눌러주세요      │
│                                 │
│      [오늘의 약 보기]           │  Button, 48px
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

### 2. 로딩 상태 (Loading)

#### 데이터 로딩 중

```
┌─────────────────────────────────┐
│  [←]        오늘의 약             │
├─────────────────────────────────┤
│                                 │
│  [ ▓▓▓░░░░░░ ]                  │  Skeleton Card 1 (pulse)
│  [ ▓▓▓░░░░░░ ]                  │  Skeleton Card 2
│  [ ▓▓▓░░░░░░ ]                  │  Skeleton Card 3
│                                 │
│  잠깐, 약물을 불러오고 있어요  │  Body, 18px, 중앙 (선택사항)
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### Skeleton 구성

```typescript
// components/LoadingCard.tsx
export function LoadingCard() {
  return (
    <div className="bg-gray-200 animate-pulse rounded-lg p-6 mb-4" style={{ height: '120px' }}>
      <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>
      <div className="h-12 bg-gray-300 rounded w-full"></div>
    </div>
  )
}
```

**CSS 애니메이션:**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

### 3. 에러 상태 (Error)

#### 네트워크 오류

```
┌─────────────────────────────────┐
│  [←]        오늘의 약             │
├─────────────────────────────────┤
│                                 │
│           [⚠️]                  │  Icon, 48px, 빨강
│                                 │
│    인터넷 연결을 확인해주세요   │  H2, 24px, 중앙
│                                 │
│  • Wi-Fi 또는 데이터 켜기       │  Body, 18px
│  • 신호 강도 확인               │  • Tips
│  • 앱 다시 시작하기             │
│                                 │
│      [다시 시도]                │  Button, 48px, 파랑
│      [홈으로]                   │  Button, 44px, 회색
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 서버 오류

```
┌─────────────────────────────────┐
│  [←]        복약 기록             │
├─────────────────────────────────┤
│                                 │
│           [❌]                  │  Icon, 48px, 빨강
│                                 │
│    일시적으로 서비스를         │  H2, 24px, 중앙
│    사용할 수 없습니다           │
│                                 │
│    잠깐 후에 다시 시도해주세요  │  Body, 18px
│                                 │
│      [다시 시도]                │  Button, 48px, 파랑
│                                 │
│  문제가 계속되면                │  Body, 16px, 힌트
│  고객 지원팀에 연락해주세요     │
│  02-1234-5678                   │
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### 권한 오류 (자신 데이터만 볼 수 있음)

```
┌─────────────────────────────────┐
│  [←]        접근 불가             │
├─────────────────────────────────┤
│                                 │
│           [🔒]                  │  Icon, 48px, 회색
│                                 │
│    이 데이터에 접근할 수      │  H2, 24px
│    없습니다                     │
│                                 │
│  어르신의 동의가 필요합니다      │  Body, 18px
│                                 │
│      [홈으로]                   │  Button, 48px
│                                 │
├─────────────────────────────────┤
│ 📋 기록  │  🔍 약찾기  │  ⚙️설정 │
└─────────────────────────────────┘
```

#### Toast 에러 메시지

```typescript
// 화면 하단 스나이드 (2-3초 표시)
┌─────────────────────────────────┐
│ ❌ 약을 선택해주세요            │  Toast, 18px, 빨강 배경
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ ✓ 복약이 기록되었습니다         │  Toast, 18px, 초록 배경
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ ⓘ 인터넷을 다시 확인해주세요  │  Toast, 18px, 파랑 배경
└─────────────────────────────────┘
```

---

## 컴포넌트 상세 설계

### 1. 버튼 (AccessibleButton)

#### 크기 변형

```
Small (44×44px):
  ├─ 패딩: 12px 16px
  ├─ 글꼴: 16px
  ├─ 용도: 부차 액션, 아이콘 버튼

Medium (48×48px) - 기본:
  ├─ 패딩: 16px 24px
  ├─ 글꼴: 18px
  ├─ 용도: 주요 액션, "약 먹음"

Large (56×56px):
  ├─ 패딩: 20px 32px
  ├─ 글꼴: 20px
  ├─ 용도: 매우 중요한 액션, "도움이 필요해요"
```

#### 상태

```
활성:
  ├─ 배경: --color-primary (#2563eb)
  ├─ 텍스트: #FFFFFF
  ├─ 커서: pointer
  ├─ 그림자: 없음 또는 subtle

호버:
  ├─ 배경: --color-primary-dark (#1e40af)
  ├─ 변환: scale(1.02) 선택사항

비활성:
  ├─ 배경: #D1D5DB (회색)
  ├─ 텍스트: #999999
  ├─ 커서: not-allowed
  ├─ 투명도: 0.6
```

### 2. 입력 필드 (Input)

#### 설계

```
높이: 48px
패딩: 16px
글꼴: 18px, Noto Sans KR
테두리: 1px solid #E5E5E5
모서리: 8px
포커스: 테두리 2px solid #2563eb

상태:
  정상: 밝은 회색 테두리
  포커스: 파랑 테두리, 그림자
  오류: 빨강 테두리, 오류 메시지 표시
  비활성: 회색 배경, 커서 not-allowed
```

#### 라벨

```
라벨 위 배치 (약물명 입력):
  ┌────────────────────┐
  │ 약물명 *          │  Label, 18px, 굵음
  │                   │
  │ [.............]   │  Input
  │                   │
  │ 약의 정확한 이름  │  Helper, 16px, 회색
  │ (선택사항)        │
  └────────────────────┘
```

### 3. 모달 (Dialog)

#### 레이아웃

```
┌─────────────────────────────────┐
│                                 │ 배경: 반투명 검정 (opacity: 0.5)
│  ┌───────────────────────────┐  │
│  │                           │  │
│  │  복약 확인                │  │ 제목, 24px, 중앙
│  │                           │  │
│  │ 혈압약을 먹었어요         │  │ 내용, 18px, 중앙
│  │                           │  │
│  │  [맞습니다]  [취소]       │  │ 버튼 2개, 각 48px, 가로 배치
│  │                           │  │
│  └───────────────────────────┘  │
│                                 │
│                                 │
└─────────────────────────────────┘
```

**주의:**
- ESC 키 닫기 비활성화 (실수 방지)
- 뒤로가기 버튼 동작 안 함 (전체 화면)
- 접근성: role="alertdialog", aria-labelledby, aria-describedby

### 4. 카드 (Card)

#### 구조

```
┌─────────────────────────────────┐
│                                 │
│  제목                           │  H3, 20px, 굵음
│  부제목 (선택)                  │  Body, 16px, 회색
│  ─────────────────────────────  │  구분선 (선택)
│                                 │
│  내용                           │  Body, 18px
│  • 약명                         │
│  • 시간                         │
│  • 상태                         │
│                                 │
│  [버튼]                         │  Button (선택)
│                                 │
└─────────────────────────────────┘

패딩: 24px
배경: #FFFFFF (밝은 배경) 또는 #F5F5F5 (어두운 배경)
테두리: 1px solid #E5E5E5
모서리: 12px
그림자: 0 1px 3px rgba(0, 0, 0, 0.1)
```

### 5. 탭 (Tabs)

#### 설계

```
┌──────────────────────────────────┐
│                                  │
│ [📋 기록] [🔍 약찾기] [⚙️ 설정] │  Bottom Navigation
│                                  │
└──────────────────────────────────┘

각 탭:
  ├─ 폭: 균등 분할 (3개 = 각 33%)
  ├─ 높이: 56px
  ├─ 터치 타겟: 48px (중앙)
  ├─ 아이콘: 24px
  ├─ 라벨: 16px, 중앙 정렬
  ├─ 여백: 8px (아이콘-라벨)

활성 상태:
  ├─ 배경: #F5F5F5
  ├─ 아이콘 색: #2563eb (파랑)
  ├─ 라벨 색: #2563eb

비활성 상태:
  ├─ 배경: #FFFFFF
  ├─ 아이콘 색: #999999
  ├─ 라벨 색: #999999
```

---

## 인터랙션 & 애니메이션

### 1. 페이지 전환

```
설정:
  ├─ 기본: 없음 (빠른 로딩)
  ├─ 선택사항: Fade-in (200ms)

코드:
  opacity: 0;
  animation: fadeIn 0.2s ease-in-out;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
```

### 2. 버튼 상호작용

```
클릭:
  1. 시각적 피드백 (배경 짙어짐)
  2. 0.2초 딜레이 없음 (즉시 응답)
  3. 로딩 상태 표시 (2초 이상 기다릴 때)

로딩 스피너:
  ├─ 아이콘 위치: 버튼 왼쪽
  ├─ 크기: 16px
  ├─ 애니메이션: 회전 (1초)
```

### 3. 음성 입력

```
상태 변화:
  대기 → "듣고 있어요..." → 처리 중 → 결과 표시

마이크 애니메이션:
  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.1); opacity: 0.7; }
    100% { transform: scale(1); opacity: 1; }
  }
  
  animation: pulse 1s infinite;
```

### 4. 토스트 알림

```
표시:
  ├─ 위치: 화면 하단 중앙 (bottom: 24px)
  ├─ 애니메이션: Slide-up (300ms)
  ├─ 표시 시간: 2초 (에러), 3초 (성공)

슬라이드업:
  @keyframes slideUp {
    from { transform: translateY(100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
```

---

## 다크 모드 지원

### CSS 변수 다크 모드

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg-white: #1A1A1A;
    --color-bg-light: #2D2D2D;
    --color-bg-lighter: #3D3D3D;
    
    --color-text-primary: #FFFFFF;
    --color-text-secondary: #E0E0E0;
    --color-text-tertiary: #999999;
    
    --color-border: #404040;
  }
}
```

### 구현 패턴

```typescript
// tailwind.config.ts
export default {
  darkMode: 'class', // 또는 'media'
  theme: {
    // ...
  },
};

// 사용
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  ...
</div>
```

---

## CSS 변수 완전 목록

```css
:root {
  /* 색상 */
  --color-primary: #2563eb;
  --color-primary-dark: #1e40af;
  --color-primary-light: #60a5fa;
  --color-success: #16a34a;
  --color-success-light: #86efac;
  --color-warning: #dc2626;
  --color-warning-light: #fca5a5;
  --color-info: #0891b2;
  --color-info-light: #a5f3fc;

  --color-bg-white: #FFFFFF;
  --color-bg-light: #F5F5F5;
  --color-bg-lighter: #FAFAFA;
  --color-bg-dark: #1A1A1A;

  --color-text-primary: #000000;
  --color-text-secondary: #333333;
  --color-text-tertiary: #666666;
  --color-text-disabled: #999999;
  --color-text-dark: #FFFFFF;

  --color-border: #E5E5E5;
  --color-border-dark: #333333;

  /* 상태 색상 */
  --color-taken: #16a34a;
  --color-missed: #dc2626;
  --color-pending: #f59e0b;

  /* 글꼴 */
  --font-xs: 14px;
  --font-sm: 16px;
  --font-base: 18px;
  --font-lg: 20px;
  --font-xl: 24px;
  --font-2xl: 32px;

  --font-family-base: 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;

  /* 간격 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;

  /* 모서리 반경 */
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;

  /* 그림자 */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 4px 6px rgba(0, 0, 0, 0.1);

  /* 전환 */
  --transition-fast: 0.15s ease-in-out;
  --transition-base: 0.2s ease-in-out;
  --transition-slow: 0.3s ease-in-out;
}
```

---

## 검증 체크리스트

모든 페이지가 다음을 만족해야 함:

### 접근성
- [ ] 모든 텍스트 18px 이상 (제목 24px+)
- [ ] 명도비 7:1 이상 (검정/흰색 사용)
- [ ] 모든 버튼 48×48px 이상
- [ ] 모든 아이콘에 텍스트 라벨
- [ ] aria-label, role 속성 완성
- [ ] 스크린 리더 테스트 통과 (NVDA, JAWS)
- [ ] 키보드 네비게이션 가능 (마우스 없이)

### 성능
- [ ] 페이지 로드 < 2초 (3G 환경)
- [ ] API 응답 < 500ms (p95)
- [ ] 이미지 최적화 (WebP, lazy loading)
- [ ] 번들 사이즈 < 500KB (gzip)

### 기능
- [ ] 로그인/인증 동작 확인
- [ ] 모든 버튼 클릭 시 피드백
- [ ] 모든 폼 입력 검증
- [ ] 에러 상황 테스트 (네트워크, 서버)
- [ ] 음성 입력/출력 테스트

### 일관성
- [ ] 모든 화면에서 네비게이션 위치 동일
- [ ] 같은 액션은 같은 색상/버튼
- [ ] 글꼴 스타일 일관성
- [ ] 간격 일관성 (8px 그리드)

---

## 향후 확장 (향후 Sprints)

### S2: 메시지 기능
- 보호자 ↔ 어르신 메시지
- 디자인: 채팅 UI (ChatMessage 컴포넌트)

### S3: 약물 상호작용 경고
- 두 약물 복용 시 경고 배지
- 디자인: Alert 컴포넌트 + 제목 배지

### S4: 보험 청구 통계
- 월간 복약률 기반 계산
- 디자인: 진행률 바 + 통계 테이블

---

## 결론

이 UI 가이드는 **고령층 사용자를 위한 WCAG AAA 수준의 접근성 표준**을 제시합니다.

**핵심 원칙:**
1. ✅ 18pt 이상 글꼴, 7:1 명도비
2. ✅ 48px 이상 터치 타겟
3. ✅ 3단계 이내 네비게이션
4. ✅ 명확한 한국어 텍스트

**구현 우선순위:**
1. **Phase 1 (Sprint 0-2):** 기본 레이아웃, 색상, 타이포그래피
2. **Phase 2 (Sprint 3-4):** 모든 컴포넌트 고대비 테마 적용
3. **Phase 3 (Sprint 5-6):** 접근성 감사 + 시니어 사용자 테스트

**배포 전 필수:**
- axe DevTools 점수 90+ 이상
- Lighthouse 접근성 95+
- 고령자 5명 이상 사용성 테스트 통과

---

**문서 작성:** Designer Agent  
**마지막 수정:** 2026-07-02  
**상태:** READY FOR IMPLEMENTATION
