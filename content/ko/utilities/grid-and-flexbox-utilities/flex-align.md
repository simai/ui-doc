---
title: "두 축 동시 정렬"
description: "지원 종료 예정 클래스입니다. 2027-01-01까지 기존처럼 렌더링되며, 새 마크업에는 사용하지 마세요."
---

# 두 축 동시 정렬

`start-start`부터 `end-end`까지의 클래스는 SIMAI Framework에서 지원이 종료될 예정입니다(C212 (2)). 2027-01-01까지 기존처럼 렌더링되며, Loader는 페이지에서 처음 사용될 때 `SF.deprecations`에 기록합니다. 새 마크업에는 사용하지 마세요.

주축 정렬 `content-main-*`와 교차축 정렬 `items-cross-*`를 함께 쓰세요. 예를 들어 `center-center` 대신 `content-main-center items-cross-center`를 사용합니다. [주축 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-content/)를 참고하세요.
## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:start-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.
