---
title: "외곽선 간격"
description: "요소의 테두리와 외곽선 사이에 1~4픽셀의 간격을 둡니다."
---

# 외곽선 간격

`outline-offset-{n}` 클래스는 테두리와 외곽선 사이의 간격인 `outline-offset`를 지정합니다. 포커스 버튼에서처럼 외곽선을 요소의 배경이나 테두리와 구분할 때 사용하세요.

## 예제

`outline-2 outline-primary` 외곽선에 간격이 없는 경우와 `1` … `4`을 적용한 경우입니다.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 사용 방법

| 클래스 | `1rem = 16px`일 때의 간격 |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

클래스를 생략하면 간격이 0이 되어 외곽선이 테두리에 붙습니다.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">링크</a>
```

## 제약 사항

- 간격이 0이거나 음수인 클래스는 없습니다.
- 화면 너비 및 상태 접두사는 없습니다. 간격은 미리 지정하고 상태에 따라 외곽선 두께나 색상을 바꾸세요.

## 관련 문서

- [외곽선 두께](/ko/utilities/outline/outline-width/)
- [외곽선 색상](/ko/utilities/outline/outline-color/)
- [선택 링](/ko/utilities/outline/ring/)
