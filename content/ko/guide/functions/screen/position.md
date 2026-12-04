---
title: "기준 요소에 맞춰 패널 배치하기"
description: "SF.Position으로 버튼이나 입력 필드 옆에 패널을 배치하고, 창 가장자리에서 방향과 위치를 자동으로 조정합니다."
---

# 기준 요소에 맞춰 패널 배치하기

Framework의 드롭다운, 메뉴, 날짜 선택기와 툴팁은 기준 요소의 지정한 쪽에 열립니다. 공간이 부족하면 반대쪽으로 열리거나 창 안쪽으로 이동합니다. 프로젝트 전용 패널에도 `SF.Position`을 사용하면 스크롤하거나 창 크기를 바꿀 때 기준 요소를 따라가게 할 수 있습니다.

## 호출 방법

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update(); // 지금 위치를 다시 계산
anchored.side;           // 실제로 패널이 배치된 쪽
anchored.stop();         // 연결 해제
```

| 옵션 | 동작 |
|:---|:---|
| `side` | 기준 요소의 어느 쪽에 배치할지 지정합니다. 기본값은 `block-end`(가로쓰기에서 아래쪽)이며 `block-start`, `inline-start`, `inline-end`도 지원합니다. 오른쪽에서 왼쪽으로 쓰면 인라인 방향이 반대로 적용됩니다. |
| `align` | 기준 요소의 가장자리를 따라 `start`(기본값), `center`, `end`로 정렬합니다. |
| `offset` | 기준 요소와의 간격입니다. 픽셀 수나 CSS 길이를 지정하며 CSS 변수도 사용할 수 있습니다. 기본값은 `var(--sf-space-1\/4)`입니다. |
| `alignmentOffset` | 기준 요소의 가장자리를 따라 위치를 이동합니다. |
| `padding` | 창 가장자리와의 최소 간격입니다. 기본값은 `var(--sf-space-1\/2)`입니다. |
| `flip`, `shift` | 공간이 부족하면 반대쪽으로 배치하거나 창 안쪽으로 이동합니다. 둘 다 기본적으로 켜져 있습니다. |
| `matchWidth` | 패널의 너비를 기준 요소의 너비에 맞춥니다. |
| `fitHeight` | 창의 남은 공간에 맞춰 패널 높이를 제한합니다. 기본적으로 켜져 있습니다. |
| `autoUpdate` | 스크롤과 크기 변화를 감지합니다. 기본적으로 켜져 있습니다. |
| `topLayer` | 연결된 동안 패널을 페이지의 최상위 레이어에 올립니다. 기본적으로 켜져 있습니다. |
| `onPosition({side, placement, x, y})` | 위치를 계산할 때마다 호출됩니다. |

`anchor`는 `{update(), stop(), side}`를 반환합니다. 연결된 패널의 `data-sf-side`에는 현재 방향이 표시됩니다. `stop()`을 호출하면 연결 과정에서 바뀐 스타일을 복원하고 패널을 최상위 레이어에서 내립니다.

`resolveLength(value, context)`는 CSS 길이를 픽셀로 변환합니다. `logicalSide`와 `physicalPlacement`는 논리적 방향과 화면 배치 방향을 변환합니다. `anchorReference`, `referenceRect`, `liftToTopLayer`는 `anchor`가 내부에서 사용하는 기능입니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

프레임 안을 스크롤해 보세요. 패널은 한 번만 연결해도 ‘기준 버튼’을 따라갑니다. 아래쪽 공간이 부족하면 버튼 위로 열리고 오른쪽 가장자리에서는 안쪽으로 이동합니다. 패널에는 마지막으로 계산된 배치 방향이 표시됩니다. JavaScript 탭에서 `SF.Position.anchor` 호출을 확인할 수 있습니다.

:::example {id="guide/functions/position" label="버튼 옆에 패널 배치하기" preview=sandbox log_console=true}
:::

## 주의할 점

- `sf-button`처럼 `display: contents`인 스마트 요소에는 자체 레이아웃 상자가 없습니다. 이 경우 내부에 렌더링한 요소를 기준으로 측정합니다.
- 기준이 DOM 요소가 아니거나 패널이 HTML 요소가 아니면 `anchor`는 `TypeError`를 발생시킵니다. 알 수 없는 방향이나 정렬 값을 지정하면 `update()`의 프로미스가 `TypeError`로 거부됩니다.
- 패널 스타일에서 지정한 너비와 높이 제한은 유지됩니다. 창에 맞추기 위해 그보다 더 줄어들 수 있습니다.

## 관련 문서

- [창과 패널](/ko/guide/smart-components/layers/) — 최상위 레이어와 패널의 표시 순서입니다.
- [팝오버](/ko/smart/overlays/popover/) — 기준 요소 옆에 표시하는 패널 컴포넌트입니다.
