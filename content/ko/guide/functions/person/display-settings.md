---
title: "화면 표시 설정"
description: "SF.displaySettings로 사용자가 선택한 글자 크기, 색 구성표, 텍스트 간격, 이미지와 움직임 설정을 사이트 전체에 적용합니다."
---

# 화면 표시 설정

사용자는 글자를 키우거나 색 구성표와 텍스트 간격을 바꾸고 이미지나 움직임을 줄일 수 있습니다. `SF.displaySettings`는 선택 사항을 현재 브라우저에 저장합니다. 설정 패널이 없는 페이지에도 같은 설정이 적용되며 서버로 전송하지 않습니다.

## 호출 방법

```js
SF.displaySettings.write({...SF.displaySettings.current(), textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current(); // 현재 적용된 설정
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset(); // 사이트의 기본 보기로 복원
```

| 멤버 | 동작 |
|:---|:---|
| `read()` | 브라우저에 저장된 사용자 설정을 읽습니다. 저장된 설정이 없으면 현재 페이지에 적용된 값을 반환합니다. |
| `current()` | `<html>`의 속성을 읽어 현재 적용된 설정을 반환합니다. |
| `write(settings)` | 설정을 브라우저에 저장하고 즉시 적용합니다. 빠진 필드는 기본값이 됩니다. 다른 선택을 유지하려면 현재 설정에 변경할 값을 병합해서 전달하세요. 알 수 없는 필드와 값은 무시합니다. |
| `reset()` | 저장한 선택을 지우고 사이트의 기본 보기로 복원합니다. |
| `subscribe(listener)` | 같은 사이트의 다른 탭을 포함해 선택 사항이 바뀌면 `listener(settings)`를 호출합니다. 반환된 함수로 구독을 해제할 수 있습니다. |
| `reducedMotion()` | 기기 설정이나 사이트에서 사용자가 움직임 줄이기를 선택했으면 `true`입니다. |
| `forcedColors()` | Windows 대비 테마처럼 시스템이 색상을 지정하면 `true`입니다. |
| `installSkipLink(doc?)` | 본문 바로가기 링크가 없으면 추가합니다. |
| `storageKey` | 브라우저 저장소 키인 `sf-display-settings`입니다. |
| `schemes`, `textScales`, `defaults` | 지원하는 색 구성표, 글자 크기 단계, 기본 설정입니다. |

## 설정 필드

| 필드 | 값 | `<html>` 속성 |
|:---|:---|:---|
| `scheme` | `''`(사이트 색상), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200`. 브라우저 글자 크기 대비 백분율입니다. | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

기본값에는 속성을 지정하지 않습니다. 코어 스타일이 속성을 읽으므로 서버에서 `<html>`에 속성을 설정하면 첫 렌더링부터 적용됩니다. 브라우저에 저장된 사용자 설정이 우선합니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

버튼으로 `write()`를 호출해 글자 크기, 색 구성표, 텍스트 간격을 바꿔 보세요. ‘기본 보기’는 `reset()`을 호출합니다. 본문 아래에는 `current()` 값이, 로그에는 `subscribe` 콜백의 결과가 표시됩니다. 예제 프레임에는 브라우저 저장소가 없어 새로 고칠 때까지만 선택이 유지됩니다.

:::example {id="guide/functions/display-settings" label="스크립트로 화면 표시 설정 바꾸기" preview=sandbox log_console=true}
:::

## 주의할 점

- 본문 영역이 있고 별도의 바로가기 링크가 없으면 코어가 `<body>`의 첫 요소로 본문 바로가기 링크를 추가합니다. `<html data-sf-skip-link="off">`로 끌 수 있습니다.
- 브라우저 저장소를 사용할 수 없으면 페이지를 벗어날 때까지 설정이 유지됩니다.
- 기존 저시력용 색 구성표 이름(`white`, `black`, `yellow`, `blue`, `green`)은 2027년 1월 1일까지 가장 가까운 새 구성표로 해석되며 사용 내역은 `SF.deprecations`에 기록됩니다.
- 이러한 설정만으로 사이트의 접근성 표준 준수 여부를 판단할 수는 없습니다.

## 관련 문서

- [접근성](/ko/guide/accessibility/) — SIMAI Framework가 제공하는 접근성 기능, 표준 및 화면 표시 설정 패널입니다.
- [보기 설정](/ko/guide/functions/person/preferences/) — 표나 목록에서 선택한 보기를 저장합니다.
