---
title: "Zuständigkeiten beim Rendern"
description: "Aufgabenverteilung zwischen Datenbeschaffung, Aufbau des Kompositionsdokuments und Darstellung."
---

# Zuständigkeiten beim Rendern

Das Framework erzeugt die Struktur der Oberfläche: Es löst das Recipe auf, validiert das Document, maskiert Text für HTML, ruft die Renderer der Typen auf und ermittelt die benötigten Ressourcen. Das Projekt übernimmt Datenzugriff, Berechtigungen, Routing, Cache, Speicherung, Veröffentlichung und Nutzeraktionen.

| Erstellt ein Framework | Erstellt ein Projekt (Produkt) |
| :--- | :--- |
| entfaltet das Recipe an bereits genehmen Eingängen | liest Daten aus der Datenbank, über API oder aus der Systemverwaltung |
| prüft das Dokument und schützt den Text | prüft die Zugriffsrechte |
| fordert Renderer-Typen an und listet Ressourcen auf | wählt Routen und Adressen |
| zeigt die Belastung, das leere Zustands, den Fehler | kettet, speichert, veröffentlicht, rückgängig macht |
| meldet Abhängigkeiten | verarbeitet die Benutzeraktionen |

Diese Grenze wird vor dem Anschluss des Prototyps an die Anwendung definiert. Sie verhindert zufällig, dass ein Passwort, ein Abfrageanruf an die Datenbank oder eine Rechteprüfung im JSON-Format übermittelt wird, das der Client sehen kann.

Beispiel: Im Katalog „Framework“ wird der Header, die Filter und die Karten angezeigt. Der Projektprozess erhält Produkte, versteckt nicht zugängliche Preise und verarbeitet „In den Warenkorb legen“. Der Mockup beschreibt die Anordnung dieser Elemente, aber entscheidet nicht darüber, wer zum Einkauf berechtigt ist und welcher Bestand auf dem Lager vorhanden ist.

Der Renderer erhält ein vollständiges Document und fordert beim Rendern keine weiteren Daten an. Dadurch lässt sich dasselbe Ergebnis im Browser und auf dem Server erzeugen (siehe [Datenzugriff und Rendering](/de/guide/layouts/introduction/document-flow/#datenzugriff-vor-dem-rendern)).
