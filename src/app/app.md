# 📁 app/ — 애플리케이션 초기화 및 환경 구성 레이어

## 1. Overview

`app/` 레이어는 **애플리케이션 전체의 실행 환경(App Shell)** 을 구성하는 최상위 레이어입니다.  
전역 Provider, 공통 레이아웃, 라우팅 환경 등이 모두 이 레이어에서 초기화됩니다.

현재 구조는 다음과 같이 구성됩니다:

- `layout/` — 앱 공통 레이아웃
- `providers/`
    - `mantine/` — UI 프레임워크(Mantine) Provider 및 테마/전역 CSS
    - `react-query/` — React Query Provider
    - `react-router/` — Router, Routes, Protected/Public Route
- `App.tsx` — 최상위 App Shell
- `app.md` — 문서

---
