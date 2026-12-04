---
title: "Leitfaden"
description: "Einstieg in SIMAI Framework mit einer Beispielseite, die alle Ebenen verbindet, einer Übersicht nach Aufgaben und Hinweisen zum Weiterlesen."
---

# Leitfaden

Dieser Leitfaden erläutert den Aufbau von SIMAI Framework: welche Ebenen es gibt, wie Sie sie einbinden und wie sie zusammenspielen. Die vollständigen Listen der Klassen, Tokens und Einstellungen finden Sie in den Referenzen.

## Beispiel

Die folgende Bestellkarte kombiniert die Ebenen, die Sie in diesem Leitfaden kennenlernen.

:::example {id="guide/order-card" label="Bestellkarte"}
:::

So ist die Karte aufgebaut:

1. **Tokens und Farbschema.** Hintergrund, Rahmen, Textfarbe und Eckenradius ergeben sich aus den Rollen `--sf-surface-card`, `--sf-outline-variant`, `--sf-on-surface-variant` und `--sf-radius--surface`. Im dunklen Farbschema ändern sich die Rollenwerte, das HTML bleibt gleich. Siehe [Tokens, Farben und Farbschemata](/de/guide/colour/).
2. **Hilfsklassen.** Die Klassen `flex`, `flex-wrap`, `gap-1` und `gap-2` bestimmen Anordnung und Abstände. Jede Klasse setzt eine Eigenschaft. Siehe [Hilfsklassen und Layout](/de/guide/utilities/).
3. **Klassenbasierte Komponenten.** Die Karte ist ein normales `<article>` mit `sf-card`. „Absenden“ ist ein normales `<button>` mit `sf-button`, ohne zusätzliches Verhalten. Siehe [Komponenten](/de/guide/components/).
4. **Smart-Komponenten.** Die Kennzeichnung „Bezahlt“, das Kommentarfeld und die Schaltfläche „Bestellung bearbeiten“ sind die eigenen HTML-Elemente `<sf-tag>`, `<sf-input>` und `<sf-button>`. Sie verwalten Zustand und Ereignisse. Siehe [Smart-Komponenten](/de/guide/smart-components/).

Die Seite bindet nur den Kern ein. Der Loader erkennt die Klassen und Tags und lädt die benötigten Module automatisch. Wie Sie eine solche Seite von Grund auf erstellen, zeigt der [Schnellstart](/de/guide/introduction/quick-start/).

## Wo fange ich an?

|Aufgabe|Einstieg|
|:---|:---|
|Erste Seite: Framework vom CDN laden und das Ergebnis sehen|[Schnellstart](/de/guide/introduction/quick-start/)|
|HTML mit Klassen gestalten: Anordnung, Abstände, Farben und Text ohne eigenes CSS|[Hilfsklassen und Layout](/de/guide/utilities/)|
|Eine Oberfläche aus Schaltflächen, Feldern, Listen und Dialogen erstellen|[Komponenten](/de/guide/components/)|
|Eine eigene Smart-Komponente mit Eigenschaften, Vorlagen, Ereignissen und Manifest erstellen|[Smart-Komponenten](/de/guide/smart-components/)|
|Eine Seite als Daten für CMS und Editor beschreiben|[Layouts und Komposition](/de/guide/layouts/)|
|Ein bestehendes Projekt aktualisieren und auf die kanonischen Namen umstellen|[Projekt aktualisieren](/de/guide/connection/updating/)|

## Übersicht über den Leitfaden

Die Abschnitte bauen aufeinander auf und führen von den Grundlagen zu komplexeren Themen.

|Abschnitt|Inhalt|
|:---|:---|
|[Einführung](/de/guide/introduction/)|Was das Framework ist, wie seine Ebenen zusammenhängen, wofür das Projekt zuständig ist und wie Sie starten|
|[Einbindung und Aktualisierung](/de/guide/connection/)|Loader, Pakete, CDN und eigene Dateien, Versionen festschreiben und Änderungen nachvollziehen|
|[Tokens, Farben und Farbschemata](/de/guide/colour/)|Basiswerte und Rollen, Paletten, Deckkraft, Kontrast, Farbschemata und Kaskadenebenen|
|[Größen, Abstände, Text und Form](/de/guide/size-and-type/)|Größenskala, Abstände, Typografie, Rahmen, Radien, Fokus und Schreibrichtung|
|[Hilfsklassen und Layout](/de/guide/utilities/)|Syntax der Hilfsklassen, Werte, Bedingungen und Layout|
|[Komponenten](/de/guide/components/)|Aufbau, Einstellungen, Größen, Zustände und Formularfelder|
|[Smart-Komponenten](/de/guide/smart-components/)|Eigene HTML-Elemente mit Eigenschaften, Vorlagen, Ereignissen, Zuständen und Manifest|
|[Komponentensets](/de/sets/)|Fertige Smart-Komponenten für einzelne Aufgaben: Einbindung mit einer Zeile, Versionen und Lizenz|
|[Layouts und Komposition](/de/guide/layouts/)|Seiten als Daten: Dokumente, Blöcke, Datenquellen und Editor|
|[Barrierefreiheit](/de/guide/accessibility/)|Unterstützung durch das Framework, WCAG und gesetzliche Vorgaben, Checkliste für Autoren, Anzeigeeinstellungen und Mustererklärung|
|[Standards, Qualität und KI](/de/guide/standards/)|Verbindliche Anforderungen, Prüfungen für Framework und Projekt sowie Arbeiten mit KI|
|[Glossar](/de/guide/glossary/)|Begriffe des Leitfadens|

## So sind die Seiten aufgebaut

- Der Leitfaden erklärt die Zusammenhänge. Die vollständigen Verzeichnisse der Klassen, Tokens, Einstellungen und Ereignisse finden Sie unter [Hilfsklassen](/de/utilities/), [Komponenten](/de/components/) und [Smart-Komponenten](/de/smart/). Der Text verzichtet auf Mengenangaben, die sich mit jeder Version ändern können.
- Vor jedem Beispiel erfahren Sie, was es zeigt. Danach lesen Sie, worauf es ankommt. Die Codebeispiele sind vollständig und ausführbar.
- Begriffe werden bei der ersten Verwendung erklärt und im [Glossar](/de/guide/glossary/) gesammelt. „Muss“, „darf nicht“ und „empfohlen“ kennzeichnen Regeln. Der Leitfaden verwendet die kanonischen Namen. Veraltete Bezeichnungen stehen unter [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/).

## Zum Weiterlesen

- [Schnellstart](/de/guide/introduction/quick-start/) – eine erste Seite ohne Build-Werkzeug erstellen.
- [Ebenen des Frameworks](/de/guide/introduction/levels/) – die passende Ebene für eine Aufgabe auswählen.
- [Komponentenreferenz](/de/components/) – fertige Komponenten nachschlagen.
- [Glossar](/de/guide/glossary/) – die Begriffe des Leitfadens.
