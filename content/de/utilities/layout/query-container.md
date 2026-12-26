---
title: "Containerabfragen"
description: "Macht ein Element zum Abfragecontainer, dessen Breite das Layout seiner Kindelemente steuert."
---

# Containerabfragen

Mit `query-container` wird das Element zum Abfragecontainer. Die Präfixe `cq-sm:` bis `cq-xl:` auf seinen Kindelementen richten sich nach seiner Breite. So lassen sich Karten, Widgets und Panels an unterschiedlich breite Spalten anpassen.

## Beispiel

### Schmaler und breiter Container

Beide Container verwenden dasselbe Markup mit `grid grid-col-1 cq-sm:grid-col-2`. Im schmalen Container (`max-w-g4`) stehen die Karten untereinander, im breiten in zwei Spalten. Auf einem schmalen Bildschirm verengen sich beide Container.

:::example {id="utilities/layout/query-container" label="query-container: schmal und breit"}
:::

### Benannter Container

Der äußere Block ist ein breiter `query-container/sidebar` mit einem schmalen `query-container` darin. `cq-sm:` bezieht sich auf den nächsten und damit schmalen Container. Die Elemente bleiben untereinander. `cq-sm/sidebar:` bezieht sich gezielt auf den Container namens `sidebar` und ordnet sie nebeneinander an.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar und cq-sm/sidebar:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[Bedingungen](/de/guide/utilities/conditions/): Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Container und Präfixe

Setzen Sie `query-container` auf den Wrapper und die Klassen mit dem Präfix `cq-*` auf dessen Nachfahren. Unter [Layout an die Containerbreite anpassen](/de/utilities/layout/query-layout/) finden Sie die unterstützten Klassen und die zugehörigen Schwellenwerte.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### Benannter Container

`query-container/sidebar` gibt dem Container den Namen `sidebar`. `cq-sm/sidebar:` und die Varianten für `md`, `lg` und `xl` verwenden den nächsten Container mit diesem Namen. Dazwischenliegende unbenannte Container werden übersprungen. Das unbenannte Präfix `cq-sm:` verwendet den nächstgelegenen Container, dazu zählt auch `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### Containerbreite oder Bildschirmbreite

Die Präfixe `sm:` bis `xxl:` richten sich nach der Fensterbreite, `cq-*` nach der Containerbreite. Verwenden Sie für das Seitenlayout Breakpoint-Präfixe und für einen Block in unterschiedlich breiten Spalten Containerabfragen.

## Einschränkungen

- Die Containerbreite kann nicht von der Breite des eigenen Inhalts abhängen. `query-container` setzt `container-type: inline-size`. Ein Inline-Block, ein Float oder ein absolut positioniertes Element ohne angegebene Breite kann dadurch auf null Breite schrumpfen. Geben Sie eine Breite vor oder setzen Sie die Klasse auf einen Block, der die Breite seines Elternelements ausfüllt.
- Ein Element reagiert nicht auf eine Abfrage seiner eigenen Breite. Eine Klasse mit dem Präfix `cq-*` auf dem Container selbst richtet sich nach dem äußeren Container.
- `sidebar` ist der einzige in dieser Version unterstützte Containername.
- Diese Klassen unterstützen keine Breakpoint- oder Zustandspräfixe.

## Siehe auch

- [Layout an die Containerbreite anpassen](/de/utilities/layout/query-layout/)
- [Container](/de/utilities/layout/container/)
- [Bedingungen](/de/guide/utilities/conditions/)
