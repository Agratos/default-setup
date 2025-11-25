# 📁 entities/ — 도메인 모델 레이어

## 1. Overview

`entities/`는 **프로젝트의 핵심 도메인 모델을 담당하는 레이어**입니다.

각 도메인은 다음 요소를 포함합니다:

- **데이터 모델(Type, Schema)**
- **도메인 API**
- **도메인 전용 상태관리(Store)**
- **도메인 단위 UI 컴포넌트(Entity UI)**
- **비즈니스 규칙(도메인 로직)**

즉, **특정 도메인(Train, Alarm, Device, User 등)** 을 기준으로  
“데이터 + 로직 + 도메인 UI”가 모두 묶여 있는 레이어입니다.

---

## 2. Purpose

Entities 레이어의 목적은 다음과 같습니다:

1. **도메인에 해당하는 핵심 모델을 한 곳에서 관리**
2. **데이터 구조(Type)와 핵심 로직을 안정적으로 제공**
3. **비즈니스 도메인을 기준으로 기능을 분리하여 유지보수성 향상**
4. **Feature, Widget 등 상위 레이어에서 재사용 가능한 도메인 단위 제공**
5. 프로젝트 전반에서 **일관된 도메인 모델 구조**를 유지

---

## 3. Entity의 구성 요소

하나의 entity는 다음 요소 중 일부 또는 전부를 가질 수 있습니다:

| 구성 요소    | 설명                                       |
| ------------ | ------------------------------------------ |
| **model/**   | 도메인 타입, 인터페이스, enum, schema(Zod) |
| **api/**     | 도메인 API (React Query hooks 등)          |
| **store/**   | 도메인 상태(Zustand 등)                    |
| **ui/**      | 도메인 단위 UI (예: TrainRow, AlarmItem)   |
| **lib/**     | 도메인 비즈니스 로직, 계산 함수 등         |
| **index.ts** | 외부 공개용 export                         |

---

## 4. Entity에 포함되는 기준

다음 조건을 만족하면 entities에 포함합니다:

- **도메인에 속하는 데이터 구조를 가지는가?**
- **프로젝트 여러 곳에서 재사용되는 도메인 로직인가?**
- **API를 호출하는 주체가 하나의 도메인인가?**
- **도메인 UI(리스트 아이템, 카드 형태의 UI)가 있는가?**
- **특정 feature에 종속되지 않는가?**

---

## 5. Examples

### ✔ 올바른 Entity 예시

#### `train/`

- `api/use-train-list.ts`
- `api/use-train-status.ts`
- `model/train.schema.ts`
- `model/train.enums.ts`
- `ui/train-item.tsx` (열차 row, 열차 카드 등)
- `lib/parse-train-status.ts`

#### `alarm/`

- `api/use-alarm-pagination.ts`
- `model/alarm.schema.ts`
- `ui/alarm-item.tsx`
- `lib/filter-alarms.ts`

#### `device/`

- `api/use-device-status.ts`
- `model/device.types.ts`
- `ui/device-status-item.tsx`

#### `user/`

- `api/use-user.ts`
- `model/user.types.ts`
- `store/use-user-store.ts`

---

### ❌ Entity가 아닌 경우

| 사례                    | 이유                    |
| ----------------------- | ----------------------- |
| 단순 UI 컴포넌트        | shared/ui로 이동해야 함 |
| 사용자 action 중심 기능 | feature                 |
| 여러 기능을 조립한 UI   | widgets                 |
| 페이지 전체 화면 구성   | pages                   |
| 전역 공용 유틸          | shared/utils            |

---

## 6. Entity 폴더 구조 예시 (권장)

### 예: train 도메인

```plaintext
entities/
  train/
    api/
      use-train-list.ts
      use-train-status.ts
    model/
      train.schema.ts
      train.types.ts
      train.enums.ts
    lib/
      parse-train-data.ts
    ui/
      train-item.tsx
      train-status-row.tsx
    index.ts
```
