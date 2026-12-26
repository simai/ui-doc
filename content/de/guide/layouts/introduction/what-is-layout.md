---
title: "Was ist ein Layout?"
description: "Ein Layout beschreibt die Struktur einer Seite als prüfbare Daten."
---

# Was ist ein Layout?

Ein Layout beschreibt die Struktur einer Seite. So erhalten Server, Browser, Editor und KI dieselbe überprüfbare Beschreibung, aus der sich die HTML-Darstellung erzeugen lässt.

## Definition

**Makup** ist eine Beschreibung einer Seite im JSON-Format: aus welchen Teilen sie besteht, wie diese ineinander eingebettet sind und in welcher Reihenfolge sie angeordnet sind. Ein fertiger Makup ist ein Dokument im Format `simai.composition.document` mit `"schema_version": 1` zur Seite; die alte Kennung `simai.composition.document.v1` wird ebenfalls anerkannt – beispielsweise wird ein Dokument, das aus einem alten Rezept in der alten Form zusammengesetzt wurde, so markiert (siehe [Namen und Versionen](/de/guide/standards/map/#namen-und-versionen)). Darin werden die Elementtypen, ihre Einstellungen und der Inhalt gespeichert. Das Framework prüft das Dokument und wandelt es in einen sicheren HTML-Code um.

Hauptprinzip: **eine Eintragung – eine und dieselbe Seite überall**. Server, Browser, Editor, Dokumentationsgenerator und KI arbeiten mit demselben Dokument und nach den gleichen Regeln. Das gleiche Dokument erzeugt die gleiche normalisierte Form und denselben Hash (SHA-256) in Node.js, im Browser und bei der PHP-Prüfung. Daher kann das Ergebnis gekéshiert, verglichen und wiedergewonnen werden.

## Einsatzbereiche

- **Die Seite ist von der Markierung getrennt.** Die Daten der Seite stammen aus der Struktur. HTML wird am Ende aus der Struktur generiert.
- Die Seite kann in der Website-Verwaltungssoftware zusammengefasst werden. Der Seiteneditor verschiebt Abschnitte und bearbeitet den Text, nicht HTML-Zeilen.
- **Eine Seite – verschiedene Varianten.** Die Website-Konfiguration wählt beispielsweise eine kurze oder erweiterte Überschrift, während der Collector nur den ausgewählten Zweig auftönt.
- **Vor dem Anzeigen.** Unbekannter Typ, falscher Slot, gefährliche Referenz oder Überschreitung des Limits tritt vor dem Zeitpunkt auf, an dem die Seite dem Benutzer angezeigt wird.
- **Maschinelles Beschreiben.** Das Layout ist geeignet zur Generierung und Prüfung von KI: Jedes Feld ist in der Schema deklariert, es kann kein „bequemes“ Feld erfinden.

## Beispiel: Katalog

Der Katalog kann als eine Seite dargestellt werden, in der eine Abschnitt mit Überschrift, Einführungstext sowie Spalten für Filter und Produkte enthalten ist. Der JSON beantwortet die Frage „was zu zeigen ist“, der Framework entscheidet „wie zu überprüfen und anzuzeigen“, während das Projekt die Produkte herunterlädt und bestimmt, welche dem Benutzer verfügbar sind.

:::internal_preview {size="tall" title="Katalog aus JSON-Muster"}
[Demonstration öffnen](/de/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.de.json" lang="json" title="Katalogdokument"}
:::

## Was außerhalb des Layouts liegt

Der Mockup beantwortet die Frage „**was zu zeigen**“. Er enthält nicht:

- HTML, JavaScript, PHP, SQL, Abfragen und Ausdrücke;
- beliebiger CSS-Klassen – nur erlaubte Formatierungen;
- Geheime: Passwörter, Tokens, Cookies, Authorisierungsheader;
- Entscheidungen über Zugriffsrechte und Geschäftsregeln.

Diese Prüfregel lautet: Schlüssel wie `html`, `script`, `class`, `query`, `sql`, `token`, `password` werden an beliebiger Stelle im Dokument mit Code `executable_or_secret_field_forbidden` abgelehnt.

## Wann sich ein Layout erübrigt

Eine normale unveränderbare Seite kann man manuell mit HTML erstellen, wobei Komponenten und Hilfsfunktionen ([Hilfsfunktionen und Layout](/de/guide/utilities/what-is/) und [Komponenten](/de/guide/components/what-is/#was-ist-eine-komponente)) verwendet werden. Ein Vorlage-Modell wird benötigt, wenn die Seitenstruktur getrennt von der Strukturierung gespeichert, zwischen Systemen übertragen, je nach Einstellungen zusammengesetzt, in einem Editor bearbeitet oder mit KI erstellt werden muss.

## Bedeutung des Begriffs „Layout“ im Framework

Im Abschnitt [Tools und Layout](/de/guide/utilities/layout/) bezeichnet „Layout“ und Layout-Tools (`grid`, `flex` usw.) das CSS-Layout von Elementen. In diesem Abschnitt bezeichnet „Layout“ ein Dokument zur Komposition. Es umfasst verschiedene Ebenen: Das Layout beschreibt das Baumodell der Seite, während die Layout-Tools bereits vorhandenen HTML-Code formatieren.

## Siehe auch

- [Rezept, Dokument und HTML](/de/guide/layouts/introduction/recipe-document-html/) – drei Ansichten einer Seite.
- [Layout](/de/guide/utilities/layout/) – Layout-Tools.
- [Was ist ein Komponente](/de/guide/components/what-is/#was-ist-eine-komponente) – Komponenten.
