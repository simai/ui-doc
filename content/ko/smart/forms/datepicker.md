---
title: "달력"
description: "필드 옆 팝업 또는 페이지에 표시한 달력에서 날짜, 날짜와 시간, 시각 또는 기간을 선택합니다."
---

# 달력

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.1]{variant=outline scheme=on-surface size=1/2}

월과 연도를 이동해 날짜 하나나 기간을 선택하고, 날짜와 시각 또는 시각만 입력할 수 있습니다. 직접 입력하는 것보다 날짜를 찾기 쉬울 때 사용합니다. 키보드 입력이 주된 용도면 [입력 필드](/ko/smart/forms/inputs/)로 충분합니다.

클래스 기반 모양은 [달력](/ko/components/forms/datepicker/)입니다. `<sf-input-date>`는 해당 컴포넌트의 달력 스타일을 사용합니다.

## 예제

:::example {id="smart-components/datepicker/overview" label="결과" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

기본은 레이블과 달력 아이콘이 있는 필드입니다. 클릭이나 키보드로 달력을 엽니다.

```html
<sf-input-date label="약속 날짜" name="meeting" value="2026-09-03"></sf-input-date>
```

`label`은 필드 위에 레이블을 표시합니다. 레코드 패널처럼 페이지가 옆에 레이블을 출력하면 `label` 대신 `aria-label`를 전달해 네이티브 필드에 이름을 지정하고 중복 표시를 피하세요.

`value`은 `YYYY-MM-DD` 형식으로 선택 날짜를 지정합니다. 달력에서 선택한 날은 기본색으로 채웁니다. 기본적으로 선택 후 닫히며 `close-on-select="false"`이면 계속 열려 있습니다.

### 레이블 도움말

`help` • [참조 문서](#속성)

`help`은 레이블 높이를 유지하며 뒤에 ‘?’ 버튼을 추가합니다. 누르면 설명이 열리고 이름은 ‘자세히: 배송일’처럼 레이블에서 가져옵니다. `hint`는 필드 아래에 항상 보이는 안내입니다.

:::example {id="smart-components/datepicker/help" label="레이블 옆 물음표"}
:::

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`은 필드 크기를 `1/2`, `1` 또는 `2`로 지정합니다.

:::example {id="smart-components/datepicker/sizes" label="크기 1/2, 1 및 2"}
:::

### 기간

`range`, `start-value`, `end-value` • [참조 문서](#속성)

`range`이면 첫 클릭은 시작일, 두 번째는 종료일입니다. 종료일이 더 빠르면 순서를 바꿉니다. 한 필드에 ‘2026. 9. 1. – 2026. 9. 7.’처럼 표시합니다. `start-value`와 `end-value`로 초기 기간을 설정합니다. 체크인·체크아웃처럼 필드가 둘이면 달력을 두 개 배치하세요.

:::example {id="smart-components/datepicker/range" label="보고 기간"}
:::

### 주말

`weekend` • 기본값은 페이지 언어 기준 • [참조 문서](#속성)

주말은 빨간색이며 날짜의 접근 가능한 이름에 ‘주말’을 덧붙입니다. 기본값은 페이지 언어에 따릅니다. `ru`은 토·일, `ar-EG`는 금·토입니다. 주말을 근무일로 취급하는 제품은 `weekend="none"`로 강조를 제거합니다. 직접 지정하려면 `0`(일요일)~`6`(토요일) 목록을 사용하세요(`6,0`).

:::example {id="smart-components/datepicker/weekend" label="휴식과 언어 기반의 자유로운 시간"}
:::

### 특별한 날들

`holidays` • 기본값: 빈 값 • [참조 문서](#속성)

공휴일이나 대체 근무일은 사이트가 `{date, kind, name}` 속성 또는 JSON으로 제공합니다. `holiday`와 `day-off`(대체 휴일)은 주말처럼, `working-day`(주말의 근무일)는 평일처럼 표시합니다. 날짜 아래에 점이 나타나고 이름을 접근 가능한 날짜 이름에 포함합니다. 그리드 아래에는 호버·포커스 또는 선택한 날의 이름을 표시합니다. 국가별 달력은 사이트가 제공합니다.

:::example {id="smart-components/datepicker/holidays" label="휴일, 이동 및 근무일"}
:::

### 날짜 및 시간

`mode`, `date`, `min-time` • [참조 문서](#속성)

`mode`은 필드에서 선택할 값을 정합니다.

- `date`(기본값)은 달력에서 날짜를 선택합니다. 값은 `YYYY-MM-DD`입니다.
- `datetime`은 달력과 아래 시간 행에서 날짜와 시간을 선택합니다. 값은 `YYYY-MM-DDThh:mm`입니다.
- `time`은 시간 행만 표시해 시각을 선택합니다. 값은 `hh:mm`이고 필드 아이콘은 `schedule`입니다.

`min-time` 및 `max-time`(`hh:mm`)로 모든 날에 적용할 시간 범위를 지정합니다. `minute-step`(1~60, 기본 1)는 매시 정각부터의 분 단위입니다. `15`이면 00, 15, 30, 45분을 선택합니다. `range`은 `date` 모드에서만 날짜 기간을 선택합니다.

:::example {id="smart-components/datepicker/datetime" label="날짜 및 시간"}
:::

### 빠른 범위

`presets`, `min-date`, `max-date` • [참조 문서](#속성)

기간 모드에서 `presets`은 그리드 옆에 미리 정의한 기간을 표시합니다. 속성에는 `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month`, `last-month` 등의 기본 ID를 쉼표로 구분합니다. 사용자 지정 기간은 `presets`에 `{id, label, relative}` 또는 `{id, label, range: [from, to]}` 배열로 전달합니다. 상대 기간은 사용자 시간대의 오늘을 기준으로 하며 주 시작은 그리드와 같습니다. `min-date`와 `max-date`로 제한하고 남는 날이 없으면 비활성화합니다. ‘직접 지정’은 빠른 선택을 해제하고 날짜 그리드로 포커스를 줍니다.

옆에 공간이 없으면 목록을 그리드 위의 한 줄로 옮깁니다. Tab 정지점 하나로 진입해 방향키로 항목을 이동합니다.

:::example {id="smart-components/datepicker/presets" label="빠른 범위"}
:::

### 페이지의 달력

`input` • [참조 문서](#속성)

`input="false"`은 일정이 있는 측면 패널 등에서 별도 입력 필드나 팝업 없이 달력을 직접 표시합니다.

:::example {id="smart-components/datepicker/inline" label="무 여백 달력"}
:::

### 월 및 연도 칸

`context` • [참조 문서](#속성)

`context="month"` 또는 `context="year"`로 월·연도 선택 화면부터 엽니다. 코드에서는 `setContext()`을 사용합니다.

:::example {id="smart-components/datepicker/context" label="월 선택 및 연 선택"}
:::

## 상태

### 오류

`invalid`, `error-message` • [참조 문서](#속성)

`invalid`은 오류 테두리와 네이티브 필드의 `aria-invalid="true"`를 적용합니다. `error-message` 메시지는 오류일 때만 표시합니다. `invalid`를 해제하면 테두리, `aria-invalid` 및 오류가 사라집니다. 계약 시작일 이후인지 등 업무 규칙은 호스트가 `change`에서 검증해 속성을 설정·해제합니다(`picker.toggleAttribute('invalid', wrong)`).

:::example {id="smart-components/datepicker/invalid" label="날짜 입력에 오류가 있습니다."}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 필드와 달력을 비활성화합니다.

:::example {id="smart-components/datepicker/state-disabled" label="비활성 필드"}
:::

### 읽기 전용

`readonly`, `range` • [참조 문서](#속성)

`readonly`이면 날짜는 표시·제출되지만 수정하거나 달력을 열 수 없습니다. 기간(`range`)은 `readonly`이 없어도 입력 대신 달력에서 선택합니다.

:::example {id="smart-components/datepicker/state-readonly" label="읽기 전용 입력란"}
:::

## 동작

### 키보드에서 날짜 입력

날짜 하나는 텍스트로 입력할 수 있습니다. `format` 형식과 ISO 날짜를 받으므로 `14.10.2026`와 `2026-10-14`은 같습니다. 입력 전체가 하나의 날짜여야 합니다. `YYYY`는 네 자리, `YY`는 두 자리, 일과 월은 한두 자리이며 `.`, `/`, `-`, `,` 또는 공백으로 구분합니다. 연도는 1000~9999입니다. 붙여넣은 날짜 두 개(`20.11.202630.10.2026`), 다섯 자리 연도, 뒤에 다른 문자가 있는 날짜, 존재하지 않는 날짜, `min-date`/`max-date` 밖의 날짜는 이전 값으로 돌아갑니다. 불완전한 입력은 저장된 날짜를 지우거나 다른 날짜로 해석하지 않습니다. 비우면 값이 지워지고 `change`가 발생합니다. `Enter`는 적용, `Space`는 공백 입력, `ArrowDown`은 달력 열기입니다. 빈 필드에는 페이지 언어의 날짜 형식을 표시합니다.

`20.11.2026`을 입력하고 `Enter`를 누른 뒤 범위 밖의 `01.01.2027`을 입력해 보세요. 이전 값으로 돌아가며 로그에 `change`가 나타납니다.

:::example {id="smart-components/datepicker/keyboard" label="키보드 입력 및 제한" preview=sandbox log="change" log_console=true log_open=false}
:::

기간 필드의 `start-value`과 `end-value`에도 같은 규칙이 적용됩니다. 날짜 둘을 붙인 문자열은 하나의 날짜로 보지 않습니다.

### 마스크

`mask`과 속성 `mask-pattern`, `mask-lazy`, `mask-placeholder-char`, `mask-options`는 내부 입력에 전달합니다. `readonly`이 없는 단일 날짜 입력에서 적용되며 읽기 전용 및 기간 필드의 선택에는 영향을 주지 않습니다.

`mask-pattern`이 없으면 `format`에서 마스크를 도출합니다. 각 문자는 숫자 한 자리로 `DD.MM.YYYY`은 `__.__.____`가 됩니다. 숫자만 입력하면 구분점은 자동으로 표시됩니다. `mask-lazy`는 입력에 따라 빈 자리 문자를 표시합니다.

:::example {id="smart-components/datepicker/mask" label="날짜 마스크" preview=sandbox log="change" log_console=true log_open=false}
:::

### 의미, 형식 및 한계

`format`은 필드 표시 형식이며 `DD`, `MM`, `YYYY`, `YY`를 사용합니다. 생략하면 페이지 언어의 순서와 구분자(`ru` 및 `de`은 `DD.MM.YYYY`, `en-US`은 `MM/DD/YYYY`, `sv-SE`는 `YYYY-MM-DD`)를 따릅니다. `min-date`과 `max-date` 밖의 일·월·연도는 선택할 수 없습니다. 경계는 고정 ISO 날짜이며 ‘오늘’ 같은 상대값을 받지 않습니다. ‘내일부터’는 페이지가 직접 계산해 속성에 지정합니다.

`value`은 네이티브 입력처럼 초기값입니다. 텍스트를 지우거나 코드에서 `value = ''`를 지정하면 `date=""`로 빈 상태를 유지해 초기값으로 되돌아가지 않습니다. `value` 자체는 바뀌지 않습니다. `date`는 컴포넌트 값이며 `date` 속성이 있으면 빈 값이어도 우선합니다. 이 속성이 없을 때만 `value`를 읽습니다.

### 시간

시간 행은 시와 분 각각에 ‘−’와 ‘+’가 있는 스핀 버튼입니다. [날짜 및 시간](#날짜-및-시간) 예제에서 확인하세요. `↑` 및 `↓`는 한 시간 또는 분 간격만큼 순환합니다(23 다음 00). `Home`와 `End`는 처음·마지막 허용값, 숫자는 직접 입력이며 시 두 자리를 입력하면 분으로 이동합니다. `←`과 `→`로 두 부분을 이동합니다. `Enter`로 닫고 필드에 포커스를 돌려줍니다. ‘−’와 ‘+’는 키보드로 같은 작업을 할 수 있으므로 `Tab` 순서에 포함하지 않습니다.

`datetime`에서 날짜를 선택하면 표시된 시간을 유지하거나 해당 날의 첫 허용 시각을 사용합니다. 창은 유지되고 시 입력으로 포커스를 옮깁니다. `Enter` 또는 `Escape`로 닫습니다.

`datetime` 모드에서는 페이지 언어의 날짜와 ` HH:mm`를 입력합니다(`ru` 예: `DD.MM.YYYY HH:mm`). `time`에서는 `HH:mm`이며 `HH`은 00~23시, `mm`는 분입니다. ISO 형식(`2026-11-05T10:30`, `2026-11-05 10:30`, `10:30`)도 읽습니다. 전체 값을 입력해야 하므로 시간 없는 날짜를 자정으로 해석하지 않습니다. 범위나 간격에 맞지 않는 시각은 이전 값으로 돌아갑니다.

앱이 제공하는 시계상의 시간이 값이며 시간대 처리는 호스트 책임입니다. 초·소수초·시간대가 포함된 저장값(`2026-11-15T10:30:15+03:00`)은 해당 날짜와 분만 읽고 변경 시 분 단위(`2026-11-15T18:05`)로 기록합니다. `datetime`에서 저장된 날짜에 시간이 없으면 자정입니다. `datetime`에서 `min-date`와 `max-date`가 시간(`2026-11-05T09:00`)을 포함하면 해당 날짜에만 적용합니다. 폼에는 네이티브 `datetime-local` 또는 `time`처럼 그대로 제출합니다.

### 달력에 표시되는 달

기본적으로 선택한 날짜, 입력해 `Enter`로 적용한 날짜, 클릭 또는 `ArrowDown` 시점에 필드에 적힌 날짜, `value` 속성으로 지정한 날짜의 월을 엽니다. 기간은 시작 월입니다. 값이 없으면 이번 달을 사용하며 `min-date`/`max-date` 범위 안으로 제한합니다. 사용자가 탐색한 월은 닫을 때 잊습니다. 값이 없을 때 보일 월(1월 `0`부터 `11`까지)은 `month`, 연도는 `year`로 지정합니다.

### 빠른 범위의 사건

빠른 기간을 선택하면 경계 날짜를 설정하고 끝나는 월을 표시합니다. `change` 이벤트의 `detail`에 `preset`이 들어갑니다. 상대 기간은 `{id, relative}`, 고정 기간은 `{id}`, 그리드에서 직접 선택하면 `null`입니다. 호스트는 오늘 계산된 날짜 대신 ‘최근 7일’을 저장할 수 있습니다. 복원할 때 `preset` 속성에 ID를 쓰면 `start-value`과 `end-value`보다 우선하며 렌더링 시 계산하고 이벤트는 보내지 않습니다.

### 언어와 주간의 시작

월, 요일, 이동 버튼 이름은 문서보다 가까운 `lang` 요소의 언어를 따릅니다. `locale`로 `ru-RU` 같은 언어를 명시할 수 있습니다. 기본 주 시작일은 브라우저 `Intl`로 결정합니다(`ru` 월요일, `en-US` 일요일, `ar-EG` 토요일). `week-start`로 언어와 별개로 `0`(일요일)~`6`(토요일)을 지정합니다(`1`은 월요일). `format`가 없으면 필드 형식도 언어를 따릅니다.

:::example {id="smart-components/datepicker/locale" label="한국어와 영어 날짜 필드 및 일요일부터 시작하는 달력"}
:::

### 폼에서 전달되는 값

`input-name`(또는 `input-name`이 없으면 `name`)이 폼 이름입니다. 표시 문자열 대신 ISO 날짜 `YYYY-MM-DD`, ISO 8601 기간 `시작/끝`, 날짜와 시간 `YYYY-MM-DDThh:mm`를 제출합니다. 비활성 필드는 제외합니다.

```html
<form action="/orders">
  <sf-input-date label="배송 날짜" name="delivery_date"></sf-input-date>
</form>
```

### 전화에서의 시간

`lg` 미만에서는 아래에서 열리는 패널에 월을 세로로 나열합니다. 요일 행은 고정하고 아래에 기간과 ‘완료’를 표시합니다. 여러 달에 걸쳐도 스크롤하며 두 날짜를 누르면 됩니다. ‘완료’ 전까지는 임시 선택이며 ×, 배경 클릭, `Escape` 또는 아래로 밀어 닫으면 기존 기간을 유지합니다. [기간](#기간) 예제를 휴대전화 너비에서 확인하세요.

### 변화의 사건

날짜를 선택하면 버블링하는 `change`가 발생합니다. `event.detail`에는 다음 값이 있습니다.

| 필드 | 콘텐츠 |
|:---|:---|
| `value` | `YYYY-MM-DD` 날짜. 기간이면 `[시작, 끝]` 배열 |
| `formattedValue` | 필드에 보이는 `format` 형식의 날짜 또는 기간 |
| `range` | 기간을 선택하면 `true` |
| `preset` | 빠른 기간인 경우 `{id, relative}`, `{id}` 또는 `null` |
| `format` | `format` 속성값 |
| `startValue`, `endValue` | 기간 경계의 `YYYY-MM-DD` 표기 |
| `formattedStartValue`, `formattedEndValue` | `format` 형식의 기간 경계 |
| `mode` | 필드 모드: `date`, `datetime` 또는 `time` |
| `time` | `datetime` 및 `time` 모드에서 `hh:mm` 시각. 선택하지 않으면 `''` |
| `date`, `isoValue` | ISO 값입니다. 단일 날짜는 `value`과 같고 기간은 ISO 8601 구간 `시작/끝`입니다. 종료일을 선택하기 전에는 시작일만 있습니다. |

기간 선택은 두 번 알립니다. 첫 번째는 `endValue`이 비어 있고 두 번째는 종료일까지 포함합니다. `formattedValue`는 모든 `change`에 있습니다.

요소의 `change`은 변경마다 컴포넌트만 한 번 보냅니다. 내부 필드의 네이티브 `change` 및 `input`(`format` 형식 값)는 밖으로 전파하지 않아 `event.target.value`가 ISO 값을 표시 문자열로 덮어쓰지 않습니다. 폼 같은 상위 리스너는 다른 필드의 `change`도 받으므로 `event.target`를 확인하세요.

### 의미와 코드의 창

`value` 속성은 날짜나 기간 경계 배열을 읽고 씁니다. 별도 지우기 버튼은 없습니다. 단일 필드의 텍스트를 지우면 `change`이 오지만 코드에서 `value = ''`를 지정하면 `change`은 오지 않습니다. `formattedValue`는 선택 날짜의 `format` 형식, 기간에서는 `formattedStartValue` 및 `formattedEndValue`을 언제든 읽을 수 있습니다. `openPanel()`, `closePanel()`, `togglePanel()`는 팝업을 열고 닫으며 `openPanel({options: {focusCalendar: true}})`는 활성 날짜에, `closePanel({options: {restoreFocus: true}})`은 필드에 포커스를 줍니다.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## 접근성

- `label`에 보이는 레이블을 지정해 접근 가능한 이름을 제공합니다. 페이지에 삽입한 달력(`input="false"`)은 표시된 월과 연도가 이름입니다.
- 필드에서 `ArrowDown`로 열고 활성 날짜에 포커스를 줍니다. 읽기 전용 입력 및 기간 입력에서는 `Enter`와 `Space`로도 열 수 있습니다. 직접 편집하는 입력에서 `Enter`는 적용, `Space`는 공백입니다.
- 레이블이 없으면 `aria-label`에서 이름을 가져옵니다. `Tab` 순서에는 날짜 하나만 있습니다.
- 방향키로 날짜를 이동합니다. RTL이면 좌우가 반전됩니다. `Home`과 `End`는 주의 시작과 끝, `PageUp`과 `PageDown`는 이전·다음 달입니다.
- `Escape`은 먼저 월·연도 선택을 닫고 다음에 달력을 닫아 필드로 포커스를 돌려줍니다. 이벤트가 외부로 전파되지 않아 상위 패널이나 창은 열려 있고 입력 텍스트도 유지됩니다.
- 날짜는 전체 날짜를 이름으로 갖는 버튼입니다. 오늘은 `aria-current="date"`, 선택된 날짜는 `aria-pressed`로 표시합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `date` | 문자열 | 비어 있음 | — | 모드별 ISO 값은 yyyy-mm-dd(date), yyyy-mm-ddThh:mm(datetime), hh:mm(time)입니다. date가 없을 때만 value를 읽으므로 `date=""`은 지운 값입니다. |
| `start-value` | 문자열 | 비어 있음 | — | ISO 날짜 범위 내에만 해당 |
| `end-value` | 문자열 | 비어 있음 | — | ISO 날짜 범위 내에만 해당 |
| `max-date` | 문자열 | 비어 있음 | — | 선택 가능한 마지막 ISO 날짜입니다. 이후 날짜는 비활성화됩니다. datetime에서는 yyyy-mm-ddThh:mm으로 해당 날의 마지막 시각도 정할 수 있습니다. |
| `min-date` | 문자열 | 비어 있음 | — | 선택 가능한 첫 ISO 날짜입니다. 이전 날짜는 비활성화됩니다. datetime에서는 yyyy-mm-ddThh:mm으로 해당 날의 첫 시각도 정할 수 있습니다. |
| `mode` | 문자열 | `date` | `date`, `datetime`, `time` | 날짜(달력), 날짜·시간(달력과 시간 행), 시각(시간 행) 중 하나입니다. 값은 yyyy-mm-dd, yyyy-mm-ddThh:mm 또는 hh:mm으로 앱의 현지 시각을 표현합니다. |
| `min-time` | 문자열 | 비어 있음 | — | datetime 및 time에서 허용할 가장 이른 시각(hh:mm)입니다. |
| `max-time` | 문자열 | 비어 있음 | — | datetime 및 time에서 허용할 가장 늦은 시각(hh:mm)입니다. |
| `minute-step` | 정수 | `1` | 1부터 60까지 | datetime 및 time의 분 간격(1~60)입니다. 매시 정각부터 계산하며 간격에 맞지 않는 입력은 받지 않습니다. |
| `range` | 예/아니요 | 아니요 | — | 단일 날짜 대신 시작·종료일을 선택합니다. date 전용입니다. |
| `month` | 정수 | — | 0부터 11까지 | 열기된 패널에서 표시되는 달은 0부터 11까지이며, 기본적으로 선택된 날짜의 달이 표시되거나, 그렇지 않을 경우 현재 달이 표시됩니다. |
| `year` | 정수 | — | — | 열 때 보이는 연도; 기본적으로 선택한 날짜의 연도로 설정되며, 그렇지 않은 경우 현재 연도로 표시됩니다. |
| `context` | 문자열 | 비어 있음 | 빈 값, `month`, `year` | 어떤 그리드에서 패널이 표시되는지: 날짜 (비움), 월 또는 연. |
| `week-start` | 정수 | — | 0부터 6까지 | 주 시작일입니다. 0은 일요일, 1은 월요일, 6은 토요일입니다. 생략하면 페이지 언어를 따릅니다(`ru` 월요일, `en-US` 일요일, `ar-EG` 토요일). |
| `weekend` | 문자열 | 비어 있음 | — | 주말을 빨간색과 ‘주말’ 이름으로 표시합니다. 기본은 Intl의 주 정보이며 사용할 수 없으면 토·일(ar-EG는 금·토)입니다. none은 강조하지 않습니다. 공백 없이 쉼표로 지정하며 0 또는 7은 일요일, 6은 토요일입니다(6,7 또는 5,6). |
| `locale` | 문자열 | 비어 있음 | — | 제목 및 날짜의 언어; 기본적으로는 페이지의 언어입니다. |
| `format` | 문자열 | 비어 있음 | — | 표시 및 입력 형식입니다(예: DD.MM.YYYY). 전체 텍스트가 하나의 값이어야 하며 연도는 1000~9999의 네 자리, HH는 00~23시, mm은 분입니다. 생략하면 언어별 순서와 구분자를 따릅니다(ru 및 de는 DD.MM.YYYY, en-US는 MM/DD/YYYY, sv-SE는 YYYY-MM-DD). datetime은 날짜 형식 뒤에 HH:mm을 붙이고 time은 HH:mm을 사용합니다. 저장값은 ISO입니다. |
| `close-on-select` | 예/아니요 | 예 | — | 날짜(또는 범위의 끝)를 선택한 후 패널을 닫습니다. |
| `input` | 예/아니요 | 예 | — | 텍스트 필드를 그립니다. 그렇지 않으면 패널만 그립니다. |
| `portal` | 예/아니요 | 예 | — | 문서의 끝에 패널을 그려서 어떤 조상도 잘라내지 않도록 합니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled` | 이 필드의 종류는 다른 필드와 동일한 이름으로 지정됩니다 (`sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity`…): `bordered`, 기본적으로는 프레임 안의 필드; `filled`는 프레임 없이, 아래 선이 있는 컨테이너의 채우기. 목록에서 읽는 값은 `bordered`으로 표시됩니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input과 같은 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 해당 단계의 sf-input로 필드를 표시합니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `input-name` | 문자열 | 비어 있음 | — | 폼 필드의 이름; 이름보다 강함. |
| `placeholder` | 문자열 | 비어 있음 | — | 빈 공간에서 도움말 표시. 빈 공간에서 키보드를 통해 날짜를 입력하면, 페이지 언어의 문자 형식으로 날짜 부분(러시아어: DD.MM.YYYY, 영어(미국): MM/DD/YYYY, 독일: TT.MM.JJJJ)가 표시됩니다. 이 범위와 필드에는 도움말이 없습니다. |
| `label` | 문자열 | 비어 있음 | — | 필드에 보이는 서명 |
| `disabled` | 예/아니요 | 아니요 | — | 필드와 패널을 비활성화합니다. |
| `required` | 예/아니요 | 아니요 | — | 양식 내에서 필수로 표시합니다. |
| `invalid` | 예/아니요 | 아니요 | — | 오류 표시: 오류 프레임 색상, 화면 안내자가 오류를 알립니다. 일반적인 필드입니다. |
| `error-message` | 문자열 | 비어 있음 | — | 부적절한 필드에 대한 알림; 필드가 유효할 때는 표시되지 않습니다. |
| `hint` | 문자열 | 비어 있음 | — | `sf-input`처럼 필드 아래 안내를 표시하며 화면 낭독기가 함께 읽습니다. 오류가 있으면 `error-message`로 대체합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `icon-start` | 문자열 | 비어 있음 | — | 검색의 돋보기처럼 날짜 용도를 알리는 앞 아이콘입니다. `left-icon`의 표준 이름입니다. 기본값은 없으며 달력(시간 모드는 시계) 아이콘은 지우기 뒤의 끝에 있습니다(C197). |
| `hint-icon` | 문자열 | 비어 있음 | — | sf-input처럼 필드 끝에 두는 표시입니다. 오류 상태에서도 유지합니다. |
| `input-root-class` | 문자열 | 비어 있음 | — | 자신의 CSS 클래스 (필드용). |
| `mask` | 예/아니요 | 아니요 | — | 입력 필드에 형식을 지정하는 제한을 적용합니다. |
| `mask-pattern` | 문자열 | 비어 있음 | — | 입력 마스크: 지정되지 않은 경우, 형식에서 가져오며, 각 문자는 숫자로 표시됩니다. DD.MM.YYYY는 00.00.0000, MM/DD/YYYY (미국식)는 00/00/0000으로 표시됩니다. |
| `mask-lazy` | 예/아니요 | 아니요 | — | 입력 시점에만 대체 기호를 표시합니다. |
| `mask-placeholder-char` | 문자열 | `_` | — | 아직 정의되지 않은 위치를 나타내는 기호. |
| `mask-options` | 문자열 | 비어 있음 | — | JSON 형식에서 추가적인 마스크 매개변수는 해당 필드에 마스크를 적용합니다. |
| `name` | 문자열 | 비어 있음 | — | 입력 필드의 이름과 값을 위한 설정입니다. ’input-name’은 이 기능을 더욱 강력하게 만듭니다. 두 가지 모두 설정된 경우에 해당합니다. |
| `preset` | 문자열 | 비어 있음 | — | 선택한 빠른 기간의 id입니다. 앱에서 지정하면 start-value와 end-value보다 우선합니다. 상대 기간은 렌더링 때 사용자 시간대의 오늘로 계산하며 이벤트를 보내지 않습니다. |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 전용입니다. 값은 표시·제출되지만 텍스트 입력과 팝업 열기는 막고 삽입형 달력(input=false)도 선택을 받지 않습니다. 단일 날짜는 기본적으로 입력할 수 있지만 기간은 항상 그리드에서 선택하므로 그 자체가 읽기 전용이라는 의미는 아닙니다. |
| `value` | 문자열 또는 리스트 | 비어 있음 | — | 모드별 ISO 값 yyyy-mm-dd, yyyy-mm-ddThh:mm(datetime), hh:mm(time)입니다. 기간의 DOM 속성값은 `[start, end]`입니다(두 ISO 날짜, 종료일 미선택은 빈 문자열). HTML 속성은 초기값이며 지운 값은 빈 상태를 유지합니다. |
| `open` | 예/아니요 | 아니요 | — | 패널이 열려 있습니까? |
| `aria-label` | 문자열 | 비어 있음 | — | 날짜 또는 시간 필드의 접근 가능한 이름 (표시되지 않은 레이블 없음). |
| `presets` | 목록 | `[]` | — | 빠른 범위, 단 범위 모드에서만 사용; 속성은 쉼표로 구분된 내장 ID 목록을 저장합니다. |
| `holidays` | 목록 | `[]` | — | 사이트에서 지정하는 특별한 날짜(C198) 목록 `{date: 'YYYY-MM-DD', kind, name?}`을 DOM 속성이나 JSON으로 전달합니다. `holiday`와 `day-off`(대체 휴일)은 주말색, `working-day`(대체 근무일)는 평일색입니다. 날짜 아래에 점을 표시하고 접근 가능한 이름에 명칭을 포함합니다. 아래 설명은 호버·포커스 또는 선택한 날을 안내합니다. 빈 목록은 일반 주말로 표시합니다. 국가별 달력은 Framework에 포함되지 않습니다. |
| `day-marks` | 객체 | `{}` | — | 각 날짜를 받는 함수 `(isoDate) -> {count?, tone?, label?} \| null` 또는 사전 `{'YYYY-MM-DD': {count?, tone?, label?}}`를 속성으로 전달합니다. HTML 속성에는 JSON 사전을 사용합니다. `count`이 1이거나 숫자가 없으면 점, 2 이상이면 숫자(99 초과는 99+)를 `tone` 색(기본 `primary`)으로 표시합니다. `count`이 1 미만이면 표시하지 않으며 높이는 유지됩니다. 접근 가능한 이름은 `label`, 없으면 현지화한 개수(‘이벤트 3개’), 그마저 없으면 ‘이벤트 있음’을 덧붙입니다. 함수의 데이터가 바뀌면 `refresh()`를 호출합니다. 새 사전이나 속성값은 자동으로 다시 그립니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 그림에 사용되는 템플릿. |
| `root-class` | 문자열 | 비어 있음 | — | 컴포넌트에 대한 CSS 클래스. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `openPanel(args: object)` | 객체 | 팝업 창을 엽니다. 필요에 따라 캘린더로 포커스를 이동합니다. |
| `closePanel(args: object)` | 객체 | 팝업 창을 닫습니다. 필요에 따라 입력 필드로 포커스를 되돌립니다. |
| `togglePanel()` | 객체 | 팝업 목록을 열거나 닫지만, 선택된 값을 변경하지 않습니다. |
| `choosePreset(args: object)` | 객체 | 빠르게 범위를 선택하는 방식입니다. 해당 날짜를 설정하고, 종료되는 달을 보여주며, 한 번에 변경 사항을 적용합니다. |
| `chooseCustomRange()` | 객체 | 빠른 범위 목록을 정리하고, 날짜 그리드로 집중을 전환합니다. |
| `refresh()` | 객체 | `day-marks` 함수의 데이터가 바뀌었을 때 날짜 표시를 다시 그립니다. `applied`를 반환합니다. |
| `setContext(context: string)` | 객체 | 달력의 컨텍스트는 날짜, 월 또는 연도를 나타냅니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | 선택된 날짜, 시간 또는 범위의 경계; 이벤트가 요소에 전송됩니다. 연결을 위한 이름. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-date>`, 계약 `smart.input-date` 버전 `1.18.1` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 다음 릴리스에서 변경될 수 있으며 제품에서 사용 중입니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 대화 상자로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. 키보드: `Tab`, `Shift+Tab`, `Enter`, `스페이스`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp`, `PageDown`. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-date` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-date` |

## 함께 보기

- [텍스트 필드](/ko/smart/forms/inputs/) — 날짜를 직접 입력할 때
- [수업 일정](/ko/components/forms/datepicker/) — 정적 마크업의 달력 스타일
- 레시피: [‘주문하기’](/ko/recipes/edit/checkout/), [‘보고서 기간’](/ko/recipes/find/report-period/)
