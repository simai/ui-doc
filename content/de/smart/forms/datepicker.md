---
title: "Kalender"
description: "Wählt ein Datum, Datum und Uhrzeit, eine Uhrzeit oder einen Zeitraum im Popup am Feld oder direkt auf der Seite."
---

# Kalender

:badge[sf-input-date]{variant=outline scheme=on-surface size=1/2} :badge[1.18.2]{variant=outline scheme=on-surface size=1/2}

Im Kalender wählen Sie ein Datum oder einen Zeitraum und wechseln zwischen Monaten und Jahren. Sie können auch ein Datum mit Uhrzeit oder nur die Uhrzeit auswählen. Verwenden Sie den Kalender, wenn ein Datum leichter zu finden als einzutippen ist. Für vorwiegende Tastatureingabe reicht ein [Eingabefeld](/de/smart/forms/inputs/).

Die Klassenvariante beschreibt [Kalender](/de/components/forms/datepicker/). `<sf-input-date>` übernimmt daraus die Gestaltung des Kalenders.

## Beispiel

:::example {id="smart-components/datepicker/overview" label="Ergebnis" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Standardmäßig erscheint ein Feld mit Beschriftung und Kalendersymbol. Sie öffnen den Kalender per Klick oder Tastatur:

```html
<sf-input-date label="Besprechungstermin" name="meeting" value="2026-09-03"></sf-input-date>
```

`label` zeigt eine Beschriftung über dem Feld. Beschriftet die Seite das Feld bereits, etwa in einer Datensatzkarte, lassen Sie `label` weg und geben `aria-label` an. Der Name landet am nativen Eingabefeld und die Beschriftung erscheint nicht doppelt.

`value` stellt die gewählte Datum in Form von `GGG-MM-DD`. Der gewählte Tag wird in der Kalender mit der Hauptfarbe geschaltet. Nach der Wahl des Tages schließt sich das Fenster; `close-on-select="false"` lässt es offen.

### Hilfe an der Beschriftung

`help` • [Referenz](#attribute)

`help` setzt ein „?“ hinter die Beschriftung, das beim Anklicken weitere Informationen öffnet. Die Zeile bleibt gleich hoch. Der zugängliche Name lautet „Details: Lieferdatum“. `hint` erscheint immer unter dem Feld.

:::example {id="smart-components/datepicker/help" label="Hilfe an der Beschriftung"}
:::

## Varianten

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

`size` wählt den Bereich im Maßstabsskala des Feldes aus: `1/2`, `1` oder `2`.

:::example {id="smart-components/datepicker/sizes" label="Größen 1/2, 1 und 2"}
:::

### Zeitraum

`range`, `start-value`, `end-value` • [Referenz](#attribute)

`range` beinhaltet die Auswahl der Periode: Der erste Schlag stellt den Anfang, der zweite - das Ende. Wenn der zweite Tag vor dem ersten Tag, die Grenzen ändern sich an Orten. Die Periode steht in einem Feld: „01.09.2026 – 07.09.2026“. Die Beginnsphase wird `start-value` und `end-value` festgelegt. Zwei separate Felder – zum Beispiel Eintritt und Ausreise – werden aus zwei Kalender auf einer Seite zusammengefasst.

:::example {id="smart-components/datepicker/range" label="Berichtszeitraum"}
:::

### Wochenenden

`weekend` • Standardmäßig Sprache der Seite • [Referenz](#attribute)

Die Ausgangstage wird in der Kalender rot geschrieben, und der Screenreader fügt den Namen des „Ausgangstages“ hinzu. Welche Wochenenden, nach Standard kennt die Sprache der Seite: Samstag und Sonntag für `ru`, Freitag und Samstag für `ar-EG`. Der Produkt, wo Wochenende - Arbeitstage, `weekend="none"` wird die Austeilung abgeschafft; seine Tage werden von `0` (Sondags) bis `6` (Sabatt) aufgeführt: `6,0`.

:::example {id="smart-components/datepicker/weekend" label="Wochenenden nach Sprache und ohne Hervorhebung"}
:::

### Besondere Tage

`holidays` • standardmäßig leer • [Referenz](#attribute)

Feiertage und Übertragungen der Website übermittelt die Liste `{date, kind, name}` - Eigenschaft oder JSON in der Attribute. `holiday` und `day-off` (übergeführt ausgang) werden als Wochenende, `working-day` (Arbeittag in ausgang) - wie Wecken. Unter der Zahl eines solchen Tages steht ein Punkt, sein Name enthält den verfügbaren Tagnamen und die Zeile unter dem Netz nennt den Tag unter dem Indikator, im Fokus oder in der ausgewählten. Die Landkalender von SIMAI Framework liefert nicht: Die Liste gibt die Website.

:::example {id="smart-components/datepicker/holidays" label="Feiertag, verschobener freier Tag und Arbeitstag"}
:::

### Datum und Uhrzeit

`mode`, `date`, `min-time` • [Referenz](#attribute)

`mode` Wählt aus, welche Variable definiert wird:

- `date` (nach Vorabschluss) - Datum im Kalender; die Bedeutung `GGG-MM-DD`;
- `datetime` - Datum und Zeit: Kalender, und unter ihm die Zeitraumlinie; Bedeutung `GGG-MM-DDTIch bin nicht hier .`;
- `time` - nur die Zeit der Tage: Fenster - Zeitraum, Wert `Ich bin nicht hier .`, Feldzeichen - `schedule`.

`min-time` und `max-time` (`Ich bin nicht hier .`) beschränken die Zeit an jedem Tag, `minute-step` (von 1 bis 60, nach Standard 1) stellt einen Schritt von Minuten vom Anfang der Stunde: von `15` Minute - 00, 15, 30 und 45. `range` wählt die Zeit der Tage und funktioniert nur in der Reihenfolge `date`.

:::example {id="smart-components/datepicker/datetime" label="Datum und Uhrzeit"}
:::

### Schnellauswahl für Zeiträume

`presets`, `min-date`, `max-date` • [Referenz](#attribute)

In `presets`-Reihenfolge wird neben dem Netz eine Liste der fertigen Abschnitte ausgeführt. In der Attribute werden sie durch die fünfte eingebauten ID verfasst: `today`, `yesterday`, `last-7-days`, `last-30-days`, `this-week`, `this-month`, `last-month`. Die Spuren werden durch die Eigenschaft `presets` - Mass `{id, label, relative}` oder `{id, label, range: [from, to]}` gestellt. Der relative Bereich wird vom heutigen Tag in der Uhrzeit des Benutzers betrachtet, und die Woche beginnt am selben Tag wie im Netzwerk. Die Abschnitte werden nach `min-date` und `max-date` abgeschnitten; die Abschnitte, von der nichts übrig ist, ist nicht verfügbar. Der Punkt "Siehe Zeit" am Ende der Liste entfernt das schnelle Bereich und übertreibt den Fokus in das Netzwerk.

Wenn die Liste neben dem Raster nicht genügend Platz hat, wird sie durch eine Zeile darüber verschoben. Die Liste ist eine einzelne Tabulation, die mit den Pfeilen durchlaufen wird.

:::example {id="smart-components/datepicker/presets" label="Schnellauswahl für Zeiträume"}
:::

### Kalender im Seitenfluss

`input` • [Referenz](#attribute)

`input="false"` führt die Kalender direkt auf der Seite, ohne Feld und Fenster, zum Beispiel in einem Seitenbereich mit Zeitplan.

:::example {id="smart-components/datepicker/inline" label="Kalender ohne Feld"}
:::

### Monats- und Jahreszellen

`context` • [Referenz](#attribute)

`context="month"` oder `context="year"` öffnet den Kalender sofort bei der Wahl des Monats oder Jahres; aus dem Code macht `setContext()` das gleiche.

:::example {id="smart-components/datepicker/context" label="Monats- und Jahresauswahl"}
:::

## Zustände

### Fehler

`invalid`, `error-message` • [Referenz](#attribute)

`invalid` zeigt das Feld unzulässig: die Fehlerrahmen und `aria-invalid="true"` bei dem natürlichen Feld. `error-message` - Text unter dem Feld; solange das Feld zulässig ist, wird es nicht angezeigt. Ohne `invalid` sieht das Feld wieder zulässig aus: Rahmen, `aria-invalid` und die Nachricht gehen. Die Dateüberprüfung im Sinne „nicht vor Vertragsbeginn“ wird durch den Gastgeber durchgeführt: nach `change` legt er ein Attribut, z. B. `picker.toggleAttribute('invalid', wrong)`, oder entfernt er.

:::example {id="smart-components/datepicker/invalid" label="Datumsfeld mit Fehler"}
:::

### Nicht verfügbar

`disabled` • [Referenz](#attribute)

`disabled` schaltet das Feld und den Kalender aus.

:::example {id="smart-components/datepicker/state-disabled" label="Deaktiviertes Feld"}
:::

### Schreibgeschützt

`readonly`, `range` • [Referenz](#attribute)

`readonly` zeigt eine Datum und sendet sie mit Form, aber lässt sie nicht ändern: Sie können nicht drucken, der Kalender wird nicht geöffnet. Die Periode (`range`) kann nicht drucken und ohne `readonly`: Sie werden in einem Kalender ausgewählt.

:::example {id="smart-components/datepicker/state-readonly" label="Schreibgeschütztes Feld"}
:::

## Verhalten

### Datum per Tastatur eingeben

Im Feld für ein einzelnes Datum können Sie das Datum eingeben. Der Text folgt `format`. Das ISO-Format wird ebenfalls angenommen: `14.10.2026` und `2026-10-14` ergeben denselben Wert. Die gesamte Eingabe muss genau ein Datum bilden: `YYYY` hat vier Ziffern, `YY` zwei, Tag und Monat haben eine oder zwei. Zulässige Trennzeichen sind `.`, `/`, `-`, `,` und das Leerzeichen. Das Jahr liegt zwischen 1000 und 9999. Bei ungültiger Eingabe wie zwei beim Einfügen zusammengefügten Datumsangaben (`20.11.202630.10.2026`), einem fünfstelligen Jahr, nachgestelltem Text, einem ungültigen Kalendertag oder einem Wert außerhalb von `min-date`/`max-date` erscheint wieder der vorige Wert. Eine unvollständige Eingabe löscht den gespeicherten Wert nicht und wird nie als anderes Datum gedeutet. Ein leeres Feld löscht den Wert und sendet `change`. `Enter` übernimmt die Eingabe, `Space` fügt ein Leerzeichen ein und `ArrowDown` öffnet den Kalender. Ein leeres Feld zeigt das Muster in der Seitensprache, etwa „TT.MM.JJJJ“.

Geben Sie im Beispiel `20.11.2026` ein und drücken Sie `Enter`. Geben Sie dann ein Datum außerhalb des zulässigen Bereichs ein, etwa `01.01.2027`. Das Feld stellt den bisherigen Wert wieder her. Das Protokoll zeigt das Ereignis `change`.

:::example {id="smart-components/datepicker/keyboard" label="Tastatureingabe und Datumsgrenzen" preview=sandbox log="change" log_console=true log_open=false}
:::

`start-value` und `end-value` der Periode gelesen werden durch die gleiche Regel: die Wert von zwei Datums ist nicht Datum.

### Maske

`mask` und Attribute `mask-pattern`, `mask-lazy`, `mask-placeholder-char`, `mask-options` werden dem inneren Feld übermittelt und wirken dort, wo das Datum gedruckt wird: im Feld eines Datums ohne `readonly`. Im Feld nur zum Lesen und im Feld der Periode beeinflusst das Maskertrick nicht.

Ohne `mask-pattern` leitet die Komponente die Maske aus `format` ab. Jeder Buchstabe steht für eine Ziffer. Für `DD.MM.YYYY` lautet die Maske `__.__.____`. Geben Sie nur Ziffern ein. Die Maske setzt die Punkte automatisch. `mask-lazy` zeigt Platzhalter während der Eingabe.

:::example {id="smart-components/datepicker/mask" label="Datumsmaske" preview=sandbox log="change" log_console=true log_open=false}
:::

### Wert, Format und Grenzen

`format` bestimmt die Anzeige im Feld und versteht `DD`, `MM`, `YYYY` und `YY`. Ohne dieses Attribut bestimmen Seitensprache und Region die Reihenfolge und die Trennzeichen: `DD.MM.YYYY` für `ru` und `de`, `MM/DD/YYYY` für `en-US`, `YYYY-MM-DD` für `sv-SE`. `min-date` und `max-date` begrenzen die Auswahl. Tage außerhalb des Bereichs sind deaktiviert, Monate und Jahre außerhalb des Bereichs sind nicht auswählbar. Die Grenzen sind feste ISO-Datumswerte. Für eine relative Grenze wie „ab morgen“ berechnet die Seite das Datum und trägt es ins Attribut ein.

`value` ist die ursprüngliche Bedeutung, wie bei einem natürlichen Feld. Wenn die Date gereinigt wird - eine Person schmiert den Text in das Feld oder der Code `value = ''` verleiht - bleibt die Bedeutung leer und die Eigenschaft kehrt nicht zurück: Die Komponente hält die gereinige Bedeutung als `date=""`. Der `value` selbst ändert sich nicht. `date` - die Bedeutung der Komponente: Wenn das Attribut `date` ist, sogar leer, wirkt es, und `value` wird nur ohne ihn gelesen.

### Zeit

Die Zeitstreik ist die Stunde und die Minuten, jedes Feld ist der Berücksichtigung zwischen „−“ und „+“. Versuchen Sie im Beispiel [Datum und Uhrzeit](#datum-und-uhrzeit). `↑` und `↓` ändern einen Teil für eine Stunde oder ein Schritt Minuten und gehen in der Kreis (von 23 auf 00) als natürliche Zeitfeld; `Home` und `End` legen die erste und letzte zulässige Wert; die Zahlen geben es, und zwei Zahlen der Uhr übertragen in Minuten; `←` und `→` wechseln zwischen den Teilen; `Enter` schließt das Fenster und kehrt die Fokus in das Feld zurück. Die Knochen „−“ und „+“ fallen nicht in die Ordnung `Tab`: die Knochen tun das gleiche.

Im Regime `datetime` bewahrt der Tag, der im Kalender gewählt wird, die gezeigte Zeit oder nimmt die erste Zeit, die der Tag zulässt; das Fenster bleibt offen, und der Fokus wechselt auf die Uhr. `Enter` oder `Escape` schließt das Fenster.

Im Modus `datetime` folgt die Eingabe dem Datumsformat der Seitensprache plus ` HH:mm`, etwa bei `ru` dem Muster `DD.MM.YYYY HH:mm`. Im Modus `time` gilt `HH:mm` mit `HH` für Stunden (00–23) und `mm` für Minuten. ISO-Eingaben wie `2026-11-05T10:30`, `2026-11-05 10:30` und `10:30` werden ebenfalls gelesen. Geben Sie den vollständigen Wert ein. Ein Datum ohne Uhrzeit wird bei der Eingabe nicht als Mitternacht gelesen. Liegt die Uhrzeit außerhalb der Grenzen oder passt nicht zur Schrittweite, erscheint der vorherige Wert.

Bedeutung ist die Zeit der Uhr, wie es von einem Gastgeber geschrieben wird, ohne einen Zeitzustand: der Zeitzustand ist die Pflege des Gastgebers. Die mit Sekunden, Teilen oder Bands gespeicherte Werte (`2026-11-15T10:30:15+03:00`) wird als Tag und Minute gelesen und die Änderung wird als Minute (`2026-11-15T18:05`) aufgenommen. Der bewahrtes Tag ohne Zeit in `datetime` wird als Mitternacht gelesen. In `datetime` `min-date` und `max-date` kann die Zeit (`2026-11-05T09:00`) - sie gilt nur an diesem Tag. Die Form erhält einen Wert, wie es ist, wie sie vom natürlichen Feld `datetime-local` oder `time` geschickt wird.

### Anfänglich angezeigter Monat

Der Kalender öffnet im Monat des ausgewählten, eingegebenen oder über die Eigenschaft oder das Attribut `value` gesetzten Datums. Die Eingabe zählt sowohl nach `Enter` als auch, solange sie im Feld steht, wenn Sie darauf klicken oder `ArrowDown` drücken. Bei einem Zeitraum öffnet der Startmonat, ohne Wert der aktuelle Monat. In beiden Fällen gelten die Grenzen `min-date`/`max-date`. Ein manuell gewählter Anzeigemonat wird beim Schließen verworfen. `month` (von `0` für Januar bis `11`) und `year` legen Monat und Jahr fest, solange kein Wert vorliegt.

### Schnellauswahl im Ereignis

Die Auswahl des schnellen Rate-Rates legt die Datums und zeigt den Monat an dem er endet. `detail` `change` kommt `preset`: `{id, relative}` für den relativen Bereich, `{id}` für den festgelegten und `null`, wenn die Periode in der Netzwerk gewählt wird. So kann der Host die „der letzten 7 Tage“ bewahren, nicht die Datumsdates, die sie heute bedeuten. Um die Wahl wiederherzustellen, geben Sie den ID in `preset`: er ist wichtiger als `start-value` und `end-value`, wird bei der Ablehnung berechnet und die Ereignisse nicht gesendet.

### Sprache und Wochenbeginn

Monats- und Wochentagsnamen sowie die Beschriftungen der Navigationsschaltflächen folgen dem nächsten Element mit `lang`. `locale` setzt die Sprache ausdrücklich, zum Beispiel `ru-RU`. Den Wochenbeginn ermittelt der Browser mit `Intl` aus der Seitensprache, etwa Montag für `ru`, Sonntag für `en-US` und Samstag für `ar-EG`. `week-start` setzt ihn unabhängig von der Sprache auf einen Wert von `0` (Sonntag) bis `6` (Samstag), wobei `1` Montag ist. Ohne `format` folgt auch das Datumsformat im Feld der Sprache.

:::example {id="smart-components/datepicker/locale" label="Deutsch, US-Englisch und Wochenbeginn am Sonntag"}
:::

### Formularwert

`input-name` (oder `name`, wenn `input-name` nicht angegeben) - Name des Feldes in Form. Die Form erhält die ISO-Datum `GGG-MM-DD`, nicht Text aus dem Feld; die Periode - das Intervall von ISO 8601 `Beginn/Ende`, die Datum mit der Zeit - `GGG-MM-DDTIch bin nicht hier .`.

```html
<form action="/orders">
  <sf-input-date label="Lieferdatum" name="delivery_date"></sf-input-date>
</form>
```

### Zeitraum auf dem Handy

Auf einem engen Bildschirm, unter dem Stufe `lg`, wird die Periode in der Liste unten ausgewählt: Die Monate gehen mit einer Bande unter die anderen, die Tageslinie der Woche festgelegt, unten - die ausgewählte Periode und "Gestart". Die Periode nach einigen Monaten - zwei Druck und eine Schwingung. Die Wahl - ein Schwarzenblatt bis zum "Gestart": das Blatt anders schließen - mit einem Kreist, mit dem Druck auf die Dunkelheit, `Escape` oder mit dem Bewegen nach unten - bedeutet, den vorherigen Zeitraum zu verlassen. Öffnen Sie das Beispiel in [Zeitraum](#zeitraum) im Telefonbreite - die Schaltfläche zum Anzeigen des Beispielrahmens.

### Änderungsereignis

Die Auswahl eines Tages löst am Element das aufsteigende Ereignis `change` aus. Inhalt von `event.detail`:

| Feld | Inhalt |
|:---|:---|
| `value` | Datum `GGG-MM-DD`; für die Periode - Massiv `[Anfang, Ende]` |
| `formattedValue` | Datum oder Zeitraum im Format `format`, wie im Feld |
| `range` | `true` bei der Auswahl der Periode |
| `preset` | für die Periode: ausgewählte Schnellbereich - `{id, relative}`, `{id}` oder `null` |
| `format` | Die Bedeutung des Attributs `format` |
| `startValue`, `endValue` | für den Zeitraum: Grenzen in Form von `GGG-MM-DD` |
| `formattedStartValue`, `formattedEndValue` | für den Zeitraum: Grenzen im Format `format` |
| `mode` | Feldmodus: `date`, `datetime` oder `time` |
| `time` | in den Regimen `datetime` und `time`: Zeit `Ich bin nicht hier .`, `''`, wenn nicht gewählt |
| `date`, `isoValue` | Wert in ISO-Format: für einen Tag - das gleiche wie `value`, für die Periode - ISO 8601 `Beginn/Ende` (bis das Ende gewählt - nur der Anfang) |

Bei der Auswahl der Periode kommt das Ereignis zweimal: nach Beginn - mit einem leeren `endValue`, und nach Ende. `formattedValue` gibt es in jedem `change`.

Die Ereignisse `change` auf dem Element sendet nur die Komponente selbst, einmal für die Änderung: die natürlichen `change` und `input` des inneren Feld mit dem Wert in der Formate `format` nicht draußen kommen, so `event.target.value` ersetzt nicht das Datum von ISO mit dem angegebenen Text. Der Hörgerät auf dem Vorfahren, zum Beispiel auf Form, hört auch `change` anderer Felder, so überprüft `event.target`.

### Wert und Kalenderfenster per Code

`value` liest und schreibt ein Datum oder ein Array mit den Grenzen des Zeitraums. Das Feld für ein einzelnes Datum lässt sich leeren, indem Sie den Text löschen. Dabei wird `change` ausgelöst. Per Code weisen Sie `value = ''` zu, ohne `change` auszulösen. `formattedValue` liefert das ausgewählte Datum als `format`, für einen Zeitraum `formattedStartValue` und `formattedEndValue`. Diese Werte lassen sich jederzeit ohne Ereignis lesen. `openPanel()`, `closePanel()` und `togglePanel()` öffnen und schließen das Fenster per Code. `openPanel({options: {focusCalendar: true}})` setzt den Fokus auf den aktiven Tag, `closePanel({options: {restoreFocus: true}})` zurück ins Feld.

```js
const period = document.querySelector('sf-input-date[name="period"]');
period.addEventListener('change', (event) => {
  const {startValue, endValue} = event.detail;
  if (startValue && endValue) loadReport(startValue, endValue);
});
period.value = ['2026-10-01', '2026-10-31'];
```

## Barrierefreiheit

- Geben Sie über `label` eine sichtbare Beschriftung als zugänglichen Namen an. Ein im Seitenfluss stehender Kalender (`input="false"`) erhält seinen Namen aus Monat und Jahr.
- `ArrowDown` im Feld öffnet den Kalender und übersetzt den Fokus auf den aktiven Tag. `Enter` und `Space` im Feld des Kalenders werden auch nur zum Lesen öffnet; `Enter` verwendet Text, `Space` gibt einen Lücken ein.
- Ohne sichtbare Beschriftung stammt der zugängliche Name aus `aria-label`. Nur ein Tag liegt in der `Tab`-Reihenfolge.
- Die Schüsse bewegen sich nach dem Tag, wenn die Schüsse rechts links horizontale Schüsse spiegeln. `Home` und `End` gehen zu Beginn und Ende der Woche, `PageUp` und `PageDown` - für einen Monat vor und vor.
- `Escape` schließt zunächst die Wahl des Monats oder Jahres, dann das Kalenderfenster und stellt den Fokus in das Feld zurück.
- Jeder Tag - ein vollständiges Datum-Taste in einem verfügbaren Namen; heute ist `aria-current="date"`, gewählt - `aria-pressed`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `date` | Zeichenfolge | leer | — | Die gewählte ISO-Wert ist: yyyy-mm-dd (date), yyyy-mm-ddThh:mm (datetime) oder hh:mm (time); value wird nur gelesen, wenn Date nicht vorhanden ist, so `date=""` - reinigte Wert. |
| `start-value` | Zeichenfolge | leer | — | Nur für den Bereich: Startdatum in ISO. |
| `end-value` | Zeichenfolge | leer | — | Nur für den Bereich: Enddatum in ISO. |
| `max-date` | Zeichenfolge | leer | — | Die späteste Date in ISO, die Sie wählen können; spätere Tage sind abgeschaltet. In datetime-Modus kann die Zeit (yyyy-mm-ddThh:mm) - die späteste Zeit an diesem Tag. |
| `min-date` | Zeichenfolge | leer | — | Die früheste Date in ISO, die Sie wählen können; frühe Tage sind abgeschaltet. In datetime-Modus kann die Zeit (yyyy-mm-ddThh:mm) - die früheste Zeit an diesem Tag. |
| `mode` | Zeichenfolge | `date` | `date`, `datetime`, `time` | Was wählt man: Datum (Kalender), Datum und Zeit (Kalender und Zeitlinie unter ihm) oder nur Zeit der Tage (Zeitlinie). |
| `min-time` | Zeichenfolge | leer | — | Datetime und time: die früheste Zeit des Tages, die man wählen kann, hh:mm. |
| `max-time` | Zeichenfolge | leer | — | Datetime und time: die am späten Tag zu wählen, hh:mm. |
| `minute-step` | Ganzzahl | `1` | von 1 bis 60 | Datetime und time: Wie viele Minuten verschiebt der Schritt von 1 bis 60, ab dem Beginn der Stunde; die eingegebene Zeit wird nicht nach dem Schritt angenommen. |
| `range` | Ja/Nein | nein | — | Anstelle eines Datums wählen Sie Anfang und Ende; nur in Date-Modus. |
| `month` | Ganzzahl | — | von 0; bis 11 | Der Monat, der beim Öffnen des Panels angezeigt wird, ist 0-11; Standardmäßig ist der Monat der gewählten Datum, sonst ist er aktuell. |
| `year` | Ganzzahl | — | — | Das Jahr, das beim Öffnen des Panels angezeigt wird; Standardmäßig ist das Jahr der ausgewählten Datum, sonst ist es aktuell. |
| `context` | Zeichenfolge | leer | Leerzeichen, `month`, `year` | Auf welchem Netzwerk wird das Panel geöffnet: Tage (leere), Monat oder Jahr. |
| `week-start` | Ganzzahl | — | von 0; bis 6 | Der erste Tag der Woche: von 0 bis Sonntag bis 6 - Samstag (1 - Montag). Ohne Attribut folgt die Sprache der Seite (`ru` - Montag, `en-US` - Sonntag, `ar-EG` - Samstag). |
| `weekend` | Zeichenfolge | leer | — | Die Tage, die am Wochenende (rötlich und „Ausgangs“ im Namen des Tages) geschrieben werden. Fehl - in der Sprache (Intl-Daten über die Woche; wo sie nicht sind - Samstag und Sonntag, in ar-EG - Freitag und Samstag). none - Wochenende gibt es für das Produkt, in dem Wochenende arbeitet. Oder Tage nach dem Fünften, 0 oder 7 - Sonntag, 6 - Samstag: 6,7 oder 5,6. |
| `locale` | Zeichenfolge | leer | — | Die Sprache der Namen von Monaten und Tagen; nach Standard - die Sprache der Seite. |
| `format` | Zeichenfolge | leer | — | Anzeige- und Eingabemuster, etwa DD.MM.YYYY. Die gesamte Eingabe ergibt einen Wert. Das vierstellige Jahr liegt zwischen 1000 und 9999, HH sind Stunden (00–23), mm sind Minuten. Ohne Angabe folgen Reihenfolge und Trennzeichen der Sprache: DD.MM.YYYY in ru und de, MM/DD/YYYY in en-US, YYYY-MM-DD in sv-SE. datetime ergänzt das Datum um „ HH:mm“, time verwendet HH:mm. Das gespeicherte Format bleibt ISO. |
| `close-on-select` | Ja/Nein | ja | — | Schließen Sie das Panel nach der Auswahl des Datums (oder des Endes des Bereichs). |
| `input` | Ja/Nein | ja | — | Zeichnet ein Textfeld; ohne das Zeichnet man nur das Panel. |
| `portal` | Ja/Nein | ja | — | Zeichnet das Panel am Ende des Dokuments, damit es nicht von einem beschnittenen Vorfahren beschnitten wird. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled` | Die Feldvariante verwendet die üblichen Namen (`sf-input`, `sf-input-textarea`, `sf-dropdown`, `sf-input-quantity` …). `bordered` ist das standardmäßig umrahmte Feld. `filled` füllt den Container ohne Rahmen und mit einer unteren Linie. Andere Werte werden wie `bordered` behandelt. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Der Grad der Größe des Feldes wie sf-input (1/3, 1/2, 1, 2, 3): Feld - sf-input dieser Größe. |
| `width` | Zeichenfolge | leer | Leerzeichen, `short`, `medium`, `long` | Passt die Feldbreite an den erwarteten Wert an. `short` entspricht 20 Zeichen auf der Breitenskala (`--sf-field--width-short`; Datum, Zahl, Code), `medium` entspricht 28 Zeichen (Name, Telefon), `long` 44 Zeichen (Pfad, E-Mail, Adresse). Das Feld überschreitet weder diese noch die Containerbreite. Die Zeichenbreite folgt Schriftgröße, Dichte und Bildschirmtyp: bei Schriftgröße 16 sind es 160 / 224 / 352 px, in kompakter Dichte und auf dem Smartphone 140 / 196 / 308 px. Leer (Standard) bedeutet die volle Containerbreite. |
| `input-name` | Zeichenfolge | leer | — | Name des Formenfelds für den Wert; stärker name. |
| `placeholder` | Zeichenfolge | leer | — | Ein Worte im leeren Feld. Unrein, im Feld, wo die Date aus der Tastatur eingegeben wird, - ein Format mit Buchstaben von Teilen in der Seite Sprache (D.M.GGG in ru, MM/DD/YYY in en-US, TT.MM.JJJJ in de); das Bereich und das Feld nur für das Lesen von Worten nicht. |
| `label` | Zeichenfolge | leer | — | Ein sichtbares Signat des Feldes. |
| `disabled` | Ja/Nein | nein | — | Schalt das Feld und das Panel ab. |
| `required` | Ja/Nein | nein | — | Kennzeichnet das Feld als obligatorisch in Form. |
| `invalid` | Ja/Nein | nein | — | Fehlerfeld: Fehlerfarbrahmen, Screenreader, der Fehlermeldung. Ohne Attribut ist das Feld normal. |
| `error-message` | Zeichenfolge | leer | — | Die Nachricht ist unter einem nicht zulässigen Feld; solange das Feld zulässig ist, wird es nicht angezeigt. |
| `hint` | Zeichenfolge | leer | — | Ein Unterschlag unter dem Feld wie bei `sf-input`; der Screenreader liest es zusammen mit dem Feld. Während das Feld mit Fehler, statt dessen sieht man `error-message`. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext (C153 (8)), eine Textstufe kleiner als der Wert. Die Höhe der Beschriftungszeile bleibt gleich. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“). Ohne Angabe erscheint kein Symbol. |
| `icon-start` | Zeichenfolge | leer | — | Das Symbol am Anfang des Feldes, das sagt, dass es sich um das Datum handelt (ein bedeutendes Symbol wie das Suchen bei einem Suchenfeld); ein kanonischer Name für `left-icon`. |
| `hint-icon` | Zeichenfolge | leer | — | Das Markieren am Ende des Feldes, wie bei sf-input; es bleibt, bis das Feld nicht zugelassen ist. |
| `input-root-class` | Zeichenfolge | leer | — | Seine eigenen CSS-Klassen für das Feld. |
| `mask` | Ja/Nein | nein | — | Beschränkt die Einführung in das Maskenformatfeld. |
| `mask-pattern` | Zeichenfolge | leer | — | Einführungsmaske; wenn nicht angegeben, wird aus dem Format ausgeführt, jede Buchstabe - die Zahl: DD.MM.YYYY gibt 00.00.0000, MM/DD/YYYY (en-US) - 00/00/0000. |
| `mask-lazy` | Ja/Nein | nein | — | Die Maskenfüllschilder nur nach Eingabe angezeigt werden. |
| `mask-placeholder-char` | Zeichenfolge | `_` | — | Ein Symbol, das eine Position anzeigt, die noch nicht eingeführt wurde. |
| `mask-options` | Zeichenfolge | leer | — | Zusätzliche Masken-Einstellungen werden in JSON an die Feldmaske übertragen. |
| `name` | Zeichenfolge | leer | — | Ein Name des Formularfeldes für den Wert. Ein Eingabename macht das gleiche und stärker, wenn beide angegeben werden. |
| `preset` | Zeichenfolge | leer | — | Wenn die Anwendung sie vorsieht, ist sie wichtiger als Start-Wert und End-Wert; der relative Bereich bei Ablehnung wird ab dem heutigen Tag im Uhrzeigebänder des Benutzers betrachtet. |
| `readonly` | Ja/Nein | nein | — | Der Wert wird angezeigt und verschickt, aber nicht geändert: Sie können nicht in das Feld eingeben, der Kalender wird nicht geöffnet, und der integrierte Kalender (input=false) nimmt keine Wahl auf dem Netzwerk ein. |
| `value` | Zeile oder Liste | leer | — | Wert in ISO-Form Modus: yyyy-mm-dd, yyyy-mm-ddThh:mm (datetime) oder hh:mm (time). Als Eigenschaft - `[start, end]` für den Bereich (zwei ISO-Daten, "" für das noch nicht ausgewählte Ende). Eigenschaft - die Anfangswert: wenn es gereinigt wird, bleibt es leer. |
| `open` | Ja/Nein | nein | — | Ob das Panel offen ist. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name des Datums- oder Zeitfelds ohne sichtbare Beschriftung. |
| `presets` | Liste | `[]` | — | Schnelle Bereiche, nur im Bereiche-Modus; das Attribut speichert die Liste der eingebauten ids über die Finger. |
| `holidays` | Liste | `[]` | — | Sondertage der Website (C198): Liste `{date: 'YYYY-MM-DD', kind, name?}`, Eigenschaft oder JSON in der Attribute. `holiday` und `day-off` (übergeführt ausgang) nehmen die Farbe des Wochenends, `working-day` (übergeführt Arbeitssabend) - Wecker; für jeden Tag aus der Liste Punkt unter Nummer, seine Name wird zu dem verfügbaren Namen des Tages hinzugefügt, und die Zeile unter dem Netz nennt den Tag unter dem Indikator, in Fokus oder ausgewählt. Ein Wochenende ist wie früher. Die Kalender der Länder Framework liefert nicht. |
| `day-marks` | Objekt | `{}` | — | Tagesmarkierungen: Als Eigenschaft eine Funktion `(isoDate) -> {count?, tone?, label?} \| null`, die für jeden gerenderten Tag aufgerufen wird, oder ein Wörterbuch `{'YYYY-MM-DD': {count?, tone?, label?}}`. Als Attribut wird das Wörterbuch als JSON angegeben. Bei `count` gleich 1 oder ohne Zahl erscheint ein Punkt unter der Tageszahl. Ab 2 erscheint eine kleine Zahl (ab 100 „99+“) in der Farbe `tone`, standardmäßig `primary`. Bei `count` kleiner 1 entfällt die Markierung. Die Tageshöhe bleibt gleich. Der zugängliche Name endet mit `label`, sonst mit der Anzahl in der Seitensprache („3 Ereignisse“), andernfalls mit „Ereignisse vorhanden“. Ruft die Funktion neue Daten ab, verwendet die Anwendung `refresh()`. Ein neues Wörterbuch oder Attribut wird automatisch gerendert. Ohne Markierungen bleiben die Tage unverändert. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Vorlage, mit der ein Element gezeichnet wird. |
| `root-class` | Zeichenfolge | leer | — | Seine eigenen CSS-Klassen für die Komponente. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `openPanel(args: object)` | Objekt | Öffnet das auftauernde Fenster; verlegt den Fokus, wenn nötig, in den Kalender. |
| `closePanel(args: object)` | Objekt | Schließt das aufsteigende Fenster; wenn nötig, stellt er den Fokus wieder in das Feld. |
| `togglePanel()` | Objekt | Öffnet oder schließt die auftauende Liste ohne die gewählte Bedeutung zu ändern. |
| `choosePreset(args: object)` | Objekt | Wählt ein schnelles Band: Setzt seine Daten, zeigt den Monat an, an dem er abläuft, und sendet einmal Change. |
| `chooseCustomRange()` | Objekt | Es verlässt die Liste der Schnellbereiche und überträgt den Fokus in das Netz der Tage. |
| `refresh()` | Objekt | Zeichnet die Tagesmarkierungen neu, wenn sich die von der Funktion `day-marks` gelesenen Daten geändert haben. Gibt `applied` zurück. |
| `setContext(context: string)` | Objekt | Es gibt einen Kalender, der einen Tag, einen Monat oder ein Jahr enthält. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ value: object, date: string, startValue: string, endValue: string, formattedValue: string, isoValue: string, range: boolean, format: string, preset: object, mode: string, time: string }` | Sie wählen Datum, Zeit oder Bandbreite aus; das Ereignis wird auf dem Element gesendet. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-date>`, Vertrag `smart.input-date` Version `1.18.2` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Probed: kann sich in zukünftigen Ausgaben ändern; wird in Produkten verwendet. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Dialog ausgegeben. Geben Sie eine Beschriftung oder `aria-label` an. Tastatur: `Tab`, `Shift+Tab`, `Enter`, `Leerzeichen`, `Esc`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `PageUp`, `PageDown`. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-date` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-date` |

## Siehe auch

- [Textfeld](/de/smart/forms/inputs/) - wenn die Datum bequem zu drucken ist.
- [Kalender in der Klasse](/de/components/forms/datepicker/) - Kalender in statischer Kennzeichnung.
- Rezepte: [Die Auftragsabwicklung](/de/recipes/edit/checkout/), [Der Zeitraum für die Berichterstattung.](/de/recipes/find/report-period/)
