---
title: "Checkliste für Autoren"
description: "Prüfen Sie vor der Veröffentlichung Überschriften, Beschriftungen, Sprache, Farben, Formulare, Layout bei Vergrößerung und Tastaturbedienung."
---

# Checkliste für Autoren

SIMAI Framework stellt die Komponenten bereit. Mit dieser Liste prüfen Sie die Entscheidungen, die Sie beim Aufbau Ihrer Website treffen. Verwenden Sie dazu fertige Seiten mit echten Inhalten.

## Struktur und Text

- Jede Seite hat genau eine `h1`. Weitere Überschriften folgen in einer sinnvollen Hierarchie ohne übersprungene Ebenen.
- Das Element `<html>` hat ein `lang`-Attribut. Anderssprachige Passagen haben eine eigene `lang`-Angabe.
- Der Hauptinhalt steht in `<main>`. Dann fügt der Kern den Sprunglink „Zum Inhalt springen“ ein.
- Der Linktext nennt das Ziel. Vermeiden Sie unspezifische Verweise wie „hier“ oder „mehr“.
- Eine Schaltfläche, die nur ein Symbol enthält, hat ein `aria-label`.

## Bilder und Medien

- Informative Bilder haben einen `alt`-Text, der ihre Aussage vermittelt. Rein dekorative Bilder haben ein leeres `alt=""`.
- Für Videos gibt es Untertitel und für Audioinhalte ein Transkript.
- Läuft eine Bewegung länger als fünf Sekunden automatisch, gibt es eine Schaltfläche zum Pausieren.

## Farbe

- Eigene Textfarben erreichen in beiden Farbschemata mindestens 4,5:1 Kontrast. Für große Schrift und die Umrandungen von Bedienelementen beträgt das Minimum 3:1.
- Zu farblich gekennzeichneten Zuständen und Fehlern gibt es auch eine Bezeichnung oder Meldung.

## Formulare

- Jedes Feld hat eine sichtbare Beschriftung. Ein Platzhalter allein reicht nicht aus.
- Die Fehlermeldung steht beim betreffenden Feld und erklärt, was falsch ist und wie es sich korrigieren lässt.
- Pflichtfelder sind auch ohne einen farbigen Stern als solche erkennbar.

## Vergrößerung und schmale Bildschirme

- Bei 200 % Textgröße und 320 px Breite lässt sich die Seite ohne horizontales Scrollen lesen.
- Spalten **brechen um**, wenn der Platz bei Vergrößerung zu knapp wird. Neben einer Spalte mit fester Breite kann der Text sonst auf einen Buchstaben pro Zeile schrumpfen. Ein Test auf horizontale Scrollbalken allein übersieht das.
- Auch bei größeren Textabständen wird nichts abgeschnitten oder überlagert: Zeilenhöhe 1,5, Absatzabstand 2, Zeichenabstand 0,12 und Wortabstand 0,16, jeweils bezogen auf die Schriftgröße.

## Tastatur

- Alles, was per Maus bedienbar ist, ist auch per Tastatur erreichbar. Die Tab-Reihenfolge entspricht der Lesereihenfolge.
- Der Fokus ist jederzeit sichtbar, auch bei einer fixierten Kopfzeile.
- Beim Schließen eines Dialogs kehrt der Fokus zum auslösenden Element zurück.

## Prüfung

- Durchlaufen Sie die wichtigsten Aufgaben ausschließlich mit der Tastatur.
- Hören Sie sich die Seite mit einem Screenreader wie VoiceOver oder NVDA an.
- Wählen Sie in den [Anzeigeeinstellungen](/de/guide/accessibility/display-settings/) 200 % Textgröße, Gelb auf Schwarz und größere Abstände. Gehen Sie die Seiten erneut durch.
