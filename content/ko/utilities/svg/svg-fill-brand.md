---
title: "SVG 브랜드 채우기 색상"
description: "SVG 아이콘을 소셜 네트워크나 서비스의 브랜드 색상으로 채웁니다."
---

# SVG 브랜드 채우기 색상

이 그룹은 `fill-telegram`, `fill-vk`, `fill-youtube` 등 서비스별 브랜드 색상으로 `fill`을 지정합니다. 소셜 네트워크 링크 아이콘에 사용하세요.

## 예제

### 색상

:::example {id="utilities/svg/svg-fill-brand" label="브랜드 색상"}
:::

### 포인터를 올렸을 때

중립색 아이콘에 포인터를 올리면 브랜드 색상으로 바뀝니다.

:::example {id="utilities/svg/svg-fill-brand-hover" label="hover:fill-* 브랜드 색상"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:fill-fb`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 포인터를 올리면 색이 바뀌는 중립색 아이콘

소셜 아이콘을 중립색으로 나열하고 포인터를 올릴 때만 브랜드 색상을 표시할 수 있습니다.

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

소셜 버튼의 배경색은 [브랜드 배경색](/ko/utilities/background/background-color-brand/) 클래스로 지정합니다.

## 제약 사항

- 브랜드 색상은 고정값이므로 테마에 따라 바뀌지 않습니다. `fill-tiktok`와 `fill-qq`는 검은색이고 `fill-tumblr`는 검은색에 가까워 어두운 표면에서는 보이지 않습니다. 어두운 테마에서는 아이콘 뒤에 배경을 두거나 중립 역할 색상을 사용하세요.
- 텍스트 없는 아이콘 링크에는 접근 가능한 이름이 필요합니다. 링크에 `aria-label`를 지정하세요.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [채우기 색상](/ko/utilities/svg/svg-fill-color/)
- [브랜드 배경색](/ko/utilities/background/background-color-brand/)
