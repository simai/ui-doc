---
title: "Framework und Projekt"
description: "Wo die Zuständigkeit von SIMAI Framework endet und die des Projekts beginnt."
---

# Framework und Projekt

Das Framework **stellt die Oberfläche dar und steuert ihr Verhalten**. Das Projekt **lädt und speichert Daten, prüft Berechtigungen und führt die fachlichen Aktionen aus**.

|Zuständigkeit des Frameworks|Zuständigkeit des Projekts|
|:---|:---|
|Darstellung, Farbschemata, Größen und Layout|Seiteninhalte und Texte|
|Ob ein Menü geöffnet ist, welcher Wert ausgewählt oder welcher Tab aktiv ist|Warenkorb, Bestellung und Datenbankeintrag|
|Ladezustand, leeres Ergebnis und Fehler anzeigen|Serveranfragen, Anmeldung und Zugriffstokens|
|Tastaturbedienung, Fokus und zugänglicher Name des Elements|Benutzerrollen und Berechtigungen|
|Ereignis „Wert ausgewählt“|Entscheidung, was mit dem gewählten Wert geschieht|
|Struktur des Seitenlayouts|Daten, auf die das Layout verweist|

In einem Produktkatalog sieht die Aufteilung so aus:

|Das Framework zeigt|Das Projekt übernimmt|
|:---|:---|
|Filterfelder und ausgewählte Werte|Filteroptionen laden und die Abfrage anwenden|
|Karten, Ladezustand und Fehlermeldung|Produkte abrufen und das Ergebnis zurückmelden|
|Die Schaltfläche „In den Warenkorb“ und ihre Zustände|Berechtigungen und Bestand prüfen und den Warenkorb speichern|

Klickt jemand auf „In den Warenkorb“, reagiert die Schaltfläche auf den Klick und meldet ihn mit einem Ereignis. Das Projekt prüft Bestand und Berechtigungen, speichert den Warenkorb und übergibt der Oberfläche den neuen Zustand. Das Framework kennt weder den Warenbestand noch die Kriterien für den Kauf.

Aus dieser Trennung folgen zwei Regeln:

- **Das Framework ist vom Backend unabhängig.** Es enthält keinen an ein bestimmtes CMS oder einen bestimmten Server gebundenen Code. Deshalb lässt sich dieselbe Distribution in unterschiedlichen Projekten einsetzen.
- **Das Projekt verändert das Framework nicht.** Fehlt eine Funktion, ergänzt das Projekt beispielsweise einen Stil in einer eigenen Kaskadenebene oder eine lokale Komponente. Änderungen am Framework selbst erfolgen in `ui-source` und werden mit der nächsten Version ausgeliefert.
