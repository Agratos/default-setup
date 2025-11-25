# 📁 shared/ — 공용 레이어 (UI · 유틸 · 라이브러리)

## 1. Overview

`shared/`는 **프로젝트 전역에서 공용으로 재사용되는 요소들**을 모아두는 레이어입니다.  
특정 도메인에 종속되지 않으며, 어떤 레이어에서도 사용 가능한 가장 낮은 수준의 구성 요소들이 포함됩니다.

`shared/`는 프로젝트 전체를 구성하는 **UI, 로직, 타입, 라이브러리, 유틸리티**의 기반 역할을 합니다.

---

## 2. Purpose

Shared 레이어의 목적은 다음과 같습니다:

1. **반복되는 요소의 재사용을 극대화하여 중복 제거**
2. **도메인과 비즈니스 로직을 분리하여 공통 기반 제공**
3. **다른 모든 레이어에서 안전하게 import 가능한 기반 레이어 역할**
4. **UI 요소, type, utils 등 프로젝트 전반을 안정적으로 구성**

---

## 3. Shared의 구성 요소

Shared에는 다음과 같은 요소들이 포함됩니다:

| 구성 요소              | 설명                                        |
| ---------------------- | ------------------------------------------- |
| **UI Components**      | 공통 버튼, 모달, 입력 UI, 테이블 등         |
| **Lib / Utils**        | axios wrapper, logger, date utils 등        |
| **Hooks**              | 공용 훅 (예: useToggle, usePagination 등)   |
| **Types / Interfaces** | 공용 타입 또는 전역 타입 정의               |
| **Design Tokens**      | 색상, 폰트, spacing 등 스타일 가이드        |
| **Config**             | 공통 설정 (API baseURL, WebAuthn config 등) |
| **Assets**             | 아이콘, 이미지, SVG, 폰트 등                |

---

## 4. Shared에 들어가는 기준

Shared에 들어가야 하는 요소들은 다음 규칙을 따릅니다:

- **도메인에 종속되지 않는다**
- **여러 레이어에서 반복적으로 사용된다**
- **하나의 기능(feature)로 분리될 이유가 없다**
- **UI 조립(widget)이나 page 특화가 아니다**
- **어디에서든 import 가능해야 한다**

---

## 5. Examples

### ✔ 올바른 Shared 예시

#### UI

- Button, IconButton
- Modal, Drawer
- Typography(H1, B1 등)
- Table, Badge, Card 등 공통 컴포넌트
- 상태 색상 DotIcon

#### Utils / Lib

- axios instance (API wrapper)
- fetch wrapper
- logger
- base64, debounce, throttle
- storage helpers (localStorage/Session utils)

#### Config

- `api.config.ts` → baseURL 설정
- `web-authn.ts` → rpId 등 공통 설정
- 환경 변수 관련 config

#### Hooks

- useBoolean / useToggle
- useDisclosure
- usePagination
- 공통 form helpers

---

### ❌ Shared가 아닌 경우

| 사례                        | 이유                                 |
| --------------------------- | ------------------------------------ |
| 특정 도메인에만 사용되는 UI | entities 또는 features로 이동해야 함 |
| 비즈니스 로직, API 호출     | entities에 있어야 함                 |
| action 기반 기능            | features                             |
| 여러 기능을 조합한 UI block | widgets                              |
| 페이지 전체 화면 구성       | pages                                |

---

## 6. Shared 폴더 구조 예시 (권장)

```plaintext
shared/
  ui/
    button/
      button.tsx
    modal/
      modal.tsx
    typography/
      h1.tsx
      b1.tsx
    table/
      table.tsx
    index.ts
  lib/
    axios/
      instance.ts
      interceptors.ts
    logger.ts
  hooks/
    use-toggle.ts
    use-pagination.ts
  config/
    api.config.ts
    web-authn.ts
  utils/
    date.ts
    storage.ts
    base64.ts
  assets/
    svg/
    images/
  types/
    global.ts
```
