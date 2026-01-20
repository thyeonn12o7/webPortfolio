# 6. TASKS (AI Development Guide)

> [!NOTE]
> **MVP Capsule**
> (1_PRD.md와 동일 내용 참조)

## 문서 참조 가이드
이 태스크 문서는 다음 문서들을 기반으로 작성되었습니다:
- **1_PRD.md**: 제품 요구사항 및 핵심 기능 정의
- **2_TRD.md**: 기술 스택 및 아키텍처 결정사항
- **3_UserFlow.md**: 사용자 경험 흐름 및 인터랙션 설계
- **4_DatabaseDesign.md**: Notion Database 스키마
- **5_DesignSystem.md**: 컬러 팔레트, 타이포그래피, 컴포넌트 스타일
- **7_CodingConvention.md**: 코드 작성 규칙 및 프로젝트 구조
- **design/** 폴더: HTML 프로토타입 (UI/UX 레퍼런스)

## Milestone 1: 프로젝트 초기 설정 및 인프라 구축
> **목표**: Next.js 14 프로젝트를 생성하고 필요한 모든 라이브러리를 설치하여 개발 환경을 완성한다.

### M1-T1: Next.js 프로젝트 초기화 및 Tailwind CSS 설정
**참조**: 2_TRD.md (Tech Stack 섹션), 7_CodingConvention.md (Structure 섹션)

- Next.js 14를 App Router 모드로 프로젝트 초기화한다. 패키지 매니저는 `pnpm`을 사용한다.
- Tailwind CSS를 설치하고 설정 파일을 구성한다.
- `5_DesignSystem.md`에 정의된 컬러 팔레트를 `tailwind.config.ts`의 `theme.extend.colors`에 추가한다.
  - primary: `#4F46E5` (Indigo 600)
  - secondary: `#1E293B` (Slate 800)
  - background: `#F8FAFC` (Slate 50)
  - surface: `#FFFFFF`
  - success: `#10B981` (Emerald 500)
  - destructive: `#F43F5E` (Rose 500)
- `design/` 폴더의 HTML 프로토타입에서 사용된 추가 컬러도 고려한다:
  - primary-cyan: `#00b9d1`
  - background-dark: `#121212`, `#0a0c0c`
  - terminal-dark: `#1b2628`
  - terminal-border: `#395256`
- Pretendard 또는 Space Grotesk 폰트를 웹폰트로 설정한다 (design 프로토타입 참조).
- 프로젝트 초기에 생성되는 불필요한 보일러플레이트 파일들을 제거하여 클린한 상태를 만든다.

### M1-T2: Notion SDK 및 환경변수 설정
**참조**: 2_TRD.md (Database 섹션), 2_TRD.md (Security 섹션)

- `@notionhq/client` 패키지를 설치한다.
- `.env.local` 파일을 생성하고 다음 환경변수를 추가한다:
  - `NOTION_API_KEY`: Notion Integration Token
  - `NOTION_DATABASE_ID_PROJECTS`: 프로젝트 데이터베이스 ID
  - `NOTION_DATABASE_ID_CAREER`: 경력 데이터베이스 ID
  - `NOTION_DATABASE_ID_SKILLS`: 스킬 데이터베이스 ID
  - `NOTION_PAGE_ID_PROFILE`: 프로필 페이지 ID
- `.env.example` 파일을 생성하여 필요한 환경변수 목록을 문서화한다 (실제 값 제외).
- `.gitignore`에 `.env.local`이 포함되어 있는지 확인하여 보안을 유지한다.
- Notion API Key가 클라이언트에 노출되지 않도록 서버 사이드에서만 사용되는 구조를 확인한다.

### M1-T3: 상태 관리 및 유틸리티 라이브러리 설치
**참조**: 2_TRD.md (State Management 섹션)

- Zustand를 설치하여 클라이언트 상태 관리를 준비한다.
- 프로젝트에서 사용할 기타 유틸리티 라이브러리를 설치한다:
  - `clsx` 또는 `classnames`: 조건부 클래스명 관리
  - `react-icons` 또는 Material Symbols: 아이콘 사용 (design 프로토타입에서 Material Symbols 사용)
- 프로젝트 폴더 구조를 `7_CodingConvention.md`의 Structure 섹션에 따라 미리 생성한다:
  - `/src/app`: 페이지 및 라우트
  - `/src/components/ui`: 기본 UI 컴포넌트 (Button, Card 등)
  - `/src/components/map`: 맵 관련 컴포넌트
  - `/src/lib`: API 클라이언트 및 유틸리티
  - `/src/store`: Zustand 스토어
  - `/src/hooks`: 커스텀 훅

---

## Milestone 2: Notion 데이터 연동 및 타입 정의
> **목표**: Notion Database에서 데이터를 가져오는 서버 사이드 로직을 구현하고, TypeScript 타입을 정의한다.

### M2-T1: Notion API 클라이언트 구현
**참조**: 4_DatabaseDesign.md (전체 스키마), 2_TRD.md (Database 섹션)

- `src/lib/notion.ts` 파일을 생성한다.
- Notion Client를 초기화하는 코드를 작성하고, 환경변수에서 API Key를 가져온다.
- 다음 함수들을 구현한다:
  - `getProfile()`: 프로필 페이지 정보를 가져온다 (이름, 소개, 이메일, GitHub 링크, 블로그 링크, 아바타 이미지).
  - `getProjects()`: Projects Database에서 모든 프로젝트를 가져온다. `IsFixed` 속성을 기준으로 메인 노출 여부를 확인하고, 정렬 순서를 적용한다.
  - `getCareer()`: Career Database에서 경력 정보를 가져온다. 시작일 기준으로 정렬한다.
  - `getSkills()`: Skills Database에서 스킬 정보를 가져온다. 카테고리별로 그룹화할 수 있도록 데이터를 반환한다.
- Notion API의 응답 데이터를 우리가 사용하기 편한 형태로 변환하는 헬퍼 함수를 작성한다.

### M2-T2: TypeScript 타입 정의 및 데이터 검증
**참조**: 4_DatabaseDesign.md (ERD 및 스키마), 7_CodingConvention.md (Type/Interface 네이밍)

- `src/types/` 폴더를 생성하고 다음 인터페이스를 정의한다:
  - `Profile`: name, introduction, contactEmail, githubLink, blogLink, avatar
  - `Experience`: company, position, startDate, endDate, description, type
  - `Project`: title, subtitle, dateRange, coverImage, demoUrl, repoUrl, techTags, content, sortOrder
  - `TechStack`: name, proficiency, icon, category
- 모든 타입은 `PascalCase`로 명명하고, null 가능한 필드는 optional(`?`)로 표시한다.
- M2-T1에서 작성한 함수들의 반환 타입을 명시적으로 지정한다.
- 터미널 또는 임시 API Route (`/api/test`)를 만들어 데이터가 올바르게 가져와지는지 테스트하고, `console.log`로 응답 데이터를 확인한다.

---

## Milestone 3: 디자인 시스템 구현 (공통 컴포넌트)
> **목표**: 재사용 가능한 기본 UI 컴포넌트를 구현하여 일관된 디자인을 적용한다.

### M3-T1: 기본 UI 컴포넌트 구현
**참조**: 5_DesignSystem.md (Components 섹션), design/ 폴더 프로토타입

- `src/components/ui/` 폴더에 다음 컴포넌트를 생성한다:
  - `Button.tsx`:
    - Primary, Secondary, Destructive 버튼 variant 지원
    - Rounded-lg 스타일 적용
    - Hover 시 Scale 105 및 Shadow-md 효과 구현
    - `design/recruiter_contact_form/code.html`의 버튼 스타일 참조
  - `Card.tsx`:
    - Glassmorphism 스타일 지원 (투명도 및 backdrop-blur)
    - 기본 패딩 및 둥근 모서리 적용
    - `design/project_details_modal/code.html`의 카드 스타일 참조
  - `Badge.tsx`:
    - Skill Badge용 Pill Shape 디자인
    - 숙련도에 따른 색상 구분 (Expert: indigo, Beginner: gray 등)
    - `design/project_details_modal/code.html`의 기술 스택 뱃지 참조
  - `Modal.tsx`:
    - 반투명 배경 (Black/50) 및 애니메이션 (아래에서 위로 부드럽게 떠오름)
    - 닫기 버튼 포함
    - ESC 키로 닫기 기능
    - `design/project_details_modal/code.html` 및 `design/recruiter_contact_form/code.html`의 모달 구조 참조

### M3-T2: 타이포그래피 및 레이아웃 유틸리티
**참조**: 5_DesignSystem.md (Typography 섹션)

- `src/styles/globals.css`에 타이포그래피 관련 CSS 변수 및 유틸리티 클래스를 추가한다:
  - H1: 2.25rem (Bold) - 페이지 타이틀
  - H2: 1.5rem (SemiBold) - 섹션 헤더
  - Body: 1rem (Regular) - 본문
  - Caption: 0.875rem (Medium, Slate-500) - 보조 설명
- CRT Overlay, Scanline, Glow 효과 등 design 프로토타입에서 사용된 시각 효과를 위한 CSS 클래스를 추가한다.
- 접근성을 위해 텍스트 명도 대비가 4.5:1 이상 유지되는지 확인한다.

---

## Milestone 4: 데스크톱 - 인터랙티브 맵 구현
> **목표**: 게더타운 스타일의 2D 인터랙티브 맵을 구현하고, 캐릭터 이동 기능을 추가한다.

### M4-T1: 인트로 화면 구현
**참조**: 3_UserFlow.md (인트로 화면 섹션), design/portfolio_intro_screen/code.html

- `src/app/page.tsx`에 인트로 화면을 구현한다.
- "Welcome to [Name]'s World" 타이포그래피를 중앙에 배치한다.
- 로딩 프로그레스 바를 표시한다 (디자인 참조: Segmented Bar 스타일).
- [ENTER] 버튼을 구현하고, 클릭 시 맵 화면으로 전환되도록 라우팅 또는 상태 변경을 처리한다.
- CRT Overlay, Scanline 효과를 CSS로 구현하여 레트로 게임 느낌을 준다.
- 배경에 Parallax Map 효과를 추가한다 (opacity 및 blur 활용).
- 모든 텍스트와 비주얼 요소는 `design/portfolio_intro_screen/code.html`을 참조하여 일관성을 유지한다.

### M4-T2: 맵 레이아웃 및 Zone 정의
**참조**: 3_UserFlow.md (메인 맵 섹션), design/interactive_map_main_view/code.html

- `src/components/map/MapContainer.tsx` 컴포넌트를 생성한다.
- CSS Grid 또는 Absolute Positioning을 사용하여 맵 배경을 그린다.
- 맵을 세 개의 Zone으로 구분한다:
  - **Desk Zone**: 이력서 및 기술 스택 정보가 있는 구역 (좌측 상단)
  - **Showroom Zone**: 프로젝트 갤러리가 있는 구역 (중앙)
  - **Relax Zone**: 취미 및 블로그 글이 있는 구역 (우측 하단)
- 각 Zone에 시각적 구분선 또는 배경색을 적용하여 구역을 명확히 한다.
- `design/interactive_map_main_view/code.html`의 레이아웃 구조를 참조하여 각 Zone의 위치와 크기를 결정한다.

### M4-T3: 캐릭터 이동 구현
**참조**: 3_UserFlow.md (인터랙티브 맵 섹션), design/interactive_map_main_view/code.html (캐릭터 비주얼)

- `src/components/map/Character.tsx` 컴포넌트를 생성한다.
- 캐릭터를 화면 중앙에 배치하고, 키보드 방향키 (W, A, S, D 또는 Arrow Keys) 이벤트를 리스닝한다.
- 키 입력에 따라 캐릭터의 `(x, y)` 좌표를 업데이트하는 로직을 구현한다.
- 캐릭터 이동 시 CSS `transform: translate()`를 사용하여 부드러운 애니메이션을 적용한다.
- Zustand 스토어에 캐릭터의 현재 위치를 저장하여 전역 상태로 관리한다.
- 캐릭터가 맵 경계를 벗어나지 않도록 경계 체크 로직을 추가한다.
- `design/interactive_map_main_view/code.html`의 캐릭터 비주얼 (Sprite 스타일)을 참조하여 디자인한다.

### M4-T4: 미니맵 및 HUD 구현
**참조**: design/interactive_map_main_view/code.html (Mini Map, HUD 섹션)

- `src/components/map/MiniMap.tsx` 컴포넌트를 생성하여 화면 우측 상단에 미니맵을 표시한다.
- 미니맵에는 현재 캐릭터 위치를 표시하는 마커와 각 Zone의 위치를 나타내는 작은 마커를 포함한다.
- 화면 좌측 하단에 컨트롤 가이드 (Movement: WASD, Interact: E, Sprint: SHIFT)를 표시하는 HUD를 구현한다.
- 상단 네비게이션 바에는 플레이어 이름, 시스템 버전, 아바타 이미지를 표시한다.
- 하단 상태 바에는 시스템 상태 (ONLINE), Ping, 현재 위치 좌표를 표시한다.
- 모든 HUD 요소는 `design/interactive_map_main_view/code.html`을 참조하여 일관된 디자인을 유지한다.

---

## Milestone 5: 상호작용 기능 및 모달 구현
> **목표**: 특정 Zone에 진입하면 모달이 열리고, 각 모달에서 이력서, 프로젝트 정보 등을 표시한다.

### M5-T1: Zone 진입 감지 및 인터랙션 툴팁
**참조**: 3_UserFlow.md (인터랙티브 맵 섹션)

- 각 Zone의 좌표 범위를 정의한다 (예: Desk Zone은 `x: 100~200, y: 50~150`).
- 캐릭터의 현재 좌표가 Zone 범위에 들어오면 "Press [E] to Interact" 툴팁을 캐릭터 위에 표시한다.
- `useEffect`와 Zustand 스토어를 활용하여 현재 Zone을 감지하고 상태를 업데이트한다.
- 키보드 'E' 또는 'Space' 키를 누르면 해당 Zone의 모달을 여는 이벤트를 발생시킨다.

### M5-T2: 프로젝트 상세 모달 구현
**참조**: 3_UserFlow.md (프로젝트 모달 섹션), design/project_details_modal/code.html

- `src/components/modals/ProjectModal.tsx` 컴포넌트를 생성한다.
- Showroom Zone에 진입하여 'E' 키를 누르면 프로젝트 상세 모달이 열린다.
- 모달에는 다음 정보를 표시한다:
  - 프로젝트명, 한줄 요약
  - 대표 이미지 (Hero Image)
  - 진행 기간
  - 기술 스택 (Badge 컴포넌트 사용)
  - 상세 설명 (The Mission 섹션)
  - 문제 해결 과정 (Critical Problem Solving 섹션)
  - 데모 링크 및 GitHub 링크 버튼
- Notion API에서 가져온 프로젝트 데이터를 props로 받아 렌더링한다.
- Glassmorphism 스타일과 애니메이션을 적용한다.
- `design/project_details_modal/code.html`의 구조와 스타일을 참조한다.

### M5-T3: 이력서 모달 구현
**참조**: 3_UserFlow.md (메인 맵 섹션 - 책상 접근)

- `src/components/modals/ResumeModal.tsx` 컴포넌트를 생성한다.
- Desk Zone에 진입하여 'E' 키를 누르면 이력서 모달이 열린다.
- 모달에는 다음 정보를 표시한다:
  - 프로필 정보 (이름, 소개, 이메일, 아바타)
  - 경력 타임라인 (회사명, 직무, 재직 기간, 주요 성과)
  - 스킬 숙련도 (Radar Chart 또는 Progress Bar로 시각화)
- Notion API에서 가져온 프로필, 경력, 스킬 데이터를 사용한다.
- 타임라인은 시간 순서대로 정렬하여 표시한다.
- Modal 컴포넌트를 재사용하고, 스타일은 DesignSystem을 따른다.

### M5-T4: 자기소개 및 연락처 모달 구현
**참조**: 3_UserFlow.md (About, Contact 섹션), design/recruiter_contact_form/code.html

- `src/components/modals/AboutModal.tsx` 컴포넌트를 생성한다.
- Relax Zone에 진입하면 자기소개 및 가치관을 보여주는 모달을 표시한다.
- `src/components/modals/ContactModal.tsx` 컴포넌트를 생성한다.
- 우편함 오브젝트에 접근하면 채용 제안 폼을 표시한다.
- 폼에는 다음 필드가 포함된다:
  - Identifier (이름 또는 회사명)
  - Comm-Link (이메일 주소)
  - Intel / Proposal (메시지 내용)
- 폼 제출 시 EmailJS 또는 SendGrid를 통해 이메일을 전송한다.
- `design/recruiter_contact_form/code.html`의 디자인을 참조하여 터미널 스타일 UI를 구현한다.
- 전송 성공 시 성공 메시지를 표시하고, 실패 시 에러 메시지를 표시한다.

---

## Milestone 6: 모바일 대응 (하이브리드 뷰)
> **목표**: 모바일 접속 시 맵 대신 세로형 리스트 뷰로 전환하여 모바일 UX를 최적화한다.

### M6-T1: 기기 감지 및 조건부 렌더링
**참조**: 2_TRD.md (Mobile Strategy 섹션), 3_UserFlow.md (기기 감지 분기)

- `src/hooks/useMediaQuery.ts` 커스텀 훅을 생성한다.
- `window.matchMedia`를 사용하여 현재 화면 너비가 768px 미만인지 감지한다.
- `src/app/page.tsx`에서 `useMediaQuery` 훅을 사용하여 모바일 여부를 판단한다.
- 모바일일 경우 `MapContainer` 대신 `MobileListView` 컴포넌트를 렌더링한다.
- 데스크톱일 경우 기존의 인터랙티브 맵을 렌더링한다.
- React Suspense를 활용하여 로딩 상태를 관리한다.

### M6-T2: 모바일 리스트 뷰 구현
**참조**: 3_UserFlow.md (모바일 리스트 섹션)

- `src/components/mobile/MobileListView.tsx` 컴포넌트를 생성한다.
- 세로 스크롤 형태의 싱글 페이지로 구성한다.
- 상단에 프로필 섹션 (아바타, 이름, 소개, 연락처)을 고정한다.
- 그 아래에 다음 섹션을 순서대로 배치한다:
  - 경력 타임라인
  - 스킬 숙련도
  - 프로젝트 리스트 (썸네일, 제목, 태그)
- 각 프로젝트 카드를 클릭하면 모바일 친화적인 상세 페이지 또는 모달로 이동한다.
- 상단에 [연락하기] 버튼을 Sticky로 고정하여 항상 접근 가능하도록 한다.
- 모바일에서는 맵 관련 리소스를 로드하지 않아 성능을 최적화한다.

---

## Milestone 7: 성능 최적화 및 SEO
> **목표**: 웹사이트의 로딩 속도를 최적화하고, SEO를 개선하여 검색 노출을 높인다.

### M7-T1: 이미지 최적화 및 Lazy Loading
**참조**: 2_TRD.md (Performance 섹션)

- Notion에서 가져온 이미지는 `next/image` 컴포넌트를 사용하여 자동 최적화 및 WebP 변환을 적용한다.
- 이미지에는 반드시 `alt` 태그를 추가하여 접근성을 준수한다.
- 화면에 보이지 않는 이미지는 Lazy Loading을 적용하여 초기 로딩 속도를 개선한다.
- LCP (Largest Contentful Paint)가 2.5초 이내가 되도록 최적화한다.
- CLS (Cumulative Layout Shift)가 0.1 이하가 되도록 이미지 로딩 시 레이아웃이 흔들리지 않게 한다.

### M7-T2: ISR 및 정적 생성 최적화
**참조**: 2_TRD.md (Database 섹션 - ISR)

- `getStaticProps` 또는 ISR (Incremental Static Regeneration)을 사용하여 빌드 시점에 Notion 데이터를 가져온다.
- 방문자가 페이지에 접속할 때마다 Notion API를 호출하지 않도록 하여 응답 속도를 개선한다.
- `revalidate` 옵션을 설정하여 일정 시간마다 데이터를 자동으로 갱신한다 (예: 3600초 = 1시간).
- 빌드 시간을 단축하기 위해 불필요한 페이지는 정적 생성에서 제외한다.

### M7-T3: SEO 및 메타 태그 설정
**참조**: 1_PRD.md (목표 섹션)

- `src/app/layout.tsx`에 메타 태그를 추가한다:
  - `<title>`: 사이트 제목 (예: "Alex Rivera - Full Stack Developer Portfolio")
  - `<meta name="description">`: 한 줄 소개 및 핵심 키워드
  - OG (Open Graph) 태그: `og:title`, `og:description`, `og:image`, `og:url`
  - Twitter Card 태그: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`
- OG 이미지는 카카오톡 공유 시 미리보기로 표시될 이미지로, 디자인된 썸네일을 사용한다.
- `robots.txt` 및 `sitemap.xml`을 생성하여 검색 엔진 크롤러가 사이트를 잘 인덱싱할 수 있도록 한다.

---

## Milestone 8: 이메일 연동 및 배포
> **목표**: 채용 담당자가 연락할 수 있는 이메일 폼을 연동하고, Vercel에 배포하여 실제 사용 가능한 상태로 만든다.

### M8-T1: EmailJS 연동
**참조**: 2_TRD.md (External API 섹션)

- EmailJS 또는 SendGrid 계정을 생성하고 API Key를 발급받는다.
- EmailJS의 경우 템플릿을 생성하고, Service ID, Template ID, Public Key를 환경변수에 추가한다.
- `src/lib/email.ts` 파일을 생성하여 이메일 전송 함수를 구현한다.
- ContactModal에서 폼 제출 시 이메일 전송 함수를 호출한다.
- 전송 성공 시 사용자에게 "메일이 성공적으로 전송되었습니다" 메시지를 표시한다.
- 전송 실패 시 에러 메시지를 표시하고, 재시도할 수 있도록 안내한다.
- Rate Limit을 적용하여 스팸을 방지한다 (1분에 최대 3회 전송 제한).

### M8-T2: Vercel 배포 및 환경변수 설정
**참조**: 2_TRD.md (Deployment 섹션)

- GitHub 리포지토리를 생성하고 프로젝트 코드를 Push한다.
- Vercel 계정을 생성하고 GitHub 리포지토리를 연결한다.
- Vercel 프로젝트 설정에서 환경변수를 추가한다:
  - `NOTION_API_KEY`
  - `NOTION_DATABASE_ID_PROJECTS`
  - `NOTION_DATABASE_ID_CAREER`
  - `NOTION_DATABASE_ID_SKILLS`
  - `NOTION_PAGE_ID_PROFILE`
  - EmailJS 관련 환경변수
- 배포 후 도메인이 정상적으로 작동하는지 확인한다.
- 커스텀 도메인을 설정하려면 Vercel에서 도메인을 연결하고 DNS 설정을 완료한다.

### M8-T3: 최종 테스트 및 QA
**참조**: 1_PRD.md (성공 지표 섹션), 2_TRD.md (비기능 요구사항)

- 데스크톱 브라우저 (Chrome, Firefox, Safari)에서 모든 기능이 정상 작동하는지 테스트한다.
- 모바일 브라우저 (iOS Safari, Android Chrome)에서 리스트 뷰가 올바르게 표시되는지 확인한다.
- 키보드 접근성을 테스트한다 (Tab 키로 이동, Enter 키로 버튼 클릭).
- 모든 링크 (GitHub, 블로그, 데모 사이트)가 올바르게 연결되어 있는지 확인한다.
- 이메일 폼이 실제로 이메일을 전송하는지 테스트한다.
- Lighthouse 또는 WebPageTest를 사용하여 성능 점수를 측정하고, LCP, CLS 등의 지표를 확인한다.
- OG 태그가 제대로 설정되었는지 카카오톡, 슬랙 등에 링크를 공유하여 확인한다.

---

## Milestone 9: 추가 기능 및 개선 (Optional)
> **목표**: MVP 이후 사용자 피드백을 반영하여 추가 기능을 구현하고 UX를 개선한다.

### M9-T1: 다크모드 지원
- 사용자가 다크모드와 라이트모드를 전환할 수 있는 토글 버튼을 추가한다.
- 시스템 설정을 따라 자동으로 다크모드/라이트모드를 적용한다.
- 모든 컴포넌트에서 다크모드 컬러 팔레트를 지원하도록 Tailwind의 `dark:` prefix를 활용한다.

### M9-T2: 애니메이션 및 인터랙션 개선
- 페이지 전환 시 부드러운 Fade-in 애니메이션을 추가한다.
- 모달 열기/닫기 시 애니메이션을 더욱 세련되게 개선한다.
- 캐릭터 이동 시 걷는 애니메이션 효과를 추가한다 (Sprite Sheet 활용).

### M9-T3: 방문자 통계 및 분석
- Google Analytics 또는 Vercel Analytics를 연동하여 방문자 수, 체류 시간, 클릭 이벤트를 추적한다.
- 성공 지표 (면접 제안 수, 이메일 전송 수)를 모니터링한다.

### M9-T4: 블로그 섹션 추가
- Notion 페이지를 활용하여 블로그 글을 작성하고, 웹사이트에서 렌더링한다.
- `react-notion-x` 라이브러리를 사용하여 Notion 페이지를 웹에 표시한다.

---

## 개발 시 주의사항
- **보안**: 환경변수를 절대 클라이언트에 노출하지 않는다. `NEXT_PUBLIC_` prefix가 없는 변수는 서버에서만 사용한다.
- **타입 안정성**: `any` 타입 사용을 지양하고, 모든 데이터에 명시적인 타입을 정의한다.
- **성능**: 불필요한 리렌더링을 방지하기 위해 `useMemo`, `useCallback`을 적절히 사용한다.
- **접근성**: 모든 이미지에 `alt` 태그를 추가하고, 키보드로 모든 기능에 접근 가능하도록 한다.
- **코드 품질**: 각 컴포넌트는 단일 책임 원칙을 따르며, 재사용 가능하게 설계한다.
- **문서 참조**: 각 태스크를 수행할 때 반드시 해당하는 문서를 참조하여 요구사항을 정확히 이해한다.
