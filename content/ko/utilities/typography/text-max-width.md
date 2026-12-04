---
title: "줄 길이"
description: "글을 편하게 읽을 수 있도록 글자 수를 기준으로 텍스트 블록의 너비를 제한합니다."
---

# 줄 길이

`measure-*` 클래스는 블록의 최대 너비를 52자, 80자 또는 96자에 해당하는 값으로 제한합니다. 기사 본문, 설명, 폼에서 넓은 화면에 맞춰 줄이 너무 길어지는 것을 방지합니다.

## 예제

### 값

배경색은 블록의 너비를 나타냅니다.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### 화면 너비

뷰포트 너비를 바꿔 보세요. `lg`부터 한 줄에 더 많은 글자가 들어갑니다.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:measure`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## 사용 방법

`--sf-measure-*` 척도에서 한 글자의 너비는 기본 글자 크기(`--sf-measure--char`)의 절반이며 각 단계는 그 배수입니다. 글자 크기, 표시 밀도, 브라우저의 글꼴 크기에 맞춰 최대 너비도 변하므로 한 줄의 글자 수가 비슷하게 유지됩니다.

| 클래스 | 너비 | 글자 크기가 16일 때 | 용도 |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | 좁은 단, 캡션, 이미지 옆의 글 |
| `measure` | `--sf-measure-80` | 640 px | 본문 |
| `measure-wide` | `--sf-measure-96` | 768 px | 참고 자료, 본문에 포함된 표 |

나머지 20자, 28자, 36자, 44자, 64자 단계는 [`w-measure-*`, `max-w-measure-*` 및 `min-w-measure-*`](/ko/utilities/sizes/width/) 클래스로 블록의 너비를 지정합니다.

```html
<article class="measure">
  <p>기사의 본문 단락…</p>
</article>
```

## 제약 사항

- 이 클래스는 `max-width`만 지정합니다. 블록을 가운데 놓으려면 `m-inline-auto`로 바깥쪽 여백을 설정하거나 부모의 레이아웃을 사용하세요.
- 폭이 넓은 글자나 고정폭 글꼴을 쓰면 실제 한 줄에 들어가는 글자 수가 달라집니다.

## 관련 문서

- [텍스트 크기](/ko/utilities/typography/text-size/)
- [최대 너비](/ko/utilities/sizes/max-width/)
