---
title: "채팅 입력 필드"
description: "질문을 입력하고 파일을 첨부합니다. Enter로 전송하며, 글자 수와 파일 칩의 업로드 진행률 및 거부 사유를 표시합니다."
---

# 채팅 입력 필드

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

채팅 입력란에서 질문을 작성하고 파일을 첨부할 수 있습니다. 입력란은 최대 8줄까지 늘어납니다. Enter 키로 전송하고 Shift+Enter 키로 줄을 바꿉니다. 컴포넌트는 파일을 검사하고 선택 내용을 알립니다. 파일을 업로드하고 수락 여부를 결정하는 것은 애플리케이션입니다. 채팅을 개별 컴포넌트로 구성할 때 사용하세요. 채팅 창에는 입력란이 이미 포함되어 있습니다.

**`chat` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Chat](/ko/sets/chat/) 세트(`simai/ui-chat`, npm `@simai-studio/chat`)에서 제공되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 이 페이지의 예제와 레퍼런스는 사이트에서 연결한 세트 릴리스를 기준으로 합니다. 배지는 해당 릴리스의 컴포넌트 버전을 표시합니다. 세트에 포함된 모든 컴포넌트의 버전은 [채팅](/ko/sets/chat/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/chat-composer/overview" label="파일을 첨부한 빈 입력 필드"}
:::

## 마크업

마크업에서는 `maxlength`, `attachments`, `accept`, `max-files`, `max-bytes`로 제한을 지정합니다. 호스트는 텍스트와 파일 칩을 속성으로 전달합니다.

- `placeholder`는 빈 필드에 표시하는 안내 문구이며, `maxlength`는 최대 글자 수입니다.
- `attachments`는 파일 첨부를 허용하고, `accept`는 허용할 확장자를 쉼표로 구분합니다. `max-files`과 `max-bytes`는 개수와 크기를 제한합니다.
- `value`는 필드의 텍스트입니다. HTML 속성으로 초깃값을 지정하며, 요소의 프로퍼티를 통해 읽거나 사용자가 입력한 것처럼 값을 쓸 수 있습니다.
- `files`는 파일 칩 `[{id, localId, name, bytes, progress, error}]`의 목록입니다. 업로드 중에는 `progress`이 0에서 1 사이의 값이며, `error`는 서버의 거부를 나타냅니다.

## 변형

### 파일

버튼, 끌어 놓기 또는 붙여넣기로 파일을 추가합니다. 입력 필드는 `accept`에 따라 확장자, `max-bytes`에 따라 크기, `max-files`에서 이미 첨부한 파일 수를 뺀 개수를 검사합니다. 거부 사유는 필드 아래에 표시하며 허용된 파일은 `attach` 이벤트로 전달합니다. 파일 칩에는 이름, 크기, 업로드 진행률과 ‘파일 제거’ 버튼이 표시됩니다. 서버가 거부한 경우 두 번째 줄에 이유가 표시됩니다.

:::example {id="smart-components/chat-composer/files" label="준비된 파일, 업로드 중인 파일, 거부된 파일"}
:::

## 상태

### 답변 대기

답변을 기다리는 동안 `busy`는 ‘전송’을 ‘응답 대기 중지’로 바꿉니다. 텍스트를 입력한 채 Enter를 눌러도 전송되지 않으며, 필드 아래에 이유를 표시합니다. ‘응답 대기 중지’를 누르면 입력 필드로 포커스가 돌아갑니다.

:::example {id="smart-components/chat-composer/busy" label="답변 작성 중"}
:::

### 입력이 제한된 상태

`disabled`는 입력을 막습니다. 예를 들어 사용자가 아직 동의하지 않았을 때 사용할 수 있습니다. 비어 있거나 파일을 업로드 중이거나 텍스트가 `maxlength`의 제한을 넘었을 때도 전송 버튼은 비활성화됩니다.

:::example {id="smart-components/chat-composer/disabled" label="입력할 수 없는 필드"}
:::

## 사용 방법

### 연결

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### 전송 및 비우기

입력 필드는 파일을 업로드하거나 전송 후 자체적으로 내용을 지우지 않습니다. 호스트가 메시지를 받으면 `clear()`를 호출합니다. `setFiles(files)` 작업은 `files` 프로퍼티 설정과 같은 일을 합니다.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: '계약서.pdf', bytes: 48213}];
```

예제의 호스트는 잠시 대기한 뒤 메시지를 ‘전송’하고 필드 위에 표시한 다음 `clear()`를 호출합니다. 첨부파일도 같은 방식으로 ‘업로드’한 뒤 파일 칩으로 돌려줍니다.

:::example {id="smart-components/chat-composer/send" label="전송 및 비우기" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### 글자 수 카운터

입력량이 `maxlength`의 80%를 넘으면 필드 아래에 글자 수가 표시됩니다. 한도를 초과하면 테두리와 카운터가 빨간색으로 표시되고 전송할 수 없습니다.

### 표시 방식

공개 CSS 변수는 `--sf-chat-composer-background-color`, `--sf-chat-composer-border-color`, `--sf-chat-composer-hint-color`, `--sf-chat-composer-height`입니다. 파일 칩은 `sf-chat-attachment…` 계열의 클래스로 렌더링합니다.

## 접근성

- 루트는 `form`입니다. 필드의 접근성 이름은 ‘메시지’이며 글자 수 카운터가 필드를 설명합니다. 라이브 영역은 키를 누를 때마다 공지하는 대신 기준을 넘어갈 때만 알립니다.
- 파일이 거부되거나 서버의 거부 사유를 파일 칩에 표시할 때는 `role="alert"`을 사용합니다. 필드 아래 안내는 우선순위가 낮은 라이브 영역입니다.
- 키보드로 이동할 때만 입력 필드의 바깥쪽에 포커스 링을 표시합니다. 터치 화면의 버튼 크기는 44px이며 Enter 안내는 숨깁니다.
- IME로 문자를 조합하는 중에 Enter를 눌러도 전송되지 않습니다.

## API 레퍼런스

이 절은 Framework 릴리스 `ui-22467e65a6a9`를 기반으로 한 `chat` 패키지의 `chat-1b76c55e12c8` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-chat-composer>` |
| 용도 | 질문을 입력하고 파일을 첨부하는 필드입니다. Enter로 전송하고 Shift+Enter로 줄을 바꾸며 IME 입력을 방해하지 않습니다. 답변을 기다리는 동안에는 전송 버튼이 ‘응답 대기 중지’로 바뀝니다. 컴포넌트는 파일을 알리기만 하며 애플리케이션이 업로드한 뒤 `files`로 파일 칩을 반환합니다. |
| 계약 | `smart.chat-composer`, 버전 `1.3.1` |
| 배포 | `chat` 패키지(`SF_BOOT_CONFIG.packages.chat`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |

### 속성

- `template` — `string`, 기본값 `default`, 허용값 `default`. 렌더링 템플릿 이름입니다. `default`는 내장 템플릿입니다.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `placeholder` — `string`. 비워 두면 입력 필드에 기본 문구 ‘무엇이든 물어보세요’가 표시됩니다.
- `maxlength` — `integer`, 기본값 `4000`, 최솟값 1입니다. `bootstrap.limits.message_chars`.
- `max-files` — `integer`, 기본값 `5`, 최솟값 1입니다.
- `max-bytes` — `integer`, 기본값 `0`, 최솟값 0입니다. 0이면 파일 크기를 검사하지 않습니다.
- `accept` — `string`, 기본값은 비어 있습니다. 확장자를 쉼표로 구분합니다. 예: `.pdf,.docx`.
- `attachments` — `boolean`, 기본값 `false`. 파일 첨부를 허용합니다.
- `busy` — `boolean`, 기본값 `false`. 답변 대기 중에는 ‘전송’ 버튼이 ‘응답 대기 중지’로 바뀝니다.
- `queue` — `boolean`, 기본값 `false`. 답변을 작성하는 동안에도 텍스트만 있는 메시지를 전송할 수 있습니다. 애플리케이션은 답변이 끝날 때까지 메시지를 대기열에 보관합니다. 파일이 포함된 메시지는 기존과 같이 대기합니다.
- `disabled` — `boolean`, 기본값 `false`. 입력을 막습니다. 예를 들어 아직 사용자가 동의하지 않은 경우에 사용합니다.
- `no-stop` — `boolean`, 기본값 `false`. 작업 중 중지 버튼을 표시하지 않습니다. 애플리케이션의 다른 위치에서 작업을 중지할 때 사용합니다.
- `value` — `string`, 기본값은 비어 있습니다. 입력 필드의 초안입니다. 값을 쓰면 텍스트를 직접 입력했을 때처럼 필드 높이가 바뀝니다. HTML 속성은 초깃값을 지정하며 요소 프로퍼티는 현재 필드 값을 읽습니다.
- `files` — `object`을 담는 `array`, 기본값 `[]`. 애플리케이션의 파일 칩 정보입니다. 프로퍼티, `set-files` 작업 또는 JSON 아일랜드로 전달할 수 있습니다.

### 메서드

- `setFiles(args: object)` — `object`를 반환합니다. `files` 프로퍼티처럼 파일 칩을 설정합니다(`set-files` 작업).
- `clear()` — `object`를 반환합니다. 입력 필드와 경고를 지웁니다(`clear` 작업).
- `focus(options?: object)` — `null`를 반환합니다. 입력 필드에 포커스를 둡니다. 기본 요소의 포커스를 내부 필드로 전달합니다.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-chat-composer-submit` — `detail`: `{ text: string, attachmentIds: array }`. 전송한 텍스트에서 앞뒤 공백을 제거하고 준비된 파일 ID와 함께 전달합니다. 답변 작성 중에는 queue가 설정된 경우에만 텍스트 메시지를 전송할 수 있습니다. 이벤트를 취소하면 알림이 유지됩니다.
- `sf-chat-composer-stop` — 값을 전달하지 않습니다. ‘응답 대기 중지’를 눌렀을 때 발생합니다.
- `sf-chat-composer-attach` — `detail`: `{ files: array, rejected: array }`. 버튼, 끌어 놓기 또는 붙여넣기로 파일을 추가하려는 동작입니다. 유형, 크기, 개수 제한으로 거부한 파일에는 개별 사유가 담깁니다.
- `sf-chat-composer-detach` — `detail`: `{ id: any, name?: string }`. 파일 칩의 ‘파일 제거’를 눌렀을 때 발생합니다.
- `sf-chat-composer-retry` — `detail`: `{ id: any, name?: string }`. 업로드하지 못한 파일 칩에서 ‘다시 시도’를 눌렀을 때 발생합니다. 호스트가 파일을 다시 보냅니다. `id`는 칩의 `id`이며 이 값이 없으면 `localId`을 사용합니다.

### 접근성

- 역할: 폼(`form`).
- 접근성 이름: 내부에서 제공됩니다.
- 키보드: `Enter`, `Shift+Enter`, `Tab`.
- 포커스: 필드에 접근성 이름이 있으며, 최대 글자 수의 80%를 넘으면 표시되는 카운터가 필드를 설명합니다. 우선순위가 낮은 안내는 기준을 넘어갈 때만 읽힙니다. 거부된 파일은 role=alert로 알립니다. 답변 대기 중 Enter를 누르면 전송되지 않은 이유를 설명하며, queue가 설정되어 있으면 답변이 끝난 뒤 전송할 것이라고 알립니다. ‘응답 대기 중지’를 누르면 입력 필드로 포커스가 돌아갑니다.

### 최소 마크업

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### 소스

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## 참고 항목

- [채팅 메시지](/ko/sets/chat/chat-message/) — 피드의 메시지 하나를 표시합니다.
- [채팅 창](/ko/sets/chat/chat-window/) — 호스트 포트를 사용하는 전체 채팅 창입니다.
- [피드](/ko/smart/content/list-feed/) — 메시지가 표시되는 피드입니다.
