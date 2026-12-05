---
title: "Komponentenpakete"
description: "Komponentenpakete ergänzen SIMAI Framework um Smart-Komponenten für Administration, Datenansichten, Chat, Seiteneditor, Diagramme und Effekte. Ein Attribut am Kernskript lädt die benötigten Pakete."
---

# Komponentenpakete

Das kostenlose SIMAI Framework enthält allgemeine Oberflächenbausteine:
Hilfsklassen, Komponenten, Smart-Komponenten, eine einfache Liste und eine
einfache Tabelle. Für konkrete Aufgaben wie Administration, Aufgabenboards,
Chat, Seitenbearbeitung und Diagramme gibt es **Komponentenpakete**, die
auf Framework aufbauen.

Die Pakete setzen SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0)
oder neuer voraus. Die Mindestversion für jede Paketausgabe steht im Katalog
unten. Projekte mit einer festgelegten Ausgabe des früheren Pakets `pro`
können diese bis zum 1. März 2027 verwenden. Siehe [Pro](/de/pro/).

## Was ist ein Komponentenpaket?

Ein Paket bündelt Smart-Komponenten für eine Aufgabe und veröffentlicht
sie gemeinsam:

- Jedes Paket hat einen kurzen Namen wie `effects` oder `chat`.
- Es baut auf SIMAI Framework auf und verwendet dessen Komponenten.
- Es beschreibt seine Komponenten selbst. Neue Paketkomponenten setzen daher
  keine neue Framework-Ausgabe voraus.
- Es erscheint unter `@simai-studio/<Paket>` mit eigener Version auf npm.

Die Seite lädt SIMAI Framework und nennt die gewünschten Pakete am selben
Skript-Tag:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

Der Loader lädt nur die Paketkomponenten, die auf der Seite vorkommen.
Siehe [Ein Komponentenpaket einbinden](/de/sets/connect/).

## Was gehört zu Framework und was zu einem Paket?

- Die allgemeinen Bausteine gehören zu SIMAI Framework: Schaltflächen, Felder,
  Menüs, Listen, Formulare, Dialoge, Tokens und Themes.
- Ein Paket erfüllt eine konkrete Aufgabe und setzt seine Bausteine aus
  Framework-Komponenten zusammen.
- Pakete können voneinander abhängen. Der Chat zeigt zum Beispiel
  Unterhaltungen mit Komponenten aus `view` an. Die Seite nennt in diesem
  Fall beide Pakete.

Einfache Listen und Tabellen bleiben Bestandteil des kostenlosen SIMAI
Framework. Nutzen Sie `view`, wenn die Daten eine Sortierung, Filter,
Seitennavigation oder eine andere Darstellung benötigen.

## Paketkatalog

Der Katalog wird aus dem Ausgabeverzeichnis `@simai-studio/sets` und den
Paketmetadaten zusammengestellt und mit ihnen aktualisiert. Er führt die
jeweils neueste Ausgabe auf.

:::card
### Administration — `admin`

Rahmen für die Administration: Administrationsmenü `sf-admin-menu` (Websitebereiche über die Navigationsschnittstelle, Suche, Objektmenü, Bearbeitungsmodus und Einstellungen), Seitenrahmen `sf-admin-shell`, Benachrichtigungsliste `sf-admin-notifications` und Anzeige für Hintergrundaufgaben `sf-admin-activity`.

- Version: **1.3.0**, Ausgabe `admin-5e9efe2d552a` vom 30.11.2026, erstellt mit SIMAI Framework `ui-23a7f858ed53` (Kern `>=1.67.0`).
- Komponenten: `sf-admin-menu` 1.18.0, `sf-admin-shell` 1.1.0 (Vorschau), `sf-admin-notifications` 1.0.0 (Vorschau), `sf-admin-activity` 1.0.0 (Vorschau)
- npm-Paket: `@simai-studio/admin`, auf der Seite — `data-sf-sets="admin"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- [Paketdokumentation](/de/sets/admin/) · [Paketwebsite admin.simai.io](https://admin.simai.io/)
:::

:::card
### Diagramme — `chart`

Linien-, Säulen-, Kreis-, Trichter-, Streu-, Radar-, Kerzen-, Wasserfall-, Sankey- und Sunburst-Diagramme, Heatmaps, Skalen, Boxplots, Treemaps, Zeitleisten und Karten. Jedes Diagramm bietet Tooltips, einen per Tastatur steuerbaren Cursor, eine Textbeschreibung und eine Datentabelle.

- Version: **1.3.0**, Ausgabe `chart-105ea59b8819` vom 22.11.2026, erstellt mit SIMAI Framework `ui-078a4b4c6f6e` (Kern `>=1.38.0`)
- Komponenten: `sf-chart-bar` 0.6.0 (Vorschau), `sf-chart-box` 0.2.0 (Vorschau), `sf-chart-candlestick` 0.1.1 (Vorschau), `sf-chart-funnel` 0.1.1 (Vorschau), `sf-chart-gauge` 0.1.1 (Vorschau), `sf-chart-heatmap` 0.1.2 (Vorschau), `sf-chart-line` 0.5.0 (Vorschau), `sf-chart-map` 0.1.1 (Vorschau), `sf-chart-metric` 1.0.0 (Vorschau), `sf-chart-parts` 0.4.0 (Vorschau), `sf-chart-pie` 0.4.0 (Vorschau), `sf-chart-radar` 0.2.0 (Vorschau), `sf-chart-sankey` 0.1.1 (Vorschau), `sf-chart-scatter` 0.2.0 (Vorschau), `sf-chart-sparkline` 0.2.1 (Vorschau), `sf-chart-sunburst` 0.1.1 (Vorschau), `sf-chart-timeline` 0.1.1 (Vorschau), `sf-chart-treemap` 0.1.1 (Vorschau), `sf-chart-waterfall` 0.2.0 (Vorschau)
- npm-Paket: `@simai-studio/chart`, auf der Seite — `data-sf-sets="chart"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- [Paketdokumentation](/de/sets/chart/)
:::

:::card
### Chat — `chat`

Unterhaltungen auf einer Seite: Chatfenster `sf-chat-window` mit Gesprächsliste, Unterhaltung, Eingabefeld und Personenwahl. Die einzelnen Komponenten sind Chatnachricht `sf-chat-message`, Eingabefeld `sf-chat-composer`, Gesprächspartnerwahl `sf-chat-interlocutor` und Gesprächsliste `sf-chat-threads`.

- Version: **1.2.0**, Ausgabe `chat-1b76c55e12c8` vom 01.12.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.58.0`).
- Komponenten: `sf-chat-window` 1.15.0, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm-Paket: `@simai-studio/chat`, auf der Seite — `data-sf-sets="chat"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- Benötigtes Paket: `view` `>=1.3.0 <2.0.0`
- [Paketdokumentation](/de/sets/chat/)
:::

:::card
### Seiteneditor — `editor`

Der gemeinsame Seitenblock-Editor `sf-editor` bearbeitet Layout und Text in einem Dokument. Er unterstützt die Bearbeitung in verschiedenen Verschachtelungsebenen, den Blockkatalog, Einstellungen, Datenanbindung, Blockerstellung und Seiteneigenschaften. Die Anwendung stellt die Seite, die Blöcke, das Theme, die Berechtigungen und die Datenquellen bereit.

- Version: **1.6.3**, Ausgabe `editor-bf638d73f3ea` vom 28.11.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.43.0`)
- Komponenten: `sf-editor` 1.6.3
- npm-Paket: `@simai-studio/editor`, auf der Seite — `data-sf-sets="editor"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- [Paketdokumentation](/de/sets/editor/)
:::

:::card
### Effekte — `effects`

Animierte Seitenhintergründe: `sf-effect`, seine Laufzeit und der Effektkatalog.

- Version: **1.0.0**, Ausgabe `effects-ad9823f83a56` vom 03.11.2026, erstellt mit SIMAI Framework `ui-eea8c0a97cc7` (Kern `>=1.25.0`)
- Komponenten: `sf-effect` (Vorschau)
- npm-Paket: `@simai-studio/effects`, auf der Seite — `data-sf-sets="effects"`
- Lizenz: Apache-2.0, wie SIMAI Framework
- [Paketdokumentation](/de/sets/effects/) · [Paketwebsite effects.simai.io](https://effects.simai.io/)
:::

:::card
### E-Mails — `mail`

Bausteine für E-Mail-Editoren: E-Mail-Liste `sf-mail-letters`, Blockbibliothek `sf-mail-library`, E-Mail-Struktur `sf-mail-structure`, Arbeitsfläche `sf-mail-canvas` und Eigenschaften `sf-mail-inspector`. Die Anwendung stellt E-Mails und Blöcke bereit und speichert Änderungen.

- Version: **1.0.2**, Ausgabe `mail-2cc3c5454ba2` vom 27.11.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.69.0`)
- Komponenten: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- npm-Paket: `@simai-studio/mail`, auf der Seite — `data-sf-sets="mail"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- [Paketdokumentation](/de/sets/mail/)
:::

:::card
### Datenansichten — `view`

Anwendungsdatensätze in verschiedenen Ansichten: `sf-view` über einer Datenschnittstelle, Tabelle `sf-view-table` mit Suche, Filtern, Sortierung, Seiten, Spalten und Zeilenaktionen, Datensatzkarte `sf-view-properties`, Feed `sf-view-flow`, Board `sf-view-board`, Karten `sf-view-cards` und Kalender `sf-view-calendar`.

- Version: **1.21.0**, Ausgabe `view-b3726e054f88` vom 30.11.2026, erstellt mit SIMAI Framework `ui-23a7f858ed53` (Kern `>=1.69.0`).
- Komponenten: `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (Vorschau), `sf-view-board` 1.5.2 (Vorschau), `sf-view-cards` 1.5.4 (Vorschau), `sf-view-calendar` 1.3.3 (Vorschau)
- npm-Paket: `@simai-studio/view`, auf der Seite — `data-sf-sets="view"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- [Paketdokumentation](/de/sets/view/)
:::

## Arbeiten mit Komponentenpaketen

- [Ein Komponentenpaket einbinden](/de/sets/connect/) — das Attribut am Kernskript.
- [Versionen und Kompatibilität](/de/sets/versions/) — die passende Ausgabe für Ihr SIMAI Framework auswählen.
- [Lizenz](/de/sets/licence/) — welche Pakete kostenpflichtig sind.
- [Komponentennamen](/de/sets/names/) — wie das Namensverzeichnis Konflikte verhindert.
