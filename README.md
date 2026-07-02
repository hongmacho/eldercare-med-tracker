# 어르신 약물 관리 앱 (Eldercare Medication Tracker)

고령층 사용자를 위한 약물 관리 앱입니다. 어르신은 쉽게 약 복용을 기록하고, 자녀/보호자는 실시간으로 어르신의 약 복용 현황을 확인할 수 있습니다.

## 기술 스택

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Database:** SQLite + Drizzle ORM
- **Authentication:** SMS 기반 인증 (향후 구현)

## 프로젝트 구조

```
src/
├── app/                          # Next.js App Router
│   ├── auth/                    # 인증 페이지
│   ├── elderly/                 # 어르신 앱
│   ├── caregiver/               # 보호자 앱
│   └── api/                     # API Routes
├── components/                  # 재사용 가능한 컴포넌트
├── db/                          # 데이터베이스 설정 및 스키마
└── lib/                         # 유틸리티 및 헬퍼
```

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 데이터베이스 초기화

```bash
npm run db:migrate
```

### 3. 개발 서버 실행

```bash
npm run dev
```

앱은 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

## 빌드 및 배포

### 빌드

```bash
npm run build
```

### 타입 체크

```bash
npx tsc --noEmit
```

### 린트

```bash
npm run lint
```

## 주요 기능

### Sprint 0: 프로젝트 셋업 ✅
- [x] Next.js 16 + TypeScript 설정
- [x] Tailwind CSS v4 고대비 테마 설정
- [x] SQLite + Drizzle ORM 초기화
- [x] 기본 레이아웃 및 로그인 페이지
- [ ] SMS 인증 API 구현
- [ ] 접근성 기본 설정

### Sprint 1: 어르신 앱 - 복약 기록 & 대시보드
- 복약 기록 저장/조회
- 복약 이력 조회
- 약물 추가 기능

### Sprint 2: 음성 안내 & 검색
- TTS/STT 통합
- 약물 검색 기능

### Sprint 3: 정기 복용 알림
- 웹 푸시 알림
- 서비스 워커 등록

### Sprint 4: 보호자 앱 & 실시간 공유
- 보호자 대시보드
- WebSocket 실시간 동기화

### Sprint 5: 고급 기능
- QR 코드 스캔
- 응급 호출 기능

### Sprint 6: 배포
- 성능 최적화
- 규제 대응

## 접근성 (WCAG AAA)

이 앱은 고령층 사용자를 위해 설계되었으며, WCAG 2.2 AAA 기준을 준수합니다:

- 18pt 이상 글꼴
- 7:1 이상 명도비
- 48px 이상 터치 타겟
- 단순한 한국어 UI

## 개발 가이드

### 환경 변수 설정

`.env.local` 파일을 생성하고 다음을 설정하세요:

```env
DATABASE_URL=./eldercare.db
NODE_ENV=development
```

### 코드 스타일

- TypeScript 사용
- Immutable 패턴 준수
- Repository 패턴 사용
- 명시적 에러 처리

### 테스트

모든 새 기능은 최소 80%의 테스트 커버리지를 목표로 합니다.

## 보안

- 모든 사용자 데이터는 암호화되어 저장됩니다
- HTTPS 필수
- 환경 변수에는 민감한 정보를 저장하지 않습니다
- 정기적인 보안 감사를 실시합니다

## 규제 준수

이 앱은 한국의 의료법 및 개인정보보호법을 준수합니다.

**중요:** 이 앱은 의료기기가 아니며, 의료 조언을 제공하지 않습니다.

## 라이센스

Private

## 문의

문제나 제안이 있으시면 개발팀에 연락해주세요.
