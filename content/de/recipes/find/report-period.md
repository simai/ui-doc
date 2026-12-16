---
title: "Berichtszeitraum"
description: "Den Berichtszeitraum in einem Feld anhand einer Voreinstellung oder zweier Datumswerte wählen. Für Buchungen zwei Felder für Anreise und Abreise verwenden."
---

# Berichtszeitraum

Ein Bericht zeigt Daten für einen bestimmten Zeitraum, etwa „7 Tage“, „Vormonat“ oder frei gewählte Daten. Ein gemeinsames Feld „Von – Bis“ bietet dafür Voreinstellungen. Wenn Nutzer zwei Daten unabhängig voneinander wählen, etwa An- und Abreise bei einer Hotelbuchung, verwenden Sie zwei Felder.

## Beispiel

Öffnen Sie im Bestellbericht des Larena-Adminbereichs das Feld „Zeitraum“. Wählen Sie eine Voreinstellung oder zwei Daten im Kalender. Die Kennzahlen werden neu berechnet. Über „Täglich“, „Wöchentlich“ und „Monatlich“ lässt sich das Berichtsraster umschalten.

:::example {id="recipes/report-period/overview" label="Bestellbericht" preview=sandbox log="sf-input-date-change change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Bericht, Protokoll oder Datumsfilter einer Liste | Ein Zeitraumfeld mit Voreinstellungen |
| Hotelbuchung mit Anreise und Abreise | Zwei Datumsfelder. Die Abreise liegt nach der Anreise. Unter den Feldern steht etwa „3 Nächte“ |
| Ein einzelnes Datum | [Datumsauswahl](/de/smart/forms/datepicker/) ohne `range` |
| Nur Monat oder Jahr | `context="month"` oder `context="year"` |

Als Voreinstellungen eignen sich „Heute“, „Gestern“, „7 Tage“, „30 Tage“, „Dieser Monat“ und „Vormonat“. Standardmäßig sind „7 Tage“ ausgewählt. Der Montag liefert für „Diese Woche“ kaum Daten, deshalb fehlt diese Option hier.

## Varianten

### Anreise und Abreise

Wählen Sie die Anreise. Als Abreisedatum steht frühestens der Folgetag zur Verfügung. Unter den Feldern erscheint die Anzahl der Nächte.

:::example {id="recipes/report-period/variants" label="Zimmerbuchung" preview=sandbox log="sf-input-date-change" log_console=true log_open=false}
:::

## Zustände

:::example {id="recipes/report-period/states" label="Zustände des Zeitraumfelds" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie das erste Beispiel in Smartphone-Breite und tippen Sie auf das Feld. Der Kalender öffnet sich in einem Panel am unteren Rand. Die Zeile mit den Wochentagen bleibt stehen, die Monate laufen darunter fort. Unten stehen der gewählte Zeitraum und „Fertig“.

## Dichte

Berichte im Adminbereich nutzen die kompakte Dichte. Die Buchungswebsite nutzt die Standarddichte.

:::example {id="recipes/report-period/density" label="Standard und kompakte Dichte" preview=sandbox}
:::

## Texte

- Das Berichtsfeld heißt „Zeitraum“, die Buchungsfelder „Anreise“ und „Abreise“.
- Voreinstellungen knapp benennen, etwa „7 Tage“ oder „30 Tage“.
- Bei einem Fehler die Grenze und den nächsten Schritt nennen: „Wählen Sie höchstens ein Jahr. Der Bericht über zwei Jahre steht unter ‚Übersicht‘.“
- Bei einem leeren Bericht einen anderen Zeitraum vorschlagen: „Wählen Sie einen längeren Zeitraum oder ‚Vormonat‘.“
- Unter den Buchungsfeldern die Anzahl ausschreiben, etwa „3 Nächte“.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Zeitraum | [Datumsauswahl](/de/smart/forms/datepicker/) | `range`, `start-value` und `end-value`. Eingabe im lokalen Datumsformat, Wochenenden rot hervorgehoben |
| Feiertage und verschobene Arbeitstage | [Datumsauswahl](/de/smart/forms/datepicker/) | `holidays` – besondere Tage der Website `{date, kind, name?}`: `holiday` und `day-off` in der Farbe eines freien Tages, `working-day` in der eines Werktags, jeweils mit einem Punkt unter der Zahl und dem Namen unter dem Raster; Länderkalender liefert das Framework nicht mit |
| Voreinstellungen | [Datumsauswahl](/de/smart/forms/datepicker/) | Eigenschaft `presets` mit Einträgen `{id, label, relative}` und kurzen Bezeichnungen wie „7 Tage“ oder „30 Tage“. Standard `preset="last-7-days"` |
| Berichtsraster | [Segmentierte Auswahl](/de/smart/actions/segmented/) | „Täglich“, „Wöchentlich“, „Monatlich“ in derselben Höhe wie das Feld |
| Obergrenze | [Datumsauswahl](/de/smart/forms/datepicker/) | `max-date` auf heute setzen. Bei zu langem Zeitraum `invalid` und `error-message` setzen |
| Kennzahlen | [Kennzahlenkachel](/de/smart/content/tile-metric/) | `label` und `value`. Aktualisierungen meldet `aria-live` |
| Anreise und Abreise | [Datumsauswahl](/de/smart/forms/datepicker/) | Zwei Felder. Das Anreisedatum bestimmt `min-date` für die Abreise |

## Barrierefreiheit

Bedienung per Tastatur:

1. Tab setzt den Fokus auf das Feld. Daten im lokalen Format eingeben, etwa „08.11.2026 – 14.11.2026“. Alt+↓ oder die Kalenderschaltfläche öffnet den Kalender.
2. Im Kalender folgen auf die Voreinstellungen die Tage. Pfeiltasten wechseln den Tag, Bild auf und Bild ab wechseln den Monat. Das erste Enter setzt den Anfang und das zweite das Ende. Escape schließt den Kalender und bringt den Fokus zum Feld zurück.
3. Der Screenreader meldet die aktualisierten Kennzahlen automatisch. Eine Fehlermeldung liest er als Feldbeschreibung.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Feld | „Zeitraum, vom 8. bis 14. November 2026“ | `label` und Wert |
| Kalendertag | „Sonntag, 15. November, Wochenende“ | Datumsauswahl |
| Neuberechnung | „Bestellungen: 217“ | Bereich mit `aria-live="polite"` |
| Anzahl der Nächte | „3 Nächte“ | Zeile mit `role="status"` |

## Umsetzung

:::example {id="recipes/report-period/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Ein Feld für einen Berichtszeitraum verwenden.** Zwei Felder eignen sich für Daten, die Nutzer getrennt wählen, etwa An- und Abreise.
- **Berichte auf heute begrenzen.** Setzen Sie `max-date` auf heute, damit der Kalender keine zukünftigen Tage für die Auswertung anbietet.
- **Schreibgeschützte Felder ohne Kalender darstellen.** Der Wert steht fest und braucht keine Auswahl.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Berichtszeitraum“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Für den Berichtszeitraum sf-input-date range mit label="Zeitraum" verwenden. Die Tastatureingabe folgt dem Datumsformat von locale.
2. presets enthält Heute, Gestern, 7 Tage, 30 Tage, Dieser Monat und Vormonat ({id, label, relative}). Standard preset="last-7-days". „Diese Woche“ weglassen.
3. max-date auf heute setzen. Bei einem Zeitraum über einem Jahr invalid und error-message setzen und die nächste Anlaufstelle nennen.
4. Das Berichtsraster steht als sf-segmented „Täglich / Wöchentlich / Monatlich“ beim Feld.
5. Kennzahlen in aria-live="polite" aktualisieren. Bei Neuberechnung gleich große Platzhalter verwenden. Bei leeren Ergebnissen sf-empty-state kind="nothing-found" anzeigen.
6. Für Buchungen zwei Felder sf-input-date „Anreise“ und „Abreise“ verwenden. Nach Wahl der Anreise min-date für die Abreise auf den nächsten Tag setzen. Die Anzahl der Nächte darunter anzeigen.
7. Im Adminbereich data-sf-density="compact" setzen. -->
<div data-sf-density="compact">
  <sf-input-date range label="Zeitraum" presets="today,yesterday,last-7-days,last-30-days,this-month,last-month" preset="last-7-days" locale="de"></sf-input-date>
  <sf-segmented aria-label="Berichtsraster" value="day" items="day::Täglich|week::Wöchentlich|month::Monatlich"></sf-segmented>
  <div aria-live="polite">
    <sf-tile-metric label="Bestellungen" value="217"></sf-tile-metric>
    <sf-tile-metric label="Umsatz" value="9504.60" unit="€"></sf-tile-metric>
  </div>
</div>
<script>
  document.querySelector('sf-input-date[range]').presets = [
    {id: 'today', label: 'Heute', relative: 'today'}, {id: 'yesterday', label: 'Gestern', relative: 'yesterday'},
    {id: 'last-7-days', label: '7 Tage', relative: 'last-7-days'}, {id: 'last-30-days', label: '30 Tage', relative: 'last-30-days'},
    {id: 'this-month', label: 'Dieser Monat', relative: 'this-month'}, {id: 'last-month', label: 'Vormonat', relative: 'last-month'}];
</script>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Bestellberichte, Aktivitätsprotokoll und Datumsfilter in Listen |
| Hotelwebsites mit Larena und Bitrix | Buchung mit Anreise und Abreise |
| SIMAI Pro | Protokolle und Exporte für einen Zeitraum |

## Hinweise

Standardmäßig markiert der Kalender Samstag und Sonntag als Wochenende. Mit `weekend` lassen sich andere Tage festlegen.

## Siehe auch

- [Datumsauswahl](/de/smart/forms/datepicker/) zu Feld und Kalender
- [Segmentierte Auswahl](/de/smart/actions/segmented/) für das Berichtsraster
- [Übersicht](/de/recipes/notify/dashboard/) zur Anordnung der Kennzahlen
