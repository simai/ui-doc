---
title: "세로 치수 참조표"
description: "모바일과 데스크톱에서 적용되는 글자 크기, 줄 높이, 간격, 컨트롤 높이를 단계별로 확인합니다."
---

# 세로 치수 참조표

다음 표는 [반응형 크기](/ko/guide/size-and-type/adaptive-sizing/) 규칙을 적용했을 때의 치수입니다.

글자 크기는 `--sf-text--size-*`, 줄 높이는 `--sf-text--height-*`, 간격은 `--sf-space-*` 릴리스 토큰에 대응합니다. 전체 목록은 [모든 변수](/ko/guide/colour/all-tokens/)를 참고하세요.

## 기본 척도 A–I

| 범위 | 시작값 | 증가폭 | 값 개수 | 마지막 값 |
| --- | --- | --- | --- | --- |
| A | 0 px | 1 px | 10 | 9 px |
| B | 10 px | 1 px | 10 | 19 px |
| C | 20 px | 2 px | 10 | 38 px |
| D | 40 px | 4 px | 10 | 76 px |
| E | 80 px | 8 px | 10 | 152 px |
| F | 160 px | 16 px | 10 | 304 px |
| G | 320 px | 32 px | 10 | 608 px |
| H | 640 px | 64 px | 10 | 1216 px |
| I | 1280 px | 128 px | 10 | 2432 px |

## 타이포그래피

각 쌍은 모바일 값, 데스크톱 값 순서입니다.

| 단계 | 글자 크기 | 줄 높이 |
| --- | --- | --- |
| 1/7 | a4 (4 px) / a4 (4 px) | 미지정 |
| 1/6 | a6 (6 px) / a6 (6 px) | 미지정 |
| 1/5 | a8 (8 px) / a8 (8 px) | 미지정 |
| 1/4 | b0 (10 px) / b0 (10 px) | b2 (12 px) / b2 (12 px) |
| 1/3 | b2 (12 px) / b2 (12 px) | b6 (16 px) / b6 (16 px) |
| 1/2 | b2 (12 px) / b4 (14 px) | b6 (16 px) / c0 (20 px) |
| 1 | b4 (14 px) / b6 (16 px) | c0 (20 px) / c2 (24 px) |
| 2 | b6 (16 px) / c0 (20 px) | c2 (24 px) / c4 (28 px) |
| 3 | b8 (18 px) / c2 (24 px) | c2 (24 px) / c8 (36 px) |
| 4 | c0 (20 px) / c4 (28 px) | c4 (28 px) / d0 (40 px) |
| 5 | c1 (22 px) / c6 (32 px) | c6 (32 px) / d2 (48 px) |
| 6 | c2 (24 px) / c8 (36 px) | c8 (36 px) / d3 (52 px) |
| 7 | c4 (28 px) / d0 (40 px) | d0 (40 px) / d5 (60 px) |
| 8 | c6 (32 px) / d2 (48 px) | d2 (48 px) / d8 (72 px) |
| 9 | c8 (36 px) / d4 (56 px) | d3 (52 px) / e0 (80 px) |
| 10 | d0 (40 px) / d6 (64 px) | d5 (60 px) / e2 (96 px) |
| 11 | d1 (44 px) / d8 (72 px) | d6 (64 px) / e3 (104 px) |
| 12 | d2 (48 px) / e0 (80 px) | d8 (72 px) / e5 (120 px) |

## 세로 간격

| 단계 | 모바일 / 데스크톱 |
| --- | --- |
| 0 | zero (0 px) / zero (0 px) |
| 1/4 | a4 (4 px) / a4 (4 px) |
| 1/3 | a8 (8 px) / a8 (8 px) |
| 1/2 | a8 (8 px) / b2 (12 px) |
| 1 | b2 (12 px) / b6 (16 px) |
| 2 | b6 (16 px) / c0 (20 px) |
| 3 | b6 (16 px) / c2 (24 px) |
| 4 | c2 (24 px) / c6 (32 px) |
| 5 | c6 (32 px) / d0 (40 px) |
| 6 | c6 (32 px) / d2 (48 px) |
| 7 | d0 (40 px) / d6 (64 px) |
| 8 | d2 (48 px) / e0 (80 px) |

## 컨트롤 높이

컨트롤 높이는 줄 높이에 위아래 안쪽 여백을 더한 값이며, 테두리는 이 높이에 포함됩니다. [`height` 설정](/ko/guide/size-and-type/size-ladder/#높이-설정)으로 높이 단계를 선택합니다.

| `height` | 크기 단계 | 위아래 안쪽 여백(모바일 / 데스크톱) | 높이(모바일 / 데스크톱) |
| --- | --- | --- | --- |
| `low` | 1/3 | a2 (2 px) / a4 (4 px) | 20 px / 24 px |
| `low` | 1/2 | a4 (4 px) / a4 (4 px) | 24 px / 28 px |
| `low` | 1 | a4 (4 px) / a4 (4 px) | 28 px / 32 px |
| `low` | 2 | a6 (6 px) / a6 (6 px) | 36 px / 40 px |
| `low` | 3 | b0 (10 px) / a6 (6 px) | 44 px / 48 px |
| `default` | 1/3 | a4 (4 px) / a6 (6 px) | 24 px / 28 px |
| `default` | 1/2 | a6 (6 px) / a6 (6 px) | 28 px / 32 px |
| `default` | 1 | a8 (8 px) / a8 (8 px) | 36 px / 40 px |
| `default` | 2 | b0 (10 px) / b0 (10 px) | 44 px / 48 px |
| `default` | 3 | b4 (14 px) / b0 (10 px) | 52 px / 56 px |
| `high` | 1/3 | a6 (6 px) / a8 (8 px) | 28 px / 32 px |
| `high` | 1/2 | b0 (10 px) / b0 (10 px) | 36 px / 40 px |
| `high` | 1 | b2 (12 px) / b2 (12 px) | 44 px / 48 px |
| `high` | 2 | b4 (14 px) / b4 (14 px) | 52 px / 56 px |
| `high` | 3 | c0 (20 px) / b6 (16 px) | 64 px / 68 px |
| `highest` | 1/3 | b0 (10 px) / b2 (12 px) | 36 px / 40 px |
| `highest` | 1/2 | b4 (14 px) / b4 (14 px) | 44 px / 48 px |
| `highest` | 1 | b6 (16 px) / b6 (16 px) | 52 px / 56 px |
| `highest` | 2 | c0 (20 px) / c0 (20 px) | 64 px / 68 px |
| `highest` | 3 | c3 (26 px) / c1 (22 px) | 76 px / 80 px |
