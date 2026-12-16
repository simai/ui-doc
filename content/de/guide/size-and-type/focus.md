---
title: "Fokus"
description: "Der Fokusring zeigt bei der Tastaturbedienung, welches Element gerade den Fokus hat."
---

# Fokus

Das Fokusring zeigt an, wo der Benutzer, der mit der Tastatur arbeitet, sich befindet. Der Framework legt ein einziges Fokusring für das gesamte System fest, weshalb es in jeder Komponente gleich erscheint und an einem einzigen Ort geändert werden kann.

## Ein Fokusring für alle Komponenten

Die Tastaturfokussierung ist das einzige Merkmal, das eine Person ohne Maus versteht, wo sie sich befindet. Deshalb gibt es im Framework ein einziges Ring-Element: Es erzeugt keinen eigenen Komponenten, sondern verwendet vier Variablen:

| Variable | Wert | Warum |
| :--- | :--- | :--- |
| `--sf-focus--width` | 2 px | Untere Grenze der Indikatorfläche nach WCAG 2.2; das Ring-Element sammelt 1 px nicht ein. |
| `--sf-focus--style` | `solid` | Der halbtransparente Ring erreicht nur ein Kontrastverhältnis von 1,4:1. Erforderlich sind 3:1. |
| `--sf-focus--offset` | 1 px | Der Spielraum zeigt die Oberfläche außerhalb des Kontrollbereichs, und dem Ring ist etwas zum Lesen zu bieten. |
| `--sf-focus--color` | Rolle `--sf-focus` ([Systemrollen](/de/guide/colour/colour-roles/#funktionsfarben)) | Der Projekt ändert sie einmal, und dies gilt überall. |

Die Breite und der Abstand des Rings sind in Pixeln angegeben über `--sf-px`, nicht in `rem`. Der Ring bleibt eine kontinuierliche Linie mit 2 px Breite und einem Abstand von 1 px unabhängig vom Grundkern und wächst nicht mit diesem.

Beispiel zeigt, aus welchen Komponenten das Ringgebiet zusammengesetzt ist. Die globale Regel des Kerns zeichnet es bereits auf jedem Element mit Fokus ([Sonderfälle](#sonderfälle)), daher ist eine eigene Regel für das Projekt erforderlich, nur wenn das Ringgebiet abweichen muss:

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

Die Werte beruhen auf Messungen. Liegt der Fokusring direkt an der blauen Spur eines Schalters an, beträgt der Kontrast beispielsweise nur 1,0:1. Ein Abstand von einem Pixel behebt das Problem.

## Fokus bei Tastaturbedienung

Das Ring erscheint bei `:focus-visible`, also beim Arbeit mit der Tastatur. Bei Klick mit der Maus ist es nicht nötig: Der Zielort ist bereits sichtbar.

- Es ist nicht erlaubt, `:focus-visible` durch `:focus` zu ersetzen: das Ring erscheint dann mit jedem Klick.

## Kontur des Fokusrings

Das Ring wird durch die Eigenschaft `outline` dargestellt. Ein Schatten hierfür ist nicht geeignet: Er teilt die Höhe des Elements, wird über Nachbarn gerendert und verschwindet im Hochkontrastmodus.

In den Hilfsprogrammen gibt es dieselbe Auswahl: `focus-visible:outline-*` zeichnet den echten Kontur, während `focus-visible:ring-*` die Schatten ([Ring](/de/utilities/outline/ring/)). Für den Fokusring verwenden Sie den Kontur. Der Präfix `focus:` wird aktiviert und wirkt nach dem Mausklick, daher verwenden Sie für den Fokusring `focus-visible:`. Im Hochkontrastmodus (`forced-colors`) wird der Ring mit dem Systemfarbton gezeichnet: entweder mit der Textfarbe des Elements oder mit der Auswahlfarbe `Highlight`. Die Konturfarbe wird in diesem Modus durch den Browser ersetzt, daher ist es für einen Ring eines eigenen Projekts nicht notwendig, eine eigene Farbe hinzuzufügen.

## Sonderfälle

- **Element direkt an Nachbarn angelegt** (Segment einer Schaltflächengruppe, Registerkarte, Kalendareinheit, Listezeile). Das äußere Ringverhalten würde den Nachbarn schließen oder den Scrollcontainer abschneiden, weshalb der Ring sich nach innen dreht: `outline-offset: calc(var(--sf-focus--width) * -1)`.
- **Gefüllter Element.** Die Füllung kann eine benachbarte Stufe derselben Palette sein wie das Ringelement. Zum Beispiel beträgt im dunklen Thema der Kontrast zwischen dem Ring und der Füllung der Haupttaste 1,31:1. Daher zeichnet die gefüllte Taste eine zweite Linie in der Farbe ihres Beschriftungstextes, die gegenüber der Füllung kontrastreich ist. Diese Linie wird mit der Schattenhöhe der Taste kombiniert und ersetzt sie nicht.
- **Eigenes Projektregelwerk.** Die globale Regel des Kerns `:focus-visible { outline: … var(--sf-focus--*) }` befindet sich im Schichtlevel `sf.base` und zeichnet ein Ringmuster an jedem Element, das den Fokus über die Tastatur erhält, einschließlich des Projektelements mit `tabindex="0"` oder `role="button"`. Das eigene Regelwerk `:focus-visible` des Projektkontrols ist erforderlich, wenn das Ringmuster sich unterscheiden soll, beispielsweise durch eine innen gerichtete Drehung. Das gleiche Ringmuster wird auch vom Klassensystem `.focus-visible` gezeichnet.
- **Welches Element zeichnet den Ring?** Die globale Regel zeichnet ihn am Element mit Fokus. Zeigt die Komponente den Ring stattdessen an einer sichtbaren Umrandung an (Feldrahmen, Kästchen oder Schalterspur), muss sie den Ring am nativen Element darin unterdrücken. Andernfalls erscheinen zwei Ringe:

  ```css
  .project-field:has(input:focus-visible) .project-field-box {
      outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
      outline-offset: var(--sf-focus--offset);
  }

  .project-field input:focus-visible {
      outline: none;
  }
  ```

Regel:

- Man kann ein Ring nicht entfernen, ohne eine entsprechende Ersatzlösung vorzubereiten: `outline: none` allein macht das Element für die Tastatur unsichtbar.
- Es ist nicht möglich, ein Ring-Schatten zu zeichnen: Er würde den Nachbarn verdecken und im Hochkontrastmodus verschwinden.
- Man kann den Farbton des Rings nicht selbst bestimmen: Der Projekt ändert die Rolle `--sf-focus` einmal, und dies gilt überall.

## Siehe auch

- [Assistenzrollen](/de/guide/colour/colour-roles/#funktionsfarben) – Rolle für Farbe `--sf-focus`.
- [Höhe: Oberfläche und Schatten](/de/guide/colour/elevation/) — Schatten der Höhe.
- [Links](/de/guide/size-and-type/typography/#links) — Fokus bei Links.
