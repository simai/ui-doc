---
title: "Abstandswerte"
description: "Werte der Skala --sf-space-* für schmale und breite Ansichten, jeweils als Größenstufe und in Pixeln."
---

# Abstandswerte

Auf einem schmalen Bildschirm sind die einzelnen Abstände kleiner als auf einem breiten. Ihre Werte stammen aus der [Grundwertskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala).

Auf dem Desktop entsprechen die Grundstufe `1` und die Standardschrift jeweils 16 px. Auf Mobilgeräten beträgt der Grundabstand 12 px, die Standardschrift dagegen 14 px. Kleinere Abstandsstufen werden als Brüche angegeben, größere als ganze Zahlen.

## Einsatzbereich

In der Tabelle können Sie den genauen Wert einer Stufe nachschlagen oder zu einem vorgegebenen Abstand aus dem Entwurf die passende Stufe finden.

## Beispiel

`--sf-space-1` beträgt auf einem schmalen Bildschirm 12 px, auf einem breiten 16 px. Das entspricht den Stufen `b2` und `b6` derselben Skala.

```css
.card {
    padding: var(--sf-space-1);
}
```

## Wertetabelle

Die Pixel werden bei `1rem = 16px` angegeben. Die Grenze zwischen den Spalten ist der Kontrollpunkt `lg` (60rem).

| Stufe | Bis `lg` |  | Ab `lg` |  |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## Was Sie vermeiden sollten

Setzen Sie keine Pixel anstatt der Stufe: Die Stufe ändert sich gemeinsam mit der Bildschirmbreite, die Anzahl jedoch nicht. Fügen Sie keine eigene numerische Skala über diese hinzu – sonst erscheinen in dem Projekt zwei Reihen von Intervallen, die man manuell abstimmen muss.
