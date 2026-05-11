# 런치핏 캠페인 랜딩 페이지

직장인 점심 구독 서비스 **런치핏(LunchFit)** 의 사전 신청 캠페인 랜딩 페이지입니다.

## 기술 스택

- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- 외부 폰트: Pretendard, Caveat, Gaegu (CDN 로드)

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
# → http://localhost:3000

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 디렉토리 구조

```
.
├── app/
│   ├── globals.css       # 전체 스타일 (디자인 토큰, 섹션별 CSS)
│   ├── layout.tsx        # 루트 레이아웃 (폰트 로드, metadata)
│   └── page.tsx          # 메인 페이지 — 모든 섹션 조합
├── components/
│   ├── Nav.tsx           # 상단 네비게이션
│   ├── Hero.tsx          # 히어로 섹션 (배지, 헤드라인, CTA)
│   ├── Problem.tsx       # 문제 제기 섹션
│   ├── Solution.tsx      # 솔루션 섹션 (체크리스트 + 폰 목업)
│   ├── HowItWorks.tsx    # 3단계 작동 방식
│   ├── Benefits.tsx      # 사전 신청 혜택
│   ├── SignupForm.tsx    # 사전 신청 폼 (Client Component)
│   ├── Footer.tsx        # 푸터
│   └── SvgSymbols.tsx    # 재사용 SVG 심볼 (밑줄, 취소선)
├── next.config.mjs
├── tsconfig.json
└── package.json
```

## 디자인 시스템

CSS 변수로 토큰을 정의합니다 (`app/globals.css`).

- **컬러**: `--primary` (보라), `--yellow`, `--dark`, `--bg` (라벤더 배경)
- **반경**: `--radius` 28px / `--radius-sm` 16px
- **그림자**: `--shadow-md`, `--shadow-lg`
- **스크립트 폰트**: `--script` (Caveat / Gaegu)

## 사전 신청 폼

`SignupForm` 은 클라이언트 컴포넌트로 동작하며, 현재는 데모용으로 클라이언트에서 쿠폰 코드만 발급합니다.
실제 캠페인 운영 시 API 라우트 또는 외부 마케팅 자동화 도구와 연동하세요.

## Supabase 연동

`/apply` 신청 응답은 Supabase Postgres에 저장됩니다. 신청 완료 후 `/results?responseId={uuid}`로 이동하며, 운영자는 `/dashboard`에서 전체 신청 현황을 확인할 수 있습니다.

### 환경변수 (`.env.local`)

```bash
SUPABASE_URL=https://kzfhfnqxejrvladifmrx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<service_role_key>
```

`SUPABASE_SERVICE_ROLE_KEY`는 Supabase 대시보드 → Project Settings → **API → Project API keys → `service_role` secret** 에서 복사합니다. 서버 라우트(`app/api/applications/**`)와 SSR 페이지(`/results`, `/dashboard`)에서만 사용되며, 클라이언트 번들에 포함되지 않습니다.

### 데이터 모델

테이블 `public.applications` — id (uuid), location, tastes (text[]), price_band, team_order, allergies, email, agreed, coupon_code (unique), created_at. RLS는 활성화되어 있고 정책은 없습니다 (모든 접근은 service_role로만).

### 페이지 구조

| 경로 | 설명 |
|---|---|
| `/apply` | 6단계 신청폼 (Client). 제출 시 `POST /api/applications`로 저장 후 `/results?responseId=...`로 이동. |
| `/results?responseId={uuid}` | 신청자별 결과 페이지 (Server Component). UUID 기반 단일 응답 조회. |
| `/dashboard` | 운영자용 대시보드 (Server Component). 총 신청자 수 + 최근 14일 추이 차트. 개인정보는 노출하지 않음. |
| `/api/applications` `POST` | 신청 응답 저장 후 `{ id, couponCode }` 반환. |
| `/api/applications/{id}` `GET` | 단일 응답 조회. |
