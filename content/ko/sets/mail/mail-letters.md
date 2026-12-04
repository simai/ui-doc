---
title: "메일 목록"
description: "사용자가 편집기에서 작업하는 메일을 표시합니다. 제목 검색과 정렬, 열기, 복제, 이름 변경, 삭제를 지원합니다."
---

# 메일 목록

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

메일 목록에는 사용자가 편집기에서 작업하는 메일이 표시됩니다. 제목으로 검색하고, 순서를 바꾸거나, 행에서 ‘열기’를 선택할 수 있습니다. ⋯ 메뉴에는 복제, 이름 변경, 삭제가 있습니다. `<sf-mail-letters>`은 메일을 저장하거나 직접 수정하지 않습니다. 사용자가 고른 동작을 알리면 애플리케이션이 메일을 전달하고 수정합니다.

**`mail` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Mail](/ko/sets/mail/) 세트(`simai/ui-mail`, npm `@simai-studio/mail`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [메일](/ko/sets/mail/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/mail-letters/overview" label="4개의 글, 첫 번째 글은 편집기에서"}
:::

## 마크업

마크업에는 태그만 넣습니다. 스크립트에서 `letters` 속성으로 메일을 전달합니다.

- 편지는 `{id, title, at, blocks}`. `at`는 변화의 순간이며, 문구 자체가 “5분 전”을 페이지의 언어로 나타냅니다. `blocks`는 블록의 수를 나타내며, 문구는 스스로 단어의 형태를 선택합니다: “1 블록”, “4 블록”, “7 블록”.
- `current` 편집자에 있는 편지를 써보세요.

## 변형

### 정렬

`order` – `changed`, 먼저 수정된 항목들 또는 `title`, 페이지 언어별로 정렬된 목록. 목록 내의 순서는 해당 속성이 자체적으로 기록합니다.

:::example {id="smart-components/mail-letters/by-title" label="이름에 따라 편지"}
:::

## 상태

### 검색 결과 없음

`query` — 검색 기능; 해당 요소 내의 필드가 사용자가 입력하는 내용을 기록합니다. 검색 결과가 없을 경우, 해당 요소는 "검색 결과 없음"이라고 표시합니다.

:::example {id="smart-components/mail-letters/nothing-found" label="결과 없는 검색"}
:::

### 빈 상태

편지에 전혀 없으면, 요소는 "편지가 없습니다"라고 표시하고 "새로운 편지" 버튼을 제공합니다. 이는 서로 다른 상태이며, 사용자는 어떤 상태인지 확인할 수 있습니다.

:::example {id="smart-components/mail-letters/empty" label="아직 편지가 없습니다."}
:::

## 동작

### 데이터와 이벤트

사람이 하는 모든 일은 사건으로 나타납니다. 편지는 적용을 변경하고 새로운 목록을 `letters`으로 전달합니다.

- `sf-mail-letters-open` — `{id}`‘열기’를 눌러서
- `sf-mail-letters-copy` — `{id}`, ⋯ 메뉴의 ‘복제’입니다.
- `sf-mail-letters-rename` — `{id}`, ⋯ 메뉴의 ‘이름 변경’입니다. 애플리케이션이 새 이름을 입력받습니다.
- `sf-mail-letters-delete` — `{ids: [id], id}`, “삭제하기” 아래에 표시; 앱을 확인하고 삭제합니다.
- `sf-mail-letters-create` “새로운 편지”

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### 열린 메일

이 이메일의 특정 부분은 `current`으로 표시되어 있으며, "지금 열기"라는 단어로 강조 표시되어 있고, 단순히 색상으로 표시하는 대신 "열기"라는 단어를 사용합니다.

### 검색과 정렬

옆에 검색 필드나 정렬 목록을 중복해서 렌더링하지 않습니다. 애플리케이션은 동일한 `query`과 `order`를 속성이나 `search {query}` 및 `sort {order}` 작업으로 설정합니다. 지원하지 않는 정렬 순서는 `refused unknown` 응답으로 거부합니다.

## 접근성

- 순서 `Tab` : 먼저 패널 - 검색, 순서, "새 편지", - 다음 각 라인에 "열기" 및 ..........
- 맨 위의 메뉴 - `sf-menu-context` 키보드와 함께.
- ⋯ 버튼의 이름은 ‘메일 작업: &lt;이름&gt;’처럼 메일을 식별하므로 행마다 구별해서 들을 수 있습니다.

## 레퍼런스

### 속성

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `query` | 줄 | 텅 비어 있습니다. | — | 검색 기능에서 이름으로 검색할 때, 해당 이름이 입력되는 필드가 사용자가 입력하는 동안에 그 이름을 기록합니다. |
| `order` | 줄 | `changed` | `changed`, `title` | `changed` (처음에 새로운 항목을 추가하거나, `title` (페이지 언어별로 정렬하여, 이름으로 분류); 목록 내의 순서는 항목 자체에서 관리합니다.) |
| `current` | 줄 | 텅 비어 있습니다. | — | 편집 프로그램에서 열린 편지입니다. 해당 줄은 "현재 열림"으로 표시되어 있으며, "열기" 옵션을 제공하지 않습니다. |
| `letters` | 목록 : 객체 | `[]` | — | 편지, 한 줄씩: `{id, title, at, blocks}`. `at` – 편지의 변화 시점; 페이지 언어로 편지의 시간(“5분 전”)과 블록 수(“4개”)를 기록합니다. |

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
| `search(args: object)` | 객체 | 검색 필드와 같은 방식으로 검색합니다. `query`을 설정합니다. |
| `sort(args: object)` | 객체 | 순서대로 줄을 정렬합니다. `refused unknown` 다른 순서와 `changed`, `title`의 순서를 기준으로 합니다. |
| `choose(args: object)` | 객체 | 동일한 작업을 수행합니다: `open`, `copy`, `rename`, `delete` 또는 `create`를 보내거나, 이미 열린 편지를 받을 때 `refused current`를 보냅니다. |

### 이벤트

이벤트는 그 자체 요소에 와서 발생; 이름의 구문 - [일반 사전](/ko/guide/smart-components/names/). 기본 요소의 일반적인 이벤트 - [구성 요소 모델](/ko/guide/smart-components/model/#기본-인터페이스)의 장에서.

| 이벤트 | `detail` | 그가 올 때 |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | 이 편지를 열어 주세요: `{id}`. 현재 이 편지는 발송되지 않습니다. |
| `sf-mail-letters-copy` | `{ id: any }` | 이 문서의 복사본을 작성하십시오: `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | 이 편지를 다시 제목으로 변경합니다: `{id}`. 새로운 제목을 요청합니다. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | 이 이메일 삭제: `{ids: [id], id}`. 첨부 파일을 확인하고 삭제합니다. |
| `sf-mail-letters-create` | 빈 객체 | 새 편지가 요청되었습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-mail-letters>`, 계약 `smart.mail-letters` 버전 `1.1.3` |
| 배포 | `mail` 패키지(`SF_BOOT_CONFIG.packages.mail`) |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 임시: 향후 버전에서 변경될 수 있습니다. 앱을 포트를 통해 연결했을 때만 작동합니다. |
| 접근성 | 다음과 같이 표시됩니다: 목록 형식으로 읽어집니다. 각 구성 요소는 자동으로 제목을 지정합니다. 키보드에서: `Tab`, `Enter`, `실패` |
| 소스 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| 클래스 규칙 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
