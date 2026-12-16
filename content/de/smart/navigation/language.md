---
title: "Sprachauswahl"
description: "Die Sprache der Website über eine Schaltfläche mit aktuellem Kürzel wechseln. Ab acht Sprachen lässt sich das Menü durchsuchen."
---

# Sprachauswahl

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

Mit der Sprachauswahl wechseln Besucher die Sprache der Website. In der Kopfzeile öffnet eine Schaltfläche mit Symbol und aktuellem Sprachkürzel („DE ▾“) das Menü. Ab acht Sprachen steht eine Suche bereit. Auf einer Einstellungsseite können Sie alle Sprachen nebeneinander anzeigen, in einem Formular als Feld. Typische Einsatzorte sind die Kopfzeile und die Profileinstellungen.

## Beispiel

:::example {id="smart-components/language/overview" label="Anzahl der Sprachen" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Geben Sie die Sprachen als BCP-47-Codes an, getrennt durch Leerzeichen oder Kommas.

```html
<sf-language languages="de en"></sf-language>
```

Jede Sprache erscheint mit ihrem eigenen Namen, etwa English, Deutsch oder العربية. Zusätzlich zeigt das Menü den Namen in der Seitensprache, etwa „English Englisch“. Stimmen die Namen überein, erscheint nur einer. Häufige Namen sind in der Komponente enthalten. Weitere liefert der Browser. Für eigene Namen übergeben Sie `items` als Eigenschaft oder JSON-Block. Die Liste hat Vorrang vor `languages`.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| Feld | Pflichtfeld | Bedeutung |
|:---|:---|:---|
| `code` | Ja | BCP-47-Sprachcode. |
| `label` |  | Angezeigter Name anstelle der Standardbezeichnung des Browsers. |
| `short` |  | Kurzbezeichnung anstelle des großgeschriebenen Codes bei `labels="code"`. |
| `href` |  | Adresse der Website in dieser Sprache. |
| `missing` |  | Bei fehlender Übersetzung auf `true` setzen. Siehe [Sprache ohne Übersetzung](#sprache-ohne-übersetzung). |

Ohne `value` sucht die Komponente nach dem Code aus `<html lang>` oder seiner Primärsprache. Gibt es keine Übereinstimmung, wählt sie den ersten Eintrag.

Die Komponente verwendet eine [Schaltfläche](/de/smart/actions/buttons/) mit dem Symbol `translate`, ein durchsuchbares [Kontextmenü](/de/smart/navigation/context-menu/) und für die Inline-Liste eine [segmentierte Auswahl](/de/smart/actions/segmented/). Sprachen sind durch Namen und Kürzel gekennzeichnet, ohne Länderflaggen.

## Varianten

### Darstellung

`mode` • Standardwert `auto` • [Attributreferenz](#attribute)

Der Standardmodus `mode="auto"` verwendet bei jeder Anzahl verfügbarer Sprachen dieselbe Art von Schaltfläche.

- Bei einer einzigen Sprache erscheint kein Bedienelement.
- Ab zwei Sprachen zeigt die Schaltfläche ein Symbol, das aktuelle Kürzel und einen Pfeil („DE ▾“). Die Breite bleibt beim Wechsel konstant. Das Menü ist so breit wie das Einstellungspanel. Eine dezente Hinterlegung kennzeichnet die Auswahl.
- Ab acht Sprachen (`search-from`) enthält das Menü ein Suchfeld. Es findet Eigenbezeichnungen, lokalisierte Namen und Kürzel. So finden „English“, „Englisch“ und „en“ dieselbe Sprache. Auf Smartphones öffnet sich die Liste am unteren Rand mit dem Suchfeld oben. Die Bildschirmtastatur bleibt zunächst geschlossen.

Mit `mode="inline"` zeigen Sie auf einer Einstellungsseite alle Sprachen. Die Pfeiltasten bewegen den Fokus, Eingabe oder Leertaste wählt die Sprache. `mode="field"` erzeugt ein beschriftetes [Formularfeld](#formularfeld). Mit `mode="menu"` bzw. `"search"` erzwingen Sie ein Menü ohne bzw. mit Suche. Die tatsächliche Darstellung steht in der Eigenschaft `look` oder im Hostattribut `data-look`.

:::example {id="smart-components/language/looks" label="Menü, durchsuchbares Menü und Inline-Liste" preview=inline}
:::

### Menüschaltfläche

`trigger` • Standardwert `code` • [Attributreferenz](#attribute)

In den Modi `auto`, `menu` und `search` öffnen drei verschiedene Auslöser dasselbe Menü.

- `code` (Standard) zeigt Übersetzungssymbol, Sprachkürzel und Pfeil („文A DE ▾“). Die aktuelle Sprache ist direkt sichtbar.
- `icon` verwendet eine quadratische Schaltfläche nur mit dem Übersetzungssymbol. Ihr Tooltip nennt die aktuelle Sprache, etwa „Sprache: Deutsch“. Das spart Platz in der Kopfzeile.
- `name` zeigt Symbol und Eigenbezeichnung als Link in der Breite des Namens. Dies eignet sich für eine Fußzeile oder andere Stellen, an denen der Name ausgeschrieben erscheinen soll.

:::example {id="smart-components/language/triggers" label="Kürzel, Symbol und Name" preview=sandbox log="change" log_console=true log_open=false}
:::

### Kürzel in der Inline-Liste

`labels` • Standardwert `name` • [Attributreferenz](#attribute)

Bei `mode="inline"` zeigt `labels="code"` Kürzel wie DE · EN · AR. Der zugängliche Name jedes Segments bleibt der vollständige Sprachname. Über `short` in `items` können Sie ein eigenes Kürzel festlegen. Die normale Menüschaltfläche zeigt ein Kürzel, die Menüeinträge zeigen Namen.

:::example {id="smart-components/language/compact" label="Namen und Kürzel in der Inline-Liste" preview=inline}
:::

### Größe

Wählen Sie `size` aus der gemeinsamen Skala: `1/3`, `1/2`, `1` (Standard), `2` oder `3`. Schaltfläche und Inline-Liste entsprechen einer [Schaltfläche](/de/smart/actions/buttons/) derselben Größe. Menüzeilen sind bis `1/2` kompakt, ab `1` höher. In der Kopfzeile passt `1/2` zum benachbarten Designumschalter.

:::example {id="smart-components/language/sizes" label="Größen von 1/3 bis 3" preview=inline}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinkt der Sprachumschalter zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/language/density" label="Normal und kompakt" preview=inline}
:::

## Zustände

### Sprache ohne Übersetzung

`missing`, `home` • [Attributreferenz](#attribute)

Fehlt die Übersetzung, bleibt die Sprache im Menü. Unter ihrem Namen steht der Hinweis, dass die Auswahl zur Startseite führt. Im URL-Muster `home` steht `{code}` für das Kürzel. Im Beispiel fehlen die russische und die französische Übersetzung.

:::example {id="smart-components/language/missing" label="Russisch und Französisch ohne Übersetzung" preview=sandbox log="change" log_console=true log_open=false}
:::

### Deaktiviert

Mit `disabled` bleibt die aktuelle Sprache sichtbar, lässt sich aber nicht wechseln. Ein deaktiviertes Feld wird beim Absenden des Formulars ausgelassen.

:::example {id="smart-components/language/state-disabled" label="Deaktiviert" preview=inline}
:::

## Verhalten

### Ablauf bei der Auswahl

Zunächst meldet die Komponente ein abbrechbares `change` mit `{value, previous, href, dir, reason}`. `reason` ist bei einer Benutzeraktion `press`, bei `select()` entsprechend `api`. Bei Abbruch bleibt die vorherige Sprache erhalten. Andernfalls folgen diese Schritte:

1. `value` erhält den gewählten Code. Wenn `remember` aktiviert ist, wird er gespeichert.
2. Hat die Sprache ein `href`, öffnet der Browser die URL mit `location.assign(href)`.
3. Ohne URL ruft die Standardeinstellung `apply="page"` die Methode `SF.language.use(code)` auf. Sie passt Komponententexte an und setzt `lang` auf `<html>`. Für Sprachen mit Schreibrichtung von rechts nach links erhält `<html>` außerdem `dir="rtl"`, sonst `dir="ltr"`.

Verwenden Sie `apply="none"` in einem Einstellungsformular, wenn der Server die Sprache übernimmt. Dann ändert sich nur der Wert.

Das Beispiel wendet die Sprache im eigenen Rahmen an. Die Seitennavigation unter dem Umschalter antwortet in der gewählten Sprache.

:::example {id="smart-components/language/apply" label="Sprache wechseln" preview=sandbox log="change" log_console=true log_open=false}
:::

### URL je Sprache

Für sprachspezifische URLs wie `/de/` und `/en/` geben Sie ein `href`-Muster mit `{code}` an. Eine eigene URL im Eintrag unter `items` hat Vorrang.

```html
<sf-language languages="de en" href="/{code}/"></sf-language>
```

Behält die Website den restlichen Pfad bei (etwa `/de/docs/install/` → `/en/docs/install/` bei Docara) oder verwendet sie einen Router, brechen Sie `change` ab und übernehmen Sie die Navigation im Handler.

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="URL-Muster" preview=sandbox log="change" log_console=true log_open=false}
:::

### Auswahl speichern

Mit `remember="site"` wird das Kürzel unter `sf-language/site` in `SF.Preferences` gespeichert. Im `localStorage` verwendet der Browser den Schlüssel `sf-pref:sf-language/site` und einen JSON-Wert wie `"de"`. Ein mit `SF.Preferences.useHost` registrierter Host erhält die Auswahl ebenfalls.

Stellen Sie die Sprache vor der ersten Darstellung wieder her, damit sie nach dem Rendern nicht sichtbar wechselt. Setzen Sie dieses Skript an den Anfang von `<head>`, noch vor dem Framework-Kern.

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

Die Komponente liest `<html lang>` und markiert diese Sprache. Verwendet die Website eine URL je Sprache, übernimmt der Server die Weiterleitung.

### Formularfeld

`mode="field"`, `name`, `label` • [Attributreferenz](#attribute)

Mit `mode="field"` erscheint eine Auswahlliste mit einer Beschriftung darüber, passend zu den übrigen Einstellungsfeldern.

:::example {id="smart-components/language/field" label="Oberflächensprache als Formularfeld" preview=sandbox log="change" log_console=true log_open=false}
:::

### Im Formular

Mit `name` übermittelt das Feld den gewählten Sprachcode. Ein Zurücksetzen des Formulars stellt den ursprünglichen Wert wieder her. Deaktivierte Felder werden ausgelassen. Ein separates Eingabefeld ist überflüssig.

:::example {id="smart-components/language/form" label="Im Formular" preview=sandbox log="change" log_console=true log_open=false}
:::

### Mit JavaScript steuern

`select({value})` führt die Auswahl wie bei einer Betätigung aus, mit `reason: "api"`. Die Methode liefert `{outcome: 'applied', value}` oder `{outcome: 'refused', reason}`. Gründe sind `unknown` für einen unbekannten Code, `unchanged` für die bereits aktive Sprache, `disabled` für ein deaktiviertes Element und `prevented` für ein abgebrochenes `change`. `toggleMenu()` öffnet oder schließt das Menü in den Darstellungen `menu` und `search`.

:::example {id="smart-components/language/api" label="Mit JavaScript steuern" preview=sandbox log="change" log_console=true log_open=false}
:::

## Verwendung

### In der Kopfzeile

Platzieren Sie die Auswahl mit `size="1/2"` im Slot `tools` der [Website-Kopfzeile](/de/smart/composite/site-header/) neben einem gleich hohen Designumschalter.

```html
<sf-header-site>
  <sf-language slot="tools" languages="de en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### Im Einstellungsmenü

Bei wenig Platz in der Kopfzeile können Sie die Sprache zusammen mit Design und Textgröße im [Einstellungsmenü](/de/smart/navigation/settings/) mit `look="drill"` anbieten. Die Zeile zeigt die aktuelle Sprache und öffnet an derselben Stelle die Sprachliste. Werten Sie `sf-settings-changed` mit `id: "language"` aus und navigieren Sie zur entsprechenden Seite. Verwenden Sie wie bei `sf-language` die Eigenbezeichnungen der Sprachen.

:::example {id="smart-components/language/settings-menu" label="Sprache im Einstellungsmenü" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### In der Fußzeile

In der Fußzeile steht die Sprache neben anderen Links: `trigger="name"` zeigt den Namen der aktuellen Sprache als Link in Farbe und Größe seiner Umgebung, daher bestimmt der kleine Fußzeilentext auch seine Größe. Er öffnet dasselbe Menü wie die Schaltfläche in der Kopfzeile.

:::example {id="smart-components/language/footer" label="Sprache in der Fußzeile" preview=sandbox log="change" log_console=true log_open=false}
:::

### Rechtsläufige und linksläufige Schriften

Arabisch, Hebräisch, Persisch, Urdu und weitere von rechts nach links geschriebene Sprachen setzen `dir="rtl"`. Die Anordnung wird gespiegelt, der logische Zeilenanfang liegt rechts. Eine Website mit eigener Navigation kann die Richtung vor dem Wechsel in `detail.dir` von `change` ablesen.

:::example {id="smart-components/language/rtl" label="Arabisch" preview=sandbox log="change" log_console=true log_open=false}
:::

## Barrierefreiheit

- Die Schaltfläche trägt einen zugänglichen Namen aus Beschriftung und Eigenbezeichnung, etwa „Sprache: Deutsch“. Das sichtbare Kürzel wird nicht zusätzlich vorgelesen. Der Auslöser kündigt das Menü und seinen Öffnungszustand an.
- Die Inline-Liste ist eine mit `label` benannte Optionsgruppe, standardmäßig „Sprache“. Jede Option erhält ihr eigenes `lang`, damit Screenreader etwa „Deutsch“ deutsch aussprechen. Tab erreicht die gewählte Sprache. Pfeiltasten, Pos1 und Ende bewegen den Fokus. Eingabe oder Leertaste wählt aus.
- Das Menü übernimmt `label` als Namen. Jede Zeile ist ein Optionsmenüeintrag in der jeweiligen Sprache. Pfeiltasten navigieren, ein Buchstabe springt zum passenden Eintrag, Eingabe wählt aus, Escape schließt und gibt den Fokus zurück. Bei einem durchsuchbaren Menü erhält zuerst das Suchfeld den Fokus. Pfeil abwärts wechselt zu den Zeilen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `languages` | Zeichenfolge | leer | — | Sprachen als BCP-47-Codes, durch Leerzeichen oder Komma getrennt: „ru en de ar“, „pt-BR“. Jede wird in sich selbst und auf Englisch benannt: Die Namen der 56 unterstützten Sprachen liefert die Komponente mit (`data/names.json`, CLDR), jede andere benennt der Browser (`Intl.DisplayNames`). Ein gesetztes `published` tritt an seine Stelle, ein gesetztes `items` an die Stelle beider. |
| `published` | Zeichenfolge | leer | — | Veröffentlichte Sprachen der Website als Codes („en ru ar“; jeder ist eine Locale, ein Slug oder ein Alias des SIMAI-Sprachregisters): Umschalter nach §6 des Lokalisierungsstandards (1.10.0). Die Liste stammt aus dem Register (`SF.locales`, Kern): veröffentlichte Sprachen in der Reihenfolge des Registers, jede unter ihrem Namen aus dem Register in sich selbst, mit dem Slug des Registers als Adresssegment (zh-Hans – zh-hans) und der Schreibrichtung aus dem Register; ein Code, den das Register nicht kennt, wird übersprungen (Entscheidung des Eigentümers C278). Tritt an die Stelle von `languages`; ein gesetztes `items` tritt an die Stelle beider. Mit einem Kern, der das Register nicht veröffentlicht, werden die Codes wie `languages` gelesen. |
| `href` | Zeichenfolge | leer | — | Adresse der Website in jeder Sprache als Muster: `{code}` ist der BCP-47-Sprachcode, `{slug}` sein Adresssegment (Slug des Registers, `zh-hans`; sonst der Code in Kleinbuchstaben), `{path}` der Rest des Pfads dieser Seite. „/{code}/“ ergibt /ru/ und /en/; „/{slug}/{path}“ ist die Regel aus §6 des Lokalisierungsstandards (1.10.0): Auf /ru/framework/button/?tab=api#props führt die englische Zeile zu /en/framework/button/?tab=api#props – das Sprachsegment wird ersetzt, Pfadrest, Abfrage und Anker bleiben erhalten (beginnt der Pfad der Seite nicht mit einer Sprache, bleibt nichts erhalten). Eine Sprache mit eigenem `href` behält es. Zu einer Sprache mit Adresse wird navigiert, statt sie auf der Seite anzuwenden, und ihre Menüzeile ist ein echter Link: ein Anker mit diesem `href`, `hreflang` und `aria-current="page"` bei der Sprache, in der die Seite geöffnet ist. |
| `missing` | Zeichenfolge | leer | — | Codes der Sprachen ohne Übersetzung, etwa `ru fr`. Sie bleiben mit einem Hinweis auf die jeweilige Startseite im Menü. |
| `home` | Zeichenfolge | leer | — | Adresse der Startseite der Website in jeder Sprache als Muster mit `{code}` oder `{slug}` („/{slug}/“): Ziel einer Sprache aus `missing`. Fehlt es, führt eine fehlende Sprache zu ihrem eigenen `href`. |
| `mode` | Zeichenfolge | `auto` | `auto`, `inline`, `menu`, `search`, `field` | `auto`: ab zwei Sprachen Schaltfläche mit aktuellem Kürzel und Menü, ab acht mit Suche, mobil als Panel am unteren Rand. `inline`: segmentierte Auswahl für Einstellungen, mit Pfeiltasten, Eingabe und Leertaste. `field`: Formularfeld mit darüberliegender Beschriftung (`sf-dropdown`, C142 (8)). `menu` und `search` setzen die Menüform fest. Bei einer einzigen Sprache erscheint in allen Modi kein Bedienelement. |
| `inline-max` | Ganzzahl | `1` | ab 1 | Höchstzahl von Sprachen, die `auto` als segmentierte Auswahl darstellt. Beim Standard 1 (seit 1.4.0) gibt es keine automatische Inline-Liste: Ab zwei Sprachen erscheint die Menüschaltfläche. Für eine Einstellungsseite lässt sich `mode="inline"` ausdrücklich setzen. |
| `search-from` | Ganzzahl | `8` | ab 2 | Mindestanzahl von Sprachen für das Suchfeld im automatischen Menü. |
| `labels` | Zeichenfolge | `name` | `name`, `code` | Inline-Segmente zeigen Eigenbezeichnungen oder großgeschriebene Kürzel. Die zugänglichen Namen bleiben vollständig. Menü und Auslöser ändern sich nicht. Das frühere boolesche `compact` ist ein befristeter Alias für `labels="code"`. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe für Schaltfläche bzw. segmentierte Auswahl. Die Menüzeilen sind bis 1/2 32 px und ab 1 40 px hoch. 1/2 passt in den Slot `tools` von `sf-header-site`. |
| `trigger` | Zeichenfolge | `code` | `code`, `icon`, `name` | `code` zeigt Symbol, Kürzel und Pfeil. `icon` ist eine quadratische, zurückhaltend gestaltete Symbolschaltfläche mit lokalisiertem Namen und Tooltip. `name` zeigt die Eigenbezeichnung als ungefärbten Link in lokaler Textfarbe und Größe, mit Unterstreichung bei Überfahren, Aktivierung, Tastaturfokus und geöffnetem Menü. Der Link hat einen Fokusring, aber keinen Tooltip. Alle öffnen dasselbe Menü. Der Kern reserviert vor dem Laden von JavaScript Platz über `--sf-language--trigger`. |
| `shrink` | Zeichenfolge | `none` | `none`, `code` | Bei `code` darf die übergeordnete Leiste das Übersetzungssymbol ausblenden. Kürzel, Pfeil, zugänglicher Name und Tooltip bleiben. Bei `none` ist das ausgeschlossen. Eine `sf-header-site` mit automatischem Einklappen oder einer Stufe mit fit setzt `data-shrunk` vor dem Einklappen der Navigation. `icon`, `name`, `inline` und `field` werden nicht verkleinert. |
| `apply` | Zeichenfolge | `page` | `page`, `none` | Ohne Ziel-URL setzt `page` nach dem Ereignis die Seitensprache mit `SF.language.use(code)` und ändert `lang` und `dir` auf `<html>`. Bei `none` ändert sich nur der Wert. |
| `remember` | Zeichenfolge | leer | — | Speichert den Code als persönliche Einstellung unter `sf-language/<Name>` in `SF.Preferences` und `sf-pref:sf-language/<Name>` im lokalen Speicher. Ein registrierter Host erhält die Auswahl. Die Website übernimmt die Wiederherstellung vor der ersten Darstellung. Das Element zeigt die Sprache von `<html lang>`. |
| `label` | Zeichenfolge | — | — | Benennt Gruppe und Menü. Der Auslöser ergänzt die Eigenbezeichnung, etwa „Sprache: Deutsch“. Standard ist der Begriff „Sprache“ in der Seitensprache. |
| `name` | Zeichenfolge | leer | — | Formularfeldname, unter dem der Sprachcode übermittelt wird. Zurücksetzen stellt den ursprünglichen Wert wieder her. Deaktivierte Felder bleiben bei der Übermittlung außen vor. |
| `disabled` | boolesch | false | — | Deaktiviert Auslöser oder Umschalter. |
| `value` | Zeichenfolge | leer | — | Code der ausgewählten Sprache. Ohne Angabe wird `<html lang>` mit der Liste abgeglichen, zuerst der vollständige Code, dann die Primärsprache. Ohne Treffer gilt der erste Eintrag. |
| `items` | Array | `[]` | — | Liste mit `{code, label?, short?, href?, missing?}`. `label` überschreibt den Namen, `short` das Kürzel für Auslöser und `labels="code"`. `href` setzt die Zieladresse. `missing: true` kennzeichnet eine fehlende Übersetzung. Übergabe als Eigenschaft oder serverseitig eingebettetes JSON. Sobald die Liste einen Eintrag enthält, wird `languages` ignoriert. |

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
| `select(args: object\|string)` | Objekt | Wählt anhand des Codes und meldet `change` mit dem Grund `api`. Ablehnungsgründe: `unknown` bei unbekanntem Code, `unchanged` bei bereits aktiver Sprache, `disabled` beim deaktivierten Element und `prevented`, wenn die Seite das Ereignis abbricht. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | Sprache gewählt: Anforderung, die vor jeder Änderung gesendet wird. Abgebrochen – nichts ändert sich (der Umschalter springt zurück); eine Website, die selbst navigiert (Router, Docara-Seite, die den Pfad erhält), bricht ab und navigiert. Nicht abgebrochen – der Wert entspricht dem Code, `remember` speichert ihn, und das Element navigiert zu `href` (eine Menü-Linkzeile, die in einem neuen Tab geöffnet wird, sendet kein change) oder wendet mit `apply page` die Sprache auf die Seite an. Name zum Binden. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-language>`, Vertrag `smart.language`, Version `1.10.4` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Benannte Optionsgruppe. In der Inline-Liste erreicht Tab die Auswahl. Pfeiltasten, Pos1 und Ende bewegen den Fokus, Eingabe oder Leertaste wählt aus. Im Menümodus fokussiert Tab den Auslöser. Eingabe oder Leertaste öffnet, Pfeiltasten navigieren, ein Buchstabe springt zu einem Eintrag, Eingabe wählt aus und Escape schließt und gibt den Fokus zurück. Die gewählte Zeile bleibt sichtbar. Ohne Suchfeld erhält sie den Fokus, mit Suche zuerst das Feld. Pfeil abwärts wechselt vom Feld in die Liste. Auf Smartphones erhält beim Öffnen der durchsuchbaren Liste zunächst die gewählte Zeile den Fokus, damit die Tastatur geschlossen bleibt. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## Siehe auch

- [Website-Kopfzeile](/de/smart/composite/site-header/) bietet Platz für die Sprachauswahl.
- [Segmentierte Auswahl](/de/smart/actions/segmented/) stellt die Inline-Liste für zwei oder drei Sprachen bereit.
- [Kontextmenü](/de/smart/navigation/context-menu/) liefert die Darstellungen `menu` und `search`.
- Rezept: [Website-Kopfzeile](/de/recipes/navigate/site-header/)
