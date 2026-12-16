---
title: "Avatar"
description: "Stellt eine Person oder Organisation durch Bild, Initialen oder Symbol dar, wahlweise mit Beschriftung."
---

# Avatar

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

Ein Avatar stellt eine Person oder Organisation durch ein Foto, Initialen oder ein Platzhaltersymbol dar. Er kann Präsenz oder ein verifiziertes Profil kennzeichnen. Für fertige Kombinationen mit Quelle oder Gruppe verwenden Sie die [Avatargruppe](/de/smart/content/avatars/).

Die statische Variante ohne JavaScript finden Sie unter [Avatare mit CSS-Klassen](/de/components/content/avatars/).

## Beispiel

:::example {id="smart-components/avatar/overview" label="Initialen, Status und Beschriftung"}
:::

## Markup

Der Avatar braucht den Namen der Person in `aria-label` und ein Bild, einen Text oder einen Namen für die Initialen:

```html
<sf-avatar text="AB" aria-label="Anna Berger"></sf-avatar>
```

`template` wählt die Darstellung: `default` zeigt einen einzelnen Avatar, `label` einen Avatar mit [Beschriftung](#beschriftung) und `card` eine [Karte](#karte). Die Slots `online-indicator`, `company-badge` und `verified-badge` ersetzen die jeweilige Statusmarkierung.

## Varianten

### Inhalt

`image-url`, `text`, `heading` • [Referenz](#attribute)

Der Avatar zeigt zuerst das Bild aus `image-url`, dann `text` und schließlich Initialen aus `heading` oder aus dem ausdrücklich gesetzten `aria-label`. Fehlen alle, erscheint ein Personensymbol. Das Foto ist dekorativ. `aria-label` benennt die Person.

:::example {id="smart-components/avatar/content" label="Inhalt"}
:::

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt eine Stufe von `1/4` bis `3`. Standard ist `1`.

:::example {id="smart-components/avatar/sizes" label="Größen von 1/4 bis 3"}
:::

### Auf Textzeilenhöhe

`line` • [Referenz](#attribute)

Neben einer Beschriftung oder in einer Tabellenzelle setzen Sie `line` auf `1/2`, `1` oder `2`. Der Avatar nimmt die entsprechende Zeilenhöhe ein, ohne die Zeile zu erhöhen.

:::example {id="smart-components/avatar/line" label="Auf Textzeilenhöhe"}
:::

### Form

`shape` • Standardwert `circle` • [Referenz](#attribute)

`shape="square"` ergibt einen quadratischen Avatar, etwa für eine Organisation oder ein Projekt. Standardmäßig ist er rund (`circle`).

:::example {id="smart-components/avatar/shapes" label="Rund und quadratisch"}
:::

### Status

`status`, `aria-label` • [Referenz](#attribute)

`status` setzt eine Präsenz- oder Profilmarkierung. `online` zeigt einen Punkt, `away` auf Anforderung einen Ring und `offline` keine Markierung. `company` und `verified` kennzeichnen Organisationen und verifizierte Profile. Die Statussymbole sind dekorativ. Ergänzen Sie bei Bedarf den Status im `aria-label`. Ersetzen lassen sich die Symbole über `online-indicator`, `company-badge` und `verified-badge`.

:::example {id="smart-components/avatar/status" label="Vier Statuswerte"}
:::

### Zähler und Punkt

`badge-count`, `size`, `badge-dot` • [Referenz](#attribute)

- `badge-count` zeigt oben am Avatar eine positive ganze Zahl. `0` oder ein leerer Wert verbergen das Badge. Seine Größe folgt `size`: auf `1/4`, `1/3` und `1/2` wird der Zähler als Punkt dargestellt.
- `badge-dot` meldet neuen Inhalt als Punkt ohne Zahl.
- `badge-cap` ist die Obergrenze, standardmäßig `99`. Größere Zahlen erscheinen als `99+`.
- `badge-label` ersetzt Standardtexte für neue oder ungelesene Einträge. Trennen Sie Pluralformen mit `|` und verwenden Sie `{count}` als Platzhalter für die Zahl.

Der zugängliche Name enthält immer den genauen Zählerwert, etwa „Anna Berger, 3 ungelesene Nachrichten“. Die Markierung für `status` bleibt unten. Weitere Informationen unter [Badge am Bezugselement](/de/components/feedback/badges/#badge-am-bezugselement).

:::example {id="smart-components/avatar/badge" label="Zähler und Punkt"}
:::

### Beschriftung

`heading`, `description`, `no-wrap` • [Referenz](#attribute)

`template="label"` stellt den Namen aus `heading` und eine zweite Zeile aus `description` neben den Avatar. `no-wrap` kürzt beide Zeilen bei Bedarf mit Auslassungspunkten.

:::example {id="smart-components/avatar/label" label="Beschriftung"}
:::

### Karte

`heading`, `meta`, `description` • [Referenz](#attribute)

`template="card"` zeigt eine Karte mit Bild, `heading` und einer Zeile aus `meta` oder `description` mit `meta-icon`. `card-variant` bestimmt mit `square` oder `portrait` das Bildformat und `image-alt` den Alternativtext. Ohne Foto hält die Karte den Bildplatz im selben Seitenverhältnis frei: mit einem Namen in `heading` Initialen auf einem Farbton (`hue="auto"`, wenn `hue` leer ist), ohne Namen ein Personensymbol auf neutraler Fläche.

:::example {id="smart-components/avatar/card" label="Karten mit und ohne Foto" preview=sandbox}
:::

### Farbe der Initialen

`hue`, `heading`, `aria-label` • [Referenz](#attribute)

Initialen erscheinen standardmäßig grau. `hue` verwendet einen Farbton der [statischen Palette](/de/guide/colour/palettes/#statische-palette). Der Hintergrund verwendet den hellen und die Schrift den dunklen Ton, in beiden Farbschemata. So unterscheiden sich Gesprächspartner auch farblich.

`hue="auto"` wählt anhand des Namens einen von acht Farbtönen: `pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo` oder `purple`. Der Name stammt aus `heading`, ersatzweise aus `aria-label` oder `text`. Aus demselben Namen ergibt sich im Browser und auf dem Server dieselbe Farbe. Der Server kann die Klasse vor dem Laden des Codes setzen. Ohne Namen bleibt der Avatar neutral.

Die Farbe gilt nur für Initialen. Bild und neutrales Personensymbol bleiben wie sie sind. `--sf-avatar-background-color` hat Vorrang vor dem Farbton. Im Markup ohne Komponente verwenden Sie beispielsweise `sf-avatar sf-avatar--text sf-hue-teal`.

:::example {id="smart-components/avatar/tones" label="Farbe der Initialen"}
:::

## Zustände

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` stellt den Avatar als deaktiviert dar. In `default` und `label` deaktiviert es zudem eine vorhandene Avatar-Schaltfläche.

:::example {id="smart-components/avatar/state-disabled" label="Normaler und deaktivierter Avatar"}
:::

## Verhalten

### Aktivieren und Erzeugen per Skript

In `default` und `label` ist ein Avatar ohne eigene Aktion ein Bild. Mit `href` wird er ein Link. Als Menüauslöser mit `slot="trigger"` oder `aria-haspopup` wird er eine native Schaltfläche. Die Komponente löst keine eigenen Ereignisse aus. Registrieren Sie das Öffnen von Profil oder Menü für `click`.

```js
const avatar = await SF.createAsync('avatar', {
  text: 'AB',
  ariaLabel: 'Anna Berger',
  status: 'online',
});
avatar.setAttribute('aria-haspopup', 'dialog');
document.querySelector('.team').append(avatar);
avatar.addEventListener('click', () => openProfile('anna'));
```

## Verwendung

### Benutzermenü

Der Avatar in der Kopfzeile öffnet ein [Kontextmenü](/de/smart/navigation/context-menu/) mit persönlichen Einträgen. Eine Kopfzeile mit Name und E-Mail-Adresse zeigt das aktuelle Konto, darunter stehen Profil, Benachrichtigungen, Design und Einstellungen. „Abmelden“ steht abgetrennt am Ende. `badge-count` meldet neue Einträge schon vor dem Öffnen. Der zugängliche Name nennt Person und Zweck, etwa „Anna Berger, Benutzermenü“. `aria-haspopup="menu"` kündigt ein Menü an.

:::example {id="smart-components/avatar/user-menu" label="Benutzermenü"}
:::

### Gast und Anmeldung

Gäste sehen an derselben Stelle „Anmelden“. Die Schaltfläche und der Avatar haben dieselbe Größe (`size="1/2"`). Die Höhe der Kopfzeile bleibt deshalb nach der Anmeldung erhalten.

:::example {id="smart-components/avatar/sign-in" label="Gast und Anmeldung"}
:::

## Barrierefreiheit

- Als Menüauslöser steht der Avatar in der Tab-Reihenfolge. Mit `aria-label` geben Sie ihm den Namen der Person. Die integrierte Beschriftung „Avatar“ allein identifiziert keine Person.
- Bilder und Statussymbole sind vor Screenreadern verborgen. Wenn der Status wichtig ist, ergänzen Sie ihn im Namen, etwa „Maria Keller, online“.
- Bei `label` soll der sichtbare Name aus `heading` denselben Inhalt haben wie `aria-label`. Der Name benennt die Schaltfläche. Daneben bleibt der sichtbare Text erhalten.
- Bei `card` gibt es keine Avatar-Schaltfläche. `image-alt` bestimmt den Alternativtext.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | `1/4` und `1/3` für kleine Markierungen neben Text, `1` als Standard und `2` oder `3` für Profile. Auf dem Desktop misst die Skala 16 / 24 / 32 / 40 / 48 / 56 px. `1/4` bleibt überall 16 px (C132 (5)). In einem kompakten Bereich (`data-sf-density="compact"`) sind die Stufen 16 / 20 / 24 / 32 / 40 / 48 px, mobil 16 / 20 / 28 / 36 / 44 / 52 px. Ab `1/3` sind Initialen zweibuchstabig, bei `1/4` einbuchstabig (C152 (3)). |
| `line` | Zeichenfolge | leer | leer, `1/2`, `1`, `2` | Höhe einer Textzeile dieser Stufe. Geeignet neben einer Beschriftung oder in einer Tabellenzelle. |
| `shape` | Zeichenfolge | `circle` | `circle`, `square` | Rund für eine Person, quadratisch für Organisation, Projekt, Gruppe, Kanal, Bot oder Anwendung (C152 (4)). Beim Quadrat sind die Rundungen 4 px auf `1/4` und `1/3`, 8 px auf `1/2` und `1` sowie 12 px auf `2` und `3`. |
| `href` | Zeichenfolge | leer | — | Verlinkt den Avatar, etwa zum Profil. Ein Tabstopp, benannt nach der Person (C152 (1)). Ohne Adresse und ohne Aktion ist er ein benanntes Bild mit Rolle `img`, ohne Tabstopp und ohne Ring beim Überfahren. Ein Menü- oder Popover-Auslöser mit `slot="trigger"` oder `aria-haspopup` wird zur Schaltfläche. |
| `image-url` | Zeichenfolge | leer | — | Bildadresse. Darunter sind zunächst Initialen aus `text` oder `heading` oder ein Platzhaltersymbol sichtbar. Nach erfolgreichem Laden erscheint das Bild darüber, bei einem Fehler verschwindet es (C152 (2)). Ohne Adresse bleiben die Initialen oder das Symbol aus `icon`, standardmäßig `person`. |
| `image-alt` | Zeichenfolge | leer | — | Alternativtext, wenn das Bild eine Information ergänzt, die im sichtbaren Namen fehlt. |
| `no-wrap` | Ja/Nein | nein | — | Hält Name und Beschreibung in `label` und `card` jeweils auf einer Zeile und kürzt sie bei Platzmangel mit Auslassungspunkten. Bei `label` steht der vollständige Text im `title` der jeweiligen Zeile. Sonst dürfen auch lange Wörter umbrechen. |
| `text` | Zeichenfolge | leer | — | Initialen, wenn kein Bild vorhanden oder es noch nicht geladen ist. Ohne Angabe werden sie aus `heading` ohne Rechtsform, Titel und Namenspartikel abgeleitet, bei einer E-Mail-Adresse vom ersten Buchstaben vor „@“. `1/4` zeigt einen Buchstaben. |
| `icon` | Zeichenfolge | leer | — | Platzhaltersymbol aus Material Symbols, etwa für Bot, System oder Dienst. Ohne Bild und Text verwendet es der Avatar anstelle der aus dem Namen abgeleiteten Initialen. Der Name bleibt zugänglich. Ohne Symbolvorgabe gelten die Initialen, ersatzweise `person`. Die Fläche ist neutral. |
| `hue` | Zeichenfolge | leer | leer, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Ton der statischen Palette für Initialen: Fläche in `container`, Text in `on-container`. Ohne Angabe neutral. `auto` wählt per stabiler Hashfunktion aus `pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo`, `purple` anhand von `heading`, ersatzweise `aria-label` oder `text`. Ohne Namen bleibt die Darstellung neutral. Foto und Platzhalter bleiben unverändert. `card` ohne Foto zeigt eingefärbte Initialen und nutzt ohne `hue` automatisch `auto`. `--sf-avatar-background-color` und `--sf-avatar-color` haben Vorrang. |
| `expressive` | Ja/Nein | nein | — | Dekorative Variante für farbige Initialen auf Avataren ab 64 px. Die Fläche geht zur äußeren Ecke in den zweiten Containerton über. Die Textfarbe bleibt gleich. Die reguläre Skala endet bei Größe `3` und 56 px, weshalb diese Avatare flach bleiben. Bilder, Platzhalter und neutrale Avatare bleiben ebenfalls flach. `data-sf-style="expressive"` am Wurzelelement oder Container aktiviert die Variante. `data-sf-style="strict"` deaktiviert sie wieder. |
| `status` | Zeichenfolge | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | Eckmarkierung: `online` ein Punkt, `away` ein leerer Ring auf Wunsch der Anwendung, `offline` keine Markierung (C152 (5)), `company` und `verified` eigene Symbole, `none` keine Markierung. „Online“, „abwesend“ und „offline“ ergänzen den zugänglichen Namen in der Seitensprache. |
| `heading` | Zeichenfolge | leer | — | Name in `label` und `card`, Quelle der Initialen und zugänglicher Name, wenn `aria-label` fehlt. |
| `description` | Zeichenfolge | leer | — | Zweite Zeile in `label` und `card`, etwa Rolle oder Team. |
| `meta` | Zeichenfolge | leer | — | Kurze Zusatzinformation in `card`, etwa die Stadt, mit `meta-icon` davor. |
| `meta-icon` | Zeichenfolge | leer | — | Symbol aus Material Symbols vor `meta` in `card`. |
| `card-variant` | Zeichenfolge | `square` | `square`, `portrait` | Quadratisches Bild als Standard oder hohes Bild über dem Text. |
| `disabled` | Ja/Nein | nein | — | Stellt den Avatar deaktiviert dar. Eine vorhandene Schaltfläche ist nicht aktiv. |
| `badge-count` | Zeichenfolge | leer | — | Ein positiver ganzzahliger Zähler wird angezeigt, 0 oder leer blendet ihn aus. Oberhalb von `badge-cap` erscheint die Grenze mit Pluszeichen, etwa „99+“. Die genaue Zahl steht im zugänglichen Namen und Tooltip. Auf den Stufen 1/3 und 1/2 erscheint der Zähler als Punkt. |
| `badge-dot` | Ja/Nein | nein | — | Meldet neuen Inhalt als Punkt ohne Zahl, wenn `badge-count` fehlt. Mit Zähler erscheint dieser als Punkt. Der Text für den Punkt, auf Englisch „new“, gehört zum zugänglichen Namen und lässt sich über `badge-label` setzen. |
| `badge-cap` | ganze Zahl | `99` | ab 1 | Größter Wert am Badge. Höhere Werte erhalten ein Pluszeichen, etwa „99+“. |
| `badge-label` | Zeichenfolge | leer | — | Badge-Text für Screenreader und Tooltip. Für einen Punkt ein vollständiger Text wie „Neuer Inhalt“. Für einen Zähler mit `\|` getrennte Formen mit `{count}`, etwa `{count} neue Nachricht\|{count} neue Nachrichten`. |
| `aria-label` | Zeichenfolge | leer | — | Ohne Wert gilt `heading`, ersatzweise `text` oder die Standardbeschriftung in der Seitensprache. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Komponente löst keine eigenen Ereignisse aus. Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-avatar>`, Vertrag `smart.avatar`, Version `1.8.8` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Der Avatar wird standardmäßig als Bild gelesen. Verwenden Sie eine Beschriftung oder `aria-label`. Links und Schaltflächen erreichen Sie mit `Tab`. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## Siehe auch

- [Avatare](/de/components/content/avatars/) – Derselbe Avatar mit CSS-Klassen.
- [Avatargruppe](/de/smart/content/avatars/) – Fertige Avatar-Kombinationen.
- Rezept: [„Liste der E-Mails und Unterhaltungen“](/de/recipes/find/mail-chat-list/).
