---
title: "코드 구문 강조"
description: "코드 블록의 구문을 강조하고 언어 이름과 복사 버튼이 있는 도구 모음을 추가합니다."
profile: reference
---

# 코드 구문 강조

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

`pre code` 블록의 코드에 구문 강조를 적용하고 언어 이름과 복사 버튼을 도구 모음에 표시합니다. 기술 문서나 개발자 인터페이스의 코드 예제에 사용하세요. 본문 안의 짧은 식별자에는 일반 `code` 요소면 충분합니다.

## 예제

:::example {id="components/highlight/overview" label="구문 강조 코드 블록"}
:::

## 마크업

기본 마크업은 코드 텍스트가 담긴 `<pre><code data-lang="html">`입니다. 스크립트가 `sf-highlight sf-code-surface` 래퍼, 도구 모음 및 스크롤 영역을 생성합니다.

- `code`에 `data-lang`이나 `language-*` 클래스로 언어를 지정합니다. 지원 언어는 `xml`(`html`), `css`, `scss`, `javascript`(`js`), `typescript`(`ts`), `json`, `bash`(`sh`, `shell`), `php`, `python`, `sql`, `yaml`(`yml`), `markdown`(`md`), `blade`, `dotenv`(`env`), `1c`, `plaintext`(`text`)입니다.
- 스크립트는 코드 앞뒤의 공백과 빈 줄을 제거합니다.
- `code` 안의 코드는 이스케이프하세요. `<` 대신 `&lt;`를 사용합니다.
- 기본적으로 긴 줄은 가로로 스크롤되며 도구 모음에서 줄바꿈을 켜면 화면 너비에 맞춰집니다. 페이지의 글쓰기 방향이 오른쪽에서 왼쪽이어도 코드는 항상 왼쪽에서 오른쪽으로 표시됩니다.

## 변형

### 도구 모음

`code`나 래퍼의 `data-chrome`으로 코드 위의 도구 모음을 구성합니다. 기본 `auto`은 언어와 복사 버튼을 표시합니다. `none`는 짧은 인라인 예제를 위해 코드만 표시하고 `static`는 페이지가 직접 구성할 수 있도록 도구 모음과 스크롤 래퍼를 모두 생략합니다. `static` 블록에는 기본 포커스와 스크롤이 없으므로 키보드로 긴 줄을 읽도록 하려면 예제처럼 `tabindex="0"`과 스크롤을 직접 제공하세요.

:::example {id="components/highlight/chrome" label="도구 모음이 있는 블록과 없는 블록"}
:::

### 파일 이름

`code`, `pre` 또는 래퍼에 `data-title`을 지정하면 도구 모음의 언어 이름 대신 파일 이름이 표시됩니다. 구문 강조 언어는 계속 `data-lang`를 따릅니다. 터미널 블록(`sf-highlight--terminal`)에서는 파일 이름이 레이블을 대체하고 아이콘은 유지됩니다.

:::example {id="components/highlight/title" label="도구 모음의 파일 이름"}
:::

### 긴 줄 줄바꿈

복사 버튼 옆의 줄바꿈 버튼으로 가로 스크롤(기본값)과 긴 줄 줄바꿈을 전환할 수 있습니다. 페이지에 별도 전환 버튼을 만들 필요가 없습니다.

블록 래퍼의 `data-wrap="true"`은 처음부터 줄바꿈을 켭니다. 줄바꿈이 적절하지 않으면 `data-wrap-control="none"`로 버튼을 숨기세요. 버튼의 눌림 상태는 `aria-pressed`으로 전달하며 `data-wrap-label`에서 이름을 변경할 수 있습니다.

:::example {id="components/highlight/wrap" label="긴 줄 줄바꿈"}
:::

### 줄 번호

`code`에 `data-lines`을 지정하면 각 줄에 번호 열과 코드 열이 생깁니다. `data-lines="false"`은 줄 번호를 끕니다. 기본 시작 번호는 1이며 `data-start`로 긴 파일에서 발췌한 코드의 실제 첫 줄 번호를 지정할 수 있습니다. 코드를 선택하거나 복사할 때 줄 번호는 포함되지 않습니다.

:::example {id="components/highlight/line-numbers" label="줄 번호"}
:::

### 언어

지원 언어는 해당 언어 문법으로 구문을 강조합니다. 지원하지 않거나 지정하지 않은 언어는 일반 텍스트로 표시하고 도구 모음에는 `data-lang`으로 지정한 이름을 표시합니다. 래퍼의 `data-highlight-state` 속성은 `ready` 또는 `unsupported`를 사용합니다.

:::example {id="components/highlight/fallback" label="지원 언어와 지원하지 않는 언어"}
:::

## 접근성

- 복사 버튼에는 페이지 언어의 ‘코드 복사’라는 이름이 지정되고 숨겨진 상태 영역이 결과를 읽어 줍니다. `code` 또는 래퍼의 `data-copy-label` 및 `data-copy-success`를 사용해 문구를 변경할 수 있습니다.
- 스크롤 영역은 키보드 포커스를 받으므로 방향키로 긴 줄을 읽을 수 있습니다.
- 보조 기술에는 줄 번호가 숨겨지므로 스크린 리더는 코드만 읽습니다.
- 구문 색상만으로 정보를 전달하지 마세요. 색상이 없어도 코드의 의미가 유지되어야 합니다.
- 고대비 모드에서는 코드 블록에 시스템 텍스트 색상의 테두리가 표시됩니다.

## JavaScript

스크립트는 페이지 로드 시 `pre code` 블록을 처리하고 나중에 추가된 블록에도 구문 강조를 적용합니다. `SF.Highlight` 객체는 다음 두 함수를 제공합니다.

- `SF.Highlight.highlight(code)`은 아직 처리하지 않은 `code` 요소 하나에 구문 강조를 적용합니다. `true`로 이행되는 Promise를 반환합니다.
- `SF.Highlight.refresh(target, source)`은 `target` 안의 모든 블록을 다시 강조합니다. `source` 문자열을 전달하면 코드 텍스트가 해당 문자열로 바뀝니다. 블록 목록으로 이행되는 Promise를 반환합니다.

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

컴포넌트는 이벤트를 발생시키지 않습니다. 구문 강조 엔진은 `window.hljs`로 접근할 수 있고 `hljs` 이름으로 등록됩니다. `SF.Loader.ready('hljs', callback)`은 등록이 끝나면 함수를 호출합니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`를 사용할 수 있습니다.

## 클래스

**`sf-highlight`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-highlight` |
| 구성 요소 | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| 수정자 | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-code-surface` |
| 구성 요소 | `sf-code-surface__scroll` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-code-surface`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-highlight-radius` | 코드 블록의 모서리 반경입니다. 예를 들어 채팅 메시지 안의 코드 블록은 바깥 컴포넌트의 반경에 맞춰 지정할 수 있습니다. | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | 헤더와 코드 뒤에 적용되는 코드 블록 배경색 | `var(--sf-surface-container)` |
| `--sf-highlight-color` | 별도 구문 색상이 없는 코드의 텍스트 색상 | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | 블록 테두리와 헤더 아래 구분선의 색상 | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | 블록 테두리와 헤더 아래 구분선의 두께 | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## 관련 문서

- [클립보드 복사](/ko/components/actions/clipboard/)
- [문서](/ko/components/content/doc/)
- 레시피: [‘복사’](/ko/recipes/notify/copy/)
