---
title: "Layout"
description: "Ein Layout ordnet Elemente in Zeilen, Spalten oder einem Raster an."
---

# Layout

Layout – die Anordnung von Elementen in einer Reihe, Spalte oder Gitter. Im Framework werden sie über die Layout-Tools in der Ausrichtung definiert; diese Kapitel beschreibt Flex, Grid, die Seitencontainer, Abstands- und Sichtbarkeitsregeln.

## Wer legt das Layout einer Komponente fest?

**Das CSS einer Komponente gestaltet ihre Teile. Die Anordnung legen Sie im Markup fest.** Die Komponente liefert Farbe, Größe, Rahmen und Eckenradius. Den Flexcontainer für die einzelnen Teile definieren Sie über Hilfsklassen.

Ursache ist die Wiederverwendung. Ein und derselbe Bestandteil tritt in verschiedenen Kompositionen auf, und die Layout-Entscheidung fällt demjenigen, der die Seite zusammensetzt. Dies ist eine Fortsetzung des allgemeinen Prinzips: Der Komponente obliegt der eigene Aussehen, der Seite das Layout.

Der Preis für eine solche Lösung ist ein vergessener Klasse. Fehler werden nicht auftreten: Das Element wird einfach kein Container sein und seine Teile werden in die Ecke zusammengefasst.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

In der ersten Zeile wird der Punkt der Radioknopf-Einstellung im Winkel des Rings angezeigt, in der zweiten Zeile im Zentrum.

Smart-Komponenten erstellen ihre Markierung selbst und brechen so nicht (vgl. [Markierung und Vorlagen](/de/guide/smart-components/markup/)). Fehler können dort auftreten, wo der Mensch die Markierung schreibt: im Projektvorlage, im Beispiel, auf der Seite.

**Hinweis im Quellcode.** Über CSS-Regeln für Komponenten, die ein bestimmtes Layout voraussetzen, steht ein `utility-hint`-Kommentar. Er nennt die benötigten Hilfsklassen. Standardwerte wie `flex-row`, `flex-nowrap` und `justify-start` müssen Sie nicht angeben. Übernehmen Sie dagegen `flex` und die von den Standardwerten abweichenden Einstellungen für Spalten, Umbruch und Ausrichtung. Für die Querachse steht im Hinweis `.items-center`. Die Referenz verwendet dafür im Markup `items-cross-center`. Kopieren Sie `items-center` nicht direkt, denn diese Klasse zentriert auf beiden Achsen (`place-items: center`).

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**Im Browser prüfen.** Eine statische Prüfung reicht für die Ausrichtung nicht aus. Werte können aus Hilfsklassen, Projekt-CSS, Inline-Styles oder einem Komponentenmodifikator kommen. Das ausgelieferte CSS kann zudem `@supports`, `@layer` und `:where()` verschachteln. Welcher Wert gilt, entscheidet der Browser. Deshalb läuft die folgende Prüfung auf der geöffneten Seite:

```html
<script src="/ru/assets/tools/layout-check.js"></script>
```

Das Ergebnis erscheint als Tabelle in der Konsole. `sfLayoutCheck()` gibt es außerdem als Array zurück. Übergeben Sie der Funktion ein Wurzelelement, um nur einen Teil der Seite zu prüfen. Die Prüfung verändert die Seite nicht und sendet keine Daten. Sie gehört ausschließlich in die Entwicklungsumgebung.

Es wird nur das nachweisbare mitgeteilt:

- Das Element ist jetzt ein Container, verwendet aber weiterhin die Standardausrichtung. Die im Entwurf festgelegte Ausrichtung fehlt auf der Seite.
- Dem Element wurde `gap` zugewiesen, aber es ist nicht zum Container geworden – der Abstand zwischen den Teilen wird nicht angewendet.

Der Komponenten-Modifier wird als Lösung und nicht als Fehler betrachtet: `sf-menu--horizontal` wurde daher so geschrieben, dass das Menü als Zeile angezeigt wird. Die Prüfung entfernt Modifikatoren von Teilen und überprüft, ob sich der Wert geändert hat; falls ja, wird der Modifier entsprechend gesetzt. Andere Fehler werden nicht als Fehler angesehen: die Seite kann auf dieselbe Darstellung durch andere Mittel (`text-align`, Abstand, das Eltern-Netzwerk) kommen. Versteckte Elemente und Beschriftungen ohne eingebettete Elemente werden bei der Prüfung übersprungen.

## Flexbox für Zeilen und Spalten

Flex-Container ist der Hauptansatz, um Elemente in einer Reihe anzuordnen.

| Aufgabe | Nutztools |
| :--- | :--- |
| Flex aktivieren | `flex`, `inline-flex` |
| Richtung | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| Umbruch | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| Der Abstand zwischen den Elementen | `gap-*`, `gap-x-*`, `gap-y-*` |
| Ausrichtung an der Hauptachse | `justify-start`, `justify-center`, `justify-between`… |
| Ausrichtung an der Querachse | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| Beide Achsen gleichzeitig | `center-center`, `start-center`, `end-end`… |
| Verhalten des Elements | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| Ausrichten eines Elements | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>Titel</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">Aktion</span>
  </button>
</div>
```

**Achsen `main` und `cross`.** Der Framework bezeichnet die Achsen nach dem Sinn: die Hauptachse (`main`) entlang des Flusses, die Querachse (`cross`) quer dazu. Bei `flex-col` wird die Hauptachse senkrecht, und `justify-center` zentriert sich senkrecht. Die Namen `items-cross-*` und `self-cross-*` weisen darauf hin.

Die Ausrichtung an der Hauptachse wird von den Tools `justify-*` durchgeführt.

Die Abkürzungen beider Achsen (`center-center`) werden als „Hauptachse – Querachse“ gelesen: `start-center` – zum Anfang entlang der Hauptachse und im Zentrum entlang der Querachse.

## Raster mit CSS Grid

Eine Gitterstruktur ist erforderlich, wenn Elemente direkt entlang zweier Achsen angeordnet werden.

| Aufgabe | Nutztools |
| :--- | :--- |
| Grid aktivieren | `grid`, `inline-grid` |
| Anzahl der Spalten | `grid-col-1`…`grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| Positionierung des Elements | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| Automatische Pfade | `auto-cols-fr`, `auto-rows-min`, Strömung `grid-flow-*` |
| Intervalle | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3` erstellt drei gleich große Spalten, die das Inhalt nicht auffüllen (`repeat(3, minmax(0, 1fr))`). `subgrid` ermöglicht es der verschachtelten Grid-Struktur, sich an die Spalten des Eltern-Grids auszurichten.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## Seitencontainer

`container` — Block mit der gesamten verfügbaren Breite und Seitenabständen. Ab jeder Kontrollstelle wächst seine maximale Breite und die Seitenabstände. Dies ist eine übliche Umhüllung des Hauptinhalts der Seite. Der Container wird nicht zentriert: Er hat keine äußeren Abstände, weshalb `m-inline-auto` ihn zentriert.

`sm:container`, `md:container` und andere Varianten mit der Bedingung, ab der Kontrollstelle zu beginnen, beschränken die Breite des Containers auf die Stufe und wachsen danach nicht weiter: Bis zur Stufe nimmt der Container die volle Breite ein.

`max-container-1`…`max-container-8` auf dem Vater begrenzen die Breite aller eingebetteten `container` auf dem Desktop. Die Stufen verweisen auf die Skala der Größen – von `--sf-h5` bis `--sf-i4`. So legt eine Klasse auf der Hüllschicht die Breite des Inhalts des gesamten Abschnitts fest.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

Die Layouts der Seiten – Header, Seitenleisten, Bereiche – sind im Abschnitt [Layouts und Komposition](/de/guide/layouts/) (vgl. [Bereiche der Seite](/de/guide/layouts/building/slots/#seitenbereiche)) beschrieben. Layout-Tools sind der Baustein dafür.

### Beispiel mit Kopfzeile, Einstiegsbereich und Karten

Eine einfache Seite ohne Dokument der Komposition wird durch Werkzeuge und fertige Komponenten erstellt.

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">Projektname</a>
    <nav aria-label="Hauptmenü">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">Katalog</a></li>
        <li><a href="/contacts/">Kontakte</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">Titel des ersten Bildschirms</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">Ein Satz darüber, was der Besucher erhält.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">Beginnen</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">Erste Karte</h2>
      <p class="m-0 color-on-surface-variant">Kurze Beschreibung.</p>
    </li>
    <!-- die übrigen Karten -->
  </ul>
</main>
```

Hier zentriert der Container das Inhalt, die Header verschiebt das Menü auf schmalen Bildschirmen, der erste Bildschirm nimmt ab `md` zwei Drittel der Breite ein, während das Karten-Gitter in einer Spalte auf Mobilgeräten angezeigt wird, in zwei Spalten ab `md` und in drei Spalten ab `lg`. Abstände und Lücken wurden der Schnittstelle für das Interface entnommen und wachsen auf Desktop-Displays automatisch. Die Aktionstaste ist ein Link mit den Klassennamen einer Schaltfläche, da sie zu einer anderen Seite führt (vgl. [Barrierefreiheit: was der Komponente überlassen bleibt und was der Autor übernimmt](/de/guide/components/surfaces-and-accessibility/#barrierefreiheit-in-der-komponente-und-im-projekt)).

Das Menü, das auf engen Bildschirmen in eine Schaltfläche einklappt, ist bereits ein Verhalten und kein Tastaturlayout: Dafür benötigt man einen Komponenten oder ein Projekt-Skript, beispielsweise [Seitenleiste](/de/smart/overlays/drawer/) mit Menü darin.

## Abstände mit `gap`, `space` oder Außenabständen

Das Abstand zwischen Nachbarn wird auf drei Weisen festgelegt, und jeder hat seinen eigenen Platz:

- **`gap-*`** – für Flex und Grid. Der Abstand definiert den Container, den Kindern nichts zu wissen braucht. Dies ist der Hauptansatz: `gap-*`, `gap-x-*`, `gap-y-*`.
- **`space-x-*` und `space-y-*`** eignen sich für den normalen Dokumentfluss ohne Flexbox oder Grid. Sie setzen bei jedem Kindelement außer dem ersten einen Abstand.
- **`m-*`** — für einen einzelnen spezifischen Element, bei dem der Abstand seine eigene Eigenschaft ist und nicht eine Regel der Reihe.

## Sichtbarkeit und Druckansicht

`hidden` entfernt das Element aus der Ansicht, `invisible` versteckt es, behält jedoch den Platz. Damit entsteht ein adaptives Anzeigeverhalten: `hidden lg:block` — das Element erscheint nur auf dem Desktop.

`sr-only` versteckt einen Element visuell, lässt es aber den Bildschirmlesern anzeigen; `not-sr-only` stellt die Sichtbarkeit wieder her. Für die Druckausgabe – separate Klassen `print-hidden`, `print-block`, `print-flex`.

**Siehe auch:** [Anatomie: Wurzel, Teile, Modifikatoren, Zustände](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen) – Teile des Komponenten; [Markierung und Vorlagen](/de/guide/smart-components/markup/) – Markierung von Smart-Componenten; [Seitenbereiche](/de/guide/layouts/building/slots/#seitenbereiche) – Layouts von Seiten.
