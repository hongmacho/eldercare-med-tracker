# Eldercare Medication Tracker - ROADMAP

**문서 버전:** 1.0  
**작성일:** 2026-07-02  
**기술 스택:** Next.js 16 · shadcn/ui (Tailwind v4) · Drizzle ORM 0.45 + better-sqlite3  
**총 스프린트:** 7개 (Sprint 0 ~ Sprint 6)

---

## 📋 목차

1. [Executive Summary](#executive-summary)
2. [Sprint 계획 (Sprint 0-6)](#sprint-계획-sprint-0-6)
3. [데이터베이스 스키마](#데이터베이스-스키마)
4. [컴포넌트 & 라우트 구조](#컴포넌트--라우트-구조)
5. [기술 결정 근거](#기술-결정-근거)
6. [주요 아키텍처 결정 사항](#주요-아키텍처-결정-사항)

---

## Executive Summary

**프로젝트 목표:** 65세 이상 고령층을 위한 접근성-우선 약물 관리 앱 MVP 개발  
**핵심 가치:** Killer Feature = 어르신 약복용 → 자녀 즉시 알림 (실시간 신뢰감)  
**예상 기간:** 7개월 (28주)  
**팀 구성:** 백엔드(Next.js Full-Stack) + 접근성 검수자(WCAG AAA) + 규제 컨설턴트(병렬 진행)

**Must-Have Features 분배:**
- M1: 복약 기록 관리 (Sprint 1)
- M2: 약물 정보 자동 인식 (Sprint 5 - 초기는 수동)
- M3: 음성 안내 & 입력 (Sprint 2)
- M4: 정기 복용 알림 (Sprint 3)
- M5: 보호자 실시간 공유 (Sprint 4)
- M6: 건강 통계 대시보드 (Sprint 4)
- M7: 검색 & 필터 (Sprint 2)
- M8: 고대비 고접근성 UI (Sprint 0 ~ 6 병렬)
- M9: 낙상 감지 & 응급 호출 (Sprint 5 - "도움이 필요해요" 버튼만)

---

## Sprint 계획 (Sprint 0-6)

### **Sprint 0: 프로젝트 셋업 & 기초 인프라 (2주)**

**목표:** 개발 환경 구축, DB 초기화, 인증 시스템, 접근성 기반 설정

#### 태스크
- [ ] Next.js 16 + TypeScript 프로젝트 생성 (App Router)
- [ ] shadcn/ui + Tailwind v4 설정, 고대비 테마 구성
- [ ] SQLite + Drizzle ORM 초기화 (스키마 정의, 마이그레이션 설정)
- [ ] 인증 시스템: 핸드폰 번호 + 6자리 인증 코드 (SMS API 통합)
- [ ] 사용자 역할 분기 (elderly vs caregiver) 미들웨어
- [ ] 접근성 기본 설정: WCAG AAA 글꼴, 색상 대비, ARIA 레이블 템플릿
- [ ] 에러 추적 (Sentry) 통합
- [ ] 개발 & 프로덕션 환경 분리 (.env 구조)
- [ ] 규제 컨설턴트 계약, 의료법 검토 시작

#### 완료 기준
- ✅ `npm run dev` 실행 시 Next.js 서버 정상 구동
- ✅ 로그인 페이지 표시 (인증 미완성, 더미 데이터로 테스트)
- ✅ SQLite DB 마이그레이션 실행, 테이블 생성 확인
- ✅ axe DevTools로 접근성 점수 90+ 확인
- ✅ 규제 컨설턴트 초기 검토 의견 수렴

---

### **Sprint 1: 어르신 앱 - 복약 기록 & 대시보드 (3주)**

**목표:** 어르신 기본 UI 완성, 복약 기록 저장/조회 기능

#### 태스크
- [ ] 로그인/인증 구현 완료 (SMS 인증 코드 검증)
- [ ] 어르신 역할 사용자 초기화 (역할별 권한 설정)
- [ ] **어르신 대시보드 페이지** (`/elderly/dashboard`)
  - 오늘의 약 카드 (약명/시간/복약여부) 표시
  - "약 먹음" 버튼 (44x44px, 초록색)
  - 음성 안내 ON/OFF 토글
- [ ] **복약 기록 저장** API (`POST /api/medication-logs`)
  - medication_id, elderly_id, taken_at, recorded_at, status
  - 중복 기록 방지 (같은 약 같은 시간 2중 저장 금지)
- [ ] **복약 이력 조회** API & UI (`/elderly/history`)
  - 7일/30일 뷰 탭
  - 날짜별 약물 목록 + 복약 표시
  - 복약 수정/삭제 (24시간 이내만 가능)
- [ ] **약물 생성** 초기 UI (`/elderly/medications/add`)
  - 수동 약물 추가 (약명, 용량, 시간)
  - QR 스캔 placeholder (Sprint 5에서 구현)
- [ ] 접근성 검수: 글꼴 18pt, 색상 대비 7:1, 아이콘 44x44px
- [ ] Unit Tests: 복약 기록 저장, 중복 방지, 조회 로직 (80% 커버리지)

#### 완료 기준
- ✅ 어르신이 대시보드에서 약을 클릭 → "약 먹음" 기록 가능
- ✅ 복약 이력 페이지에서 지난 7일간의 복약 현황 조회 가능
- ✅ 복약 수정/삭제 기능 동작 (타임스탐프 기록)
- ✅ Lighthouse 접근성 점수 90+, WCAG AAA 자동 검사 통과
- ✅ 모든 API 응답 시간 < 500ms

---

### **Sprint 2: 음성 안내 & 검색 & 필터 (3주)**

**목표:** 음성 상호작용 구현, 약물 검색 기능

#### 태스크
- [ ] **TTS (Text-to-Speech) 통합** (Web Speech API)
  - 약물명, 용량, 복용법 읽기
  - 복약 기록 성공/실패 음성 피드백
  - 음성 속도/음량 조절 설정
  - 폴백: TTS 미지원 브라우저 → 자동 텍스트 표시
- [ ] **STT (Speech-to-Text) 통합** (Web Speech API)
  - 약물 검색: "혈압약" 말하기 → 음성 인식 후 자동 검색
  - 음성 입력 실패 시 수동 입력 제시
  - 한국어 음성 인식 테스트
- [ ] **약물 검색** API & UI (`/elderly/search`)
  - 텍스트 입력으로 약물명 검색
  - 한글 초성 검색 (Fuse.js 사용)
  - 검색 결과 자동완성
- [ ] **날짜 필터** UI
  - 1주/1개월/커스텀 범위 선택
  - Date picker (접근성 친화적)
- [ ] **상태 필터** (복약함/안함/누락)
  - 필터 조합 (예: "지난 주 혈압약 중 누락된 것")
- [ ] 접근성: 음성 버튼 크기 확대, 음성 실패 명확한 에러 메시지
- [ ] Integration Tests: 검색 결과 정확도, 필터 조합 로직 (80% 커버리지)

#### 완료 기준
- ✅ 어르신이 음성으로 "혈압약" 말하기 → 약물 검색 결과 표시
- ✅ 텍스트 검색 결과가 초성 검색(혈ㅂ약)으로도 조회 가능
- ✅ "지난 달 당뇨약 중 복약하지 않은 날" 필터 조합 작동
- ✅ TTS/STT 미지원 브라우저에서도 텍스트 입력으로 사용 가능
- ✅ 음성 응답 시간 < 1초 (STT 인식 제외)

---

### **Sprint 3: 정기 복용 알림 & 서비스 워커 (3주)**

**목표:** 푸시 알림 시스템 구현, 정기 복약 스케줄

#### 태스크
- [ ] **정기 복용 설정** UI & API
  - 약물별 복용 시간 설정 (아침/점심/저녁 or 커스텀 시간)
  - 반복 패턴 (매일/주중만/주말만/커스텀 요일 선택)
  - 알림 설정: 음성 + 화면 팝업
- [ ] **서비스 워커** 구현 (Web Push Notifications)
  - 서비스 워커 등록 & 푸시 권한 요청
  - 정기 알림 스케줄링 (지정된 시간에 푸시 발송)
  - 알림 수신 시 팝업 표시 + TTS 재생
  - 시스템 노티피케이션 연동 (데스크톱)
- [ ] **알림 스누즈** 기능
  - "5분 뒤 다시", "10분 뒤", "15분 뒤" 버튼
  - 스누즈 후 다시 알림 발송
- [ ] **알림 로그** 저장
  - notification_logs 테이블에 기록 (sent_at, read_at)
- [ ] 접근성: 알림 텍스트 + 음성 (청각 장애자를 위한 텍스트)
- [ ] E2E Tests: 정기 알림 발송 & 표시 시뮬레이션 (시간대 테스트)

#### 완료 기준
- ✅ 어르신이 "아침 9시에 혈압약" 설정 → 매일 오전 9시에 알림 발송
- ✅ 알림 클릭 후 "약 먹음" 버튼으로 직접 기록 가능
- ✅ 스누즈 기능으로 5분 뒤 재알림 가능
- ✅ 폐쇄 시에도 서비스 워커로 알림 수신 (백그라운드 실행)
- ✅ 저사양 기기에서도 알림 지연 < 3초

---

### **Sprint 4: 보호자 앱 & 실시간 공유 & 대시보드 (4주)**

**목표:** 보호자 UI 완성, 실시간 알림 시스템, 통계 대시보드

#### 태스크
- [ ] **보호자 로그인** (어르신과 동일 SMS 인증)
- [ ] **어르신 초대 & 공유**
  - 어르신 고유 초대 코드 생성 (6자리)
  - QR 코드 표시 & 스캔 기능
  - 보호자가 코드 입력 → 어르신과 연결
  - 복수 보호자 등록 (권한 관리: view_only or edit)
- [ ] **보호자 대시보드** (`/caregiver/dashboard`)
  - 모든 어르신의 오늘 복약률 카드 표시
  - 각 카드에 원형 차트 (복약률 %)
  - 마지막 복약 시간 표시
  - 복약 누락 약물 경고 (⚠️ 표시)
  - "어르신 추가" 버튼
- [ ] **실시간 공유** (WebSocket)
  - 어르신이 약 복용 기록 → 보호자 앱 2초 내 갱신
  - Fallback: 5초마다 Polling (WebSocket 미지원 환경)
  - 연결 상태 표시 (온라인/오프라인)
- [ ] **약물별 통계** (`/caregiver/statistics/:elderlyId`)
  - 월간 복약률 테이블 (약명 | 복약률 %)
  - 상위 3개 누락 약물 표시
  - 월간 추이 선 그래프 (Chart.js)
  - 월/주 뷰 전환
- [ ] **복약 이력** (`/caregiver/history/:elderlyId`)
  - 날짜 선택 (달력)
  - 일일 약물 목록 + 복약 시간
  - 복약 누락 약물 강조 표시
- [ ] **알림 로그** 페이지
  - 보호자가 수신한 모든 복약/응급 알림 기록
  - 알림 시간, 복약 여부, 읽음 표시
- [ ] 접근성: 보호자 UI도 18pt 글꼴, WCAG AAA 준수
- [ ] Integration Tests: WebSocket 실시간 동기화, 차트 데이터 정확도

#### 완료 기준
- ✅ 어르신이 약 복용 기록 → 보호자 대시보드 2초 내 갱신
- ✅ 보호자가 1명의 어르신 선택 → 월간 약물별 복약률 조회 가능
- ✅ 선 그래프로 지난 3개월 복약률 추이 확인 가능
- ✅ 복수 보호자 등록 후 각각 어르신 초대 코드로 공유 가능
- ✅ Lighthouse 접근성 점수 90+ (보호자 UI)

---

### **Sprint 5: 약물 정보 DB & QR 스캔 & 응급 호출 (3주)**

**목표:** 약물 정보 자동 인식, 응급 연락 기능 추가

#### 태스크
- [ ] **약물 정보 DB 구축**
  - 국내 처방약 1000개+ 임시 입력 (CSV 임포트)
  - 약명, 용량, 복용법, 이미지 URL 저장
  - 초기 MVP는 수동으로 약물 추가, API는 향후 (약국 API 연계)
- [ ] **QR 코드 스캔** UI (웹캠)
  - 약 패키지의 QR 코드 스캔
  - QR 데이터 → 약물 자동 검색 (qr_code 필드)
  - 일치하는 약물 자동 입력
  - 폴백: QR 스캔 실패 → 수동 입력 화면
- [ ] **약물 이미지 검색** (향후 Google Lens API)
  - 사진 촬영 → 약물 자동 인식 UI (Placeholder)
  - 초기 MVP는 비활성화, 문서만 작성
- [ ] **응급 호출** UI & API
  - 어르신 앱: "도움이 필요해요" 큰 빨간 버튼
  - 클릭 → 확인 팝업 (실수 방지)
  - 보호자에게 즉시 SMS + 푸시 알림 발송
  - 어르신 위치 공유 (선택사항, 초기는 비활성화)
- [ ] **긴급 연락처 관리** (`/elderly/emergency-contacts`)
  - 어르신이 자녀/간병사 연락처 등록
  - 연락처별 빠른 전화 버튼
- [ ] **단순 낙상 감지** (선택사항)
  - 가속도계 기반 낙상 감지 Placeholder
  - 실제 감지 미구현, "도움이 필요해요" 버튼으로 회피
- [ ] Accessibility Audit: WCAG AAA 자동 검사 + 시니어 5명 테스트

#### 완료 기준
- ✅ 어르신이 약 패키지 QR 스캔 → 약물 자동 입력
- ✅ "도움이 필요해요" 버튼 클릭 → 보호자에게 SMS + 푸시 동시 발송
- ✅ 약물 DB에서 1000개 이상의 약물 검색 가능
- ✅ 긴급 연락처 3명까지 등록 가능 (빠른 전화)
- ✅ WCAG AAA 감사 완료, 모든 이슈 해결 또는 문서화

---

### **Sprint 6: 데이터 내보내기 & 병원 제출용 & 성능 최적화 & 배포 (4주)**

**목표:** MVP 완성, 성능 최적화, 초기 배포 준비

#### 태스크
- [ ] **PDF 내보내기** (`/caregiver/export/:elderlyId`)
  - 복약 이력 PDF 다운로드 (병원 제공용)
  - 표 형식: 날짜 | 약물명 | 복약 여부
  - 월간/기간별 필터 가능
- [ ] **데이터 내보내기** 보안 & 감시
  - 모든 데이터 접근 로깅 (감사 추적)
  - PIPA 개인정보보호법 준수
- [ ] **성능 최적화**
  - 페이지 로드 시간 < 2초 (3G 환경)
  - API 응답 시간 < 500ms (p95)
  - 데이터베이스 인덱스 최적화
  - 이미지 최적화 (WebP, lazy loading)
  - 번들 사이즈 분석 & 불필요한 의존성 제거
- [ ] **모니터링 & 로깅**
  - Sentry 에러 추적 활성화
  - 사용자 세션 로깅 (Firebase Analytics 또는 커스텀)
  - 성능 메트릭 수집 (Core Web Vitals)
- [ ] **규제 대응**
  - 규제 컨설턴트 최종 검토
  - 이용약관 작성: "이 앱은 의료기기가 아닙니다" 명시
  - HIPAA/PIPA 준수 문서 작성
  - 데이터 암호화 (AES-256) 검증
- [ ] **배포 준비**
  - Vercel에 프로덕션 배포
  - 환경 변수 보안 설정 (.env.production)
  - SSL/TLS 인증서 설정
  - 자동 백업 설정 (SQLite)
- [ ] **품질 보증**
  - E2E 테스트 전체 주요 플로우 검증
  - 크로스 브라우저 테스트 (Chrome, Safari, Edge)
  - 접근성 최종 감사 (axe, WCAG AAA)
  - 성능 Lighthouse 90+ 달성
- [ ] **문서화**
  - API 문서 작성 (Swagger/OpenAPI)
  - 운영 가이드 (모니터링, 에러 처리)
  - 개발자 온보딩 문서

#### 완료 기준
- ✅ 복약 이력 PDF 다운로드 가능 (병원 제출 형식)
- ✅ 페이지 로드 시간 < 2초, API < 500ms
- ✅ Lighthouse 성능 90+, 접근성 95+
- ✅ Sentry로 모든 에러 추적 중
- ✅ Vercel 프로덕션 배포 완료, HTTPS 적용
- ✅ 규제 컨설턴트 최종 승인 (PIPA/의료법 준수)
- ✅ 시니어 사용자 5명 전체 플로우 테스트 통과

---

## 데이터베이스 스키마

### Drizzle ORM Schema (SQLite)

```typescript
// src/db/schema.ts
import { sqliteTable, text, integer, real, primaryKey } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

// 사용자 테이블
export const users = sqliteTable('users', {
  id: text('id').primaryKey(), // UUID
  phoneNumber: text('phone_number').unique().notNull(),
  name: text('name').notNull(),
  role: text('role', { enum: ['elderly', 'caregiver'] }).notNull(),
  birthYear: integer('birth_year'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

// 약물 테이블
export const medications = sqliteTable('medications', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  dosage: text('dosage'), // e.g., "500mg"
  frequency: text('frequency'), // e.g., "1일 3회"
  timeOfDay: text('time_of_day', { enum: ['morning', 'lunch', 'dinner', 'custom'] }).notNull(),
  customTime: text('custom_time'), // HH:mm 형식, timeOfDay='custom'일 때만 사용
  notes: text('notes'),
  qrCode: text('qr_code'),
  imageUrl: text('image_url'),
  isActive: integer('is_active', { mode: 'boolean' }).default(true),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

// 정기 복용 설정 테이블
export const medicationSchedules = sqliteTable('medication_schedules', {
  id: text('id').primaryKey(),
  medicationId: text('medication_id').notNull().references(() => medications.id, { onDelete: 'cascade' }),
  elderlyId: text('elderly_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  scheduledTime: text('scheduled_time').notNull(), // HH:mm 형식
  frequency: text('frequency', { enum: ['daily', 'weekdays', 'weekends', 'custom'] }).notNull(),
  customDays: text('custom_days'), // JSON: [0,2,4] = 월,수,금
  repeatPattern: text('repeat_pattern'), // 향후 확장용 (주 단위, 월 단위 등)
  enableNotification: integer('enable_notification', { mode: 'boolean' }).default(true),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// 복약 기록 테이블
export const medicationLogs = sqliteTable(
  'medication_logs',
  {
    id: text('id').primaryKey(),
    medicationId: text('medication_id').notNull().references(() => medications.id, { onDelete: 'cascade' }),
    elderlyId: text('elderly_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    takenAt: integer('taken_at', { mode: 'timestamp' }).notNull(), // 약을 먹은 시간
    recordedAt: integer('recorded_at', { mode: 'timestamp' }).notNull(), // 기록한 시간
    status: text('status', { enum: ['taken', 'missed', 'skipped'] }).notNull(),
    voiceRecorded: integer('voice_recorded', { mode: 'boolean' }).default(false),
    notes: text('notes'),
    createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
  },
  (table) => ({
    idx_elderly_taken: sql`CREATE INDEX idx_elderly_taken ON ${table.elderlyId}, ${table.takenAt}`,
  })
);

// 보호자 관계 테이블
export const caregiverRelations = sqliteTable('caregiver_relations', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  caregiverId: text('caregiver_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  permissionLevel: text('permission_level', { enum: ['view_only', 'edit'] }).default('view_only'),
  invitationCode: text('invitation_code').unique(),
  sharedAt: integer('shared_at', { mode: 'timestamp' }).notNull(),
  revokedAt: integer('revoked_at', { mode: 'timestamp' }),
});

// 알림 로그 테이블
export const notificationLogs = sqliteTable('notification_logs', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  caregiverId: text('caregiver_id').references(() => users.id, { onDelete: 'set null' }),
  medicationId: text('medication_id').references(() => medications.id, { onDelete: 'set null' }),
  eventType: text('event_type', { enum: ['taken', 'missed', 'emergency', 'reminder'] }).notNull(),
  sentAt: integer('sent_at', { mode: 'timestamp' }).notNull(),
  readAt: integer('read_at', { mode: 'timestamp' }),
  details: text('details'), // JSON: 추가 메타데이터
});

// 긴급 연락처 테이블
export const emergencyContacts = sqliteTable('emergency_contacts', {
  id: text('id').primaryKey(),
  elderlyId: text('elderly_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  contactName: text('contact_name').notNull(),
  phoneNumber: text('phone_number').notNull(),
  relationship: text('relationship'), // "아들", "딸", "간병사" 등
  priority: integer('priority'), // 0 = 최우선, 1, 2, ...
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// 약물 상호작용 DB (Should-Have S3)
export const drugInteractions = sqliteTable('drug_interactions', {
  id: text('id').primaryKey(),
  medicationId1: text('medication_id_1').notNull().references(() => medications.id),
  medicationId2: text('medication_id_2').notNull().references(() => medications.id),
  severity: text('severity', { enum: ['mild', 'moderate', 'severe'] }).notNull(),
  description: text('description'),
});

// 접근성 감시용 세션 로그 (규제 준수)
export const auditLogs = sqliteTable('audit_logs', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  action: text('action').notNull(), // "view_medication", "create_log", "export_pdf" 등
  targetId: text('target_id'), // 대상 레코드 ID (medication_id, elderly_id 등)
  targetType: text('target_type'), // "medication", "user", "medication_log"
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
});

// Relations (Drizzle ORM)
export const usersRelations = relations(users, ({ many, one }) => ({
  medications: many(medications),
  medicationLogs: many(medicationLogs),
  caregiverRelations: many(caregiverRelations),
  emergencyContacts: many(emergencyContacts),
}));

export const medicationsRelations = relations(medications, ({ one, many }) => ({
  elderly: one(users, {
    fields: [medications.elderlyId],
    references: [users.id],
  }),
  logs: many(medicationLogs),
  schedules: many(medicationSchedules),
}));

export const medicationLogsRelations = relations(medicationLogs, ({ one }) => ({
  medication: one(medications, {
    fields: [medicationLogs.medicationId],
    references: [medications.id],
  }),
  elderly: one(users, {
    fields: [medicationLogs.elderlyId],
    references: [users.id],
  }),
}));

export const caregiverRelationsRelations = relations(caregiverRelations, ({ one }) => ({
  elderly: one(users, {
    fields: [caregiverRelations.elderlyId],
    references: [users.id],
  }),
  caregiver: one(users, {
    fields: [caregiverRelations.caregiverId],
    references: [users.id],
  }),
}));
```

### Database Client Type

```typescript
// src/db/index.ts
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';

const sqlite = new Database(process.env.DATABASE_URL || './eldercare.db');
export const db = drizzle(sqlite, { schema }) as BetterSQLite3Database<typeof schema>;
// BetterSQLite3Database<typeof schema> 제네릭 지정으로 db.query.* 타입 보존
```

---

## 컴포넌트 & 라우트 구조

### 디렉토리 구조 (Next.js 16 App Router)

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (전역 스타일, 네비게이션)
│   ├── page.tsx                  # 랜딩 페이지 / 로그인 리다이렉트
│   ├── auth/
│   │   ├── login/
│   │   │   ├── page.tsx          # 핸드폰 번호 입력
│   │   │   └── verify/
│   │   │       └── page.tsx      # 인증 코드 입력
│   │   └── role-select/
│   │       └── page.tsx          # 역할 선택 (elderly/caregiver)
│   │
│   ├── elderly/                  # 어르신 앱 (역할별 격리)
│   │   ├── layout.tsx            # 어르신 네비게이션 (하단 탭 3개)
│   │   ├── dashboard/
│   │   │   ├── page.tsx          # 오늘의 약, 약 먹음 버튼
│   │   │   └── layout.tsx
│   │   ├── history/
│   │   │   ├── page.tsx          # 주간/월간 복약 이력 조회
│   │   │   └── [date]/
│   │   │       └── page.tsx      # 특정 날짜 상세 조회
│   │   ├── search/
│   │   │   ├── page.tsx          # 음성/텍스트 약물 검색
│   │   │   └── [medicationId]/
│   │   │       └── page.tsx      # 약물 상세 정보 (복약 기록 버튼)
│   │   ├── medications/
│   │   │   ├── add/
│   │   │   │   ├── page.tsx      # 약물 추가 (수동/QR 스캔)
│   │   │   │   └── qr-scan/
│   │   │   │       └── page.tsx  # QR 스캔 카메라 UI
│   │   │   └── [medicationId]/
│   │   │       ├── page.tsx      # 약물 상세 & 복약 기록
│   │   │       └── edit/
│   │   │           └── page.tsx  # 약물 수정/삭제
│   │   ├── emergency-contacts/
│   │   │   ├── page.tsx          # 긴급 연락처 목록 & 큰 버튼
│   │   │   ├── add/
│   │   │   │   └── page.tsx      # 연락처 추가
│   │   │   └── [contactId]/
│   │   │       └── edit/
│   │   │           └── page.tsx
│   │   └── settings/
│   │       ├── page.tsx          # 알림, 음성, 보호자 추가
│   │       ├── notifications/
│   │       │   └── page.tsx      # 정기 복용 알림 설정
│   │       ├── voice/
│   │       │   └── page.tsx      # 음성 속도/음량 조절
│   │       └── caregiver-invite/
│   │           └── page.tsx      # 보호자 QR 코드 표시
│   │
│   ├── caregiver/                # 보호자 앱
│   │   ├── layout.tsx            # 보호자 네비게이션
│   │   ├── dashboard/
│   │   │   └── page.tsx          # 모든 어르신의 복약률 카드
│   │   ├── elderly/
│   │   │   ├── page.tsx          # 어르신 목록 & 추가
│   │   │   ├── add-invite/
│   │   │   │   ├── page.tsx      # QR/코드 입력 화면
│   │   │   │   └── qr-scan/
│   │   │   │       └── page.tsx
│   │   │   └── [elderlyId]/
│   │   │       ├── page.tsx      # 특정 어르신 대시보드 (선택)
│   │   │       ├── statistics/
│   │   │       │   └── page.tsx  # 약물별 월간 복약률, 추이 차트
│   │   │       ├── history/
│   │   │       │   ├── page.tsx  # 복약 이력 (달력 + 리스트)
│   │   │       │   └── [date]/
│   │   │       │       └── page.tsx
│   │   │       └── export/
│   │   │           └── page.tsx  # PDF 내보내기
│   │   ├── notifications/
│   │   │   └── page.tsx          # 알림 로그 조회
│   │   └── settings/
│   │       ├── page.tsx          # 알림 유형, 시간대 설정
│   │       └── account/
│   │           └── page.tsx      # 계정 설정, 로그아웃
│   │
│   └── api/                      # API Routes
│       ├── auth/
│       │   ├── login/
│       │   │   └── route.ts      # POST: 핸드폰 번호 → SMS 발송
│       │   ├── verify/
│       │   │   └── route.ts      # POST: 인증 코드 검증
│       │   └── logout/
│       │       └── route.ts
│       ├── medications/
│       │   ├── route.ts          # GET: 약물 목록, POST: 약물 생성
│       │   ├── [medicationId]/
│       │   │   ├── route.ts      # GET/PUT/DELETE: 약물 관리
│       │   │   └── logs/
│       │   │       └── route.ts  # GET: 복약 이력
│       │   └── search/
│       │       └── route.ts      # GET: 약물 검색 (초성 지원)
│       ├── medication-logs/
│       │   ├── route.ts          # POST: 복약 기록 생성
│       │   ├── [logId]/
│       │   │   └── route.ts      # PUT/DELETE: 수정/삭제
│       │   └── daily/
│       │       └── route.ts      # GET: 일일 복약 현황
│       ├── medication-schedules/
│       │   ├── route.ts          # GET/POST: 정기 복용 설정
│       │   └── [scheduleId]/
│       │       └── route.ts
│       ├── caregiver-relations/
│       │   ├── route.ts          # GET: 보호자-어르신 관계, POST: 초대
│       │   ├── [relationId]/
│       │   │   └── route.ts      # DELETE: 공유 취소
│       │   └── invite-code/
│       │       └── route.ts      # POST: 초대 코드 검증
│       ├── notifications/
│       │   ├── route.ts          # GET: 알림 로그
│       │   └── subscribe/
│       │       └── route.ts      # POST: 웹 푸시 구독
│       ├── statistics/
│       │   ├── [elderlyId]/
│       │   │   ├── monthly/
│       │   │   │   └── route.ts  # GET: 월간 약물별 복약률
│       │   │   ├── trend/
│       │   │   │   └── route.ts  # GET: 월간 추이 데이터
│       │   │   └── compliance-rate/
│       │   │       └── route.ts  # GET: 오늘 복약률
│       ├── export/
│       │   └── [elderlyId]/
│       │       └── pdf/
│       │           └── route.ts  # GET: PDF 생성 & 다운로드
│       ├── emergency/
│       │   ├── call/
│       │   │   └── route.ts      # POST: 응급 호출 알림 발송
│       │   └── contacts/
│       │       ├── route.ts      # GET/POST: 긴급 연락처
│       │       └── [contactId]/
│       │           └── route.ts
│       └── health/
│           └── route.ts          # GET: 헬스 체크 (모니터링용)
│
├── components/                   # 재사용 가능 컴포넌트
│   ├── auth/
│   │   ├── PhoneInput.tsx
│   │   ├── VerificationCodeInput.tsx
│   │   └── RoleSelector.tsx
│   ├── elderly/
│   │   ├── MedicationCard.tsx     # 약물 카드 (오늘의 약)
│   │   ├── TakeButton.tsx         # "약 먹음" 버튼
│   │   ├── HistoryList.tsx        # 복약 이력 리스트
│   │   ├── SearchBar.tsx          # 음성/텍스트 검색
│   │   └── EmergencyButton.tsx    # "도움이 필요해요" 큰 버튼
│   ├── caregiver/
│   │   ├── ElderlyCareCard.tsx    # 어르신별 카드 (복약률 표시)
│   │   ├── ComplianceChart.tsx    # 원형 차트 (복약률 %)
│   │   ├── TrendChart.tsx         # 선 그래프 (월간 추이)
│   │   └── StatisticsTable.tsx    # 약물별 복약률 테이블
│   ├── shared/
│   │   ├── Navigation.tsx         # 역할별 하단 탭 네비게이션
│   │   ├── Header.tsx             # 상단 헤더 (뒤로가기, 제목)
│   │   ├── VoiceButton.tsx        # 음성 입력 버튼
│   │   ├── DatePicker.tsx         # 날짜 선택
│   │   └── AccessibilityBadge.tsx # WCAG AAA 준수 표시
│   └── ui/
│       ├── Button.tsx             # shadcn 버튼 (44x44px 최소)
│       ├── Card.tsx               # 카드 컴포넌트
│       ├── Modal.tsx              # 모달 (큰 글꼴)
│       ├── Toast.tsx              # 토스트 알림 (음성 피드백)
│       └── Badge.tsx              # 상태 배지 (✓ 복용함)
│
├── lib/
│   ├── auth.ts                   # 인증 유틸
│   ├── db.ts                     # DB 연결
│   ├── tts.ts                    # TTS (Web Speech API)
│   ├── stt.ts                    # STT (음성 인식)
│   ├── websocket.ts              # WebSocket 클라이언트
│   ├── notifications.ts          # 웹 푸시 알림
│   ├── qr-scanner.ts             # QR 코드 스캔
│   ├── chart-utils.ts            # Chart.js 유틸
│   ├── pdf-generator.ts          # PDF 생성 (jsPDF)
│   ├── validators.ts             # 입력 검증
│   └── constants.ts              # 상수 (시간대, 역할 등)
│
├── middleware.ts                 # Next.js 미들웨어 (역할별 라우팅)
├── next.config.js               # Next.js 설정 (앱 보호, 압축 등)
├── tailwind.config.ts           # Tailwind 고대비 테마
├── tsconfig.json
└── package.json

```

### 주요 페이지 컴포넌트 개수

| 구분 | 페이지 | 개수 |
|------|--------|------|
| **어르신 앱** | 대시보드, 이력, 검색, 약물상세, 약물추가, QR스캔, 긴급연락처, 설정 | 8개 |
| **보호자 앱** | 대시보드, 어르신목록, 통계, 이력, 알림로그, 설정, PDF내보내기 | 7개 |
| **공통** | 로그인, 인증, 역할선택 | 3개 |
| **합계** | | **18개** |

### Next.js 16 주의사항

#### 동적 라우트 params (Promise)

```typescript
// ❌ 잘못된 방식 (Next.js 15 이전)
export default function Page({ params }) {
  return <h1>{params.elderlyId}</h1>
}

// ✅ 올바른 방식 (Next.js 16)
export default async function Page({ params }: { params: Promise<{ elderlyId: string }> }) {
  const { elderlyId } = await params;
  return <h1>{elderlyId}</h1>
}
```

#### Cookies & Headers (Async)

```typescript
// ✅ 서버 컴포넌트에서 async 사용
import { cookies, headers } from 'next/headers';

export default async function Layout() {
  const cookieStore = await cookies();
  const headersList = await headers();
  const userId = cookieStore.get('userId')?.value;
  
  return <div>{userId}</div>
}

// ❌ 클라이언트 컴포넌트에서는 사용 불가
'use client';
// import { cookies } from 'next/headers'; // 에러!
```

---

## 기술 결정 근거

### 1. **데이터베이스: SQLite + Drizzle ORM**

**선택 이유:**
- **SQLite**: 작은 용량 (초기 백만 레코드 기준 ~500MB), 완벽한 ACID 준수, 배포 간단
- **Drizzle ORM**: TypeScript 타입 안정성, 런타임 오버헤드 최소, SQL 생성 추적 가능

**타입 보존:**
```typescript
const db = drizzle(sqlite, { schema }) as BetterSQLite3Database<typeof schema>;
// BetterSQLite3Database<typeof schema> 제네릭으로 db.query.* 메서드 타입 보존
```

**마이그레이션 전략:**
- 초기: SQLite (MVP)
- 향후: PostgreSQL 마이그레이션 가능 (Drizzle은 DB-agnostic)

---

### 2. **프론트엔드: Next.js 16 + shadcn/ui**

**Next.js 16 채택:**
- **Server Components**: 보안 민감 데이터(약물정보, 복약이력) 서버에서만 처리
- **App Router**: 파일 기반 라우팅, 역할별 격리 용이
- **Streaming**: 대시보드 로드 시간 단축 (약물 목록 병렬 로드)

**Next.js 16 주의:**
- `params` 및 `cookies()`, `headers()`는 모두 Promise (await 필수)
- 동적 라우트에서 `await params` 필수 작성

**shadcn/ui:**
- WCAG AAA 호환 컴포넌트 (기본값: 18pt, 7:1 명도비)
- Tailwind v4 고대비 테마 설정 가능
- 접근성 감사 도구(axe DevTools) 통합 쉬움

---

### 3. **음성 기술: Web Speech API**

**TTS (Text-to-Speech):**
- 표준: `SpeechSynthesis` API
- 지원 브라우저: Chrome 90+, Safari 14+, Edge 90+
- 폴백: 지원 안 하는 환경 → 텍스트 표시

**STT (Speech-to-Text):**
- 표준: `SpeechRecognition` API (Chrome)
- 한국어 지원: `ko-KR` 로케일 사용
- 폴백: 수동 입력으로 전환

**Why not external APIs (AWS Polly, Google TTS)?**
- 초기 비용 증가 (API 사용료)
- 인터넷 의존성 높음 (오프라인 불가)
- WCAG 준수 위해 텍스트 폴백 필수 (Web Speech API로 충분)

---

### 4. **실시간 통신: WebSocket + Polling**

**WebSocket (Primary):**
- 어르신이 약 복용 → 보호자 앱 2초 내 실시간 갱신
- 라이브러리: `Socket.io` (자동 reconnect, fallback 지원)

**Polling (Fallback):**
- WebSocket 미지원 환경 → 5초마다 `/api/notifications/latest` 폴링
- 배터리 효율을 위해 길게 설정

```typescript
// Socket.io 이벤트
socket.emit('medication-taken', { medicationId, elderlyId, takenAt });
socket.on('medication-updated', (data) => {
  // 보호자 대시보드 갱신
});
```

---

### 5. **웹 푸시 알림: Service Worker**

**정기 복용 알림:**
- 서비스 워커 등록 후 주기적 알림 스케줄
- 브라우저 종료 시에도 백그라운드 실행 (모바일 중요)

**알림 유형:**
- 음성 + 팝업 (텍스트)
- 스누즈 기능 (5/10/15분)

**한계:**
- 브라우저 종료 상태에서 푸시 알림: OS에 따라 다름
  - iOS: 제한적 (Web App 푸시 미지원, PWA만 가능)
  - Android: 좋음 (Chrome에서 Service Worker 백그라운드 실행)

**우회전략:**
- 초기 MVP: 웹 브라우저 오픈 상태에서만 알림
- 향후: PWA 또는 Electron으로 항상 켜진 창 제공

---

### 6. **QR 코드 스캔: jsQR (JavaScript)**

**jsQR 사용:**
- 외부 API 의존성 없음
- 카메라 접근 후 JavaScript로 QR 인식
- 다양한 각도/빛 조건 지원

**대안:**
- Google Lens API: 비용 ↑, 승인 절차 ↑, 오프라인 불가
- Quagga.js: jsQR 대비 느림

---

### 7. **PDF 내보내기: jsPDF + html2canvas**

**선택 이유:**
- 브라우저에서 클라이언트 사이드 생성 (서버 부하 ↓)
- 의료용 표 형식 간단히 구성 가능
- 병원 제출용 포맷 통일 가능

```typescript
// 예시: 복약 이력 테이블 → PDF
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const doc = new jsPDF();
autoTable(doc, { head: [['날짜', '약명', '복약']], body: [...] });
doc.save('복약이력.pdf');
```

---

### 8. **차트: Chart.js**

**Why Chart.js?**
- 간단한 라이브러리 (선, 원형 차트만 필요)
- 접근성 대응 가능 (텍스트 대안 제시)
- 번들 사이즈 작음 (~30KB)

**D3.js 제외:**
- 학습곡선 높음, 초기 프로토타입에 과할 수 있음
- 장기적으로 필요하면 Migration 가능

---

### 9. **접근성: WCAG 2.2 AAA**

**최상위 기준 선택:**
- **A**: 기본 (대부분의 웹사이트 준수)
- **AA**: 표준 (웹 접근성 권장)
- **AAA**: 최상 (공공기관, 의료)

고령층 타겟이므로 **AAA 필수:**
- 글꼴 크기: 18pt 이상
- 명도비: 7:1 이상 (텍스트)
- 터치 버튼: 44x44px 이상
- 스크린 리더: 모든 요소에 ARIA 레이블

**검증 도구:**
- 자동: axe DevTools, Lighthouse
- 수동: NVDA/JAWS 스크린 리더 테스트, 고령자 사용성 테스트

---

### 10. **보안: 데이터 암호화 & 감사 로그**

**저장 암호화 (At-Rest):**
- 약물/복약 데이터: AES-256 (Node.js crypto)
- 통신: HTTPS/TLS 1.3 (Vercel 자동 적용)

**접근 권한:**
- Middleware: 어르신은 자신 + 자신의 보호자 데이터만 조회 가능
- 보호자: 초대받은 어르신 데이터만 조회 가능

**감시 로그 (Audit Trail):**
- 모든 민감한 액션 기록 (view_medication, create_log, export_pdf)
- 규제 준수: PIPA(개인정보보호법), 의료법 시행규칙

```typescript
// 감시 로그 예시
await db.insert(auditLogs).values({
  userId: caregiverId,
  action: 'view_medication_logs',
  targetId: elderlyId,
  targetType: 'user',
  timestamp: new Date(),
});
```

---

### 11. **배포: Vercel**

**이유:**
- Next.js 최적화된 배포 (Vercel 제작사)
- 자동 SSL/TLS
- 국내 CDN 지원 (빠른 로드)
- 환경 변수 보안 (암호화)
- 자동 백업 제공 (데이터베이스 동기화)

**대안 평가:**
- **AWS**: 설정 복잡 (람다, RDS 등), 초기 비용 ↑
- **Railway**: 저렴하지만 DB 자동 백업 미흡
- **Heroku**: 가능하나 Vercel이 Next.js에 최적화

---

### 12. **모니터링 & 에러 추적: Sentry**

**100% 에러 추적:**
- 클라이언트: 모든 미처리 예외 기록
- 서버: API 에러, 데이터베이스 예외
- 성능: Core Web Vitals 모니터링

```typescript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  environment: process.env.NODE_ENV,
});
```

---

## 주요 아키텍처 결정 사항

### 1. 역할 기반 라우팅 (Role-Based Routing)

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const userRole = request.cookies.get('userRole')?.value; // 'elderly' or 'caregiver'
  
  if (request.nextUrl.pathname.startsWith('/elderly') && userRole !== 'elderly') {
    return NextResponse.redirect(new URL('/auth/role-select', request.url));
  }
  if (request.nextUrl.pathname.startsWith('/caregiver') && userRole !== 'caregiver') {
    return NextResponse.redirect(new URL('/auth/role-select', request.url));
  }
}
```

**이점:**
- 보안: 역할 미일치 시 접근 불가
- 성능: 불필요한 번들 로드 제거 (두 역할이 완전히 다름)

---

### 2. 서버 컴포넌트 & 클라이언트 컴포넌트 분할

**서버 컴포넌트 (민감 데이터):**
- 약물 정보 조회
- 복약 이력 조회
- 통계 계산

```typescript
// ✅ 서버 컴포넌트
export default async function MedicationHistory({ params }: { params: Promise<{ elderlyId: string }> }) {
  const { elderlyId } = await params;
  const logs = await db.query.medicationLogs.findMany({
    where: eq(medicationLogs.elderlyId, elderlyId),
  });
  return <div>{/* logs 렌더링 */}</div>;
}
```

**클라이언트 컴포넌트 (상호작용):**
- 음성 입력/출력 (Web Speech API)
- 실시간 WebSocket
- 폼 상태 관리

```typescript
// ✅ 클라이언트 컴포넌트
'use client';
import { useState } from 'react';

export function VoiceSearchButton() {
  const [listening, setListening] = useState(false);
  // Web Speech API 사용
}
```

---

### 3. API 응답 포맷 (Consistent Envelope)

모든 API는 같은 구조를 사용:

```typescript
// 성공
{
  "success": true,
  "data": { /* payload */ },
  "error": null
}

// 실패
{
  "success": false,
  "data": null,
  "error": {
    "code": "MEDICATION_NOT_FOUND",
    "message": "약물을 찾을 수 없습니다"
  }
}

// 페이지네이션
{
  "success": true,
  "data": [ /* items */ ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150
  }
}
```

**이점:**
- 클라이언트에서 일관된 처리
- 에러 타입 분류 가능 (MEDICATION_NOT_FOUND vs UNAUTHORIZED)

---

### 4. 타임스탐프 처리 (Drizzle + SQLite)

```typescript
// ✅ Drizzle 패턴 (Next.js 16)
const timestamp = integer('created_at', { mode: 'timestamp' }).notNull();
// SQLite에 저장: UNIX timestamp (integer)
// JavaScript에서: Date 객체로 자동 변환

// 데이터베이스 조회
const log = await db.query.medicationLogs.findFirst();
console.log(log.createdAt); // Date 객체 (타입 안전)

// 삽입
await db.insert(medicationLogs).values({
  createdAt: new Date(),
});
```

**datetime import 주의:**
- Drizzle v0.45: `datetime` import 없음 (SQLite는 integer 타임스탐프만 사용)
- 모든 타임스탐프는 `integer(..., { mode: 'timestamp' })` 패턴 사용

---

### 5. 트랜잭션 (Transaction) 처리

```typescript
// ✅ 복약 기록 + 알림 로그를 원자적으로 처리
await db.transaction(async (tx) => {
  // 1. 복약 기록 저장
  const log = await tx.insert(medicationLogs).values({...}).returning();
  
  // 2. 보호자에게 알림 로그 생성
  await tx.insert(notificationLogs).values({
    elderlyId,
    caregiverId,
    eventType: 'taken',
    sentAt: new Date(),
  });
  
  // 한쪽 실패 시 전체 롤백
});
```

**이점:**
- 데이터 일관성 보장 (복약 기록과 알림 로그 동시 실패)
- 부분 저장으로 인한 UI 혼동 방지

---

### 6. 인덱싱 전략

**필수 인덱스:**
```sql
-- 월간 복약 통계 쿼리 최적화
CREATE INDEX idx_medication_logs_elderly_taken 
  ON medication_logs(elderly_id, taken_at);

-- 로그인 속도
CREATE INDEX idx_users_phone 
  ON users(phone_number);

-- 보호자 앱 초기 로드 (내 어르신 목록)
CREATE INDEX idx_caregiver_relations_caregiver 
  ON caregiver_relations(caregiver_id);
```

---

### 7. 오류 처리 전략

**클라이언트:**
- 사용자 친화적 메시지 ("약을 선택해주세요" vs "validation error")

```typescript
try {
  await takeMedication(medicationId);
} catch (error) {
  if (error.code === 'MEDICATION_NOT_FOUND') {
    toast.error('약물을 찾을 수 없습니다. 다시 확인해주세요');
  } else {
    toast.error('기록하지 못했습니다. 나중에 다시 시도해주세요');
  }
}
```

**서버:**
- 상세 로깅 (Sentry에 기록)
- 민감 정보는 클라이언트에 노출 안 함

```typescript
// ✅ 올바른 방식
catch (error) {
  Sentry.captureException(error); // 서버 로그
  return NextResponse.json(
    { success: false, error: { code: 'INTERNAL_ERROR', message: '일시적 오류' } },
    { status: 500 }
  );
}

// ❌ 잘못된 방식
// return NextResponse.json({ error: error.message }) // DB 구조 노출 위험
```

---

### 8. 성능 최적화 전략

**초기 로드:**
- Streaming with `React.Suspense` (약물 목록 병렬 로드)
- Image optimization (WebP, lazy loading)

**실시간 업데이트:**
- WebSocket 구독-구독 해제 패턴 (불필요한 이벤트 필터링)

**데이터베이스:**
- 정산 쿼리 캐싱 (월간 통계는 일 1회 갱신)
- Pagination (모든 목록 조회에 limit 강제)

---

## 개발 순서 & 의존성

```
Sprint 0 (기초)
  ├─ Next.js 프로젝트 + 미들웨어
  ├─ SQLite + Drizzle 초기화
  └─ 인증 시스템 (SMS API)
         ↓
Sprint 1 (어르신 핵심)
  ├─ 대시보드 UI
  ├─ 복약 기록 API
  └─ 이력 조회
         ↓
Sprint 2 (음성 & 검색)
  ├─ TTS/STT 통합
  └─ 검색 & 필터 API
         ↓
Sprint 3 (알림)
  ├─ 서비스 워커
  └─ 정기 알림 스케줄
         ↓
Sprint 4 (보호자) ◀─── Sprint 0-3 완료 후 병렬
  ├─ 초대 & 공유 API
  ├─ WebSocket 실시간
  ├─ 대시보드 UI
  └─ 통계 차트
         ↓
Sprint 5 (고급기능)
  ├─ QR 스캔
  ├─ 약물 DB
  └─ 응급 호출
         ↓
Sprint 6 (배포)
  ├─ PDF 내보내기
  ├─ 성능 최적화
  ├─ 규제 최종 검토
  └─ Vercel 배포
```

---

## 마일스톤 & KPI

### 개발 마일스톤

| 마일스톤 | 기간 | 산출물 |
|---------|------|--------|
| MVP 개발 완료 | Sprint 0-6 (7개월) | 어르신/보호자 앱 |
| 규제 승인 | Sprint 6 병렬 | 의료법 준수 인증서 |
| 베타 테스트 | Sprint 6 종료 후 | 시니어 사용자 50명 피드백 |
| 공식 출시 | Month 8 | iOS/Android PWA 배포 |

### 성공 지표 (KPI)

| KPI | 목표 | 측정 방법 |
|-----|------|---------|
| **월간 활성 사용자 (MAU)** | 500명 (6개월) | Google Analytics |
| **일평균 복약 기록** | 25회+ | 앱 로그 |
| **보호자 로그인 빈도** | 주 5회+ | Firebase Analytics |
| **복약률** | 평균 80% | 앱 통계 계산 |
| **앱 평점** | 4.5/5 이상 | App Store 리뷰 |
| **이탈율** | 월 5% 이하 | Retention 분석 |
| **페이지 로드** | < 2초 (3G) | Lighthouse |
| **접근성 점수** | 95+ | axe DevTools |

---

## 결론

이 ROADMAP은 **7개월, 7개 Sprint로 고령층 특화 약물 관리 앱 MVP를 구현**하는 기술 아키텍처 가이드입니다.

**핵심 원칙:**
1. ✅ 어르신 설계 우선 (WCAG AAA)
2. ✅ 가족 공유가 매일 쓸 이유 (실시간 알림)
3. ✅ 기술 부채 방지 (규제 초기 설계)
4. ✅ 빠른 배포 (MVP → PWA → 네이티브 앱)

**병렬 진행 권장:**
- 개발팀: Sprint 실행 (Sprint 0부터 시작)
- 규제팀: 의료법 검토 (Sprint 0부터 동시진행)
- 설계팀: 접근성 감사 (매 Sprint 종료 시)

