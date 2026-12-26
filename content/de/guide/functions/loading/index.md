---
title: "Laden und Betriebsbereitschaft"
description: "Auf Loader und Smart-Basis warten, Komponenten bei Bedarf laden, Elemente erzeugen und die API eines Komponentenpakets verwenden."
---

# Laden und Betriebsbereitschaft

Das Framework wird schrittweise geladen: zuerst der Kern, danach der Loader, dann die Smart-Basis und die Komponenten selbst. Mit den folgenden Funktionen warten Sie gezielt auf den Teil, den Ihr Skript benötigt.

- [Bereitschaft des Loaders](/de/guide/functions/loading/ready/) – warten, bis der Loader gestartet ist.
- [Laden nach Anfrage](/de/guide/functions/loading/loader/) – Elemente, die nicht in der Struktur vorhanden sind, laden und den neuen Teil der Seite überwachen.
- [Warten auf Element](/de/guide/functions/loading/when-defined/) – warten auf die Festlegung des Tags, das bereits auf der Seite ist.
- [Erstellung eines Elements](/de/guide/functions/loading/create/) – Erstellen eines Komponentenelements aus einem Skript.
- [Laden der Basis von Smart-Komponenteen](/de/guide/functions/loading/smart-base/) – die Basis wird auf der Seite ohne Smart-Elemente abgerufen.
- [Smart-Komponente](/de/guide/functions/loading/smart/) – Basisklasse und Vorlage für den Projekt-Component.
- [API des Sets](/de/guide/functions/loading/package/) – Funktionen des Komponentensatzes.
