---
title: "Hinweis"
description: "Zeigt eine dauerhafte Meldung im Seitenfluss mit Status, Text, bis zu zwei Aktionen und optionaler Schließen-Schaltfläche."
---

# Hinweis

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

Ein Hinweis bleibt sichtbar, bis er geschlossen wird. Er eignet sich für eine Warnung vor einer Aktion, einen Formularfehler oder das Ergebnis einer Prüfung. Für eine kurze Meldung, die über der Oberfläche erscheint und selbst verschwindet, verwenden Sie [Kurzmeldungen](/de/smart/feedback/toast/).

Die Komponente basiert auf den [klassenbasierten Hinweisen](/de/components/feedback/alerts/). Die Klassen eignen sich für statisches HTML ohne JavaScript.

## Beispiel

:::example {id="smart-components/alert/overview" label="Warnung und Erfolgsmeldung" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## Markup

Geben Sie Status und Überschrift an:

```html
<sf-alert status="info" heading="Update verfügbar"
  supporting-text="Speichern Sie die Änderungen, bevor Sie die Seite neu laden."></sf-alert>
```

`heading` fasst die Nachricht kurz zusammen. `supporting-text` ergänzt eine Erläuterung in normaler Schriftgröße. Der Slot `supporting-text` erlaubt auch Markup, etwa einen weiterführenden Link am Textende:

```html
<sf-alert status="warning" heading="E-Mail nicht zugestellt">
  <span slot="supporting-text">Prüfen Sie die Adresse. <a href="/help/mail">Zur Anleitung</a></span>
</sf-alert>
```

## Varianten

### Status

`status` • Standardwert `neutral` • [Attributreferenz](#attribute)

Wählen Sie `neutral`, `info`, `success`, `warning` oder `error` nach der Bedeutung des Hinweises. Der Status bestimmt auch das passende Symbol.

:::example {id="smart-components/alert/status" label="Status der Meldung"}
:::

### Darstellung

`appearance` • Standardwert `default` • [Attributreferenz](#attribute)

`default` hebt die Meldung mit Hintergrund und Rahmen hervor. `outlined` zeichnet nur den Rahmen, `flat` nur den Hintergrund, wenn der umgebende Container die Begrenzung vorgibt.

:::example {id="smart-components/alert/appearance" label="Darstellungsvarianten"}
:::

### Bestandteile

`icon`, `action-text`, `secondary-action-text` • [Attributreferenz](#attribute)

Erforderlich ist nur die Überschrift. Mit `icon` ersetzen Sie das Statussymbol, mit `icon="none"` blenden Sie es aus. `action-text` beschriftet die Hauptaktion, `secondary-action-text` eine zweite Aktion. Mit `closable` erscheint die Schließen-Schaltfläche.

:::example {id="smart-components/alert/composition" label="Bestandteile eines Hinweises"}
:::

### Aktionen in der Zeile oder unter dem Text

`actions-layout` • Standardwert `auto` • [Attributreferenz](#attribute)

Standardmäßig (`auto`) stehen Aktionsschaltflächen neben dem Text, solange Platz ist. Bei geringer Breite rücken sie darunter. Mit `actions-layout="under"` stehen sie immer unter dem Text, etwa bei einer langen Erläuterung mit zwei Aktionen. Der Abstand unter der letzten Schaltfläche entspricht dem Abstand über dem Statussymbol.

Im Meldungstext ist höchstens ein weiterführender Link vorgesehen, etwa zur Hilfe. Verwenden Sie für alle anderen Aktionen Schaltflächen.

:::example {id="smart-components/alert/actions-layout" label="Aktionen neben und unter dem Text"}
:::

## Verhalten

### Aktionen

`action` und `secondary-action` sind die technischen Kennungen der beiden Aktionen (Standard `action` bzw. `secondary`). Beim Aktivieren steigt das Ereignis `sf-alert-action` mit der Kennung in `event.detail.action` im DOM auf. Der Hinweis bleibt sichtbar. Die Anwendung führt die Aktion aus.

### Schließen

Die Schließen-Schaltfläche löst `sf-alert-close` mit `event.detail.reason` aus: `close` steht für die Schaltfläche, `api` für einen Aufruf aus dem Skript. Nach der Ausblendanimation wird das Element entfernt, bei reduzierter Bewegung sofort. Mit `preventDefault()` bleibt es geöffnet. Im Skript schließen Sie es mit `close()`.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

Der Handler von `onAction(handler)` erhält Aktionskennung, `detail` und Ereignis. Der Handler von `onClose(handler)` erhält `detail` und Ereignis.

:::example {id="smart-components/alert/actions" label="Aktion und Schließen" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### Per JavaScript erstellen

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'Speichern fehlgeschlagen',
  supportingText: 'Prüfen Sie die Verbindung und versuchen Sie es erneut.',
  role: 'alert',
});
form.prepend(alert);
```

## Barrierefreiheit

- Hinweise, die schon beim ersten Laden im Seiteninhalt stehen, benötigen keine Live-Rolle. Setzen Sie nach einer Aktion eingefügte Meldungen auf `role="status"`, dringende Fehler auf `role="alert"`, damit Screenreader sie ankündigen.
- Das Symbol ist dekorativ. Formulieren Sie in `heading` die Bedeutung des Hinweises in Worten.
- Aktions- und Schließen-Schaltflächen sind native Schaltflächen in der üblichen Tabulatorreihenfolge. Auf Seiten außerhalb der russischen Sprache lautet der Standardname der Schließen-Schaltfläche „Close alert“. Mit `close-label` geben Sie einen deutschen Namen an.
- War der Fokus beim Schließen innerhalb der Meldung, setzen Sie ihn an eine sinnvolle Stelle zurück, etwa an das betroffene Feld. Die Komponente verschiebt ihn nicht selbst.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `status` | Zeichenfolge | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Semantischer Status. Die älteren Werte `clear` und `danger` entsprechen `neutral` und `error`. |
| `appearance` | Zeichenfolge | `default` | `default`, `outlined`, `flat` | `default`: Rahmen und Statusfarbe im Hintergrund. `outlined`: nur Rahmen. `flat`: Statusfarbe ohne Rahmen mit Kartenschatten. |
| `icon` | Zeichenfolge | leer | — | Eigenes Symbol statt Statussymbol. `none` blendet es aus. |
| `heading` | Zeichenfolge | leer | — | Kurze Zusammenfassung. |
| `supporting-text` | Zeichenfolge | leer | — | Erläuternder Text. |
| `action-text` | Zeichenfolge | leer | — | Beschriftung der Hauptaktion. |
| `action` | Zeichenfolge | `action` | — | Technische Kennung der Hauptaktion. |
| `secondary-action-text` | Zeichenfolge | leer | — | Beschriftung der zweiten Aktion. |
| `secondary-action` | Zeichenfolge | `secondary` | — | Technische Kennung der zweiten Aktion. |
| `actions-layout` | Zeichenfolge | `auto` | `auto`, `under` | `auto` ordnet die Schaltflächen je nach Platz neben oder unter dem Text an. `under` setzt sie immer darunter. |
| `closable` | boolesch | nein | — | Zeigt die Schließen-Schaltfläche an. |
| `close-label` | Zeichenfolge | — | — | Zugänglicher Name der Schließen-Schaltfläche. |
| `aria-label` | Zeichenfolge | leer | — | — |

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
| `onAction(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-alert-action`. Er erhält Aktionskennung, Detailobjekt und Ereignis. Gibt das Element zurück. |
| `onClose(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-alert-close`. Er erhält Detailobjekt und Ereignis. Gibt das Element zurück. |
| `dismiss()` | Objekt | Löst `sf-alert-close` aus und entfernt die Meldung nach der Ausblendanimation, bei reduzierter Bewegung sofort. Gibt das Element zurück. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Zeitpunkt |
|:---|:---|:---|
| `sf-alert-action` | `{ action: string }` | Eine Schaltfläche mit `[data-action]` oder `[data-alert-action]` wurde aktiviert. Das Ereignis steigt auf, überschreitet die Shadow-DOM-Grenze (`composed: true`) und ist nicht abbrechbar. Die Meldung bleibt geöffnet. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | Die Schließen-Schaltfläche oder die Methoden `dismiss()` und `close()` fordern das Schließen an. Das Ereignis steigt auf und überschreitet die Shadow-DOM-Grenze (`composed: true`). Mit `event.preventDefault()` bleibt der Hinweis geöffnet. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-alert>`, Vertrag `smart.alert` in Version `1.5.5` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: in einem eigenen Szenario geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Beim Laden des Codes erscheint ein Blockplatzhalter. Der Server gibt `data-sf-skeleton="block"` aus. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Statusmeldung lesbar. Die Komponente vergibt den Namen. Tastatur: Tabulator. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert` |

## Siehe auch

- [Klassenbasierte Hinweise](/de/components/feedback/alerts/) für statisches Markup.
- [Kurzmeldungen](/de/smart/feedback/toast/) für vorübergehende Meldungen.
- Rezepte: [Auswahlkarten](/de/recipes/find/choice-cards/), [Dialog mit Formular](/de/recipes/edit/dialog-form/), [Farben und Farbschema](/de/recipes/edit/brand-theme/), [Speichern und Formularfehler](/de/recipes/edit/save-and-errors/), [Status einer Bestellung oder Anfrage](/de/recipes/progress/order-status/).
