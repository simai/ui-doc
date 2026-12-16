---
title: "Erscheinungsbild"
description: "Einstellungen, CSS-Variablen und Vorlagen einsetzen, um eine Smart-Komponente zu gestalten. Kriterien für eine neue Komponente und Regeln für die Weitergabe von Variablen."
---

# Erscheinungsbild

Je nach Änderung lässt sich die Erscheinung einer Komponente auf drei Arten anpassen. Hier erfahren Sie, wann Sie Einstellungen, Vorlagen oder eine eigene Komponente verwenden und wie öffentliche CSS-Variablen und Zustände auf dem Host-Element durch Kompositionen weitergegeben werden.

## Einstellung, Vorlage oder neue Komponente

| Was ändert sich? | Was? |
| :--- | :--- |
| Farbe, Größe, Dichte, Rundung, Symbol | **Konfiguration** auf dem gleichen Vorlage |
| Lage der gleichen Teile oder welche Komponenten sie darstellen; die Schnittstelle ist identisch | **Vorlage** |
| Interface oder Host-Port | **neuer Komponente** mit dem Namen gemäß der Funktion |

Die Vorlagen werden nach ihrer Position – `rows`, `cards`, `rail` – benannt und niemals nach dem Produkt. Im Beispiel `sf-record-list` – ein Sample – ist dieser Tag in der Lieferung nicht enthalten:

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## Was die Seite anpassen kann

Die Komponente wird angegeben, welche Art von Genehmigung von außen geändert werden kann:

- `css-variables` — **pflichtgemäß**: 5–10 offene Variablen, jeweils mit Typ und Zustand, den sie darstellen;
- `parts` — optional: Klassen, zu denen die Seite zugreifen kann. Komponenten zeichnen im normalen DOM, daher handelt es sich um Klassen und nicht um `::part`.

So ist dies beim gelieferten Schalter `sf-switch` angegeben:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

Alles andere ist intern. Man sollte keine Zugriffe auf die privaten Klassen des Komponenten-Elements haben: Andernfalls wird das bei jeder Änderung des Templates beschädigt.

## Eine Variable pro Zustand

- Jedes sichtbare Zustands, das einer Seite angepasst werden kann, besitzt eine offene Variable, zum Beispiel `--sf-switch-checked-background-color`.
- Stilregel für den Zustand liest eine offene Variable und der Rolletoken dient ihr als Reservewert – niemals nur der Token:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- Der Zustand, ab dem eine Art abgeleitet wird, wird auf dem Host dokumentiert und in `host-states` bekanntgegeben – siehe [Markierung und Templates](/de/guide/smart-components/markup/).
- Die Variable, die der Code in der Form `--sf-<Tag>-<Name>` mit einem Sicherheitswert liest, ist in `css-variables` deklariert; ansonsten erfolgt keine Prüfung.

## Ebenen

Die Variable kann auf vier Ebenen festgelegt werden: Thema → externe Assembly → eingebettete Assembly → Detail. Der nächstgelegene Wert gewinnt, und ein Wert, der einer Detailkomponente zugewiesen ist, fließt nicht auf eine benachbarte Detailkomponente derselben Gruppe.

```css
/* die ganze Thematik */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* eine Build */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* eine Bauteil der Zusammenstellung nach ihrer Funktion */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## Variablen durch die Komposition weitergeben

Die Assembly gibt an, welche Variablen ihrer Teile nach außen übertragen werden. Die Seite legt fest, ob sie auf dem Build-Host oder auf dem Teil nach Rolle (`[data-sf-role=gift]`) festgelegt wird. Der Schicht, der über den Portal dargestellt wird, übernimmt die berechneten Werte der angegebenen Variablen des Hosts.

## Siehe auch

- [Markierung und Vorlagen](/de/guide/smart-components/markup/) – Zustand, der aus der Markierung sichtbar ist.
- [Namen und allgemeine Wörter](/de/guide/smart-components/names/) – warum kein Art im Tagessuffix.
- [Fenster und Panels](/de/guide/smart-components/layers/) – Schicht über den Portal.
