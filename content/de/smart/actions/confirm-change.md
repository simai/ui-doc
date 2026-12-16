---
title: "Änderung bestätigen"
description: "Zeigt eine vorgeschlagene Änderung mit bisherigen und neuen Werten, einer Antwortfrist und dem Ergebnis."
---

# Änderung bestätigen

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

Die Karte legt eine Änderung zur Bestätigung vor. Sie zeigt den bisherigen und den vorgeschlagenen Wert, eine hervorgehobene Schaltfläche zum Bestätigen, eine dezente Schaltfläche zum Ablehnen und die Antwortfrist. Nach der Antwort bleibt das Ergebnis sichtbar. Verwenden Sie die Karte für Vorschläge eines Assistenten, Änderungen eines Kollegen oder Importe, die eine Freigabe benötigen. Die Schaltflächen lösen ein Ereignis aus. Die Anwendung führt die Änderung aus.

Wenn kein Vergleich nötig ist, etwa beim Löschen eines Eintrags direkt in seiner Zeile, verwenden Sie die [Bestätigung](/de/smart/actions/confirm/).

## Beispiel

:::example {id="smart-components/change-confirm/overview" label="Bereich umbenennen: bisherige und neue Werte"}
:::

## Markup

- `heading` benennt die Änderung. Ohne Angabe lautet der lokalisierte Standardtitel „Was sich ändert“. Mit `heading-level` wählen Sie die Überschriftenebene passend zur Position auf der Seite.
- `changes` enthält Einträge mit `{label, before, after}`. Im Attribut verwenden Sie JSON, in der Eigenschaft ein Array. Die Eigenschaft hat Vorrang. Werte sind Text. Ein unbesetzter Wert wird als „leer“ vorgelesen.
- `change-id` ist die Kennung in der Anwendung. Jedes Ereignis enthält sie.
- Im Slot `description` können Sie unter der Überschrift z. B. einen Code oder den Namen der Person anzeigen, die die Änderung vorschlägt.

## Varianten

### Ohne Vergleichswerte

Fehlen Vergleichswerte, etwa beim Löschen, genügen Überschrift und Antwortschaltflächen. Die Beschriftungen ändern Sie mit `accept-text` und `decline-text`.

:::example {id="smart-components/change-confirm/no-values" label="Löschen: Überschrift und Antworten"}
:::

### Änderung mit schwerwiegenden Folgen

`status` • [Attributreferenz](#attribute)

Bestätigen ist die hervorgehobene Aktion mit gefüllter Schaltfläche, Ablehnen die dezente Alternative. Verwenden Sie für das Löschen oder andere unumkehrbare Änderungen `status="danger"`. Die gefüllte Schaltfläche zum Bestätigen wird dann rot. Unter den Aktionen steht zunächst die Frist, nach der Antwort das Ergebnis.

:::example {id="smart-components/change-confirm/danger" label="Normale und unumkehrbare Änderung"}
:::

## Zustände

### Antwort wird gesendet oder ist gesperrt

Beim Antworten wechselt die Karte in den Zustand `pending`. Die Schaltflächen verschwinden, damit niemand zweimal antwortet. Die Statuszeile zeigt den laufenden Vorgang an. Mit `disabled` bleiben die Antworten sichtbar, während die Hauptaktion gesperrt ist, etwa solange die Anwendung noch eine andere Eingabe verarbeitet.

:::example {id="smart-components/change-confirm/state-pending" label="Antwort wird gesendet und gesperrte Aktionen"}
:::

### Ergebnis

Nach der Antwort setzt die Anwendung `state` auf `accepted` oder `declined`. Schlägt die Übermittlung fehl, setzen Sie `open`, um einen neuen Versuch zuzulassen. Läuft `expires-at` bei offener Karte ab, wechselt sie zu `expired` und löst einmal `sf-confirm-change-expired` aus.

:::example {id="smart-components/change-confirm/state-outcome" label="Bestätigt, abgelehnt und abgelaufen"}
:::

## Verwendung

### Antwort und Ereignisse

Das Ereignis `sf-confirm-change-answer` enthält `{id, accepted}`. `id` entspricht `change-id`. Bei Zustimmung ist `accepted` gleich `true`, bei Ablehnung `false`. Die Anwendung verarbeitet die Antwort und setzt das Ergebnis. Mit `preventDefault()` bleibt die Frage offen. Für eine Antwort aus dem Code verwenden Sie `answer({accepted: true})` oder `answer({accepted: false})`.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## Barrierefreiheit

- Die Überschrift benennt die Region. Eine Beschreibungsliste macht die Werte im Zusammenhang verständlich, etwa „Name: bisher Nachrichten, künftig Veranstaltungen“.
- Beide Antworten sind native Schaltflächen, erreichbar über Tab und bedienbar mit Eingabe oder Leertaste.
- Die Statuszeile ist eine Live-Region mit höflicher Ansage. Wenn die Schaltflächen nach dem Antworten verschwinden, wechselt der Fokus dorthin. Bricht die Anwendung das Ereignis ab, erhält die erste Antwort wieder den Fokus.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `heading` | Zeichenfolge | leer | — | Titel der Änderung. Ohne Angabe gilt der lokalisierte Titel „Was sich ändert“. |
| `heading-level` | Zeichenfolge | `3` | `2`, `3`, `4`, `5`, `6` | Überschriftenebene für die Position der Karte in der Seite. |
| `state` | Zeichenfolge | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` bietet die Antworten an. Beim Betätigen einer Schaltfläche setzt die Komponente `pending`, solange die Antwort übertragen wird. `waiting` zeigt, dass die Antwort gesendet wurde und eine andere Person sie noch bestätigen muss. Die Antwortschaltflächen sind ausgeblendet, unter dem Uhrsymbol steht `waiting-text`. Die Anwendung setzt `waiting` und schaltet anschließend auf `accepted`, `declined` oder `expired`. In diesen drei Zuständen erscheint nur das Ergebnis. Wird die Frage hier abgelehnt, blendet sich die Komponente aus (`hidden`). Der Fokus kehrt mit sichtbarer Markierung zum auslösenden Bedienelement, zu einem fokussierbaren Element in der Nähe oder zum nächsten Element auf der Seite zurück. Setzt die Anwendung `declined` ohne eine Antwort in der Komponente, bleibt die Komponente sichtbar. |
| `expires-at` | Zeichenfolge | leer | — | Antwortfrist im Format ISO 8601. Bis dahin zeigt die Statuszeile mit `sf-time`, bis wann eine Antwort möglich ist, etwa „Bis morgen um 10:00 Uhr bestätigen“. Ein Tooltip nennt genaue Uhrzeit und Zeitzone. Beim Überschreiten der Frist wechselt die offene Karte zu `expired` und meldet einmal `sf-confirm-change-expired`. |
| `change-id` | Zeichenfolge | leer | — | Kennung der Änderung in der Anwendung. In jedem Ereignis enthalten. |
| `disabled` | boolesch | nein | — | Lässt die Hauptaktion sichtbar, sperrt sie aber während einer anderen Übermittlung. Ablehnen, Escape und das Schließen des Dialogs bleiben verfügbar. |
| `status` | Zeichenfolge | leer | leer, `danger` | Folge der Zustimmung nach C25 wie bei sf-confirm. `danger` verwendet für eine unumkehrbare Aktion die gefüllte Gefahrenschaltfläche. Sonst gilt die gefüllte Primärschaltfläche nach C183 (6). Ablehnen bleibt in beiden Fällen dezent. |
| `accept-text` | Zeichenfolge | — | — | Beschriftung der Zustimmung. Ohne Angabe gilt die lokalisierte Standardbeschriftung. |
| `decline-text` | Zeichenfolge | — | — | Beschriftung der Ablehnung. Ohne Angabe gilt die lokalisierte Standardbeschriftung. |
| `waiting-text` | Zeichenfolge | — | — | Statustext, wenn die Änderung im Zustand `waiting` auf die Bestätigung einer anderen Person wartet. Ohne Angabe erscheint „Wartet auf Bestätigung“ in der Sprache der Seite. |
| `changes` | Objektliste | `[]` | — | Vergleichswerte als JSON im Markup. Eine im Skript gesetzte Eigenschaft hat Vorrang. |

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
| `open()` | Objekt | Stellt die Frage erneut und gibt die Antworten frei. Eine aufrufende Komponente erhält bei Antwort oder Fristablauf `{accepted, reason, value}`. |
| `answer(args: object)` | Objekt | Übergibt eine Antwort aus dem Code. `accepted: true` bestätigt, `false` lehnt ab. Bei geschlossener oder gesperrter Karte oder abgebrochenem Ereignis wird die Aktion abgelehnt. |
| `confirm()` | Objekt | Bestätigt wie die entsprechende Schaltfläche. Im Markup verwenden Sie `data-sf-action="<id>.confirm"`. |
| `cancel()` | Objekt | Löst die Aktion zum Ablehnen aus. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | Die Person hat geantwortet. Brechen Sie das Ereignis ab, um die Frage offen zu lassen. |
| `sf-confirm-change-expired` | `{ id: any }` | Die Frist `expires-at` einer offenen Karte ist abgelaufen. Das Ereignis wird einmal je Frist ausgelöst. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-confirm-change>`, Vertrag `smart.confirm-change` in Version `1.11.0` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: Änderungen in späteren Ausgaben sind möglich. Für den Einsatz muss eine Anwendung über einen Port angebunden sein. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Benannte Region. Die Komponente vergibt den Namen. Tastatur: Tabulator, Eingabe, Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
