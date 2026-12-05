---
title: "빈 상태"
description: "목록, 패널 또는 페이지에 표시할 항목이 없는 이유를 알려 줍니다. 데이터 없음, 검색 결과 없음, 접근 권한 없음, 오류 등을 표시합니다."
---

# 빈 상태

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

빈 상태는 목록, 패널 또는 페이지에 표시할 항목이 없는 이유를 설명합니다. 한 번에 하나의 이유를 아이콘, 제목, 설명과 필요한 경우 작업 버튼으로 보여 줍니다.

## 예제

:::example {id="smart-components/empty-state/overview" label="네 가지 이유"}
:::

## 마크업

이유만 지정해도 됩니다. `kind`가 없으면 `no-data`를 사용합니다.

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

`heading-level`(2~6, 기본값 3)은 페이지 구조에서 제목의 수준을 정합니다. 전체 페이지에서는 일반적으로 2, 패널에서는 3 또는 4가 적합합니다. 수준은 제목 모양에 영향을 주지 않습니다. 작업은 `actions` 슬롯에 `sf-button`를 넣어 전달합니다.

## 변형

### 이유

`kind`, `icon`, `heading` • [참조 문서](#속성)

| `kind` | 아이콘 | 기본 제목과 설명 |
|:---|:---|:---|
| `no-data`(기본값) | `inbox` | ‘아직 항목이 없습니다’ / ‘레코드가 생기면 여기에 표시됩니다’ |
| `nothing-found` | `search_off` | ‘검색 결과가 없습니다’ / ‘검색어나 필터를 변경해 보세요’ |
| `no-access` | `lock` | ‘접근 권한이 없습니다’ / ‘관리자에게 문의하세요’ |
| `error` | `error` | ‘불러오지 못했습니다’ / ‘다시 시도하세요’와 ‘다시 시도’ 버튼 |
| `first-use` | `inbox` | 처음 연 섹션: 설명과 기본 작업인 ‘만들기’ 버튼 |
| `offline` | `cloud_off` | ‘네트워크 연결 없음’ 및 ‘다시 시도’. 네트워크 연결을 복구하면 자동으로 다시 시도합니다. |
| `processing` | 로딩 표시기 | 별도 조작 없이 진행되는 작업의 내용과 대기 시간을 표시합니다. `value`가 있으면 백분율을 표시하는 링이 나타납니다. |

기본 문구는 페이지 언어를 따릅니다. 구체적인 설명이 필요하면 `icon`, `heading`, `text`로 ‘아직 머신이 없습니다’, ‘첫 번째 머신을 만드세요’처럼 바꿀 수 있습니다. 제목은 `heading`에 지정하세요. HTML 공통 속성인 `title`를 사용하면 블록에 포인터를 올릴 때 브라우저 툴팁이 나타납니다.

:::example {id="smart-components/empty-state/kinds" label="이유와 사용자 지정 문구"}
:::

처음 사용하는 경우, 오프라인 상태, 데이터 준비 중인 경우의 예제입니다.

:::example {id="smart-components/empty-state/more-kinds" label="first-use, offline 및 processing"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

- `size="1/2"` — 표 또는 패널 안.
- `size="1"` — 기본값.
- `size="2"` — 전체 페이지.

아이콘, 제목의 시각적 역할, 텍스트와 간격은 크기에 따라 달라집니다. 최대 너비는 28rem이며 `--sf-empty-state-max-inline-size` 변수로 변경할 수 있습니다.

:::example {id="smart-components/empty-state/sizes" label="빈 상태 크기"}
:::

### 간결한 형태

`layout`, `size`, `text` • [참조 문서](#속성)

`layout="inline"`(`size="1/3"`에서는 항상 적용)는 1/2 크기 컨트롤과 같은 높이로 목록 행 여백을 사용하는 한 줄 형태입니다. 작은 아이콘, 텍스트(`text`가 없으면 이유의 제목), 최대 한 개의 작업 링크가 표시되고 별도의 제목은 없습니다. 메뉴, 드롭다운, 검색 목록에 사용하세요. `listbox` 또는 메뉴 안에서는 항목으로 취급되지 않도록 개별 목록 항목 밖에 배치합니다.

:::example {id="smart-components/empty-state/inline" label="간결한 형태"}
:::

## 동작

### 액션

`actions` 슬롯에 원하는 `sf-button`를 넣거나 `actions` 속성에 `[{id, text, appearance}]` 목록을 전달하세요. 속성으로 지정한 버튼은 컴포넌트 크기에 맞게 표시되며 `{id}`를 담은 `sf-empty-state-action`를 보냅니다. `kind="error"`에 사용자 지정 작업이 없으면 ‘다시 시도’(`id: retry`)가 표시됩니다. 빈 배열 `actions = []` 또는 `actions` 슬롯의 버튼도 사용자 지정 작업으로 간주하므로 ‘다시 시도’가 숨겨집니다. 복원하려면 `actions = null`를 할당하세요.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## 접근성

- `live="auto"`(기본값)에서는 ‘검색 결과가 없습니다’와 오류를 `role="status"`로 알리고 다른 이유는 알리지 않습니다. `live="alert"`는 사용자 조작에 따른 오류에, `live="off"`는 호스트가 직접 알릴 때 사용합니다.
- 제목은 실제 `heading-level` 수준의 제목 요소이므로 페이지 목차에서도 빈 상태를 확인할 수 있습니다.
- 아이콘은 장식용입니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `kind` | 문자열 | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | 이유에 따라 기본 아이콘, 색조, 제목, 설명이 정해집니다. first-use는 ‘만들기’(id create)를, error와 offline은 ‘다시 시도’(id retry)를 제공합니다. offline은 연결이 복구되면 자동으로 다시 시도합니다. processing은 사용자 조작 없이 끝나는 작업을 위해 아이콘 원 안에 로딩 표시기를 보여 주며 value가 있으면 백분율 링으로 바뀝니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2` | `1/3`는 항상 한 줄 형태, `1/2`는 표나 패널 내부, `2`는 전체 페이지용입니다. 아이콘, 제목의 시각적 역할, 텍스트는 크기를 따르며 간격은 모든 크기에서 sf-placeholder와 같습니다. |
| `icon` | 문자열 | 비어 있음 | — | no-data와 first-use에 사용할 섹션 아이콘입니다. 메뉴 항목과 같은 아이콘을 쓰며 기본값은 inbox입니다. 필터와 일치하는 결과가 없으면 filter_alt_off를 지정하세요. 다른 이유는 별도로 지정하지 않으면 자체 아이콘을 유지합니다. |
| `heading` | 문자열 | 비어 있음 | — | — |
| `value` | 숫자 | — | 0~100 | processing 전용입니다. 완료 비율을 0~100 사이 정수로 지정합니다. 지정하면 원 안에 백분율을 포함한 sf-progress-ring가, 생략하면 회전하는 로딩 표시기가 나타납니다. 한 줄 형태에서는 로딩 표시기를 유지합니다. 이 속성 이름은 임시입니다. |
| `text` | 문자열 | 비어 있음 | — | — |
| `heading-level` | 정수 | `3` | 2~6 | 페이지 구조에서의 제목 수준입니다. 제목의 모양은 크기를 따릅니다. |
| `layout` | 문자열 | `block` | `block`, `inline` | inline은 메뉴, 드롭다운, 검색 목록의 한 줄 형태입니다. 작은 아이콘과 텍스트, 최대 한 개의 작업 링크를 표시하며 제목은 생략합니다. |
| `live` | 문자열 | `auto` | `auto`, `alert`, `off` | auto는 nothing-found와 error만 현재 안내가 끝난 뒤 알립니다. alert는 사용자 조작으로 발생한 오류에, off는 앱이 알림을 제공할 때 사용합니다. |
| `expressive` | 예/아니요 | 아니요 | — | 장식 수준입니다. 전체 페이지(크기 2)에서 데이터 없음 또는 검색 결과 없음 아이콘 뒤에 primary 색의 은은한 원 하나를 표시합니다. 목록, 표, 카드는 단순한 모양을 유지합니다. 기본값은 장식이 없는 엄격한 모드입니다. 루트나 컨테이너에 data-sf-style="expressive"를 지정하면 내부에서 장식을 활성화하고 data-sf-style="strict"로 다시 끕니다. |
| `actions` | 목록 | — | — | — |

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
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | 사용자가 작업 버튼을 눌렀을 때 발생합니다(별도 작업이 없는 error와 offline은 retry, first-use는 create). offline에서는 창의 online 이벤트로 네트워크 복구를 감지하면 auto: true로 자동 발생합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-empty-state>`, 계약 `smart.empty-state` 버전 `1.6.10` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 상태 메시지로 읽고 컴포넌트가 이름을 지정합니다. 키보드 조작은 `Tab`, `Enter`, `스페이스`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## 함께 보기

- [복합 컴포넌트의 빈 상태](/ko/guide/smart-components/data/#빈-상태)

- [스켈레톤](/ko/smart/feedback/skeleton/)
- [데이터 보기](/ko/sets/view/table/)
- 레시피: [‘관리자 화면 골격’](/ko/recipes/navigate/admin-frame/), [‘목록 하단’](/ko/recipes/find/list-bottom/), [‘첫걸음’](/ko/recipes/progress/onboarding-checklist/), [‘페이지의 첫 화면’](/ko/recipes/progress/first-paint/), [‘빈 섹션에서 시작하기’](/ko/recipes/progress/empty-state/), [‘레코드 목록’](/ko/recipes/find/resource-list/), [‘서랍 패널의 필터’](/ko/recipes/find/filter-drawer/)
