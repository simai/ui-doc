---
title: "Ebenen des Frameworks"
description: "Die Ebenen des Frameworks bauen aufeinander auf."
---

# Ebenen des Frameworks

SIMAI Framework reicht von Design-Tokens und Hilfsklassen bis zu Smart-Komponenten und Layouts. Hier erfahren Sie, was die einzelnen Ebenen leisten und welche Sie für Ihre Aufgabe brauchen.

## Ebenen des Frameworks

Die Ebenen bauen aufeinander auf. Jede neue Ebene nutzt die darunterliegenden, ohne sie zu ersetzen.

|Ebene|Funktion|Beispiel|Einsatzgebiet|
|:---|:---|:---|:---|
|Design-Tokens (Core)|Gemeinsame Werte für Farben, Größen, Abstände, Schriften und Farbschemata| `--sf-primary`, `--sf-space-1` |Immer: Grundlage für alle weiteren Ebenen|
|Hilfsklassen|Eine Klasse setzt eine Eigenschaft eines Elements| `p-4`, `gap-2`, `bg-surface-container` |Anordnung und gezielte Gestaltung|
|Komponenten|Einheitliche Struktur und Gestaltung für wiederkehrende Elemente| `.sf-button` |Elemente ohne eigenes Verhalten|
|Smart-Komponenten|Eigene HTML-Elemente mit Verhalten, Zustand und Ereignissen| `<sf-button>`, `<sf-tabs>` |Für Eingabe, Zustände, Ereignisse oder Daten|
|Zusammengesetzte Smart-Komponenten|Mehrere Smart-Komponenten mit gemeinsamer Logik|`<sf-input-date>`, Datentabelle mit Suche und Filtern|Wenn ein ganzer Arbeitsablauf wiederkehrt|
|Layouts|Eine vollständige Seite als validierbare Daten|JSON-Dokument für eine Seite|Wenn die Seitenstruktur verwaltet werden soll|

### Design-Tokens und Core

**Core** bildet die gemeinsame Grundlage: Basisstile, Design-Tokens, Farbschemata, die Reihenfolge der CSS-Kaskadenebenen und der Loader.

Ein **Design-Token** ist eine benannte CSS-Variable mit dem Präfix `--sf-`, die eine Gestaltungsentscheidung festhält. Tokens sind in zwei Ebenen organisiert:

- **Basiswerte** definieren konkrete Größen, etwa Palettenstufen (`--sf-primary-40`, `--sf-neutral-90`) oder die grundlegenden Größenabstufungen.
- **Rollen** geben einem Wert seine Bedeutung für die Oberfläche: Primärfarbe (`--sf-primary`), Text auf einer Fläche (`--sf-on-surface`), Rahmen eines Bedienelements (`--sf-outline`) oder Abstand der ersten Stufe (`--sf-space-1`).

Eine Rolle verweist auf einen Basiswert. Im Core ist beispielsweise Folgendes festgelegt:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

Helles und dunkles Farbschema weisen derselben Rolle unterschiedliche Werte zu. Im HTML verwenden Sie die Rollen, keine direkten Basiswerte. Der Core schaltet das Farbschema mit der Klasse `theme-light` oder `theme-dark` am Element `<html>` um. Standardmäßig folgt es der Systemeinstellung.

Die Framework-Stile liegen in CSS-Kaskadenebenen mit fester Reihenfolge: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides` und `sf.states`. Damit entscheidet die Ebene über den Vorrang einer Regel, unabhängig von zufälligen Unterschieden in der Selektorspezifität. Der Abschnitt [Tokens, Farben und Farbschemata](/de/guide/colour/) behandelt [Design-Tokens](/de/guide/colour/design-tokens/), [Kaskadenebenen](/de/guide/colour/cascade-layers/) und [Farbschemata](/de/guide/colour/themes/#farbschemata). Siehe auch [Das Design anpassen](/de/guide/colour/themes/#das-design-ändern) und [Eine gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/).

### Hilfsklassen

Eine **Hilfsklasse** setzt eine einzelne CSS-Eigenschaft, etwa Abstand, Farbe, Eckenradius, Ausrichtung oder Schriftgröße. Ihr Wert stammt aus einem Token: `gap-2` steht für `gap: var(--sf-space-2)`, nicht für einen festen Wert von 16 Pixeln.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">Bezeichnung</h1>
  <p class="color-on-surface-variant">Seitentext.</p>
</div>
```

#### Beispiel

Abstände und Anordnung der Elemente in diesem Bereich werden ausschließlich durch Hilfsklassen bestimmt.

:::example {id="guide/utility-panel" label="Abstände und Anordnung"}
:::

Hilfsklassen verwenden kein `sf-`-Präfix. Dieses Präfix kennzeichnet Komponenten. Eine Hilfsklasse kann an eine Bedingung geknüpft sein, beispielsweise an eine Mindestbreite des Viewports: `md:gap-2`. Siehe [Benennung von Hilfsklassen](/de/guide/utilities/naming/), [Bedingungen](/de/guide/utilities/conditions/) und [Layout](/de/guide/utilities/layout/).

### Komponenten

Eine **Komponente** stellt eine feste HTML-Struktur mit vorbereiteten Stilen und Varianten bereit, zum Beispiel für Schaltflächen, Felder, Karten oder Tabs. Komponentenklassen beginnen mit `sf-`. Varianten werden mit einem doppelten Bindestrich angegeben:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Speichern</span>
</button>
```

Das Projekt schreibt das HTML. Das Framework liefert die Gestaltung und gegebenenfalls einfache Interaktionen wie Aufklappen und Schließen. Komponenten verwenden dieselben Tokens wie Hilfsklassen und folgen damit denselben Farbschemata und Größenstufen. Die genauen Klassennamen, Varianten und Zustände stehen auf der jeweiligen Seite der Komponentenreferenz.

#### Beispiel

:::example {id="components/buttons/basic" label="Schaltfläche mit CSS-Klassen"}
:::

Siehe [Aufbau: Wurzel, Bestandteile, Modifikatoren und Zustände](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen) sowie [Einstellungen: gemeinsame Begriffe für Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten).

### Smart-Komponenten

Eine **Smart-Komponente** ist ein eigenes HTML-Element. Es wird automatisch geladen, liest seine Einstellungen, verwaltet seinen Zustand, aktualisiert seine Darstellung und meldet Benutzeraktionen über Ereignisse an die Anwendung.

```html
<sf-button text="Speichern" scheme="primary" size="1"></sf-button>
```

Ein Katalogfilter zeigt zum Beispiel die ausgewählten Kriterien an und meldet Änderungen an die Anwendung. Diese ruft passende Produkte ab und übergibt die neuen Daten an die Oberfläche.

:::internal_preview {size="tall" title="Smart-Schaltfläche"}
[Demo öffnen](/de/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.de.html" lang="html" title="index.html"}
:::

Eine klassenbasierte Komponente definiert das Aussehen. Die Smart-Komponente ergänzt das Verhalten und erzeugt dafür dieselbe HTML-Struktur mit denselben Klassen. Deshalb sehen eine Smart-Schaltfläche und die entsprechende Schaltfläche mit CSS-Klassen gleich aus.

Auf allen Ebenen heißen die Einstellungen gleich: `appearance` für die Darstellung, `status` für die mitgeteilte Bedeutung, `kind` für die Art des Elements, `size` für die Größenstufe und `scheme` für die semantische Farbe. Jede Smart-Komponente besitzt ein **Manifest**. Diese maschinenlesbare Datei beschreibt Einstellungen, Ereignisse, Zustände und Reifegrad. Siehe [Smart-Komponenten](/de/guide/smart-components/), [Komponentenmodell](/de/guide/smart-components/model/) und [Komponentenordner und Manifest](/de/guide/smart-components/folder/).

### Zusammengesetzte Smart-Komponenten

Eine **zusammengesetzte Smart-Komponente** verbindet mehrere Smart-Komponenten für eine gemeinsame Benutzeraufgabe. Eine Datentabelle mit Suchfeld, Filtern, Sortierung und Seitennavigation ist eine solche Komponente. Das Projekt muss die vier Funktionen nicht einzeln verbinden. Auch die Datumsauswahl (`<sf-input-date>`) besteht aus mehreren Teilen: Eingabefeld, Schaltflächen und Kalender arbeiten zusammen.

Eine Produktauswahl kann Varianten, Preis, Verfügbarkeit und Kaufschaltfläche verbinden. Wählt jemand eine andere Variante, aktualisieren sich die übrigen Teile. Darstellung und Bedienung bleiben aufeinander abgestimmt.

:::internal_preview {size="tall" title="Zusammengesetzte Komponente"}
[Demo öffnen](/de/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.de.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.de.js" lang="javascript" title="index.js"}
:::

Die zusammengesetzte Komponente koordiniert ihre Teile. Daten, Berechtigungen und Entscheidungen verwaltet das Projekt. Die Komponente meldet beispielsweise „Diese Datensätze sollen gelöscht werden“. Die Anwendung entscheidet und liefert das Ergebnis zurück. Siehe [Zusammengesetzte Komponenten](/de/guide/smart-components/assemblies/) und [Daten vom Server](/de/guide/smart-components/data/).

Für eine zusammengesetzte Smart-Komponente ist ihr jeweiliger Anbieter verantwortlich. Allgemein verwendbare Komponenten gehören zum Framework. Benötigt nur ein Produkt eine Komponente, etwa zur Darstellung von Datensätzen in seiner Verwaltung, pflegt und verteilt es diese im eigenen [Komponentenpaket](/de/guide/introduction/structure/#komponentenpakete-für-produkte). Die Anbindung an die Anwendungsdaten erfolgt über einen öffentlichen [Port](/de/guide/smart-components/data/#port) des Frameworks.

### Layouts und Blöcke

Ein **Layout** beschreibt eine Seite als validierbares JSON-Dokument nach dem Schema `simai.composition.document`. Es legt fest, welche Abschnitte, Spalten und Komponenten die Seite enthält und in welcher Reihenfolge sie erscheinen. Über die Browser-API `SF.Composition` verwandelt der Core diesen Baum in HTML. Das Layout verweist auf Daten. Die Daten selbst, Berechtigungen und Operationen bleiben außerhalb des Dokuments.

Für eine gewöhnliche Seite genügt HTML. Ein Layout bietet sich an, wenn die Seitenstruktur gespeichert, zwischen Systemen übertragen, in einem Editor bearbeitet oder aus Website-Einstellungen zusammengesetzt werden soll. Siehe [Layouts und Komposition](/de/guide/layouts/).

Im Kataloglayout beschreibt der Wurzelknoten die Seite. Ein Abschnitt enthält die Überschrift, Spalten trennen die Filter von den Produktkarten. Ein Datenverweis teilt dem Projekt mit, welche Produkte es abrufen soll. Produkte, Berechtigungen und Aktionen werden nicht im Layoutdokument gespeichert.

:::internal_preview {size="tall" title="Katalog aus einem JSON-Layout"}
[Demo öffnen](/de/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.de.json" lang="json" title="JSON-Dokument des Kataloglayouts"}
:::

Ein **Block** ist eine wiederverwendbare Anordnung für einen bestimmten Zweck, etwa der Einstiegsbereich einer Seite, eine Liste von Vorteilen oder eine Produktübersicht. Das Projekt kann den Block als Recipe-Vorlage speichern. Siehe [Vorlagen, Einfügungen und Varianten](/de/guide/layouts/building/recipe-templates-and-variants/). Ein Block hat kein eigenes Schema und bildet keine zusätzliche Framework-Ebene. Er besteht aus denselben Abschnitten, Spalten, Komponenten und Smart-Komponenten wie andere Layouts.

Das folgende Beispiel zeigt einen projektspezifischen HTML-Block mit Überschrift, Beschreibung, Preis und Schaltfläche. Es führt keinen neuen Framework-Typ ein.

:::internal_preview {size="tall" title="Produktblock"}
[Demo öffnen](/de/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.de.html" lang="html" title="index.html"}
:::

### So greifen die Ebenen ineinander

Die Schaltfläche lässt sich durch alle Ebenen verfolgen:

1. Das Token `--sf-primary` enthält die Primärfarbe. Im dunklen Farbschema hat es einen anderen Wert.
2. Hilfsklassen und Komponentenstile beziehen Farben und Abstände aus Tokens.
3. Die Klasse `sf-button` fasst die Gestaltung zu einer fertigen Schaltfläche zusammen.
4. Das Element `<sf-button>` erzeugt dasselbe HTML mit der Klasse `sf-button` und ergänzt Ladezustand, Deaktivierung und Ereignisse.
5. Eine zusammengesetzte Komponente gruppiert diese Schaltflächen in einer Aktionsleiste und verknüpft sie mit der Auswahl von Tabellenzeilen.
6. Das Layout bestimmt, wo die Tabelle auf der Seite steht.

**Änderungen an einer unteren Ebene wirken sich automatisch auf die höheren Ebenen aus.** Ein neuer Rollenwert gilt sofort für Hilfsklassen, Komponenten und Smart-Komponenten. Das Projekt muss dafür nichts umschreiben.

## Die passende Ebene auswählen

**Wählen Sie die einfachste Ebene, die Ihre Aufgabe vollständig und ohne Doppelarbeit löst.**

- Für eine einzelne Eigenschaft wie Abstand, Farbe oder Ausrichtung genügt eine Hilfsklasse.
- Für ein wiederkehrendes Element mit einheitlicher Gestaltung verwenden Sie eine Komponente.
- Für Eingabe, Zustand, Ereignisse oder Daten verwenden Sie eine Smart-Komponente.
- Für einen wiederkehrenden Ablauf mit mehreren interaktiven Teilen verwenden Sie eine zusammengesetzte Smart-Komponente.
- Ein Layout eignet sich, wenn Sie eine Seitenstruktur als Daten speichern und zusammensetzen möchten.

Vermeiden Sie unnötige Komplexität: Eine statische Beschriftung benötigt keine Smart-Komponente, und für einen einzelnen Abstand brauchen Sie keine eigene Komponente.
