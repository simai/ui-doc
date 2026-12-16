---
title: "Zustände"
description: "Zustände zeigen an, ob der Mauszeiger über einer Komponente steht, ob sie gedrückt, fokussiert oder deaktiviert ist, ob sie lädt oder ein Fehler vorliegt."
---

# Zustände

Über ihren Zustand zeigt eine Komponente, was gerade geschieht. Dieser Abschnitt erklärt die Darstellung und Auslöser für Hover, gedrückten Zustand, Fokus, Deaktivierung, Laden und Fehler.

| Status | Festgelegt durch | Wie sieht es aus? |
| :--- | :--- | :--- |
| Ausrichtung | `:hover` | Füllung oder Grenze auf Stufe stärker als |
| Drücken | `:active`, für den Schalter – Klasse `active` | Noch stärker auf der nächsten Stufe |
| Fokus über die Tastatur | `:focus-visible` | Fokusring |
| Nicht verfügbar | der native `disabled` (für keine Controller – Klasse `disabled`) | Dämpfte Ausfüllung, Grenze und Text; keine Reaktion |
| Nur Lesen | der native `readonly` | Fokus und Auswahl bestehen, Reaktionen auf die Mausführung fehlen |
| Laden | Klasse `loading`, `aria-busy="true"` und `disabled` | Der nicht erreichbare und Spinner an der Stelle der Ikone oder über der Beschriftung |
| Fehler | Klasse `error` an der Wurzel und im Kontrolle, `aria-invalid="true"` | Grenze und Farbcode des Fehlermeldungsformats |

Regeln für Zustände:

- **Zunächst der native Merkmal.** Unzugänglichkeit ist ein Attribut `disabled`, kein grauer Farbton. Die Klasse zeigt nur den Zustand; der Browser sollte nicht darauf klicken dürfen. Die Schaltfläche zeichnet den Zustand der Unzugänglichkeit nach `:disabled`; das Attribut `aria-disabled="true"` informiert über die Unzugänglichkeit bei Hilfstechnologien, ändert jedoch den visuellen Eindruck nicht, der Klasse `disabled` auf der Schaltfläche wird die Reaktion auf Mausverhalten und Klick abgeschaltet, und die Unzugänglichkeit wird nur im Aussehen `surface` dargestellt (vgl. [Barrierefreiheit: was der Komponente überlassen bleibt und was der Entwickler übernimmt](/de/guide/components/surfaces-and-accessibility/#barrierefreiheit-in-der-komponente-und-im-projekt)).
- **Ein Element ist nicht erreichbar und reagiert nicht.** Alle Regeln für Mauszeiger und Klicks sind mit der Bedingung „nicht nicht erreichbar“ formuliert, weshalb eine ausgeschaltete Schaltfläche nicht hervorgehoben wird.
- **Laden bedeutet Unzugänglichkeit.** Die Schaltfläche im Ladefenster erhält `disabled`, damit ein zweiter Klick nichts auslöst, und ihr Erscheinungsbild während der Arbeit sieht aus wie eine nicht zugängliche Schaltfläche. Die Ladefunktion wird durch einen [Spinner](/de/components/feedback/spinner/) – den einzigen Indikator für das Laden: mit der Größe einer Ikone, entweder an der Stelle der Ikone oder über der Beschriftung, die an der Stelle bleibt, sodass die Breite der Schaltfläche nicht verändert wird. Das Laden wird vom Anwendungskomponenten abgebrochen: der Komponente wird der Anfrage nicht übergeben.
- **Fehler ist eine Nachricht, keine Farbe.** Ein roter Umrandung ist nicht ausreichend; es sollte neben dem Fehler ein Text vorhanden sein, der erklärt, wie der Wert korrigiert werden kann (siehe [Formularfelder](/de/guide/components/form-fields/)).
- **Jede Komponente hat einen Fokusring.** Er umschließt das sichtbare Bedienelement, bei einem Feld also `sf-input-field` statt des inneren `<input>`. Der Ring verwendet `outline` mit den Tokens `--sf-focus--width`, `--sf-focus--style`, `--sf-focus--color` und `--sf-focus--offset`. Dadurch bleibt der Schatten erhöhter Elemente erhalten. Gefüllte Schaltflächen erhalten zusätzlich eine innere Linie in der Beschriftungsfarbe. Sonst wäre der Ring im dunklen Farbschema kaum von der Füllung zu unterscheiden.
- **Zustände berücksichtigen die Systemeinstellungen.** Im Modus der erzwungenen Farben wird das Ring mit dem Systemfarbton gezeichnet; bei Anfrage, die Bewegung zu verringern, werden die Übergänge deaktiviert, und der Spinner zeigt einen festen Frame seines Aussehens an.

Wie ein Smart-Component seine Zustände und Datenzustände (Laden, leer, Fehler) deklariert – siehe [Sieben Datenzustände](/de/guide/smart-components/data/#die-sieben-datenzustände).

**Siehe auch:** [Fokus](/de/guide/size-and-type/focus/) – sichtbarer Fokus; [Fehler](/de/guide/components/form-fields/#fehlermeldungen) – Fehler im Feld; [Sieben Zustände der Daten](/de/guide/smart-components/data/#die-sieben-datenzustände) – Zustände von Smart-Componenten.
