# 📁 feature/ — 기능 단위 레이어

## 1. Overview

`feature/`는 **사용자의 Action(행동)** 을 중심으로 구성되는 기능 단위 레이어입니다.  
각 기능은 **UI + 상태관리 + 비즈니스 로직**을 하나로 묶어 독립적인 기능 블록으로 관리합니다.

예시:

- 로그인하기
- 열차 선택하기
- 알람 확인하기
- Drawer 열기/닫기
- 필터 적용하기
- 검색하기

이처럼 **명확한 목적을 가진 기능 단위**가 feature입니다.

---

## 2. Purpose

Feature 레이어의 목적은 다음과 같습니다:

1. 사용자 행동 단위로 기능을 분리하여 유지보수성을 높임
2. UI + 로직 + 상태를 하나의 기능 단위로 독립적으로 유지
3. Entities와 Shared를 재사용하여 기능 조립의 중심 레이어로 활용
4. Widgets 또는 Pages에 기능을 제공하는 역할 수행
5. 기능 단위로 테스트·확장이 용이한 구조 제공

---

## 3. Feature의 구성 요소

Feature는 다음 요소 중 일부 또는 전부를 포함할 수 있습니다:

| 구성 요소          | 설명                                             |
| ------------------ | ------------------------------------------------ |
| **UI Component**   | 기능을 수행하는 UI (예: 버튼, 입력창, 선택창 등) |
| **Hook / Store**   | 기능을 위한 상태관리 (Zustand, custom hook 등)   |
| **Business Logic** | 기능을 수행하는 로직 (API 호출, 유효성 검사 등)  |
| **Handlers**       | 사용자의 Action을 처리하는 핸들러                |
| **Helper**         | 기능 내부에서만 사용하는 유틸성 로직             |

---

## 4. Feature로 들어가는 기능의 기준

다음 항목 중 하나라도 해당되면 feature로 간주합니다:

- 사용자가 “의미 있는 행동(Action)”을 한다
    - 클릭, 선택, 검색, 제출 등
- 상태 변화가 발생한다
- 기능을 위한 로직이 필요하다
- API 호출이 있다
- UI 단독으로는 목적을 달성할 수 없다
- 특정한 목적을 가진 기능으로 재사용 가능하다

---

## 5. Examples

### ✔ 올바른 Feature 예시

#### `train-status-select/`

- 열차 선택 기능
- Select UI + onChange 핸들러 + 상태관리 포함
- entities/train에서 가져온 데이터 사용

#### `alarm-drawer/`

- 알람 확인 기능
- Drawer 열기/닫기 로직 + 상세정보 UI 포함

#### `login/`

- 로그인 기능
- 입력값 검증 + API 호출 + UI 구성 + 에러 처리

---

### ❌ Feature가 아닌 경우

| 사례                       | 이유                  |
| -------------------------- | --------------------- |
| 단순 스타일 컴포넌트       | shared/ui에 넣어야 함 |
| 도메인 모델, API 호출 로직 | entities에서 관리     |
| 페이지 전체 화면 구성      | pages에서 관리        |
| 여러 기능을 묶어서 UI 조립 | widgets 역할          |

---

## 6. Feature 폴더 구조 예시 (권장)

### 구조 A — UI/Model 분리형

```plaintext
features/
  login/
    ui/
      login-form.tsx
    model/
      use-login.ts
      validation.ts
    index.ts
```
