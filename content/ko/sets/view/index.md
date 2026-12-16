---
title: "데이터 뷰"
description: "view 세트는 하나의 데이터 포트에서 가져온 애플리케이션 레코드를 표, 레코드 카드, 보드, 카드 목록 또는 캘린더로 표시합니다."
---

# 데이터 뷰

`view` 세트는 주문, 상품, 작업, 사용자와 같은 애플리케이션 레코드를 표시합니다. 레코드, 권한과 저장은 애플리케이션이 관리합니다. 세트 컴포넌트는 데이터 포트 `simai.dataview-port`로 요청을 보내 응답을 표시합니다. 같은 목록을 표, 보드, 카드 목록, 캘린더로 볼 수 있습니다. `<sf-view>`의 `layout` 속성이 표시 형태를 결정합니다.

| 작업 | 사용할 컴포넌트 |
|:---|:---|
| 서버에 레코드가 많고 검색, 필터, 정렬, 페이지 나누기가 필요한 경우 | [`<sf-view>`](/ko/sets/view/view/) 내부에 [표 형식](/ko/sets/view/table/) 사용 |
| 레코드를 상태별 열에 표시하고 카드를 옮겨 값을 바꾸려는 경우 | [보드](/ko/sets/view/board/), `layout="board"` |
| 이미지가 있는 레코드를 그리드로 표시하려는 경우 | [카드](/ko/sets/view/cards/), `layout="cards"` |
| 레코드를 날짜별로 표시하려는 경우 | [캘린더](/ko/sets/view/calendar/), `layout="calendar"` |
| 한 레코드의 필드를 보고 편집하려는 경우 | [레코드 카드](/ko/sets/view/properties/) |

데이터 포트를 사용하지 않는 기본 목록과 표는 무료 SIMAI Framework에 포함됩니다. [목록](/ko/smart/content/list/)과 [유틸리티로 만드는 표](/ko/utilities/tables/)를 참고하세요.

## 연결

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

이 섹션의 실행 예제는 아래 ‘세트 릴리스’에 명시된 세트와 컴포넌트 버전으로 작동합니다.

## 문서

- [뷰](/ko/sets/view/view/) — `<sf-view>`. 데이터 포트에서 레코드를 가져오며 검색, 필터, 정렬, 페이지 나누기와 표시 방식 선택을 제공합니다.
- [표](/ko/sets/view/table/) — `<sf-view>` 안의 `<sf-view-table>`입니다. 열과 행, 작업, 선택, 열 설정과 페이지 나누기를 제공합니다.
- [레코드 카드](/ko/sets/view/properties/) — `<sf-view-properties>`입니다. 레코드 한 건의 필드를 섹션별로 보고 한 리비전으로 편집할 수 있습니다.
- [보드](/ko/sets/view/board/) — `<sf-view-board>`입니다. 레코드를 필드 하나의 값에 따라 여러 열에 나눠 표시하고, 카드를 옮기면 필드 값이 바뀝니다.
- [카드](/ko/sets/view/cards/) — `<sf-view-cards>`입니다. 표지, 제목과 최대 네 필드가 있는 카드 그리드로 레코드를 표시합니다.
- [캘린더](/ko/sets/view/calendar/) — `<sf-view-calendar>`입니다. 레코드를 해당 날짜에 배치하며 월, 주, 일, 목록 보기를 제공합니다.

## 세트 릴리스

아래 정보는 `@simai-studio/sets` 릴리스 카탈로그와 세트 명세를 바탕으로 합니다.

- 버전: **1.21.0**. 2026년 11월 30일에 배포된 `view-b3726e054f88` 릴리스입니다. SIMAI Framework `ui-23a7f858ed53`(Core `>=1.69.0`)를 기반으로 빌드했습니다.
- 컴포넌트: `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (프리뷰), `sf-view-board` 1.5.2 (프리뷰), `sf-view-cards` 1.5.4 (프리뷰), `sf-view-calendar` 1.3.3 (프리뷰)
- npm 패키지: `@simai-studio/view`, 페이지에 지정할 값: `data-sf-sets="view"`
- 라이선스: Pro. 소규모 사업자와 비상업적 이용자에게 무료이며, 그 외에는 SIMAI 상업용 라이선스가 필요합니다.
