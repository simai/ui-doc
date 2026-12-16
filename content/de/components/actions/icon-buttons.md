---
title: "Symbolschaltflächen"
description: "Bieten Sie eine Aktion platzsparend als Schaltfläche an, deren sichtbare Beschriftung allein aus einem Symbol besteht."
profile: reference
---

# Symbolschaltflächen

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

Eine Symbolschaltfläche löst ohne sichtbare Textbeschriftung eine Aktion aus, etwa Bearbeiten, Löschen oder Einstellungen öffnen. Verwenden Sie sie bei wenig Platz und einem vertrauten Symbol. Wenn die Bedeutung des Symbols mehrdeutig ist, verwenden Sie eine [Schaltfläche](/de/components/actions/buttons/) mit Text.

## Beispiel

:::example {id="components/icon-buttons/overview" label="Symbolschaltfläche"}
:::

## HTML-Struktur

Verwenden Sie ein natives `<button type="button">` mit der Blockklasse `sf-icon-button` und den Klassen für Inhalt (`sf-icon-button--icon`), Darstellung (`sf-icon-button--default`), Farbschema (`sf-icon-button--primary`) und Größe (`sf-icon-button--size-1`). Darin steht das Symbol `<i class="sf-icon" aria-hidden="true">`.

- Versorgung `aria-label`. Es stellt die Schaltfläche nur zugänglichen Namen.
- Erscheinungs- und Schemafarben gelten nur mit der `sf-icon-button--icon` oder `sf-icon-button--close` Inhaltsklasse.
- Das Symbol skaliert mit dem Knopf. Es braucht keine eigene Größenklasse.

## Varianten

Die Knopf-Elemente werden durch unabhängige Achsen beschrieben: Ansicht, Schema, Inhalt, Größe, Radius und Segmente. An jeder Achse nimmt der Knopf ein Wert an.

### Darstellung

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [Klassenreferenz](#css-klassen)

Wie bei einem beschrifteten [button](/de/components/actions/buttons/) setzt das Aussehen den Schwerpunkt. Verwenden Sie `default` für die primäre Aktion, `tonal` für eine wichtige sekundäre Aktion und `outline` für eine sekundäre Aktion. Der leichteste Stil, `ghost`, zeigt einen Hintergrund nur auf Schwebe.

:::example {id="components/icon-buttons/variants" label="Varianten der Symbolschaltfläche"}
:::

### Ohne Hintergrund

`sf-icon-button--plain` • [Bezugsklasse](#css-klassen)

Die rahmenlose Symbolschaltfläche eignet sich für Aktionen innerhalb eines anderen Elements, etwa zum Einblenden eines Passworts, Leeren eines Felds, Öffnen eines Hilfetexts oder Kopieren eines Codeblocks. Sie bleibt in jedem Zustand ohne Hintergrund. Das Symbol wechselt von der gedämpften Farbe `--sf-on-surface-variant` beim Überfahren zu `--sf-on-surface`. Beim Drücken und im eingeschalteten Zustand ist es gefüllt und verwendet `--sf-primary`. Fokusring und Klickfläche entsprechen der gewöhnlichen Symbolschaltfläche derselben Größe. Diese Variante bleibt unabhängig von den Schemaklassen neutral. Verwenden Sie für farbige oder gefährliche Aktionen `ghost` oder `outline`. Auf Bedienfeldern und in Werkzeugleisten verwenden Sie eine Variante mit Hintergrund. In der Smart-Komponente wählen Sie `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="Schaltflächen ohne Hintergrund"}
:::

### Schalter

`sf-icon-button--toggle` • [Bezugsklasse](#css-klassen)

Diese dezente Umschaltfläche eignet sich für Ansichten, Bedienfelder und Favoriten. Das Symbol bleibt in beiden Zuständen ein Kontursymbol. Im ausgeschalteten Zustand fehlen Füllung und Rahmen, das Symbol verwendet `--sf-on-surface-icon`. Beim Überfahren hebt sich der Hintergrund um eine Oberflächenstufe ab. Im eingeschalteten Zustand (`aria-pressed="true"` oder `sf-icon-button--pressed`) kommen die Füllung `--sf-primary-container` und ein 1 px breiter Innenrahmen in `--sf-primary` hinzu. Die Größe bleibt gleich. Dadurch lässt sich der Zustand auch ohne Farbunterscheidung erkennen. Farb- und Statusklassen ändern diese neutrale Variante nicht. Für [sf-button-icon](/de/smart/actions/icon-buttons/) verwenden Sie `appearance="toggle"`.

:::example {id="components/icon-buttons/toggle" label="Schalter"}
:::

### Farbschema

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [Klassenreferenz](#css-klassen)

Das Farbschema kennzeichnet die Art der Aktion. `primary` hebt eine Aktion hervor, `on-surface` bleibt neutral und `on-surface-variant` ist noch dezenter. `danger` kennzeichnet Aktionen wie „Löschen“, die Daten entfernen oder nicht rückgängig gemacht werden können. Fragen Sie in einem [Dialog](/de/smart/overlays/modal/) nach und führen Sie die Aktion erst nach der Bestätigung aus. Setzen Sie während der Ausführung `loading`. So kann der Dialog den Fokus anschließend an die Schaltfläche zurückgeben. Mit `disabled` wäre das nicht möglich (siehe [Deaktiviert](#deaktiviert)).

:::example {id="components/icon-buttons/schemes" label="Kombinationen aus Darstellung und Farbschema"}
:::

`on-surface-variant` übernimmt Füllung und Rahmen von `on-surface`. Das Symbol verwendet die Farbe `--sf-on-surface-variant` und wechselt bei Hover zur dunkleren Farbe `on-surface`. Kombinieren Sie die Klasse mit `sf-icon-button--on-surface`. Bei `default` behält das Symbol die Farbe von `on-surface`, damit es sich auf der dunklen Fläche ausreichend abhebt.

| Position | Darstellung und Farbschema |
|:---|:---|
| Editor-Panel oder Werkzeugleiste | `ghost` + `on-surface` |
| Tabellenzeile oder Dialog-Header | `ghost` + `on-surface-variant` |
| Symbol in einem Feld, neben einer Überschrift oder in einem Codeblock | `plain` |
| Aktion in einem Listenkopf hinzufügen | `default` + `primary` |
| Löschen der Eintrag | `ghost` oder `outline` + `danger`, gefolgt von Bestätigung |

### Inhalt

`sf-icon-button--icon`, `sf-icon-button--close` • [Bezugsklasse](#css-klassen)

Verwenden Sie `sf-icon-button--icon` für ein Symbol aus der `sf-icon` Schriftart. Verwenden Sie `sf-icon-button--close` für eine mit `sf-close` gebaute [close glyph](/de/components/actions/close/). Die Klasse wendet die Schemafarbe auf die Glyphe an.

:::example {id="components/icon-buttons/content" label="Symbol und Schließen-Zeichen"}
:::

### Größe

Die Größen `1/3`, `1/2`, `1`, `2` und `3` passen die Bereiche der Schaltfläche und der Ikone an. Die Schaltflächengröße stimmt mit der Größe der Felder und Schaltflächen derselben Zeile überein.

:::example {id="components/icon-buttons/sizes" label="Größen der Symbolschaltfläche"}
:::

### Eckenradius

Die Schaltfläche verwendet den Semantischen Steuerradius (`radius-ui`). Verwenden Sie `radius-square` für quadratische Ecken oder `radius-rounded` für einen Kreisknopf. Icon-Tasten teilen nicht die `--sf-button-radius` Variable, die von beschrifteten Tasten verwendet wird. Setzen Sie die Radiusklasse auf jeder Symboltaste.

:::example {id="components/icon-buttons/radius" label="Eckenradius der Symbolschaltfläche"}
:::

### Segmente

`segment-start`, `segment-middle` und `segment-end` verbinden benachbarte Schaltflächen. Die inneren Ecken sind gerade und gemeinsame Kanten erhalten nur einen Rahmen. So lassen sich unabhängige Schalter wie Fett, Kursiv und Unterstrichen gruppieren. Geben Sie der Gruppe `role="group"` und einen gemeinsamen zugänglichen Namen. Meist setzt die [Schaltflächengruppe](/de/components/actions/button-group/) die Segmentklassen automatisch. Für eine exklusive Auswahl wie Textausrichtung oder Listenansicht verwenden Sie den [segmentierten Auswahlschalter](/de/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="Segmente"}
:::

## Zustände

Hover- und Druckzustand zeigt die Schaltfläche automatisch an.

### Gedrückt

Mit `active` und `aria-pressed="true"` bleibt die Umschaltfläche sichtbar gedrückt. Dies gilt für neutrale Varianten vom Typ `outline` oder `ghost` mit `on-surface` oder `on-surface-variant` sowie für die Variante ohne Hintergrund. Der eingeschaltete Zustand erhält eine dezente Füllung in der Primärfarbe und ein gefülltes Symbol (`sf-icon--filled`). Er ist dadurch auch ohne Farbunterscheidung erkennbar. Auf gefüllten, getönten, gefährlichen und primären Schaltflächen ändert `aria-pressed` die Darstellung nicht. Das Framework meldet in der Konsole, dass es sich um eine Aktionsschaltfläche handelt. Der zugängliche Name der Umschaltfläche bleibt gleich, den Zustand meldet `aria-pressed`.

:::example {id="components/icon-buttons/state-active" label="Gedrückt"}
:::

### Deaktiviert

Das native Attribut `disabled` stellt die Schaltfläche gedämpft dar und verhindert Fokus und Aktivierung. Die gleichnamige Klasse `disabled` schaltet nur die visuellen Effekte für Zeiger, Drücken und Fokus ab. Verwenden Sie während einer laufenden Aktion `loading`, `aria-busy="true"` und `aria-disabled="true"` und geben Sie das Ergebnis als Text aus. Mit `loading` ersetzt ein Ladeindikator das Symbol. Zeigereingaben werden unterbunden, der Fokus bleibt jedoch auf der Schaltfläche. Eingabe kann sie weiterhin aktivieren. Der Ereignishandler muss die Aktivierung daher ignorieren, solange `aria-busy` gesetzt ist. Das native `disabled` würde den Fokus auf `body` verschieben und verhindern, dass ein Bestätigungsdialog ihn beim Schließen zurückgibt.

:::example {id="components/icon-buttons/state-disabled" label="Deaktivierte Symbolschaltflächen"}
:::

### Fokus

Die Tabierung auf eine Schaltfläche zeigt einen `:focus-visible` Ring. Klicken mit einer Maus nicht. Das Beispiel verwendet die `focus-visible` Klasse, die CSS wie `:focus-visible` behandelt.

:::example {id="components/icon-buttons/state-focus" label="Symbolschaltflächen mit Tastaturfokus"}
:::

### Wird geladen

Mit `loading sf-icon-button-state-loading` erscheint ein [Ladeindikator](/de/components/feedback/spinner/) in der Größe des Symbols. Die Schaltfläche nimmt währenddessen keine Zeigereingaben an. Der Konstruktor fügt den Indikator automatisch ein. In eigenem HTML ersetzen Sie das Symbol durch den entsprechenden Block. Der zugängliche Name aus `aria-label` bleibt erhalten. `aria-busy="true"` meldet die laufende Aktion. Bei nativem `disabled` übernimmt der Indikator die Farbe der deaktivierten Schaltfläche. Ändern können Sie sie mit `--sf-loader--color`. Der [Indikator](/de/components/feedback/spinner/) erscheint als Kreisbogen, bei reduzierter Bewegung als vollständiger Ring mit 32 % Deckkraft.

:::example {id="components/icon-buttons/state-loading" label="Wird geladen"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="Aktualisieren">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

Laden auf allen Größen neben den normalen Buttons – im Abschnitt [Laden](/de/components/actions/buttons/#wird-geladen) der Buttons.

## Barrierefreiheit

- Nennen Sie sowohl die Aktion als auch ihr Objekt in `aria-label`, wie z.B. die Zeile für ein Papierkorb-Symbol löschen.
- Geben Sie die dekorative Ikone `aria-hidden="true"`.
- Halten Sie `aria-label`, auch wenn Sie eine `title` Tooltip liefern. Tastatur- und Touch-Benutzer können diesen Tooltip nicht sehen.
- Verwenden Sie `aria-pressed` für einen Toggle und stellen Sie ein Statusqueue unabhängig von Farbe zur Verfügung.
- Verwenden Sie native `disabled`, um die Schaltfläche zu deaktivieren.
- Logische Abstände und Segmentkanten spiegeln sich in rechts-links-Layouts.

## JavaScript

Das HTML für `sf-icon-button` funktioniert ohne Skript. Die Klasse `IconButtons` erzeugt aus den Parametern eine Schaltfläche. Unterstützt werden `icon`, `size`, `type` (`default`, `tonal`, `outline`, `ghost`, `plain`), `scheme`, `height` (`low`, `high`, `highest`), `radius`, `disabled` und `loading`. Bei `loading` ersetzen ein Ladeindikator, `aria-busy` und `disabled` die normale Darstellung und Bedienung. Attribute aus `attrs` werden übernommen. Die Komponente löst keine eigenen Ereignisse aus. `SF.Loader` steht beim Ereignis `sf-loader-init` auf `window` zur Verfügung. `SF.Loader.ready('IconButtons', callback)` übergibt die Klasse, sobald sie registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'Redigieren Sie die Linie'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-icon-button` |
| Bestandteile | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| Modifikatoren | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| Größen | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-icon-button`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-icon-button-background-color` | Ruhende Füllung. Hover, gedrückt, Fokus, und deaktivierte Zustände haben ihre eigenen Füllungen. | `var(--sf-primary)` (abhängig von Darstellung und Farbschema) |
| `--sf-icon-button-color` | Rest-Symbol und schließen Glyphenfarbe. Der deaktivierte Zustand liefert seine eigene. | `var(--sf-on-primary)` (abhängig von Darstellung und Farbschema) |
| `--sf-icon-button-border-color` | Ausruhende Randfarbe. Sichtbar, wenn die Randbreite Null übersteigt. | `transparent` (abhängig von Darstellung) |
| `--sf-icon-button-border-width` | Randbreite auf allen Seiten (`var(--sf-px)` für `outline` und `surface`). | `0` (abhängig von Darstellung) |
| `--sf-icon-button-radius` | Eckenradius. | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | Padding vor und nach dem Icon. | `var(--sf-ui-1--space-y-tightness-default)` (abhängig von Größe und Abstand) |
| `--sf-icon-button-padding-block` | Padding über und unter dem Symbol. | `var(--sf-ui-1--space-y-tightness-default)` (abhängig von Größe und Abstand) |
| `--sf-icon-button-pressed-background-color` | Füllen Sie für einen Toggle in seinem on-state (`pressed`, `aria-pressed="true"`). Hover, Presse und deaktivierte Stile haben Vorrang. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | Symbolfarbe eines Toggles in seinem Zustand. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-icon-button`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## Siehe auch

- [Knopf](/de/components/actions/buttons/)
- [Taste schließen](/de/components/actions/close/)
- [Knopfgruppe](/de/components/actions/button-group/)
- [Icon-Tasten intelligente Komponente](/de/smart/actions/icon-buttons/)
