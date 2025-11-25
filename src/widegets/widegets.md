# 📁 widgets/ — 화면 섹션(UI 조립) 레이어

## 1. Overview

`widgets/`는 **entities, features, shared UI 컴포넌트**를 조합하여  
**화면의 특정 섹션(section)** 을 구성하는 중간 레이어입니다.

Widgets는 **로직을 직접 구현하지 않고**,  
이미 만들어진 기능(feature)과 데이터(entity)를 가져와  
**UI를 조립하고 구성**하는 역할을 담당합니다.

예시:

- 열차 상태 패널
- 알람 화면의 상단 섹션
- 디바이스 상태 섹션
- 리스트 + 필터 조합 UI
- Drawer 내부 콘텐츠 UI 조립

---

## 2. Purpose

Widgets 레이어의 목적은 다음과 같습니다:

1. **여러 기능(feature)과 데이터(entity)를 조합해 화면의 섹션을 구성**
2. **UI 구조와 배치를 담당하여 pages의 복잡도를 낮춤**
3. **재사용 가능한 “UI 조립 단위”를 제공**
4. Features를 조합해 더 큰 단위의 UI를 만들 수 있도록 함
5. 페이지 전체가 아닌 “일부 UI 구성 섹션”을 분리하여 유지보수성 향상

---

## 3. Widgets의 구성 요소

Widgets는 보통 다음 요소들을 포함합니다:

| 구성 요소                     | 설명                                       |
| ----------------------------- | ------------------------------------------ |
| **UI Layout**                 | 해당 섹션의 레이아웃·배치                  |
| **Feature 조합**              | 검색/필터/Drawer 등 feature 컴포넌트 조합  |
| **Entity 컴포넌트 사용**      | 리스트, 항목, 카드 등 데이터를 표현하는 UI |
| **비즈니스와 무관한 UI 상태** | UI 오픈/닫힘, 탭 선택 등 단순 UI 제어      |
| **CSS, 스타일링**             | 섹션 레벨 스타일                           |

> ⚠ **Widgets는 비즈니스 로직을 포함하지 않습니다.**  
> API 호출, 도메인 로직, 중요한 상태기관리는 feature 또는 entity가 담당합니다.

---

## 4. Widget에 포함되는 기능의 기준

다음 상황이라면 widgets로 분리하는 것이 적절합니다:

- 화면에서 **하나의 의미 있는 섹션**을 만들고 싶을 때
- 여러 feature를 조합하여 **큰 UI 블록**을 구성할 때
- 페이지가 너무 커지지 않도록 영역을 분리하고 싶을 때
- 로직 없이 UI 조립 중심의 요소가 필요할 때
- 재사용 가능한 UI + feature 조합 블록을 만들고 싶을 때

---

## 5. Examples

### ✔ 올바른 Widget 예시

#### `train-status-panel/`

- 열차 번호 선택 feature
- 열차 상태 리스트(entity)
- 디바이스 상태(feature 또는 entity)
- UI 배치(Layout)

→ 하나의 화면 섹션을 구성하는 단위이므로 widget이 맞음.

#### `alarm-section/`

- AlarmTable(entity)
- ActionPlanDrawerLauncher(feature)
- 필터/검색 feature
- 상단 헤더 UI

→ 알람 화면의 하나의 섹션이므로 widget에 적합.

---

### ❌ Widget이 아닌 경우

| 사례                                      | 이유                  |
| ----------------------------------------- | --------------------- |
| 단일 기능(로그인 폼, 필터 기능)           | feature로 분리해야 함 |
| 도메인 데이터·로직 (API, 모델, schema 등) | entities로 관리       |
| 페이지 전체 화면 구성                     | pages 역할            |
| 단순 스타일 컴포넌트                      | shared/ui가 맞음      |

---

## 6. Widgets 폴더 구조 예시 (권장)

Widgets는 보통 UI 중심이기 때문에 파일 수가 적은 편입니다.

### 구조 A — 단일 파일 구성

```plaintext
widgets/
  train-status-panel/
    train-status-panel.tsx
    index.ts
```
