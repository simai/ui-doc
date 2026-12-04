---
title: "메일 블록 라이브러리"
description: "메일에 추가할 수 있는 블록을 그룹별로 표시합니다. 카테고리 칩과 검색을 제공하며 헤더와 푸터의 변형을 선택할 수 있습니다."
---

# 메일 블록 라이브러리

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

도서관은 문자에 추가 할 수있는 블록을 표시합니다, 목적지 그룹, 카테고리 칩, 이름 및 설명에 대한 검색 및 헤더와 바닥의 옵션. 라인은 사람이 선택한 것을보고, 어디에 블록을 넣어, 애플리케이션을 결정합니다 : 도서관 자체 `<sf-mail-library>` 문자는 변경되지 않습니다.

**`mail` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Mail](/ko/sets/mail/) 세트(`simai/ui-mail`, npm `@simai-studio/mail`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [메일](/ko/sets/mail/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/mail-library/overview" label="블록 그룹, 현재 버전의 편지 헤더"}
:::

## 마크업

레이아웃에는 단 한 가지 태그만 사용되며, 스크립트가 사람이 이해할 수 있는 방식으로 블록에 속성을 전달합니다.

- `groups` – `{id, title}`, 그룹 내 순서대로 표시합니다. 특정 그룹에 속한 항목이 없는 경우 표시되지 않습니다.
- `items` - `{type, title, purpose, icon, group, sample}`, 한 줄에 블록; `sample`는 의무가 없습니다.
- `places` 각 편지에 포함된 장소: `{family, title, current, items}`.

## 변형

### 카테고리

`category` — `all` 또는 `id` 한 그룹; 목록 위의 칩은 스스로 움직입니다. 칩은 하나의 줄에 서 있고, 잔액은 회전합니다. 범주가 선택되기 전까지 헤더와 바닥의 섹션이 숨겨져 있습니다. 범주 - 내용에 대해. `id`그룹 중에 없어 모든 그룹을 표시하므로 오래된 필터는 목록을 빈 곳으로 남기지 않습니다.

:::example {id="smart-components/mail-library/category" label="선택된 카테고리 > 상품»"}
:::

### 그룹 하나

칩은 그룹이 하나 이상인 경우에만 그려집니다.

:::example {id="smart-components/mail-library/one-group" label="칩이 없는 한 밴드"}
:::

## 상태

### 검색 결과 없음

`query` - 검색 단어; 요소 내부 필드는 사람이 인쇄하는 동안 그것을 기록합니다. 블록은 이름, 목적 및 유형에 따라 위치하고 있습니다. 라인이 남아있는 그룹은 그림이되지 않습니다; 아무것도 남아 있지 않으면 요소는 "아무것도 발견되지 않았습니다."라고 말합니다.

:::example {id="smart-components/mail-library/nothing-found" label="결과 없는 검색"}
:::

## 동작

### 데이터와 이벤트

- `sf-mail-library-add` - `{type}`, 라인은 블록을 추가합니다;
- `sf-mail-library-replace` – `{family, type}`를 선택하여 헤더 또는 지하층의 다른 옵션을 사용합니다. 기존 적용 사항을 한 번의 단계로 대체하고, 새로운 `current`를 `places`로 되돌립니다.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: '기본'}, {id: 'commerce', title: '상품'}];
library.items = [
  {type: 'heading', title: '제목', purpose: '메일의 주요 내용', icon: 'title', group: 'basics'},
  {type: 'price', title: '가격', purpose: '현재 가격과 이전 가격', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### 헤더와 푸터

`current`의 옵션은 홀로 표시되며 다시 제안되지 않습니다 : 그것을 누르면 아무것도 알려지지 않습니다.

### 작업

이 앱은 사람과 동일한 기능을 수행할 수 있습니다: `search {query}`, `filter {category}`, `add {type}` 및 `replace {family, type}`.  알 수 없는 블록 또는 변형은 `refused unknown`로 처리되고, 현재 변형은 `refused current`으로 처리됩니다.

## 접근성

- `Tab` 순서: 검색 필드, 칩, 다음 각 라인은 일반 버튼; `Enter` 및 `Space` 블록을 추가하거나 버전을 변경합니다.
- 선택한 칩과 현재 버전은 `aria-pressed="true"`에 표시됩니다.
- 그룹 – `role="group"` 이름이 있는 그룹입니다. 버튼의 이름은 해당 단어, 그룹의 이름 및 블록의 기능, 그리고 그에 따른 동작이므로, 해당 블록의 이름으로 하는 음성 명령이 전달됩니다.

## 레퍼런스

### 속성

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `query` | 줄 | 텅 비어 있습니다. | — | 검색어; 해당 요소 내에서 입력되며, 사용자가 입력하는 동안 기록됩니다. 이 블록은 이름, 용도 및 유형으로 분류됩니다. |
| `category` | 줄 | `all` | — | 그룹 내의 `all` 또는 `id`을, 카테고리 스위치에서 해당 세그먼트가 지정한 대로. `id`은 어떤 그룹에도 없으므로, 오래된 필터로도 라이브러리가 비어 있지 않습니다. |
| `items` | 목록 : 객체 | `[]` | — | 수신 가능한 블록 (한 줄 단위): `{type, title, purpose, icon, group, sample?}`, 사람의 말로 표현. `groups`에 속하지 않는 문자열은 표시되지 않습니다. |
| `groups` | 목록 : 객체 | `[]` | — | 그룹의 순서대로 표시: `{id, title}`. 하나 이상일 경우, 각 행에 대해 "전체" 및 그룹 내의 각 세그먼트에 맞는 카테고리 스위치가 표시됩니다. |
| `places` | 목록 : 객체 | `[]` | — | 각 편지에 존재하는 항목들 (“제목”, “바닥”) 및 그 변형: `{family, title, current, items: [{type, title, purpose, icon}]}`. 현재 버전은 표시되어 다시 제시되지 않으며, “모두” 보기 모드에서만 볼 수 있습니다. |

#### 모든 컴포넌트의 공통 항목

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 줄 | `default` | `default` | 이름의 샘플 녹음; `default` 내장된 것 입니다. |
| `root-class` | 줄 | 텅 비어 있습니다. | — | 그림을 그리는 요소에 대한 CSS 수업. |
| `root-style` | 줄 | 텅 비어 있습니다. | — | 예를 들면, 그림에 대한 자신의 스타일, 예를 들어 `max-width: 20rem`. |

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `icon-start` → `iconStart`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 방법 | 돌아오는 것 | 동작 |
|:---|:---|:---|
| `search(args: object)` | 객체 | 필드를 찾고, `query`를 설정하고 즉시 필터링합니다. |
| `filter(args: object)` | 객체 | 카테고리 전환기에서 하나의 그룹 또는 전체를, 그들을 하나의 세그먼트로 보여줍니다. |
| `add(args: object)` | 객체 | 만약 해당 블록이 없으면, `add {type}`와 `refused unknown`를 추가합니다. |
| `replace(args: object)` | 객체 | 현재 편지에 있는 옵션을 선택하는 방식입니다: `replace {family, type}`을 보내고, `refused current`를 현재 옵션에 적용합니다. |

### 이벤트

이벤트는 그 자체 요소에 와서 발생; 이름의 구문 - [일반 사전](/ko/guide/smart-components/names/). 기본 요소의 일반적인 이벤트 - [구성 요소 모델](/ko/guide/smart-components/model/#기본-인터페이스)의 장에서.

| 이벤트 | `detail` | 그가 올 때 |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | 선택된 블록을 추가해야 하는 블록: `{type}`. 이 앱은 원하는 위치에 추가합니다. 이 요소 자체는 편지를 변경하지 않습니다. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | 다른 장소 옵션이 선택되었습니다: `{family, type}`. 이 블록은 앱을 대체하며, 현재 이메일에 언급된 옵션은 아무런 정보도 제공하지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-mail-library>`, 계약 `smart.mail-library` 버전 `1.0.8` |
| 배포 | `mail` 패키지(`SF_BOOT_CONFIG.packages.mail`) |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 임시: 향후 버전에서 변경될 수 있습니다. 앱을 포트를 통해 연결했을 때만 작동합니다. |
| 접근성 | 여러 개의 요소로 구성되어 읽히는 형식입니다. 각 구성 요소는 사용자가 직접 지정하며, 키보드에서 `Tab`, `Enter`, `실패`과 같은 기호를 사용하여 입력합니다. |
| 소스 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| 클래스 규칙 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
