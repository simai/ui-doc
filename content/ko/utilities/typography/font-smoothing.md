---
title: "글꼴 안티앨리어싱"
description: "macOS에서 글꼴 가장자리를 회색조로 부드럽게 표시하거나 시스템 기본 방식을 사용합니다."
---

# 글꼴 안티앨리어싱

이 클래스들은 macOS 브라우저의 글꼴 안티앨리어싱을 지정합니다. 어두운 배경에 밝은 텍스트를 표시할 때 `antialiased`를 사용하면 회색조로 처리해 획이 가늘어 보이고 번짐이 줄어듭니다.

## 예제

같은 밝은 텍스트를 어두운 배경에 표시했습니다. macOS 브라우저에서 차이가 보이며 다른 시스템에서는 같은 모습입니다.

:::example {id="utilities/typography/font-smoothing" label="antialiased 및 smoothing"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

`antialiased`는 회색조 안티앨리어싱을 켜고 `smoothing`는 브라우저 기본 방식으로 복원합니다. 상속되므로 어두운 패널처럼 컨테이너 전체에 적용할 수 있습니다.

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## 제약 사항

- `-webkit-font-smoothing` 및 `-moz-osx-font-smoothing` 속성은 macOS 전용입니다. Windows, Linux, iOS, Android에서는 화면이 바뀌지 않습니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [글꼴 굵기](/ko/utilities/typography/font-weight/)
