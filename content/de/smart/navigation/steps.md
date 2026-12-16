---
title: "Schritte"
description: "Abgeschlossene, aktuelle und fehlerhafte Schritte in einem Ablauf anzeigen."
---

# Schritte

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

Verwenden Sie Schritte für Abläufe mit einer festen Reihenfolge, etwa eine Bestellung, die Einrichtung einer Domain oder einen Assistenten. Abgeschlossene Schritte tragen ein Häkchen, der aktuelle Schritt ist hervorgehoben. Die ausstehenden Schritte folgen dahinter. Für einen Vorgang auf dem Server eignet sich die [Fortschrittsanzeige für Abläufe](/de/smart/feedback/progress-run/). Für Aufgaben ohne feste Reihenfolge genügt eine Liste.

Das zugrunde liegende Markup finden Sie unter [Klassenbasierte Schrittanzeige](/de/components/navigation/step/). Die Smart-Komponente erzeugt es aus der Liste der Schritte.

## Beispiel

:::example {id="smart-components/steps/overview" label="Ergebnis" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## Markup

Geben Sie die Schritte als JSON-Array und den Index des aktuellen Schritts an.

```html
<sf-steps aria-label="Bestellschritte" current="2"
  items='[{"label": "Warenkorb"}, {"label": "Lieferung"}, {"label": "Zahlung"}, {"label": "Bestätigung"}]'></sf-steps>
```

Jeder Eintrag hat die Form `{label, text?, state?, disabled?}`. `label` benennt den Schritt, `text` enthält eine zweite Zeile, etwa ein Datum, eine Uhrzeit, „optional“ oder die Ursache eines Fehlers. Der nullbasierte Index `current` kennzeichnet den aktuellen Schritt. Frühere Schritte sind abgeschlossen, spätere stehen noch aus. Ist `current` gleich der Anzahl der Schritte, sind alle abgeschlossen. Übergeben Sie das Array als Attribut, über die Eigenschaft `items` oder als serverseitig eingebetteten JSON-Block.

Eine Linie verbindet die Schritte. Bis zum aktuellen Schritt erscheint sie in der Primärfarbe, dahinter als dünne graue Linie.

## Varianten

### Anordnung

`layout` • Standardwert `auto` • [Attributreferenz](#attribute)

- `row` ordnet die Schritte nebeneinander an. Die Beschriftung steht unter der Markierung.
- `column` zeigt die Schritte untereinander, jeweils mit Beschriftung und zweiter Textzeile (`text`).
- `count` zeigt für schmale Karten oder Smartphones eine Zeile wie „Schritt 2 von 4 · Lieferung“ über einem Fortschrittsbalken.
- `auto` (Standard) verwendet eine Zeile, solange der Platz reicht, andernfalls eine Spalte. Unter 20rem Breite erscheint der Schrittzähler.

:::example {id="smart-components/steps/layout" label="Zeile, Spalte und Zähler"}
:::

### Markierung

`marker` • Standardwert `number` • [Attributreferenz](#attribute)

Mit `marker="number"` (Standard) erscheinen Nummern, Häkchen für abgeschlossene Schritte und Ausrufezeichen bei Fehlern. Mit `marker="dot"` erhalten Sie eine schlichte Statusanzeige für kompakte Karten. In beiden Varianten ist ein abgeschlossener Schritt ausgefüllt, der aktuelle zusätzlich umringt und ein ausstehender Schritt ungefüllt.

:::example {id="smart-components/steps/marker" label="Nummern und Punkte"}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Verwenden Sie `size="1"` (Standard) oder für kompakte Karten und Panels `size="1/2"`. Die Markierung entspricht der jeweiligen Zeilenhöhe von 24 bzw. 20 Pixeln.

:::example {id="smart-components/steps/sizes" label="Zwei Größen"}
:::

## Zustände

### Position des Schritts

`current` • Standardwert `0` • [Attributreferenz](#attribute)

Standardmäßig bestimmt die Position den Zustand. Schritte vor dem aktuellen sind abgeschlossen, der aktuelle ist hervorgehoben und spätere Schritte stehen aus.

:::example {id="smart-components/steps/current" label="Erster Schritt und abgeschlossener Ablauf"}
:::

### Zustand vorgeben

`items` • [Attributreferenz](#attribute)

Mit `state` am Eintrag überschreiben Sie den aus der Position abgeleiteten Zustand. Möglich sind `done`, `skipped`, `running`, `error` und `ahead`. Verwenden Sie `ahead` für einen früheren Schritt, der noch aussteht. Erläutern Sie Fehler in der zweiten Zeile mit `text`.

:::example {id="smart-components/steps/error" label="Fehler, übersprungene und laufende Schritte"}
:::

### Deaktiviert

`items` • [Attributreferenz](#attribute)

Mit `disabled: true` lässt sich ein Schritt auch bei aktivierter Navigation nicht auswählen.

:::example {id="smart-components/steps/disabled" label="Deaktivierter Schritt"}
:::

## Verhalten

### Zwischen Schritten wechseln

`navigation` • standardmäßig leer • [Attributreferenz](#attribute)

Ohne `navigation` ist die Liste eine reine Anzeige. Die Seite steuert den Ablauf mit eigenen Schaltflächen für „Zurück“ und „Weiter“. Bei `navigation="visited"` werden frühere Schritte zu Schaltflächen, auch übersprungene und fehlerhafte. Bei `navigation="free"` lässt sich jeder verfügbare Schritt auswählen. Der aktuelle Schritt ist nie eine Schaltfläche.

Wählt jemand einen Schritt aus, wird er zum aktuellen Schritt. Die Komponente löst das aufsteigende Ereignis `sf-steps-change` aus. `detail.previous` und `detail.current` sind die nullbasierten Indizes, `detail.item` enthält den gewählten Eintrag und `detail.items` alle Einträge. Ein Aufruf von `goToStep(index)` im Skript löst das Ereignis nicht aus. Zeigt der Rückgabewert `outcome: "applied"`, blenden Sie das Panel für den aktuellen Schritt ein.

:::example {id="smart-components/steps/navigation" label="Zu einem früheren Schritt zurückkehren" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## Barrierefreiheit

- Vergeben Sie für `<sf-steps>` mit `aria-label` einen zugänglichen Gruppennamen. Standardmäßig gilt der lokalisierte Name „Schritte“.
- Der aktuelle Schritt trägt `aria-current="step"`. Screenreader kündigen die Beschriftung zusammen mit dem Zustand an: abgeschlossen, aktuell, bevorstehend, Fehler, übersprungen oder in Bearbeitung. Die Zustandsnamen folgen der Seitensprache. Mit `completed-label`, `current-label` und den weiteren Attributen der Referenz können Sie sie überschreiben.
- Bei aktivierter Navigation ist ein erreichbarer Schritt eine native Schaltfläche. Tab fokussiert sie, Eingabe oder Leertaste aktiviert sie.
- Markierungen und Verbindungslinien sind für assistive Technik ausgeblendet. Der Zustand wird auch ohne Farbe als Text vermittelt.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1`, `1/2` | Größenstufe 1 oder für kompakte Karten und Panels 1/2. Die Markierung ist so hoch wie eine Textzeile: auf dem Desktop 24 bzw. 20 Pixel. |
| `marker` | Zeichenfolge | `number` | `number`, `dot` | Nummer (bei Abschluss Häkchen, bei Fehler „!“) oder Punkt für eine kompakte Statusanzeige. Abgeschlossen: ausgefüllt; aktuell: ausgefüllt und umringt; ausstehend: ungefüllt. |
| `layout` | Zeichenfolge | `auto` | `auto`, `row`, `column`, `count` | Bei `auto` werden die Schritte in einer Zeile angezeigt, bei Platzmangel in einer Spalte mit zweizeiligen Beschriftungen. Unter 30rem Listenbreite schaltet CSS bereits vor der Messung per Skript auf eine Spalte um (ab 1.5.0). Unter 20rem erscheint „Schritt N von M · Beschriftung“ über `sf-progress-bar`. Explizite Modi bleiben erhalten. Eine zu breite feste Zeile lässt sich intern scrollen. |
| `navigation` | Zeichenfolge | leer | leer, `visited`, `free` | Leer: reine Anzeige. `visited`: frühere Schritte sind anklickbar, auch übersprungene und fehlerhafte. `free`: jeder aktivierte Schritt ist auswählbar. Der aktuelle Schritt ist wie bei `sf-wizard` nie eine Schaltfläche. |
| `error-step` | Ganzzahl | — | ab 0 | Veraltete Kennzeichnung eines fehlerhaften Schritts (bis sf-steps 1.3). Wird bis zum 1. Januar 2027 gelesen und in `SF.deprecations` vermerkt. Verwenden Sie am Eintrag `state: "error"`. |
| `completed-label` | Zeichenfolge | — | — | Zustandsname für Screenreader. Ohne Angabe gilt die Seitensprache, auf Deutsch „Abgeschlossen“. |
| `current-label` | Zeichenfolge | — | — | Zustandsname für Screenreader. Ohne Angabe gilt die Seitensprache, auf Deutsch „Aktuell“. |
| `ahead-label` | Zeichenfolge | — | — | Zustandsname für Screenreader. Ohne Angabe gilt die Seitensprache, auf Deutsch „Bevorstehend“. |
| `error-label` | Zeichenfolge | — | — | Zustandsname für Screenreader. Ohne Angabe gilt die Seitensprache, auf Deutsch „Fehler“. |
| `skipped-label` | Zeichenfolge | — | — | Zustandsname für Screenreader. Ohne Angabe gilt die Seitensprache, auf Deutsch „Übersprungen“. |
| `running-label` | Zeichenfolge | — | — | Zustandsname für Screenreader. Ohne Angabe gilt die Seitensprache, auf Deutsch „In Bearbeitung“. |
| `count-label` | Zeichenfolge | — | — | Muster für den Zähler mit den Platzhaltern `{n}` und `{count}`. Auf Deutsch standardmäßig „Schritt {n} von {count}“. |
| `current` | Ganzzahl | `0` | ab 0 | Nullbasierter Index. Der Wert gleich der Anzahl der Schritte kennzeichnet alle als abgeschlossen. Kein Schritt ist dann aktuell. |
| `aria-label` | Zeichenfolge | leer | — | Ohne Angabe gilt der Name der Seitensprache, auf Deutsch „Schritte“. |
| `items` | Array | `[]` | — | Geordnete JSON-Liste von `{label, text?, state?, disabled?}`. Die Spalte zeigt `text` als zweite Zeile an, etwa für Datum, Uhrzeit, den Hinweis „optional“ oder den Fehlergrund. Mit `state` setzen Sie `done`, `skipped`, `running`, `error` oder bei einem ausstehenden früheren Schritt `ahead`. Sonst gilt die Reihenfolge. Die früheren Bezeichnungen `completed` und `default` für `done` und `ahead` werden bis zum 1. Januar 2027 gelesen. |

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
| `goToStep(args: object\|number)` | Objekt | Setzt den aktuellen Schritt auf den übergebenen, auf den Listenbereich begrenzten Index. Lehnt deaktivierte Schritte und den bereits aktuellen Schritt ab. Unabhängig von `navigation`, das nur die Bedienung steuert. Löst kein `sf-steps-change` aus. |
| `setState(nextState: object)` | Objekt | Schreibt die Schlüssel als kebab-case-Attribute, Arrays wie `items` als JSON. `false`, `null`, `undefined` und leere Werte entfernen das Attribut. `true` setzt ein leeres Attribut. |
| `onStepChange(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-steps-change`. Er erhält `(current, detail, event)`. Werte, die keine Funktionen sind, werden ignoriert. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-steps>`, Vertrag `smart.steps`, Version `1.5.1` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Wird als Liste angekündigt. Vergeben Sie eine Beschriftung oder ein `aria-label`. Unterstützt Tab, Eingabe und Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/steps` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-steps` |

## Siehe auch

- [Klassenbasierte Schrittanzeige](/de/components/navigation/step/) stellt Schritte mit statischem Markup dar.
- [Brotkrumennavigation](/de/smart/navigation/breadcrumbs/) zeigt den Pfad in der Seitenhierarchie.
- [Registerkarten](/de/smart/navigation/tabs/) zeigt Panels, zwischen denen man in beliebiger Reihenfolge wechseln kann.
- Rezepte: [Bestellvorgang](/de/recipes/edit/checkout/), [Status einer Bestellung oder Anfrage](/de/recipes/progress/order-status/)
