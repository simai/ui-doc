---
title: "단계"
description: "순차적으로 진행하는 과정에서 완료된 단계, 현재 단계, 오류가 발생한 단계를 표시합니다."
---

# 단계

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

주문, 도메인 연결, 설정 마법사처럼 정해진 순서로 진행하는 과정의 단계를 보여 줍니다. 완료된 단계에는 체크 표시가 붙고 현재 단계는 강조되며 다음 단계는 대기 상태로 표시됩니다. 서버에서 수행하는 작업에는 [실행 진행 상황](/ko/smart/feedback/progress-run/)을 사용하세요. 순서에 관계없이 처리할 수 있는 작업은 목록으로 표시하세요.

클래스 기반 구현은 [단계](/ko/components/navigation/step/)을 참조하세요. 컴포넌트가 단계 목록에서 각 단계의 마크업을 생성합니다.

## 예제

:::example {id="smart-components/steps/overview" label="결과" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## 마크업

단계 목록은 JSON으로, 현재 단계는 번호로 지정합니다.

```html
<sf-steps aria-label="주문 단계" current="2"
  items='[{"label": "장바구니"}, {"label": "배송"}, {"label": "결제"}, {"label": "확인"}]'></sf-steps>
```

각 단계는 `{label, text?, state?, disabled?}`입니다. `label`은 레이블이고 `text`는 날짜, 시간, 선택 사항 여부, 오류 사유 등을 표시하는 둘째 줄입니다. `current`는 0부터 시작하는 현재 단계 번호입니다. 앞 단계는 완료, 뒤 단계는 대기 상태입니다. `current`가 단계 수와 같으면 모두 완료된 것입니다. 목록은 속성, `items` 프로퍼티 또는 서버가 출력한 JSON 데이터 블록으로 전달합니다.

단계는 선으로 연결됩니다. 현재 단계까지는 기본 색상을 사용하고 이후 단계는 가는 회색 선으로 표시합니다.

## 변형

### 레이아웃

`layout` • 기본값 `auto` • [참조 문서](#속성)

- `row`은 단계를 가로로 배열하고 표시 아래에 레이블을 둡니다.
- `column`은 단계를 세로로 배열하고 각 단계에 레이블과 둘째 줄 `text`를 표시합니다.
- `count`는 진행률 표시줄 위에 ‘4단계 중 2단계 · 배송’처럼 표시합니다. 좁은 카드와 휴대전화에 적합합니다.
- 기본값 `auto`는 한 줄에 들어가면 가로로, 그렇지 않으면 세로로 표시합니다. 너비가 20rem보다 작으면 단계 수를 요약합니다.

:::example {id="smart-components/steps/layout" label="가로, 세로 및 단계 수 표시"}
:::

### 단계 표시

`marker` • 기본값 `number` • [참조 문서](#속성)

기본값 `marker="number"`은 단계 번호를 표시하고 완료된 단계에는 체크 표시, 오류에는 느낌표를 사용합니다. `marker="dot"`는 간단한 상태 표시나 좁은 카드에 적합한 점입니다. 두 방식 모두 채워진 표시는 완료, 고리가 있는 채워진 표시는 현재, 빈 표시는 대기를 뜻합니다.

:::example {id="smart-components/steps/marker" label="번호와 점"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`에는 기본값 `1` 또는 좁은 카드나 패널을 위한 `1/2`을 지정합니다. 표시의 높이는 해당 단계의 텍스트 줄 높이인 24px 또는 20px입니다.

:::example {id="smart-components/steps/sizes" label="두 가지 크기"}
:::

## 상태

### 단계 위치

`current` • 기본값 `0` • [참조 문서](#속성)

상태를 지정하지 않으면 위치에 따라 상태가 정해집니다. 현재보다 앞이면 완료, 현재 위치면 현재, 뒤면 대기입니다.

:::example {id="smart-components/steps/current" label="첫 단계와 전체 완료 상태"}
:::

### 단계별 상태 지정

`items` • [참조 문서](#속성)

단계 데이터의 `state`으로 위치와 별개로 상태를 설정합니다. `done`은 완료, `skipped`는 건너뜀, `running`은 진행 중, `error`는 오류입니다. `ahead`는 현재 단계 앞에 있지만 아직 완료하지 않은 단계입니다. 오류 사유는 둘째 줄 `text`에 적으세요.

:::example {id="smart-components/steps/error" label="오류, 건너뜀 및 진행 중 상태"}
:::

### 사용 불가

`items` • [참조 문서](#속성)

단계에 `disabled: true`을 지정하면 이동이 허용돼도 해당 단계를 누를 수 없습니다.

:::example {id="smart-components/steps/disabled" label="비활성 단계"}
:::

## 동작

### 단계 간 이동

`navigation` • 기본값: 빈 값 • [참조 문서](#속성)

`navigation`이 없으면 단계는 단순한 목록입니다. 누를 수 없으며 페이지의 ‘이전’ 및 ‘다음’ 버튼으로 이동합니다. `navigation="visited"`는 현재보다 앞선 단계 중 완료, 건너뜀 또는 오류 상태인 단계를 버튼으로 만듭니다. `navigation="free"`는 사용 가능한 모든 단계로 이동할 수 있게 합니다. 현재 단계는 버튼으로 표시하지 않습니다.

단계를 누르면 해당 단계가 현재 단계가 되고 버블링되는 `sf-steps-change` 이벤트를 보냅니다. 데이터에는 `detail.previous`, `detail.current`(0부터 시작하는 번호), `detail.item`(해당 단계 데이터), `detail.items`(전체 단계)가 들어 있습니다. 코드에서 `goToStep(index)`을 호출할 때는 이벤트를 보내지 않습니다. 메서드가 `outcome: "applied"`을 반환하면 현재 단계의 패널을 표시하세요.

:::example {id="smart-components/steps/navigation" label="완료된 단계로 돌아가기" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## 접근성

- 단계 그룹에는 접근성 이름이 필요합니다. `<sf-steps>`에서 `aria-label`을 지정하세요. 러시아어 페이지의 기본 이름은 ‘단계’에 해당하는 러시아어 단어입니다.
- 현재 단계는 `aria-current="step"`로 표시합니다. 스크린 리더는 레이블 다음에 ‘완료’, ‘현재’, ‘대기’, ‘오류’, ‘건너뜀’, ‘진행 중’ 등의 상태를 읽습니다. 문구는 페이지 언어를 따르며 `completed-label`, `current-label` 등 참조 문서의 속성으로 변경할 수 있습니다.
- `navigation`을 지정하면 돌아갈 수 있는 단계가 네이티브 버튼이 됩니다. `Tab`으로 포커스를 옮기고 `Enter` 또는 `Space`로 누릅니다.
- 표시와 연결선은 보조 기술에서 숨깁니다. 각 상태는 텍스트로도 전달합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1`, `1/2` | 크기 단계는 1이며 좁은 카드와 패널에는 1/2를 사용합니다. 표시 높이는 해당 크기의 줄 높이와 같습니다(데스크톱에서 1은 24px, 1/2은 20px). |
| `marker` | 문자열 | `number` | `number`, `dot` | 단계에 번호 또는 점을 표시합니다. 번호는 완료 시 체크, 오류 시 느낌표로 바뀝니다. 점은 간단한 상태나 좁은 카드에 적합합니다. 채워진 모양은 완료, 채워진 모양에 고리가 있으면 현재, 빈 모양은 대기입니다. |
| `layout` | 문자열 | `auto` | `auto`, `row`, `column`, `count` | auto는 구성 요소 너비에 한 줄로 들어가면 가로로, 그렇지 않으면 레이블과 둘째 줄이 있는 세로 목록으로 표시합니다. 목록 너비가 30rem 미만이면 코드가 크기를 측정하기 전부터 스타일시트가 세로로 배치합니다. 20rem 미만이면 sf-progress-bar 위에 ‘M단계 중 N단계 · 레이블’로 요약합니다. row, column, count는 항상 지정한 레이아웃을 사용합니다. row가 너비를 초과하면 내부에서 스크롤합니다. |
| `navigation` | 문자열 | 비어 있음 | 빈 값, `visited`, `free` | 비어 있으면 단순한 목록으로 표시하며 누를 수 없습니다. visited는 현재 단계 앞에 있거나 완료, 건너뜀, 오류 상태인 단계로 이동할 수 있게 합니다. free는 비활성 단계를 제외한 모든 단계를 버튼으로 표시합니다. sf-wizard과 마찬가지로 현재 단계는 버튼이 되지 않습니다. |
| `error-step` | 정수 | — | 0 이상 | 오류 단계를 표시하던 이전 방식입니다. 2027-01-01까지 읽을 수 있으며 SF.deprecations에 기록됩니다. 새 데이터는 해당 항목의 state를 ‘error’로 지정합니다. |
| `completed-label` | 문자열 | — | — | 완료된 단계의 레이블 다음에 스크린 리더가 읽는 문구입니다. 비어 있으면 페이지 언어를 사용합니다. |
| `current-label` | 문자열 | — | — | 현재 단계의 레이블 다음에 스크린 리더가 읽는 문구입니다. 비어 있으면 페이지 언어를 사용합니다. |
| `ahead-label` | 문자열 | — | — | 아직 시작하지 않은 단계의 레이블 다음에 스크린 리더가 읽는 문구입니다. 비어 있으면 페이지 언어의 문구를 사용합니다(영어는 ‘Upcoming’). |
| `error-label` | 문자열 | — | — | 오류가 발생한 단계의 레이블 다음에 스크린 리더가 읽는 문구입니다. 비어 있으면 페이지 언어를 사용합니다. |
| `skipped-label` | 문자열 | — | — | 건너뛴 단계의 레이블 다음에 스크린 리더가 읽는 문구입니다. 비어 있으면 페이지 언어를 사용합니다. |
| `running-label` | 문자열 | — | — | 진행 중인 단계의 레이블 다음에 스크린 리더가 읽는 문구입니다. 비어 있으면 페이지 언어를 사용합니다. |
| `count-label` | 문자열 | — | — | {n}과 {count}가 치환되는 단계 수 문구입니다. 비어 있으면 페이지 언어를 사용합니다. |
| `current` | 정수 | `0` | 0 이상 | 0부터 시작하는 현재 단계입니다. 단계 수와 같으면 모두 완료되었으며 현재 단계가 없습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 비어 있으면 페이지 언어의 이름을 사용합니다(영어는 ‘Steps’). |
| `items` | 목록 | `[]` | — | 표시 순서대로 나열한 JSON 단계 목록입니다. 각 항목의 형식은 {label, text?, state?, disabled?}입니다. text는 세로 레이아웃의 둘째 줄에 표시하는 날짜, 시간, 선택 사항 여부 또는 오류 사유입니다. state는 done, skipped, running, error, 또는 현재 단계보다 앞에 있지만 완료되지 않은 단계를 나타내는 ahead입니다. 생략하면 위치에 따라 앞은 done, 현재는 current, 뒤는 ahead가 됩니다. done과 ahead의 이전 이름인 completed와 default는 2027-01-01까지 읽을 수 있습니다. |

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
| `goToStep(args: object\|number)` | 객체 | 현재 단계를 목록 범위 안의 index로 이동합니다. 비활성 단계나 현재 단계로의 이동은 거부합니다. navigation은 사용자가 누를 수 있는 단계만 제한하며 메서드 호출에는 영향을 주지 않습니다. sf-steps-change은 사용자 클릭 이벤트이므로 보내지 않습니다. |
| `setState(nextState: object)` | 객체 | 각 키를 kebab-case 속성으로 기록합니다. 배열(items)은 JSON으로 저장합니다. false, null, undefined 또는 빈 값은 속성을 제거하고 true는 빈 속성을 설정합니다. |
| `onStepChange(handler: function, options?: object\|boolean)` | 객체 | sf-steps-change 핸들러를 등록합니다. 핸들러는 (current, detail, event)를 인수로 받습니다. 함수가 아닌 값은 무시합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-steps>`, 계약 `smart.steps` 버전 `1.5.1` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 목록으로 읽힙니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `Enter`, `스페이스`를 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/steps` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-steps` |

## 함께 보기

- [클래스로 구성한 단계](/ko/components/navigation/step/)은 정적 마크업으로 구성한 단계입니다.
- [이동 경로](/ko/smart/navigation/breadcrumbs/)은 페이지 계층의 현재 경로를 표시합니다.
- [탭](/ko/smart/navigation/tabs/)은 정해진 순서 없이 이동할 수 있는 패널입니다.
- 레시피: [‘주문하기’](/ko/recipes/edit/checkout/), [‘주문 또는 신청 상태’](/ko/recipes/progress/order-status/)
