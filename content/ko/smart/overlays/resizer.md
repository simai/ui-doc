---
title: "너비 조절"
description: "패널 가장자리의 손잡이입니다. 드래그하거나 키보드로 너비를 조절하고 두 번 클릭해 초기화합니다."
---

# 너비 조절

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

패널 가장자리를 마우스, 펜, 터치로 끌거나 키보드 방향키로 너비를 바꿉니다. 두 번 클릭하면 기본 너비로 돌아갑니다. 메뉴 열, 사이드 패널, 상세 정보 옆의 목록 등에 사용합니다.

## 예제

:::example {id="smart-components/resizer/overview" label="메뉴 너비"}
:::

## 마크업

손잡이는 부모 요소의 안쪽 끝(`inline-end`)에 붙습니다. 패널이 직접 부모가 아니면 `target`에 가장 가까운 조상 패널의 선택자를 지정하세요. 패널의 위치가 `position: static`이면 손잡이가 `relative`으로 바꿉니다.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="메뉴 너비"></sf-resizer>
</nav>
```

- `min`과 `max`는 너비의 하한과 상한입니다. CSS 단위와 토큰을 사용할 수 있으며 백분율은 패널의 부모 너비를 기준으로 합니다. 기본값은 `12rem`과 `40rem`입니다.
- `property`에는 너비를 기록할 CSS 변수 이름을 지정합니다. 생략하면 패널의 `inline-size`에 너비를 기록합니다.
- `step`은 방향키를 한 번 눌렀을 때 이동할 거리이며 기본값은 16px입니다. `Shift`와 함께 누르면 네 배로 이동합니다. 손잡이의 조작 영역은 가장자리 중앙을 기준으로 너비 24px이며 터치 시 44px입니다. 평소에는 패널 자체의 얇은 테두리만 보입니다. 포인터가 잠시 머물면 2px 선이 나타나고 드래그하거나 포커스를 주면 즉시 나타납니다. 키보드 포커스는 조작 영역 둘레에 링으로 표시합니다.

패널이 스크롤되거나 콘텐츠를 자르는 경우(`.sf-workspace`의 영역처럼 `overflow`이 `visible`가 아닌 경우) 손잡이는 잘림 영역 밖에서 측정된 패널 가장자리에 배치됩니다. 행과 함께 스크롤되지 않습니다. 손잡이는 일곱 번째 레이어(`z-index: 70`)에 있으므로 여섯 번째 레이어의 [관리자 메뉴](/ko/sets/admin/admin-menu/) 루트 등 패널 안의 배치 요소보다 위에 있고 페이지 팝업보다는 아래에 있습니다.

## 변형

### 가장자리

패널의 시작 가장자리에 손잡이를 두려면 `edge="inline-start"`로 지정합니다. 기본값은 `inline-end`입니다.

:::example {id="smart-components/resizer/edge" label="시작 가장자리의 손잡이"}
:::

### 접기

`collapsible`을 지정하면 패널을 접을 수 있습니다. 최소 너비를 지나 그 절반만큼 더 끌면 패널이 접히고 테두리, 손잡이, ‘표시’ 버튼만 남습니다. 반대로 끌거나 ‘표시’를 누르면 다시 펼쳐집니다. 손잡이에서 `Enter`를 누르면 접거나 이전 너비로 복원합니다. 접힌 패널에는 `data-folded`이 설정되며 콘텐츠가 숨겨집니다. 접힘 상태는 너비와 함께 저장됩니다. 너비를 직접 저장하는 사이트는 `width: 0`를 받고 `value="0"`를 전달합니다.

:::example {id="smart-components/resizer/collapsible" label="접을 수 있는 패널"}
:::

## 상태

### 비활성

`disabled`이면 손잡이는 보이지만 너비를 조절할 수 없습니다.

:::example {id="smart-components/resizer/state-disabled" label="비활성 손잡이"}
:::

## 동작

### 언어

손잡이의 이름과 도움말은 가장 가까운 `[lang]`, 문서 언어, 영어 순으로 결정됩니다. 기본 제공 언어는 두 가지입니다.

| 언어 | 이름 | 도구 설명 | 값 | 접힘 | 버튼 |
|:---|:---|:---|:---|:---|:---|
| `ru` | Изменить ширину | Тяните или нажимайте стрелки; двойной щелчок возвращает ширину. | 27 % | Свёрнуто | Показать |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

문구 키는 `label`, `hint`, `value`(`{n}`는 비율), `folded`, `show`입니다.

`SF.language.use('en')`은 언어를 바꿉니다. 페이지에 이미 표시된 손잡이의 이름도 새로 고침 없이 즉시 바뀝니다. 다른 언어는 공통 문구 레지스트리에 추가합니다.

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

`label`로 지정한 이름은 사이트가 설정한 값이므로 언어를 바꿔도 그대로 유지됩니다. 페이지 언어에 대해서는 [인터페이스 언어](/ko/guide/size-and-type/language/)을 참고하세요.

### 너비 저장 위치

컴포넌트는 서버로 직접 값을 전송하지 않습니다. 너비를 저장하는 방식은 세 가지입니다.

1. `storage-key`과 `value`가 없으면 페이지를 새로 고칠 때까지만 너비를 유지합니다.
2. `storage-key`을 지정하면 `sf-resizer/<storage-key>` 키의 [개인별 보기 설정](/ko/guide/smart-components/view-preferences/)로 브라우저에 저장됩니다. 사용자 설정 저장소(`SF.Preferences.useHost`)도 연결한 사이트에서는 서버의 사용자 설정에도 저장됩니다. 두 번 클릭하면 저장된 값을 지웁니다.
3. 개인 설정을 직접 관리하는 사이트는 `SF.Preferences.useHost`을 생략하고 `sf-resizer-resize` 이벤트를 수신합니다. `phase: 'end'` 또는 `'reset'`일 때 사용자 너비를 저장하고 다음에 열 때 `value`로 전달합니다. `value`은 브라우저 저장값보다 우선하므로 컴퓨터가 달라도 너비가 같습니다.

저장 방식은 하나만 선택하세요. `SF.Preferences.useHost`을 연결한 사이트는 손잡이에 `storage-key`만 지정하고 `data-sf-preferences` 블록에 `sf-resizer/<storage-key>` 값을 넣습니다. 사용자의 저장값이 없으면 `null`을 넣습니다([호스트 저장소 연결](/ko/guide/smart-components/view-preferences/#호스트-저장소-연결) 참조).

`sf-resizer-resize` 이벤트의 `{width, phase}`는 드래그 중에는 `move`, 드래그 또는 키 입력을 마친 뒤에는 `end`, 초기화 후에는 `reset`입니다. 창이 좁아지면 저장한 너비를 현재 범위에 맞춥니다.

로더가 요소를 연결한 뒤 첫 프레임에서 저장된 너비를 적용합니다. 그전에는 CSS 기본 너비를 쓰므로 연결이 느리면 패널 가장자리가 움직일 수 있습니다. 서버가 사용자의 너비를 알고 있다면 첫 화면부터 반영되도록 패널 마크업에 값을 기록하세요.

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

서버가 없으면 페이지가 `core.js` 직후에 변수를 직접 설정할 수 있습니다. 이 시점에는 `SF.Preferences`가 있고 `sf-resizer/<storage-key>` 키에 `{v: 1, width}` 형식의 값(픽셀 너비)이 저장되어 있습니다.

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

스크립트는 패널 마크업 다음에 둡니다.

### 손잡이를 숨기는 조건

패널 옆 콘텐츠에 최소 `min`을 남깁니다. 화면이 좁아지면 남은 공간에 맞게 패널 너비를 제한하고 공간이 늘어나면 복원합니다. 패널과 인접 콘텐츠를 담은 공간이 40rem보다 좁거나(`.sf-workspace` 참조) `.sf-workspace` 영역이 좁은 레이아웃이면 손잡이를 숨깁니다.

사용 가능한 공간은 패널 너비에 종속되지 않는 가장 가까운 상위 블록입니다. 열을 감싸기만 하는 래퍼(`display: contents`, 인라인 블록, `float`, 너비가 `max-content` 또는 `fit-content`인 요소, 늘어나지 않고 콘텐츠 너비를 따르는 가로 flex 항목)는 건너뛰고 그 부모 블록을 사용합니다. `container-type`를 가진 블록은 그 자체가 기준입니다. 따라서 넓은 화면에서는 페이지 영역 옆의 두 관리자 메뉴 열에 손잡이가 유지되고 좁은 공간이나 휴대전화에서는 사라집니다. 손잡이가 없을 때는 패널 하나만 보이며 사용자의 너비와 접힘 상태는 넓은 화면에서 다시 적용됩니다.

### 휴대전화에서 세로로 배치되는 패널

좁은 화면에서는 사이드 메뉴가 일반적으로 콘텐츠 위에 전체 너비로 표시되므로 너비 조절이 필요하지 않습니다. 프로젝트 CSS에서 `md`부터 변수로 너비를 적용하고 `md` 미만에서는 손잡이도 숨기세요. `<sf-resizer>`에 `hidden` 유틸리티를 사용해도 컴포넌트 레이어의 `display`가 더 높은 우선순위를 가지므로 적용되지 않습니다([유틸리티와 컴포넌트](/ko/guide/utilities/utilities-and-components/) 참조).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### 다른 가장자리에서 같은 조작 사용하기: `SF.Resizer.attach`

패널의 자식 요소로 만들 수 없는 가장자리에는 `SF.Resizer.attach(root, {handles, session})` 함수로 같은 동작을 연결합니다. 표 열의 가장자리도 이 방식을 사용합니다. `handles`는 `root` 안의 손잡이 선택자입니다. 손잡이는 다시 렌더링될 수 있습니다. `session(handle)`는 조절 대상을 반환합니다.

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

모든 가장자리에 같은 드래그, 키 입력, 두 번 클릭, 커서 및 접근성 값이 적용됩니다.

## 접근성

- 손잡이는 `role="separator"` 구분선이며 `Tab` 순서에 들어가고 `aria-controls`으로 패널과 연결됩니다. 패널에 `id`가 없으면 손잡이가 부여합니다.
- 값은 `min`에서 `max`까지 이동한 거리의 백분율(0~100)입니다. 스크린 리더는 ‘메뉴 너비, 27%’처럼 읽고 접힌 패널은 ‘접힘’으로 읽습니다.
- 접근성 이름은 `label`에서 가져옵니다. 생략하면 페이지 언어로 ‘너비 조절’에 해당하는 이름을 사용합니다([언어](#언어) 참조).
- 방향키는 오른쪽에서 왼쪽으로 쓰는 환경에서도 화살표가 가리키는 쪽으로 한 단계 이동합니다. `Home`과 `End`는 양 끝값을 설정합니다.
- `collapsible`가 있는 패널에서는 `Enter`로 접거나 다시 펼칩니다. 다른 패널에서는 페이지 스타일의 기본 너비로 돌아갑니다. 두 번 클릭하면 항상 기본 너비가 복원되며 스페이스바는 아무 동작도 하지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `min` | 문자열 | `12rem` | — | 패널의 최소 너비입니다. 예를 들어 `12rem` 또는 `50%`를 사용할 수 있습니다. |
| `max` | 문자열 | `40rem` | — | 패널의 최대 너비이며 CSS 길이로 지정합니다. |
| `property` | 문자열 | 비어 있음 | — | 패널 너비를 기록할 CSS 변수입니다. 생략하면 inline-size에 기록합니다. |
| `target` | 문자열 | 비어 있음 | — | 패널 역할을 하는 가장 가까운 조상의 선택자입니다. 생략하면 직접 부모를 사용합니다. |
| `edge` | 문자열 | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | 숫자 | `16` | 1부터 | 방향키를 눌렀을 때 이동할 픽셀 수입니다. Shift를 누르면 네 단계 이동합니다. |
| `storage-key` | 문자열 | 비어 있음 | — | 너비와 접힘 상태를 브라우저에 보기 설정 `sf-resizer/<key>`(`SF.Preferences`)으로 저장합니다. 두 번 클릭하면 저장값이 지워집니다. |
| `label` | 문자열 | — | — | 접근성 이름입니다. 기본값은 페이지 언어의 ‘너비 조절’입니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `collapsible` | 예/아니요 | 아니요 | — | `min`을 지나 `min`의 절반만큼 더 끌면 패널이 가장자리로 접힙니다. Enter로 접거나 이전 너비로 복원하며 가장자리의 ‘표시’ 버튼도 패널을 복원합니다. 기본적으로 꺼져 있습니다. |
| `value` | 숫자 | — | — | 호스트에 있는 사용자 설정의 픽셀 너비입니다. 브라우저에 저장된 값보다 우선합니다. `collapsible`일 때 `0`는 접힌 패널을 의미합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### 개인별 보기 설정

키는 `sf-resizer/<storage-key>`이고 형식 버전은 `v: 1`입니다. ‘첫 렌더링’ 값이 ‘예’이면 서버가 해당 필드를 페이지의 `data-sf-preferences` 블록에 넣을 수 있습니다.

| 필드 | 타입 | 기록 주체 | 첫 렌더링 | 내용 |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | 예 | 사용자가 조절한 CSS 픽셀 너비입니다. 적용할 때 `min`과 `max`로 제한합니다. |
| `folded` | `boolean` | `sf-resizer` | 아니요 | 패널이 접혔습니다(`collapsible`). `width`는 펼칠 때 복원할 너비입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-resizer>`, 계약 `smart.resizer` 버전 `1.5.2` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 구분선으로 읽힙니다. 레이블 또는 `aria-label` 사용을 권장합니다. 키보드에서는 `←`, `→`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`을 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## 함께 보기

- [드래그 앤 드롭](/ko/smart/editor/sortable/)
- [데이터 보기](/ko/sets/view/table/)
