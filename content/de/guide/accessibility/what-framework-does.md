---
title: "Was SIMAI Framework übernimmt"
description: "Fokus, Tastatursteuerung, Rollen, Textskalierung, Bewegung, Kontrast und Sprache stehen jeder Website mit SIMAI Framework ohne zusätzliche Konfiguration zur Verfügung."
---

# Was SIMAI Framework übernimmt

Diese Funktionen stehen Ihrer Website ohne zusätzliche Konfiguration zur Verfügung. Das Framework prüft sie bei neuen Versionen auf Regressionen.

| Funktion | Verhalten |
|:---|:---|
| Textskalierung | Text und Elemente sind in `rem` bemessen. Wer die Schriftgröße im Browser ändert oder die Seite vergrößert, skaliert die gesamte Oberfläche, ohne Inhalte abzuschneiden. |
| Sichtbarer Fokus | Jedes per Tab erreichbare Element erhält in beiden Farbschemata einen Fokusring über `:focus-visible` in der Farbe `--sf-focus`. |
| Tastatur | Smart-Komponenten lassen sich mit Tab, Eingabetaste, Leertaste und Escape bedienen, Listen und Menüs zusätzlich mit den Pfeiltasten. Die Tasten für jede Komponente finden Sie unter [Komponenten](/de/guide/accessibility/components/). |
| Rollen und Namen | Die Komponente setzt Rolle, zugänglichen Namen und Zustände (`aria-expanded`, `aria-pressed`, `aria-current`) und meldet Änderungen in einem Bereich mit `role="status"`. |
| Kontrastdesigns des Systems | Bei `forced-colors: active` (Windows-Kontrastdesigns) bleiben Form, Umrandung und Fokus der Komponenten in Systemfarben erkennbar. |
| Weniger Bewegung | `prefers-reduced-motion` und die Einstellung zum Anhalten von Bewegung schalten Animationen, automatisches Scrollen und Effekte aus. |
| Höherer Kontrast | Bei `prefers-contrast: more` erscheinen dezente Umrandungen und nachrangiger Text in der vollen Textfarbe. |
| Weniger Transparenz | Bei `prefers-reduced-transparency` erhalten Glas- und Unschärfeeffekte einen deckenden Hintergrund. |
| Dunkles Farbschema | Farbpaare in `light-dark()` folgen der Systemvorgabe oder der persönlichen Auswahl und erhalten den Kontrast in beiden Farbschemata. |
| Sprache | Komponenten beziehen ihre Texte aus der nächstgelegenen `lang`-Angabe. Das Register umfasst elf Sprachen. Eigene Texte lassen sich registrieren. |
| Schreibrichtung von rechts nach links | Logische CSS-Eigenschaften für Abstände und Seiten spiegeln das Layout bei `dir="rtl"`. |
| Sprunglink „Zum Inhalt springen“ | Der Kern fügt ihn am Anfang von `<body>` ein, wenn die Seite einen Hauptbereich und noch keinen eigenen Sprunglink hat. |
| Anzeigeeinstellungen | Über `SF.displaySettings` und die [Anzeigeeinstellungen](/de/guide/accessibility/display-settings/) lassen sich Text bis 200 %, fünf Farbschemata, Abstände, Bilder und Bewegung einstellen. Die Auswahl bleibt im Browser der jeweiligen Person. |

## Was Autoren übernehmen

Sie kennen die Bedeutung Ihrer Inhalte. Achten Sie auf eine schlüssige Überschriftenfolge, aussagekräftige Alternativtexte, verständliche Linktexte und Fehlermeldungen, ausreichenden Kontrast eigener Farben und ein Layout, das bei Vergrößerung umbricht. Die [Checkliste für Autoren](/de/guide/accessibility/author-checklist/) führt durch die Prüfung.

## Siehe auch

- [Oberflächen und Barrierefreiheit](/de/guide/components/surfaces-and-accessibility/) – Bedeutung von Umrandungen, Höhenstufen und Symbolfarben in Komponenten.
- [Kontrast](/de/guide/colour/contrast/) – Kontrastschwellen für Text und Umrandungen.
