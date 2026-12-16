---
title: "Referenzlink"
description: "Verweist auf eine aufrufbare Adresse und zeigt daneben einen Pfad, eine Quelle oder einen Abschnitt an."
---

# Referenzlink

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

Der Referenzlink führt zu einer aufrufbaren Adresse und zeigt daneben eine kurze Zusatzinformation wie Pfad, Quelle oder Dokumentnummer. Verwenden Sie ihn, wenn Leserinnen und Leser das Ziel vorab erkennen sollen. Für gewöhnliche Links im Text oder Aktionen ohne Zieladresse genügt das jeweilige Standardelement.

Die Variante für statisches Markup ohne JavaScript finden Sie unter [Referenzlink](/de/components/content/reference-link/).

## Beispiel

:::example {id="smart-components/reference-link/overview" label="Karte und Link ohne Rahmen"}
:::

## Markup

Der Link braucht eine Beschriftung und eine Adresse:

```html
<sf-reference-link label="Handbuch" text="ui.simai.io/de/guide/" href="https://ui.simai.io/de/guide/"></sf-reference-link>
```

`label` ist der sichtbare Linktext. Benennen Sie darin das Ziel. `text` ergänzt Angaben wie Pfad, Domain oder Abschnittsnummer. `href` ist für einen aktiven Link erforderlich. Ohne Adresse erscheint die Beschriftung als gewöhnlicher Text. Die Slots `label` und `text` nehmen entsprechendes Markup auf.

`target` legt das Zielfenster fest, standardmäßig `_self`. Für ein anderes Fenster ergänzt die Komponente `rel="noopener noreferrer"`. Bei `target="_blank"` erscheint nach der Beschriftung ein Symbol für einen neuen Tab, und der zugängliche Name erhält in der Sprache der Seite den Zusatz „(öffnet sich in einem neuen Tab)“.

## Varianten

### Ohne Rahmen

`appearance` • Standardwert `card` • [Referenz](#attribute)

`appearance` bestimmt die Darstellung:

- `card` (Standard) umgibt den Link mit Rahmen, Hintergrund und Innenabstand.
- `plain` zeigt einen einzelnen Link in seiner Textbreite. Verwenden Sie ihn in bereits eingefassten Bereichen wie einem Feld in einer Datensatzkarte oder einer Tabellenzelle.

:::example {id="smart-components/reference-link/plain" label="Varianten card und plain"}
:::

### Symbol

`icon` • Standardwert `arrow_forward` • [Referenz](#attribute)

`icon` setzt ein Symbol vor die Beschriftung, standardmäßig den Pfeil `arrow_forward`. `icon=""` blendet es aus, etwa wenn der Link neben einer eigenen Beschriftung steht.

:::example {id="smart-components/reference-link/icon" label="Symbol"}
:::

### Größe

`size` • [Referenz](#attribute)

Mit `size` (`1/2`, `1`, `2`) erhält der Link dieselbe Größe wie ein Formularfeld, damit er in eine Feldreihe passt.

:::example {id="smart-components/reference-link/sizes" label="Größen 1/2, 1 und 2"}
:::

### Auf Zeilenhöhe

`line` • [Referenz](#attribute)

`line` (`1/2`, `1`, `2`) setzt einen rahmenlosen Link in eine Textzeile dieser Höhe. So bleibt etwa eine Tabellenzeile gleich hoch.

:::example {id="smart-components/reference-link/line" label="Link auf Textzeilenhöhe"}
:::

## Zustände

### Deaktiviert

`disabled`, `href` • [Referenz](#attribute)

`disabled` zeigt nur die Beschriftung. Das Element erhält keinen Fokus und unterdrückt Aktivierungen. Lassen Sie `href` bei einem Link ohne Ziel weg.

:::example {id="smart-components/reference-link/state-disabled" label="Deaktivierter Link ohne Zieladresse"}
:::

## Verhalten

### Aktivierung

`onClick(handler)` bindet einen Handler an das gewöhnliche Ereignis `click`; eigene Ereignisse hat die Komponente nicht. Klicken Sie auf den Link: Der Handler des Beispiels bricht die Navigation ab und schreibt die Adresse ins Protokoll.

:::example {id="smart-components/reference-link/click" label="Klick-Handler" preview=sandbox log_console=true log_open=false}
:::

## Barrierefreiheit

- `label` bestimmt den zugänglichen Linknamen. Der Zusatz aus `text` steht daneben und ist kein Teil des Namens. Ist der Link ohne diesen Zusatz unverständlich, fassen Sie beides in `aria-label` zusammen.
- Ein Link in einem neuen Tab (`target="_blank"`) weist selbst darauf hin: Sein Name erhält den Zusatz „(öffnet sich in einem neuen Tab)“.
- Das Symbol ist dekorativ und vor Screenreadern verborgen.
- Mit `Tab` erreichen Sie den Link, mit `Enter` öffnen Sie ihn. Deaktivierte Links stehen nicht in der Tab-Reihenfolge und haben `aria-disabled="true"`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `appearance` | Zeichenfolge | `card` | `card`, `inline`, `plain` | `card` zeigt einen eigenen Block mit Rahmen, Hintergrund und Innenabstand. Der Name hat bis zu zwei Zeilen und wird beim Überfahren und bei Fokus unterstrichen. `inline` (C147) folgt einem Satzfluss, übernimmt die umgebende Textgröße und bleibt unterstrichen. Das optionale Typsymbol (`icon`, standardmäßig ohne) und eine Datensatznummer (`text`) begleiten den Namen in dezenter Farbe. `plain` zeigt einen einzelnen Link in Textbreite innerhalb eines vorhandenen Blocks, etwa eines Datensatzfeldes oder einer Tabellenzelle. Beim Überfahren wird er unterstrichen. Mit `line` oder `size` bleibt der Link einzeilig und wird nötigenfalls mit Auslassungspunkten gekürzt. |
| `copy` | Ja/Nein | nein | — | Nur in der Kartendarstellung. Die Symbolschaltfläche „Link kopieren“ am Ende kopiert die vollständige Adresse (`data-sf-copy` der Kopierkomponente, C48). Standardmäßig ausgeblendet. |
| `disabled` | Ja/Nein | nein | — | Zeigt einen deaktivierten Link ohne Fokus oder Navigation. |
| `href` | Zeichenfolge | leer | — | Tatsächliches Ziel der Navigation. Für einen aktiven Link erforderlich. |
| `icon` | Zeichenfolge | `arrow_forward` | — | Typsymbol vor dem Namen. Ohne Angabe erscheint ein Pfeil in der Karte und bei `size` oder `line`, bei `inline` bleibt das Symbol aus. Mit leerem Wert gibt es gar kein Symbol. |
| `label` | Zeichenfolge | leer | — | Sichtbare Linkbeschriftung, die das Ziel beschreibt. |
| `line` | Zeichenfolge | leer | leer, `1/2`, `1`, `2` | Link ohne Karte in der Textzeilenhöhe der gewählten Stufe. Praktisch in Tabellenzellen, deren Zeile gleich hoch bleiben soll. |
| `size` | Zeichenfolge | leer | leer, `1/2`, `1`, `2` | Linkgröße neben Formularfeldern oder in einer Tabellenzelle, etwa `1`. Ohne Wert gelten die Innenabstände der Karte. |
| `state` | Zeichenfolge | leer | leer, `missing`, `forbidden` | Das Ziel fehlt (`missing`, entfernt) oder ist nicht zugänglich (`forbidden`). Bei beiden Zuständen wird `href` nicht geöffnet. Text in dezenter Farbe, ein Symbol für einen defekten Link und ein lokalisierter Grund („entfernt“ oder „kein Zugriff“) zeigen den Zustand an. Leer ergibt einen aktiven Link. |
| `target` | Zeichenfolge | `_self` | — | Ziel für die Navigation des Browsers. `_blank` ergänzt `arrow_outward` hinter dem Text und einen lokalisierten Hinweis „(öffnet sich in einem neuen Tab)“ im zugänglichen Namen. |
| `text` | Zeichenfolge | leer | — | Kurzer Pfad, Quelle oder Nummer neben der Beschriftung. Der Zusatz steht am Ende der Karte oder Zeile, bei einem Link im Text dezent hinter dem Namen. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Linkname anstelle der sichtbaren Beschriftung, wenn diese ohne Kontext unverständlich ist. Ohne Wert gilt der sichtbare Text. |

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
| `onClick(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Listener für `click` am Tag. |

### Ereignisse

Die Komponente löst keine eigenen Ereignisse aus. Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-reference-link>`, Vertrag `smart.reference-link`, Version `1.3.6` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Die Komponente wird als Link gelesen. Verwenden Sie eine Beschriftung oder `aria-label`. Sie ist mit `Tab` erreichbar. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## Siehe auch

- [Referenzlink](/de/components/content/reference-link/) – Derselbe Link mit CSS-Klassen.
