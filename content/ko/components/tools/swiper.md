---
title: "슬라이드 전환 엔진"
description: "버튼, 키보드 또는 드래그로 슬라이드를 이동하는 슬라이더 및 갤러리용 엔진입니다."
profile: reference
---

# 슬라이드 전환 엔진

Framework의 슬라이드 전환 엔진(Swiper)은 버튼, 키보드, 드래그 또는 스크립트 호출로 슬라이드 목록을 이동합니다. Framework 슬라이더가 사용하는 자체 엔진으로, 스타일과 전환 방식을 프로젝트에서 정할 수 있습니다. 화살표, 점 표시기 및 자동 재생이 포함된 완성형 컴포넌트가 필요하면 [슬라이더](/ko/components/overlays-media/slider/)를 사용하세요.

## 예제

:::example {id="components/swiper/overview" label="슬라이드"}
:::

## 마크업

위 예제는 기본 마크업입니다. 루트 `swiper` 안에 트랙 `swiper-wrapper`를 넣고 그 안에 슬라이드 `swiper-slide`를 배치하세요.

- `swiper`은 자체 너비를 벗어나는 트랙을 잘라 냅니다. `swiper-wrapper`는 슬라이드를 가로로 배치하고 전환 시 이동합니다. 각 `swiper-slide`은 기본적으로 루트의 전체 너비를 차지합니다.
- 전환 버튼은 페이지 어디에나 일반 Framework 버튼으로 배치하고 엔진 매개변수로 전달할 수 있습니다. 이동할 슬라이드가 없는 버튼에는 `disabled`과 `swiper-button-disabled` 클래스가 적용됩니다. 버튼은 Tab 순서에서 빠지며 비활성 스타일로 표시됩니다. 해당 버튼에 포커스가 있었다면 다른 버튼으로 이동합니다.
- 슬라이드 사이 간격은 슬라이드 안쪽 여백과 별개입니다. `spaceBetween` 매개변수에 픽셀 단위로 지정하세요.
- 마크업만으로는 슬라이드가 전환되지 않습니다. `new Swiper(root, options)`을 호출해 각 루트에 엔진을 생성하세요.

## 변형

### 화면에 보이는 슬라이드 수

`slidesPerView`은 한 번에 보이는 슬라이드 수입니다. 소수(예: 2.2)를 지정하면 다음 슬라이드의 가장자리가 보입니다. `breakpoints`에서는 최소 너비(픽셀)를 키로 사용하여 너비별 매개변수를 지정합니다. 기본 기준은 트랙 너비(`breakpointsBase: 'container'`)이며, `breakpointsBase: 'window'`를 지정하면 창 너비가 기준이 됩니다. 너비가 바뀌면 엔진이 `breakpoints`를 다시 읽고 `breakpoint` 및 `resize` 이벤트를 발생시킵니다.

:::example {id="components/swiper/responsive" label="너비에 따른 슬라이드 수"}
:::

## 접근성

- 루트에 `role="region"`을 지정하고 `aria-label`로 접근 가능한 이름을 제공하세요. 키보드 제어를 켰다면 `tabindex="0"`도 지정하세요.
- 엔진은 슬라이드에 `role="group"`과 ‘1 / 3’ 형식의 이름을 지정합니다. 이름에 사용할 표현은 `a11y.slideLabelMessage`(`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage`, `a11y.slideRole`으로 설정합니다. `update()`은 이름을 다시 계산하므로 세 번째로 추가한 슬라이드는 ‘3 / 3’이 됩니다. 페이지에서 직접 지정한 이름은 유지됩니다.
- 엔진은 보이지 않는 슬라이드에 `inert`을 적용하여 내부 링크와 버튼을 포커스 순서에서 제외합니다. `a11y: false`를 지정하면 호출하는 코드에서 접근성을 관리합니다.
- 전환 버튼에 ‘이전 슬라이드’, ‘다음 슬라이드’와 같은 접근 가능한 이름을 제공하세요.
- `keyboard: true`을 설정하면 `keyboard.el`로 지정한 영역(기본값은 트랙)에서 좌우 방향키로 슬라이드를 전환합니다. 전환 방향은 글쓰기 방향을 따릅니다. 입력 필드에서 누른 키는 필드가 처리합니다.
- 마우스, 터치 또는 펜으로 드래그할 수 있습니다. 슬라이드 너비의 15%를 넘게 끌거나 빠르게 쓸면 인접 슬라이드로 전환하며 그 외에는 원래 위치로 돌아갑니다. 세로 동작은 페이지를 스크롤합니다. 드래그 직후의 클릭은 무시하며 입력 필드와 `.swiper-no-swiping`에서는 드래그를 시작하지 않습니다.
- 시스템에서 동작 줄이기를 설정하면 트랙이 애니메이션 없이 이동하고 자동 재생은 시작되지 않습니다.

## JavaScript

`window.Swiper`은 엔진 생성자입니다. 컴포넌트 스크립트가 실행된 후 사용할 수 있습니다. Framework 캐러셀은 생성자를 사용할 수 있을 때까지 자동으로 기다립니다.

매개변수

| 매개변수 | 설정 대상 |
|:---|:---|
| `slidesPerView` | 한 번에 보이는 슬라이드 수입니다. 기본값은 1이며 소수를 지정하면 다음 슬라이드의 가장자리가 보입니다. |
| `spaceBetween` | 슬라이드 사이 간격(픽셀) |
| `breakpoints` | 트랙의 최소 너비별 매개변수입니다. `breakpointsBase: 'window'`을 지정하면 창 너비를 기준으로 합니다. |
| `breakpointsBase` | `container`(기본값) 또는 `window` |
| `allowTouchMove` | `false`은 드래그 전환을 끕니다. |
| `simulateTouch` | `false`은 마우스 드래그만 끕니다. 터치와 펜은 계속 사용할 수 있습니다. |
| `initialSlide` | 처음 표시할 슬라이드 번호입니다. 0부터 시작합니다. |
| `speed` | 전환 시간(밀리초)입니다. 기본값은 300입니다. |
| `loop` | 마지막 슬라이드 다음에 첫 슬라이드로 이동합니다. |
| `keyboard` | `true`은 방향키 전환을 설정하며 `{el}`는 키 입력을 처리할 영역입니다. |
| `a11y` | 슬라이드 이름에 사용할 표현입니다. `false`을 지정하면 엔진이 접근성 속성을 변경하지 않습니다. |
| `navigation` | `prevEl`, `nextEl`(요소 또는 선택자), `disabledClass` |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass`, `bulletActiveClass`는 슬라이드 수에 맞춰 점 표시기를 만듭니다. 점의 모양은 클래스로 지정합니다. `type: 'fraction'`은 ‘2 / 12’ 형식의 카운터를 표시하고 `keyboard: true`은 점 전체를 하나의 Tab 정지점으로 묶어 방향키와 `Home`, `End`로 이동할 수 있게 합니다. |
| `autoplay` | `{delay}`은 `delay`밀리초 간격으로 슬라이드를 자동 전환합니다. |

인스턴스 메서드는 `slideNext()`, `slidePrev()`, `slideTo(index)`, 슬라이드를 추가하거나 제거한 뒤 호출하는 `update()`, `enable()` 및 `disable()`, `autoplay.start()` 및 `autoplay.stop()`, 이벤트 처리기와 스타일을 제거하는 `destroy()`입니다. `activeIndex`과 `slides`은 현재 슬라이드와 슬라이드 목록을 반환하고 `previousIndex`는 마지막 전환 직전에 표시했던 슬라이드입니다. `on(name, listener)`으로 `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update`, `destroy` 이벤트를 구독합니다. 처리기에 인스턴스가 전달됩니다.

슬라이드 목록을 변경한 뒤에는 기존 인스턴스의 `update()`을 호출하세요. 같은 요소에 인스턴스를 다시 생성하지 마세요.

:::example {id="components/swiper/lifecycle" label="슬라이드 추가"}
:::

버튼, 슬라이드 간격 및 트랙 너비에 따른 슬라이드 수를 지정하여 엔진을 생성하는 예입니다.

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `swiper` |
| 구성 요소 | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 관련 문서

- [캐러셀](/ko/components/overlays-media/carousel/)
- [콘텐츠 슬라이더](/ko/components/overlays-media/slider/)
