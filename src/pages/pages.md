# 📁 pages/ — 라우트 단위 화면 레이어

## 1. Overview

`pages/` 레이어는 **라우팅에 의해 직접 연결되는 최종 화면 단위**를 담당합니다.  
각 페이지는 URL(path) 하나와 1:1 또는 1:N으로 매핑되며,  
`widgets`, `features`, `entities`, `shared`를 조합하여 **사용자에게 보이는 실제 화면**을 구성합니다.

쉽게 말해,

> “라우터가 렌더링하는 최종 화면 = pages 레이어”

라고 볼 수 있습니다.

---

## 2. pages 레이어의 역할

`pages/`는 다음과 같은 역할을 수행합니다:

1. **라우트 단위 화면 구성**
    - 특정 URL에 대응하는 전체 화면(Layout 내부의 메인 콘텐츠 영역)을 정의합니다.
    - 예: `/login`, `/train-status`, `/alarm-center`, `/device-status` 등

2. **widgets / features / entities 조립**
    - 복수의 widgets를 배치하고,
    - 필요한 features를 연결하며,
    - entities 컴포넌트를 사용하여 데이터를 표현합니다.

3. **페이지 단위 UI 상태 관리**
    - 이 페이지에서만 의미 있는 **경량 UI 상태**(예: 탭 선택, 로컬 필터, 로컬 모달 open/close)를 관리할 수 있습니다.
    - 비즈니스 도메인 상태는 entities/ features 쪽으로 내려보내는 것을 원칙으로 합니다.

4. **라우트 파라미터 처리**
    - `useParams`, `useSearchParams`, `location.state` 등  
      라우팅 관련 값들을 페이지에서 해석하고 하위로 전달합니다.

---
