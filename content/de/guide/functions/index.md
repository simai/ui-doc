---
title: "Funktionen"
description: "Gemeinsame Funktionen von SIMAI Framework für Seitenskripte: Module laden, Texte und Sprache verwalten, Aktionen auslösen, Bildschirm und Einstellungen abfragen."
---

# Funktionen

Mit den Funktionen des SIMAI Framework können Seitenskripte das Laden abwarten, Elemente erzeugen, Datumsangaben lokalisieren, Text kopieren, Meldungen anzeigen oder die Leseposition in einem Nachrichtenverlauf halten. Jede Funktion hat eine eigene Seite mit Aufruf, Verfügbarkeit und einem ausführbaren Beispiel. Die nach Ebenen geordnete Übersicht aller Namen unter `window.SF` steht in der [JavaScript-API](/de/guide/connection/js-api/).

## Laden und Betriebsbereitschaft

Warten Sie auf den Loader, laden Sie den Komponenten, erstellen Sie ein Element und schreiben Sie Ihren smarten Komponenten.

- [Bereitschaft des Loaders](/de/guide/functions/loading/ready/) — `SF.ready`
- [Nachfragebasierte Laden](/de/guide/functions/loading/loader/) – `SF.Loader`
- [Warten auf Element](/de/guide/functions/loading/when-defined/) – `SF.whenDefined`
- [Erstellung des Elements](/de/guide/functions/loading/create/) – `SF.create`, `SF.createAsync`
- [Laden der Basis von Smart-Komponenteen](/de/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [Smart-Komponente](/de/guide/functions/loading/smart/) – `SF.smart`
- [API des Sets](/de/guide/functions/loading/package/) – `SF.package`

## Text, Sprache und Werte

Das Wert anzeigen auf der Seiten-Sprache, das Wort der Komponente nehmen, einen fremden HTML-Code einfügen und eine Maske auf das Feld legen.

- [Daten, Zahlen und Größen](/de/guide/functions/text/format/) — `SF.format`
- [Seitenlanguage](/de/guide/functions/text/language/) — `SF.language`
- [Wort des Komponenten](/de/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [Ausländischer HTML](/de/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [Maske für das Feld](/de/guide/functions/text/mask/) – `SF.Mask`

## Aktionen auf der Seite

Text kopieren, Ergebnis melden und Thema wechseln.

- [Textkopieren](/de/guide/functions/actions/copy-text/) – `SF.copyText`
- [Code-Auszeichnung im Text](/de/guide/functions/actions/code-copy/) – `SF.codeCopy`
- [Benachrichtigungen](/de/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [Thema](/de/guide/functions/actions/theme/) – `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## Bildschirm und Scrollposition

Die Seitenbreite ermitteln, den Platz in der Leiste behalten und die Leiste an der Ankerstelle positionieren.

- [Prüfpunkte](/de/guide/functions/screen/breakpoints/) – `SF.breakpoints`
- [Lage des Lesens](/de/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [Ankerbindung](/de/guide/functions/screen/position/) – `SF.Position`
- [Gerät: Tastaturansicht und Zeiger](/de/guide/functions/screen/device/) — `SF.device`
- [Längeres Drücken](/de/guide/functions/screen/long-press/) – `SF.longPress`

## Einstellungen der Nutzenden

Speichere die gewählte Variante des Benutzers und erlaube ihm, ein Symbol auszuwählen.

- [Einstellungen für den Ansichttyp](/de/guide/functions/person/preferences/) – `SF.Preferences`
- [Wahlzeichen](/de/guide/functions/person/icons/) – `SF.icons`

## Funktionen von Mengen

Die Komponenten (pro, view, chat, mail, editor, effects, chart) stellen ihre Funktionen über [`SF.package('<Satz>')`](/de/guide/functions/loading/package/) bereit. Was darin enthalten ist, beschreibt die Dokumentation des Komponentensatzes.
