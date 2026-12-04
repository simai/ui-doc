---
title: "컴포넌트 세트"
description: "컴포넌트 세트는 관리자 화면, 데이터 뷰, 채팅, 페이지 편집, 차트, 효과와 같이 특정 기능을 위한 스마트 컴포넌트 모음입니다. SIMAI Framework를 사용하는 페이지에 한 줄로 연결할 수 있습니다."
---

# 컴포넌트 세트

무료 SIMAI Framework에는 유틸리티, 컴포넌트, 스마트 컴포넌트, 기본 목록과 표 등 범용 UI 요소가 포함됩니다. 관리자 화면, 작업 보드, 채팅, 페이지 편집기, 차트와 같이 특정 작업에 필요한 기능은 Framework 위에서 작동하는 **컴포넌트 세트**로 제공됩니다.

세트를 사용하려면 SIMAI Framework `5.20261103.2154`(`core.runtime` 1.25.0) 이상이 필요합니다. 세트 릴리스별 최소 Core 버전은 아래 카탈로그에 표시됩니다. 이전 `pro` 패키지의 릴리스를 고정한 프로젝트에서는 2027년 3월 1일까지 계속 사용할 수 있습니다. [Pro](/ko/pro/)를 참고하세요.

## 세트란?

세트는 특정 기능을 담당하며 함께 배포되는 스마트 컴포넌트 모음입니다.

- 각 세트에는 `effects`, `chat`처럼 짧은 이름이 하나 있습니다.
- 세트는 SIMAI Framework 위에서 동작하며 Framework 컴포넌트를 그대로 활용합니다.
- 세트가 자체 컴포넌트를 정의하므로 세트에 새 컴포넌트를 추가해도 SIMAI Framework를 새로 배포할 필요가 없습니다.
- 각 세트는 npm에서 자체 버전이 있는 `@simai-studio/<세트>` 패키지로 배포됩니다.

SIMAI Framework를 연결한 스크립트에서 필요한 세트를 한 줄로 지정합니다.

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

Loader는 페이지에 실제로 쓰이는 세트 컴포넌트만 로드합니다. 자세한 내용은 [세트 연결](/ko/sets/connect/)를 참고하세요.

## Framework와 세트의 역할

- 버튼, 필드, 메뉴, 목록, 폼, 대화상자, 토큰, 테마 같은 범용 요소는 SIMAI Framework에 포함됩니다.
- 세트는 Framework 컴포넌트를 조합해 특정 기능에 필요한 컴포넌트를 제공합니다.
- 세트는 다른 세트에 의존할 수 있습니다. 예를 들어 채팅은 `view` 세트의 컴포넌트로 대화를 표시합니다. 이 경우 페이지에 필요한 세트를 모두 지정합니다.

기본 목록과 기본 표는 무료 SIMAI Framework에 포함됩니다. 정렬, 필터, 페이지 나누기, 다른 표시 형태가 필요하면 `view` 세트를 사용하세요.

## 세트 카탈로그

이 카탈로그는 `@simai-studio/sets`의 릴리스 카탈로그와 각 세트 명세를 바탕으로 갱신하며, 세트별 최신 릴리스를 표시합니다.

:::card
### 관리자 화면 — `admin`

관리 UI를 구성하는 세트입니다. 관리자 메뉴 `sf-admin-menu`는 탐색 포트에서 사이트 섹션을 받아 표시하며 검색, 객체 메뉴, 편집 모드, 설정을 제공합니다. 페이지 셸 `sf-admin-shell`, 알림 목록 `sf-admin-notifications`, 백그라운드 작업 표시기 `sf-admin-activity`도 포함됩니다.

- 버전: **1.2.3**. 2026년 11월 27일에 배포된 `admin-dfdf718c8ae4` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.67.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (프리뷰), `sf-admin-notifications` 1.0.0 (프리뷰), `sf-admin-activity` 1.0.0 (프리뷰)
- npm 패키지: `@simai-studio/admin`, 페이지에 지정할 값: `data-sf-sets="admin"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- [세트 문서](/ko/sets/admin/) · [admin.simai.io 세트 사이트](https://admin.simai.io/)
:::

:::card
### 차트 — `chart`

꺾은선, 막대, 원형, 히트맵, 퍼널, 게이지, 산점도, 상자 수염, 레이더, 캔들스틱, 폭포, 트리맵, 타임라인, 생키, 선버스트, 지도 차트를 제공합니다. 각 차트는 도구 설명, 키보드로 움직이는 커서, 텍스트 설명, 표 형식 데이터를 제공합니다.

- 버전: **1.3.0**. 2026년 11월 22일에 배포된 `chart-105ea59b8819` 릴리스입니다. SIMAI Framework `ui-078a4b4c6f6e`(Core `>=1.38.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-chart-bar` 0.6.0 (프리뷰), `sf-chart-box` 0.2.0 (프리뷰), `sf-chart-candlestick` 0.1.1 (프리뷰), `sf-chart-funnel` 0.1.1 (프리뷰), `sf-chart-gauge` 0.1.1 (프리뷰), `sf-chart-heatmap` 0.1.2 (프리뷰), `sf-chart-line` 0.5.0 (프리뷰), `sf-chart-map` 0.1.1 (프리뷰), `sf-chart-metric` 1.0.0 (프리뷰), `sf-chart-parts` 0.4.0 (프리뷰), `sf-chart-pie` 0.4.0 (프리뷰), `sf-chart-radar` 0.2.0 (프리뷰), `sf-chart-sankey` 0.1.1 (프리뷰), `sf-chart-scatter` 0.2.0 (프리뷰), `sf-chart-sparkline` 0.2.1 (프리뷰), `sf-chart-sunburst` 0.1.1 (프리뷰), `sf-chart-timeline` 0.1.1 (프리뷰), `sf-chart-treemap` 0.1.1 (프리뷰), `sf-chart-waterfall` 0.2.0 (프리뷰)
- npm 패키지: `@simai-studio/chart`, 페이지에 지정할 값: `data-sf-sets="chart"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- [세트 문서](/ko/sets/chart/)
:::

:::card
### 채팅 — `chat`

페이지에 대화를 표시합니다. 채팅 창 `sf-chat-window`에서 대화 목록, 대화 내용, 입력 필드, 참가자를 보여 줍니다. 메시지 `sf-chat-message`, 입력 필드 `sf-chat-composer`, 대화 상대 선택 `sf-chat-interlocutor`, 대화 목록 `sf-chat-threads`도 제공합니다.

- 버전: **1.1.2**. 2026년 11월 27일에 배포된 `chat-781e310b0302` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.58.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm 패키지: `@simai-studio/chat`, 페이지에 지정할 값: `data-sf-sets="chat"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- 필요한 세트: `view` `>=1.3.0 <2.0.0`
- [세트 문서](/ko/sets/chat/)
:::

:::card
### 페이지 편집기 — `editor`

통합 페이지 블록 편집기 `sf-editor`입니다. 레이아웃과 텍스트를 한 문서에서 관리하며 중첩 단계 편집, 블록 카탈로그와 설정, 데이터 연결, 블록 빌더, 페이지 패널을 제공합니다. 페이지, 블록, 테마, 권한, 데이터 원본은 애플리케이션에서 제공합니다.

- 버전: **1.6.3**. 2026년 11월 28일에 배포된 `editor-bf638d73f3ea` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.43.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-editor` 1.6.3
- npm 패키지: `@simai-studio/editor`, 페이지에 지정할 값: `data-sf-sets="editor"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- [세트 문서](/ko/sets/editor/)
:::

:::card
### 효과 — `effects`

페이지에 애니메이션 배경을 넣을 수 있습니다. 요소 `sf-effect`와 렌더링 엔진, 효과 카탈로그를 제공합니다.

- 버전: **1.0.0**. 2026년 11월 3일에 배포된 `effects-ad9823f83a56` 릴리스입니다. SIMAI Framework `ui-eea8c0a97cc7`(Core `>=1.25.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-effect` (프리뷰)
- npm 패키지: `@simai-studio/effects`, 페이지에 지정할 값: `data-sf-sets="effects"`
- 라이선스: SIMAI Framework와 동일한 Apache-2.0
- [세트 문서](/ko/sets/effects/) · [effects.simai.io 세트 사이트](https://effects.simai.io/)
:::

:::card
### 메일 — `mail`

메일 편집기의 구성 요소입니다. 메일 목록 `sf-mail-letters`, 블록 라이브러리 `sf-mail-library`, 메일 구조 `sf-mail-structure`, 메일 캔버스 `sf-mail-canvas`, 속성 패널 `sf-mail-inspector`를 제공합니다. 메일과 블록 데이터, 저장 동작은 애플리케이션에서 제공합니다.

- 버전: **1.0.2**. 2026년 11월 27일에 배포된 `mail-2cc3c5454ba2` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.69.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- npm 패키지: `@simai-studio/mail`, 페이지에 지정할 값: `data-sf-sets="mail"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- [세트 문서](/ko/sets/mail/)
:::

:::card
### 데이터 뷰 — `view`

애플리케이션 레코드를 여러 형태로 표시합니다. 데이터 포트에 연결하는 뷰 `sf-view`, 검색·필터·정렬·페이지 나누기·열·행 작업을 지원하는 표 `sf-view-table`, 레코드 카드 `sf-view-properties`, 피드 `sf-view-flow`, 보드 `sf-view-board`, 카드 목록 `sf-view-cards`, 캘린더 `sf-view-calendar`를 제공합니다.

- 버전: **1.20.1**. 2026년 11월 28일에 배포된 `view-576ff3348e33` 릴리스입니다. SIMAI Framework `ui-4f5678e8c0ed`(Core `>=1.69.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2 (프리뷰), `sf-view-board` 1.5.2 (프리뷰), `sf-view-cards` 1.5.4 (프리뷰), `sf-view-calendar` 1.3.3 (프리뷰)
- npm 패키지: `@simai-studio/view`, 페이지에 지정할 값: `data-sf-sets="view"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
- [세트 문서](/ko/sets/view/)
:::

## 세트 사용 방법

- [세트 연결](/ko/sets/connect/) — 페이지에서 한 줄로 연결합니다.
- [버전 및 호환성](/ko/sets/versions/) — 사용 중인 SIMAI Framework와 호환되는 릴리스를 확인합니다.
- [라이선스](/ko/sets/licence/) — 유료 세트와 이용 조건을 확인합니다.
- [컴포넌트 이름](/ko/sets/names/) — 여러 세트의 이름이 충돌하지 않는 이유를 알아봅니다.
