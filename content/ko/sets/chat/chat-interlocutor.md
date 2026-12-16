---
title: "대화 상대 선택"
description: "현재 채팅 상대의 이름을 표시하고 다른 상대를 선택할 수 있는 버튼입니다. 상대를 선택하면 새 대화가 시작됩니다."
---

# 대화 상대 선택

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

대화 상대 선택기는 현재 대화 중인 상대를 표시하고 다른 상대를 선택할 수 있게 합니다. 애플리케이션이 목록을 제공하고 선택기는 선택 결과를 알립니다. 각 대화는 한 상대에게 속하므로 다른 상대를 선택하면 애플리케이션에 새 대화를 시작하도록 요청합니다. 대화 상대가 여러 명인 경우 메시지 피드 위에 배치하세요.

**`chat` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Chat](/ko/sets/chat/) 세트(`simai/ui-chat`, npm `@simai-studio/chat`)에서 제공되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 이 페이지의 예제와 레퍼런스는 사이트에서 연결한 세트 릴리스를 기준으로 합니다. 배지는 해당 릴리스의 컴포넌트 버전을 표시합니다. 세트에 포함된 모든 컴포넌트의 버전은 [채팅](/ko/sets/chat/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/chat-interlocutor/overview" label="지식과 지식의 기초를"}
:::

## 마크업

레이아웃에는 현재 대화 상대에 대한 태그가 있습니다: `<sf-chat-interlocutor value="…">`. 이 목록은 호스트의 속성 `options` 또는 서버 - 내부에 있는 설정 섬에서 제공됩니다 ([상대 선택과 새 대화](#상대-선택과-새-대화) 참조).

- `options` - 대화 상대 `[{id, title, kind?}]`; `kind: "knowledge"` - 지식 기지의 보조. `title` - 텍스트, 표시되지 않습니다.
- `value` – 현재 대화 상대의 ID. 이 값은 호스트에 의해 설정되며, 새로운 대화가 준비되면 자동으로 설정됩니다.

## 변형

### 도우미와 지식 베이스

본인들의 조력자들이 먼저 도착하고, 지식 기반의 조력자들은 별도의 제목으로 표시됩니다. 여러 명의 대화 참여자가 있는 경우, 메뉴에서 검색 기능이 나타납니다.

:::example {id="smart-components/chat-interlocutor/knowledge" label="두 그룹의 메뉴"}
:::

## 상태

### 대화 상대 한 명

한 명의 대화 상대는 이름입니다. 선택이 아닌 것: 버튼이 작동하지 않으며, `aria-haspopup`과 `aria-expanded`이 표시되지 않고, `open`은 거부와 이유 `single`를 나타냅니다.

:::example {id="smart-components/chat-interlocutor/single" label="대화는 하나"}
:::

## 사용 방법

### 상대 선택과 새 대화

현재 대화 상대의 반복 선택은 아무것도 알려주지 않습니다. `sf-chat-interlocutor-select` 후 호스트는 대화를 시작하고 `value`를 스스로 지정합니다.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "나의 도우미"},
                 {"id": "shop", "title": "상점 지원", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

이전에 서버에서 더 이상 나타나지 않는 대화는 “보조”라고 불리지만, 단순히 빈 문자열과는 다릅니다. `setOptions(options)`은 `options`과 동일한 동작을, `open()`은 누르는 것과 동일한 효과를 수행합니다.

### 표시 방식

열린 변수: `--sf-chat-interlocutor-color`, `--sf-chat-interlocutor-icon-color`, `--sf-chat-interlocutor-hover-background-color`, `--sf-chat-interlocutor-radius` 및 `--sf-chat-interlocutor-height`.

## 접근성

- 버튼에는 처음부터 `aria-haspopup="menu"`과 `aria-expanded`가 있습니다. 접근성 이름은 ‘도우미: &lt;이름&gt;’이며 숨겨진 설명에는 다른 상대를 선택하면 새 대화가 시작된다고 안내합니다.
- 메뉴 항목들은 라디오 버튼으로 표시되어 있으며, 현재 항목이 선택되어 있습니다. 키보드는 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/): 화살표, 홈, 끝, 문자, Esc 키는 버튼으로 포커스를 되돌립니다.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-22467e65a6a9`를 기반으로 한 `chat` 패키지의 `chat-1b76c55e12c8` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-chat-interlocutor>` |
| 용도 | 대화 상대: SIMAI 프레임워크 서버 대화 목록에서 선택된 대화, 다른 대화는 애플리케이션에 알려져 새로운 대화 시작. 대화 상대는 이름으로 표시됩니다. |
| 계약 | `smart.chat-interlocutor`, 버전 `1.0.9` |
| 배포 | `chat` 패키지(`SF_BOOT_CONFIG.packages.chat`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `value` – `string`, 기본적으로 비어 있습니다. 현재 대화 상대; 다른 사람을 `select {id}`을 통해 요청하고, 앱은 새로운 대화가 준비되면 다시 기록합니다.
- `options` - `array`에서 `object`, 기본적으로 `[]`. 대화 상대 (`bootstrap.interlocutors`): 속성 또는 JSON 섬; 메뉴에서 8에서 검색이 나타납니다.

### 메서드

- `setOptions(args: object)` - 반환 `object`. 대화 상대는 특성 `options` (행동 `set-options`); `kind: knowledge`는 자신의 제목 아래로 이동, 메뉴에서 8에서 검색이 나타납니다.
- `open()` - 반환 `object`. 메뉴를 열어, 눌러; 거부 `single`, 대화 상대가 2 미만 경우.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-chat-interlocutor-select` - `detail` : `{ id: any }` 다른 대화 상대가 선택되었습니다.

### 접근성

- 탭 : 버튼을 눌러서 (`button`)
- 접근성 이름: 내부에서 제공됩니다.
- 키보드: `Tab`, `Enter`, `Space`.
- 포커스: 처음부터 `aria-haspopup=menu`과 `aria-expanded=false`가 있는 일반 버튼입니다. 메뉴를 열기 전에도 ‘도우미: &lt;이름&gt;’이라는 접근성 이름과 상대를 변경했을 때의 동작을 안내하는 숨겨진 설명이 있습니다. 메뉴는 SIMAI Framework의 `sf-menu-context`입니다. 항목은 라디오 버튼이며 현재 항목이 선택되어 있고 메뉴 자체의 키보드 조작을 지원합니다. 상대가 한 명이면 버튼이 비활성화되고 `aria-haspopup`, `aria-expanded`과 설명이 없습니다.

### 최소 마크업

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### 소스

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## 참고 항목

- [채팅 창](/ko/sets/chat/chat-window/) 대화 상대의 선택이 어디에 있는가.
- [대화 목록](/ko/sets/chat/chat-threads/) 사람의 대화
- [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) 목록을 열어주는 메뉴
