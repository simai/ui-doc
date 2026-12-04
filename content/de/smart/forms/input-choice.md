---
title: "Kartenauswahl"
description: "Wählt in einem Formular eine oder mehrere Karten mit Titel, Erläuterung, Symbol oder Markierung."
---

# Kartenauswahl

:badge[sf-input-choice]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

Bei der Kartenauswahl sind alle Optionen sofort sichtbar. Jede Karte hat einen Titel und eine Erläuterung, bei Bedarf auch Preis und Laufzeit, Bild oder kurze Markierung. Das eignet sich für wenige Optionen, die eine Erklärung brauchen, etwa Versand, Zahlung, Tarife, Module oder Website-Vorlagen. Auf kleinen Bildschirmen stehen die Karten untereinander.

Bei vielen Optionen oder wenn eine Erklärung überflüssig ist, verwenden Sie [Optionsfelder](/de/smart/forms/radio/), [Kontrollkästchen](/de/smart/forms/checkbox/) oder [Dropdown-Liste](/de/smart/navigation/dropdown/).

## Beispiel

:::example {id="smart-components/input-choice/overview" label="Lieferung" preview=sandbox}
:::

## Markup

Übergeben Sie die Optionen an `items`: als Eigenschaft, JSON-Block `<script type="application/json" data-sf-settings>` innerhalb des Tags oder JSON im Attribut.

```html
<sf-input-choice layout="list" label="Lieferung" name="delivery" value="pickup">
  <script type="application/json" data-sf-settings>{"items": [
    {"value": "courier", "label": "Als Kurrier", "caption": "Wir bringen sie in ein geeignetes Intervall.", "price": "350 ₽", "term": "2–3 Tag"},
    {"value": "pickup", "label": "Ausgabepunkt", "caption": "Mehr 2 000 Punkte im Land", "price": "150 ₽", "term": "1–2 Tag", "badge": "Vorteilhaft"}
  ]}</script>
</sf-input-choice>
```

Das Optionsfeld:

| Feld | | Wert |
|:---|:---|:---|
| `value` | unbedingt | Die Variante mit der Bedeutung oder der Wiedergabe wird verpasst. |
| `label` | | Name auf der Karte; kann `title`. ohne ihn - Bedeutung. |
| `caption` | | Eine Erklärung unter dem Namen. |
| `price` | | Preis: in den Zeilen - eine Stücke am Ende der Namen-Serie, in den Platten - unten der Karte hinter der Linie. |
| `term` | | Frist oder Zeit unter dem Preis: „2–3 Tage“, „in einem Monat“. |
| `image` | | Die Adresse des Bildes zur Aufstellung `picture`. |
| `icon` | | Ein Zeichen vor dem Namen. |
| `badge` | | Ein kurzer Zeichen neben dem Titel: „Neu“, „Neu“. |
| `disabled` | | Diese Karte ist nicht zu wählen. |

`label` ist die sichtbare Beschriftung oberhalb der Karten und der zugängliche Gruppenname. `hint` ist die Zeile darunter.

## Varianten

### Layout

`layout` • Standardwert: `tile` • [Referenz](#attribute)

Die gesamte Karte wird gedrückt und die Auswahl ist eine echte Radio-Button oder Flagge auf der Namenlinie.

** Kosten** (`list`) - für Lieferung und Zahlung: Optionen in einem Rahmen über eine Linie, Markierung am Anfang der Linie, Preis und Zeitraum mit der Spalte am Ende. `columns` hier nicht gültig.

:::example {id="smart-components/input-choice/layout-list" label="Zeilen: Zahlung" preview=sandbox}
:::

**Platz** (`tile`) - für Tarife und Module: Markierung im rechten oberen Kugel, Name, Erklärung und Preis von einem linken Rand, Preis nach unten hinter der Linie.

:::example {id="smart-components/input-choice/layout-tile" label="Kacheln: Tarif" preview=sandbox}
:::

**Flatten mit einem Bild** (`picture`) - für Vorlagen und Design: ein Bild bis zur Seite des Kartens, Beschriftung unter ihm, Zeichen am Ende der Signatur. In dem Feld bereits 30rem (auf dem Telefon) wird jede Platte eine Linie mit dem Bild am Anfang.

:::example {id="smart-components/input-choice/layout-picture" label="Bildkacheln: Websitevorlage" preview=sandbox}
:::

### Einzel- oder Mehrfachauswahl

`multiple` • Standardmäßig ausgeschaltet • [Referenz](#attribute)

Ohne `multiple` wählt sich eine Option: die Karten funktionieren wie Radioknoppen. Mit `multiple` - mehrere: auf jeder Karte Flagge. Die gewählte Karte wird mit einer gefüllten Marke und einem Rahmen der Hauptfarbe auf der leichten Füllung markiert: zwei Zeichen, nicht nur Farbe.

:::example {id="smart-components/input-choice/multiple" label="Mehrfachauswahl: Module" preview=sandbox}
:::

### Symbol am Titel

`icon` bei der Variante • [Referenz](#attribute)

Ein Symbol hilft, eine Option auf den ersten Blick zu erkennen, wenn die Optionen keinen Preis und keine Bilder haben: Typ der Website, Abschnitt, Eingangsmöglichkeit.

:::example {id="smart-components/input-choice/icons" label="Symbole: Typ der Website" preview=sandbox}
:::

### Raster

`columns` • Standardwert: `auto` • [Referenz](#attribute)

`auto` füllt die Breite mit den Karten nicht mehr `--sf-choice-min-inline-size` (15rem). Die Zahl von `1` bis `4` ist die größte Kolonne; wenn die Karte schon diese Breite erreicht, der Kolonne weniger.

:::example {id="smart-components/input-choice/columns" label="Raster auto, 2 und 1" preview=sandbox}
:::

## Zustände

### Fehler und deaktivierter Zustand

`invalid`, `error-message`, `disabled` • [Referenz](#attribute)

`invalid` - die Entscheidung der Seite, dass das Feld falsch gefüllt ist: nicht ausgewählte Karten erhalten den Rahmen der Farbe des Fehleres, und unter ihnen statt `hint` steht `error-message`. `disabled` schließt alle Karten aus: sie können nicht ausgewählt werden, und die Wert geht nicht mit der Form. `disabled` bei der Option schließt nur seine Karte - es wird im Beispiel oben sichtbar.

:::example {id="smart-components/input-choice/states" label="Fehler und deaktiviertes Feld" preview=sandbox}
:::

## Verhalten

### Formularwert

`name`, `value`, `required` • [Referenz](#attribute)

`value` - die Bedeutung der gewählten Variante; bei `multiple` - die Bedeutung durch die Schaltfläche in der Reihenfolge der Varianten: `local,s3`. Attribut `value` - das, was die Form zurückkehrt. mit der Form geht das Feld `name` mit der gewählten Bedeutung, bei `multiple` - das Feld für jede Bedeutung. wenn nichts ausgewählt ist, das Feld nicht wegläuft und von `required` wird die Form nicht weggeführt.

Aus dem Code `value` nimmt eine Zeile oder eine Liste: `field.value = ['local', 's3']`. Das Eigentum `selected` gibt die gewählten Werte der Liste.

In diesem Beispiel verschicken Sie das Formular ohne den Typ auszuwählen, dann wählen Sie den Typ aus und senden Sie es wieder; das Register zeigt, dass das Formular weg ist.

:::example {id="smart-components/input-choice/form" label="Zwei Felder" preview=sandbox log_console=true log_open=false}
:::

### Ereignisse

Bei der Auswahl oder Abwahl folgen `input` und `change`, je einmal pro Klick. In `detail` stehen `value` (neuer Wert), `values` (Werteliste), `item` (betätigte Option) und `checked` (aktuell ausgewählt). `value` per Code, Zurücksetzen und Wiederherstellen des Formulars lösen keine Ereignisse aus.

:::example {id="smart-components/input-choice/events" label="Ereignisse" preview=sandbox log_console=true log_open=false}
:::

```js
const field = document.querySelector('sf-input-choice');
field.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
```

## Barrierefreiheit

- Innerhalb sind die üblichen Radionknappen und Browser-Flaggen, so dass die Tastatur üblich ist.
- Eine Option: `Tab` führt auf die gewählte Karte, und wenn sie nicht ist - auf die erste; die Schildkröten gehen zu der Nachbarkarte und wählen sie, von Ende - zum Anfang.
- Einige Varianten: `Tab` geht auf jeder Karte durch, `Leerzeichen` schaltet sie ein und ausschaltet sie.
- Die Gruppe ist `label` oder `aria-label` des Elements genannt und mit einem Hinweis oder einem Fehler beschrieben.
- Der Fokusring schaltet die Karte mit der Tastatur um; eine Mausdruck macht sie nicht.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `searchable` | Ja/Nein | nein | — | `appearance="list"`: Suche über Optionen. Ohne einen Lieferanten sucht er unter den verfügbaren Optionen nach Namen und Beschreibung ohne Rechnung zu registern und Diakritik; mit dem Lieferanten - fragt er ihn mit Anfrage. Die `input` und `change` der Suchfelder sind in den Innenräumen. Mit der Suche oder dem Anbieter stehen die für die Öffnung der Liste ausgewählten Optionen zuerst; was sie bei der Öffnenliste wählen, bewegt nichts. |
| `option-look` | Zeichenfolge | leer | `badge`, `dot` | Wie die Farbe der Variante festgelegt wird: `badge` - das Name selbst mit dem Tonzeichen dieser Farbe, wie in der Zelle der Tabelle; `dot` - ein Farbkreis vor dem Namen. Ohne Bedeutung wird die vorherige Option Schlüssel (`scheme` - Zeichen, `swatch` - Kreis), sonst Zeichen - so die Farbe der Option Zeichnen alle Modelle und Orte: die Abfallliste, Button, Liste der Flaggen, Darstellung, Zell. |
| `control-position` | Zeichenfolge | `start` | `start`, `end` | Wo steht die Flagge oder Radio-Taste der Linie bei `appearance="list"`: `start` - vor dem Namen, wie er gedacht ist; `end` - am Ende der Linie, eine Linie in der gesamten Breite der Liste (Filterfenster für einen Feld). |
| `panel` | Ja/Nein | nein | — | `appearance="list"` als Inhalt des Abfallspaneels (Filterfenster nach dem Feld): Suche - Panel hat einen Schlag, wie in der offenen Liste `sf-dropdown`, - eine Stufe mit einem Abstieg des Panels von oben und unten (48, auf dem Telefon 44) in die gesamte Breite der Liste mit einer dünnen Linie; seine Zeichen steht über den Bildern von Linien oder, bei Linien ohne Bild, an ihrem Ende, sein Text - über den Namen; Linien stehen mit einem Abstieg des Panels, ihre Bild - auf der Entfernung der Linien von Namen. Während die Suche in der Liste mit mehreren Optionen gesammelt wird, wählt die erste Linie „Sie finden (N)“: Sie wählt N gefunden und nicht ausgewählt. |
| `multiple` | Ja/Nein | nein | — | Es gibt verschiedene Möglichkeiten: Karten funktionieren wie Flaggen, ohne Attribut, eine Variante, Karten funktionieren wie Funkknopfen. |
| `appearance` | Zeichenfolge | `cards` | `cards`, `list` | `cards` - Varianten von Karten in den Abschnellen `tile`, `list` oder `picture` (C28). `list` (C165 (1)) - eine fertige Gruppe von Flaggen oder Schaltflächen: Beschriftung mit dem Titel (Text `1`, mittlere Fülle) mit ihren „*“ und „?“, ein Hinweis unter ihm, jede Variante - eine Klasse Flagge oder Schaltfläche (wie sie geführt werden sf-checkbox und sf-radio: 40 in der Größe `1`, 60 mit Erklärung; Zweck der Druck - nur Element und seine Worte), Fehler unter der letzten Reihe mit einem Fehlerzeichen; Ikon, Zeichen, Preis, Zeit und Bild der Variante nicht geführt. Bedeutung, Form, Tasten und Ereignisse in beiden Arten sind die gleichen. |
| `layout` | Zeichenfolge | `tile` | `tile`, `list`, `picture` | Wie die Karten stehen (Lösung des Besitzers C28). tile - Karten im Netz: das Element der Auswahl am Ende der Zeile Name, Name, Beschreibung und Preis auf einem linken Rand, der Preis nach unten nach dem Teiler (Tarif, Module). list - ein Rahmen aus den Zeilen, die von den Linien geteilt sind: das Element der Auswahl am Anfang, Preis und Zeit - eine Stücke am Ende der Zeile der Name (Zuliefer, Zahlung); Columns hier nicht funktioniert. picture - Platten mit dem Bild bis zu den Rand, Beschriftung unter ihm, das Element der Auswahl am Ende der Zeile der Beschriftung; im Feld bereits 30rem (Telefon) jede Platte wird eine Zeile mit dem Bild am Anfang. |
| `flow` | Zeichenfolge | `auto` | `auto`, `row`, `column` | Wie die Zeilen der Art `list` (C165 (3)); nur bei `list` gelesen, `layout` bleibt bei Karten. `auto` - eine Reihe bis zu drei kurzen Varianten (Name nicht länger als 20 Zeichen, ohne Erklärung), sonst mit einer Stütze; `row` - in der Nähe, über `--sf-space-1`, mit einem Transfer, wo sie nicht platziert werden, und mit einer Stütze im Feld bereits 24rem (Gehalt G2: Telefon, und die Hälfte der Formstücke bleibt eine Reihe); `column` - unter dem anderen. |
| `columns` | Zeichenfolge | `auto` | `auto`, `1`, `2`, `3`, `4` | Tile und picture-Netzwerk: Auto füllt die Breite mit Karten nicht mehr -sf-choice-min-inline-size (15rem); die Zahl ist die größte Anzahl der Stücke, weniger dort, wo die Karte bereits geworden wäre, so dass sie auf dem Telefon unter dem anderen stehen. |
| `label` | Zeichenfolge | leer | — | Beschriftung über den Karten und zugänglicher Gruppenname. Ohne sichtbare Beschriftung übernimmt die Gruppe `aria-label` des Elements. |
| `hint` | Zeichenfolge | leer | — | Die Zeile unter den Karten; beschreibt die Gruppe. |
| `help` | Zeichenfolge | leer | — | Hilfe hinter „?“ (sf-help-mark, Darstellung C133) neben der Beschriftung (C153 (8), C165 (1)). Größe `1/3`, `--sf-space-1/4` nach der Beschriftung in derselben Zeile, damit sich ihre Höhe nicht ändert. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“, `lang` Runtime `help`). Ohne Angabe erscheint kein Symbol. |
| `name` | Zeichenfolge | leer | — | Name des Feldes Form: mit der Form geht die gewählte Bedeutung, bei `multiple` - nach dem Feld für jede Bedeutung. |
| `required` | Ja/Nein | nein | — | Das Formular wird nicht verschickt, bis nichts ausgewählt wurde (value-missing). |
| `disabled` | Ja/Nein | nein | — | Keine Karte kann man wählen oder auf sie einen Fokus setzen, der Wert verschwindet nicht mit der Form; so wirkt das ausgeschaltete `fieldset`. `disabled` bei der Variante ausschaltet nur seine Karte. |
| `invalid` | Ja/Nein | nein | — | Die Seite beschloss, dass das Feld falsch gefüllt ist: Unerwählte Karten erhalten den Rahmen der Farbe des Fehleres, unter ihnen - `error-message`. |
| `error-message` | Zeichenfolge | leer | — | Es wird statt des Hinweises angezeigt, während das Feld mit dem Fehler ist. |
| `value` | Zeichenfolge | leer | — | Die Bedeutung der ausgewählten Variante; bei `multiple` - die Bedeutung durch den Schlüssel in der Reihenfolge der Varianten, leer - wenn nichts ausgewählt wird. Attribut `value` - das, was die Formularabgabe zurückkehrt; die Aufzeichnung aus dem Code (Strack oder Liste) von Ereignissen gibt nicht. Eigenschaft `selected` gibt Werte an die Liste. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `items` | Liste | `[]` | beispielsweise `[{"value":"courier","label":"Als Kurrier","caption":"Wir bringen sie in ein geeignetes Intervall.","price":"350 ₽","term":"2–3 Tag"},{"value":"pickup","label":"Ausgabepunkt","caption":"Mehr 2 000 Punkte im Land","price":"150 ₽","term":"1–2 Tag","badge":"Vorteilhaft"}]` | Optionen [{value, label, caption?, icon?, badge?, price?, term?, image?, disabled?}]. Jede Karte hat einen Titel (label oder title, das ursprüngliche text aus sf-dropdown wird bis 2027-01-01 gelesen und in SF.deprecations gekennzeichnet), eine Beschreibung (caption), ein Symbol und ein kurzes Badge (sf-badge) am Titel. Preis und Laufzeit erscheinen bei list am Zeilenende, bei tile und picture unter dem Trenner am Kartenende. picture zeigt das Bild oberhalb der Beschriftung bis zum Kartenrand. Setzbar als Eigenschaft, JSON-Insel oder Attribut mit JSON. Optionen ohne value oder mit Duplikaten werden übersprungen. Alle Ansichten unterstützen avatar (Adresse oder {image, text}, Bild vor dem Titel, sf-avatar in der Zeile), icon (vor dem Titel) und color (Symbolfarbschema, Palettenfarbe oder Hex-Farbe, gerendert nach option-look). Die früheren Namen swatch (Kreis) und scheme (Symbol) mit eigenem Erscheinungsbild funktionieren bis 2027-01-01. |
| `provider` | Objekt | `null` | — | `appearance="list"`: Die Optionen kommen von der Anwendung mit Teilen: die asynchrone Funktion `(query, {cursor, limit, signal})`, die `{items, nextCursor?}` entspricht, als Lieferant `sf-input-lookup`. Die erste Portion wird gebeten, wenn die Funktion eingestellt wurde, wieder - nach der Suche (über 200 ms nach dem letzten Tastatur) und von `nextCursor`, wenn die Liste bis zum Ende geschaltet wurde; "Siehe noch" bleibt die letzte Linie für das Tastatur. Eine abgeleitete Fehler oder eine abgeleitete Versprechung ist eine Fehlerlinie mit „Erneut“. Der vorherige Antrag wird durch `signal` unterbrochen und die Antwort auf ein älteres Antrag wird abgelehnt. Die verfügbaren Optionen (`items`) stehen als erste, so dass die ausgewählte Option, zu der die Portionen noch nicht erreicht wurden, ihre Linie beibehält. Nur die Eigenschaft. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Keine öffentlichen Methoden.

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `input` | `{ value: string, values: array, item: object, checked: boolean }` | Der Mensch hat eine Variante ausgewählt oder bei `multiple` die Flagge entfernt. Er kommt vor `change` mit den gleichen Daten; die Ereignisse der inneren Felder kommen nicht nach außen. |
| `change` | `{ value: string, values: array, item: object, checked: boolean }` | Der Mensch hat die Bedeutung geändert, nach einem Ereignis auf den Druck: in `detail.value` - neue Bedeutung, `detail.values` - ausgewählte Werte, `detail.item` - gedruckte Version, `detail.checked` - ob er jetzt gewählt. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-choice>`, Vertrag `smart.input-choice` Version `1.12.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Es liegen keine Vorlagen vor. Weitere Informationen – [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Es wird als eine Gruppe von Schaltflächen gelesen; Sie benötigen einen Beschriftung oder `aria-label`; aus der Tastatur: eine Option: `Tab` führt auf die gewählte Karte (oder die erste), die Schildkröten gehen zu der Nachbarkarte und wählen sie, vom Ende - zum Anfang; mehrere Optionen: `Tab` geht über jede Karte, `Leerzeichen` enthält und ausschließt sie. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-choice` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-choice` |

## Siehe auch

- [Optionsfelder](/de/smart/forms/radio/) - Ein einziges Option aus einer kurzen Liste ohne Erklärungen.
- [Kontrollkästchen](/de/smart/forms/checkbox/) - eine Einstellung „Ja oder Nein“.
- Rezepte: [„Kartenwahl“](/de/recipes/find/choice-cards/), [Die Auftragsabwicklung](/de/recipes/edit/checkout/)
