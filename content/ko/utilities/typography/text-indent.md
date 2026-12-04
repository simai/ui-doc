---
title: "첫 줄 들여쓰기"
description: "간격 척도에 따라 단락의 첫 줄을 들여씁니다."
---

# 첫 줄 들여쓰기

`indent-*` 클래스는 단락의 첫 줄을 들여씁니다. 기사나 계약서, 책처럼 단락 사이의 여백 대신 들여쓰기로 단락을 구분할 때 사용하세요.

## 예제

예제 위의 레이블은 적용한 클래스입니다.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d0)` |

## 사용 방법

바깥쪽 여백 및 안쪽 여백과 같은 간격 척도 `--sf-space-*`를 사용합니다. 제목 바로 다음의 첫 단락처럼 들여쓰기가 필요 없는 곳에는 `indent-0`를 적용하세요.

```html
<article>
  <p class="indent-0">들여쓰기 없는 첫 단락.</p>
  <p class="indent-3">첫 줄을 들여쓴 다음 단락.</p>
</article>
```

## 제약 사항

- `--sf-space-2` 토큰과 `--sf-space-3` 토큰의 값이 같으므로 `indent-2`와 `indent-3`는 같은 너비로 들여씁니다.
- 들여쓰기는 줄의 시작 쪽에 적용됩니다. 오른쪽에서 왼쪽으로 쓰는 문서에서는 오른쪽입니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [바깥쪽 여백](/ko/utilities/indents/margin/)
