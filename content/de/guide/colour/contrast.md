---
title: "Kontrast"
description: "Ausreichender Kontrast macht Text lesbar und Bedienelemente erkennbar."
---

# Kontrast

Kontrast entscheidet darüber, ob Text lesbar ist und sich ein Bedienelement vom Hintergrund abhebt. Das Framework verwendet messbare WCAG-Schwellenwerte und prüft ihre Einhaltung durch Vertragstests.

## Kontrastschwellen

| Was | Schwellwert | Grundlage |
| :--- | :--- | :--- |
| Lesbarer Text | 4,5 : 1 | WCAG 1.4.3 |
| Rahmen eines Bedienelements, bedeutungstragendes Symbol oder Fokusindikator | 3 : 1 | WCAG 1.4.11 |
| Bereichsgrenze oder Trennlinie | Kein Mindestwert vorgeschrieben | Die Linie dient nicht dazu, ein Bedienelement zu finden |
| Deaktiviertes Element | Kein Mindestwert vorgeschrieben | Es soll trotzdem erkennbar bleiben (siehe [Deaktivierter Zustand](/de/guide/colour/colour-roles/#deaktivierter-zustand)). |

## Kontrast neutraler Farbrollen

Kontrast der neutralen Farbrollen vor dem Seitenhintergrund `--sf-surface-page`, berechnet aus den Grundfarben:

| Rolle | Helles Farbschema | Dunkles Farbschema | Verwendung |
| :--- | ---: | ---: | :--- |
| `--sf-on-surface` | 17,2 : 1 | 14,7 : 1 | Haupttext |
| `--sf-on-surface-variant` | 6,5 : 1 | 5,9 : 1 | Hilfstext |
| `--sf-on-surface-muted` | 3,2 : 1 | 2,9 : 1 | nur deaktivierte oder dekorative Elemente |
| `--sf-outline` | 3,1 : 1 | 4,1 : 1 | Rahmen eines Bedienelements |
| `--sf-outline-variant` | 1,3 : 1 | 1,9 : 1 | Bereichsgrenze |
| `--sf-outline-disabled` | 1,9 : 1 | 2,3 : 1 | Grenze des deaktivierten Zustands |

**Der Rahmen eines Bedienelements bleibt nahe am Mindestkontrast.** Ein deckender Rahmen mit 4,5:1 bzw. 6:1 wirkt zu kräftig. Eine Bereichsgrenze mit 1,3:1 reicht dagegen nicht aus, um ein Feld zu erkennen, vor allem auf Touchscreens ohne Hervorhebung durch den Mauszeiger. Die Rahmenrolle liegt daher nahe bei 3:1: Im hellen Farbschema erreicht sie 3,1:1, im dunklen 4,1:1.

**Für sekundären Text auf erhöhten Flächen hängt die Farbrolle von der Ebene ab.** Im dunklen Farbschema werden höhere Ebenen heller. Eine einzige Textfarbe würde daher nicht auf jeder Ebene 4,5:1 erreichen. Jede Oberfläche hat eine eigene Rolle für sekundären Text: `--sf-on-surface-card-variant`, `--sf-on-surface-raised-variant`, `--sf-on-surface-popup-variant` und `--sf-on-surface-popup-nested-variant`. Die jeweilige Hintergrundklasse, etwa `bg-surface-popup`, weist sie automatisch zu ([Oberflächen und Schatten](/de/guide/colour/elevation/)).

Auch Text auf einer halbtransparenten Innenfläche braucht eine eigene Farbrolle. Die Fläche `--sf-surface-container` erscheint auf einem hellen Hintergrund dunkler und auf einem dunklen Hintergrund heller. Für `--sf-on-surface-variant` ergeben sich auf dieser Fläche im dunklen Farbschema nur 4:1 über der Seite und 3,5:1 über einem Bereich. Im hellen Farbschema sind es über `--sf-surface-3` nur 4,3:1. Die Rolle `--sf-on-surface-container-variant` (hell: `neutral-35`, dunkel: `neutral-85`) erreicht hingegen auf allen Ebenen von der Seite bis zu `--sf-surface-3` mindestens 4,5:1:

| Innenfläche über … | Helles Farbschema | Dunkles Farbschema |
| :--- | ---: | ---: |
| Seite `--sf-surface-page` | 6,4 : 1 | 8,6 : 1 |
| Gebiet `--sf-surface-area` | 6,2 : 1 | 7,6 : 1 |
| `--sf-surface-2` (Karte im dunklen Farbschema) | 5,7 : 1 | 6,6 : 1 |
| `--sf-surface-3` (hervorgehoben im dunklen Thema) | 5,1 : 1 | 5,7 : 1 |

Komponenten mit Text auf einer solchen Innenfläche sowie die Klasse `bg-surface-container` setzen `--sf-on-surface-variant` automatisch. Die Spuren von Fortschrittsanzeigen und Schiebereglern enthalten keinen Text und ändern die Textrolle daher nicht ([Oberflächen und ihre Inhalte](/de/guide/colour/colour-roles/#oberflächen-und-ihre-inhalte)).

## Kontrast prüfen

Folgende Vertragstests prüfen die Schwellenwerte:

- `control-boundary` berechnet den Kontrast der Rahmen von Bedienelementen anhand ihrer Grundfarben.
- `elevation-text` prüft den Textkontrast auf erhöhten Oberflächen und auf der Innenfläche `--sf-surface-container`.
- `muted-role` und `icon-colour-roles` stellen sicher, dass kontrastarme Rollen weder für lesbaren Text noch für bedeutungstragende Symbole verwendet werden.

Die Tests gehören zum Quellcode des Frameworks. Das ausgelieferte Paket enthält sie nicht. Wenn Sie die Palette für ein Projekt ändern, messen Sie die gleichen Farbpaare mit einem WCAG-Kontrastprüfer. Die erforderlichen Schwellenwerte finden Sie unter [Kontrast einer neuen Palette](/de/guide/colour/palettes/#kontrast-einer-neuen-palette).

## Siehe auch

- [Grenzen](/de/guide/colour/colour-roles/#rahmen) – Rollen der Grenzen;
- [Drei Familien ](/de/guide/colour/transparency/#drei-familien) – Stufen von Strichen;
- [Höhe: Oberfläche und Schatten](/de/guide/colour/elevation/) — Ebenen und sekundärer Text;
- [Qualitätsgrundsätze des Frameworks](/de/guide/standards/quality-principles/) und [Prüfungen im Framework](/de/guide/standards/framework-checks/): Standards und Prüfverfahren.
