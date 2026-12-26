---
title: "인터페이스 언어"
description: "페이지의 언어와 언어 API를 통해 컴포넌트가 제공하는 기본 레이블, 버튼의 접근 가능한 이름, 안내 메시지를 설정합니다."
---

# 인터페이스 언어

Framework 컴포넌트는 버튼의 접근 가능한 이름, 기본 레이블, 키보드 조작 안내와 메시지를 제공합니다. 컴포넌트가 이 문구들을 어떤 언어로 표시할지는 페이지에서 정합니다.

## 언어 선택 규칙

컴포넌트 자체 문구는 번역이 있으면 **페이지 언어**로, 번역이 없으면 **영어**로 표시합니다.

모든 컴포넌트에서 언어 선택 순서는 같습니다.

> `<html>` 아래에서 가장 가까운 `lang` → `SF.language.use()`로 선택한 언어 → 문서의 `lang` → 영어

가까운 `lang`을 찾을 때는 shadow DOM 경계도 넘어 컴포넌트를 감싸는 요소까지 확인합니다. 자체 `lang`이 있는 영역에서는 해당 언어가 우선합니다. 그 밖에서는 명시적으로 선택한 언어를, 선택이 없으면 문서의 언어를 사용합니다. 이 규칙을 공유하므로 같은 영역에서 컴포넌트마다 서로 다른 언어를 선택하는 일을 피할 수 있습니다.

```html
<html lang="ko">
  …
  <sf-tag closable text="보고서"></sf-tag>
  <!-- 한국어 언어 팩이 로드되면 삭제 버튼의 이름은 ‘보고서 제거’입니다. -->
</html>
```

`sf-tag`의 기본 유형은 `kind="checkbox"`입니다. `closable`을 지정하면 태그에 삭제 버튼이 생깁니다.

페이지의 특정 영역에만 다른 언어를 지정할 수도 있습니다.

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- 이 필드와 국가 이름은 영어로 표시됩니다. -->
</section>
```

## 문구를 찾는 순서

컴포넌트는 각 문구를 다음 순서로 찾아 처음 발견한 값을 사용합니다.

1. 컴포넌트 속성에 직접 지정한 레이블. 언어가 바뀌어도 입력한 그대로 표시합니다.
2. 프로젝트가 해당 언어에 [등록한 문구](#언어-등록과-명시적-선택).
3. 해당 언어의 Framework 언어 팩에 있는 문구. 영어는 컴포넌트에 내장되어 있습니다. [언어 파일 표준](/ko/guide/size-and-type/language-file/)
4. 지역 코드를 제외한 기본 언어에서 2~3단계를 반복합니다. 예를 들어 `pt-BR`의 기본 언어는 `pt`입니다.
5. 영어에서 2~3단계를 반복합니다.
6. 번역 누락을 알아볼 수 있도록 문구 키를 표시합니다.

프로젝트에 번역이 없어도 내장된 영어 문구가 있으면 해당 영어 문구가 표시됩니다.

## 언어 등록과 명시적 선택

Framework 코드를 수정하지 않고 프로젝트에서 컴포넌트에 필요한 번역을 추가할 수 있습니다.

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // 페이지 전체에 독일어를 적용합니다.
SF.language.use(null);   // 명시적 선택을 해제하고 다시 lang 속성을 따릅니다.
```

- `SF.language.register(component, code, words)`는 한 컴포넌트에, `registerAll(code, byComponent)`는 여러 컴포넌트에 문구를 추가합니다. 새 항목은 기존 항목과 병합됩니다. `words`에 `null`을 전달하면 해당 언어에서 그 컴포넌트에 등록한 문구를 삭제합니다. `show-more-text`, `pages-label`처럼 [언어 파일에 정의된 키](/ko/guide/size-and-type/language-file/#컴포넌트와-키)를 사용하세요.
- `SF.language.use(code)`는 새로고침하지 않고 언어를 바꿉니다. Smart 컴포넌트가 다시 렌더링되고 코어가 `<html>`의 `lang`을 갱신하므로 브라우저, 보조 기술, `:lang()` 스타일에도 적용됩니다. 첫 렌더링에는 원래 마크업이 사용됩니다. 선택한 지역 코드는 형식에도 영향을 줍니다. 예를 들어 `sf-input-date`는 `Intl`로 월과 요일 이름을 표시합니다. 브라우저의 로케일 데이터에 따라 `ar`에서 연도가 라틴 숫자로, `ar-EG`에서는 아랍 인도 숫자로 표시될 수 있습니다. 지역 없는 코드의 기본 지역은 `Intl`이 결정합니다(예: `en` → `en-US`). 컴포넌트에 직접 지정한 `locale`이 우선합니다.
- `SF.language.use(null)`은 명시적 선택을 해제하고 원래 문서의 `lang`을 복원합니다. 컴포넌트는 다시 자신에게 가장 가까운 `lang`을 따릅니다.
- `SF.language.current(node)`는 지역을 포함한 현재 언어(예: `ko-kr`)를 반환합니다. 인수를 생략하면 문서 언어를 반환합니다. `known(component)`는 프로젝트가 해당 컴포넌트에 문구를 등록한 언어를, `components()`는 문구를 등록한 컴포넌트를 나열합니다. `onChange(listener)`는 언어와 문구 변경을 구독하고 구독 해제 함수를 반환합니다.
- `SF.language.forget()`은 등록한 문구를 모두 삭제하고 명시적 언어 선택을 해제합니다.

프로젝트 요소에도 같은 규칙을 적용할 수 있습니다. `SF.pageLanguage(node)`는 지역을 제외한 언어를 반환합니다. `SF.pageText(dictionary, key, node, component?)`는 `{ en: { key: '…' }, ko: { key: '…' } }` 형태의 사전에서 문구를 찾습니다. 누락된 항목은 기본 언어, 영어, 키 순으로 대체합니다. `SF.language`에 등록한 문구의 경우 요소의 태그 이름으로 컴포넌트를 찾습니다. 네 번째 인수 `component`로 이름을 직접 지정할 수도 있습니다.

언어 전환기에서 `SF.language.use()`를 호출하면 문서의 `lang`도 바뀝니다. 쓰기 방향은 `dir`로 별도 지정하세요.

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // 문구, 표시 형식과 문서 언어
  document.documentElement.dir = direction;   // 쓰기 방향
}

switchLanguage('ar', 'rtl');
```

테마(`sf-theme`)와 달리 Framework는 언어 선택을 쿠키나 브라우저 저장소에 저장하지 않습니다. 선택을 유지하려면 프로젝트에서 저장하고 `core.js`가 실행되기 전에 복원하세요. 인라인 스크립트로 `<html>`에 `lang`과 `dir`을 설정하면 첫 화면부터 저장된 언어가 적용됩니다.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

선택할 때는 같은 형식으로 `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`를 호출합니다. 복원한 뒤 달력이나 숫자 표시에 지역별 형식이 필요하면 `SF.language.use()`를 호출하세요. API는 `core.js` 실행이 끝나는 즉시 사용할 수 있습니다.

속성에 지정한 문구는 [사전보다 우선합니다](#문구를-찾는-순서). 언어를 바꿀 때 작성자가 직접 지정한 `aria-label` 등의 속성도 함께 갱신하세요.

### 언어 전환기 예제

[언어 선택기](/ko/smart/navigation/language/)인 `sf-language`는 현재 언어 코드 버튼, 각 언어의 고유 이름과 URL, 미번역 페이지 표시, 선택 저장을 제공합니다. `SF.language.use()`를 호출하고 오른쪽에서 왼쪽으로 쓰는 언어에는 `dir`도 설정합니다. 다음 예제는 이 과정을 직접 구현합니다.

한국어, 영어, 아랍어를 번갈아 선택해 보세요. 예제는 페이지 이동과 태그의 아랍어 문구를 등록하고 아랍어를 선택하면 `dir="rtl"`을 적용합니다. 번역이 없는 항목은 영어로 대체됩니다. 마지막 줄에는 현재 언어와 태그 삭제 버튼의 접근 가능한 이름이 표시됩니다.

:::example {id="guide/language-switch" label="인터페이스 언어 바꾸기"}
:::

다음 동작을 확인하세요.

- **코어 API.** `SF.language`, `SF.pageLanguage`, `SF.pageText`는 Smart 요소가 없는 페이지에서도 `core.js` 실행 직후 사용할 수 있습니다. 첫 렌더링 뒤에 문구를 등록해도 컴포넌트가 갱신됩니다. [로더 이벤트](/ko/guide/connection/loader/#로더-이벤트)
- **Smart 요소의 갱신.** `SF.smart.SfBaseElement`를 상속한 프로젝트 컴포넌트도 언어 변경에 반응합니다. 기반 클래스가 `SF.language.onChange`를 구독합니다.
- **lang 변경 감지.** `use()`는 `<html>` 속성을 바꿉니다. 문서나 영역의 `lang`을 바꾸면 해당 컴포넌트가 새로고침 없이 다시 렌더링됩니다. 영역 자체의 언어가 우선합니다.
- **쓰기 방향 설정.** [쓰기 방향](/ko/guide/size-and-type/directions/#줄의-시작과-끝)은 별도로 설정합니다.
- **속성 이름과 문구 키.** `sf-tag`의 삭제 버튼은 `close-label` 속성을 읽지만 사전에서는 기본 문구에 `remove`, 태그 이름을 포함하는 문구에 `remove-named`를 사용합니다. 등록한 키가 틀리면 [기본 검색 순서](#문구를-찾는-순서)가 적용됩니다.

**컴포넌트별 문구 키.** 태그 이름 아래에 문구를 등록합니다. [클래스 기반 대화 상자](/ko/components/overlays-media/modal/)도 `<sf-modal>`과 같은 `sf-modal` 사전을 사용하므로 한 번 등록하면 양쪽에 적용됩니다.

| 컴포넌트 | 키 | 내장 영어 문구 | 한국어 팩 문구 |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | 알림 닫기 |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | 이동 경로 |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | 숨긴 경로 표시 |
| `sf-drawer` | `close-label` | Close drawer | 패널 닫기 |
| `sf-drawer` | `handle-label` | Resize the panel | 패널 크기 조절 |
| `sf-drawer` | `back-label` | Back | 뒤로 |
| `sf-file-preview` | `aria-label` | File | 파일 |
| `sf-file-preview` | `error-text` | Not uploaded | 업로드 실패 |
| `sf-file-preview` | `retry-text` | Retry | 다시 시도 |
| `sf-file-preview` | `delete-text` | Delete | 삭제 |
| `sf-file-preview` | `viewer-previous` | Previous file | 이전 파일 |
| `sf-file-preview` | `viewer-next` | Next file | 다음 파일 |
| `sf-modal` | `close` | Close | 닫기 |
| `sf-modal` | `loading` | Loading… | 불러오는 중… |
| `sf-modal` | `minimize` | Minimize | 최소화 |
| `sf-modal` | `title` | Dialog | 대화 상자 |
| `sf-pagination` | `aria-label` | Result pages | 결과 페이지 |
| `sf-pagination` | `next-label` | Next page | 다음 페이지 |
| `sf-pagination` | `pages-label` | Pages: | 페이지: |
| `sf-pagination` | `previous-label` | Previous page | 이전 페이지 |
| `sf-pagination` | `show-more-text` | Show more | 더 보기 |
| `sf-pagination` | `total-label` | Total: | 전체: |
| `sf-spinner` | `label` | Loading… | 불러오는 중… |
| `sf-tag` | `remove` | Remove | 제거 |
| `sf-toast` | `close-label` | Close message | 메시지 닫기 |

표는 일부 문구만 보여 줍니다. 전체 키는 컴포넌트의 영어 파일 `lang/en.json`에서 `runtime` 항목을 확인하세요. [컴포넌트와 키](/ko/guide/size-and-type/language-file/#컴포넌트와-키)

다음은 태그와 페이지 이동에 아랍어 문구를 추가하는 예입니다.

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة', 'remove-named': 'إزالة {label}' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## 프로젝트에서 번역할 내용

Framework는 컴포넌트가 자체적으로 제공하는 문구를 번역합니다. 다음은 프로젝트에서 처리하세요.

- 레코드 이름, 섹션 제목, 선택 항목 등 프로젝트 데이터
- 애플리케이션에서 전달하는 숫자와 날짜의 표시 형식. 값을 직접 표시하는 컴포넌트에는 자체 규칙이 있습니다. 예를 들어 `sf-input-date`는 날짜에 `format` 마스크(예: `DD.MM.YYYY`)와 라틴 숫자를 사용하고, 월과 요일 이름은 페이지 언어에 따라 `Intl`에서 가져옵니다.
- 프로젝트 문구에서 수량에 따른 복수형 처리

## 새 컴포넌트의 규칙

- 자체 문구는 `pageText`로 읽고 영어 기본 문구를 사전의 `en` 항목에 넣습니다.
- 직접 지정한 레이블이 우선하도록 `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`처럼 읽습니다. 속성 기본값을 `'Remove'`로 두면 속성 생략과 명시적으로 지정한 영어 레이블을 구분할 수 없습니다. 이런 속성은 빈 문자열을 기본값으로 사용하세요.
- 브라우저의 언어 설정을 읽어 결정하지 않습니다. 페이지에 언어 지정이 없으면 영어를 사용합니다.
- 컴포넌트 안의 날짜와 숫자 형식에도 같은 언어 선택 규칙을 적용합니다. 지역(예: `ko-KR`)과 `SF.language.use()`로 지정한 언어를 함께 반영합니다.

## 관련 문서

- [텍스트 방향](/ko/guide/size-and-type/directions/) — 쓰기 방향에 따른 배치
- [언어 파일 표준](/ko/guide/size-and-type/language-file/) — 프로젝트 언어 파일의 구조
- [Smart 컴포넌트](/ko/smart/) — 각 컴포넌트의 언어 처리
