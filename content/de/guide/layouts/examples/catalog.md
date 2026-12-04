---
title: "Produktkatalog"
description: "Einen Produktkatalog aus einem Seitenbaum mit Abschnitten, Spalten und Produktkarten aufbauen."
---

# Produktkatalog

Dieses Beispiel verbindet die eingebauten Typen mit einem externen Datenverweis. Ein eigener Katalogtyp ist dafür nicht erforderlich:

- Abschnitt mit Überschrift und Einführungssatz;
- Spalten: in der ersten — Platz für Filter, in der zweiten — für Karten;
- Zuweisung der Sektion an die Gruppe `products` des Eigentümers `project/catalog` der Revision `42`.

Die Demonstration führt keinen Netzwerkaufruf durch: Sie zeigt eine Link zu den Daten und den Rahmen an. Die Produkte werden vom Projekt abgerufen, das Projekt überprüft die Berechtigungen. Wenn das Projekt diesen Katalog als Block – Vorlage ([Block](/de/guide/layouts/building/block/)) – speichert, speichert der Dokumentvorlage denselben externen Link.

Beispiel ist für die Integration mit einer Website- oder Anwendungsbasierten Content-Management-System (CMS)-Lösung geeignet: Es trennt die Schnittstellenstruktur von der Produktauswahl.

## Beispiel im Browser

Wählen Sie „Katalog“ aus. Die erste Spalte enthält die Filter, die zweite die Einträge. Äußere Produkte werden hier nicht geladen: Die Anzeige zeigt eine Link zu den Daten und einen Rahmen mit Spalten an. Vergleichen Sie das Feld `bindings` im Dokument mit dem in dem Bericht.

:::internal_preview {size="tall" title="Funktionsbeispiel"}
[Demonstration öffnen](/de/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.de.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.de.js" lang="javascript" title="index.js"}
:::
