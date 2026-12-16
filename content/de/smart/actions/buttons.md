---
title: "Schaltflächen"
description: "Löst Aktionen aus und unterstützt Ladezustände, Formulare, Menüs, Tastenkürzel und wechselnde Werte."
---

# Schaltflächen

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

Eine Schaltfläche löst eine Aktion aus, etwa Speichern, Senden oder das Öffnen eines Dialogs. Über Attribute legen Sie Darstellung, Farbe, Größe, Symbole und Ladeindikator fest. Verwenden Sie die Smart-Komponente, wenn die Schaltfläche in einer Vorlage oder aus einem Skript entsteht und sich ihr Zustand zur Laufzeit ändert.

Für statisches Markup siehe [klassenbasierte Schaltflächen](/de/components/actions/buttons/).

## Beispiel

:::example {id="smart-components/buttons/overview" label="Schaltflächen nebeneinander"}
:::

Für eine einfache Schaltfläche genügt eine Beschriftung:

```html
<sf-button text="Speichern"></sf-button>
```

Sie können den Text auch direkt in das Element schreiben oder ein untergeordnetes Element mit `slot="text"` verwenden.

## Geeignete Einsatzfälle

- **Schaltfläche oder Link.** Verwenden Sie zum Speichern, Senden oder Öffnen eines Dialogs eine Schaltfläche, zur Navigation einen Link. Siehe [Link als Schaltfläche](#link-als-schaltfläche).
- **Eine Hauptaktion pro Ansicht.** Geben Sie der wichtigsten Aktion `default`. Für andere Aktionen eignen sich `tonal`, `outline` oder `ghost`.
- **Mit einem Verb beschriften.** „Speichern“ oder „Bericht senden“ beschreibt die Folge besser als „OK“ oder „Ja“.
- **Folgenreiche Aktion.** Setzen Sie zum Löschen `status="danger"` und benennen Sie das betroffene Objekt, etwa „Projekt löschen“.

## Häufige Aufgaben

### Speichern mit Ladeindikator

Solange die Anfrage läuft, zeigt die Schaltfläche einen Ladeindikator und ignoriert weitere Aktivierungen.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### Löschen

Die rote Gefahrenfarbe `danger` und eine Beschriftung mit dem betroffenen Objekt kennzeichnen die unumkehrbare Aktion.

```html
<sf-button status="danger" icon-start="delete" text="Projekt löschen"></sf-button>
```

Für Löschaktionen eignen sich drei Darstellungen: `outline` für die Schaltfläche, die eine Bestätigung öffnet, das gefüllte `default` für die endgültige Zustimmung im Dialog und `ghost` mit einem Symbol für Aktionen in Listen oder Tabellenzeilen.

### Menüschaltfläche

`menu` • [Attributreferenz](#attribute)

Gibt es mehrere Aktionen ohne klare Hauptaktion, setzen Sie `menu`. Die Schaltfläche erhält einen Pfeil und öffnet darunter ein [Kontextmenü](/de/smart/navigation/context-menu/). Bei Auswahl meldet sie `sf-button-select` mit `{id, entry}`. Sie löst kein `sf-button-press` aus. Übergeben Sie die Einträge in der Eigenschaft im Format des Kontextmenüs.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Excel-Tabelle', icon: 'table_view'},
  {id: 'csv', text: 'Text mit Trennzeichen', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="Dateiformat wählen" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### Geteilte Schaltfläche

`split`, `menu` • [Attributreferenz](#attribute)

Bei einer häufigen Aktion mit selteneren Alternativen verwenden Sie eine geteilte Schaltfläche. Der beschriftete Teil löst `sf-button-press` aus. Der Pfeil öffnet das Menü mit den Alternativen, deren Auswahl `sf-button-select` meldet. Führen Sie die Hauptaktion nur im ersten Teil. Beide Teile sind gleich hoch, bündig verbunden, mit 1 px getrennt und nacheinander per Tastatur erreichbar.

Die Teilung ist für primäre Schaltflächen (`default` mit `primary`) und normale Schaltflächen (`outline` mit `on-surface`) vorgesehen. Zwei gleich häufige Aktionen erhalten zwei Schaltflächen. Ohne häufigste Aktion eignet sich eine Menüschaltfläche.

:::example {id="smart-components/buttons/split" label="Produkt hinzufügen oder mit Alternativen speichern" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### Link als Schaltfläche

Bei der Navigation bleibt das Element trotz Schaltflächenoptik ein Link. Eingabe folgt dem Ziel, der Browser kann es in einem neuen Tab öffnen und zeigt die Adresse beim Überfahren an. Das Beispiel protokolliert die Adresse und fängt die Navigation ab.

:::example {id="smart-components/buttons/link" label="Links" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/de/guide/" appearance="outline" text="Handbuch"></sf-button>
```

Relative Pfade, Sprungmarken, HTTP- und HTTPS-Adressen sowie E-Mail- und Telefonlinks werden als Links gerendert. Andere Protokolle wie FTP lassen das Element eine Schaltfläche bleiben. Gesperrte oder ladende Links haben keine Zieladresse.

### Formular absenden

Wie eine native Absende-Schaltfläche übermittelt die Komponente ihren Namen und Wert mit dem Formular.

:::example {id="smart-components/buttons/form" label="Formular" preview=sandbox log_console=true log_open=false}
:::

Setzen Sie `native-type="submit"`, um das Formular abzusenden. Der Standardtyp `button` sendet es nicht ab.

## Darstellung

Darstellungsform, Farbe, Größe und Form werden getrennt eingestellt. Geben Sie für jedes Attribut einen Wert an.

### Darstellungsformen

`appearance` • Standardwert `default` • [Attributreferenz](#attribute)

Die Darstellungsform vermittelt die Bedeutung einer Aktion gegenüber ihren Nachbarn.

:::example {id="smart-components/buttons/appearance" label="Darstellungsformen" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `default` | Hauptaktion der Ansicht, üblicherweise nur einmal. |
| `tonal` | Sanft betonte, wichtige Nebenaktion. |
| `outline` | Normale Nebenaktion wie Zurück oder Bearbeiten. |
| `ghost` | Dezente Aktion ohne Fläche oder Rahmen, bis der Zeiger darüber steht. Für Abbrechen oder Aktionen neben Text und in Tabellenzeilen. |
| `plain` | Auch beim Überfahren ohne Fläche und Rahmen. Für dezente Textaktionen neben anderen Texten oder Feldern. Beim Überfahren wird die Beschriftung unterstrichen. |

Auf Werkzeugleisten, farbigen Flächen oder Bildern eignet sich `tonal` mit `scheme="on-surface"`.

Für reine Symbolaktionen, die auch beim Überfahren ohne Hintergrund bleiben sollen, etwa ein Zahnrad im Tabellenkopf, verwenden Sie eine [Symbolschaltfläche](/de/smart/actions/icon-buttons/) mit `appearance="plain"`.

### Farbe und Status

`scheme`, `status` • Standardwert `scheme="primary"` • [Attributreferenz](#attribute)

Die Farbe unterscheidet eine hervorgehobene von einer neutralen Aktion. Der Status kennzeichnet eine gefährliche Aktion.

:::example {id="smart-components/buttons/scheme" label="Farben" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `primary` | Hervorgehobene Aktion. |
| `on-surface` | Neutrale Aktion neben einer Hauptaktion, etwa dezentes Abbrechen oder ein Element der Werkzeugleiste. |
| `on-surface-variant` | Schaltfläche neben Feldern, etwa Suchen mit `outline` oder `tonal`. Mit `default` entspricht das Aussehen `on-surface`. |

`status="danger"` ersetzt jedes Farbschema durch die rote Fehlerfarbe für unumkehrbare oder zerstörerische Aktionen. Das Verhalten bleibt das einer normalen Schaltfläche.

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Wählen Sie die Größe passend zu benachbarten Feldern und zur verfügbaren Zeilenhöhe.

:::example {id="smart-components/buttons/sizes" label="Größen" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `1/3` | Besonders enge Bereiche wie Tabellenzellen. |
| `1/2` | Werkzeugleisten und kompakte Formulare. |
| `1` | Formulare, Dialoge und Panels. |
| `2` | Deutlich hervorgehobene Seitenaktion. |
| `3` | Hauptaktion auf einer leeren Ansicht oder Startansicht. |

Felder und Schaltflächen derselben Stufe sind gleich hoch. Verwenden Sie in einer Zeile dieselbe Größenstufe.

### Höhe

`height` • Standardwert `default` • [Attributreferenz](#attribute)

Die Höhe lässt sich unabhängig von der durch `size` bestimmten Schrift- und Symbolgröße setzen. So können Sie die Schaltfläche an höhere oder niedrigere Nachbarn anpassen oder sie betonen, ohne die Beschriftung zu vergrößern.

:::example {id="smart-components/buttons/height" label="Höhe" preview=inline}
:::

| Wert | Höhe bei `size="1"` | Einsatz |
|:---|:---|:---|
| `low` | 32 | Dichte Tabellen und Werkzeugleisten. |
| `default` | 40 | Die meisten Einsatzorte. |
| `high` | 48 | Hervorgehobene einzelne Aktion. |
| `highest` | 56 | Größte einzeln stehende Aktion. |

Der horizontale Innenabstand wächst mit der Höhe, damit der Abstand zwischen Rand und Symbol ausgewogen bleibt. In kompakten Bereichen (`data-sf-density="compact"`) fällt jede Stufe eine Stufe kleiner aus. Das Attribut ergänzt die zugrunde liegende CSS-Klasse `sf-button--height-{value}`. Siehe [Höhe klassenbasierter Schaltflächen](/de/components/actions/buttons/).

### Eckenradius

`radius` • [Attributreferenz](#attribute)

Stimmen Sie die Ecken auf benachbarte Bedienelemente ab.

:::example {id="smart-components/buttons/radius" label="Eckenradius" preview=inline}
:::

`square` ergibt rechte Ecken, `rounded` vollständig abgerundete Enden. Ohne Angabe gilt der Standardradius für Bedienelemente.

### Gesamte Breite

`full-width` • Standardwert aus • [Attributreferenz](#attribute)

Füllt die Containerbreite und zentriert Symbol und Beschriftung. Das eignet sich für schmale Spalten, etwa Anmeldeformulare, mobile Karten oder Panels mit untereinander angeordneten Aktionen.

:::example {id="smart-components/buttons/full-width" label="Gesamte Spaltenbreite" preview=inline}
:::

Die Höhe bleibt gleich. Ohne dieses Attribut passt sich die Schaltfläche dem Text an.

### Symbole

`icon-start`, `icon-end` • [Attributreferenz](#attribute)

Ein Symbol vor oder hinter dem Text macht die Aktion schneller erkennbar.

:::example {id="smart-components/buttons/icons" label="Symbole" preview=inline}
:::

| Attribut | Position | Einsatz |
|:---|:---|:---|
| `icon-start` | Vor der Beschriftung | Wiedererkennbare Aktionen wie Herunterladen oder Hinzufügen. |
| `icon-end` | Nach der Beschriftung | Navigation oder weitere Inhalte, etwa Weiter oder Mehr. |

```html
<sf-button text="Bericht herunterladen" icon-start="download"></sf-button>
```

Für ein einzelnes Symbol setzen Sie `icon` und bestimmen die Seite mit `icon-position`. Eigene Grafiken können Sie in `slot="icon-start"` oder `slot="icon-end"` einsetzen. Zur Verwendung ohne Beschriftung siehe [Symbolschaltflächen](/de/smart/actions/icon-buttons/).

### Schaltflächengruppe

`segment` • [Attributreferenz](#attribute)

Ordnen Sie zusammengehörige Aktionen bündig an, sodass die Gruppe als zusammenhängendes Bedienelement mit mehreren Teilen erkennbar ist.

:::example {id="smart-components/buttons/segments" label="Schaltflächengruppen"}
:::

| Wert | Einsatz |
|:---|:---|
| `start` | Erste Schaltfläche der Gruppe. |
| `middle` | Zwischen erster und letzter Schaltfläche. |
| `end` | Letzte Schaltfläche der Gruppe. |

Versehen Sie den Container mit `role="group"` und einem gemeinsamen `aria-label`. `segment` gruppiert unabhängige Aktionen. Für die Auswahl genau einer Option verwenden Sie die [segmentierte Auswahl](/de/smart/actions/segmented/) mit integrierter Zustandsverwaltung, Tastaturbedienung und `change`-Ereignis.

## Zustände

Überfahren, Drücken und Fokus werden automatisch dargestellt. Weitere Zustände setzen Sie mit Attributen.

### Gesperrt

`disabled` • [Attributreferenz](#attribute)

Die gesperrte Schaltfläche zeigt an, dass eine Aktion derzeit nicht verfügbar ist.

:::example {id="smart-components/buttons/state-disabled" label="Gesperrte Aktionen" preview=inline}
:::

Sie ignoriert Aktivierungen und entfällt aus der Tabulatorreihenfolge. Erklären Sie den Grund bei Bedarf im Text daneben.

### Ladevorgang

`loading` • [Attributreferenz](#attribute)

Während die Aktion läuft, erscheint ein Ladeindikator und die Schaltfläche ignoriert wiederholte Aktivierungen.

:::example {id="smart-components/buttons/loading" label="Ladevorgang" preview=inline}
:::

| Schaltfläche | Position des Ladeindikators |
|:---|:---|
| Mit Symbol | Ersetzt das vordere Symbol. Fehlt dieses, wird das hintere ersetzt. |
| Ohne Symbol | Über der Beschriftung. Die Breite bleibt erhalten. |
| [Nur Symbol](/de/smart/actions/icon-buttons/) | Anstelle des Symbols. |

Der Ladeindikator skaliert mit der Schaltfläche:

:::example {id="smart-components/buttons/loading-sizes" label="Ladeindikatoren nach Größe" preview=inline}
:::

Der [Ladeindikator](/de/smart/feedback/spinner/) besteht aus einem Kreisbogen.

### Ein- und ausschalten

`pressed`, `text-pressed` • [Attributreferenz](#attribute)

Verwenden Sie eine Umschaltfläche etwa für Fettschrift oder Favoriten.

:::example {id="smart-components/buttons/toggle" label="Umschalten" preview=sandbox log_console=true log_open=false}
:::

`pressed` aktiviert die Umschaltfläche, `pressed="false"` schaltet sie aus. Ohne dieses Attribut verhält sie sich wie eine gewöhnliche Schaltfläche. Die Seite setzt den neuen Zustand.

Beschreibt die Beschriftung den Zustand, setzen Sie `text-pressed`. So wird „Zu Favoriten hinzufügen“ nach der Aktivierung zu „In den Favoriten“. Die gedrückte Darstellung bleibt erhalten, der Screenreader liest den neuen Namen.

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="Fett"></sf-button>
<sf-button pressed="false" icon-start="star" text="Zu Favoriten hinzufügen" text-pressed="In den Favoriten"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Zwischen Werten wechseln

`cycle`, `theme-cycle`, `value` • [Attributreferenz](#attribute)

Eine Schaltfläche kann mehrere Werte durchlaufen und nach dem letzten zum ersten zurückkehren, etwa für Wiedergabetempo, Sortierung oder Farbschema. Im Beispiel erscheint bei jeder Änderung ein `change`-Ereignis im Protokoll. Die Geschwindigkeitswahl zeigt den aktuellen Wert neben einem gemeinsamen Symbol. Die Sortierung verwendet für jeden Wert ein eigenes Symbol.

:::example {id="smart-components/buttons/cycle" label="Geschwindigkeit und Sortierung" preview=sandbox log_console=true log_open=false}
:::

Die Schaltfläche für das Farbschema ändert normalerweise die gesamte Seite. Hier ist ihr Wirkungsbereich auf das Beispiel beschränkt.

:::example {id="smart-components/buttons/cycle-theme" label="Farbschema wechseln" theme_switch=true log_console=true log_open=false}
:::

`cycle` enthält Einträge mit `{value, label, icon, pressed?}`. `value` bezeichnet den aktuellen Eintrag. Beschriftung und Symbol zeigen den Wert, der Tooltip nennt den aktuellen und nächsten Wert. Mit eigenem `icon` zeigt der Eintrag nur das Symbol, behält seine Beschriftung aber im zugänglichen Namen. Wählen Sie unterscheidbare Symbole. Ohne `icon` erscheint die Beschriftung als Text. `icon-start` setzt ein gemeinsames Symbol, `aria-label` einen Namenszusatz wie „Geschwindigkeit: 1,5×“. Mit `pressed: true` erhält ein Eintrag die gedrückte Darstellung. Die Aktivierung löst `change` mit `{previous, value, item}` aus.

```html
<sf-button icon-start="speed" aria-label="Geschwindigkeit" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1,5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` wechselt die Seitendarstellung. Ein leeres Attribut durchläuft drei Einstellungen einschließlich der Systemvorgabe und beginnt mit dem Gegenstück zum aktuell sichtbaren Schema. `theme-cycle="light dark"` wechselt ausschließlich zwischen Hell und Dunkel. Im Zyklus sind `pressed` und `text-pressed` ohne Wirkung.

## Tastenkürzel

`shortcut`, `shortcut-listen` • [Attributreferenz](#attribute)

Das Kürzel erscheint auf der Schaltfläche. Mit `shortcut-listen` kann es die Aktion auslösen. Drücken Sie im Beispiel Alt+K (⌥ K auf dem Mac), um die Suche zu aktivieren und das Ereignis zu protokollieren.

:::example {id="smart-components/buttons/shortcut" label="Tastenkürzel" preview=sandbox log_console=true log_open=false}
:::

| Schreibweise | Auf dem Mac | Auf anderen Systemen |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

Trennen Sie die Bestandteile mit `+` und schreiben Sie die eigentliche Taste zuletzt. `mod` bedeutet Cmd auf dem Mac und Strg auf anderen Systemen. Für die Darstellung siehe [Tastenkappen](/de/components/content/kbd/).

| Schreibweise | Tasten |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | Zusatztasten. |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Eingabe, Escape, Tab, Leertaste, Rücktaste, Entfernen. |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | Pfeiltasten und Seitennavigation. |
| `plus` | Plustaste. |

Kürzel ohne Zusatztaste wie `/` bleiben beim Tippen in ein Eingabefeld ohne Wirkung.

## Mit JavaScript verwenden

Erstellen und konfigurieren Sie die Schaltfläche in JavaScript wie jedes andere Element und registrieren Sie Ereignishandler am Element.

### Aktivierung

Reagieren Sie auf die Aktivierung mit `sf-button-press`.

| Interaktion | `sf-button-press` | `click` |
|:---|:---|:---|
| Klick, Eingabe oder Leertaste auf Schaltfläche oder Link | ja | ja |
| Tastenkürzel mit `shortcut-listen` | ja | ja |
| Aufruf von `click()` am Host | nein | ja |
| Klick auf einen gesperrten Link | nein | ja |
| Gesperrte oder ladende Schaltfläche oder ladender Link | nein | nein |

`detail` ist bei `sf-button-press` ein leeres Objekt. Mit `onClick(handler)` abonnieren Sie `click`.

### Eigenschaften und Methoden

Häufig verwendete Eigenschaften finden Sie unten. Zu jedem Attribut gehört außerdem eine gleichnamige camelCase-Eigenschaft. Siehe [Attribute](#attribute).

| Eigenschaft | Bedeutung |
|:---|:---|
| `loading`, `disabled` | Boolesche Zustände für laufende und gesperrte Aktionen. |
| `pressed` | `true`, `false` oder `undefined`, wenn die Schaltfläche kein Schalter ist. |
| `text` | Beschriftung. |
| `dataAttributes` | `data-*`-Attribute des Hostelements. Beispielsweise entspricht `data-add` dem Schlüssel `.add`. |

Siehe [Methodenreferenz](#methoden).

```js
const button = await SF.createAsync('button', {
  text: 'Exportieren',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## Barrierefreiheit

Die Beschriftung benennt die Schaltfläche. Reine Symbolschaltflächen brauchen ein `aria-label`. Siehe [Symbolschaltflächen](/de/smart/actions/icon-buttons/).

```html
<sf-button-icon icon="close" aria-label="Schließen"></sf-button-icon>
```

Der Tastaturfokus liegt auf der inneren Schaltfläche. Tab erreicht sie, Eingabe oder Leertaste aktiviert sie. Zum programmgesteuerten Fokussieren verwenden Sie die Methode des Hostelements:

```js
document.querySelector('sf-button').focus();
```

Erklären Sie den Grund für eine nicht verfügbare Aktion und verknüpfen Sie die Erklärung mit der Schaltfläche:

```html
<sf-button text="Senden" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">Geben Sie zum Senden eine Adresse ein.</p>
```

Eine Schaltfläche, die ein Menü oder ein Panel öffnet, meldet dessen Zustand:

```js
menuButton.expanded = true; // aria-expanded="true" auf der inneren Schaltfläche
```

Die gezeichneten Tastenkappen bleiben für Screenreader verborgen. Das Kürzel wird automatisch über `aria-keyshortcuts` bekannt gegeben. Gefährliche Aktionen erhalten neben der roten Farbe eine aussagekräftige Beschriftung. Siehe [Löschen](#löschen).

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe von `1/3` (kleinste) bis `3` (größte). |
| `height` | Zeichenfolge | `default` | `low`, `default`, `high`, `highest` | Steuert die Höhe unabhängig von der internen Größenstufe nach C27. Schrift und Symbole behalten ihre Größe. Bei Größe 1 ergeben sich 32, 40, 48 oder 56 px. Die Innenabstände folgen der Höhe. Auf breiten Bildschirmen gelten für low/default/high/highest folgende Pixelwerte: 1/3: 24/28/32/40, 1/2: 28/32/40/48, 1: 32/40/48/56, 2: 40/48/56/68, 3: 48/56/68/80. Mobil: 1/3: 20/24/28/36, 1/2: 24/28/36/44, 1: 28/36/44/52, 2: 36/44/52/64, 3: 44/52/64/76. Der seitliche Abstand wächst um die halbe Höhendifferenz. Bei kompakter Dichte wird zuerst die Größenstufe reduziert, danach greift die Höhenwahl. Nicht unterstützte Werte ergeben die Standardhöhe mit einmaliger Konsolenwarnung. |
| `appearance` | Zeichenfolge | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | Darstellung: `default` gefüllt, `tonal` getönt, `outline` mit Rahmen, `ghost` im Ruhezustand ohne Hintergrund und Rahmen oder `plain` vollständig ohne Fläche. Bei `plain` wird die Beschriftung beim Überfahren unterstrichen. Für ein einzelnes Symbol verwenden Sie sf-button-icon. Bei plain bleibt die Schaltfläche inhaltsbreit, transparent und rahmenlos. Ihr Text verwendet die ghost-Farbe und wird bei Hover, Aktivierung, Tastaturfokus und geöffnetem Menü unterstrichen. Das frühere `link` entspricht ghost. Für echte Links verwenden Sie href. Bis 2027-01-01 ergibt das alte surface die Darstellung tonal mit on-surface und einmaliger Warnung pro Seite. Gefährliche Aktionen verwenden default, outline oder ghost. Tonal und surface mit danger werden bis dahin als outline dargestellt. |
| `scheme` | Zeichenfolge | `primary` | `primary`, `on-surface`, `on-surface-variant` | Farbfamilie. `on-surface-variant` übernimmt Fläche und Rahmen von `on-surface`, setzt für Text und Symbol aber den gedämpfteren Wert `--sf-on-surface-variant`. Bei `default` entspricht es `on-surface`. Der frühere Wert secondary ergibt bis 2027-01-01 on-surface und eine einmalige Warnung pro Seite. Für Abzeichen, Reiter und Segmente behält Core secondary bei. Statusfarben haben Vorrang vor dem Schema. |
| `status` | Zeichenfolge | leer | leer, `danger` | `danger` für Lösch-, Verwerf- und andere unumkehrbare Aktionen. Verwendet die Gefahrenfarben und bleibt sonst eine gewöhnliche Schaltfläche. Der frühere Statusname lautet error. Unterstützt wird nur danger. Andere Werte, auch success, warning und info, ergeben keine Statusdarstellung und eine einmalige Warnung pro Seite. |
| `text-position` | Zeichenfolge | `center` | `start`, `center`, `end`, `justify` | Ausrichtung bei zusätzlicher Breite: Anfang, Mitte oder Ende. |
| `text` | Zeichenfolge | leer | — | Sichtbare Beschriftung, etwa „Speichern“. |
| `segment` | Zeichenfolge | leer | leer, `start`, `middle`, `end` | Position in einer bündigen Gruppe. `start`, `middle` und `end` begradigen die aneinanderliegenden Ecken. Bei einer einzelnen Schaltfläche weglassen. |
| `icon` | Zeichenfolge | leer | z. B. `home`, `settings`, `search`, `edit`, `check`, `close` | Name des Symbols, etwa `edit`. |
| `icon-start` | Zeichenfolge | leer | z. B. `home`, `settings`, `search`, `edit`, `check`, `close` | Symbol vor dem Text, etwa `add`. |
| `icon-end` | Zeichenfolge | leer | z. B. `home`, `settings`, `search`, `edit`, `check`, `close` | Symbol nach dem Text, etwa `arrow_forward`. |
| `icon-position` | Zeichenfolge | `start` | `start`, `end` | Position des mit `icon` gesetzten Symbols: `start` oder `end`. |
| `radius` | Zeichenfolge | leer | leer, `default`, `square`, `rounded` | `square` begradigt die Ecken. `rounded` rundet die Enden vollständig ab. |
| `full-width` | boolesch | nein | — | Füllt die Containerbreite wie bei sf-segmented. Inhalt und Symbol bleiben zentriert, die Höhe bleibt gleich. Ohne Attribut richtet sich die Breite nach der Beschriftung. |
| `overflow` | Zeichenfolge | `wrap` | `wrap`, `truncate` | Verhalten bei Platzmangel wie bei sf-list-description. `wrap` erhält die Beschriftung mit Umbruch. `truncate` kürzt sie mit Auslassungszeichen, der vollständige Text bleibt zugänglich. Die kleinere Breite aus max-width und Containerbreite begrenzt die Zeile. Symbole, Menüpfeil und Tastenkappen behalten ihre Größe. Bei gekürzter Beschriftung zeigt ein Framework-Tooltip beim Überfahren oder Fokussieren den vollständigen Text bzw. das gesetzte title. Der native Titel-Tooltip entfällt. Passt die Beschriftung vollständig, erscheint kein solcher Tooltip. |
| `max-width` | Zeichenfolge | leer | — | Maximale Breite für `overflow="truncate"`, etwa in rem oder vw oder als CSS-Ausdruck wie `min()`. Auch var(--sf-...) ist möglich. Das Attribut überschreibt --sf-button-max-width am Element oder Vorfahren. Ohne expliziten Wert gilt die Variable, sonst die Containerbreite. Werte mit Semikolon, geschweiften Klammern, spitzen Klammern, doppeltem Anführungszeichen oder umgekehrtem Schrägstrich werden abgewiesen. |
| `loading` | boolesch | nein | — | Zeigt einen Ladeindikator in Symbolgröße anstelle des vorderen oder, falls dieses fehlt, des hinteren Symbols. Ohne Symbol erscheint der Indikator über der Beschriftung. Die Breite bleibt erhalten. Währenddessen ist die Aktion gesperrt. |
| `disabled` | boolesch | nein | — | Sperrt die Schaltfläche. |
| `native-type` | Zeichenfolge | `button` | `button`, `submit`, `reset` | Nativer Typ: `button`, `submit` oder `reset`. |
| `form` | Zeichenfolge | leer | — | ID des Formulars zum Absenden oder Zurücksetzen. So kann die Schaltfläche etwa in der Fußzeile eines Assistenten außerhalb des Formulars stehen. Bei Links ohne Wirkung. |
| `name` | Zeichenfolge | leer | — | Name, unter dem der Wert der Schaltfläche mit dem Formular übertragen wird. |
| `value` | Zeichenfolge | leer | — | Formularwert unter `name`, etwa `next` oder `skip`. Im Zyklus bezeichnet er den aktuellen Eintrag. |
| `href` | Zeichenfolge | leer | — | Zieladresse für die Navigation. Relative Pfade, Sprungmarken, HTTP(S), E-Mail und Telefon sind zulässig. Andere Protokolle belassen die Schaltfläche als solche. Links ignorieren `native-type`, `expanded` und `pressed`. Gesperrte oder ladende Links können nicht navigieren. |
| `target` | Zeichenfolge | leer | — | Linkziel wie bei einem nativen Link. `_blank` öffnet einen neuen Tab. Ohne Wirkung bei Schaltflächen. |
| `rel` | Zeichenfolge | leer | — | Linkbeziehung. Bei `target="_blank"` ohne explizites `rel` setzt die Komponente `noopener noreferrer`. Bei Schaltflächen ohne Wirkung. |
| `shortcut` | Zeichenfolge | leer | — | Tastenkürzel am Ende der Schaltfläche – dezente Tasten der Komponente kbd in der Farbe der Beschriftung: Bestandteile mit + trennen, zum Beispiel `mod+k` (⌘K auf dem Mac, Strg K auf anderen Systemen), `shift+mod+p` (⇧⌘P, Strg Umschalt P), `shift+/`, `/` oder `escape`. `mod` bedeutet Cmd auf Apple-Plattformen und Strg auf allen anderen. Dies ist der einzige Eingang: Die Seite gestaltet die Tasten nicht. Wird auch in `aria-keyshortcuts` der inneren Schaltfläche geschrieben. Die id einer in `SF.shortcuts` registrierten Aktion (`block.duplicate`) zeigt die Tasten dieser Aktion. Leer – keine Tasten. |
| `shortcut-listen` | boolesch | nein | — | Die Schaltfläche hört auf ihr Kürzel auf der Seite und wird dadurch wie per Klick ausgelöst, über das gemeinsame Register der Seite (`SF.shortcuts`): Von zwei Schaltflächen mit demselben Kürzel wird nur die spätere der auslösbaren betätigt. Ein Kürzel, das ein Zeichen eingibt, wird nicht gehört, solange der Fokus in einem bearbeitbaren Feld liegt; eine Aktions-id wird angezeigt, aber nicht abgehört. |
| `shrink` | Zeichenfolge | `none` | `none`, `icon` | Gibt an, ob die Beschriftung bei Platzmangel zugunsten eines Symbols entfallen darf. Mit icon kann die übergeordnete Leiste sie zu einer quadratischen Symbolschaltfläche in ghost-Darstellung bei gleicher Höhe zusammenziehen. Name und aria-keyshortcuts bleiben erhalten, ein Framework-Tooltip zeigt Name und Tastenkürzel. Der Name stammt aus der Beschriftung oder aria-label. Mit none bleibt die volle Breite erhalten. sf-header-site mit collapse="auto" setzt vor dem Einklappen der Navigation den Hostzustand data-shrunk. Das Zusammenziehen erfordert ein Symbol. |
| `expanded` | boolesch | nein | — | Gibt für ein gesteuertes Menü oder Panel den ausgeklappten Zustand an. Mit `true` wird „erweitert“, mit `false` „reduziert“ angekündigt. Ohne dieses Attribut erfolgt keine Ansage. |
| `pressed` | boolesch | nein | — | Zustand einer Umschaltfläche. `true` oder das leere Attribut bedeutet eingeschaltet, `false` ausgeschaltet. Ohne Attribut ist die Schaltfläche kein Schalter. Für eine einzelne Auswahl aus mehreren Optionen verwenden Sie sf-segmented. Die innere Schaltfläche meldet aria-pressed. Eingeschaltete neutrale outline- oder ghost-Schaltflächen erhalten primary-container, die passende Textfarbe und ein gefülltes Symbol. Outline behält den Rahmen. Default verwendet die gedrückte Farbstufe des jeweiligen Schemas und ein gefülltes Symbol. Andere Darstellungen behalten ihr Erscheinungsbild und aria-pressed und geben eine einmalige Warnung aus. |
| `text-pressed` | Zeichenfolge | leer | — | Alternative Beschriftung im eingeschalteten Zustand, etwa „In den Favoriten“. Die Beschriftung vermittelt dann den Zustand. |
| `theme-cycle` | Zeichenfolge | leer | — | Durchläuft Seitendarstellungen. Ohne Wert sind es Hell, Dunkel und System, beginnend mit dem Gegenstück zur sichtbaren Darstellung. `light dark` beschränkt die Folge auf zwei Werte. Verwendet contrast, light_mode und dark_mode mit lokalisierten Namen. Nach der aktuell entgegengesetzten Darstellung folgen die andere Darstellung und die Systemvorgabe. Das Attribut hat Vorrang vor cycle. |
| `split` | boolesch | nein | — | Mit `menu` entsteht eine geteilte Schaltfläche. Der Hauptteil löst `press` aus, der gleich hohe quadratische Pfeil öffnet das Menü mit den Alternativen. Beide Teile haben eigenen Fokus. Der Pfeil hat den Namen „Weitere Optionen: Beschriftung“. Das Menü öffnet sich unter dem Pfeil bündig zur Endseite. Eingabe, Leertaste und Pfeil nach unten öffnen es beim ersten, Pfeil nach oben beim letzten Eintrag. Escape schließt und gibt den Fokus an den Pfeil zurück. Die Teile liegen mit geraden Innenecken an einer 1-px-Naht. Bei ungeeigneter Darstellung oder Gefahrenschaltfläche entsteht mit einmaliger Warnung eine Menüschaltfläche. Ohne Einträge bleibt die gewöhnliche Schaltfläche erhalten. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name. Für eine Schaltfläche ohne Beschriftung erforderlich. |
| `cycle` | Liste | `[]` | z. B. `[{"value":"off","label":"aus","icon":"repeat"},{"value":"all","label":"gesamte Liste","icon":"repeat","pressed":true},{"value":"one","label":"ein Titel","icon":"repeat_one","pressed":true}]` | Folge aus `{value, label, icon, pressed?}`. Die Aktivierung wählt den nächsten Eintrag. Der zugängliche Name nennt den aktuellen, der Tooltip auch den nächsten Wert. Das Ereignis `change` enthält `{previous, value, item}`. Der neue Wert wird höflich angekündigt. Gleichzeitig gesetzte Attribute pressed und text-pressed bleiben mit einmaliger Warnung ohne Wirkung. |
| `menu` | Liste | `[]` | — | Einträge im Format von sf-menu-context: `{id, text, icon?, caption?, shortcut?, disabled?, status?}` sowie Trennlinien oder Überschriften. Ohne `split` öffnet die gesamte Schaltfläche das Menü. Eine Auswahl löst `sf-button-select` aus. Die Schaltfläche setzt aria-haspopup="menu" und aria-expanded und ergänzt expand_more am Ende, sofern kein eigenes icon-end vorliegt. Bei href oder aktivem Zyklus hat menu keine Wirkung und führt zu einer einmaligen Warnung. |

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
| `onClick(handler: function, options?: object\|boolean)` | Objekt | Abonniert `click` am Hostelement und gibt es zurück. |
| `onFocus(handler: function, options?: object\|boolean)` | Objekt | Abonniert `focusin` am Hostelement und gibt es zurück. |
| `onBlur(handler: function, options?: object\|boolean)` | Objekt | Abonniert `focusout` am Hostelement und gibt es zurück. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | Objekt | Abonniert `mouseenter` am Hostelement und gibt es zurück. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | Objekt | Abonniert `mouseleave` am Hostelement und gibt es zurück. |
| `setDisabled(nextValue?: boolean)` | Objekt | Sperrt die Schaltfläche (`true`) oder gibt sie frei (`false`). Gibt das Hostelement zurück. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-button-press` | leeres Objekt | Aktivierung per Klick, Eingabe, Leertaste oder `shortcut-listen`. Bei gesperrter oder ladender Schaltfläche entfällt das Ereignis. |
| `change` | `{ previous: string, value: string, item: object\|null }` | Nach einer Aktivierung hat die zyklische Schaltfläche ihren Wert gewechselt. Das Ereignis folgt auf `press`, steigt auf und meldet beim Farbschemawechsel dessen tatsächliche Anwendung. Gewöhnliche Schaltflächen lösen es nicht aus. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | Wahl eines Menüeintrags der Menü- oder geteilten Schaltfläche. Das Menü schließt, der Fokus kehrt zum Auslöser zurück. Das Ereignis steigt auf und überschreitet Shadow-DOM-Grenzen. Das interne `sf-menu-context-select` bleibt im Menü. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-button>`, Vertrag `smart.button` in Version `1.20.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Schaltfläche erkennbar. Beschriftung oder `aria-label` empfohlen. Tastatur: Tabulator, Eingabe, Leertaste, ↓, ↑ und Escape. |
| [Layoutdokument](/de/guide/layouts/building/smart-component/) | Knoten `smart.button`. Eigenschaften sind die dokumentierten Attribute außer `root-class`, `root-style`, `cycle` und `menu`. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### Hinweise zur Implementierung

**Datenattribute.** Das Hostelement reicht `data-*` an die innere Schaltfläche weiter. Dort liegen Abmessungen, Fokus und Aktivierung. Ein nur am inneren Element entferntes Attribut erscheint beim nächsten Rendern erneut. Entfernen Sie es mit `removeHostDataAttribute`.

```js
const inner = panel.querySelector('[data-action="save"]'); // innere Schaltfläche
const tag = inner.closest('sf-button');                    // Hostelement
tag.dataAttributes.action;                                 // 'save'
```

**Wert der Schaltfläche.** Die Eigenschaft `value` am Host enthält ein Objekt mit Schaltflächeneinstellungen. Das Formular verwendet das Attribut `value`.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — wird mit dem Formular übermittelt
```

**Weitere Attribute.** Attribute außerhalb der Referenz wie `title` und `aria-describedby` werden auf die innere Schaltfläche kopiert. Dokumentierte Attribute sowie `class`, `style`, `id` und `slot` bleiben auf dem Hostelement.

## Siehe auch

- [Symbolschaltflächen](/de/smart/actions/icon-buttons/) für Aktionen mit einem Symbol.
- [Segmentierte Auswahl](/de/smart/actions/segmented/) für eine Auswahl aus mehreren Optionen.
- [Klassenbasierte Schaltflächen](/de/components/actions/buttons/) für statisches Markup.
- [Ladeindikator](/de/smart/feedback/spinner/) für die Fortschrittsanzeige.
- [Tastenkappen](/de/components/content/kbd/) für Tastenkürzel.
- Rezepte (Englisch): [Auswahlkarten](/de/recipes/find/choice-cards/), [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/), [Datensatzkarte](/de/recipes/edit/record-card/), [Kopieren](/de/recipes/notify/copy/), [Listenende](/de/recipes/find/list-bottom/), [Dialog mit Formular](/de/recipes/edit/dialog-form/), [Bestellung abschließen](/de/recipes/edit/checkout/), [Markenfarben und Farbschemata](/de/recipes/edit/brand-theme/), [Werkzeugleiste über der Liste](/de/recipes/find/list-toolbar/), [Erste Schritte](/de/recipes/progress/onboarding-checklist/), [Erste Seitenansicht](/de/recipes/progress/first-paint/), [Einstiegsbereiche und Aktionen](/de/recipes/decorate/hero-and-promo/), [Leerer Bereich und erste Aktion](/de/recipes/progress/empty-state/), [Speichern und Formularfehler](/de/recipes/edit/save-and-errors/), [Datensatzliste](/de/recipes/find/resource-list/), [Benachrichtigungsliste](/de/recipes/notify/notifications/), [Löschen](/de/recipes/remove/delete/), [Filter im Seitenpanel](/de/recipes/find/filter-drawer/), [Einstellungsformular](/de/recipes/edit/settings-form/).
