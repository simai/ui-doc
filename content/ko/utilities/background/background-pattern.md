---
title: "배경 패턴"
description: "내장 이미지를 반복해 별도 파일 없이 요소의 배경을 작은 무늬로 채웁니다."
---

# 배경 패턴

`pattern-1` … `pattern-9` 클래스는 줄무늬, 체크, 점무늬 등으로 배경을 채웁니다. 무늬는 CSS에 내장되어 별도 이미지 파일이 필요 없습니다. 배경 질감, 자리표시자나 장식 띠에 사용하세요.

## 예제

### 패턴

밝은 배경 위의 아홉 가지 무늬입니다. 각 예제 아래에 패턴 클래스를 표시했습니다.

:::example {id="utilities/background/background-pattern" label="pattern-1 … pattern-9"}
:::

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 적용됩니다. 뷰포트 너비가 `md`, `xl`에 도달할 때마다 패턴이 바뀝니다.

:::example {id="utilities/background/background-pattern-responsive" label="화면 너비별 패턴"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `pattern-dots` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); :where(.pattern-dots, .pattern-grid, .pattern-cross, .pattern-grain, .pattern-hatch, .pattern-checker) { position: relative; isolation: isolate }; 적용 시작 너비 lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: radial-gradient(circle at center, #000 0 var(--sf-px), transparent calc(var(--sf-px) * 1.6)); --sf-pattern--size: var(--sf-space-1); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%); :is(.pattern-dots, .pattern-grid, .pattern-cross, .pattern-grain, .pattern-hatch, .pattern-checker)::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit }; :is(.pattern-dots, .pattern-grid, .pattern-cross, .pattern-hatch, .pattern-checker)::before { background-color: var(--sf-pattern--color); mask-image: var(--sf-pattern--tile), var(--sf-pattern--fade); mask-size: var(--sf-pattern--size) var(--sf-pattern--size), 100% 100%; mask-repeat: repeat, no-repeat; mask-position: center, 0 0; mask-composite: intersect }` | — |
| `pattern-grid` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); 적용 시작 너비 lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M0 8H16M8 0V16%27 stroke=%27%23000%27 stroke-width=%271%27 vector-effect=%27non-scaling-stroke%27 shape-rendering=%27crispEdges%27 fill=%27none%27/%3E%3C/svg%3E"); --sf-pattern--size: var(--sf-space-4); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%)` | — |
| `pattern-cross` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); 적용 시작 너비 lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3E%3Cpath d=%27M5 8H11M8 5V11%27 stroke=%27%23000%27 stroke-width=%271%27 vector-effect=%27non-scaling-stroke%27 shape-rendering=%27crispEdges%27 fill=%27none%27/%3E%3C/svg%3E"); --sf-pattern--size: var(--sf-space-5); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%)` | — |
| `pattern-grain` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); 적용 시작 너비 lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27180%27 height=%27180%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix values=%270 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.2 -0.9%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url%28%23n%29%27/%3E%3C/svg%3E"); --sf-pattern--size: auto; --sf-pattern--fade: linear-gradient(#000, #000); .pattern-grain::after { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit }; .pattern-grain::after { background-color: var(--sf-pattern--color); mask-image: var(--sf-pattern--tile), var(--sf-pattern--fade); mask-size: var(--sf-pattern--size) var(--sf-pattern--size), 100% 100%; mask-repeat: repeat, no-repeat; mask-position: center, 0 0; mask-composite: intersect }; .pattern-grain::before { background-image: radial-gradient(120% 90% at 15% 0%, var(--sf-pattern--glow), transparent 60%), radial-gradient(90% 80% at 100% 100%, var(--sf-pattern--glow-weak), transparent 55%); mask-image: var(--sf-pattern--fade) }` | — |
| `pattern-hatch` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); 적용 시작 너비 lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 8 8%27%3E%3Cpath d=%27M-1 1L1 -1M0 8L8 0M7 9L9 7%27 stroke=%27%23000%27 stroke-width=%271.25%27 vector-effect=%27non-scaling-stroke%27 stroke-linecap=%27square%27 fill=%27none%27/%3E%3C/svg%3E"); --sf-pattern--size: var(--sf-space-1/2); --sf-pattern--fade: linear-gradient(#000, #000)` | — |
| `pattern-checker` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24)); --sf-pattern--color: var(--sf-pattern--color-12); --sf-pattern--clear: 66% 66%; --sf-pattern--glow: light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-50--alfa-16)); 적용 시작 너비 lg: --sf-pattern--clear: 48% 42%; --sf-pattern--tile: conic-gradient(#000 0,#000 25%, transparent 0,transparent 50%, #000 0,#000 75%, transparent 0); --sf-pattern--size: var(--sf-space-2); --sf-pattern--fade: linear-gradient(#000, #000); --sf-pattern--tile: conic-gradient(#000 0 25%, transparent 0 50%, #000 0 75%, transparent 0)` | — |
| `pattern-color-neutral` | `--sf-pattern--color-8: light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8)); --sf-pattern--color-12: light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12)); --sf-pattern--color-16: light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16)); --sf-pattern--color-24: light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` | — |
| `pattern-color-{값}` | `--sf-pattern--color-8: light-dark(var(--sf-{값}-50--alfa-8), var(--sf-{값}-50--alfa-16)); --sf-pattern--color-12: light-dark(var(--sf-{값}-50--alfa-12), var(--sf-{값}-50--alfa-20)); --sf-pattern--color-16: light-dark(var(--sf-{값}-50--alfa-16), var(--sf-{값}-50--alfa-24)); --sf-pattern--color-24: light-dark(var(--sf-{값}-50--alfa-24), var(--sf-{값}-50--alfa-32)); --sf-pattern--glow: light-dark(var(--sf-{값}-50--alfa-16), var(--sf-{값}-50--alfa-24)); --sf-pattern--glow-weak: light-dark(var(--sf-{값}-50--alfa-8), var(--sf-{값}-50--alfa-16))` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` |
| `pattern-strength-{값}` | `--sf-pattern--color: var(--sf-pattern--color-{값})` | `8`, `12`, `16`, `24` |
| `pattern-size-{값}` | `--sf-pattern--size: var(--sf-space-{값})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `pattern-fade-none` | `--sf-pattern--fade: linear-gradient(#000, #000)` | — |
| `pattern-fade-spot` | `--sf-pattern--fade: radial-gradient(ellipse 70% 70% at 50% 40%, #000 0%, transparent 75%)` | — |
| `pattern-fade-clear` | `--sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0,transparent 45%, #000 100%); --sf-pattern--fade: radial-gradient(ellipse var(--sf-pattern--clear) at 50% 46%, transparent 0 45%, #000 100%)` | — |
| `pattern-fade-down` | `--sf-pattern--fade: linear-gradient(to bottom, #000 0%, transparent 85%)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:pattern-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-neutral-50--alfa-8` | `rgba(118,119,124,0.07843)` |
| `--sf-neutral-90--alfa-8` | `rgba(227,226,231,0.07843)` |
| `--sf-neutral-50--alfa-12` | `rgba(118,119,124,0.12157)` |
| `--sf-neutral-90--alfa-12` | `rgba(227,226,231,0.12157)` |
| `--sf-neutral-50--alfa-16` | `rgba(118,119,124,0.16078)` |
| `--sf-neutral-90--alfa-16` | `rgba(227,226,231,0.16078)` |
| `--sf-neutral-50--alfa-24` | `rgba(118,119,124,0.23922)` |
| `--sf-neutral-90--alfa-24` | `rgba(227,226,231,0.23922)` |
| `--sf-primary-50--alfa-16` | `rgba(0,115,237,0.16078)` |
| `--sf-primary-50--alfa-24` | `rgba(0,115,237,0.23922)` |
| `--sf-primary-50--alfa-8` | `rgba(0,115,237,0.07843)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); 적용 시작 너비 lg: var(--sf-b6)` |
| `--sf-space-4` | `var(--sf-c2); 적용 시작 너비 lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d0)` |
| `--sf-space-1/2` | `0.5rem; 적용 시작 너비 lg: 0.75rem` |
| `--sf-space-2` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c0)` |
| `--sf-primary-50--alfa-12` | `rgba(0,115,237,0.12157)` |
| `--sf-primary-50--alfa-20` | `rgba(0,115,237,0.2)` |
| `--sf-primary-50--alfa-32` | `rgba(0,115,237,0.32157)` |
| `--sf-secondary-50--alfa-8` | `rgba(108,119,145,0.07843)` |
| `--sf-secondary-50--alfa-16` | `rgba(108,119,145,0.16078)` |
| `--sf-secondary-50--alfa-12` | `rgba(108,119,145,0.12157)` |
| `--sf-secondary-50--alfa-20` | `rgba(108,119,145,0.2)` |
| `--sf-secondary-50--alfa-24` | `rgba(108,119,145,0.23922)` |
| `--sf-secondary-50--alfa-32` | `rgba(108,119,145,0.32157)` |
| `--sf-tertiary-50--alfa-8` | `rgba(151,101,160,0.07843)` |
| `--sf-tertiary-50--alfa-16` | `rgba(151,101,160,0.16078)` |
| `--sf-tertiary-50--alfa-12` | `rgba(151,101,160,0.12157)` |
| `--sf-tertiary-50--alfa-20` | `rgba(151,101,160,0.2)` |
| `--sf-tertiary-50--alfa-24` | `rgba(151,101,160,0.23922)` |
| `--sf-tertiary-50--alfa-32` | `rgba(151,101,160,0.32157)` |
| `--sf-error-50--alfa-8` | `var(--sf-red-50--alfa-8)` |
| `--sf-error-50--alfa-16` | `var(--sf-red-50--alfa-16)` |
| `--sf-error-50--alfa-12` | `var(--sf-red-50--alfa-12)` |
| `--sf-error-50--alfa-20` | `var(--sf-red-50--alfa-20)` |
| `--sf-error-50--alfa-24` | `var(--sf-red-50--alfa-24)` |
| `--sf-error-50--alfa-32` | `var(--sf-red-50--alfa-32)` |
| `--sf-warning-50--alfa-8` | `var(--sf-amber-50--alfa-8)` |
| `--sf-warning-50--alfa-16` | `var(--sf-amber-50--alfa-16)` |
| `--sf-warning-50--alfa-12` | `var(--sf-amber-50--alfa-12)` |
| `--sf-warning-50--alfa-20` | `var(--sf-amber-50--alfa-20)` |
| `--sf-warning-50--alfa-24` | `var(--sf-amber-50--alfa-24)` |
| `--sf-warning-50--alfa-32` | `var(--sf-amber-50--alfa-32)` |
| `--sf-success-50--alfa-8` | `var(--sf-green-50--alfa-8)` |
| `--sf-success-50--alfa-16` | `var(--sf-green-50--alfa-16)` |
| `--sf-success-50--alfa-12` | `var(--sf-green-50--alfa-12)` |
| `--sf-success-50--alfa-20` | `var(--sf-green-50--alfa-20)` |
| `--sf-success-50--alfa-24` | `var(--sf-green-50--alfa-24)` |
| `--sf-success-50--alfa-32` | `var(--sf-green-50--alfa-32)` |
| `--sf-info-50--alfa-8` | `var(--sf-blue-50--alfa-8)` |
| `--sf-info-50--alfa-16` | `var(--sf-blue-50--alfa-16)` |
| `--sf-info-50--alfa-12` | `var(--sf-blue-50--alfa-12)` |
| `--sf-info-50--alfa-20` | `var(--sf-blue-50--alfa-20)` |
| `--sf-info-50--alfa-24` | `var(--sf-blue-50--alfa-24)` |
| `--sf-info-50--alfa-32` | `var(--sf-blue-50--alfa-32)` |
| `--sf-red-50--alfa-8` | `rgba(223,54,47,0.07843)` |
| `--sf-red-50--alfa-16` | `rgba(223,54,47,0.16078)` |
| `--sf-red-50--alfa-12` | `rgba(223,54,47,0.12157)` |
| `--sf-red-50--alfa-20` | `rgba(223,54,47,0.2)` |
| `--sf-red-50--alfa-24` | `rgba(223,54,47,0.23922)` |
| `--sf-red-50--alfa-32` | `rgba(223,54,47,0.32157)` |
| `--sf-orange-50--alfa-8` | `rgba(194,87,19,0.07843)` |
| `--sf-orange-50--alfa-16` | `rgba(194,87,19,0.16078)` |
| `--sf-orange-50--alfa-12` | `rgba(194,87,19,0.12157)` |
| `--sf-orange-50--alfa-20` | `rgba(194,87,19,0.2)` |
| `--sf-orange-50--alfa-24` | `rgba(194,87,19,0.23922)` |
| `--sf-orange-50--alfa-32` | `rgba(194,87,19,0.32157)` |
| `--sf-amber-50--alfa-8` | `rgba(178,99,0,0.07843)` |
| `--sf-amber-50--alfa-16` | `rgba(178,99,0,0.16078)` |
| `--sf-amber-50--alfa-12` | `rgba(178,99,0,0.12157)` |
| `--sf-amber-50--alfa-20` | `rgba(178,99,0,0.2)` |
| `--sf-amber-50--alfa-24` | `rgba(178,99,0,0.23922)` |
| `--sf-amber-50--alfa-32` | `rgba(178,99,0,0.32157)` |
| `--sf-yellow-50--alfa-8` | `rgba(147,115,0,0.07843)` |
| `--sf-yellow-50--alfa-16` | `rgba(147,115,0,0.16078)` |
| `--sf-yellow-50--alfa-12` | `rgba(147,115,0,0.12157)` |
| `--sf-yellow-50--alfa-20` | `rgba(147,115,0,0.2)` |
| `--sf-yellow-50--alfa-24` | `rgba(147,115,0,0.23922)` |
| `--sf-yellow-50--alfa-32` | `rgba(147,115,0,0.32157)` |
| `--sf-lime-50--alfa-8` | `rgba(109,127,0,0.07843)` |
| `--sf-lime-50--alfa-16` | `rgba(109,127,0,0.16078)` |
| `--sf-lime-50--alfa-12` | `rgba(109,127,0,0.12157)` |
| `--sf-lime-50--alfa-20` | `rgba(109,127,0,0.2)` |
| `--sf-lime-50--alfa-24` | `rgba(109,127,0,0.23922)` |
| `--sf-lime-50--alfa-32` | `rgba(109,127,0,0.32157)` |
| `--sf-green-50--alfa-8` | `rgba(25,138,39,0.07843)` |
| `--sf-green-50--alfa-16` | `rgba(25,138,39,0.16078)` |
| `--sf-green-50--alfa-12` | `rgba(25,138,39,0.12157)` |
| `--sf-green-50--alfa-20` | `rgba(25,138,39,0.2)` |
| `--sf-green-50--alfa-24` | `rgba(25,138,39,0.23922)` |
| `--sf-green-50--alfa-32` | `rgba(25,138,39,0.32157)` |
| `--sf-teal-50--alfa-8` | `rgba(0,135,109,0.07843)` |
| `--sf-teal-50--alfa-16` | `rgba(0,135,109,0.16078)` |
| `--sf-teal-50--alfa-12` | `rgba(0,135,109,0.12157)` |
| `--sf-teal-50--alfa-20` | `rgba(0,135,109,0.2)` |
| `--sf-teal-50--alfa-24` | `rgba(0,135,109,0.23922)` |
| `--sf-teal-50--alfa-32` | `rgba(0,135,109,0.32157)` |
| `--sf-cyan-50--alfa-8` | `rgba(0,132,141,0.07843)` |
| `--sf-cyan-50--alfa-16` | `rgba(0,132,141,0.16078)` |
| `--sf-cyan-50--alfa-12` | `rgba(0,132,141,0.12157)` |
| `--sf-cyan-50--alfa-20` | `rgba(0,132,141,0.2)` |
| `--sf-cyan-50--alfa-24` | `rgba(0,132,141,0.23922)` |
| `--sf-cyan-50--alfa-32` | `rgba(0,132,141,0.32157)` |
| `--sf-sky-50--alfa-8` | `rgba(0,128,173,0.07843)` |
| `--sf-sky-50--alfa-16` | `rgba(0,128,173,0.16078)` |
| `--sf-sky-50--alfa-12` | `rgba(0,128,173,0.12157)` |
| `--sf-sky-50--alfa-20` | `rgba(0,128,173,0.2)` |
| `--sf-sky-50--alfa-24` | `rgba(0,128,173,0.23922)` |
| `--sf-sky-50--alfa-32` | `rgba(0,128,173,0.32157)` |
| `--sf-blue-50--alfa-8` | `rgba(51,117,217,0.07843)` |
| `--sf-blue-50--alfa-16` | `rgba(51,117,217,0.16078)` |
| `--sf-blue-50--alfa-12` | `rgba(51,117,217,0.12157)` |
| `--sf-blue-50--alfa-20` | `rgba(51,117,217,0.2)` |
| `--sf-blue-50--alfa-24` | `rgba(51,117,217,0.23922)` |
| `--sf-blue-50--alfa-32` | `rgba(51,117,217,0.32157)` |
| `--sf-indigo-50--alfa-8` | `rgba(104,106,222,0.07843)` |
| `--sf-indigo-50--alfa-16` | `rgba(104,106,222,0.16078)` |
| `--sf-indigo-50--alfa-12` | `rgba(104,106,222,0.12157)` |
| `--sf-indigo-50--alfa-20` | `rgba(104,106,222,0.2)` |
| `--sf-indigo-50--alfa-24` | `rgba(104,106,222,0.23922)` |
| `--sf-indigo-50--alfa-32` | `rgba(104,106,222,0.32157)` |
| `--sf-violet-50--alfa-8` | `rgba(140,95,210,0.07843)` |
| `--sf-violet-50--alfa-16` | `rgba(140,95,210,0.16078)` |
| `--sf-violet-50--alfa-12` | `rgba(140,95,210,0.12157)` |
| `--sf-violet-50--alfa-20` | `rgba(140,95,210,0.2)` |
| `--sf-violet-50--alfa-24` | `rgba(140,95,210,0.23922)` |
| `--sf-violet-50--alfa-32` | `rgba(140,95,210,0.32157)` |
| `--sf-purple-50--alfa-8` | `rgba(168,86,186,0.07843)` |
| `--sf-purple-50--alfa-16` | `rgba(168,86,186,0.16078)` |
| `--sf-purple-50--alfa-12` | `rgba(168,86,186,0.12157)` |
| `--sf-purple-50--alfa-20` | `rgba(168,86,186,0.2)` |
| `--sf-purple-50--alfa-24` | `rgba(168,86,186,0.23922)` |
| `--sf-purple-50--alfa-32` | `rgba(168,86,186,0.32157)` |
| `--sf-pink-50--alfa-8` | `rgba(190,78,143,0.07843)` |
| `--sf-pink-50--alfa-16` | `rgba(190,78,143,0.16078)` |
| `--sf-pink-50--alfa-12` | `rgba(190,78,143,0.12157)` |
| `--sf-pink-50--alfa-20` | `rgba(190,78,143,0.2)` |
| `--sf-pink-50--alfa-24` | `rgba(190,78,143,0.23922)` |
| `--sf-pink-50--alfa-32` | `rgba(190,78,143,0.32157)` |
| `--sf-brown-50--alfa-8` | `rgba(162,106,71,0.07843)` |
| `--sf-brown-50--alfa-16` | `rgba(162,106,71,0.16078)` |
| `--sf-brown-50--alfa-12` | `rgba(162,106,71,0.12157)` |
| `--sf-brown-50--alfa-20` | `rgba(162,106,71,0.2)` |
| `--sf-brown-50--alfa-24` | `rgba(162,106,71,0.23922)` |
| `--sf-brown-50--alfa-32` | `rgba(162,106,71,0.32157)` |
| `--sf-gray-50--alfa-8` | `rgba(119,119,119,0.07843)` |
| `--sf-gray-50--alfa-16` | `rgba(119,119,119,0.16078)` |
| `--sf-gray-50--alfa-12` | `rgba(119,119,119,0.12157)` |
| `--sf-gray-50--alfa-20` | `rgba(119,119,119,0.2)` |
| `--sf-gray-50--alfa-24` | `rgba(119,119,119,0.23922)` |
| `--sf-gray-50--alfa-32` | `rgba(119,119,119,0.32157)` |
| `--sf-space-1/4` | `0.25rem; 적용 시작 너비 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 적용 시작 너비 lg: var(--sf-a8)` |
| `--sf-space-3` | `var(--sf-b6); 적용 시작 너비 lg: var(--sf-c2)` |
| `--sf-space-6` | `var(--sf-c6); 적용 시작 너비 lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); 적용 시작 너비 lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); 적용 시작 너비 lg: var(--sf-e0)` |

CSS에서 클래스 이름의 슬래시는 `var(--sf-space-1\/2)`처럼 이스케이프합니다.

## 사용 방법

| 클래스 | 패턴 |
| :--- | :--- |
| `pattern-1` | 한 픽셀씩 건너 그리는 세로줄 |
| `pattern-2` | 한 픽셀씩 건너 그리는 가로줄 |
| `pattern-3` | 2픽셀 간격의 점 |
| `pattern-4` | 1픽셀 바둑판무늬 |
| `pattern-5` | 4×4픽셀 타일 안의 점 여섯 개 |
| `pattern-6` | 4픽셀 간격의 성긴 점 |
| `pattern-7` | 4픽셀 간격의 2×2 사각형 |
| `pattern-8` | 4픽셀 간격의 선으로 그린 3×3 도형 |
| `pattern-9` | 4픽셀 간격의 3×3 사각형 |

패턴은 요소 뒤의 배경 위에 검은색으로 그려집니다. 패턴 클래스가 요소 자체의 배경색을 초기화하므로 바탕색은 부모에 지정하세요.

```html
<div class="bg-surface-card radius-1 overflow-hidden">
  <div class="pattern-4 h-e0"></div>
</div>
```

## 제약 사항

- 패턴 색상은 변경할 수 없고 테마에 따라 바뀌지 않습니다. 어두운 바탕에서는 보이지 않습니다.
- 이 클래스가 `background` 속성 전체를 설정하므로 같은 요소의 배경색은 표시되지 않습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [줄무늬](/ko/utilities/stripes/stripes/)
- [배경 반복](/ko/utilities/background/background-repeat/)
