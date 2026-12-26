---
title: "Tariflimits und Auslastung"
description: "Verbrauchte und freie Kontingente für Speicherplatz, Websites und Nutzer in einer Tarifkarte, in den Einstellungen, im Benutzermenü oder in einer Tabelle anzeigen."
---

# Tariflimits und Auslastung

Tarife begrenzen beispielsweise die Anzahl der Websites auf fünf, den Speicherplatz auf zehn Gigabyte oder die Nutzerzahl auf zwanzig. Die Anzeige nennt den Verbrauch und das freie Kontingent. Sie weist frühzeitig auf ein nahendes Limit hin und nennt den nächsten Schritt. Die Auslastung ist ein Messwert und verwendet daher die Rolle `meter`.

## Beispiel

Bewegen Sie den Regler für den belegten Speicherplatz. Ab 80 % zeigen Zahl und Balken eine Warnung, ab 95 % einen Fehler. Unter der Tarifkarte steht der freie Speicher. Der Code steht auf der Registerkarte „JavaScript“.

:::example {id="recipes/quota-usage/overview" label="Tarif „Business“" preview=sandbox}
:::

## Wann einsetzen?

| Situation | Darstellung |
|:---|:---|
| Auslastung auf einer Tarifseite oder in einer Speicherübersicht | Karte mit `sf-progress-bar meter text-position="top"`. Die Einheiten stehen unter dem Balken |
| Auslastung in einer Einstellungszeile, im Benutzermenü, am Listenende oder in einer Tabellenzelle | `sf-progress-bar meter inline` |
| Begrenzte Stückzahl, etwa „3 von 5 Websites“ | Balken mit „3 von 5“ daneben |
| Unbegrenztes Kontingent | Eine Zahl mit Hinweis wie „12 Websites · kein Limit“ |
| Der Wert wächst, solange ein Vorgang läuft | [Langer Vorgang](/de/recipes/progress/long-job/) |
| Stufe oder Bewertung wie „4 von 5“ | [Skala mit Abstufungen](/de/components/feedback/progress-scale/) |

## Anzeige in einer Zeile

In den Einstellungen, im Benutzermenü und in Tabellen steht der Messwert am Zeilenende (`inline`). Die Bahn ist 64 breit und 4 hoch. Der Wert „72 %“ steht davor und verändert die Breite der Bahn nicht. So bleiben die Balken untereinander ausgerichtet. Beim Erreichen einer Schwelle übernehmen Zahl und Balken die Statusfarbe. Name und Einheiten stehen am Zeilenanfang. Bei wenig Platz kann der Name gekürzt werden.

:::example {id="recipes/quota-usage/rows" label="Einstellungszeile, Benutzermenü und Website-Tabelle" preview=sandbox}
:::

## Texte

| Stelle | Geeignet | Ungeeignet |
|:---|:---|:---|
| Prozentwert | „72 %“ mit geschütztem Leerzeichen | „72%“ |
| Einheiten | „7,4 von 10 GB“ oder „3 von 5“ unter dem Balken oder in der Zeile | Nur „74 %“ |
| Limit fast erreicht | Verbleibende Menge, etwa „1,4 GB frei“ | „Achtung!“ oder „Limit fast überschritten“ |
| Limit erreicht | Folge, etwa „Kein Speicherplatz mehr. Neue Dateien werden nicht gespeichert.“ | „Kontingentfehler“ |
| Schaltfläche | „Speicher erweitern“ oder „Tarif wechseln“ | „Kaufen“ oder „Mehr erfahren“ |

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Messwert in der Karte | [Fortschrittsbalken](/de/smart/feedback/progress-bar/) | `meter`, `text-position="top"`, `label`, `value-text` mit Einheiten |
| Messwert in einer Zeile | [Fortschrittsbalken](/de/smart/feedback/progress-bar/) | `meter` und `inline`. `--sf-progress-bar-track-size` legt die Bahnbreite fest |
| Schwellenwerte | [Fortschrittsbalken](/de/smart/feedback/progress-bar/) | `warning-at="80"`, `error-at="95"` |
| Menüzeile | [Listeneintrag](/de/smart/content/list-item/) | Balken im Slot `trailing` |
| Tabelle | [Tabellen](/de/utilities/tables/) | Klasse `table` |
| Tarifschaltfläche | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `size="1/2"` |

## Barrierefreiheit

- Die Rolle `meter` kennzeichnet die Auslastung als Messwert.
- `value-text` mit „74 %, 7,4 von 10 GB“ gibt dem Screenreader Prozentzahl und Einheiten. `label` benennt den Balken, in einer Tabelle auch Website und Spalte.
- Die Schwelle lässt sich ohne Farbe erkennen. Die Zahl bleibt sichtbar, der Hinweis darunter lautet etwa „1,4 GB frei“ oder „Kein Speicherplatz mehr“.
- Der Balken erhält keinen Fokus. Der Screenreader meldet nicht jede Änderung.

## Umsetzung

- **Einheiten mit der Prozentzahl kombinieren.** „74 %“ erhält durch „7,4 von 10 GB“ eine konkrete Bedeutung.
- **Schwellenwerte angeben.** Der Balken vergleicht den Wert mit `warning-at` und `error-at` und verwendet die passende Statusfarbe.
- **Bei unbegrenztem Kontingent auf den Balken verzichten.** Die Zahl mit „kein Limit“ vermittelt die tatsächliche Situation.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Tariflimits und Auslastung“ für SIMAI Framework.
Regeln:
1. Ein begrenztes Kontingent mit sf-progress-bar meter darstellen. value ist der Prozentwert, label der Name und value-text etwa „74 %, 7,4 von 10 GB“.
2. Schwellen mit warning-at="80" error-at="95" setzen. Die Komponente bestimmt die Farbe.
3. Für die Karte text-position="top" setzen und die Einheiten unter den Balken schreiben, etwa „7,4 von 10 GB · 2,6 GB frei“.
4. In Einstellungen, Benutzermenü (sf-list-item, Slot trailing) und Tabellenzellen inline verwenden. Die Bahn misst 64 × 4 und die Zahl steht davor. text-position entfällt.
5. Unbegrenzte Kontingente als Zahl mit „kein Limit“ anzeigen. -->
<sf-progress-bar meter text-position="top" value="74" warning-at="80" error-at="95" label="Speicherplatz" value-text="74 %, 7,4 von 10 GB"></sf-progress-bar>
<div class="flex items-cross-center gap-2">
  <div class="flex flex-col flex-1 min-w-0"><span>Speicherplatz</span><span class="text-1/2 color-on-surface-variant">7,4 von 10 GB</span></div>
  <sf-progress-bar inline meter value="74" warning-at="80" error-at="95" label="Speicherplatz" value-text="74 %, 7,4 von 10 GB"></sf-progress-bar>
</div>
```

## Siehe auch

- [Fortschrittsbalken](/de/smart/feedback/progress-bar/) zu Darstellungen und Einstellungen.
- [Langer Vorgang](/de/recipes/progress/long-job/) zum Fortschritt während eines laufenden Vorgangs.
