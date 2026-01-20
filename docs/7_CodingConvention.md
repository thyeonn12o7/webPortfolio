# 7. Coding Convention & AI Collaboration Guide

> [!NOTE]
> **MVP Capsule**
> (1_PRD.md와 동일 내용 참조)

## 1. AI 협업 원칙 (The Golden Rules)
1. **Don't Trust, Verify**: AI가 짠 코드는 반드시 실행해보고 검증한다. "그럴듯해 보이는" 코드에 속지 말자.
2. **Context First**: 명령을 내릴 때 "그냥 이거 해줘" 대신, "우리는 지금 `Milestone 3`의 맵 이동 기능을 만들고 있어. `src/components/Map.tsx`를 수정해줘"라고 명확히 지시한다.
3. **Keep it Simple**: AI는 복잡한 로직을 한 번에 시키면 실수한다. 함수 하나, 컴포넌트 하나씩 작게 쪼개서 요청한다.

## 2. Tech Stack & Style
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS (Utility Class 우선)
- **State**: Zustand
- **Database**: Notion API (ReadOnly)

## 3. Code Quality Guidelines

### **Naming**
- **Component**: `PascalCase` (예: `ProjectCard.tsx`)
- **Function/Var**: `camelCase` (예: `fetchProjects`)
- **Type/Interface**: `PascalCase` (예: `ProjectData`)
- **File**: 컴포넌트는 `PascalCase`, 유틸/훅은 `camelCase`.

### **Structure**
```bash
/src
  /app        # Pages (Next.js App Router)
  /components # UI Components
    /ui       # Atomic Design (Button, Card)
    /map      # Map related (Character, Zone)
  /lib        # API Clients (notion.ts)
  /store      # Zustand State
  /hooks      # Custom Hooks
```

### **Comments**
- "이 코드가 무엇을 하는지"보다 **"왜 이렇게 짰는지"**를 적는다.
- 복잡한 수식이나 하드코딩된 값(Magic Number)에는 반드시 주석을 단다.

## 4. Security & Safety
- **Environment Variables**: `.env` 파일에 있는 키(Key)는 절대 하드코딩하지 않는다.
- **Type Safety**: `any` 타입 사용을 지양하고, 가능한 구체적인 인터페이스를 정의한다.
