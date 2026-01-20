# 3. User Flow (사용자 흐름도)

> [!NOTE]
> **MVP Capsule**
> (1_PRD.md와 동일 내용 참조)

## Core User Journey
채용 담당자(Recruiter)의 방문 경로는 **사용 기기(Device)** 에 따라 완전히 다른 경험으로 분기됩니다.

```mermaid
graph TD
    Start((Start)) --> DetectDev{기기 감지}
    
    %% 모바일 경험 (Simple & Fast)
    DetectDev -->|Mobile| MobList[세로형 리스트 뷰]
    MobList --> MobScan[빠른 스캔: 이력/기술]
    MobScan --> MobProj[프로젝트 상세 모달]
    MobProj --> MobContact[이메일 보내기]
    
    %% 데스크톱 경험 (Immersive & Fun)
    DetectDev -->|Desktop| GameLoad[리소스 로딩]
    GameLoad --> Intro[인트로 화면: 'Press Start']
    Intro --> Map{인터랙티브 맵 진입}
    
    subgraph "Interactive Map (Desktop Only)"
        Map --> Move[캐릭터 이동]
        
        Move -->|책상 접근| Resume[📄 이력서 모달]
        Move -->|전광판 접근| Project[🎬 프로젝트 갤러리/영상]
        Move -->|스피커 접근| About[👋 자기소개/가치관]
        Move -->|우편함 접근| Contact[✉️ 채용 제안 폼]
        
        Resume --> Close1[닫기/이동]
        Project --> Close2[닫기/이동]
        About --> Close3[닫기/이동]
        Contact --> Close4[닫기/이동]
    end
    
    Close1 & Close2 & Close3 & Close4 --> Move
    
    %% 공통 종료
    MobContact & Contact --> End((End: 메일 전송 완료))
```

## 주요 화면 설명

### 1. **인트로 (Intro)**
- **목적**: 기대감 조성 및 리소스 로딩 대기.
- **요소**: "Welcome to [Name]'s World" 타이포그래피 + [Enter] 버튼.

### 2. **메인 맵 (Main Map)**
- **목적**: 자유로운 탐색을 통한 흥미 유발.
- **구조**:
  - **Desk Zone**: 이력서, 기술 스택 (가장 중요)
  - **Showroom Zone**: 프로젝트 썸네일 전시
  - **Relax Zone**: 취미, 블로그 글 (인간적 매력)

### 3. **프로젝트 모달 (Detail Modal)**
- **목적**: 전문성 검증.
- **요소**: 프로젝트명, 기간, 역할(Role), 기술 스택(Badge), 핵심 문제 해결(Problem-Solving), 결과(Result), 데모 링크.

### 4. ** 모바일 리스트 (Mobile View)**
- **목적**: 정보 습득 최적화.
- **구조**: 긴 스크롤 형태의 싱글 페이지. 상단에 [연락하기] 버튼 고정(Sticky).
