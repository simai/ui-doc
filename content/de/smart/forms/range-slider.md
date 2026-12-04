---
title: "Bereichsschieberegler"
description: "Wählt einen Wert oder zwei Bereichsgrenzen, indem ein Griff auf einer Skala verschoben wird."
---

# Bereichsschieberegler

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Der Bereichsschieberegler hat einen oder zwei Griffe für ungefähre Werte, etwa Preis, Lautstärke oder Entfernung. Wenn ein genauer Wert wichtig ist, ergänzen Sie ihn um ein [Eingabefeld](/de/smart/forms/inputs/).

Die Klassenvariante beschreibt [Bereichsschieberegler](/de/components/forms/range-slider/). `<sf-slider-range>` erzeugt daraus das Markup für seine Attribute.

## Beispiel

:::example {id="smart-components/range-slider/overview" label="Ergebnis" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Der Schieberegler braucht einen zugänglichen Namen und einen Wert:

```html
<sf-slider-range aria-label="Lautstärke" value="30"></sf-slider-range>
```

`aria-label` oder `aria-labelledby` an `<sf-slider-range>` wird an den Griff weitergegeben. `min` und `max` geben die Grenzen an, standardmäßig 0 und 100. `value` ist der aktuelle Wert. Bei zwei Griffen trennen Sie die Zahlen durch ein Komma. Werte außerhalb der Grenzen werden auf die nächste Grenze gesetzt.

## Varianten

### Ein Wert oder ein Bereich

`value`, `multiple`, `margin` • [Referenz](#attribute)

Zwei Zahlen in `value` oder das Attribut `multiple` ergeben zwei Griffe für die Unter- und Obergrenze. `margin` legt den Mindestabstand zwischen ihnen fest. Jeder Griff hat einen zugänglichen Namen: `lower-label` und `upper-label`.

:::example {id="smart-components/range-slider/handles" label="Ein oder zwei Griffe"}
:::

### Name und Wert

`label`, `value-display`, `prefix-text`, `suffix` • [Referenz](#attribute)

`label` ist die sichtbare Beschriftung über dem Schieberegler und benennt seine Griffe. `value-display` bestimmt die Wertanzeige: `none` (Standard) blendet sie aus, spricht den Wert aber über die Griffe an. `text` zeigt die Zahl am Ende der Beschriftungszeile. `tooltip` zeigt sie als Hinweis über dem Griff beim Ziehen oder bei Tastaturfokus. `prefix-text` und `suffix` ergänzen Einheiten.

:::example {id="smart-components/range-slider/labels" label="Name und Wert"}
:::

### Feld „von – bis“

`field` • [Referenz](#attribute)

`field` stellt am Ende der Straße einen Feld: „5 000 - 20 000 ₽“ für zwei Runden oder eine Zahl für eine. Feld Höhe des Feldes ist die gleiche Stufe, so dass der Schall in einer Reihe mit anderen Feldern der Form steht. Die Nummer, die im Feld erfasst, nach `Enter` oder den Weg aus dem Feld bewegt die Hand und die Übersetzung schreibt die Zahl.

:::example {id="smart-components/range-slider/field" label="Feld „von – bis»"}
:::

### Teilstriche und Skalenbeschriftung

`ticks`, `scale`, `marks` • [Referenz](#attribute)

`ticks` stellt einen Punkt auf der Strecke auf jedem Schritt, wenn die Schritte nicht mehr als zwanzig sind. `scale` unterschreibt unter der Strecke zwei Ende der Schadenskala. `marks` unterschreibt die gewählten Werte: `"1:Schlecht.,3:- Das ist normal .,5:Das ist gut."`.

:::example {id="smart-components/range-slider/ticks" label="Teilstriche und Beschriftung"}
:::

### Füllung der Skala

`connect` • [Referenz](#attribute)

`connect` bestimmt die Füllung bei einem Griff. Standard `lower` füllt vom Minimum bis zum Griff. `upper` füllt vom Griff bis zum Maximum, etwa für einen Mindestwert. Bei zwei Griffen wird die Strecke dazwischen gefüllt. `connect="false"` entfernt die Füllung.

:::example {id="smart-components/range-slider/connect" label="Füllung der Skala"}
:::

### Schrittweite und Genauigkeit

`step`, `page-step`, `precision` • [Referenz](#attribute)

`step` - Schritt; ohne ihn ändert sich die Bedeutung kontinuierlich. `page-step` - wie viel die Handschuhe `PageUp` und `PageDown` bewegt, nach dem Standard zehn Schritte. `precision` - wie viele Zeichen nach dem Schnitt zeigen; ohne ihn die Genauigkeit wird von `step`. Tausende zerbrochen mit einem Spur, wie in der Sprache der Seite angenommen: "20 000".

:::example {id="smart-components/range-slider/step" label="Schrittweite und Genauigkeit"}
:::

## Zustände

### Nicht verfügbar

`disabled` • [Referenz](#attribute)

`disabled` schaltet den Slide aus; aus dem Code macht `setDisabled()` das gleiche.

:::example {id="smart-components/range-slider/state-disabled" label="Nicht verfügbar"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

Bei `readonly` bleibt der Wert sichtbar und unveränderbar. Die helle Umrandung entspricht einem schreibgeschützten Feld, Griff und Füllung sind grau. Die Griffe bleiben in der `Tab`-Reihenfolge und nennen den Wert.

:::example {id="smart-components/range-slider/readonly" label="Schreibgeschützt"}
:::

## Verhalten

### Wert und Ereignis

Beim Loslassen, Klicken auf die Skala oder Bewegen des Griffs per Tastatur löst das Element das aufsteigende Ereignis `change` aus. Sein `event.detail`:

| Feld | Inhalt |
|:---|:---|
| `value` | Zahl; bei zwei Mahlzeiten - eine Masse von zwei Zahlen |
| `values` | Alle Stichwerten |
| `handleCount` | Anzahl der Stichhalter: 1 oder 2 |
| `handle` | Die Nummer des Stiftes, den man bewegt, von null aus. |

Der von dem Code eingegebene Wert wird nicht als ein Ereignis von `change` betrachtet. Während des Überziehens ändert sich der Wert kontinuierlich; `onUpdateValue(handler)` ruft den Verarbeiter bei jedem Schritt mit dem aktuellen Wert mit dem ersten Argument an.

:::example {id="smart-components/range-slider/range" label="Preisbereich"}
:::

### Wert per Code und im Formular

`value` liefert den aktuellen Wert als Zeichenfolge, bei zwei Griffen durch ein Komma getrennt. Zuweisung oder `setValue()` akzeptieren eine Zeichenfolge, Zahl oder ein Array. `value` folgt den Griffen.

Mit `name` senden die Slider eine Bedeutung zusammen mit der Form: eine Zahl, und bei zwei Handschriften - zwei Aufzeichnungen unter einem Namen (`price=5000&price=20000`).

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### Tastaturbedienung

Die Schüsse bewegen die Handschuhe Schritt für Schritt, `PageUp` und `PageDown` - auf `page-step`, `Home` und `End` - zu den extremen Werte, die sie verfügbar sind. `keyboard="false"` deaktiviert die Steuerung von der Tastatur - lassen Sie es aktiv, wenn die Werte keine andere Eingabe-Methode hat.

## Barrierefreiheit

- Geben Sie einen Namen: die sichtbare `label` oder `aria-label` auf `<sf-slider-range>` wird auf den Handschirm. Die beiden Handschirms benötigen separate Namen in `lower-label` und `upper-label`.
- Jede Handschrift ist eine separate Stoppung von `Tab` mit der Rolle von `slider`; sie berichtet die aktuelle Wert von `prefix-text` und `suffix` und die zulässigen Grenzen unter Berücksichtigung der zweiten Handschrift.
- Die Schüsse bewegen die Handschuhe Schritt für Schritt, `Home` und `End` - zu den extremen Werte, die sie verfügbar sind. `keyboard="false"` deaktiviert die Steuerung von der Tastatur - lassen Sie es aktiv, wenn die Werte keine andere Eingabe-Methode hat.
- Wenn man rechts schreibt, ist das Linke zumindest rechts.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `min` | Zahl | `0` | — | — |
| `max` | Zahl | `100` | — | — |
| `start` | Zeichenfolge | leer | — | — |
| `multiple` | Ja/Nein | nein | — | — |
| `step` | Zahl | — | — | — |
| `page-step` | Zahl | — | — | Wie viel bewegt PageUp, PageDown und Shift mit der Schild; leer - zehn Schritte wie bei sf-input-quantity. |
| `ticks` | Ja/Nein | nein | — | Der Punkt auf der Strecke auf jedem Schritt, wenn die Schritte nicht mehr als zwanzig sind; durch die Farbe des Plots gekürzt. |
| `scale` | Ja/Nein | nein | — | Schreibt zwei Enden (min und max) unter der Strecke, auf der Sprache und den Ziffern des Schleiffens. |
| `marks` | Zeichenfolge | leer | — | Beschriftungen unter der Skala, als kommagetrennte Folge „Wert:Text“, etwa „1:schlecht,3:mittel,5:sehr gut“. Ohne Text wird die Zahl angezeigt. Ersetzt die Beschriftungen der beiden Endpunkte. |
| `field` | Ja/Nein | nein | — | Feld „von – bis“ (C80, C202, C261): von 26rem der eigenen Breite des Polzugs – ein Feld „5 000 – 20 000 ₽“ (oder eine Zahl) am Ende der Straße; bereits zwei Felder „von ...“ „bis ...“ unter der Straße auf die ganze Breite, in jedem wird die ganze Zahl gepostet, und wo zwei nicht in einer Linie gepostet, die zweite wird unter die erste (C261) übertragen; die Einheit – in der Nennung („Preis, ₽“). Die Höhe des Feldes ist die Stufe; die Zahl eingegeben (mit oder ohne eine Einheit) und Enter oder die Abfahrt des Feldes bewegt die Handschirm, die Übersetzung schreibt die Zahl. Das bedeutet am Ende der Titellinie. |
| `margin` | Zeichenfolge | leer | — | — |
| `connect` | Zeichenfolge | leer | — | — |
| `keyboard` | Ja/Nein | ja | — | — |
| `label` | Zeichenfolge | leer | — | Sichtbare Beschriftung über dem Schieberegler. Sie benennt die Griffe, sofern aria-label, aria-labelledby oder lower-label/upper-label fehlen. Bis 2027-01-01 gelten hier none, text und tooltip weiterhin als Wert von value-display. |
| `hint` | Zeichenfolge | leer | — | Die Strecke der Hilfe unter dem Feld, wie `hint` bei sf-input (C153): die Farbe des Wortes, mit einem Grad unter dem Wert; jede Handschrift und jedes Feld „von - bis“ wird von ihm beschrieben (`aria-describedby`). |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext wie `help` bei sf-input (C153 (8)). Sie entspricht der Textstufe der Beschriftung, eine Stufe unterhalb des Werts, und verändert die Zeilenhöhe nicht. Das Symbol ist kein Teil der zugänglichen Griffnamen. |
| `value-display` | Zeichenfolge | `none` | `none`, `text`, `tooltip` | Wie der Wert angezeigt wird: Nichts (jede Stift nennt ihn gleichermaßen), mit einem Text am Ende der Zeile mit einem Namen oder in einer Wolke über dem Stift, solange er gezogen wird oder er im Fokus ist mit der Tastatur. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Größe wie bei allen Feldern der Form: Schalllinie - die Höhe des Elements (32 / 40 / 48, auf dem Telefon 28 / 36 / 44), Handschuh 20 / 24 / 28. |
| `prefix-text` | Zeichenfolge | leer | — | — |
| `suffix` | Zeichenfolge | leer | — | — |
| `lower-label` | Zeichenfolge | leer | — | — |
| `upper-label` | Zeichenfolge | leer | — | — |
| `precision` | Ganzzahl | — | von 0; bis 20 | Anzahl der Nachkommastellen bei Anzeige und Eingabe. Ohne Angabe aus `step` (0.5 hat eine Stelle), wie bei sf-input-quantity. Es werden mindestens so viele Stellen wie bei der Schrittweite angezeigt, damit keine abweichenden Werte durch Rundung entstehen. Der bisherige Name `decimals` funktioniert bis 2027-01-01. |
| `grouping` | Ja/Nein | ja | — | Tausende so zerbrechen, wie es in der Sprache der Seite („20 000“); `grouping="false"` schreibt die Zahlen im Verlauf - für das Jahr oder den Code. |
| `locale` | Zeichenfolge | leer | — | Die Sprache, in der die Bedeutung geschrieben ist; nicht angegeben - die Sprache der Seite (`lang`), daher läßt die russische Seite "2,5 kg". |
| `tooltip-position` | Zeichenfolge | leer | — | Wo die Wertwolke steht, während der Stift gezogen wird: top (Standard) oder bottom. |
| `label-position` | Zeichenfolge | leer | — | — |
| `disabled` | Ja/Nein | nein | — | — |
| `readonly` | Ja/Nein | nein | — | Es wird angezeigt und verändert sich nicht: ein helles Feldrahmen nur für das Lesen auf der Höhe des Feldes, neutrale Stift und ein Füllschrauber; die Stift bleiben im Fokus, tragen aria-readonly und nennen den Wert, Tasten und Anzeiger ändern nichts. Der Wert geht trotzdem mit der Form. |
| `name` | Zeichenfolge | leer | — | Name, unter dem die Bedeutung in Form gesendet wird: die Zahl der Handschuhe und mit zwei Handschuhe - zwei Aufzeichnungen unter einem Namen (price = 5000 & price = 20000). |
| `value` | Zeichenfolge | leer | — | — |
| `aria-label` | Zeichenfolge | leer | — | — |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `getSliderRoot()` | Objekt oder leer | Gibt die innere Wurzel des Sliders (.sf-range-slider) oder null bis zur Abzugsposition zurück. |
| `getValue()` | Zahl oder Liste oder leer | Gibt den aktuellen Wert des Sliders zurück: Zahl bei einer Hand, Masse aus zwei Zahlen bei zwei; null bis zum Erstellen des Sliders. |
| `setValue(nextValue: number\|string\|array)` | Objekt | Der Wert wird aus dem Code (Zahl, Zeile durch die Zeile oder den Massiv) festgelegt. Die Zahl der Stöcke folgt dem Wert, wenn das Multiple nicht eindeutig angegeben ist; der mit Range, Step und Margin zulässige Wert wird in der Attribut value dargestellt. |
| `setDisabled(nextValue?: boolean)` | Objekt | Das Disabled-Attribut wird eingestellt oder entfernt und neu gestaltet. |
| `setState(nextState: object)` | Objekt | Es verwendet Schlüssel: value - über setValue, multiple offensichtlich die Anzahl der Handschuhe, disabled - über setDisabled; jede andere Schlüssel wird als Attribut in kebab-case (false, null, undefined oder leere Wert entfernt es, true stellt leere). |
| `onUpdateValue(handler: function, options?: object\|boolean)` | Objekt | Hinzufügt ein Verarbeiter sf-range-slider-update; ein Verarbeiter wird mit (value, detail, event) angerufen. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | Objekt | Das gleiche wie bei UpdateValue. |
| `onChange(handler: function, options?: object)` | — | Die Change-Wert wird unterschrieben – die eingetragenen Werte sind handler (Value, Detail, Event). |
| `onSliderChange(handler: function, options?: object\|boolean)` | Objekt | OnChange: Signatur für Change ist ein kanonisches Name. |
| `onSet(handler: function, options?: object\|boolean)` | Objekt | Hinzufügt ein Verarbeiter sf-range-slider-set; ein Verarbeiter wird mit (value, detail, event) angerufen. |
| `onSliderSet(handler: function, options?: object\|boolean)` | Objekt | Das gleiche wie onSet. |
| `onStart(handler: function, options?: object\|boolean)` | Objekt | Hinzufügt ein Verarbeiter sf-range-slider-start; ein Verarbeiter wird mit (value, detail, event) angerufen. |
| `onSliderStart(handler: function, options?: object\|boolean)` | Objekt | Das gleiche wie bei OnStart. |
| `onEnd(handler: function, options?: object\|boolean)` | Objekt | Hinzufügt ein Verarbeiter sf-range-slider-end; ein Verarbeiter wird mit (value, detail, event) angerufen. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | Objekt | Das ist das gleiche wie onEnd. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | Nach Loslassen, Klick oder Tastendruck wurde ein Wert ausgewählt. `detail` enthält `values`, `value`, `handleCount` und `handle`. Änderungen per Code lösen kein Ereignis aus. Verwenden Sie dieses Ereignis für die Auswertung der Auswahl. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-slider-range>`, Vertrag `smart.slider-range` Version `1.8.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Liest sich wie ein Schleier; eine Beschriftung oder `aria-label` benötigt wird; mit der Tastatur: `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider-range` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider-range` |

## Siehe auch

- [Menge](/de/smart/forms/quantity/) ist die genaue Zahl mit den Knoten „−“ und „+“.
- [Textfeld](/de/smart/forms/inputs/) - Einführung eines genauen Zahlen neben der Skala.
- [Der Bandbreiten-Slider in den Klassen](/de/components/forms/range-slider/) – Der gleiche Folien-Slider in der statischen Darstellung.
