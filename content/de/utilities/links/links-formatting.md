---
title: "Links"
description: "Wie das Kern die Links im Text färbt, wie die Farbe des umgebenden Textes übernommen wird und wie eine Unterstrichung gestaltet wird."
---

# Links

Das Kernfunktion färbt Links im Text mit der Rolle eines Links und ändert die Farbe bei Mausbelegung, Klick und nach dem Besuch. Die Klassen `link-*` übernehmen die Farbe des umgebenden Textes und definieren den Stil der Unterstrichung.

## Beispiel

### Standardfarbe

Link ohne Klasse und Link mit Klasse `link-…` werden als Link-Role dargestellt. Positionieren Sie den Mauszeiger und klicken Sie, um die Zustände anzuzeigen.

:::example {id="utilities/links/links-formatting" label="Link ohne Klasse und mit der Klasse link-…"}
:::

### Hintergrundfarbe des umgebenden Textes

Jedem Beispiel ist eine Klasse zugeordnet. Positionieren Sie den Mauszeiger: `link-inherit` nimmt den Textfarbton nur im Ruhezustand auf, `link-inherit-link` – auch beim Hervorheben.

:::example {id="utilities/links/links-inherit" label="link-inherit und link-inherit-link"}
:::

### Unterstrich-Stil

Unterstrichen umfasst die Klasse `underline` oder `hover:underline`, die Linientyp ist `link-dotted` und `link-dashed`.

:::example {id="utilities/links/links-underline" label="link-dotted und link-dashed"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | gleich im Ruhezustand und bei Anbringung | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` im Ruhezustand und bei Anbringung | — |

Jeder Klasse wirkt auf die selbst verwiesene Link und auf die Links innerhalb des Elements, auf dem er sitzt.

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

## Anwendung

### Standardfarbe

Das Kern färbt die Rolle der Verweisung mit drei Arten von Verweisen:

- die Link ohne Attribut `class`;
- die Link, der eine Klasse mit `link-` im Namen hat, beispielsweise `link-dotted`;
- die Link, vor dem ein Element derselben Klasse auf derselben Ebene steht.

| Zustand | Farbe des Textes und der Unterschriften |
| :--- | :--- |
| im Ruhezustand | `--sf-link` |
| Ausrichtung | `--sf-link-hover` |
| Drücken | `--sf-link-active` |
| besuchte | `--sf-link-visited` |

Werte für Rollen in heller und dunkler Farbtema – auf der Seite [«Link»](/de/guide/colour/colour-roles/#funktionsfarben). Die Unterstrichung solcher Links liegt `--sf-a3` vom Text entfernt.

Die Farben für die Mauszeiger, den Klick und den Besuch werden für jede Link-Element, außer für die Schaltfläche `sf-button`, vom Kern festgelegt. Die Farbe im Ruhezustand der Link-Element wird von seinem Komponenten abgeleitet; der Kern legt sie nicht fest.

Die Farb-Utility auf der Link selbst (`color-on-surface` und andere `color-*`) überschreibt diese Zustände: die Utility-Schicht folgt dem Basis-Schicht des Kerns (vgl. [Kaskadierende Schichten](/de/guide/colour/cascade-layers/)). Solche Links ändern den Farbton beim Hovern nicht, daher sollte ihnen ein anderer Hover-Zustand, beispielsweise Unterstrich, zugewiesen werden.

Die dritte Regel hält Links in einem Farbton, die nacheinander auftreten: In der Zeile `<a class="link-dotted" href="/a">Erste</a> · <a class="font-bold" href="/b">Zweite</a>` erhält die zweite Link die Farbe des Links, obwohl ihr Klassensystem die Farbe nicht selbst verleiht – da vor ihr ein Link mit der Klasse `link-` steht.

Der Link innerhalb eines Elements mit der Klasse `disabled` übernimmt die Farbe des umgebenden Textes und verfügt über den Standardmauszeiger.

### Hintergrundfarbe des umgebenden Textes

Link im farbigen Block – im Alert, in der Fußnote auf der farbigen Hintergrundseite – sollte dieselbe Farbe wie der umliegende Text haben.

- `link-inherit` nimmt den Textfarbe im Ruhezustand auf. Bei Hervorheben und Klicken wird der Link mit den Rollen `--sf-link-hover` und `--sf-link-active` farblich hervorgehoben, wodurch deutlich wird, dass er interaktiv ist.
- `link-inherit-link` nimmt den Textfarbe im Ruhezustand, beim Hervorheben und beim Klicken auf. Lassen Sie dem Link einen anderen Merkmal – die Unterstrichung.

```html
<p class="color-error">Speichern fehlgeschlagen. <a href="/help" class="link-inherit">Weitere Informationen</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">Bedingungen</a>
</div>
```

### Unterstrichen

Die Standard-Link ist nicht unterstrichen. Unterstrichen werden Klassen [Textformatierung](/de/utilities/text-formatting/text-decoration/): `underline` — immer, `hover:underline` — bei Mausaufhoben. Die Linie nimmt die Farbe des Links auf und ändert sie gemeinsam mit dem Zustand.

`link-dotted` und `link-dashed` ändern nur den Typ der Linie, daher sind sie ohne `underline` oder `hover:underline` nicht sichtbar.

```html
<a href="/docs" class="underline link-dotted">Dokumentation</a>
<a href="/faq" class="hover:underline link-dashed">Fragen</a>
```

`link-underline-none` entfernt das Unterstrichung der Link- und der innerhalb des Blocks liegenden Links – sowohl im Ruhe- als auch im Mauszeigerzustand.

## Einschränkungen

- Die Klassen `underline` und `hover:underline` machen die Verlinkung klassenbasiert. Die Farbe der Verlinkung wird beibehalten, vorausgesetzt, es gibt nebenher die Klasse `link-…`, zum Beispiel `link-dotted`. Ein durchgängiges Unterstrichung bei den Klassen `link-*` gibt es nicht: Um eine durchgängige Linie bei Verlinkungen im Artikel zu erzeugen, müssen Sie dies im CSS des Projekts für Verlinkungen ohne Klassen festlegen.
- Die besuchte Link mit `link-inherit` oder `link-inherit-link` in der Ruhe wird `--sf-link-visited` gefärbt, nicht der Textfarbe.
- Klassen `link-*` liegen im Basislayer des Kerns. Unterstrichungen, die von der Utility, dem Komponenten- oder CSS-Projekt festgelegt werden, werden nicht überschrieben: `link-underline-none` löst `underline` auf der gleichen Link nicht.
- Für Klassen gibt es keine Präfixe für die Bildschirmbreite oder den Zustand.
- Unterstrichen ist ein üblicher Merkmal einer Verlinkung im Text. Ohne Unterstrichen sollte die Verlinkung im Gegensatz zum Text durch Farbe von dem Text abgegrenzt werden.

## Siehe auch

- [Textgestaltung](/de/utilities/text-formatting/text-decoration/)
- [Linienstil der Textdekoration](/de/utilities/text-formatting/text-decoration-style/)
- [Link](/de/guide/colour/colour-roles/#funktionsfarben)
- [Link](/de/components/navigation/link/)
