---
title: "Anzeigeeinstellungen"
description: "Mit sf-display-settings können Besucher Text bis auf 200 % vergrößern, aus fünf Farbschemata wählen sowie Abstände, Bilder und Bewegung anpassen."
---

# Anzeigeeinstellungen

Die Anzeigeeinstellungen ergänzen Optionen, die auf dem Gerät fehlen oder schwer zu finden sind. Besucher können den Text vergrößern, das Farbschema wechseln, Abstände erweitern, Bilder in Graustufen darstellen oder ausblenden und Bewegung anhalten. Die Auswahl bleibt im Browser und gilt auf jeder Seite der Website. Sie wird weder an den Server übertragen noch in Cookies gespeichert.

## Beispiel

Probieren Sie die Schaltflächen aus. Textgröße, Farbschema und Abstände ändern sich im gesamten Beispiel. Den zugehörigen Code finden Sie im Tab „JavaScript“.

:::example {id="guide/accessibility/display-settings" label="Anzeigeeinstellungen" preview=sandbox log="sf-display-settings-change" log_open=false}
:::

## Einbindung

Das Element heißt `sf-display-settings`. Mit der Voreinstellung `layout="disclosure"` erscheint eine Schaltfläche, etwa in der Kopf- oder Fußzeile. Sie öffnet die Einstellungen direkt darunter. Mit `layout="panel"` bleiben die Einstellungen aufgeklappt, beispielsweise auf einer eigenen Einstellungsseite.

```html
<sf-display-settings></sf-display-settings>
<sf-display-settings label="Ansicht für Menschen mit Sehbehinderung"></sf-display-settings>
<sf-display-settings layout="panel" show-font show-links></sf-display-settings>
```

Die Standardschaltfläche öffnet die Anzeigeeinstellungen. Mit `label` können Sie eine vertraute Bezeichnung beibehalten, etwa die auf russischen Websites gebräuchliche Bezeichnung für eine Ansicht für Menschen mit Sehbehinderung. Die Optionen für Schriftart (`show-font`) und unterstrichene Links (`show-links`) müssen Website-Autoren ausdrücklich aktivieren.

## Optionen

| Gruppe | Auswahl | Wirkung |
|:---|:---|:---|
| Text | 100, 125, 150, 175, 200 % | Skaliert die im Browser gewählte Schriftgröße. Für 200 % ohne horizontales Scrollen siehe WCAG 1.4.4 und den russischen Erlass Nr. 953. |
| Farbe | Website-Farben, Schwarz auf Weiß, Weiß auf Schwarz, Gelb auf Schwarz, Blau auf Hellblau, Braun auf Creme | Die fünf zusätzlichen Farbschemata verwenden die Palette von SIMAI Framework. Der Kontrast beträgt bei Text mindestens 13:1, bei Links mindestens 7:1. Links sind in diesen Farbschemata immer unterstrichen. |
| Abstände | Normal, breiter | Die erweiterten Abstände entsprechen WCAG 1.4.12: Zeilenhöhe 1,5, Absatzabstand 2, Zeichenabstand 0,12 und Wortabstand 0,16, jeweils bezogen auf die Schriftgröße. |
| Bilder | Farbig, Graustufen, ausblenden | Anstelle eines ausgeblendeten Bildes erscheint sein `alt`-Text. |
| Bewegung | Wie auf dem Gerät, stoppen | Hält Animationen, automatisches Scrollen und Effekte an. So können Besucher Bewegung auch direkt auf der Website abschalten. |
| Standardansicht | — | Stellt die ursprüngliche Darstellung wieder her und löscht die gespeicherte Auswahl. |

## Geräteeinstellungen haben Vorrang

Die Einstellungen berücksichtigen die bereits auf dem Gerät getroffene Auswahl:

- Die Textstufen multiplizieren die im Browser gewählte Schriftgröße.
- Bei einem Windows-Kontrastdesign (`forced-colors`) ist die Gruppe „Farbe“ deaktiviert. Ein Hinweis erklärt, dass das System die Farben vorgibt.
- Bei „Wie auf dem Gerät“ zeigt die Option für Bewegung an, wenn das Gerät Bewegung bereits unterdrückt.

## Verwendung ohne Bedienfeld

Der Kern wendet die Auswahl auch auf Seiten ohne Bedienfeld an. Die Website kann ein Farbschema über ein Attribut auf `<html>` oder per Code setzen. Siehe [`SF.displaySettings`](/de/guide/functions/person/display-settings/).

## Grenzen des Bedienfelds

Das Bedienfeld bietet weder Sprachausgabe noch spezielle Legasthenieschriften, Lesezeile oder krankheitsspezifische Profile. Für diese Hilfen fehlt ein belegter Nutzen oder das Betriebssystem erfüllt die Aufgabe besser. Die Anzeigeeinstellungen allein begründen keine Konformität. Siehe [Standards und Konformitätserklärung](/de/guide/accessibility/standards/).

## Barrierefreiheit

- Die Schaltfläche zum Öffnen verwendet `aria-expanded`. `Escape` schließt das Bedienfeld und setzt den Fokus auf die Schaltfläche zurück.
- Das Bedienfeld ist eine Gruppe mit dem Namen aus `label`. Jede Einstellung bildet eine Gruppe von Schaltflächen mit `aria-pressed`, von denen eine ausgewählt ist.
- Die Schaltflächen zum Verkleinern und Vergrößern des Texts melden die neue Größe, ohne eine laufende Screenreader-Ansage zu unterbrechen.
