---
title: "Was ist SIMAI Framework?"
description: "Was SIMAI Framework bietet, für wen es gedacht ist und welche Aufgaben es löst."
---

# Was ist SIMAI Framework?

SIMAI Framework stellt aufeinander abgestimmte Bausteine für Benutzeroberflächen bereit: Tokens, Hilfsklassen, Komponenten, Smart-Komponenten und Layouts. Hier erfahren Sie, wozu das Framework dient und für wen es gedacht ist.

## Was ist SIMAI Framework?

**SIMAI Framework** ist ein Frontend-Framework für einheitliche, responsive Weboberflächen. Es gibt Projekten ein gemeinsames Vokabular aus Design-Tokens, CSS-Hilfsklassen, Komponenten, Smart-Komponenten und als Daten beschriebenen Seiten.

Das Framework wird fertig gebaut ausgeliefert. Das Projekt bindet ein Stylesheet und ein Skript ein und verwendet die Klassen und Tags des Frameworks im HTML. Der Loader erkennt die verwendeten Teile und lädt die erforderlichen Stile und Skripte. Das CSS muss bei der Installation nicht neu gebaut werden.

Für wen eignet es sich?

- **Für Frontend-Entwickler und HTML-Autoren:** Sie erstellen Seiten mit fertigen Klassen und Elementen, ohne Abstände, Farben oder Schaltflächen jedes Mal neu zu entwerfen.
- **Für Backend- und CMS-Entwickler:** Die Oberfläche bleibt von der Serverseite getrennt. Sie können sie aktualisieren, ohne die Vorlagen jeder Website anzupassen.
- **Für Designer:** Größenstufen, Farben und Farbschemata aus dem Entwurf stehen im Code mit denselben Werten zur Verfügung.
- **Für KI-Werkzeuge:** Jeder Baustein verfügt über eine maschinenlesbare Beschreibung, anhand derer er sich gezielt einsetzen lässt.

SIMAI Framework funktioniert unabhängig von der Serverplattform auf einer statischen Seite, in einer Webanwendung oder in einem CMS. Es benötigt im Browser nur HTML, CSS und JavaScript.

## Welche Aufgabe löst das Framework?

Das Framework liefert eine einheitlich aufgebaute Oberflächenschicht aus einer zentralen Quelle. Menschen und KI-Werkzeuge können sie anhand ihrer Dokumentation einsetzen. Das bringt dem Projekt vier konkrete Vorteile:

1. **Ein gemeinsames Gestaltungssystem.** Hilfsklassen, Komponenten, Smart-Komponenten und Layouts verwenden dieselben Tokens, Namen und Einstellungen. Eine Schaltfläche, ein Feld und eine Liste derselben Größe stehen in einer Linie, weil sie dieselbe Stufe der [gemeinsamen Größenskala](/de/guide/size-and-type/size-ladder/) verwenden.
2. **Zentrale Distribution mit festgeschriebenen Releases.** Die Implementierung liegt in der Framework-Distribution. Das Projekt verweist auf einen bestimmten [Release](/de/guide/introduction/structure/#release). Ein Wechsel aktualisiert alle Stellen, die das Element verwenden. Erforderliche Projektanpassungen stehen im Änderungsprotokoll. Siehe [Lebenszyklus von Änderungen und Kompatibilität](/de/guide/connection/change-lifecycle/) und [Projekt aktualisieren](/de/guide/connection/updating/#ein-projekt-aktualisieren).
3. **Getrennte Zuständigkeiten.** Das Projekt beschreibt, *was* es benötigt: Klasse, Tag, Einstellungen und Daten. Das Framework bestimmt, *wie* die Oberfläche dargestellt wird und reagiert. Geschäftsregeln, Daten und Berechtigungen liegen beim Projekt. Siehe [Framework und Projekt](/de/guide/introduction/framework-and-project/).
4. **Maschinenlesbare Verträge für Menschen und KI.** Smart-Komponenten haben ein Manifest, Änderungen ein Protokoll, Distributionen einen Release-Eintrag und Layouts ein JSON-Schema. Menschen lesen den Leitfaden. KI-Werkzeuge und automatisierte Prüfungen können auf die Verträge zugreifen und die Regeln unmittelbar anwenden. Siehe [Mit KI arbeiten](/de/guide/standards/ai/#mit-ki-arbeiten).

## Beispiel

Eine Produktkarte lässt sich aus Tokens, Hilfsklassen und klassenbasierten Komponenten aufbauen. Wenn eine Variantenauswahl den Preis oder die Verfügbarkeit ändern soll, ergänzen Sie eine Smart-Komponente. Das Projekt lädt weiterhin die Daten und prüft die Berechtigungen.

:::internal_preview {size="tall" title="Produktkarten auf verschiedenen Ebenen des Frameworks"}
[Demo öffnen](/de/demos/guide/product-block/)
:::
