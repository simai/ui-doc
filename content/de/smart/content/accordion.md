---
title: "Akkordeon"
description: "Erzeugt aus Daten oder Markup aufklappbare Abschnitte für Feldgruppen, Einstellungen oder häufige Fragen."
---

# Akkordeon

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

Ein Akkordeon gliedert Inhalte in Abschnitte, die sich über ihre Kopfzeilen öffnen und schließen lassen, etwa Gruppen von Datensatzfeldern, Einstellungen oder häufige Fragen. Die Abschnitte stammen aus Daten oder `<details>`-Elementen. Größen, Varianten, Markierungen und der Modus für einen einzigen geöffneten Abschnitt entsprechen dem Akkordeon mit CSS-Klassen. Um zwischen Ansichten desselben Objekts zu wechseln, verwenden Sie [Registerkarten](/de/smart/navigation/tabs/).

Für statisches Markup ohne JavaScript gibt es das [Akkordeon mit CSS-Klassen](/de/components/content/accordion/).

## Beispiel

:::example {id="smart-components/accordion/overview" label="Drei Abschnitte, einer offen" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## Markup

`items` legt die Abschnitte als Liste mit `{id, title, content, open, disabled, icon, badge}` fest. Übergeben Sie ein Array als Eigenschaft oder denselben Inhalt als JSON im Attribut.

```html
<sf-accordion items='[{"id":"main","title":"Allgemein","content":"Name und Beschreibung."}]'></sf-accordion>
```

`id` identifiziert den Abschnitt in Methoden und Ereignissen. Ohne Wert leitet die Komponente die ID von seiner Position ab (`section-1`, `section-2` usw.).

- `content` enthält nur Text. Übergabe von Markup über einen Slot: `{"id": "help", "title": "Hilfe", "slot": "help"}` und ein Kindelement mit `slot="help"`.
- Ohne `items` formatiert die Komponente direkte `<details>`-Elemente mit `<summary>` wie Abschnitte aus Daten. Damit können Abschnitte Links, Listen oder Formularelemente enthalten:

```html
<sf-accordion>
  <details open>
    <summary>Abschnitt aus Markup</summary>
    <p>Inhalt mit <a href="#">Link</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="Abschnitte aus details-Elementen"}
:::

## Varianten

### Oberfläche

`appearance` • Standardwert `flush` • [Referenz](#attribute)

`appearance` wählt die Darstellung. `flush` ist der Standard ohne Hintergrund oder Rundung und trennt Abschnitte durch Linien, etwa in einer Seite, Karte oder Leiste. `default` hinterlegt die Abschnitte farbig, `outline` setzt einen feinen Rahmen ohne Füllung. In einem Abschnitt verwendet das Akkordeon immer Trennlinien.

:::example {id="smart-components/accordion/appearance" label="Varianten flush, default und outline"}
:::

### Größe

`size` • [Referenz](#attribute)

Ohne `size` ist die Kopfzeile großzügig wie auf einer Textseite. Mit `size` folgt sie der Größenskala für Steuerelemente und ist genauso hoch wie `sf-input` und `sf-button` der gewählten Größe. Das passt zu Formularfeldern in einer Leiste.

:::example {id="smart-components/accordion/sizes" label="Größen 1/2, 1 und 2"}
:::

### Symbol

`marker` • Standardwert `chevron` • [Referenz](#attribute)

`marker` wählt die Markierung des offenen Abschnitts: einen Chevron (Standard) oder Plus und Minus (`plus-minus`).

:::example {id="smart-components/accordion/marker" label="Chevron und Plus-Minus"}
:::

### Nur einen Abschnitt öffnen

`single` • [Referenz](#attribute)

Bei `single` bleibt nur ein Abschnitt geöffnet. Das Öffnen eines weiteren schließt den bisherigen. Das eignet sich für Fragen und Antworten.

:::example {id="smart-components/accordion/single" label="Fragen und Antworten mit single"}
:::

### Einzelner Abschnitt

`single-section` • Standardwert `static` • [Referenz](#attribute)

Ein einzelner Abschnitt bleibt normalerweise sichtbar und seine Kopfzeile schaltet den Inhalt nicht um. `single-section="toggle"` lässt den Abschnitt weiter ein- und ausklappen, etwa bei einer Liste, die später wächst.

:::example {id="smart-components/accordion/single-section" label="Einzelner Abschnitt"}
:::

## Zustände

### Geöffnet

`open: true` öffnet einen Abschnitt sofort. Die übrigen Abschnitte bleiben geschlossen, bis sie geöffnet werden.

:::example {id="smart-components/accordion/state-open" label="Geöffneter und geschlossener Abschnitt"}
:::

### Deaktiviert

`disabled: true` deaktiviert die Kopfzeile. Der Abschnitt lässt sich nicht öffnen und die Tastaturnavigation überspringt ihn.

:::example {id="smart-components/accordion/state-disabled" label="Normaler und deaktivierter Abschnitt"}
:::

## Verhalten

### Steuerung per Code und Ereignis

`open(id)`, `close(id)` und `toggle(id)` öffnen, schließen oder wechseln den Zustand eines Abschnitts. Sie melden, ob sich etwas geändert hat. `isOpen(id)` prüft, ob er geöffnet ist. Jede Änderung löst `sf-accordion-toggle` mit `id`, `open` und `source` aus. `user` kennzeichnet eine Benutzeraktion, `method` einen Methodenaufruf. Bei `single` meldet anschließend auch der geschlossene Abschnitt seine Änderung.

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

Die Schaltflächen im Beispiel rufen `open()` und `toggle()` auf. Die Zeile unter dem Akkordeon zeigt die Adresse des offenen Abschnitts. Der Beispielrahmen hat keine eigene Adresse und der Browser erlaubt darin kein `replaceState`. Das Protokoll zeigt als Quelle `user` oder `method`.

:::example {id="smart-components/accordion/from-code" label="Abschnitte per Code steuern" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## Barrierefreiheit

- Jede Kopfzeile ist eine Schaltfläche in einer Überschrift auf Ebene `heading-level` (Standard 3) mit `aria-expanded` und `aria-controls`.
- Eingabe und Leertaste öffnen oder schließen einen Abschnitt. Auf- und Abwärtspfeil gehen zyklisch durch die Kopfzeilen, Pos1 und Ende zur ersten beziehungsweise letzten. Deaktivierte Kopfzeilen werden übersprungen.
- Bei höchstens sechs Abschnitten bildet jeder Inhalt eine Region, die nach seiner Kopfzeile benannt ist.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `single` | Ja/Nein | nein | — | Nur ein Abschnitt bleibt geöffnet. Ein weiterer schließt den bisherigen. |
| `size` | Zeichenfolge | leer | leer, `1/3`, `1/2`, `1`, `2`, `3` | Höhe wie ein Eingabefeld oder eine Schaltfläche gleicher Größe, etwa `1`. Ohne Wert bleibt die großzügige Kopfzeile einer Textseite. |
| `appearance` | Zeichenfolge | `flush` | `default`, `outline`, `flush` | `flush` (Standard, C154 (2)) nutzt Linien ohne Hintergrund und Rundung. `default` hinterlegt die Abschnitte farbig und hält eine Abstandsstufe zwischen ihnen ein. `outline` zeichnet einen feinen Rahmen ohne Füllung. In einem Abschnitt erscheinen unabhängig von der Variante Trennlinien (C154 (8)). |
| `marker` | Zeichenfolge | `chevron` | `chevron`, `plus-minus` | Offenen oder geschlossenen Abschnitt mit Chevron oder Plus und Minus kennzeichnen. |
| `single-section` | Zeichenfolge | `static` | `static`, `toggle` | Bei `static` bleibt ein einzelner Abschnitt ohne umschaltbare Kopfzeile sichtbar. Bei `toggle` ist er aufklappbar, etwa wenn später weitere Abschnitte hinzukommen. |
| `heading-level` | ganze Zahl | `3` | 2 bis 6 | Überschriftenebene jedes Abschnitts (`role="heading"`, `aria-level`). |
| `link` | Ja/Nein | nein | — | Verwendet die Abschnitts-ID als URL-Fragment (C154 (5)). Sie steht als `id` am Abschnitt. `#id` öffnet ihn beim Laden und bei `hashchange` und scrollt dorthin. Eine Benutzeraktion aktualisiert `#id` mit `history.replaceState`, ohne neuen Verlaufseintrag. |
| `expand-all` | Ja/Nein | nein | — | Schaltfläche „Alle öffnen“ beziehungsweise „Alle schließen“ (C154 (7)). Sie hat die Variante `ghost`, steht am Zeilenende über den Abschnitten, erscheint ab fünf Abschnitten und fehlt bei `single`. Sie öffnet alle verfügbaren Abschnitte. Wenn alle geöffnet sind, schließt sie diese. Für jeden geänderten Abschnitt folgt `sf-accordion-toggle` mit `source` `user`. |
| `items` | Liste von Objekten | `[]` | etwa `[{"id":"main","title":"Allgemein","content":"Name und Beschreibung","open":true},{"id":"seo","title":"SEO","content":"Seitentitel","badge":"3"}]` | Abschnitte mit `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`. Ein Array in der Eigenschaft oder dasselbe Array als JSON im Attribut. Ohne `items` verwendet das Element seine `<details>`-Kinder (`data-id`, `data-icon`, `data-badge`, `data-summary`, `data-disabled`). |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `open(args: object\|string)` | Ja/Nein | Öffnet den Abschnitt mit dieser ID. Bei `single` schließt es den zuvor offenen. Für jeden geänderten Abschnitt wird `sf-accordion-toggle` mit `source` `method` ausgelöst. Meldet, ob sich etwas geändert hat. |
| `close(args: object\|string)` | Ja/Nein | Schließt den Abschnitt mit dieser ID. Meldet, ob sich etwas geändert hat. |
| `toggle(args: object\|string)` | Ja/Nein | Öffnet den geschlossenen oder schließt den geöffneten Abschnitt. Meldet, ob sich etwas geändert hat. |
| `isOpen(id: string)` | Ja/Nein | Gibt an, ob der Abschnitt mit dieser ID geöffnet ist. Ein einzelner Abschnitt gilt als geöffnet. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-accordion>`, Vertrag `smart.accordion`, Version `1.2.6` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Beim Laden des Codes erscheint ein blockförmiger Platzhalter (der Server setzt `data-sf-skeleton="block"`). Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Die Komponente vergibt den Namen selbst. Tastatur: `Tab`, Eingabe, Leertaste, `↓`, `↑`, Pos1 und Ende. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/accordion` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-accordion` |

## Siehe auch

- [Akkordeon mit CSS-Klassen](/de/components/content/accordion/) – Dasselbe Akkordeon in statischem Markup.
- [Registerkarten](/de/smart/navigation/tabs/) – Zwischen Ansichten desselben Objekts wechseln.
