# 4. Database Design (Notion Schema & ERD)

> [!NOTE]
> **MVP Capsule**
> (1_PRD.md와 동일 내용 참조)

## 데이터 관리 전략
우리는 RDBMS(MySQL 등) 대신 **Notion**을 CMS로 사용합니다.
아래 설계는 Notion의 **Database(표)** 구조를 정의합니다.

```mermaid
erDiagram
    PROFILE ||--o{ EXPERIENCE : "has"
    PROFILE ||--o{ PROJECT : "created"
    PROJECT }|--|{ TECH_STACK : "uses"

    PROFILE {
        string name "이름"
        string introduction "한줄 소개"
        string contact_email "이메일"
        string github_link "Github URL"
        string blog_link "Blog URL"
        image avatar "프로필 사진"
    }

    EXPERIENCE {
        string company "회사명"
        string position "직무"
        date start_date "입사일"
        date end_date "퇴사일 (Empty if current)"
        text description "주요 성과 (Bulleted)"
        select type "Type (Work/Education)"
    }

    PROJECT {
        string title "프로젝트명"
        string subtitle "한줄 요약"
        date date_range "진행 기간"
        image cover_image "대표 이미지"
        url demo_url "데모 링크"
        url repo_url "Github 링크"
        multi_select tech_tags "기술 태그"
        text content "상세 설명 (Notion Page Content)"
        priority sort_order "정렬 순서"
    }
    
    TECH_STACK {
        string name "기술명 (React, etc)"
        select proficiency "숙련도 (상/중/하)"
        image icon "아이콘 URL"
        select category "분류 (Frontend/Backend/Tool)"
    }
```

## Notion Database 상세 명세

### 1. **Projects (프로젝트 DB)**
사이트의 '전광판' 혹은 '갤러리'에 뿌려질 핵심 데이터입니다.
- **Name**: 프로젝트 이름 (제목)
- **Cover**: 썸네일 이미지
- **Tags**: Multi-select (예: React, Next.js, TypeScript)
- **Period**: Date Range (시작일 ~ 종료일)
- **Deployment**: URL (배포 링크)
- **Github**: URL (코드 링크)
- **Description**: Text (리스트용 짧은 요약)
- **IsFixed**: Checkbox (상단 고정/메인 노출 여부)
- **Body Content**: 노션 페이지 내부에 작성된 텍스트/이미지를 `Notion Render`로 그대로 웹에 표시.

### 2. **Career (경력 DB)**
사이트의 '책상' 혹은 '타임라인'에 들어갈 데이터입니다.
- **Company**: Title (회사/소속명)
- **Position**: Text (직무)
- **Date**: Date Range
- **Type**: Select (Job, Freelance, Education, Side Project)
- **Description**: Text (성과 위주 불렛 포인트)

### 3. **Skills (스킬 DB)**
사이트의 '스탯창'에 들어갈 데이터입니다.
- **Skill Name**: Title
- **Icon**: Files & Media (SVG 추천)
- **Level**: Select (Expert, Advanced, Intermediate, Basic) - *시각화용*
- **Category**: Select (Language, Framework, Infra, Tool)
