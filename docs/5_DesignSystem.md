# 5. Design System (Foundation)

> [!NOTE]
> **MVP Capsule**
> (1_PRD.md와 동일 내용 참조)

## 1. Design Principles
- **Modern & Clean**: 깔끔한 선과 면, 충분한 여백 (Whitespace).
- **Playful but Professional**: 귀여운 캐릭터와 진지한 데이터의 조화.
- **Motion**: 부드러운 전환 효과(Transition)로 고급스러움 전달.

## 2. Color Palette
신뢰감을 주는 **Blue**를 메인으로 하되, 너무 딱딱하지 않게 **Indigo/Violet** 뉘앙스를 섞습니다.

| Role | Color Name | Hex Code | Usage |
|---|---|---|---|
| **Primary** | `Indigo 600` | `#4F46E5` | 주요 버튼, 링크, 강조 텍스트 |
| **Secondary** | `Slate 800` | `#1E293B` | 헤드라인, 강한 텍스트 |
| **Background** | `Slate 50` | `#F8FAFC` | 전체 배경색 (눈이 편안한 밝은 회색) |
| **Surface** | `White` | `#FFFFFF` | 카드, 모달 배경 |
| **Success** | `Emerald 500` | `#10B981` | 전송 성공, 스킬 숙련도(상) |
| **Destructive** | `Rose 500` | `#F43F5E` | 에러 메시지, 닫기 버튼 |

## 3. Typography
가독성과 심미성을 모두 잡은 **Pretendard** (또는 Inter)를 사용합니다.

- **Scale**:
  - `H1`: 2.25rem (Bold) - 페이지 타이틀
  - `H2`: 1.5rem (SemiBold) - 섹션 헤더
  - `Body`: 1rem (Regular) - 본문
  - `Caption`: 0.875rem (Medium, Slate-500) - 보조 설명, 날짜

## 4. Components

### **A. Action Button**
- **Style**: Rounded-lg (모서리 둥글게), Padding 넉넉히.
- **Hoever**: `Scale 105` 및 `Shadow-md` 효과로 "누를 수 있음"을 명확히 전달.

### **B. Modal (Card)**
- **Backdrop**: `Black/50` (반투명 검정 배경으로 집중도 향상).
- **Animation**: `Animate-up` (아래에서 위로 부드럽게 떠오름).
- **Glassmorphism**: 살짝 들어간 투명도(`bg-white/90`)와 블러(`backdrop-blur-sm`)로 세련미 더하기.

### **C. Skill Badge**
- **Look**: Pill Shape (알약 모양).
- **Color Coding**: 
  - Expert: `bg-indigo-100 text-indigo-700`
  - Beginner: `bg-gray-100 text-gray-700`

## 5. Accessibility (접근성)
- 모든 이미지에 `alt` 태그 필수.
- 버튼은 키보드 `Tab`으로 이동 가능해야 함 (`focus:ring`).
- 텍스트 명도 대비 4.5:1 이상 준수.
