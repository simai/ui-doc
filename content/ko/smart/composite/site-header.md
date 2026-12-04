---
title: "사이트 헤더"
description: "브랜드, 섹션 링크와 도구를 한 줄에 배치하는 사이트 상단 바입니다. 좁은 화면에서는 측면 패널을 사용합니다."
---

# 사이트 헤더

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

사이트 헤더는 컨테이너 너비에 맞춰 브랜드, 섹션, 링크와 도구를 한 줄에 놓습니다. 좁은 화면에서는 섹션과 링크가 메뉴 버튼으로 여는 측면 패널로 이동합니다. 효과 카탈로그, 문서 사이트, 포털 등 SIMAI 사이트에서 같은 헤더를 사용합니다.

헤더는 배치를 담당합니다. 로고, 섹션, 검색, 언어, 테마, 색상은 사이트가 SIMAI Framework 컴포넌트로 구성해 슬롯에 넣습니다.

## 예제

:::example {id="smart-components/site-header/overview" label="사이트 헤더" preview=sandbox}
:::

## 마크업

태그와 슬롯으로 구성합니다. 브랜드는 `brand`, 탐색은 기본 슬롯, 링크는 `actions`, 도구는 `tools`에 넣습니다. 헤더는 콘텐츠를 복제하지 않고 배치하므로 탐색 요소는 하나이며 이벤트 핸들러와 상태가 유지됩니다.

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="섹션">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="테마"></sf-segmented>
</sf-header-site>
```

| 슬롯 | 넓은 줄에 | 좁은 화면에서 |
|:---|:---|:---|
| `brand` | 처음 | 경계 안에서 남아 있습니다. |
| 이름 없는 슬롯(`nav`) | 브랜드 뒤에서 남은 공간을 채웁니다. `navigation-align="center"`를 지정하면 헤더 중앙에 놓입니다. | 패널 안쪽에, 한쪽으로 |
| `actions` | 마지막으로, 도구들 앞. | 패널 내의, 하위 항목들 안에서 |
| `tools` | 마지막으로 | 검색과 프로필 등은 상단 바에 남고 언어(`sf-language`)와 테마(`theme-switch`)는 패널에서 섹션 아래의 ‘설정’ 그룹으로 이동합니다. |
| `sheet` | 표시되지 않음 | 패널의 마지막 |

- 탐색에는 페이지의 `<nav aria-label>` 또는 `orientation="horizontal" collapse="none"`를 지정한 [메뉴](/ko/smart/navigation/menu/)를 사용합니다. 좁은 화면에서는 헤더가 메뉴의 `orientation` 설정으로 세로 배치를 적용합니다.
- 검색, 프로필, 언어, 테마(`<sf-segmented theme-switch>`), 색상 등 항상 필요한 도구는 `tools`에 넣습니다. 접히면 메뉴 버튼, 브랜드, 검색, 프로필이 상단 바에 남고 언어와 테마는 패널의 섹션 아래 ‘설정’ 그룹으로 이동합니다. ‘언어’와 ‘테마’를 각각 별도 행에 해당 전환기와 함께 표시합니다. 접거나 펼 때 기존 요소를 이동하므로 상태를 유지합니다. 덜 중요한 항목은 `actions`에 넣으면 좁은 화면에서 패널로 이동합니다.
- `sheet` 슬롯은 문서 트리처럼 패널에서만 표시할 콘텐츠용입니다. 사이트가 `sf-header-site-opened` 이벤트에 맞춰 채울 수도 있습니다.

## 변형

### 헤더가 접히는 너비

`collapse`은 헤더 자체 너비가 어느 단계 미만일 때 접히는지를 정합니다. `sm`는 32rem, `md`는 44rem, `lg`는 기본 60rem, `xl`는 72rem입니다. `always`면 항상 패널을 사용하고 `none`면 접지 않습니다. 창이 넓어도 열, 카드, 예제 프레임 안의 헤더가 좁으면 메뉴와 함께 접혀 도구와 겹치지 않습니다. 창 전체 너비의 헤더도 같은 기준을 사용합니다. CSS 컨테이너 규칙이므로 스크립트 없이도 처음부터 올바른 배치가 적용됩니다.

`auto`에서는 헤더가 행의 너비를 측정합니다. 먼저 아이콘으로 줄일 수 있는 도구(`shrink="icon"`를 지정한 `sf-button`)를 줄입니다. 이어 탐색 섹션을 하나씩 ‘더 보기’로 옮깁니다. 섹션 하나와 ‘더 보기’조차 들어가지 않을 때 메뉴 버튼과 패널을 표시합니다. 코드 로딩 전에는 CSS가 `auto`를 `md`처럼 표시합니다.

:::example {id="smart-components/site-header/collapse" label="헤더가 접히는 너비" preview=sandbox}
:::

### 메뉴 버튼의 한쪽

`menu-placement` • 기본값 `inline-start` • [참조 문서](#속성)

접힌 헤더의 메뉴 버튼과 패널은 항상 같은 쪽입니다. `inline-start`이면 버튼이 브랜드 앞에 오고 패널이 시작 가장자리에서 열립니다. `inline-end`이면 버튼이 도구 뒤에 오고 패널이 끝 가장자리에서 열립니다. 오른쪽에서 왼쪽으로 쓰는 페이지에서는 방향이 반전됩니다.

:::example {id="smart-components/site-header/menu-placement" label="메뉴 버튼은 화면의 시작과 끝에 위치합니다." preview=sandbox}
:::

### 자신만의 메뉴 버튼

`data-header-site`, `aria-controls` • [참조 문서](#메서드)

헤더 아래의 ‘카탈로그’처럼 페이지 자체 버튼으로 패널을 열 수 있습니다. 버튼에 `data-header-site="toggle"`과 헤더의 `id`를 가리키는 `aria-controls`를 지정하면 클릭으로 열고 닫습니다. 헤더가 버튼의 `aria-expanded`를 갱신합니다. `data-header-site="open"`는 열기만, `"close"`은 닫기만 합니다.

외부 버튼이 패널 밖에 보이는 동안에는 헤더 자체의 메뉴 버튼을 숨겨 열기 버튼이 하나만 보이게 합니다.

:::example {id="smart-components/site-header/own-toggle" label="페이지에 자신의 버튼이 있는 경우, 상단 패널이 나타납니다." preview=sandbox}
:::

### 크기 및 접착

`size`은 헤더 컨트롤의 크기 단계입니다. `1`(기본값) 또는 `1/2`를 사용합니다. 헤더 높이는 해당 단계의 컨트롤 높이와 위아래 `--sf-space-1` 여백 및 1px 테두리의 합입니다. 사이트는 슬롯 버튼에도 같은 `size`를 지정합니다. `sticky`은 스크롤할 때 헤더를 창 상단에 고정합니다.

:::example {id="smart-components/site-header/compact" label="크기 및 접착" preview=sandbox}
:::

### 센터 내 안내

`navigation-align`는 넓은 헤더의 섹션 위치입니다. 기본값 `start`는 브랜드 바로 뒤, `center`는 Docara 헤더처럼 브랜드와 도구 사이 중앙에 놓습니다. 양옆 공간이 충분하면 실제 중앙을 사용하고 한쪽이 넓으면 겹치지 않게 남은 공간에서 이동합니다. `actions` 슬롯이 있으면 브랜드와 링크 사이의 중앙을 사용합니다. CSS로 배치하므로 첫 렌더링부터 가운데에 놓입니다. Docara와 같은 모양은 [메뉴](/ko/smart/navigation/menu/#위쪽-탐색)에 `appearance="navigation"`를 지정합니다.

:::example {id="smart-components/site-header/center" label="중앙 줄의 섹션" preview=sandbox}
:::

## 동작

### 패널과 그 안의 이벤트

패널은 시작 가장자리에서 배경을 어둡게 덮으며 열립니다. [사이드 패널](/ko/smart/overlays/drawer/) 및 [창](/ko/smart/overlays/modal/)처럼 SIMAI Framework 공통 레이어 스택에 참여합니다. 맨 위 레이어만 Escape와 Tab을 받고 패널이 열린 동안 페이지 스크롤은 잠깁니다.

`open()`, `close({reason})`, `toggle()` 동작은 메뉴 버튼과 같습니다. 취소 가능한 `sf-header-site-open`를 취소하면 열리지 않습니다. `sf-header-site-close`에는 원인 `close`, `escape`, `outside`, `cancelled` 또는 `api`이 들어 있습니다.

이 예제는 패널을 처음 열 때 `sheet` 슬롯에 문서 트리를 만듭니다.

:::example {id="smart-components/site-header/sheet" label="패널이 열릴 때 채워집니다." preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

배경, 닫기 버튼 또는 패널 안의 링크를 누르면 닫힙니다. 창이 `collapse`보다 넓어져도 닫힙니다.

### 배경과 페이지 내의 공간

상단 바의 좌우 여백은 `.container`의 여백을 따릅니다. 사이트에서 `--sf-container-gutter`를 한 번 설정하면 전체 페이지와 헤더에 적용됩니다. 공개 변수는 `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap`(도구 간격이며 색상 견본과 재설정 버튼 사이에도 적용), `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size`, `--sf-site-header-z-index`입니다.

## 적용

### 사용자 검색, 언어, 주제 및 메뉴

사이트 도구는 `tools` 슬롯에 넣습니다. 접히면 검색과 프로필은 상단 바에 남고 언어와 테마는 패널의 ‘설정’ 그룹으로 갑니다. 왼쪽부터 [검색](/ko/smart/composite/search/) 아이콘, 언어 메뉴, [주제들](/ko/components/tools/theme/) 버튼, 사용자 메뉴가 있는 [아바타](/ko/smart/content/avatar/#사용자-메뉴)입니다. 모두 헤더와 같은 `1/2` 크기입니다. 예제 창을 좁혀 패널을 확인하세요.

:::example {id="smart-components/site-header/tools" label="헤더" preview=sandbox}
:::

## 접근성

- 요소는 `<header>`를 렌더링합니다. 헤더가 `main`, `article`, `aside`, `nav`, `section` 밖에 있으면 페이지의 배너 랜드마크가 됩니다.
- 탐색 랜드마크는 고유 `aria-label`를 가진 페이지의 `<nav>`입니다. 헤더는 별도 래퍼를 추가하지 않습니다.
- 메뉴 버튼에는 `aria-haspopup="dialog"`, `aria-controls`, `aria-expanded`가 있습니다. 열린 패널은 제목(`label`)을 이름으로 하는 대화 상자입니다.
- `Tab`은 브랜드, 섹션, 링크, 도구를 순서대로 이동하며 패널이 열리면 그 안에서만 이동합니다. 메뉴 버튼에서 `Enter` 또는 `스페이스`를 누르면 패널을 열고 현재 페이지 링크(없으면 첫 링크)에 포커스를 줍니다. `Escape`는 패널을 닫고 버튼으로 포커스를 돌려줍니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `collapse` | 문자열 | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | 헤더 너비가 지정 단계(`sm` 32rem, `md` 44rem, `lg` 60rem, `xl` 72rem) 미만이면 탐색과 작업이 측면 패널로 이동하고 메뉴 버튼이 나타납니다. `always`면 항상 패널을 사용하고 `none`면 접지 않습니다. CSS 컨테이너 조건이므로 좁은 열에서도 처음부터 올바르게 접힙니다. `auto`은 폭이 바뀔 때마다 렌더링 전에 한 번 측정합니다. 먼저 `shrink="icon"`를 지정한 `sf-button` 등 도구를 아이콘으로 줄이고, 탐색 `sf-menu`(`overflow="more"`)이 섹션을 ‘더 보기’로 옮깁니다. 섹션 하나와 ‘더 보기’도 들어가지 않으면 메뉴 버튼과 패널을 표시합니다. 코드 로딩 전에는 `auto`를 `md`처럼 표시합니다. 코드가 있으면 첫 렌더링 전에 측정하고 호스트 상태 `data-fitted`로 완료를 표시합니다. |
| `fit` | 예/아니요 | 아니요 | — | collapse가 sm, md, lg 또는 xl이면 해당 단계 이상에서 collapse auto처럼 행을 맞춥니다(C371, C372). 먼저 sf-button shrink=’icon’, sf-language shrink=’code’ 등 도구가 줄고, 이후 탐색 sf-menu(overflow more)이 섹션을 ‘더 보기’로 옮깁니다. 한 섹션과 ‘더 보기’가 들어가지 않으면 메뉴 버튼과 패널을 사용합니다. 단계 미만이면 fit 없이도 항상 접힙니다. 컨테이너 조건 덕분에 분기점 미만에서는 스크립트 없이도 첫 표시가 맞습니다. 이상에서는 렌더링 전 측정하고 data-fitted를 설정합니다. collapse auto, always, none은 이 설정을 사용하지 않습니다. |
| `menu-placement` | 문자열 | `inline-start` | `inline-start`, `inline-end` | 접힌 헤더의 메뉴 버튼과 패널 방향입니다. inline-start는 버튼이 맨 앞이며 패널은 시작 가장자리에서 열립니다. inline-end는 버튼이 도구 뒤 맨 끝이며 패널은 끝 가장자리에서 열립니다. RTL에서는 두 방향이 반전됩니다. |
| `sticky` | 예/아니요 | 아니요 | — | 헤더를 창 상단에 고정합니다. 페이지 맨 위에서는 평평하며 콘텐츠가 아래로 스크롤되면 raised 표면 그림자를 적용합니다(data-scrolled 상태). |
| `size` | 문자열 | `1` | `1/2`, `1` | 헤더, 메뉴 및 닫기 버튼의 크기입니다. 슬롯에 전달하는 버튼은 페이지에서 같은 크기를 지정합니다. |
| `navigation-align` | 문자열 | `start` | `start`, `center` | 넓은 헤더에서 `start`은 브랜드 바로 뒤, `center`는 브랜드와 작업 사이의 중앙에 탐색을 배치합니다. 공간이 충분하면 실제 중앙, 부족하면 남은 공간의 중앙을 사용하므로 겹치지 않습니다. 접힌 헤더에서 탐색은 항상 측면 패널에 있습니다. |
| `label` | 문자열 | — | — | 측면 패널의 제목이자 접근 가능한 이름입니다. 생략하면 페이지 언어의 ‘메뉴’(영어: Menu)를 사용합니다. |
| `menu-label` | 문자열 | — | — | 메뉴 버튼 이름입니다. 기본값은 페이지 언어의 ‘메뉴 열기’(영어: Open menu)입니다. |
| `close-label` | 문자열 | — | — | 닫기 버튼 이름입니다. 기본값은 페이지 언어의 ‘메뉴 닫기’(영어: Close menu)입니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `open()` | 객체 | 측면 패널을 엽니다. 헤더가 접히지 않았거나 페이지가 `sf-header-site-open`를 취소하면 요청을 거부합니다. |
| `close(args: object)` | 객체 | 측면 패널을 닫습니다. 이미 닫혔거나 페이지가 `sf-header-site-close`를 취소하면 요청을 거부합니다. |
| `toggle()` | 객체 | 사이드 패널을 열고 닫습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-header-site-open` | 빈 객체 | 측면 패널을 열기 직전의 요청입니다. 페이지가 취소할 수 있습니다. |
| `sf-header-site-opened` | 빈 객체 | 측면 패널이 열렸습니다. `sheet` 슬롯을 지연 로딩하는 페이지는 여기서 채웁니다. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 측면 패널을 닫기 전 발생하며 닫기 버튼, Escape, 배경 클릭 또는 작업을 이유로 제공합니다. 패널 안 링크 선택이나 분기점보다 넓어진 창은 `api`로 표시합니다. |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | 사이드 패널이 닫혔고, 그 이유는 무엇인가요. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-header-site>`, 계약 `smart.header-site` 버전 `1.17.1` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 사이트 헤더로 읽으며 컴포넌트가 이름을 지정합니다. `Tab`으로 로고, 섹션, 링크, 도구를 차례로 이동합니다. 메뉴 버튼에서 `Enter` 또는 `스페이스`으로 패널을 열고 `Esc`로 닫아 포커스를 버튼으로 되돌립니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-site` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-site` |

## 함께 보기

- [메뉴](/ko/smart/navigation/menu/) — 사이트 섹션을 가로나 세로로 배치
- [사이드 패널](/ko/smart/overlays/drawer/) — 같은 공통 레이어 스택
- [페이지 제목](/ko/smart/composite/page-header/) — 페이지 콘텐츠 위의 바
- 레시피: [사이트 헤더](/ko/recipes/navigate/site-header/)
