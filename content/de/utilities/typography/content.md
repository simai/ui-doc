---
title: "Inhalt von Pseudoelementen"
description: "Blendet ::before und ::after aus oder erzeugt sie mit leerem Inhalt."
---

# Inhalt von Pseudoelementen

Die Klassen setzen die Eigenschaft `content` für die Pseudoelemente `::before` und `::after`. Mit `*-none` entfernen Sie ein dekoratives Pseudoelement einer Komponente. Mit `*-empty` erzeugen Sie ein Pseudoelement ohne Text, dessen Aussehen allein durch Hintergrund, Rahmen oder Abmessungen bestimmt wird.

## Beispiel

Die Beispielstile `demo-badge` und `demo-dot` gestalten das Pseudoelement `::before`. Mit `before-none` verschwindet die Kennzeichnung „Neu“, mit `before-empty` erscheint der Punkt. Ohne die Eigenschaft `content` wird das Pseudoelement nicht erzeugt.

:::example {id="utilities/typography/content" label="before-none und before-empty"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

Ein Pseudoelement erscheint erst, wenn `content` gesetzt ist. Mit leerem Inhalt `''` entsteht es ohne Text. Sein Aussehen legen Sie anschließend in Ihren Stilen fest:

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">Online</span>
```

Mit `before-none` und `after-none` entfernen Sie ein Pseudoelement, das in den Komponenten- oder Projektstilen definiert ist, ohne die betreffende Regel zu ändern.

## Einschränkungen

- Die Klassen setzen nur `content`. Größe, Farbe und Position des Pseudoelements bestimmen Ihre eigenen Stile.
- Screenreader können Text aus `content` vorlesen. Schreiben Sie inhaltlich wichtige Texte ins Markup und verwenden Sie Pseudoelemente für dekorative Elemente.
- Setzt eine Regel außerhalb der Kaskadenebenen `content`, hat sie Vorrang vor diesen Klassen. Die Klassen liegen in der Kaskadenebene für Hilfsklassen.

## Siehe auch

- [Kaskadenebenen](/de/guide/colour/cascade-layers/)
