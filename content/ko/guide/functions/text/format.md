---
title: "날짜, 숫자, 파일 크기"
description: "SF.format으로 날짜, 상대 시간, 숫자, 금액, 파일 크기를 페이지 언어에 맞게 표시합니다."
---

# 날짜, 숫자, 파일 크기

`SF.format`은 브라우저의 `Intl`을 사용해 날짜, 상대 시간, 숫자, 금액, 파일 크기를 표시합니다. 같은 날짜라도 한국어에서는 연·월·일 순서로, 미국 영어에서는 ‘Nov 3, 2026’처럼 표시됩니다. 값이 표시되는 노드의 언어를 따르므로 한국어 페이지 안에서도 `lang="en"`인 영역에는 영어 날짜가 나타납니다. Framework 컴포넌트에도 같은 규칙이 적용됩니다.

## 호출 방법

```js
const {format} = window.SF;
format.date(at, {node});                              // 날짜
format.date(at, {node, date: 'long', time: 'short'}); // 긴 날짜와 짧은 시간
format.relativeDay(at, {node});                       // 오늘, 어제, 요일 또는 날짜
format.relativeTime(at, {node});                      // 예: 5분 전
format.number(12345, 'currency-KRW', {node});         // 예: ₩12,345
format.fileSize(1468006, {node});                     // 예: 1.4 MB
```

표시 언어를 직접 지정하려면 `locale`을 전달하세요. 생략하면 `node`에 적용되는 언어를 사용합니다. 예를 들어 상위 요소에 `lang`이 지정돼 있으면 해당 영역의 언어를 따릅니다.

| 멤버 | 동작 |
|:---|:---|
| `date(value, {date, time, intl})` | 날짜와 시간을 표시합니다. `date`와 `time`에는 `'short'`, `'medium'`, `'long'`을 지정하며 날짜의 기본값은 `'medium'`입니다. `null`을 지정한 부분은 생략합니다. `intl`로 Intl 옵션을 직접 전달할 수 있습니다. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | 사용자의 시간대에서 달력 날짜를 비교해 오늘, 어제, 내일, 일주일 이내의 요일 또는 날짜를 표시합니다. `weekday: false`는 요일 표시를 끕니다. `capital: true`는 대소문자가 있는 언어에서 첫 글자를 대문자로 표시합니다. `today`, `yesterday`, `tomorrow`로 문구를 바꿀 수 있습니다. |
| `msUntilNextDay(now)` | 사용자의 시간대에서 다음 자정까지 남은 밀리초를 반환합니다. 자정이 되면 오늘이 어제가 됩니다. |
| `relativeTime(value, {now})` | ‘5분 전’, ‘2시간 후’처럼 기준 시각과의 차이를 표시합니다. |
| `dayOffset(value, {now})` | 달력 날짜 차이를 반환합니다. 오늘은 `0`, 어제는 `-1`입니다. |
| `number(value, format, {step, grouping, gap})` | `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<code>`, `unit-<unit>` 형식으로 숫자를 표시합니다. `grouping: false`로 자릿수 구분 기호를 생략합니다. |
| `numberOptions(format, step)` | 지정한 숫자 형식에 해당하는 Intl 옵션을 반환합니다. |
| `fileSize(size, {units})` | 파일 크기를 B, KB, MB, GB 단위로 표시합니다. `units` 배열로 단위 이름을 지정할 수 있습니다. |
| `locale({locale, node})` | 값 표시에 사용할 로캘을 반환합니다. 지역 코드가 있으면 함께 반환합니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

스크립트가 같은 값을 한국어 영역과 영어 영역에 각각 표시합니다. 두 영역의 `lang` 속성에 따라 날짜 표기와 상대 시간 문구가 달라집니다.

:::example {id="guide/functions/format" label="날짜, 숫자, 파일 크기" preview=sandbox log_console=true}
:::

## 주의할 점

- 날짜가 없거나 값이 `NaN`, `null`이면 빈 문자열을 표시합니다. 숫자 대신 기호를 표시하려면 `format.number(NaN, 'number', {gap: '—'})`처럼 지정하세요.
- 알 수 없는 형식 이름은 `number`로 처리합니다. 지원하지 않는 통화나 단위는 일반 숫자로 표시합니다.
- 상대 날짜는 자정에 바뀝니다. 날짜를 표시하는 컴포넌트는 `msUntilNextDay()`에 1초를 더한 시간에 타이머를 맞추고 레이블을 갱신합니다.
- Framework와 함께 빌드하는 컴포넌트는 `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js`, `core/js/format-file-size.js`에서 필요한 함수만 가져올 수 있습니다. 모듈을 가져오는 것만으로 페이지가 바뀌지는 않습니다.

## 관련 문서

- [인터페이스 언어](/ko/guide/size-and-type/language/) — 페이지 안에서 각 영역의 언어를 결정하는 방식입니다.
- [컴포넌트 문구](/ko/guide/functions/text/page-text/) — 노드의 언어에 맞는 문구를 가져옵니다.
