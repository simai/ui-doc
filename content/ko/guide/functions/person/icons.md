---
title: "아이콘 선택"
description: "SF.icons.choices에서 섹션, 메뉴 항목, 대시보드 타일에 사용할 아이콘 목록을 가져옵니다."
---

# 아이콘 선택

사용자가 섹션, 메뉴 항목, 대시보드 타일을 나타낼 아이콘을 고를 때는 용도에 맞는 후보를 보여 주세요. `SF.icons.choices`는 모든 세트가 공유하는 아이콘 목록입니다. 항목의 종류, 담당자, 시점, 비용, 구성 요소 등 의미가 비슷한 아이콘이 함께 배치돼 있습니다. 드롭다운 안에 격자로 표시할 수 있습니다.

## 호출 방법

```js
SF.icons.choices;        // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length; // 선택할 수 있는 아이콘 수
```

| 멤버 | 설명 |
|:---|:---|
| `choices` | Material Symbols 아이콘 이름을 담은 변경할 수 없는 배열입니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

드롭다운을 열고 아이콘을 선택하세요. 격자의 각 항목은 `SF.icons.choices`로 만들며 종류는 `icon`입니다. 로그에는 선택한 아이콘의 이름이 표시됩니다.

:::example {id="guide/functions/icons" label="아이콘 선택" preview=sandbox log_console=true}
:::

## 주의할 점

- 원본 배열은 동결돼 있습니다. 목록을 확장하려면 `[...SF.icons.choices, 'rocket']`처럼 복사본을 만드세요.
- 배열 항목은 아이콘 식별자입니다. 스크린 리더가 읽을 항목 레이블은 페이지에서 제공합니다.

## 관련 문서

- [드롭다운](/ko/smart/navigation/dropdown/) — 격자 레이아웃과 아이콘 항목입니다.
- [아이콘](/ko/components/content/icons/) — 아이콘 폰트와 로더의 로딩 방식입니다.
