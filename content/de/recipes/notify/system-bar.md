---
title: "Systemleiste"
description: "Produktweite Zustände mit Handlungsbedarf, etwa Lizenz, Speicherplatz, Website-Ausfall oder Wartung, gehören in eine Leiste oberhalb der Kopfzeile. Sie zeigt die wichtigste Meldung und „N weitere“."
---

# Systemleiste

Manche Zustände sind auf jeder Seite wichtig, etwa eine auslaufende Lizenz, knapper Speicherplatz, eine nicht erreichbare Kundenseite oder geplante Wartungsarbeiten. Die Leiste oberhalb der Kopfzeile zeigt die wichtigste Meldung und bietet genau eine Aktion an. Weitere Meldungen stehen unter „N weitere“. Die Leiste bleibt sichtbar, bis die Ursache behoben ist.

## Beispiel

Wählen Sie eine simulierte Serverantwort. Die Leiste zeigt die wichtigste Meldung und verwendet die passende Farbe. „3 weitere“ öffnet die Liste. „Gelesen“ blendet die Warnung aus.

:::example {id="recipes/system-bar/overview" label="Serverpanel" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Wann einsetzen?

| Ereignis | Meldungsort |
|:---|:---|
| Produkt- oder serverweiter Handlungsbedarf, etwa Lizenz, Speicherplatz oder Website-Ausfall | Leiste oberhalb der Kopfzeile |
| Zustand einer Seite oder eines Bereichs, etwa Schreibschutz oder ausgefilterte Datensätze | [Benachrichtigung](/de/smart/feedback/alert/) am Anfang der Seite |
| Ergebnis einer Nutzeraktion, etwa gespeichert oder nicht gesendet | [Toast](/de/smart/feedback/toast/) |
| Verlauf des Tages mit Ereignissen und beteiligten Personen | Benachrichtigungszentrale im Adminmenü |

Die Leiste bleibt, solange die Ursache besteht, etwa bei vollem Datenträger. Die Cookie-Einwilligung hat ihren eigenen Ort. Weitere Meldungsorte erläutert das Rezept [Die passende Meldung wählen](/de/recipes/notify/which-message/).

## Varianten

### Geplante Wartung

Kündigen Sie Wartungsarbeiten vorab mit einem Hinweis an. „Gelesen“ blendet die Leiste für einen Tag aus. Eine Stunde vor Beginn erscheint sie wieder und lässt sich bis zum Ende nicht mehr ausblenden. Klicken Sie auf „Gelesen“ und stellen Sie dann die Uhr vor.

:::example {id="recipes/system-bar/variants" label="Geplante Wartung" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## Zustände

Jeder Zustand nutzt dieselbe Leiste mit einer anderen Meldungsliste. Bis der Server die Liste liefert, erscheint keine Leiste. Sie wird oberhalb der Kopfzeile angezeigt und verschiebt den darunterliegenden Inhalt nicht.

- **Alles in Ordnung.** Eine leere Liste zeigt keine Leiste und reserviert keinen Platz. Eine zusätzliche Erfolgsmeldung ist überflüssig.
- **Erste Darstellung.** Wenn der Server die Liste bereits in die Seite schreibt, ist die Leiste sofort sichtbar. Später eintreffende Meldungen erscheinen und werden vom Screenreader angekündigt.
- **Zustand konnte nicht ermittelt werden.** Ein Ladefehler gehört ins Seitenprotokoll. Die Systemleiste bleibt ausgeblendet.

:::example {id="recipes/system-bar/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf schmalen Bildschirmen stehen die Schaltflächen unter dem Text und beginnen an dessen linker Kante. Der Abstand unter der letzten Schaltfläche entspricht dem Abstand über dem Symbol. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/system-bar/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich übernimmt die Leiste die Dichte des Bildschirms. `data-sf-density="compact"` am Wurzelelement verkleinert Text, Innenabstände und Schaltflächen um eine Stufe.

:::example {id="recipes/system-bar/density" label="Dichte" preview=sandbox}
:::

## Texte

| Fall | Empfehlung | Ungünstig |
|:---|:---|:---|
| Lizenz | „Die Lizenz für SIMAI Pro läuft am 30. November ab. Anschließend erhalten Sie keine Updates mehr.“ · „Verlängern“ | „Achtung! Lizenz!“ |
| Speicher | „Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.“ · „Speicherplatz freigeben“ | „Datenträgerfehler“ |
| Website | „shop.example antwortet seit 12 Minuten nicht.“ · „Website öffnen“ | „Website nicht erreichbar (502)“ |
| Wartung | „Wartung am 16. November von 00:00 bis 01:00 Uhr MEZ. Das Panel ist in dieser Zeit nicht verfügbar.“ | „Wartung!!!“ |
| Lesebestätigung | „Gelesen“ | „Als gesehen markieren“ |

Der Text erklärt das Ereignis und seine Folgen. Die Schaltfläche nennt die Aktion. Verzichten Sie in der Leiste auf Ausrufezeichen und Fehlercodes.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Leiste oberhalb der Kopfzeile in voller Breite mit kräftiger Hintergrundfarbe | [Systemleiste](/de/smart/feedback/alert-bar/) | `size="1/2"` im Adminbereich, `size="1"` auf der Website. `label` benennt den Bereich. |
| Wichtigste Meldung zuerst | [Systemleiste](/de/smart/feedback/alert-bar/) | `items[].level` sortiert nach `error`, `warning` und `info`. Innerhalb einer Stufe stehen neuere Meldungen nach `time` zuerst. |
| Aktion und „Gelesen“ | [Systemleiste](/de/smart/feedback/alert-bar/) | `action: {label, href}` und `acknowledge: {label: 'Gelesen'}`. Schaltflächen mit geringerer Höhe. |
| „N weitere“ | [Systemleiste](/de/smart/feedback/alert-bar/) | Erscheint automatisch, wenn mehrere Meldungen vorliegen. |
| Fehlermeldung bleibt sichtbar | [Systemleiste](/de/smart/feedback/alert-bar/) | Bei `level: 'error'` gibt es „Einklappen“ anstelle von „Gelesen“ oder einem Schließsymbol. |
| Wartungshinweis für einen Tag ausblenden | Seite | Mit `sf-alert-bar-acknowledge` die Frist speichern: ein Tag, höchstens bis eine Stunde vor Beginn. |
| Umschalter im Beispiel | [Segmentierte Auswahl](/de/smart/actions/segmented/) | Nur zur Demonstration der Zustände |

## Barrierefreiheit

- Die Leiste heißt „Wichtige Hinweise“ (`label`). Der Screenreader liest sie beim Laden nicht automatisch vor.
- Später eintreffende Meldungen werden angekündigt. Fehler kommen sofort, andere Meldungen unterbrechen nicht. Der Fokus bleibt an seiner Position.
- Die Tastaturreihenfolge führt von der Aktion über „Gelesen“ und „N weitere“ zu „Einklappen“. Eingabe und Leertaste aktivieren. Esc schließt die Liste weiterer Meldungen und setzt den Fokus zurück.
- Die Dringlichkeit ist auch als Text verfügbar, etwa „Fehler“ oder „Warnung“.

## Umsetzung

- **Eine Leiste pro Produkt.** Die wichtigste Meldung bleibt sichtbar. Weitere stehen unter „N weitere“.
- **Die Leiste ist produktweiten Zuständen vorbehalten.** Ergebnisse einzelner Aktionen wie „Gespeichert“ oder „Nicht gesendet“ erscheinen als Toast.
- **Fehler bleiben sichtbar.** Solange der Datenträger voll ist, lässt sich die Meldung höchstens einklappen.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Systemleiste“, Release ui-1ed6b6c9a040.
Regeln:
1. sf-alert-bar — Nur bei produktweitem Handlungsbedarf anzeigen. Die Leiste bleibt bis zur Behebung. Einen Seitenzustand mit — sf-alert, und das Ergebnis einer Aktion mit — sf-toast.
2. Eine Leiste oberhalb der Kopfzeile; size="1/2" im Adminbereich, size="1" auf der Website; label="Wichtige Hinweise".
3. items: {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: 'Gelesen'}}. Wichtigste Meldung zuerst, weitere unter „N weitere“.
4. Bei einem Fehler gibt es kein acknowledge: Die Meldung lässt sich nur einklappen.
5. Bei Wartungsarbeiten mit sf-alert-bar-acknowledge bis min(jetzt + 24 h, Beginn − 1 h) ausblenden. Eine Stunde vor Beginn ohne acknowledge.
6. Der Text erklärt Ereignis und Folgen, die Schaltfläche nennt die Aktion. Keine Ausrufezeichen oder Codes in der Leiste. -->
<sf-alert-bar id="system-bar" size="1/2" label="Wichtige Hinweise"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: 'Wartung am 16. November von 00:00 bis 01:00 Uhr MEZ. Das Panel ist in dieser Zeit nicht verfügbar.'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'Der Datenträger ist zu 98 % belegt. Websites können bald keine Dateien oder Datenbanken mehr speichern.', source: 'Server', action: {label: 'Speicherplatz freigeben', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'Die Lizenz für SIMAI Pro läuft am 30. November ab.', action: {label: 'Verlängern', href: '/licence'}, acknowledge: {label: 'Gelesen'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: 'Gelesen'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## Einsatzorte

- SIMAI Pro-Serverpanel für Lizenz, Speicherplatz und Website-Ausfälle.
- Larena-Adminbereich für Lizenz, Testzeitraum und Wartung.
- Kunden-Websites für Wartung und Abschaltung mit `size="1"`.

## Hinweise

Die Liste „N weitere“ klappt unterhalb der Leiste im Seitenfluss auf und schiebt den Inhalt nach unten. Für viele Ereignisse, die später gelesen werden sollen, eignet sich die Benachrichtigungszentrale als Panel über der Seite.

## Siehe auch

- [Systemleiste](/de/smart/feedback/alert-bar/) mit allen Einstellungen der Komponente
- [Die passende Meldung wählen](/de/recipes/notify/which-message/)
- [Benachrichtigung](/de/smart/feedback/alert/), [Toast](/de/smart/feedback/toast/)
