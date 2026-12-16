---
title: "Bestätigung"
description: "Fragt vor einer Aktion nach, erklärt die Folgen und zeigt anschließend das Ergebnis."
---

# Bestätigung

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Stellen Sie die Frage dort, wo die Person arbeitet: vor dem Löschen einer Datei in ihrer Zeile, beim Entfernen eines Teilnehmers oder beim Zurücksetzen einer Ansicht. Die Komponente zeigt die Folgen, zwei Antworten, den Fortschritt und das Ergebnis an. Die Anwendung führt die Aktion aus. Das Aktivieren einer Schaltfläche meldet die Antwort.

## Beispiel

Klicken Sie in einer Dateizeile auf den Papierkorb. Die Frage ersetzt die Zeile. Nach „Löschen“ wartet die Komponente, bis die Anwendung die Datei gelöscht hat, und zeigt das Ergebnis. Danach verschwindet die Zeile. „Abbrechen“ stellt sie wieder her. Über „Dateien wiederherstellen“ beginnt das Beispiel von vorn. Das Protokoll unter dem Beispiel zeigt die Antworten.

:::example {id="smart-components/confirm/overview" label="Datei löschen" preview=sandbox log_console=true log_open=false}
:::

So fügt die Seite die Frage in eine Zeile ein:

```html
<sf-confirm question="Datei „Kostenplan.xlsx“ löschen? Sie steht danach für niemanden mehr zur Verfügung."
            confirm-id="f-18" accept-text="Löschen" status="danger"></sf-confirm>
```

`question` enthält die vollständige Frage. `confirm-id` identifiziert sie für die Seite. Jedes Ereignis enthält die Kennung.

## Geeignete Einsatzfälle

- **Frage zu einer Zeile oder einem benachbarten Objekt.** Die Bestätigung bleibt im Seitenfluss.
- **Aktion mit unwiderruflichen Folgen.** Beispiele sind das Löschen einer Datei für alle Beteiligten, das Absenden einer Nachricht oder der Entzug von Zugriffsrechten.
- **Eindeutige Aktion auf der Schaltfläche.** Verwenden Sie „Löschen“ oder „Entfernen“, damit die Person die Folgen direkt an der Schaltfläche erkennt.

## Alternativen

- **Die Aktion lässt sich rückgängig machen.** Führen Sie sie direkt aus und bieten Sie „Rückgängig“ in einer [Kurzmeldung](/de/smart/feedback/toast/) an. Unnötige Fragen unterbrechen die Arbeit und werden leicht ungelesen bestätigt.
- **Die gesamte Seite muss warten.** Verwenden Sie einen [modalen Dialog](/de/smart/overlays/modal/).
- **Vorherige und neue Werte sollen sichtbar sein.** Verwenden Sie [Änderung bestätigen](/de/smart/actions/confirm-change/).

## Häufige Aufgaben

### Löschen mit Serverantwort

Nach der Antwort wartet die Komponente auf die Anwendung. Diese setzt das Ergebnis oder öffnet die Frage nach einem Fehler erneut und erklärt die Ursache. Probieren Sie „Löschen“ in beiden Fällen aus.

:::example {id="smart-components/confirm/server" label="Serverfehler" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = 'Löschen fehlgeschlagen. Versuchen Sie es erneut.';
    });
});
```

Wird `sf-confirm-answer` abgebrochen, bleibt die Frage offen.

## Darstellung

### Darstellungsformen

`appearance` • Standardwert `inline` • [Attributreferenz](#attribute)

Die Frage kann direkt in einer Zeile, in einer eigenen Karte oder in einem Dialog stehen.

| Wert | Einsatz |
|:---|:---|
| `inline` | Frage in einer Tabellen- oder Listenzeile oberhalb der Trennlinie, mit dezentem Hintergrund und ohne eigenen Rahmen. |
| `card` | Eigener Block mit optionaler Erläuterung im Slot `description`. |
| `window` | Inhalt eines Dialogs mit `sf-modal size="question"`, Folgen, abschließendem Warnhinweis, Optionen und Antworten. |

Die eingebettete Frage erhält den Hintergrund `surface-container` ihrer Umgebung und Ecken mit `--sf-radius-2`. Der Innenabstand beträgt vertikal `--sf-space-1/2` und horizontal `--sf-space-1`, auf Mobilgeräten rundum `--sf-space-1/2`. Die Zeile behält ihre einzelne Trennlinie unter der Frage. Bei einer gefährlichen Aktion bleiben die Hintergrundfarben neutral. Der Fragetext und die rote Schaltfläche erklären das Risiko. Beim Ablehnen verschwindet die Frage samt Hintergrund und der Fokus kehrt zum Auslöser in der Zeile zurück. Mit `--sf-confirm-inset`, `--sf-confirm-radius` und `--sf-confirm-background-color` passen Sie Abstand, Ecken und Hintergrund an.

:::example {id="smart-components/confirm/card" label="Karte mit Erläuterung" preview=inline}
:::

### Bestätigungsdialog

Für eine folgenreiche Aktion setzen Sie `sf-confirm appearance="window"` in einen [modalen Dialog](/de/smart/overlays/modal/) mit `size="question"`. Die Frage dient als Dialogtitel und benennt die Gruppe in `sf-confirm`. Erläutern Sie die Folgen im Slot `description` und den abschließenden Warnhinweis in `consequence` auf dezentem Hintergrund. Der Slot `options` enthält Zusatzoptionen zur Antwort. Die linksbündige Aktionsreihe beginnt mit der gefüllten roten Schaltfläche, gefolgt von der dezenten Abbrechen-Schaltfläche. Beim Öffnen ist „Abbrechen“ fokussiert. Abbrechen, Escape, die Schließen-Schaltfläche oder ein Klick auf den Hintergrund lehnen ab und schließen den Dialog.

Bei gesetztem `require` stehen unter dem Hinweis die Eingabeaufforderung, der zu bestätigende Name und ein Eingabefeld. Die rote Schaltfläche bleibt aktiv. Wer sie zu früh aktiviert, landet im Feld und erhält einen Hinweis auf die erforderliche Eingabe.

```html
<sf-modal modal-id="site" heading="Website shop-example löschen?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="Website shop-example löschen?" accept-text="Website löschen"
      consequence="Die Website lässt sich danach nicht wiederherstellen." require="shop-example">
    <p slot="description">Mit der Website werden 1.240 Seiten, 3.200 Dateien und die Bestellungen gelöscht.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="Bestätigungsdialog" preview=sandbox log_console=true log_open=false}
:::

### Aktionen mit schwerwiegenden Folgen

`status` • [Attributreferenz](#attribute)

Auch bei gefährlichen Fragen und im Dialog ist die Zustimmung die gefüllte Hauptaktion. Die Schaltfläche zum Abbrechen bleibt dezent und ohne Füllung. Verwenden Sie `status="danger"`, wenn die Zustimmung etwas löscht oder unumkehrbar ist. Die gefüllte Schaltfläche wird dann rot. Sonst verwendet sie die Primärfarbe.

:::example {id="smart-components/confirm/destructive" label="Normale und gefährliche Aktionen" preview=inline}
:::

Mit `accept-text` und `decline-text` passen Sie die Beschriftungen an. Ohne Angabe gelten die lokalen Bezeichnungen für Bestätigen und Abbrechen.

## Zustände

### Wartezustand und Ergebnis

`state` • Standardwert `open` • [Attributreferenz](#attribute)

Der Zustand bestimmt, ob eine Antwort möglich ist, sie gerade verarbeitet wird oder nur das Ergebnis sichtbar ist.

:::example {id="smart-components/confirm/states" label="Zustände" preview=sandbox}
:::

| Wert | Darstellung |
|:---|:---|
| `open` | Frage mit beiden Antwortschaltflächen. |
| `pending` | Die Antwort wird verarbeitet. Die gewählte Schaltfläche zeigt einen Ladeindikator, die andere ist gesperrt. |
| `accepted`, `declined`, `expired` | Nur das Ergebnis. |

### Gesperrt

`disabled` • [Attributreferenz](#attribute)

Die Antworten bleiben sichtbar, sind aber für die jeweilige Aktion gesperrt, etwa während eine andere Übermittlung läuft.

:::example {id="smart-components/confirm/disabled" label="Verfügbar und gesperrt" preview=inline}
:::

### Antwortfrist

`expires-at` • [Attributreferenz](#attribute)

Im Beispiel bleiben zehn Sekunden für die Antwort. Mit „Neu starten“ öffnet sich die Frage mit einer neuen Frist.

:::example {id="smart-components/confirm/expiry" label="Antwortfrist" preview=sandbox log_console=true log_open=false}
:::

Geben Sie die Frist im Format ISO 8601 an. Ist sie abgelaufen, löst die Komponente einmal `sf-confirm-expired` aus.

## Barrierefreiheit

Die Frage ist eine durch ihren Fragetext benannte Gruppe. Die Statuszeile ist bereits vor der ersten Ansage als Live-Region mit höflicher Ausgabe vorhanden.

Wenn die Antwortschaltflächen nach der Aktivierung verschwinden, wechselt der Fokus zur Statuszeile. Öffnet die Seite die Frage erneut, geht der Fokus zur ersten Antwort zurück.

Mit Tab erreichen Sie beide Antworten. Eingabe oder Leertaste aktiviert sie. Escape in einer offenen Frage entspricht „Abbrechen“.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `question` | Zeichenfolge | leer | — | Vollständige Frage zu den Folgen, etwa „Datei Bericht.pdf löschen?“. Ohne Frage verwenden Screenreader den lokalisierten Namen „Bestätigung“. |
| `state` | Zeichenfolge | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` bietet die Antworten an. Beim Betätigen einer Schaltfläche setzt die Komponente `pending`, solange die Antwort übertragen wird. `waiting` zeigt, dass die Antwort gesendet wurde und eine andere Person sie noch bestätigen muss. Die Antwortschaltflächen sind ausgeblendet, unter dem Uhrsymbol steht `waiting-text`. Die Anwendung setzt `waiting` und schaltet anschließend auf `accepted`, `declined` oder `expired`. In diesen drei Zuständen erscheint nur das Ergebnis. Wird die Frage hier abgelehnt, blendet sich die Komponente aus (`hidden`). Der Fokus kehrt mit sichtbarer Markierung zum auslösenden Bedienelement, zu einem fokussierbaren Element in der Nähe oder zum nächsten Element auf der Seite zurück. Setzt die Anwendung `declined` ohne eine Antwort in der Komponente, bleibt die Komponente sichtbar. |
| `expires-at` | Zeichenfolge | leer | — | Antwortfrist in ISO 8601, etwa `2026-12-01T18:00`. Nach Ablauf meldet `sf-confirm-expired` die Frist einmal. |
| `confirm-id` | Zeichenfolge | leer | — | Kennung der Frage in der Anwendung, etwa der Zeile oder des Datensatzes. Jedes Ereignis enthält sie. |
| `disabled` | boolesch | nein | — | Die Hauptaktion bleibt sichtbar, ist aber gesperrt. Abbrechen, Escape und das Schließen des Dialogs bleiben verfügbar. |
| `status` | Zeichenfolge | leer | leer, `danger` | `danger` zeigt eine gefüllte rote Zustimmung für Aktionen mit unwiderruflichen Folgen. Sonst gilt die gefüllte Primärschaltfläche. Abbrechen bleibt in beiden Fällen dezent. |
| `appearance` | Zeichenfolge | `inline` | `inline`, `card`, `window` | `inline` für Fragen in einer Zeile, `card` für einen eigenen Block und `window` im Inhalt von `sf-modal size="question"`. |
| `consequence` | Zeichenfolge | leer | — | Letzter Warnsatz im Dialog, etwa „Die Website lässt sich nicht wiederherstellen“. Er steht in mittlerer Strichstärke am Ende der Folgen. Der Hintergrund bleibt neutral. |
| `require` | Zeichenfolge | leer | — | Name, den die Person im Dialog eingeben muss. Er erscheint als kopierbarer Code mit Eingabefeld. Einfügen ist möglich. Eine verfrühte Bestätigung oder Eingabe im Feld ohne exakte Übereinstimmung fokussiert das Feld und blendet einen Hinweis ein. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe für beide Antworten. Standard ist die Feld- und Schaltflächengröße 1. In einem kompakten Bereich (`data-sf-density="compact"`) fallen die Antworten automatisch eine Stufe kleiner aus. |
| `accept-text` | Zeichenfolge | — | — | Beschriftung der Zustimmung. Standard ist die lokale Bezeichnung für Bestätigen. |
| `decline-text` | Zeichenfolge | — | — | Beschriftung der Ablehnung. Standard ist die lokale Bezeichnung für Abbrechen. |
| `waiting-text` | Zeichenfolge | — | — | Statustext, wenn die Frage im Zustand `waiting` auf die Bestätigung einer anderen Person wartet. Ohne Angabe erscheint „Wartet auf Bestätigung“ in der Sprache der Seite. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `open()` | Objekt | Stellt die Frage erneut und gibt die Antworten frei. Eine aufrufende Komponente erhält `{accepted, reason, value}`, sobald eine Antwort vorliegt oder die Frist endet. |
| `answer(args: object)` | Objekt | `answer({accepted: true})` stimmt zu, `answer({accepted: false})` lehnt ab. Ohne Frage, bei geschlossener oder gesperrter Frage und bei abgebrochenem Ereignis bleibt der Zustand erhalten. |
| `confirm()` | Objekt | Bestätigt wie die entsprechende Schaltfläche. Im Markup verwenden Sie `data-sf-action="<id>.confirm"`. |
| `cancel()` | Objekt | Lehnt wie die entsprechende Schaltfläche ab. Im Markup verwenden Sie `data-sf-action="<id>.cancel"`. Escape lehnt eine offene Frage ebenfalls ab. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | Eine Antwort liegt vor. Brechen Sie das Ereignis ab, um die Frage offen zu lassen. |
| `sf-confirm-expired` | `{ id: any }` | Die Antwortfrist `expires-at` ist abgelaufen. Wird einmal je Frist ausgelöst. |

### Slots

Inhalte weisen Sie mit dem Attribut `slot` zu, etwa `<p slot="description">…</p>`.

| Slot | Inhalt |
|:---|:---|
| `description` | Erläuterung unter der Frage. Beschreiben Sie, was erhalten bleibt und was verloren geht. |
| `options` | Zusatzoption im Dialog, etwa „Sofort löschen und Papierkorb überspringen“. Der Abstand zu den Folgen beträgt `--sf-space-2`. |

### CSS-Variablen

Die Namen der öffentlichen CSS-Variablen sind stabil. Setzen Sie die Werte am Element oder an einem übergeordneten Element.

| Variable | Wirkung |
|:---|:---|
| `--sf-confirm-gap` | Abstand zwischen Frage, Erläuterung und Antworten. |
| `--sf-confirm-inset` | Innenabstand der Karte bei `appearance="card"`. |
| `--sf-confirm-radius` | Eckenradius der Karte. |
| `--sf-confirm-background-color` | Hintergrundfarbe der Karte. |
| `--sf-confirm-border-color` | Rahmenfarbe der Karte. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-confirm>`, Vertrag `smart.confirm` in Version `1.6.0` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: Änderungen in späteren Ausgaben sind möglich. Für den Einsatz muss eine Anwendung über einen Port angebunden sein. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Benannte Gruppe. Die Komponente vergibt den Namen. Tastatur: Tabulator, Eingabe, Leertaste, Escape. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |


## Siehe auch

- [Änderung bestätigen](/de/smart/actions/confirm-change/) zeigt bisherige und vorgeschlagene Werte.
- [Modaler Dialog](/de/smart/overlays/modal/) für eine Frage, bei der die gesamte Seite wartet.
- Rezepte: [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/), [Löschen](/de/recipes/remove/delete/).
