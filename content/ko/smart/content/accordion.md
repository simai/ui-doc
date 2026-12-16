---
title: "아코디언"
description: "데이터 또는 마크업으로 폼 필드 그룹, 설정 패널, 자주 묻는 질문 등 펼칠 수 있는 섹션을 구성합니다."
---

# 아코디언

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

아코디언은 하나의 콘텐츠를 머리글을 눌러 열고 닫을 수 있는 섹션으로 나눕니다. 레코드 필드 그룹, 설정 섹션, 자주 묻는 질문에 사용할 수 있습니다. 섹션은 데이터 또는 `<details>` 요소로 지정하며 크기, 모양, 표시 아이콘, 단일 열림 모드는 클래스 기반 아코디언과 같습니다. 한 객체의 여러 보기를 전환하려면 [탭](/ko/smart/navigation/tabs/)를 사용하세요.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [아코디언](/ko/components/content/accordion/)을 사용하세요.

## 예제

:::example {id="smart-components/accordion/overview" label="세 섹션 중 하나만 열기" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## 마크업

`items`는 `{id, title, content, open, disabled, icon, badge}` 배열입니다. 프로퍼티에는 배열을, 속성에는 같은 배열을 JSON으로 전달합니다.

```html
<sf-accordion items='[{"id":"main","title":"기본 정보","content":"이름과 설명."}]'></sf-accordion>
```

`id`는 메서드 및 이벤트에서 사용할 섹션 이름입니다. 생략하면 위치를 기준으로 `section-1`, `section-2`처럼 순서대로 이름을 부여합니다.

- `content`에는 텍스트만 넣을 수 있습니다. 마크업을 넣으려면 `{"id": "help", "title": "도움말", "slot": "help"}`와 `slot="help"`가 있는 자식 요소로 슬롯을 전달하세요.
- `items`가 없으면 내부에 작성한 `<summary>`가 있는 `<details>` 요소를 데이터로 지정한 섹션과 같은 모양으로 표시합니다. 링크, 목록, 필드가 있는 섹션을 다음처럼 구성할 수 있습니다.

```html
<sf-accordion>
  <details open>
    <summary>마크업으로 만든 섹션</summary>
    <p>다음이 있는 콘텐츠: <a href="#">링크</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="자식 요소로 만든 섹션 details"}
:::

## 변형

### 표면

`appearance` • 기본값 `flush` • [참조 문서](#속성)

`appearance`로 모양을 선택합니다. `flush`(기본값)는 채움과 둥근 모서리 없이 선으로 구분해 페이지, 카드, 패널과 자연스럽게 어울립니다. `default`는 배경이 있는 섹션, `outline`는 채움 없이 가는 테두리입니다. 섹션 안에 중첩한 아코디언은 어느 모양에서든 구분선을 사용합니다.

:::example {id="smart-components/accordion/appearance" label="모양 flush, default 및 outline"}
:::

### 크기

`size` • [참조 문서](#속성)

`size`가 없으면 본문 페이지처럼 머리글에 여유가 있습니다. 필드 옆의 패널에서는 `size`로 컨트롤 크기 단계를 지정해 같은 크기 `sf-input`와 `sf-button`에 머리글 높이를 맞출 수 있습니다.

:::example {id="smart-components/accordion/sizes" label="크기 1/2, 1 및 2"}
:::

### 아이콘

`marker` • 기본값 `chevron` • [참조 문서](#속성)

`marker`로 열림 상태를 나타낼 아이콘을 선택합니다. 기본값은 갈매기표이며 `plus-minus`로 더하기 및 빼기 기호를 사용할 수 있습니다.

:::example {id="smart-components/accordion/marker" label="꺾쇠 및 더하기·빼기"}
:::

### 한 섹션만 열기

`single` • [참조 문서](#속성)

`single`는 한 번에 한 섹션만 엽니다. 다른 섹션을 열면 이전 섹션이 닫히므로 자주 묻는 질문을 읽을 때 유용합니다.

:::example {id="smart-components/accordion/single" label="자주 묻는 질문, single"}
:::

### 단일 섹션

`single-section` • 기본값 `static` • [참조 문서](#속성)

섹션이 하나뿐이면 본문이 늘 보이고 머리글을 눌러도 바뀌지 않는 일반 섹션이 됩니다. 나중에 항목을 추가할 목록이라면 `single-section="toggle"`를 지정해 접기 기능을 유지하세요.

:::example {id="smart-components/accordion/single-section" label="단일 섹션"}
:::

## 상태

### 열림

`open: true`를 지정하면 처음부터 섹션이 열립니다. 다른 섹션은 직접 열기 전까지 닫혀 있습니다.

:::example {id="smart-components/accordion/state-open" label="열린 섹션과 닫힌 섹션"}
:::

### 사용 불가

`disabled: true`는 머리글을 비활성화해 섹션이 열리지 않고 키보드 탐색에서도 건너뜁니다.

:::example {id="smart-components/accordion/state-disabled" label="일반 섹션과 비활성 섹션"}
:::

## 동작

### 코드로 제어하기와 이벤트

`open(id)`, `close(id)`, `toggle(id)`는 섹션을 열고 닫은 뒤 상태가 변경되었는지 반환합니다. `isOpen(id)`는 현재 열려 있는지 알려 줍니다. 열거나 닫을 때마다 `id`, `open`, `source`를 담은 `sf-accordion-toggle`가 발생합니다. `user`는 사용자 클릭, `method`는 메서드 호출입니다. `single` 모드에서 함께 닫힌 섹션은 뒤이어 자체 이벤트를 발생시킵니다.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

예제의 버튼은 `open()` 및 `toggle()`를 호출하고 섹션 아래 줄에 열린 섹션의 주소를 표시합니다. 예제 프레임에는 자체 주소가 없어 브라우저가 `replaceState`를 허용하지 않습니다. 로그에서 `user` 또는 `method` 중 어느 쪽이 섹션을 열었는지 확인할 수 있습니다.

:::example {id="smart-components/accordion/from-code" label="코드에서 섹션 열기" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## 접근성

- 각 섹션의 머리글은 `heading-level` 수준(기본값 3)의 제목 안에 있는 버튼이며 `aria-expanded`와 `aria-controls`를 가집니다.
- `Enter` 및 `Space`로 섹션을 열거나 닫습니다. `↓` 및 `↑`는 머리글 사이를 순환하고 `Home` 및 `End`은 첫 번째와 마지막으로 이동합니다. 비활성 머리글은 건너뜁니다.
- 섹션이 6개 이하일 때 각 본문은 해당 머리글로 이름을 지정한 영역이 됩니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `single` | 예/아니요 | 아니요 | — | 한 번에 한 섹션만 엽니다. 다른 섹션을 열면 이전 섹션이 닫힙니다. |
| `size` | 문자열 | 비어 있음 | 빈 값, `1/3`, `1/2`, `1`, `2`, `3` | 머리글 높이를 같은 크기 필드와 버튼에 맞춥니다(예: `1`). 생략하면 텍스트 페이지용의 여유 있는 머리글이 됩니다. |
| `appearance` | 문자열 | `flush` | `default`, `outline`, `flush` | `flush`는 기본값(C154 (2))으로 채움과 둥근 모서리 없이 선으로 나누므로 페이지, 카드, 패널에 어울립니다. `default`는 한 단계 간격을 둔 채움 패널, `outline`는 채움 없는 가는 테두리입니다. 섹션 내부의 아코디언은 모양에 관계없이 구분선을 사용합니다(C154 (8)). |
| `marker` | 문자열 | `chevron` | `chevron`, `plus-minus` | 열거나 닫힌 섹션을 표시하는 기호입니다. 갈매기표 또는 더하기·빼기 기호를 사용합니다. |
| `single-section` | 문자열 | `static` | `static`, `toggle` | 섹션이 하나이면 일반 섹션으로 내용이 보이고 머리글은 전환되지 않습니다. toggle을 지정하면 항목이 나중에 추가될 목록에서 접기 기능을 유지합니다. |
| `heading-level` | 정수 | `3` | 2~6 | 각 섹션의 제목 수준입니다(role heading, aria-level). |
| `link` | 예/아니요 | 아니요 | — | 섹션의 id가 주소가 됩니다(C154 (5)). 섹션 요소에 이 id를 지정하고 페이지 로드 또는 `hashchange` 때 주소의 `#id`가 있으면 해당 섹션을 열고 스크롤합니다. 클릭으로 열면 `history.replaceState`를 사용해 `#id`를 주소에 기록하며 기록 항목을 추가하지 않습니다. |
| `expand-all` | 예/아니요 | 아니요 | — | ‘모두 펼치기 / 모두 접기’(C154 (7))입니다. `ghost` 버튼은 섹션 위의 줄 끝에 놓이며 섹션이 5개 이상일 때 나타납니다. `single`와 함께 사용하면 표시되지 않습니다. 열 수 있는 모든 섹션을 열고 모두 열린 상태에서는 ‘모두 접기’로 바뀌어 닫습니다. 변경된 섹션마다 `source` `user`가 담긴 `sf-accordion-toggle`를 보냅니다. |
| `items` | 목록: 객체 | `[]` | 예: `[{"id":"main","title":"기본 정보","content":"이름과 설명","open":true},{"id":"seo","title":"SEO","content":"페이지 제목","badge":"3"}]` | 섹션 `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`는 프로퍼티에서는 배열로, 속성에서는 동일한 배열을 JSON으로 전달합니다. `items`가 없으면 내부의 `<details>` 요소(`data-id`, `data-icon`, `data-badge`, `data-summary`, `data-disabled`)를 사용합니다. |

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
| `open(args: object\|string)` | 예/아니요 | 지정한 id의 섹션을 엽니다. single 모드에서는 열려 있던 섹션을 닫습니다. 변경된 각 섹션에서 source가 method인 sf-accordion-toggle가 발생합니다. 상태가 바뀌었는지 반환합니다. |
| `close(args: object\|string)` | 예/아니요 | 지정한 id의 섹션을 닫습니다. 상태가 바뀌었는지 반환합니다. |
| `toggle(args: object\|string)` | 예/아니요 | 닫힌 섹션은 열고 열린 섹션은 닫습니다. 상태가 바뀌었는지 반환합니다. |
| `isOpen(id: string)` | 예/아니요 | 지정한 id의 섹션이 열려 있는지 반환합니다. 섹션이 하나뿐일 때는 항상 열려 있습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-accordion>`, 계약 `smart.accordion` 버전 `1.2.6` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 컴포넌트가 이름을 지정합니다. 키보드 조작은 `Tab`, `Enter`, `스페이스`, `↓`, `↑`, `Home`, `End`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/accordion` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-accordion` |

## 함께 보기

- [클래스 기반 아코디언](/ko/components/content/accordion/) — 정적 마크업으로 구현한 같은 아코디언.
- [탭](/ko/smart/navigation/tabs/) — 한 객체의 여러 보기 전환.
