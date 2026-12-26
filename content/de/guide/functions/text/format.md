---
title: "Datum, Zahlen und Dateigrößen"
description: "SF.format formatiert Datumsangaben, relative Zeitangaben, Zahlen, Geldbeträge und Dateigrößen mit Intl in der Sprache der Seite."
---

# Datum, Zahlen und Dateigrößen

`SF.format` formatiert Datumsangaben, relative Zeitangaben wie „gestern“ oder „vor 5 Minuten“, Zahlen, Geldbeträge und Dateigrößen nach der Sprache des jeweiligen Elements. Auf Deutsch erscheinen etwa „1.234,50 €“ und „03.11.2026“, auf Englisch „1,234.50“ und „Nov 3, 2026“. Ein englischsprachiger Abschnitt einer deutschen Seite verwendet daher englische Datumsangaben. Die Komponenten des Frameworks nutzen dieselben Regeln.

## Aufruf

```js
const {format} = window.SF;
format.date(at, {node});                         // 03.11.2026
format.date(at, {node, date: 'long', time: 'short'}); // 3. November 2026 um 14:05
format.relativeDay(at, {node});                  // heute, gestern, Freitag, 27. Oktober
format.relativeTime(at, {node});                 // vor 5 Minuten
format.number(1234.5, 'currency-EUR', {node});   // 1.234,50 €
format.fileSize(1468006, {node});                // 1,4 MB
```

Jede Funktion nimmt `{locale, node}` entgegen: die Sprache – `locale`, falls angegeben, sonst die Seite der Seite für `node` (der nächstgelegene `[lang]` oberhalb des Knotens).

| API-Element | Wirkung |
| :--- | :--- |
| `date(value, {date, time, intl})` | Datum und Uhrzeit. `date` und `time` — `'short'`, `'medium'` (Standarddatum), `'long'` oder `null`, um den Teil nicht anzuzeigen; `intl` — direkte Parameter von Intl. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | Heute, gestern, morgen, der Tag der Woche innerhalb einer Woche oder ein Datum. Tage werden nach dem Kalender des Lesers im jeweiligen Zeitstempel berechnet. `weekday: false` nennt den Tag der Woche nicht, `capital: true` wird mit Großbuchstaben geschrieben, die Wörter werden in `today`, `yesterday`, `tomorrow` übertragen. |
| `msUntilNextDay(now)` | Wie viele Millisekunden bis Mitternacht für den Leser: wenn „heute“ zu „gestern“ wird. |
| `relativeTime(value, {now})` | »5 Minuten vor«, »in 2 Stunden«. |
| `dayOffset(value, {now})` | Unterschied in Kalendertagen: `0` — heute, `-1` — gestern. |
| `number(value, format, {step, grouping, gap})` | Anzahl im Wortformat: `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<CODE>`, `unit-<Einheit>`. `grouping: false` entfernt den Tausender-Trenner. |
| `numberOptions(format, step)` | Parameter Intl für das Format eines Wortes. |
| `fileSize(size, {units})` | Größe der Datei in Bytes, Kilobytes, Megabytes und Gigabytes; eigene Worte für die Einheiten – als Array `units`. |
| `locale({locale, node})` | Sprache mit dem Region, in der das Wert angezeigt wird. |

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Das Beispiel zeigt dieselben Werte auf Deutsch und Englisch. Der englische Abschnitt legt seine Sprache mit `lang="en"` fest. Das Skript trägt die formatierten Werte ein.

:::example {id="guide/functions/format" label="Datum, Zahlen und Dateigrößen" preview=sandbox log_console=true}
:::

## Sonderfälle

- Kein Wert – keine Datum, `NaN`, `null` – wird als leere Zeichenkette ausgegeben. Das eigene Zeichen wird an `gap`: `format.number(NaN, 'number', {gap: '—'})` weitergeleitet.
- Ein unbekanntes Formatwort wird als `number` gelesen, eine unbekannte Währung oder Einheit als gewöhnliche Zahl.
- Heute wird um Mitternacht geändert. Der Komponente, die die Tage anzeigt, wird ein Timer auf `msUntilNextDay()` mit einer Sicherheit von einer Sekunde gesetzt und die Beschriftungen werden neu gezeichnet.
- Ein Komponente, der gemeinsam mit dem Framework importiert wird, zieht nur die benötigten Funktionen aus den Modulen `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js` und `core/js/format-file-size.js`; der Import verändert die Seite nicht.

## Siehe auch

- [Sprache der Schnittstelle](/de/guide/size-and-type/language/) – wie die Sprache einer Seitenabschnitts bestimmt wird.
- [Wort des Komponenten](/de/guide/functions/text/page-text/) – die Sprache des Knotens und des Wortes darauf.
