---
title: "브랜드 배경색"
description: "공유 버튼이나 프로필 링크의 배경을 소셜 네트워크 또는 서비스의 브랜드 색상으로 채웁니다."
---

# 브랜드 배경색

`bg-{서비스}` 클래스는 소셜 네트워크나 메신저의 브랜드 색상을 채웁니다. 테마 색상보다 서비스 고유 색상을 알아보는 것이 중요한 공유 버튼이나 프로필 링크에 사용하세요.

## 예제

### 서비스 색상

각 예제 아래에 배경을 채우는 클래스를 표시했습니다.

:::example {id="utilities/background/background-color-brand" label="브랜드 색상"}
:::

### 포인터를 올렸을 때의 색상

`hover:` 접두사를 붙이면 포인터를 올렸을 때 서비스의 색상이 나타납니다.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp 및 hover:bg-telegram"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-fb` | `background-color: #2B74E1` | — |
| `bg-fb-messenger` | `background-color: #e72c83; background-image: linear-gradient(to bottom, #e72c83 0%, #a742c6 100%)` | — |
| `bg-youtube` | `background-color: #F60D00` | — |
| `bg-whatsapp` | `background-color: #30B944` | — |
| `bg-instagram` | `background-color: #d6249f; background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)` | — |
| `bg-wechat` | `background-color: #2CAD19` | — |
| `bg-tiktok` | `background-color: #000000; .bg-tiktok:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tiktok:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-sinaweibo` | `background-color: #E32429` | — |
| `bg-qq` | `background-color: #000000; .bg-qq:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-qq:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-telegram` | `background-color: #36A7E7` | — |
| `bg-snapchat` | `background-color: #FDFC02` | — |
| `bg-kuaishou` | `background-color: #F74908` | — |
| `bg-qzone` | `background-color: #FACE00` | — |
| `bg-pinterest` | `background-color: #CD0900` | — |
| `bg-twitter` | `background-color: #349AEF` | — |
| `bg-reddit` | `background-color: #F74502` | — |
| `bg-quora` | `background-color: #B92C26` | — |
| `bg-skype` | `background-color: #00aff0; background: linear-gradient(#88d9f8, #00aff0)` | — |
| `bg-msteams` | `background-color: #2C3794` | — |
| `bg-linkedin` | `background-color: #2466C2` | — |
| `bg-vk` | `background-color: #0077FF` | — |
| `bg-viber` | `background-color: #7360F2` | — |
| `bg-vimeo` | `background-color: #1AB7EA` | — |
| `bg-ok` | `background-color: #EE8208` | — |
| `bg-tumblr` | `background-color: #001935; .bg-tumblr:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tumblr:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-behance` | `background-color: #0057FF` | — |
| `bg-soundcloud` | `background-color: #FF5500` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:bg-fb`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## 사용 방법

브랜드 색상은 테마에 따라 바뀌지 않습니다. 글자와 아이콘 색상을 직접 선택하고 대비를 확인하세요. 밝은 배경(`bg-snapchat`, `bg-qzone`)에는 어두운 텍스트, 나머지에는 밝은 텍스트가 필요합니다.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

여러 버튼을 차분하게 배치하려면 기본 배경을 중립색으로 두고 포인터를 올렸을 때만 서비스 색상을 표시하세요.

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## 제약 사항

- 이 릴리스의 `bg-fb-messenger`는 요소를 채우지 않습니다. `background-color` 속성에 그라데이션을 지정해 브라우저가 유효하지 않은 값을 무시하기 때문입니다.
- `bg-instagram`와 `bg-skype`는 `background` 속성으로 그라데이션을 지정하므로 다른 클래스에서 설정한 배경 이미지, 크기, 위치를 초기화합니다.
- 화면 너비 접두사는 없으며 상태 접두사는 `hover:`만 있습니다.

## 관련 문서

- [배경색](/ko/utilities/background/background-color/)
- [글자색](/ko/utilities/text-formatting/text-color/)
