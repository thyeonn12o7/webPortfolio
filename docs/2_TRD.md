# 2. TRD (Technical Requirements Document)

> [!NOTE]
> **MVP Capsule**
> (1_PRD.md와 동일 내용 참조)

## 1. 시스템 아키텍처 (Architecture)
우리는 **"Serverless Client-Side Rendering"** 구조를 지향합니다.
복잡한 백엔드 서버를 두지 않고, **Notion을 백엔드 DB처럼** 활용하여 유지보수 비용을 0으로 만듭니다.

```mermaid
graph TD
    User[방문자 (Recruiter)] -->|접속| CDN[Vercel Edge Network]
    CDN -->|전송| WebApp[Next.js App]
    
    subgraph "External Services"
        Notion[Notion API (CMS)]
        Email[EmailJS / SendGrid (Mail)]
    end
    
    WebApp -- Build Time / ISR --> Notion
    WebApp -- Contact Form --> Email
```

## 2. 기술 스택 (Tech Stack)

### **A. Core Framework: Next.js (App Router)**
- **선정 이유**: React 기반의 강력한 프레임워크. **SEO(검색 노출)**가 중요하므로, 이미지가 많아도 검색엔진이 잘 읽을 수 있는 SSR/SSG 기능이 필수입니다.
- **배포**: **Vercel** (Next.js와 찰떡궁합, 개인 프로젝트 무료).

### **B. Rendering Engine: HTML5 Canvas or SVG**
- **선정 이유**: **[FEAT-1] 인터랙티브 맵** 구현을 위함.
- **결정**: **Phaser.js** (게임 엔진) 혹은 **Pixi.js** 고려 가능하나, MVP에서는 더 가벼운 **순수 CSS + Div** 혹은 가벼운 **Canvas API**로 구현하여 로딩 속도를 최우선으로 함. (추후 TASKS에서 구체화)

### **C. Database (CMS): Notion API**
- **선정 이유**: 사용자가 이미 익숙한 툴.
- **역할**: 프로젝트 리스트, 경력 사항, 자기소개 텍스트를 Notion에 적으면, 웹사이트가 API로 긁어옵니다.
- **전략**: `getStaticProps` (Build Time) 혹은 `ISR` (Incremental Static Regeneration)을 사용하여, 방문자가 들어올 때마다 Notion을 호출하지 않고 **빠르게 페이지를 보여줍니다.**

### **D. Styling: Tailwind CSS**
- **선정 이유**: 이름 짓기 고민 없이 빠르게 스타일링 가능. 모바일 반응형(`md:`, `lg:`) 처리가 매우 간편함.

### **E. State Management: Zustand**
- **선정 이유**: Redux보다 훨씬 가볍고 직관적. 캐릭터의 위치, 현재 열린 모달 상태 등을 관리합니다.

## 3. 데이터베이스 요구사항 (Notion DB)
우리는 진짜 DB 대신 **Notion Database**를 사용합니다.

- **Projects DB**: 프로젝트명, 기간, 태그, 썸네일, 상세 설명, 데모 링크
- **Resume DB**: 회사명, 재직 기간, 직무, 주요 성과
- **Profile Page**: 자기소개 텍스트, 이메일, 링크

## 4. 비기능 요구사항 (Non-functional Requirements)

### **4-1. 성능 (Performance)**
- **LCP (Largest Contentful Paint)**: 2.5초 이내.
- **CLS (Layout Shift)**: 0.1 이하 (캐릭터가 로딩되면서 화면이 덜컹거리면 안 됨).
- **이미지 최적화**: Notion에서 가져온 이미지는 `next/image`를 통해 자동 압축 및 WebP 변환.

### **4-2. 모바일 대응 (Mobile Strategy)**
- **Breakpoint**: `768px` 미만은 모바일로 간주.
- **전략**: `768px` 미만에서는 **Map Component를 아예 렌더링하지 않고**, 가벼운 **ListView Component**로 교체(Suspense 활용).

### **4-3. 보안 (Security)**
- **Notion Token 관리**: API Key는 절대 클라이언트(브라우저)에 노출되면 안 됨. 반드시 **Server Side**에서만 호출하거나, Build 타임에만 사용.
- **스팸 방지**: 이메일 폼에 **Rate Limit** 적용 (한 사람이 1분에 10통 못 보내게).

## 5. 외부 인터페이스 (External API)
1.  **Notion API**: 데이터 조회 (Read-only).
2.  **EmailJS / SendGrid**: 문의 메일 발송 (Send-only).
