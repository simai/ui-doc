---
title: "항목 사이 간격"
description: "지원 종료 예정 클래스입니다. 2027-01-01까지 기존처럼 렌더링되며, 새 마크업에는 사용하지 마세요."
---

# 항목 사이 간격

`space-x-*` 및 `space-y-*` 클래스는 SIMAI Framework에서 지원이 종료될 예정입니다(C212 (4)). 2027-01-01까지 기존처럼 렌더링되며, Loader는 페이지에서 처음 사용될 때 `SF.deprecations`에 기록합니다. 새 마크업에는 사용하지 마세요.

자식 사이 간격은 플렉스 또는 그리드 부모의 `gap-x-N`나 `gap-y-N`로 지정합니다. `space-x-reverse`와 `space-y-reverse`도 함께 지원이 종료됩니다. [항목 사이 간격](/ko/utilities/grid-and-flexbox-utilities/gap/)를 참고하세요.
## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:space-x-0`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; 적용 시작 너비 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 적용 시작 너비 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 적용 시작 너비 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-e0)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-space-1\/4)`처럼 이스케이프합니다.
