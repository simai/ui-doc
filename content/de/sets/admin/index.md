---
title: "Administration"
description: "Administrationsmenü, Seitenrahmen, Benachrichtigungen und Hintergrundaktivitäten für SIMAI Framework."
---

# Administration

Das Paket `admin` bildet den Rahmen der Administration. Das Menü
`<sf-admin-menu>` zeigt die Websitebereiche anhand der Antworten der Anwendung
über die Navigationsschnittstelle. Dazu gehören die Bereichsleiste, die
Bereichsspalte, die Suche, Favoriten, Benachrichtigungen und das Profil.
Der Seitenrahmen `<sf-admin-shell>`, die Benachrichtigungsliste
`<sf-admin-notifications>` und die Anzeige für Hintergrundaufgaben
`<sf-admin-activity>` sind auf der Paketwebsite
[admin.simai.io](https://admin.simai.io/) beschrieben.

## Einbinden

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Tabellen und Datensatzkarten in der Administration liefert das Paket `view`.
Wenn die Seite sie benötigt, nennt sie beide Pakete: `data-sf-sets="admin view"`.

## Seiten

- [Administrationsmenü](/de/sets/admin/admin-menu/) — Navigationsleiste und Bereichsspalte mit Suche, Favoriten, Benachrichtigungen und Profil auf Grundlage der Antworten der Anwendung.

## Paketausgabe

Die Angaben stammen aus dem Ausgabeverzeichnis `@simai-studio/sets` und den Paketmetadaten.

- Version: **1.2.3**, Ausgabe `admin-dfdf718c8ae4` vom 27.11.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.67.0`)
- Komponenten: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (Vorschau), `sf-admin-notifications` 1.0.0 (Vorschau), `sf-admin-activity` 1.0.0 (Vorschau)
- npm-Paket: `@simai-studio/admin`, auf der Seite — `data-sf-sets="admin"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
- [Paketwebsite admin.simai.io](https://admin.simai.io/)
