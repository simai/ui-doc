---
title: "Kurzmeldungen"
description: "Meldet das Ergebnis einer Aktion über der Oberfläche, ohne den Arbeitsablauf zu unterbrechen."
---

# Kurzmeldungen

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

Eine Kurzmeldung gibt unmittelbar Rückmeldung zu einer Aktion, etwa „Änderungen gespeichert“ oder „Datei gelöscht – Wiederherstellen“. Sie erscheint in einer Bildschirmecke und kann sich automatisch schließen.

Für einen Zustand, der bis zur Behebung auf der Seite oder im Abschnitt sichtbar bleiben soll, verwenden Sie einen [Hinweis](/de/smart/feedback/alert/). Für den Zustand des gesamten Produkts über der Kopfzeile eignet sich eine [Hinweisleiste](/de/smart/feedback/alert-bar/). Ist eine Entscheidung erforderlich, bevor es weitergeht, verwenden Sie einen Bestätigungsdialog.

Die [klassenbasierten Kurzmeldungen](/de/components/feedback/toast/) behandeln statisches Markup ohne Smart-Element und den zentralen Meldungsbereich `SF.notify`.

## Beispiel

:::example {id="smart-components/toast/overview" label="Ergebnis einer Aktion"}
:::

## Markup

Geben Sie eine Überschrift an. Erläuterung, Symbol und Aktion sind optional:

```html
<sf-toast status="success" icon="check_circle" heading="Änderungen gespeichert"
  supporting-text="Die neue Version ist für Projektmitglieder verfügbar."></sf-toast>
```

`heading` beschreibt kurz das Ergebnis. `supporting-text` ergänzt die Erläuterung in normaler Schriftgröße. `icon` gibt ein dekoratives Symbol an.

## Varianten

### Status

`status` • Standardwert `neutral` • [Attributreferenz](#attribute)

Wählen Sie `neutral`, `info`, `success`, `warning` oder `error` entsprechend der Bedeutung. Der Status fügt kein Symbol hinzu. Setzen Sie dafür `icon`.

:::example {id="smart-components/toast/status" label="Statusfarben"}
:::

## Verhalten

### Anzeigedauer

Ohne Zeitangabe bleibt die Meldung bis zum Schließen sichtbar. `duration` gibt die Dauer in Millisekunden an. Der Countdown pausiert, solange sich Mauszeiger oder Tastaturfokus in der Meldung befinden. Lassen Sie Meldungen mit einer Aktion ohne Zeitlimit stehen.

```html
<sf-toast status="success" heading="Link kopiert" duration="5000" role="status"></sf-toast>
```

### Aktion und Schließen

`action-text`, `action`, `actions-layout`, `closable` • [Attributreferenz](#attribute)

`action-text` beschriftet die Schaltfläche, `action` liefert die technische Kennung im Ereignis. Die dezente Füllung folgt dem Status der Meldung. Bieten Sie hier eine umkehrbare Aktion an: Eine Löschung wird im Dialog bestätigt, die anschließende Kurzmeldung kann „Wiederherstellen“ anbieten.

Für eine einzelne Aktion erscheint die Schaltfläche bei mehr als 20rem Breite neben dem Text, sonst darunter. Mit `actions-layout="under"` steht sie immer darunter. Bei einer zweiten Aktion (`secondary-action-text`) erscheinen beide Schaltflächen unter dem Text.

Im Text ist höchstens ein weiterführender Hilfelink vorgesehen. Andere Aktionen erhalten eine Schaltfläche.

:::example {id="smart-components/toast/actions" label="Aktion neben und unter dem Text" log="sf-toast-action sf-toast-close" log_open=false}
:::

Aktivieren löst `sf-toast-action` mit `detail.action` aus. Beim Schließen wird `sf-toast-close` ausgelöst und das Element entfernt. Die Anwendung führt die fachliche Aktion aus.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('Meldung geschlossen'));
```

Im Beispiel bringt „Wiederherstellen“ die gelöschte Datei in die Liste zurück, solange die Meldung sichtbar ist.

:::example {id="smart-components/toast/undo" label="Löschen rückgängig machen" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` entfernt die Schließen-Schaltfläche. Die Meldung lässt sich dann per Timer oder über `close()` schließen.

### Platzierung

Zeigen Sie Ergebnisse über [`SF.notify`](/de/guide/functions/actions/notify/) an. Der zentrale Meldungsbereich der Seite liegt auch über geöffneten Modaldialogen. Einen eigenen Container mit `<sf-toast>` benötigen Sie, wenn die Anwendung Meldungen und deren Position selbst verwaltet.

Eine Toast-Komponente verwaltet eine Meldung. Der Container bestimmt Position, Reihenfolge und Anzahl gleichzeitig sichtbarer Meldungen. Eine typische feste Spalte in der Fensterecke verwendet `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`. Fügen Sie Meldungen mit `append()` hinzu. Sie entfernen sich beim Schließen oder nach Ablauf von `duration`.

Das Beispiel verwendet einen 12rem hohen Rahmen als Bildschirm. Mit `contain: layout` positioniert sich die feste Spalte in dessen Ecke. Auf der eigentlichen Seite genügt die Fensterecke ohne Rahmen.

:::example {id="smart-components/toast/container" label="Platzierung"}
:::

Bei einem eigenen Container liegt ein geöffneter Modaldialog über `z-9` und damit über der Meldung. Zeigen Sie die Rückmeldung in diesem Fall nach `close()` an. `SF.notify` ist auch bei geöffnetem Dialog sichtbar.

## Barrierefreiheit

- Verwenden Sie für dynamische Meldungen bevorzugt einen Container, der bereits beim Laden als `role="status"` vorhanden ist. Eingefügte Meldungen brauchen dann keine eigene Rolle. Manche Screenreader übergehen eine Live-Region, die gleichzeitig mit ihrem Text eingefügt wird. Ohne vorhandene Live-Region erhält die neue Meldung `role="status"` oder bei dringendem Fehler `role="alert"`. Statische Meldungen beim ersten Laden benötigen keine Live-Rolle.
- `close-label` ersetzt den standardmäßigen zugänglichen Namen der Schließen-Schaltfläche.
- Zeitlich begrenzte Meldungen eignen sich nicht für Pflichtschritte oder unentbehrliche Informationen. Der Countdown pausiert erst bei Fokus oder Mauszeigerkontakt.
- Alle Aktions- und Schließen-Schaltflächen sind native Schaltflächen in der regulären Tabulatorreihenfolge.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `status` | Zeichenfolge | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Semantischer Status. |
| `icon` | Zeichenfolge | leer | — | Dekoratives Symbol. |
| `heading` | Zeichenfolge | leer | — | Kurze Überschrift. |
| `supporting-text` | Zeichenfolge | leer | — | Ergänzende Erläuterung. |
| `action-text` | Zeichenfolge | leer | — | Beschriftet die erste optionale Aktion. Bei gesetztem `action-href` ohne zweite Aktion wird die Schaltfläche zum Link. |
| `action` | Zeichenfolge | `action` | — | Kennung der Hauptaktion. |
| `action-href` | Zeichenfolge | leer | — | Adresse für eine einzelne Navigationsaktion wie „Öffnen“. Die Hauptaktion wird als Link mit Schaltflächenklassen gerendert und bei Aktivierung über `sf-toast-action` gemeldet. |
| `secondary-action-text` | Zeichenfolge | leer | — | Beschriftung der zweiten Aktion. |
| `secondary-action` | Zeichenfolge | `secondary` | — | Kennung der zweiten Aktion. |
| `actions-layout` | Zeichenfolge | `auto` | `auto`, `under` | Bei `auto` neben dem Text, wenn der Platz reicht. `under` setzt die Aktionen immer darunter. Bei zwei Aktionen gilt stets die zweite Anordnung. |
| `closable` | boolesch | ja | — | Zeigt eine zugänglich benannte Schließen-Schaltfläche. |
| `close-label` | Zeichenfolge | — | — | Zugänglicher Name der Schließen-Schaltfläche. |
| `duration` | Zahl | `0` | ab 0 | Anzeigedauer in Millisekunden. Bei 0 bleibt die Meldung bis zum Schließen sichtbar. |
| `role` | Zeichenfolge | leer | leer, `status`, `alert` | Live-Rolle nur für dynamisch eingefügte Meldungen. |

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
| `close()` | Objekt | Wie `dismiss`: Löst `sf-toast-close` aus und entfernt die Meldung. |
| `show(args?: object\|string)` | Objekt | Führt die Aktion `show` aus. |
| `setState(nextState: object)` | Objekt | Setzt jeden Schlüssel als Attribut in kebab-case. `false`, `null`, `undefined` und ein leerer Wert entfernen das Attribut. `true` setzt es ohne Wert, andere Werte werden zu Zeichenfolgen. |
| `onAction(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-toast-action` mit den Argumenten `action`, `detail` und `event`. Andere Werte als Funktionen werden ignoriert. |
| `onClose(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-toast-close` mit `detail` und `event`. Andere Werte als Funktionen werden ignoriert. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Zeitpunkt |
|:---|:---|:---|
| `sf-toast-action` | `{ action: string }` | Einmal beim Aktivieren der optionalen verfügbaren Aktion. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Einmal vor dem Schließen der Meldung durch einen Aufruf aus dem Code. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-toast>`, Vertrag `smart.toast` in Version `1.4.10` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Statusmeldung lesbar. Die Komponente vergibt den Namen. Tastatur: Tabulator. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/toast` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-toast` |

## Siehe auch

- [Klassenbasierte Kurzmeldungen](/de/components/feedback/toast/) ohne Smart-Element.
- [Hinweis](/de/smart/feedback/alert/) für dauerhafte Meldungen im Seitenfluss.
- Rezepte: [Bestellung abschließen](/de/recipes/edit/checkout/), [Löschen](/de/recipes/remove/delete/), [Einstellungsformular](/de/recipes/edit/settings-form/).
