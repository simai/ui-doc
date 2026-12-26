---
title: "언어 선택"
description: "현재 언어 코드를 표시하는 버튼으로 사이트 언어를 선택합니다. 언어가 8개 이상이면 메뉴에 검색창이 나타납니다."
---

# 언어 선택

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

헤더에서는 아이콘과 현재 언어 코드가 있는 버튼(예: ‘KO ▾’)으로 언어 메뉴를 엽니다. 언어가 8개 이상이면 검색창이 나타납니다. 설정 페이지에서는 모든 언어를 한 줄에 표시하거나 폼 필드로 배치할 수 있습니다. 사이트 헤더와 프로필 설정에 적합합니다.

## 예제

:::example {id="smart-components/language/overview" label="언어의 수" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

BCP 47 언어 코드를 공백이나 쉼표로 구분해 전달합니다.

```html
<sf-language languages="ru en"></sf-language>
```

‘한국어’, ‘English’, ‘Deutsch’, ‘العربية’처럼 각 언어의 자체 이름을 표시합니다. 메뉴에는 ‘Deutsch 독일어’처럼 페이지 언어로 된 이름도 함께 표시하되 두 이름이 같으면 하나만 표시합니다. 주요 언어 이름은 컴포넌트가 제공하고 나머지는 브라우저가 제공합니다. 직접 정한 이름을 쓰려면 `items` 목록을 속성이나 JSON 블록으로 전달하세요. 그러면 `languages`는 읽지 않습니다.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| 필드 | | 값 |
|:---|:---|:---|
| `code` | 필수 | BCP 47 언어 코드 |
| `label` | | 브라우저가 제공하는 이름 대신. |
| `short` | | `labels="code"`에서 대문자 코드 대신 사용할 짧은 레이블입니다. |
| `href` | | 이 언어의 웹사이트 주소입니다. |
| `missing` | | `true`은 이 페이지에 해당 언어 번역이 없다는 뜻입니다. [번역 없는 언어](#번역-없는-언어)를 참조하세요. |

`value`을 생략하면 목록에서 `<html lang>`의 언어를 찾습니다. 정확한 코드, 같은 기본 언어 순으로 찾고 없으면 첫 항목을 선택합니다.

버튼은 `translate` 아이콘을 사용하는 [버튼](/ko/smart/actions/buttons/), 메뉴는 검색 가능한 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/), 가로 전환기는 [세그먼트 컨트롤](/ko/smart/actions/segmented/)로 구성합니다. 국기는 국가를 나타내므로 언어 표시에는 사용하지 않습니다.

## 변형

### 모양

`mode` • 기본값 `auto` • [참조 문서](#속성)

`mode="auto"`(기본값)은 언어 수에 관계없이 같은 형태의 버튼을 사용합니다.

- 언어가 하나면 아무것도 표시하지 않습니다.
- 두 개 이상이면 아이콘과 현재 언어 코드, 화살표가 있는 ‘KO ▾’ 버튼이 나타납니다. 버튼 너비는 선택한 언어에 따라 바뀌지 않습니다. 설정 패널 너비의 메뉴가 열리며 선택된 행에 은은한 배경을 표시합니다.
- 8개 이상(`search-from`)이면 같은 메뉴에 검색 필드가 추가됩니다. 언어 자체 이름, 페이지 언어로 된 이름, 코드로 검색할 수 있습니다. 예를 들어 ‘독일’, ‘Deutsch’, ‘de’로 독일어를 찾습니다. 휴대전화에서는 아래에서 패널이 열리고 검색창이 위에 있지만 키보드를 자동으로 열지 않습니다.

`mode="inline"`은 모든 언어를 보여 주는 설정 페이지용 가로 전환기입니다. 방향키는 포커스를 옮기고 `Enter` 또는 스페이스바가 선택합니다. `mode="field"`은 위쪽 레이블이 있는 폼 필드입니다([폼 필드](#폼-필드) 참조). `mode="menu"`와 `"search"`은 검색 없는 메뉴 또는 검색 있는 메뉴로 고정합니다. 실제 배치는 `look` 속성 및 호스트의 `data-look` 속성에서 확인합니다.

:::example {id="smart-components/language/looks" label="메뉴, 검색 기능과 진행 표시줄" preview=inline}
:::

### 메뉴 버튼

`trigger` • 기본값 `code` • [참조 문서](#속성)

메뉴(`mode="auto"`, `"menu"`, `"search"`)를 여는 버튼은 세 가지 모양이지만 열리는 메뉴는 같습니다.

- `code`(기본값)은 번역 아이콘, 현재 코드와 화살표(예: ‘文A KO ▾’)를 표시해 현재 언어를 바로 알 수 있습니다.
- `icon`은 번역 아이콘 ‘文A’만 있는 가장 좁은 정사각형 버튼입니다. 툴팁은 ‘언어: 한국어’처럼 현재 언어를 알려 줍니다. 섹션을 위한 공간이 부족한 헤더에 적합합니다.
- `name`은 아이콘과 언어 자체 이름(‘한국어’)을 텍스트 너비의 링크로 표시합니다. 푸터처럼 언어 이름을 직접 읽는 위치에 적합합니다.

:::example {id="smart-components/language/triggers" label="코드, 아이콘, 그리고 이름" preview=sandbox log="change" log_console=true log_open=false}
:::

### 대역 코드

`labels` • 기본값 `name` • [참조 문서](#속성)

가로 배치(`mode="inline"`)에서 `labels="code"`는 KO · EN · DE처럼 코드를 표시합니다. 각 세그먼트의 접근 가능한 이름은 전체 언어 이름입니다. `items`의 `short`에 짧은 레이블을 지정할 수 있습니다. 기본 버튼은 코드를, 메뉴는 이름을 표시합니다.

:::example {id="smart-components/language/compact" label="대각선상의 이름과 코드" preview=inline}
:::

### 크기

`size`은 공통 크기 단계 `1/3`, `1/2`, `1`(기본), `2`, `3` 중 하나입니다. 버튼과 가로 전환기는 같은 크기의 [버튼](/ko/smart/actions/buttons/)와 높이가 같습니다. 메뉴 행은 `1/2`까지 낮은 단계, `1`부터 높은 단계를 사용합니다. 사이트 헤더에서는 인접한 테마 전환기와 같은 높이인 `1/2`을 사용하세요.

:::example {id="smart-components/language/sizes" label="계단이 1/3 까지 3" preview=inline}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 언어 전환기가 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/language/density" label="기본과 조밀" preview=inline}
:::

## 상태

### 번역 없는 언어

`missing`, `home` • [참조 문서](#속성)

해당 페이지 번역이 없어도 언어는 메뉴에 남습니다. 이름 아래에 ‘번역 없음 — 홈으로 이동’이라고 표시합니다. 선택하면 `{code}`가 들어간 `home` 템플릿에 따라 해당 언어의 사이트 홈으로 이동합니다. 예제에서는 독일어와 프랑스어 번역이 없습니다.

:::example {id="smart-components/language/missing" label="독일어와 프랑스어 (번역 없음)" preview=sandbox log="change" log_console=true log_open=false}
:::

### 사용 불가

`disabled`은 전환기나 메뉴 버튼을 비활성화합니다. 현재 언어는 보이지만 바꿀 수 없으며 폼 필드로 제출되지 않습니다.

:::example {id="smart-components/language/state-disabled" label="사용 불가" preview=inline}
:::

## 동작

### 선택이 어떤 영향을 미치나요?

선택하면 변경 전에 취소 가능한 `change` 이벤트를 보내며 `{value, previous, href, dir, reason}`를 포함합니다. `reason`은 사용자가 선택하면 `press`, `select()` 호출이면 `api`입니다. 이벤트가 취소되면 기존 언어로 돌아갑니다. 취소되지 않으면 다음과 같이 처리합니다.

1. `value`이 선택한 코드가 되며 `remember`가 있으면 아래 설명대로 저장합니다.
2. `href` 주소가 있는 언어는 해당 페이지로 이동합니다(`location.assign(href)`).
3. 주소가 없고 `apply="page"`(기본값)이면 페이지에 적용합니다. `SF.language.use(code)`가 컴포넌트 문구를 바꾸고 `<html>`에 `lang`을 설정합니다. `<html>`의 `dir`은 오른쪽에서 왼쪽으로 쓰는 언어에서 `rtl`, 나머지는 `ltr`이 됩니다.

`apply="none"`은 값만 바꿉니다. 서버가 언어를 적용하는 설정 폼에 적합합니다.

예제에서는 문서 전체 대신 예제 프레임에 언어를 적용합니다. 아래 페이지 탐색기가 선택한 언어로 동작하는지 확인하세요.

:::example {id="smart-components/language/apply" label="언어" preview=sandbox log="change" log_console=true log_open=false}
:::

### 각 언어에 대한 주소

`/ru/` 및 `/en/`처럼 언어별 URL이 있는 사이트에서는 각 언어에 주소를 지정합니다. `href`은 `{code}`를 포함한 템플릿입니다. `items`의 `href`가 템플릿보다 우선합니다.

```html
<sf-language languages="ru en" href="/{code}/"></sf-language>
```

Docara처럼 경로의 나머지 부분을 유지하거나(`/ru/docs/install/` → `/en/docs/install/`) 자체 라우터를 사용하는 사이트는 `change`을 취소하고 직접 이동합니다.

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="주소 템플릿" preview=sandbox log="change" log_console=true log_open=false}
:::

### 기억하기

`remember="site"`은 `SF.Preferences`의 `sf-language/site` 키에 선택한 코드를 사용자 설정으로 저장합니다. 브라우저는 `localStorage`에 `sf-pref:sf-language/site` 이름으로 보관합니다(JSON, `"en"`). 사용자 설정을 관리하는 호스트(`SF.Preferences.useHost`)에도 전달됩니다.

한 언어로 표시됐다가 다른 언어로 바뀌는 현상을 막으려면 사이트가 첫 렌더링 전에 저장된 언어를 복원해야 합니다. `<head>` 시작 부분에서 코어보다 먼저 이 스크립트를 실행하세요.

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

컴포넌트는 `<html lang>`을 읽어 해당 언어를 선택 상태로 표시합니다. 언어별 URL을 쓰는 사이트는 서버에서 리디렉션합니다.

### 폼 필드

`mode="field"`, `name`, `label` • [참조 문서](#속성)

설정 폼에서는 `mode="field"`로 다른 필드처럼 레이블을 위에 둔 드롭다운을 표시합니다.

:::example {id="smart-components/language/field" label="인터페이스 언어의 형태" preview=sandbox log="change" log_console=true log_open=false}
:::

### 폼 안에서 사용

`name`을 지정하면 선택한 코드를 폼으로 제출합니다. 폼을 재설정하면 원래 값으로 돌아가며 비활성 상태에서는 제출되지 않습니다. 별도 언어 필드가 필요하지 않습니다.

:::example {id="smart-components/language/form" label="폼 안에서 사용" preview=sandbox log="change" log_console=true log_open=false}
:::

### 스크립트에서

`select({value})`은 클릭과 같이 `reason: "api"`를 보내 언어를 선택하고 `{outcome: 'applied', value}` 또는 `{outcome: 'refused', reason}`를 반환합니다. `unknown`는 언어 없음, `unchanged`은 이미 선택됨, `disabled`은 비활성, `prevented`은 `change` 취소를 나타냅니다. `toggleMenu()`은 `menu` 및 `search` 모드에서 메뉴를 열고 닫습니다.

:::example {id="smart-components/language/api" label="스크립트에서" preview=sandbox log="change" log_console=true log_open=false}
:::

## 적용

### 사이트 상단에

`size="1/2"`을 사용하면 [사이트의 캡션](/ko/smart/composite/site-header/)의 `tools` 슬롯에서 같은 높이의 테마 전환기 옆에 놓입니다.

```html
<sf-header-site>
  <sf-language slot="tools" languages="ru en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### 설정 메뉴

헤더가 좁으면 테마와 글자 크기 옆의 설정 메뉴 행에 언어를 배치합니다. `look="drill"` 모양의 [설정](/ko/smart/navigation/settings/)이 ‘언어’ 아래에 현재 언어를 표시하며 누르면 그 자리에서 목록이 열립니다. 선택하면 `id: "language"`를 담은 `sf-settings-changed`이 발생하고 사이트가 해당 언어 페이지를 엽니다. `sf-language` 메뉴처럼 각 언어는 자체 이름을 사용합니다.

:::example {id="smart-components/language/settings-menu" label="설정 메뉴의 언어" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### 지하실

푸터에서는 언어가 다른 링크 옆에 놓입니다. `trigger="name"`은 현재 언어 이름을 그 자리의 색과 크기를 따르는 링크로 표시하므로, 작은 푸터 글자가 링크 크기도 정합니다. 열리는 메뉴는 헤더 버튼과 같습니다.

:::example {id="smart-components/language/footer" label="지하실의 언어" preview=sandbox log="change" log_console=true log_open=false}
:::

### 오른쪽에서 왼쪽으로 글이 쓰인 언어

아랍어, 히브리어, 페르시아어, 우르두어 등 오른쪽에서 왼쪽으로 쓰는 언어에는 `dir="rtl"`이 적용됩니다. 배치가 반전되고 시작 가장자리가 오른쪽이 됩니다. `change`의 `detail.dir`로 방향을 미리 알 수 있으므로 자체 탐색을 처리하는 사이트가 전달할 수 있습니다.

:::example {id="smart-components/language/rtl" label="아랍어" preview=sandbox log="change" log_console=true log_open=false}
:::

## 접근성

- 버튼의 접근 가능한 이름은 ‘언어: 한국어’처럼 레이블과 현재 언어의 자체 이름으로 구성합니다. 버튼에 보이는 코드는 포함하지 않습니다. 메뉴를 여는 버튼인지와 열림 상태도 알립니다.
- 가로 전환기는 `label`에서 이름을 가져오는 라디오 그룹입니다(한국어 ‘언어’, 영어 ‘Language’). 각 라디오 버튼에는 자체 언어의 `lang`가 있어 화면 낭독기가 ‘Deutsch’를 독일어로 읽습니다. `Tab`은 선택된 언어에 포커스를 주고 방향키, `Home`, `End`는 포커스를 이동합니다. `Enter` 또는 스페이스바로 선택합니다.
- 메뉴 이름은 `label`이며 각 행은 자체 언어로 표시하는 라디오 메뉴 항목입니다. 방향키로 이동하고 글자로 해당 언어에 건너뛰며 `Enter`로 선택합니다. `Escape`으로 닫으면 버튼으로 포커스가 돌아갑니다. 검색창이 있으면 열 때 입력란에 포커스를 주며 아래쪽 화살표로 행에 이동합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `languages` | 문자열 | 비어 있음 | — | 언어: 공백이나 쉼표로 구분한 BCP 47 코드(‘ru en de ar’, ‘pt-BR’). 각 언어는 자기 언어와 영어로 이름을 표시합니다. 지원하는 56개 언어의 이름은 컴포넌트에 포함되어 있고(`data/names.json`, CLDR), 그 밖의 언어는 브라우저가 이름을 정합니다(`Intl.DisplayNames`). `published`를 지정하면 이 속성을 대신하고, `items`를 지정하면 두 속성을 모두 대신합니다. |
| `published` | 문자열 | 비어 있음 | — | 사이트에 게시된 언어 코드(‘en ru ar’, 각각 SIMAI 언어 등록부의 로캘, slug 또는 별칭): 현지화 표준(1.10.0) §6의 전환기입니다. 목록은 등록부(`SF.locales`, 코어)에서 가져옵니다. 게시된 언어를 등록부 순서대로, 각각 등록부에 있는 자기 언어 이름으로 표시하며, 등록부의 slug를 주소 세그먼트로(zh-Hans는 zh-hans), 등록부의 쓰기 방향을 사용합니다. 등록부에 없는 코드는 건너뜁니다(소유자 결정 C278). `languages`를 대신하며, `items`를 지정하면 두 속성을 모두 대신합니다. 등록부를 게시하지 않는 코어에서는 코드를 `languages`처럼 읽습니다. |
| `href` | 문자열 | 비어 있음 | — | 각 언어의 사이트 주소 템플릿: `{code}`는 BCP 47 언어 코드, `{slug}`는 그 주소 세그먼트(등록부의 slug, `zh-hans`, 없으면 소문자 코드), `{path}`는 이 페이지 경로의 나머지입니다. ‘/{code}/’는 /ru/와 /en/이 됩니다. ‘/{slug}/{path}’는 현지화 표준(1.10.0) §6의 규칙입니다. /ru/framework/button/?tab=api#props에서 영어 행은 /en/framework/button/?tab=api#props로 이동합니다. 언어 세그먼트만 바뀌고 경로의 나머지, 쿼리, 앵커는 유지됩니다(페이지 경로가 언어로 시작하지 않으면 아무것도 유지하지 않음). 자체 `href`가 있는 언어는 그 값을 유지합니다. 주소가 있는 언어는 페이지에 적용하지 않고 그 주소로 이동하며, 메뉴 행은 실제 링크입니다. 이 `href`, `hreflang`을 가진 앵커이며 현재 페이지 언어에는 `aria-current="page"`가 붙습니다. |
| `missing` | 문자열 | 비어 있음 | — | 현재 페이지 번역이 없는 언어 코드입니다(예: de fr). 해당 언어는 목록에 남고 ‘번역 없음 — 홈으로 이동’이 표시됩니다. 선택하면 해당 언어의 홈을 엽니다. |
| `home` | 문자열 | 비어 있음 | — | 각 언어의 사이트 홈 주소를 `{code}` 또는 `{slug}`가 있는 템플릿(‘/{slug}/’)으로 지정합니다. `missing`에 있는 언어가 이동할 곳입니다. 생략하면 없는 언어는 자신의 `href`로 이동합니다. |
| `mode` | 문자열 | `auto` | `auto`, `inline`, `menu`, `search`, `field` | 모드입니다. auto는 언어 두 개부터 코드 버튼과 메뉴(menu)를 표시하고, 여덟 개부터 검색 있는 메뉴(search)를 표시합니다. 휴대전화의 검색 메뉴는 하단 패널입니다. inline은 모든 언어가 보이는 세그먼트 전환기이며 방향키로 이동하고 Enter나 스페이스바로 선택합니다. field는 상단 레이블이 있는 폼 필드(sf-dropdown)입니다. menu와 search로 특정 모드를 고정할 수 있습니다. 모든 모드에서 언어가 하나면 표시하지 않습니다. |
| `inline-max` | 정수 | `1` | 1부터 | auto에서 세그먼트 전환기를 표시할 최대 언어 수입니다. 기본값 1이면 두 언어부터 메뉴를 표시하므로 자동 세그먼트는 나타나지 않습니다. 설정 페이지에서 전환기를 표시하려면 mode=’inline’을 지정하세요. |
| `search-from` | 정수 | `8` | 2 | `auto` 모드에서 검색 필드를 표시할 최소 언어 수입니다. |
| `labels` | 문자열 | `name` | `name`, `code` | 세그먼트 레이블입니다. name은 언어 자체 이름(한국어 · English), code는 코드(KO · EN)를 표시합니다. 코드로 보여도 접근 가능한 이름은 전체 언어 이름입니다. 메뉴나 버튼에는 영향을 주지 않습니다. 기존 compact 플래그는 2027-01-01까지 labels=’code’로 처리합니다. 밀도를 지정하려면 SF.deprecations을 사용하세요. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 버튼과 세그먼트 전환기의 크기 단계입니다. 메뉴 행 높이는 1/2 이하 32px, 1 이상 40px입니다. sf-header-site 도구 슬롯에는 1/2가 적합합니다. |
| `trigger` | 문자열 | `code` | `code`, `icon`, `name` | `menu` 및 `search` 모드의 버튼 모양입니다. `code`(기본값)은 번역 아이콘, 현재 코드, 화살표(文A KO ▾)입니다. `icon`는 번역 아이콘만 있는 `ghost` 모양의 정사각형 버튼이며 ‘언어: 한국어’ 이름을 툴팁으로 표시합니다. `name`은 아이콘과 자체 언어 이름을 링크처럼 표시합니다. 주변 색상과 크기를 따르고 배경은 없으며 호버, 누름, 키보드 포커스, 메뉴가 열린 동안 이름에 밑줄을 표시하고 링크 포커스 링을 사용합니다. 보이는 이름이 있어 툴팁은 없지만 접근 가능한 이름은 그대로입니다. 메뉴는 모두 같습니다. 코어는 코드 로딩 전에 `--sf-language--trigger`로 코드 너비, 아이콘 정사각형, 이름 한 줄의 자리를 예약합니다. |
| `shrink` | 문자열 | `none` | `none`, `code` | 패널이 공간을 요청했을 때 코드 버튼을 줄이는 방식입니다(sf-button의 shrink와 같은 규약, C370). code이면 번역 아이콘 없이 코드와 화살표(KO ▾)만 표시해 한 줄 높이만큼 폭을 줄입니다. 이름과 툴팁은 유지합니다. none이면 줄이지 않습니다. sf-header-site에서 collapse auto 또는 collapse 단계와 fit을 사용하면 탐색을 줄이기 전에 data-shrunk로 먼저 요청합니다(C372). 아이콘형, 이름형, inline 및 field는 줄어들지 않습니다. |
| `apply` | 문자열 | `page` | `page`, `none` | URL 없는 언어를 선택한 뒤 `change` 이후의 처리입니다. `page`는 페이지에 적용합니다(`SF.language.use(code)`, `<html>`의 `lang`와 `dir`). `none`은 값만 변경하며 서버에서 언어를 적용하는 설정 폼용입니다. |
| `remember` | 문자열 | 비어 있음 | — | 언어 선택을 저장할 이름입니다. 사용자 설정에 코드가 기록됩니다(`SF.Preferences` 키 `sf-language/<name>`, 브라우저에서는 `localStorage` `sf-pref:sf-language/<name>`). 사용자 설정을 보관하는 애플리케이션에도 전달됩니다. 사이트가 첫 렌더링 전 언어를 복원해야 하며 컴포넌트는 `<html lang>`의 언어를 표시합니다. |
| `label` | 문자열 | — | — | 그룹과 메뉴의 접근 가능한 이름입니다. 버튼에는 ‘언어: 한국어’처럼 이 이름에 현재 언어의 자체 이름을 덧붙입니다. 코드 자체가 접근 가능한 이름은 아닙니다. 기본값은 페이지 언어의 ‘언어’(영어: Language)입니다. |
| `name` | 문자열 | 비어 있음 | — | 선택한 언어 코드를 제출할 폼 필드 이름입니다. 폼을 재설정하면 초기값으로 돌아가고 비활성화된 필드는 제출하지 않습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 스위치나 버튼을 끄다. |
| `value` | 문자열 | 비어 있음 | — | 선택한 언어 코드입니다. 생략하면 `<html lang>`의 언어를 정확한 코드 또는 같은 기본 언어 순으로 찾고 없으면 첫 항목을 표시합니다. |
| `items` | 목록 | `[]` | — | 언어별 `{code, label?, short?, href?, missing?}` 목록입니다. `label`는 기본 표시 이름, `short`은 버튼 및 `labels="code"`에 표시할 코드, `href`는 언어별 URL입니다. `missing`에는 번역이 없는 언어에 대해 `true`를 지정합니다(`missing`와 같음). 속성이나 서버가 출력한 JSON 블록으로 전달합니다. 여기에 한 언어라도 있으면 `languages` 목록은 사용하지 않습니다. |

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
| `select(args: object\|string)` | 객체 | 클릭과 같이 코드로 선택하며 `reason: api`를 담아 `change`을 보냅니다. 거부 이유 중 `{reason: unknown}`은 목록에 없는 언어, `{reason: unchanged}`는 이미 선택됨, `{reason: disabled}`는 비활성, `{reason: prevented}`은 페이지가 `change`을 취소했음을 뜻합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | 언어가 선택되었습니다. 변경이 적용되기 전에 보내는 요청입니다. 취소하면 아무것도 바뀌지 않습니다(전환기가 되돌아감). 자체 라우터나 경로를 보존하는 Docara 페이지처럼 직접 이동하는 사이트는 이를 취소하고 이동합니다. 취소하지 않으면 값이 코드가 되고 `remember`가 이를 저장하며, 요소는 `href`로 이동하거나(새 탭에서 연 메뉴 링크 행은 change를 보내지 않음) `apply page`이면 페이지에 언어를 적용합니다. 연결할 이벤트 이름입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-language>`, 계약 `smart.language` 버전 `1.10.4` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 접근 가능한 이름이 지정된 전환기 그룹입니다. inline에서는 Tab으로 현재 항목에 진입하고 방향키와 Home/End로 포커스만 이동한 뒤 Enter나 스페이스바로 선택합니다. 메뉴에서는 Tab으로 버튼에 진입해 Enter 또는 스페이스바로 열고 방향키·글자로 이동해 Enter로 선택합니다. Escape로 닫으면 버튼으로 돌아갑니다. 열 때 선택 항목이 보이며 검색 없는 메뉴에서는 해당 행에, 검색 있는 메뉴에서는 검색창에 포커스가 갑니다. 아래쪽 화살표로 검색창에서 행으로 이동합니다. 휴대전화의 하단 패널(search-from 이상)에서는 키보드가 열리지 않도록 선택된 행에 포커스를 줍니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## 함께 보기

- [사이트 헤더](/ko/smart/composite/site-header/) — 사이트의 언어 전환기 배치
- [세그먼트 컨트롤](/ko/smart/actions/segmented/) — 두세 언어용 가로 배치를 구성하는 전환기
- [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) — `menu` 및 `search` 모드의 메뉴
- 레시피: [사이트 헤더](/ko/recipes/navigate/site-header/)
