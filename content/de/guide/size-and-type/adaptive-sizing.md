---
title: "Adaptive Größen"
description: "Eine adaptive Größe hat zwei Werte: einen für die mobile Ansicht und einen für den Desktop."
---

# Adaptive Größen

Eine adaptive Größe hat einen Wert für Mobilgeräte und einen für den Desktop. Der Wechsel erfolgt automatisch. Die Komponente braucht dafür keine eigenen Media Queries.

## Zwei Modi

Das Framework verfügt über zwei Ansichtsmodi: **mobile** und **tischbasierende**. Die Grenze liegt bei der Breite des Fensters `60rem`, genauso wie beim Präfix `lg` (vgl. [Bildschirmbreite: Kontrollpunkte](/de/guide/utilities/conditions/#bildschirmbreite-und-haltepunkte)). Der Modus wechselt genau einmal; Zwischenschritte existieren nicht.

Die adaptive Stufe speichert ein Paar von Werten: ein Wert für den mobilen und ein Wert für den Desktop-Modus. Der Komponenten nimmt die Rolle als Variable an, während die Umstellung durch die Variable selbst erfolgt:

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

Beim Wechsel des Modus ändert sich der Wert des Tokens. Die CSS-Regel der Komponente bleibt gleich.

- Es ist nicht erlaubt, ein eigenes Regel `@media` für die Größe im Komponenten zu definieren: Die Komponente teilt sich an der Grenze der Modus mit den Nachbarn auf.

## Welche Werte ändern sich?

| Familie | Stufe | Mobiler | Desktop |
| :--- | :--- | ---: | ---: |
| Schriftgröße | `--sf-text--size-1` | 14 px | 16 px |
| Höhe der Zeile | `--sf-text--height-1` | 20 px | 24 px |
| Abstand | `--sf-space-1` | 12 px | 16 px |
| Abstand | `--sf-space-4` | 24 px | 32 px |
| Höhe des Bedienelements | `--sf-ui-1--control-height` | 36 px | 40 px |
| Radius | `--sf-radius-3` | 16 px | 24 px |

Kleine Schritte sind in beiden Modi oft gleich (`--sf-space-1/4` = 4 px, `--sf-text--size-1/3` = 12 px), während große Schritte stärker variieren. Der Header auf dem Smartphone sollte kleiner sein, und der Text unter dem Kontrollfeld ist bereits an der Grenze der Lesbarkeit.

Vollständige Paare aller Stufen – im Stammverzeichnis [„Werte der vertikalen Abmessungen“](/de/guide/size-and-type/vertical-sizing/); Stufen der Intervalle – im [„Werten der Intervalle“](/de/guide/size-and-type/spacing-scale/).

## Vertikale Maße

Werte für Texte, Intervalle und Höhe der Steuerelemente werden in einem maschinenlesbaren Vertrag `simai.vertical-sizing` (`src/core/contracts/adaptive-sizing.v1.json` im Quellcode des Frameworks) gespeichert. Aus diesem wird die Buildvariablen generiert, und die Prüfung `npm run adaptive-sizing:check` stellt sicher, dass die generierten Werte dem Vertrag entsprechen.

- Man kann generierte Dateien nicht manuell bearbeiten: Änderungen werden im Vertrag eingetragen.

Im Vertrag sind folgende Bestandteile enthalten:

- die Schriftgröße des Wurzelelements (der Browserwert `rem` bleibt in beiden Modi gleich);
- Grenzen der Betriebsarten;
- Schriftgröße und Zeilenhöhe;
- die Höhe des Bedienelements und sein vertikaler Innenabstand;
- Vertikale Abstände und Rhythmus

Die folgenden Maße gehören **nicht** zu dieser Vereinbarung und müssen bei unterschiedlichen Komponenten nicht übereinstimmen:

- Abstand der verschachtelten Menüebene;
- horizontale inneren Abstand;
- Breite des Containers und des Seitenfelds.

Diese Werte werden ebenfalls aus Skalen abgeleitet, müssen jedoch nicht bei verschiedenen Komponenten übereinstimmen. Wo ein Übereinstimmung erforderlich ist (Feld und dessen Liste), wird dies durch den Standard der Geometrie ([Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung)) vorgeschrieben, nicht durch diesen Vertrag.

## Zwei Größenskalen für Symbole

Für Symbole gibt es je nach Verwendung zwei Skalen:

- **Ein eigenständiges Symbol** verwendet die feste Skala `--sf-icon-size-*`. Seine Größe ändert sich beim Wechsel des Modus nicht.
- **Ein Symbol in einem Bedienelement** ist so hoch wie dessen Textzeile ([Größenstufen für Komponentenbestandteile](/de/guide/size-and-type/size-ladder/#größenstufen-für-die-bestandteile-einer-komponente)). Auf schmalen Bildschirmen wird es zusammen mit dem Text kleiner. Die Regeln und ein Beispiel finden Sie unter [Symbolgrößen](/de/guide/colour/design-tokens/#symbolgrößen).

Die feste Symbolskala entspricht den Schriftgrößen auf dem Desktop (`--sf-icon-size-1` ergibt 16 px, genau wie `--sf-text--size-1`). Innerhalb eines Bedienelements richtet sich die Symbolgröße nach der Zeilenhöhe. Sie ist daher größer als bei einem eigenständigen Symbol derselben Stufe: Ein Bedienelement der Größe `1` verwendet auf einem breiten Bildschirm ein 24 px großes Symbol.

## Siehe auch

- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/): Höhe der Bedienelemente je Stufe.
- [Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung) – Standardgeometrie.
- [Bildschirmbreite und Breakpoints](/de/guide/utilities/conditions/#bildschirmbreite-und-haltepunkte): Präfixe für die Breite des Ansichtsfensters.
- [Vertikale Größen ](/de/guide/size-and-type/vertical-sizing/) – Paare mobile und desktop für alle Ebenen.
