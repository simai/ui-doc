---
title: "Rezepte"
description: "Fertige Muster für typische Oberflächen im Adminbereich und auf Websites mit SIMAI Framework: Live-Beispiel, Einsatzbereich, Bestandteile, Umsetzung und Vorlage für KI-Agenten."
---

# Rezepte


Ein Rezept zeigt, wie Sie aus Bausteinen des Frameworks eine typische Oberfläche zusammensetzen.
Es enthält ein Live-Beispiel, erläutert den Einsatzbereich und verlinkt die verwendeten Bausteine.
Typische Fehler stehen neben der jeweils passenden Lösung. Eine Vorlage für KI-Agenten fasst Markup und Regeln in einem Block zusammen, den Sie vollständig in eine Aufgabe übernehmen können.

Rezepte sorgen dafür, dass dieselbe Oberfläche konsistent aussieht, unabhängig davon, ob ein Mensch oder ein Agent sie umsetzt. Die einzelnen Bausteine und ihre Einstellungen finden Sie unter [Komponenten](/de/components/) und [Smart-Komponenten](/de/smart/). Hier geht es darum, wie sie zusammenwirken.

## Rezepte nach Aufgabe

Die Gruppen folgen den Aufgaben der Nutzer: warten, suchen, ändern, löschen, Neuigkeiten erfahren oder zwischen Bereichen wechseln.

### Fortschritt und Wartezeiten

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Leerer Bereich und erste Aktion](/de/recipes/progress/empty-state/) | Der Bereich ist noch leer oder die Suche liefert keine Treffer. | Leerer Zustand, Schaltfläche, Liste |
| [Datei-Upload mit Fortschrittsanzeige](/de/recipes/progress/file-upload-progress/) | Nutzer fügen Dateien hinzu und warten auf den Abschluss des Uploads. | Datei-Upload, Fortschrittsbalken und -ring, Benachrichtigung |
| [Erste Darstellung einer Seite](/de/recipes/progress/first-paint/) | Daten treffen verzögert ein, das Seitenlayout ist jedoch von Anfang an sichtbar. | Platzhaltergerüst, Liste, Menü, Ladeindikator |
| [Status einer Bestellung oder Anfrage](/de/recipes/progress/order-status/) | Den aktuellen Stand einer Bestellung und den nächsten Schritt zeigen. | Schrittanzeige, Zeitachse |
| [Länger dauernder Vorgang](/de/recipes/progress/long-job/) | Eine Serveraufgabe dauert Minuten oder Stunden. Die Oberfläche zeigt Fortschritt, verbleibende Arbeit und Ergebnis. | Fortschrittsanzeige, Benachrichtigung |
| [Erste Schritte](/de/recipes/progress/onboarding-checklist/) | Mehrere Startaufgaben sind in beliebiger Reihenfolge möglich. Die Anzeige meldet etwa „3 von 5“ erledigte Aufgaben. | Liste, Fortschrittsbalken, leerer Zustand |
| [Tarifkontingent](/de/recipes/progress/quota-usage/) | Zeigen, wie viel Speicherplatz und wie viele Websites oder Nutzer bereits auf das Tariflimit angerechnet werden. | Fortschrittsbalken, Listeneintrag, Tabelle |


### Suchen und auswählen

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Datensatzliste](/de/recipes/find/resource-list/) | Alle Datensätze eines Typs anzeigen, etwa Websites, Bestellungen oder Nutzer. | Seitenüberschrift, Suche, segmentierte Auswahl, Liste, leerer Zustand |
| [Filter in einem Seitenpanel](/de/recipes/find/filter-drawer/) | Eine Liste anhand von drei oder mehr Kriterien eingrenzen. | Seitenpanel, Kontrollkästchen, Optionsfelder, Tags, Liste |
| [Werkzeugleiste über einer Liste](/de/recipes/find/list-toolbar/) | Suche, Filter, Spalten und gespeicherte Ansichten über einer Tabelle anbieten. | Suche, segmentierte Auswahl, Einstellungen, Datenansicht |
| [Listenfuß](/de/recipes/find/list-bottom/) | Gesamtzahl der Datensätze, aktuelle Position und Navigation anzeigen. | Seitennavigation, „Mehr anzeigen“, Auswahlliste |
| [Auswahl mit Karten](/de/recipes/find/choice-cards/) | Jede Option hat eine Beschreibung, einen Preis oder eine Laufzeit. | Auswahlkarten, Optionsfelder, Kontrollkästchen |
| [Liste für E-Mails und Unterhaltungen](/de/recipes/find/mail-chat-list/) | Eingang und Gespräche mit Absender, Betreff und Ungelesen-Status zeigen. | Feed, Avatar, Platzhaltergerüst |
| [Berichtszeitraum](/de/recipes/find/report-period/) | Kennzahlen für die ausgewählten Tage anzeigen. | Datumsauswahl mit Schnelloptionen, segmentierte Auswahl |


### Bearbeiten und speichern

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Datensatzkarte](/de/recipes/edit/record-card/) | Einen einzelnen Datensatz ansehen und gelegentlich bearbeiten. | Seitenüberschrift, Kontextmenü, Karte, Detailliste, Zeitachse |
| [Einstellungsformular](/de/recipes/edit/settings-form/) | Mehrere Einstellungen gemeinsam speichern. | Karten, Felder, Optionsfelder, Schalter, Schaltflächen, Benachrichtigung |
| [Speichern und Fehler im Formular](/de/recipes/edit/save-and-errors/) | Auf „Speichern“ reagieren, etwa bei laufender Verarbeitung, Fehlern oder einer gleichzeitigen Änderung. | Schaltfläche, Benachrichtigung, Felder, Registerkarten |
| [Bestellabschluss](/de/recipes/edit/checkout/) | Warenkorb, Versand, Zahlung und Bestätigung in einzelne Schritte aufteilen. | Schrittanzeige, Auswahlkarten, Datums- und Telefonfeld, weitere Felder |
| [Dialog mit Formular](/de/recipes/edit/dialog-form/) | Ein kurzes Formular mit zwei oder drei Feldern über der Seite öffnen. | Dialog, Felder, Kontrollkästchen, Schaltflächen |
| [Gestaltung mit Markenfarbe und Theme](/de/recipes/edit/brand-theme/) | Website-Betreiber wählen ihre Markenfarbe und ihr Theme. | Farbauswahl, Theme-Generator, Menü |


### Löschen und rückgängig machen

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Löschen](/de/recipes/remove/delete/) | Eigene oder gemeinsame Inhalte löschen, bei Bedarf endgültig. | Liste, Benachrichtigung mit „Rückgängig“, Bestätigung, Dialog |
| [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/) | Eine Aktion auf mehrere Zeilen zugleich anwenden. | Datenansicht, Kontrollkästchen, Bestätigung, Benachrichtigung |


### Informieren

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Übersicht mit Kacheln](/de/recipes/notify/dashboard/) | Auf der Einstiegsseite zeigen, was Aufmerksamkeit braucht und wie die wichtigsten Kennzahlen aussehen. | Bereich „Handlungsbedarf“, Kennzahlenkacheln, Zeitachse |
| [Benachrichtigungsliste](/de/recipes/notify/notifications/) | Ereignisse zeigen, die auf den Nutzer warten. | Symbolschaltfläche, Popover, segmentierte Auswahl, nach Tagen gruppierte Liste |
| [Kopieren](/de/recipes/notify/copy/) | Einen Schlüssel, Befehl, eine Nummer oder einen Link übernehmen. | Kopierschaltfläche, Codeblock, Feld, Tabelle |
| [Die passende Meldung wählen](/de/recipes/notify/which-message/) | Entscheiden, ob eine Meldung in eine Leiste, Benachrichtigung oder einen Dialog gehört. | Hinweisleiste, Benachrichtigung, Toast, Bestätigung |
| [Systemleiste](/de/recipes/notify/system-bar/) | Produktweite Hinweise zu Wartung oder Zahlungen geben. | Hinweisleiste, Schaltfläche |


### Navigation

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Rahmen für den Adminbereich](/de/recipes/navigate/admin-frame/) | Eine Anwendung mit mehreren Bereichen braucht eine seitliche Menüspalte und eine Kopfzeile. | Menü, Seitenüberschrift, Breadcrumb-Navigation, Seitenpanel |
| [Website-Kopfzeile](/de/recipes/navigate/site-header/) | Logo, Bereiche, Suche, Sprache und Theme in einer Zeile unterbringen. | Website-Kopfzeile, Menü, Suche, Sprachauswahl, Symbolschaltflächen |


### Gestaltung

| Rezept | Wann einsetzen? | Bestandteile |
|:---|:---|:---|
| [Einstiegsbereich und Werbeaktion](/de/recipes/decorate/hero-and-promo/) | Der Einstiegsbereich erklärt den Zweck der Website und führt zu einer Aktion. | Überschrift, Text, Schaltflächen |

## Auswahl der Rezepte

Die Sammlung konzentriert sich auf häufige Oberflächen und Aktionen in Adminbereichen und Websites, die bei jeder Umsetzung leicht unterschiedlich ausfallen:

- **Liste, Datensatzkarte und Formular** bilden den üblichen Ablauf für die Arbeit mit Datensätzen ab: suchen, ansehen und bearbeiten.
- **Löschen und leere Bereiche** verlangen besondere Sorgfalt. Ein Fehler kann den falschen Eintrag löschen oder den Nutzer ohne nächsten Schritt zurücklassen.
- **Filter, Übersichten und Benachrichtigungen** werden in vielen Projekten immer wieder aus unterschiedlichen Bausteinen zusammengesetzt.
- **Kopieren** kommt fast überall vor, ob für Schlüssel, Befehle, Nummern oder Links.

Jedes Rezept verwendet ausschließlich Bausteine aus dem Framework-Release, auf dem diese Dokumentation beruht.

## Aufbau eines Rezepts

- **Beispiel** zeigt die Oberfläche interaktiv. Das Protokoll darunter zeigt ihre Ereignisse.
- **Wann einsetzen?** beschreibt den Einsatzbereich und verweist bei Bedarf auf ein anderes Rezept oder einen anderen Baustein.
- **Bestandteile** listet Bausteine, Links und die verwendeten Einstellungen auf.
- **Zustände** zeigt, wie Laden, leere Ergebnisse, Fehler und Nur-Lese-Modus aussehen.
- **Auf dem Smartphone** erklärt, welche Elemente ins Menü oder in eine weitere Zeile wandern.
- **Dichte** stellt normale und kompakte Darstellung nebeneinander.
- **Barrierefreiheit** erklärt die Bedienung per Tastatur und die Ansagen des Screenreaders.
- **Umsetzung** stellt häufigen Fehlern die passende Lösung gegenüber. Grün kennzeichnet die Lösung, Rot den Fehler.
- **Vorlage für KI-Agenten** enthält Markup und Regeln in einem Block. Übernehmen Sie ihn vollständig. Die Regeln am Anfang haben Vorrang vor dem Beispiel darunter.
