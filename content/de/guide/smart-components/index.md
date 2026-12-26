---
title: "Smart-Komponenten"
description: "Einstieg in Smart-Komponenten mit Einstellungen, Aktionen, Werten und Ereignissen. Mit Lesewegen für die Arbeit im Projekt, die Komponentenentwicklung und Studio."
---

# Smart-Komponenten

Dieses Kapitel beschreibt den Standard für Smart-Komponenten in SIMAI Framework, vom einzelnen Schalter bis zur vollständigen Verwaltungsansicht. Es zeigt, wie Sie Komponenten in eine Seite einbinden, zu Ansichten zusammensetzen, mit Daten verbinden und um eigene Komponenten ergänzen.

> **Stand.** Dieses Kapitel beschreibt den Standard `simai.smart-component` 1.3.15, das Vokabular `simai.smart-vocabulary` 1.1.5 und den Komponentenordner nach Standard 1.4 mit fünf manuell gepflegten Dateien. Alle Smart-Komponenten von SIMAI Framework besitzen ein standardkonformes Manifest und eine Anfangsansicht. Ihre Ordner folgen dem Format 1.4. Der [Vergleich mit der früheren Architektur](/de/guide/smart-components/comparison/) ordnet die bisherigen Begriffe ein.

## Das Modell im Überblick

Jeder smarte Komponente von außen ist eine identische Kiste mit vier Seiten:

:::diagram {engine=mermaid title="Vier Seiten der Komponentenschnittstelle: Einstellungen und Aktionen gehen ein, Werte und Ereignisse gehen aus."}
flowchart LR
    settings["Einstellungen"] --> box["Smart-Komponente als Baustein oder Komposition"]
    actions["Aktionen"] --> box
    box --> values["Werte"]
    box --> events["Ereignisse"]
:::

- **Einstellungen** und **Aktionen** gehören dazu: Sie werden von der Seite oder der Elternsammlung definiert und angefragt.
- **Werte** und **Ereignisse** werden ausgegeben: was der Komponente gehalten wird und was mit ihr geschieht.
- Draußen gibt es nichts weiter. Diese vier Listen sehen die Seite, die Studio- und die AI-Seiten.

Die Komponenten sind für moderne Browser ausgelegt: Nur das, was in allen beliebten Engine-Implementierungen vorhanden ist, wird verwendet, während die Funktionen einer einzelnen Engine lediglich als Verbesserung dienen. Es gibt keine Tabelle mit minimalen Versionen – siehe [Browser](/de/guide/smart-components/runtime/#browser).

Innerhalb eines Komponenten gibt es zwei Arten. **Teil** wurde vom Autor im Code geschrieben. **Zusammensetzung** besteht aus Teilen und wird durch drei Begriffe beschrieben:

| Begriff | Bedeutung |
| :--- | :--- |
| **Details** | Komponenten, die in der Zusammenstellung nach Rollen liegen: „Suche“, „Liste“, „Quelle“ |
| **Daten** | namensbezeichnete Build-Werte; jeder hat einen Eigentümer |
| **Regeln** | „Wenn → Nur wenn → Ausführen“ |

Die Teile wenden sich nicht gegenseitig: Sie schreiben und lesen Daten, während die Momente die Regeln verarbeiten. Von außen sieht die Assemblage genauso aus wie das Teil, weshalb sie in eine größere Assemblage eingefügt werden kann.

## Lesewege nach Aufgabe

| Aufgabe | Seiten |
| :--- | :--- |
| Den Komponenten auf die Seite platzieren | [Komponentenmodell](/de/guide/smart-components/model/), [auf der Seite](/de/guide/smart-components/page/), [Slots](/de/guide/smart-components/slots/) |
| Die Ansicht aus Komponenten zusammensetzen | [Builds](/de/guide/smart-components/assemblies/), [Rules](/de/guide/smart-components/rules/), [Data from server](/de/guide/smart-components/data/), [Personal view](/de/guide/smart-components/view-preferences/) |
| Eigenschaften des Eintrags anzeigen und bearbeiten | [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/), [Galerie von Eigenschaftstypen](/de/guide/smart-components/property-types/) |
| Ein Komponenten schreiben | [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/), [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/), [Markierung und Vorlagen](/de/guide/smart-components/markup/), [Prüfungen](/de/guide/smart-components/quality/), [Regeln für Autoren](/de/guide/smart-components/authors/) |
| Arbeiten in der Studio oder mit KI | [Studio](/de/guide/smart-components/studio/), [Für KI](/de/guide/smart-components/ai/) |
| Ihre Komponenten dem Partner oder dem Projekt übergeben | [Partnertools und Projekte](/de/guide/smart-components/packages/), [Prüfungen](/de/guide/smart-components/quality/) |

## Kapitelübersicht

- [Komponentenmodell](/de/guide/smart-components/model/) – die vier Teile der Schnittstelle, Typen, Werte, Aktionen und ihre Ergebnisse, Nebenwirkungen und Versionierung.
- [Seite](/de/guide/smart-components/page/) – Ereignisse und Aktionen auf dem Element, Schaltfläche `data-sf-action`, abgelehnte Anfragen.
- [Ordner des Komponenten- und Manifests](/de/guide/smart-components/folder/) – hier werden Komponenten erstellt, eine Ordner pro Komponente: fünf Dateien werden von der Person geschrieben, die übrigen werden durch die Build-Verarbeitung generiert, reservierte Namen, vollständiges Manifest, gespeicherter Ansichtzustand, Dokumentationsabdruck, Beispiele.
- [Markierung und Vorlagen](/de/guide/smart-components/markup/) – HTML-Vorlagen, Zustand aus der Markierung, statische Markierung und deren Abholung.
- [Sammelungen](/de/guide/smart-components/assemblies/) – Daten mit einem Eigentümer, abgeleitete Schlüssel, Rollen und Verbindungen, Anzeige und Verbergen von Details, Rolle pro Eintrag, Layouts, Interface, Rahmen und Instanzbereich.
- [Erster Frame und lazy Loading](/de/guide/smart-components/first-paint/) – Anfangsansicht jeder Komponente als Screenshot beim Aufbau, Skelett aus Screenshot und aus echten Zeilen, Box bis zum Code, Annotationen aufnehmen, erster Frame der Komposition und drei Phasen ohne Verschiebung, Bauteile sofort starten, bei Anzeige oder beim Öffnen.
- [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/) – eine gemeinsame Umgebung von Smart-Elementen auf einer Seite und deren ABI, Ladeordnung, Browser.
- [Regeln](/de/guide/smart-components/rules/) – Gründe, geschlossene Liste von Schritten, Lesen und Bedingungen, Warten auf den Host, Zweig „sonst“, parallele Startvorgänge, Schutz vor Schleifen.
- [Daten vom Server](/de/guide/smart-components/data/) – Port, Port, in dem Element angegeben, erster Antwort und leise Wiederprüfung, Quelle, Antworten des Hosts, sieben Datenzustände, Änderungen und Datenströme.
- [Persönliche Ansicht](/de/guide/smart-components/view-preferences/) – Änderungen am äußeren Erscheinungsbild des Benutzers: Schlüssel und Felder der Werte, `SF.Preferences`, Hostspeicher, Zurücksetzen.
- [Slots](/de/guide/smart-components/slots/) – Inhalt der Seite innerhalb des Komponenten, Slots mit Schnittstelle, ein Slot pro Eintrag.
- [Feldern der Form](/de/guide/smart-components/forms/) – Wert in der Form, Zurücksetzen, Prüfung, Zusammenstellung als Form, ererbter Wert.
- [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/) – Satz `SF.fieldRenderers`: Ansicht, Bearbeitung und Zellenfunktion der Datensatz-Eigenschaft nach ihrem Typ.
- [Galerie der Eigenschaftstypen](/de/guide/smart-components/property-types/) — jeder Eigenschaftstyp im Ansicht- und Bearbeitungsmodus.
- [Einträge: Zeilen und Knoten](/de/guide/smart-components/entries/) – Zustand des Eintrags, Auswahl, Eintragen in eine Zelle, Fenster für große Listen.
- [Fenster und Panels](/de/guide/smart-components/layers/) – allgemeiner Layer-Stapel, Fokus, Schließgründe, Frage an den Benutzer.
- [Aussehen](/de/guide/smart-components/look/) – Einstellung, Vorlage oder neuer Komponente; offene CSS-Variable und ihre Ebenen.
- [Sprache](/de/guide/smart-components/language/) — Wörterdateien, Wörter nach Regelcode, Wörter aus festen Listen, welche Sprache gewinnt, Plural.
- [Zugänglichkeit](/de/guide/smart-components/accessibility/) – genaues Name, Tasten und ihre Funktionen, Baustellen-Auflistung.
- [Namen und allgemeine Wörter](/de/guide/smart-components/names/) – Namen von Tags, Verben, Datentermine, Aliase zu alten Namen.
- [Partner- und Projektpakete](/de/guide/smart-components/packages/) – eigene Prüfungsabteilung, Zugriff nur über den Schnittstelle, Element-Register auf die höhere Version des Pakets.
- [Prüfungen](/de/guide/smart-components/quality/) – Konstruktionsprüfungen, Admin-Polygon vor der Freigabe, Qualitätsprofil, CI-Prüfungen, Debug-Journal.
- [Regeln für Autoren](/de/guide/smart-components/authors/) – Vertrag geändert – generiere die Dateien neu, Ansicht geändert – erstelle ein neues Screenshot, Dateien geändert – erhöhe die Version.
- [Studio](/de/guide/smart-components/studio/) – wie die Modellierung für den Menschen im Baustellen-Editor aussieht, Öffnen und Speichern ohne Verluste.
- [Für KI](/de/guide/smart-components/ai/) – maschinenlesbare Zusammenfassung des Standards mit Beispielmanifesten und Teilekatalog, Korrektur des Manifests mit Schrauben.
- [Vergleich mit dem bisherigen Gerät](/de/guide/smart-components/comparison/) – was wird nun.

## Quellen

- Standard für Autoren: `simai.smart-component` 1.3.15; Ordner mit fünf Dateien – Standard 1.4 (`docs/developer/component-files-1.4-report.md` in simai/ui-source).
- Allgemeine Umgebung und Port, der in dem Element deklariert ist, für Entwickler: `docs/developer/shared-runtime.md` und `docs/developer/early-port.md` im simai/ui-source.
- Passport, Beschreibung und Versionsabgleich: `simai.linkage` 1.0.0.
- Allgemeine Wörter, Verben und Zustände: `simai.smart-vocabulary` 1.1.5.
- Zusammenfassung für KI: `simai.smart-component.ai.json`, die von `build-ai-summary.mjs` aus Standard, Wörterbuch, Mustermuster und Katalog der Details `parts-catalogue.json` – der Schnittstellen der bereitgestellten Komponenten – konstruiert wird.

Die normative Vorschrift des Standards ist auf Englisch; bei Uneinigkeit gilt der englische Text.
