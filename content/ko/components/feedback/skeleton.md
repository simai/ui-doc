---
title: "스켈레톤"
description: "로드 중인 콘텐츠의 모양을 미리 표시해 필요한 공간을 확보합니다."
profile: reference
---

# 스켈레톤

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

스켈레톤은 텍스트 줄, 아바타, 이미지 등 로드 중인 콘텐츠의 형태와 크기를 미리 표시합니다. 실제 내용으로 교체할 때 레이아웃이 밀리지 않습니다. 모양을 예측할 수 없는 짧은 작업에는 [스피너](/ko/components/feedback/spinner/)를, 데이터가 없는 경우에는 [빈 상태](/ko/components/feedback/placeholder/)를 사용하세요.

## 예제

:::example {id="components/skeleton/basic" label="프로필 로딩"}
:::

## 마크업

기본 마크업은 `sf-skeleton` 컨테이너 안에 `sf-skeleton-text` 도형을 배치합니다.

- `sf-skeleton`은 도형을 간격 없이 세로로 배치하며 애니메이션 클래스를 지정하는 요소입니다. 이 클래스가 없으면 움직이지 않습니다.
- `sf-skeleton-text`은 하나의 도형입니다. 높이는 크기 `sf-skeleton-text--size-*`로, 너비는 `w-full`, `w-1/2` 같은 너비 유틸리티나 Framework 크기 값으로 지정합니다.
- 도형 자체에 `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded` 또는 `sf-skeleton-icon` 클래스를 지정해 모양을 변경합니다.
- `aria-hidden="true"`로 컨테이너를 스크린 리더에서 숨기고 실제 콘텐츠가 들어올 영역에는 `aria-busy="true"`를 지정하세요.

## 변형

### 모양

기본 도형은 버튼과 필드의 모서리 반경(`--sf-radius--ui`)을 사용하는 텍스트 줄입니다. `sf-skeleton-circle`는 아바타나 아이콘용 원, `sf-skeleton-square`은 버튼과 필드 반경을 사용하는 정사각형, `sf-skeleton-rounded`는 카드 반경(`--sf-radius--surface`)을 사용하는 카드 또는 이미지용 블록입니다. 너비와 높이를 지정하지 않으면 해당 단계의 정사각형이 됩니다. `1` 크기는 버튼과 높이가 같습니다. `sf-skeleton-icon`은 너비와 높이를 같게 만들어 정사각형 아이콘이나 `sf-skeleton-circle`과 함께 원형 아바타에 사용할 수 있습니다.

:::example {id="components/skeleton/overview" label="스켈레톤 모양"}
:::

### 크기

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [참조](#클래스)

`sf-skeleton-text--size-1/7`~`sf-skeleton-text--size-7` 클래스는 Framework 글자 크기 체계에 따라 도형 높이를 정합니다. 텍스트 줄에는 실제 텍스트 크기를 사용하세요. 줄 모양의 높이는 대문자 높이(글자 크기의 0.727배)를 짝수 픽셀로 반올림합니다. 글자 크기 12, 14, 16, 20, 24px에서 각각 8, 10, 12, 14, 18px입니다. 같은 크기의 줄 높이 중앙에 놓이고 텍스트처럼 이어지므로 데이터가 도착해도 페이지가 밀리지 않습니다. 원, 정사각형, 아이콘 및 높이를 직접 지정한 도형은 자신의 높이만 차지합니다. `--sf-skeleton-text--height`은 별도 크기가 없는 줄·아이콘·도형을 계산할 글자 크기, `--sf-skeleton-text--line`는 줄 높이입니다. 둘은 독립적으로 설정합니다. `1/7`, `1/6`, `1/5`은 텍스트보다 얇아 구분선이나 제목 밑줄에 사용할 수 있습니다.

:::example {id="components/skeleton/sizes" label="도형 크기"}
:::

### 애니메이션

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [참조](#클래스)

컨테이너 클래스가 모든 도형의 움직임을 결정합니다. `sf-skeleton--animation-pulse`은 불투명도를 부드럽게 바꾸고 `sf-skeleton--animation-wave`는 빛이 지나가는 효과를 주며 `sf-skeleton--animation-none`은 고정된 모양을 유지합니다. 시스템에서 동작 줄이기를 설정하면 pulse와 wave가 비활성화됩니다.

:::example {id="components/skeleton/motion" label="스켈레톤 애니메이션"}
:::

## 접근성

- 도형은 `aria-hidden="true"`로 스크린 리더에서 숨기며 포커스를 받지 않습니다.
- 데이터를 기다리는 영역에 `aria-busy="true"`을 설정하고 실제 콘텐츠로 교체한 후 `aria-busy="false"`로 변경하세요. 대기가 길다면 `sr-only`의 텍스트 또는 `role="status"`가 설정된 영역으로 사용자에게 알려 주세요.
- 로드에 실패하면 스켈레톤 대신 원인을 설명하는 메시지와 복구 동작을 제공하세요.
- 강제 색상 모드에서는 시스템 텍스트 색상으로 도형을 표시하고 빛 효과를 끕니다.

## JavaScript

컴포넌트는 매개변수로 컨테이너와 도형을 구성하는 `Skeleton` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있고 `SF.Loader.ready('Skeleton', callback)`는 등록된 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

매개변수는 `count`(도형 1~20개), `size`(높이 단계), `width` 및 `height`(도형별 값을 쉼표로 구분하며 백분율 또는 `d2` 같은 Framework 크기를 사용), `animation`(기본 `pulse`, `wave`, `none`), `variant`(`text`, `circle`, `square`, `rounded`), 정사각형용 `type: 'icon'`입니다. `aria-hidden="true"`은 컨테이너에 자동 지정됩니다. 이벤트는 발생시키지 않습니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-skeleton` |
| 구성 요소 | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| 수정자 | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-skeleton`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-skeleton-background-color` | 자리표시자 줄과 도형 | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | wave 애니메이션에서 줄 위로 지나가는 빛의 색상 | `var(--sf-surface-container-active)`. animation에 따라 다릅니다. |
| `--sf-skeleton-radius` | 줄의 모서리 반경입니다. 원형은 원을 유지합니다. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | 반복되는 막대 사이 간격입니다. 텍스트 줄은 추가 간격 없이 이어집니다. | `0` |
| `--sf-skeleton-animation-duration` | 맥박 또는 웨이브 한 주기의 지속 시간 | `calc(var(--sf-duration-slow) * 3)`. animation에 따라 다릅니다. |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-skeleton`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-skeleton-text`의 값은 `calc(var(--sf-skeleton-text--height) * 0.727)`입니다. | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-skeleton-text--size-1`의 값은 `var(--sf-ui-1--control-height)`입니다. | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-skeleton-text--size-1`의 값은 `var(--sf-text-size-1)`입니다. | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-skeleton-text--size-1`의 값은 `var(--sf-text-height-1)`입니다. | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-skeleton-text--size-1`의 값은 `var(--sf-text-height-1)`입니다. | `margin-top`, `margin-bottom`, `margin-block` |

## 관련 문서

- [스피너](/ko/components/feedback/spinner/)
- [자리 표시자](/ko/components/feedback/placeholder/)
- [스켈레톤 Smart 컴포넌트](/ko/smart/feedback/skeleton/)
