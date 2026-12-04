---
title: "이전·다음 페이지 이동"
description: "문서 아래의 카드, 게시물 하단 행, 마법사의 단계, 강의 차시 또는 레코드 위치 표시기를 통해 앞뒤 항목으로 이동합니다."
---

# 이전·다음 페이지 이동

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

문서의 이전·다음 페이지, 블로그 글, 상품, 관리자 레코드처럼 내용상 인접한 항목으로 이동합니다. 번호로 목록 페이지를 이동할 때는 [페이지네이션](/ko/smart/navigation/pagination/), 프로세스 단계를 표시할 때는 [단계](/ko/smart/navigation/steps/), 한 페이지 안의 섹션에는 [목차](/ko/smart/navigation/contents/)을 사용하세요.

## 예제

:::example {id="smart-components/pager/overview" label="페이지 아래의 카드 두 개" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

이 페이지의 예제 카드는 문서 페이지를 가리킵니다. 예제는 페이지를 벗어나지 않도록 이동을 취소하고 로그에 `sf-pager-navigate` 요청을 표시합니다.

## 마크업

두 가지 방식 중 하나로 입력을 전달합니다.

- **이전·다음 대상** — `prev-href`, `prev-title`, `next-href`, `next-title`(`cards` 및 `row` 보기). 서버가 일반 링크로 출력하므로 스크립트 없이도 이동할 수 있습니다.
- **목록과 현재 위치** — `items`에 `{id, title, href?}` 목록을 전달하고 `current`에는 0부터 시작하는 위치를 지정합니다(`counter` 보기). `cards`와 `row`도 양쪽 속성이 없으면 목록에서 앞뒤 항목을 가져옵니다.

```html
<sf-pager prev-href="/docs/install/" prev-title="연결"
  next-href="/docs/fields/" next-title="입력 필드"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "요청 № 1040"}, {"id": "1041", "title": "요청 № 1041"},
               {"id": "1042", "title": "요청 № 1042"}, {"id": "1043", "title": "요청 № 1043"}]}
  </script>
</sf-pager>
```

목록은 HTML 속성에 넣지 않습니다. 두 번째 태그처럼 `items`을 프로퍼티 또는 요소 안의 JSON 데이터 블록으로 전달하세요.

컴포넌트는 링크, 버튼, 위치를 표시하고 키보드 입력을 처리하며 이동하기 전에 허용 여부를 요청합니다. 다음 목록 페이지를 불러오거나 레코드를 여는 동작은 페이지가 처리합니다.

## 변형

`appearance`로 보기를 선택합니다. ‘이전’, ‘다음’과 위치 문구는 페이지 언어를 따릅니다.

### 카드

`appearance` • 기본값 `cards` • [참조 문서](#속성)

기본 `appearance="cards"`는 문서 아래에 ‘‹ 이전 / 제목’과 ‘다음 › / 제목’ 카드를 표시합니다. 비어 있는 쪽도 자리를 유지하여 첫 페이지의 다음 카드는 둘째 열에 남습니다.

:::example {id="smart-components/pager/first-page" label="카드"}
:::

### 행

`appearance` • 기본값 `cards` • [참조 문서](#속성)

`appearance="row"`는 블로그 글, 뉴스 또는 상품 아래에 이전·다음 제목을 양 끝에 최대 두 줄씩 표시합니다. 휴대전화에서는 세로로 배치합니다. 방향은 스크린 리더에서만 읽습니다.

:::example {id="smart-components/pager/row" label="행"}
:::

### 카운터

`appearance`, `total`, `has-next`, `list-href`, `keys` • [참조 문서](#속성)

`appearance="counter"`는 레코드 상세에서 ‘‹ 240개 중 3번째 ›’ 형식을 표시합니다. 사용자는 목록으로 돌아가지 않고 하나씩 옆의 요청을 열 수 있습니다.

- **전체 목록의 위치.** `total`은 전체 레코드 수, `current`는 열린 레코드의 전체 목록 내 위치입니다. `items`에는 이미 불러온 항목만 들어 있습니다. 불러온 범위 끝에 도달해도 이동을 요청합니다. `sf-pager-navigate`에는 다음 레코드의 `index`가 들어오고 `id`은 비어 있습니다. 페이지가 다음 목록 페이지를 불러와 `items`에 덧붙입니다.
- **전체 수를 모를 때.** `total`이 없으면 ‘여러 항목 중 3번째’처럼 표시하고 `has-next`가 다음 항목이 있다고 알리는 동안 ‘다음’이 활성화됩니다.
- **키보드.** `keys`을 설정하면 입력 필드에 포커스가 없는 동안 페이지에서 `←`, `→` 방향키와 `[`, `]`로 이동합니다.
- **목록으로.** `list-href`는 레코드를 열었던 목록의 필터 및 페이지가 반영된 주소입니다. 화살표 앞에 ‘목록으로’ 보조 아이콘 링크를 표시합니다.

예제에는 요청 240개가 있고 첫 페이지의 20개만 불러왔습니다. 요청 1060번까지 이동하면 두 번째 목록 페이지를 불러옵니다.

:::example {id="smart-components/pager/counter" label="카운터" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 기본 `1` 또는 `1/2` 크기 단계입니다. 버튼 크기와 함께 카드의 텍스트, 이미지, 여백도 조정됩니다.

:::example {id="smart-components/pager/sizes" label="두 가지 크기"}
:::

## 동작

### 카드와 페이지 번호

인접 페이지 탐색은 내용상 앞뒤 페이지 또는 다음 레코드로 이동합니다. 긴 목록에서 페이지 번호와 페이지당 항목 수를 선택할 때는 [페이지 번호 탐색](/ko/smart/navigation/pagination/), 프로세스 단계에는 [단계](/ko/smart/navigation/steps/)를 사용하세요. 이미지의 위치와 점 표시는 [갤러리](/ko/smart/content/gallery/) 및 [캐러셀](/ko/smart/content/slider/)에서 제공합니다.

### 이동 허용

사용자가 링크를 포함해 이동을 시도할 때마다 취소 가능한 `sf-pager-navigate` 요청이 `{direction, index, id, href}`과 함께 발생합니다. `direction`은 `prev`, `next` 또는 `go-to`입니다. `index`은 목록의 대상 위치이며 `prev-href` 또는 `next-href`에서 가져온 쪽은 `null`입니다. `preventDefault()`로 현재 레코드에 머무르거나(예: 저장하지 않은 변경 사항이 있는 경우) 페이지가 직접 이동을 처리할 수 있습니다.

:::example {id="smart-components/pager/validation" label="허용"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

`counter` 보기에서 `href`이 있는 항목은 요청이 허용된 뒤 열립니다.

### 이동 후 이벤트

`sf-pager-change`은 사용자가 `items` 안에서 이동한 사실을 `{previous, current, complete, item}`과 함께 알립니다. 링크 이동은 브라우저가 처리하므로 `sf-pager-change` 이벤트가 없습니다. 메서드 호출이나 외부에서 값을 지정해도 이 이벤트는 발생하지 않습니다.

### 액션

`prev()`, `next()`, `goTo({index})`은 클릭과 같은 취소 가능한 요청 뒤에 이동하지만 `sf-pager-change` 이벤트는 보내지 않습니다. 결과는 `applied` 또는 `refused`입니다. 첫 항목이나 마지막 항목을 벗어나거나 현재 항목으로 이동하거나 요청이 취소되면 거부됩니다.

### 레이블

`label`은 탐색 랜드마크 이름이며 기본값은 ‘인접 페이지’입니다. `prev-label`와 `next-label`은 ‘이전’과 ‘다음’ 문구를 바꿉니다.

### 외형

테마의 색상 역할만 사용합니다. 링크는 `--sf-primary`, 보조 문구는 `--sf-on-surface-variant`, 카드는 `--sf-surface-card` 배경과 `--sf-outline-variant` 테두리(마우스를 올리면 `--sf-primary-outline`)를 사용합니다.

| 변수 | 기본값 | 변경 대상 |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | 구성 요소 간 간격 |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | 카드 배경 |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | 카드 테두리 |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | 카드 모서리 반경 |
| `--sf-pager-link-color` | `var(--sf-primary)` | 카드와 행의 제목 |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | 방향 및 현재 위치 문구 |

### 첫 렌더링

카드와 행은 문자열 설정으로 만든 링크입니다. 초기 마크업은 서버 출력과 같아 스크립트가 로드되기 전에도 동작하고 자리를 유지합니다. 카운터도 설정에 맞춰 공간을 차지하며 위치는 한 줄에서 말줄임표로 자릅니다.

## 접근성

- 요소는 `label`에서 이름을 가져온 `<nav>`을 렌더링합니다.
- 링크에는 `rel="prev"`과 `rel="next"`가 있으며 접근성 이름은 방향과 제목으로 구성됩니다.
- 카운터의 위치 문구는 정중한 라이브 영역입니다. 이동한 뒤 스크린 리더가 새 위치를 읽습니다.
- 카운터의 아이콘 버튼 이름은 ‘이전 레코드’와 ‘다음 레코드’, 아이콘 링크는 ‘목록으로’입니다.
- 목록 끝에서 누른 버튼이 비활성화되면 다른 버튼으로 포커스를 옮겨 포커스가 사라지지 않게 합니다.
- `keys`은 입력 필드의 방향키나 다른 컴포넌트가 처리한 키를 가로채지 않습니다. 오른쪽에서 왼쪽으로 쓰는 페이지에서는 방향키가 반대로 동작합니다.
- `prefers-reduced-motion` 설정이 켜져 있으면 전환을 애니메이션 없이 표시합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `appearance` | 문자열 | `cards` | `cards`, `row`, `steps`, `course`, `counter` | cards는 문서 아래에 ‘이전 / 제목’과 ‘다음 / 제목’ 카드 두 개를 표시합니다. row는 이전·다음 글 제목을 최대 두 줄로 표시하고 휴대전화에서 세로로 배치합니다. counter는 레코드 상세에 ‘‹ 240개 중 3번째 ›’처럼 여러 목록 페이지에 걸친 위치(total, has-next), 단축키 및 목록 복귀 링크(list-href)를 제공합니다. 2027-01-01까지 지원하는 이전 값도 있습니다. steps는 마법사의 ‘이전’, ‘5단계 중 2단계’, ‘다음’이며 마법사는 sf-wizard을 참조하세요. course는 차시 점과 다음 차시를 표시합니다. 이미지의 위치와 점 표시는 sf-gallery와 sf-slider에서 제공합니다. |
| `size` | 문자열 | `1` | `1/2`, `1` | 버튼, 텍스트, 이미지와 카드 안쪽 여백을 결정하는 크기입니다. |
| `prev-href` | 문자열 | 비어 있음 | — | 이전 페이지 주소(`cards`, `row`)입니다. 제목과 함께 서버가 일반 링크로 출력하며 스크립트 없이도 동작합니다. |
| `prev-title` | 문자열 | 비어 있음 | — | 이전 페이지 제목(`cards`, `row`)입니다. `prev-href`과 `prev-title`가 없으면 `items`에서 이전 항목을 가져오며, 가져올 수 없으면 자리만 유지합니다. |
| `next-href` | 문자열 | 비어 있음 | — | 다음 페이지 주소(`cards`, `row`)입니다. |
| `next-title` | 문자열 | 비어 있음 | — | 다음 페이지 제목(`cards`, `row`)입니다. |
| `total` | 정수 | `0` | 0 이상 | counter의 전체 목록 레코드 수입니다(‘240개 중 3번째’). current는 0부터 시작하는 전체 위치이며 items의 범위를 넘어도 navigate가 인덱스를 전달하여 앱에 해당 페이지를 요청합니다. 0이면 items 길이를 사용하거나 has-next가 있을 때 전체 수를 미확정으로 처리합니다. |
| `has-next` | 예/아니요 | 아니요 | — | total이 없는 counter에서 다음 레코드가 있음을 앱이 알립니다. ‘여러 항목 중 3번째’처럼 표시하며 값이 참인 동안 ‘다음’이 활성화됩니다. |
| `list-href` | 문자열 | 비어 있음 | — | counter에서 레코드를 열었던 목록의 주소입니다. 필터와 페이지는 앱이 관리합니다. 지정하면 화살표 앞에 ‘목록으로’ 아이콘 링크를 표시합니다. |
| `label` | 문자열 | — | — | 탐색 랜드마크 이름입니다. 생략하면 페이지 언어에 따른 기본 이름(영어 ‘Adjacent pages’)을 사용합니다. |
| `prev-label` | 문자열 | — | — | 이전 방향과 뒤로 가기 버튼의 문구입니다. 생략하면 페이지 언어의 기본값(영어 ‘Back’)을 사용합니다. |
| `next-label` | 문자열 | — | — | 다음 방향과 다음 버튼의 문구입니다. 생략하면 페이지 언어의 기본값(영어 ‘Next’)을 사용합니다. |
| `done-label` | 문자열 | — | — | 마지막 단계와 마지막 차시 버튼의 문구입니다. 생략하면 페이지 언어의 기본값(영어 ‘Done’)을 사용합니다. |
| `keys` | 예/아니요 | 아니요 | — | counter에서 페이지의 ArrowLeft 및 ArrowRight로 이전·다음 항목으로 이동하며 RTL 페이지에서는 반대로 동작합니다. [ 및 ]도 사용할 수 있습니다. 입력 필드에 포커스가 있거나 다른 컴포넌트가 이미 처리한 키는 무시합니다. |
| `current` | 정수 | `0` | 0 이상 | `items`에서 0부터 시작하는 현재 항목 위치입니다. |
| `complete` | 예/아니요 | 아니요 | — | 마지막 단계 또는 강좌를 완료한 상태입니다(`steps`, `course`). |
| `items` | 목록 | `[]` | — | 순서대로 나열한 페이지, 단계, 차시 또는 레코드입니다. 각 항목은 `{id, title, href?, meta?}`이고 `current`는 목록 내 위치입니다. 프로퍼티 또는 서버가 출력한 JSON 데이터 블록으로 전달합니다. `meta`은 ‘6분’처럼 차시에 덧붙이는 메모입니다. |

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
| `prev()` | 객체 | 이전 항목으로 이동합니다. 먼저 `sf-pager-navigate`을 요청하며 페이지가 취소하거나 첫 항목이면 거부합니다. 외부에서 값을 지정할 때처럼 변경 이벤트는 보내지 않습니다. |
| `next()` | 객체 | 다음 항목으로 이동하고 마지막 단계나 차시에서는 전체 과정을 완료합니다(`direction` `finish`, `complete` true). 먼저 `sf-pager-navigate`를 요청하고 변경 이벤트는 보내지 않습니다. 다음 항목이 없거나 페이지가 요청을 취소하면 거부합니다. |
| `goTo(args: object)` | 객체 | 같은 요청 뒤에 `items` 범위 안의 `index` 인덱스로 이동하며 변경 이벤트는 보내지 않습니다. 현재 항목이거나 페이지가 취소하면 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | 다른 페이지, 단계 또는 레코드로 이동하려는 사용자 요청입니다. 단계가 유효하지 않아 현재 위치를 유지하거나 페이지가 직접 이동할 때 취소할 수 있습니다. `index`은 `items`의 대상 위치(`finish`의 경우 현재 위치)이며 `prev-href`/`next-href`에서 가져온 방향은 `null`입니다. 링크 요청이 허용되면 브라우저가 이동합니다. |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | 사용자가 `items` 안에서 이동한 뒤(클릭, 키 입력 또는 `items`에서 가져온 방향) 이전·현재 위치, 완료 여부, 현재 항목을 전달합니다. 메서드 호출이나 외부에서 값을 설정할 때는 보내지 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-pager>`, 계약 `smart.pager` 버전 `1.4.7` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 탐색 영역으로 읽히며 이름은 컴포넌트가 지정합니다. `Tab`으로 링크와 버튼을 순서대로 탐색합니다. `Enter` 또는 `스페이스`으로 버튼을 누르고 `Enter`로 링크를 엽니다. `keys` 속성이 있으면 `←`과 `→`로 앞뒤 레코드로 이동합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/pager` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-pager` |

## 함께 보기

- [페이지네이션](/ko/smart/navigation/pagination/)은 페이지 번호별 목록 탐색입니다.
- [단계](/ko/smart/navigation/steps/)는 이동 버튼 없이 프로세스 단계를 표시합니다.
- [목차](/ko/smart/navigation/contents/)은 한 페이지 안의 섹션을 전환합니다.
