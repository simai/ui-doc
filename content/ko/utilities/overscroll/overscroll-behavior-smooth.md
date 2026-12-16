---
title: "부드러운 스크롤"
description: "앵커 링크나 스크립트로 이동할 때 부드럽게 스크롤할지 설정합니다."
---

# 부드러운 스크롤

`scroll-smooth`와 `scroll-auto` 클래스는 `scroll-behavior`를 설정합니다. 앵커 링크나 스크립트로 이동할 때 브라우저가 영역을 부드럽게 스크롤할지, 즉시 이동할지 결정합니다. Framework 기본 스타일은 모든 요소에 부드러운 스크롤을 적용하므로, 보통은 이를 해제하는 `scroll-auto`가 필요합니다.

## 예제

두 영역에서 ‘75% 아래로’ 버튼을 눌러 보세요. 같은 스크립트를 실행하며 카운터에 걸린 시간이 표시됩니다.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="즉시 스크롤과 부드러운 스크롤"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 부드러운 스크롤을 끄는 경우

목차 링크를 따라 이동할 때 부드러운 스크롤은 이동 방향을 이해하는 데 도움이 됩니다. 메시지 목록을 맨 아래로 유지하거나 로그 또는 긴 표의 특정 행으로 자주 이동하는 스크립트에는 즉시 이동이 적합합니다.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- 스크립트가 맨 아래에 유지하는 피드 -->
</div>
```

### 페이지 전체

페이지 안의 앵커 링크에 적용하려면 루트 요소에 클래스를 추가하세요.

```html
<html class="scroll-auto">
```

`scroll-smooth`는 앞에서 해제한 부드러운 스크롤을 다시 적용합니다.

## 제약 사항

- 마우스 휠, 키보드, 터치 제스처로 스크롤할 때의 움직임은 브라우저와 운영체제가 결정하므로 이 클래스는 영향을 주지 않습니다.
- 스크립트가 `scrollTo` 또는 `scrollIntoView`에 `behavior`를 전달하면 스크립트가 동작을 결정하므로 클래스는 적용되지 않습니다.
- 시스템의 모션 감소 설정(`prefers-reduced-motion`)을 켜도 부드러운 스크롤은 자동으로 꺼지지 않습니다. 프로젝트 스타일에서 `prefers-reduced-motion: reduce` 미디어 쿼리로 `scroll-behavior: auto`를 지정하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [스크롤 동작](/ko/utilities/overscroll/overscroll-behavior/)
- [스크롤 바깥 여백](/ko/utilities/overscroll/scroll-margin/)
