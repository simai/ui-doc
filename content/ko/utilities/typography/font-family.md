---
title: "글꼴 계열"
description: "텍스트에 산세리프, 세리프 또는 고정폭 글꼴 모음을 적용합니다."
---

# 글꼴 계열

`sans`, `serif`, `mono`는 테마 토큰으로 글꼴 계열을 지정합니다. 코드, 식별자, 자릿수를 비교하는 숫자에는 `mono`를, 책처럼 보이는 본문에는 `serif`를 사용하세요.

## 예제

예제 위의 레이블은 적용한 클래스입니다.

:::example {id="utilities/typography/font-family" label="sans, serif, mono"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `sans` | `font-family: var(--sf-sans)` | — |
| `serif` | `font-family: var(--sf-serif)` | — |
| `mono` | `font-family: var(--sf-mono)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-sans` | `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, BlinkMacSystemFont, "Segoe UI",
Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` |
| `--sf-serif` | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` |
| `--sf-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
"Courier New", monospace` |

## 사용 방법

각 클래스는 `--sf-sans`, `--sf-serif`, `--sf-mono` 중 해당하는 토큰을 읽습니다. 토큰은 글꼴 목록이며 브라우저는 설치된 첫 번째 글꼴을 선택합니다.

```html
<p>빌드 명령: <code class="mono">npm run build</code></p>
<blockquote class="serif italic">책 본문 스타일의 인용문.</blockquote>
```

같은 용도의 텍스트 전체에 브랜드 글꼴을 적용하려면 프로젝트 테마에서 토큰을 재정의하세요.

```css
:root {
  --sf-serif: "PT Serif", ui-serif, Georgia, serif;
}
```

## 제약 사항

- 페이지 기본 글꼴은 `sans` 클래스가 아니라 테마(`--sf-text--family`)에서 정합니다. `sans`는 시스템 글꼴 모음을 사용하므로 나머지 텍스트와 다를 수 있습니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [타이포그래피](/ko/guide/size-and-type/typography/)
- [모든 토큰](/ko/guide/colour/all-tokens/)
