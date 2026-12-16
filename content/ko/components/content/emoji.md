---
title: "이모지"
description: "이 컴포넌트는 2027년 1월 1일까지 지원됩니다. 텍스트 안의 이모지는 별도의 클래스 없이 문자 그대로 작성하세요."
profile: reference
---

# 이모지

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji`은 SIMAI Framework에서 지원 종료 예정입니다(C187 (8)). 2027년 1월 1일까지 기존 모양을 유지하며 페이지에서 처음 사용하면 `SF.deprecations`에 기록됩니다. 새 마크업에서는 텍스트 안에 이모지 문자를 그대로 넣으세요. 상태와 동작은 [아이콘](/ko/components/content/icons/)과 텍스트로 전달하세요.

아래는 기존 페이지에서 사용 중인 이전 마크업입니다.

## 예제

:::example {id="components/emoji/overview" label="Emoji 텍스트 줄 안에서"}
:::

## 마크업

위 예제처럼 `<span class="sf-emoji">` 안에 이모지 문자를 넣으세요.

- 크기 클래스를 지정하지 않으면 일반 텍스트처럼 `1` 단계가 적용됩니다.
- 의미가 있는 이모지에는 `role="img"` 및 `aria-label`를, 장식용 이모지에는 `aria-hidden="true"`을 지정하세요(‘접근성’ 참조).

## 변형

### 크기

`1/3`, `1/2`, `1`, `2` 및 `3`는 텍스트 크기 단계와 같습니다. 이모지가 있는 줄과 같은 단계를 선택하세요. 더 큰 이모지를 쓰면 줄 높이가 늘어납니다. 1단계 줄에 크기 2의 이모지를 넣으면 높이가 24px에서 28px로, 크기 3을 넣으면 36px로 늘어납니다. 큰 이모지는 단락 밖에 따로 배치하세요.

:::example {id="components/emoji/sizes" label="크기 emoji"}
:::

## 접근성

- 의미가 있는 이모지에는 `role="img"`과 그 의미를 설명하는 `aria-label`를 지정하세요. 그러지 않으면 스크린 리더가 운영체제에서 제공하는 문자 이름을 읽거나 건너뛸 수 있습니다.
- 장식용 문자는 `aria-hidden="true"`로 보조 기술에서 숨기세요.
- 상태, 오류 또는 동작을 이모지만으로 전달하지 마세요. 텍스트를 함께 제공하세요.

:::example {id="components/emoji/semantics" label="의미 있는 이모지와 장식용 이모지 emoji"}
:::

## JavaScript

`sf-emoji` 마크업은 스크립트 없이 작동합니다. 컴포넌트가 등록하는 `Emoji` 클래스는 매개변수로 요소를 생성합니다. `emoji`은 문자 자체, `name`는 문자 대신 사용할 단축 코드, `label` 또는 `title`은 접근 가능한 이름, `decorative`은 보조 기술에서 문자를 숨기는 옵션이며 `size`도 지원합니다. `decorative`가 없으면 요소에 `role="img"`과 `aria-label`을 설정합니다. 이벤트는 발생시키지 않습니다.

`skin`에는 피부색을 `1`~`5` 또는 `light`, `medium-light`, `medium`, `medium-dark`, `dark`로 지정할 수 있습니다. 피부색은 스타일이 아니라 이모지 문자의 일부입니다. 손이나 사람처럼 피부색을 지원하는 이모지 뒤에만 수정 문자를 추가하며 다른 문자는 그대로 유지합니다.

`window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`을 사용할 수 있습니다. `SF.Loader.ready('Emoji', callback)`는 클래스가 등록되면 해당 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: '축하', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: '안녕하세요', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 크기 | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-emoji`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## 관련 문서

- [아이콘](/ko/components/content/icons/)
