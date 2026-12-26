---
title: "Versionen und Kompatibilität"
description: "Jede Paketausgabe setzt eine bestimmte Version von SIMAI Framework voraus und steht im gemeinsamen Ausgabeverzeichnis @simai-studio/sets. Daraus wählt der Loader eine passende Ausgabe."
---

# Versionen und Kompatibilität

Jedes Komponentenpaket hat eine eigene Version und erscheint unabhängig von
SIMAI Framework. Das gemeinsame Ausgabeverzeichnis nennt die Voraussetzungen
jeder Ausgabe. Der Loader wählt daraus eine Ausgabe, die zur Seite passt.

## Speicherort der Ausgaben

- Jedes Paket wird als `@simai-studio/<Paket>` auf npm veröffentlicht, etwa
  `@simai-studio/effects`. jsDelivr stellt die Dateien unter
  `https://cdn.jsdelivr.net/npm/@simai-studio/<Paket>@<Version>/dist/smart/` bereit.
- Alle Ausgaben stehen im npm-Paket `@simai-studio/sets`. Die Veröffentlichung
  fügt den Eintrag hinzu. Bereits erfasste Ausgaben sind unveränderlich.

## Mindestversion von SIMAI Framework

Das Verzeichnis erfasst je Paketausgabe:

- die Paketversion;
- die SIMAI-Framework-Ausgabe, auf der das Paket erstellt und geprüft wurde;
- die Mindestversion des Kerns (`core.runtime`), zum Beispiel `>=1.25.0`;
- andere Pakete, die für den Betrieb erforderlich sind;
- Prüfsummen zur Kontrolle des Ausgabearchivs.

Das Verzeichnis liegt unter
`https://cdn.jsdelivr.net/npm/@simai-studio/sets@1/index.json`. So sieht ein
Eintrag aus:

```json
{
  "set": "effects",
  "release": "effects-ad9823f83a56",
  "version": "1.0.0",
  "framework": {
    "core_runtime": ">=1.25.0",
    "pair": "ui-eea8c0a97cc7"
  },
  "requires_sets": [],
  "published_on": "2026-11-03"
}
```

Der vollständige Eintrag enthält weitere Felder, darunter die Quellrevision und
die Prüfsummen.

Ein Paket läuft mit der vorgesehenen SIMAI-Framework-Ausgabe und mit neueren
Ausgaben. Nennt die Seite ein Paket ohne feste Version, lädt der Loader die
neueste Ausgabe aus dem Verzeichnis, deren Mindestversion der verwendete Kern
erfüllt. Ausgaben mit neuerem erforderlichem Kern überspringt er.

## Aktualisieren

- Ohne feste Version in `data-sf-sets` erhält die Seite eine kompatible neue
  Paketausgabe unmittelbar nach ihrer Veröffentlichung. Das eignet sich für
  Entwürfe und Demonstrationen.
- Für produktive Projekte legen Sie die Paketversion fest
  (`data-sf-sets="effects@1.0.0"`) und erfassen sie in der Sperrdatei neben
  der Framework-Ausgabe. Siehe [Versionen](/de/guide/connection/versions/).
- Prüfen Sie beim Aktualisieren von SIMAI Framework, ob die festgelegten
  Paketversionen passen. Prüfen Sie beim Aktualisieren eines Pakets, ob die
  Framework-Version des Projekts dessen Anforderungen erfüllt.
