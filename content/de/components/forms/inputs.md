---
title: "Textfelder"
description: "Erfassen Sie kurze einzeilige Werte wie Namen, E-Mail-Adressen, Passwörter und Suchbegriffe."
profile: reference
---

# Textfelder

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

Ein Textfeld erfasst einen kurzen einzeiligen Wert, etwa einen Namen, eine E-Mail-Adresse, ein Passwort oder einen Suchbegriff. Für mehrzeiligen Text verwenden Sie ein [mehrzeiliges Textfeld](/de/components/forms/textarea/), für eine Zahl mit Schrittweite die [Mengeneingabe](/de/components/forms/quantity/).

## Beispiel

:::example {id="components/inputs/overview" label="E-Mail-Feld mit Hinweis"}
:::

## HTML-Struktur

`label.sf-input` enthält die Beschriftung `sf-input-label`, den Rahmen `sf-input-field` mit dem nativen `<input>` und den Hinweis `sf-input-hint-text-wrap`. Für ein Fragezeichen neben der Beschriftung ist ein anderer Aufbau nötig, siehe [Feld mit Erläuterung zur Beschriftung](#feld-mit-erläuterung-zur-beschriftung).

- Verwenden Sie `<label class="sf-input">` mit einer Größenklasse, einer Erscheinungsklasse (`sf-input--bordered` oder `sf-input--filled`) und den `flex flex-col` Utilities. Das Skript findet Felder mit `label.sf-input`.
- Platzieren Sie `sf-input-text` in `sf-input-label` für das Label. Das Skript verknüpft es mit dem Feld mit `aria-labelledby`, verbindet den Hinweis über `aria-describedby` und weist dem Feld ein `id` zu, wenn es eines fehlt.
- `sf-input-field` zeichnet den Rahmen und hält alles in der Eingabezeile, einschließlich eines führenden Icons, des hinteren `sf-input-right` Textes oder eines Hinweissymbols.
- Der native `<input>` enthält den Wert `name`, Typ, `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength` und `pattern`. Der Browser validiert und übermittelt ihn ohne zusätzlichen Code.
- Verwenden Sie einen Platzhalter für ein Beispiel des Formats. Bewahren Sie ein separates Etikett auf.

## Varianten

### Darstellung

`sf-input--bordered`, `sf-input--filled` • [Bezugsklasse](#css-klassen)

Verwenden Sie `sf-input--bordered` für einen dünnen Rand vor dem Seitenhintergrund oder `sf-input--filled` für eine klangliche Oberfläche in dichten Formen und Platten. Wenn ein ausgefülltes Feld Fokus hat, nimmt es den gleichen Oberflächenhintergrund wie ein umrandetes Feld. Beide Varianten verhalten sich in allen Zuständen gleich. Verwenden Sie ein Erscheinungsbild in einer Form.

:::example {id="components/inputs/variants" label="Feld mit Rahmen oder Hintergrund"}
:::

### Größe

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` • [Klassenreferenz](#css-klassen)

Die fünf Größen, `sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2` und `sf-input--size-3`, sind 28, 32, 40, 48 und 56 px hoch auf dem Desktop, passend zu den entsprechenden Tasten. Sizing skaliert das Etikett, Wert, Symbole und Hinweise zusammen.

Auf Touchscreen-Handys ist Feldtext mindestens 16 px, um zu verhindern, dass iOS Safari im Fokus zoomt. Die Linienhöhe und die Feldhöhe folgen immer noch der Größeneinstellung. Diese Regel gilt für alle Framework Felder und für Ihre Seiteeigene `input`, `textarea` und `select` Elemente.

:::example {id="components/inputs/sizes" label="Textfeldgrößen"}
:::

### Breite

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referenz](#css-klassen)

Wählen Sie die Breite nach dem erwarteten Inhalt. `short` entspricht 20 Zeichen für Datum, Zahl oder Code, `medium` 28 Zeichen für Name oder Telefonnummer und `long` 44 Zeichen für Pfad, E-Mail- oder Postadresse. Setzen Sie die Klasse am Wurzelelement `.sf-input`. Das Feld bleibt auf diese Breite und auf die Breite seines Containers begrenzt. Bei 16 px Textgröße entsprechen die Stufen 160, 224 und 352 px, in kompakter Darstellung und auf dem Smartphone 140, 196 und 308 px. Ohne Breitenklasse füllt das Feld den Container. Die Smart-Komponente `sf-input` setzt mit `width="short | medium | long"` dieselbe Klasse, sodass die Breite bereits beim ersten Anzeigen stimmt.

:::example {id="components/inputs/width" label="Feldbreite an den Wert anpassen"}
:::

### Werttyp

Setzen Sie das native `type` Attribut auf `text`, `email`, `password`, `search`, `tel` oder `url`. Zusammen mit `autocomplete` und `inputmode` wählt es die Tastatur des Telefons und autofill Vorschläge. Das field-Erscheinungsbild bleibt gleich.

:::example {id="components/inputs/types" label="E-Mail-Adresse, Passwort, Suche und Telefonnummer"}
:::

### Bestandteile

Das Feld benötigt eine Beschriftung. Der Stern `sf-input-required` markiert ein Pflichtfeld und ist für assistive Technologien ausgeblendet. Den Pflichtstatus übermittelt das Attribut `required` am Eingabefeld. Bei vorhandenem Stern setzt das Skript dieses Attribut selbst. Ein vorangestelltes `sf-icon` kann den Zweck verdeutlichen. Ein Präfix wie „+49“ oder „https://“ steht in `sf-input-start`, ein Suffix wie Einheit oder Währung in `sf-input-text` innerhalb von `sf-input-right`. Beide verwenden die Hinweisfarbe. Für ein Tastenkürzel am Feldende verwenden Sie `sf-input-shortcut`. Ein Hilfesymbol `sf-icon sf-icon-hint` am Ende des Rahmens liegt in `sf-input-hint`. Ein ständig sichtbarer Hinweis unter dem Feld gehört in `sf-input-hint-text-wrap`.

Das Feldsrundung wird durch `sf-input--radius-rounded` (vollständig runde Kanten, das Symbol bleibt an seiner Stelle) und `sf-input--radius-square` (rechte Winkel) geändert.

:::example {id="components/inputs/composition" label="Bestandteile"}
:::

### Zeichenzähler

Der Zeichenzähler steht am Ende der Zeile unter dem Feld. `sf-input-message` enthält den Hinweis `sf-input-hint-text-wrap` und den Zähler `sf-input-count` mit gleich breiten Ziffern. Der sichtbare Zähler ist für Screenreader ausgeblendet (`aria-hidden="true"`). Schreiben Sie die Zeichenzahl für Screenreader in ein unsichtbares `sf-input-count-said` mit `aria-live="polite"` direkt nach dem Wrapper. Das Smart-Feld aktualisiert die Zahl selbst. Bei eigenem HTML übernimmt das Ihr Skript. Überschreitet der Text die Obergrenze, setzen Sie am Wrapper `sf-input--over` für die Fehlerfarbe des Zählers und `error` für den Fehlerrahmen. Das Smart-Feld setzt beide Klassen automatisch.

:::example {id="components/inputs/counter" label="Zeichenzähler"}
:::

### Eingabemaske

Stellen Sie `data-mask="true"` auf `label.sf-input` oder seine Eingabe ein, um eine Maske zu aktivieren. Liefern Sie das Muster in `data-mask-pattern` oder die vollständigen Einstellungen als JSON in `data-mask-options` (`{"mask": "+{7}(000)000-00-00"}`). Eingabeeinstellungen haben Vorrang vor Wrapper-Einstellungen, und `data-mask-options` hat Vorrang vor `data-mask-pattern`.

Der Vorlage wird so gelesen:

- `0` entspricht einer Ziffer, `a` einem Buchstaben und `*` jedem Zeichen.
- `{…}` markiert einen festen Teil, der im Wert enthalten ist. `+{7}` zeigt beispielsweise `+7` an, und der nicht maskierte Wert beginnt mit `7`.
- `\` entweicht dem folgenden Zeichen. Jedes andere Zeichen ist ein bloßes Anzeigen, das vom Wert ausgeschlossen ist.
- `[` und `]` werden akzeptiert und ignoriert. In einer faulen Maske ist jede Position optional.

`data-mask-lazy="false"` zeigt das gesamte Muster sofort an. `data-mask-placeholder-char` setzt das Leerpositionszeichen (`_`). Für eine numerische Maske verwenden Sie `{"mask": "Number"}` mit `scale` (dezimale Orte, Standard 2), `radix` (Standard `,`), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros`, und `normalizeZeros`. Die Maske gruppiert Ziffern als Benutzertypen und wendet dann die Grenzen und Pads mit Nullen an, wenn der Fokus das Feld verlässt.

Verwenden Sie einen geeigneten `type` und validieren Sie auf dem Client und Server auch bei Verwendung einer Maske.

:::example {id="components/inputs/mask" label="Telefonnummer mit Eingabemaske"}
:::

### Feld mit Erläuterung zur Beschriftung

Platzieren Sie einen [Hilfe-Button](/de/smart/feedback/help-mark/) neben dem Label, um eine Erklärung auf Anfrage zu zeigen. Innerhalb `<label>` würde der Button zum Label-Steuerelement werden, und das Klicken auf das Label würde den Hinweis öffnen, anstatt die Eingabe zu fokussieren. Verwenden Sie `<div class="sf-input">` für den Wrapper und `<label for>` mit der `sf-input-text` Klasse für das Label. Platzieren Sie den Button daneben in `sf-input-label`.

Das Skript erkennt automatisch nur `label.sf-input`. Verbinden Sie deshalb einen `div`-Wrapper nach `sf-loader-ready` mit `SF.Input.setState(wrapper, {})`. Der Aufruf verbindet das Feld über `aria-labelledby` und `aria-describedby` mit Beschriftung und Hinweis und verwendet die Verbindungen auch für Fehlermeldungen. Übergeben Sie den Wrapper selbst. Bei einem Element innerhalb von `div` sucht die Funktion nicht nach dem Wrapper. Dieses Feld erhält keine Eingabemaske.

:::example {id="components/inputs/help-mark" label="Feld mit Fragezeichen neben der Beschriftung"}
:::

### Feld mit Aktionsschaltflächen

Aktionen wie „Kopieren“, „Aktualisieren“ und „Löschen“ stehen neben dem Feld und übernehmen dessen Größenstufe. Zu `sf-input--size-1` gehören Schaltflächen der Größe 1. Die Zeile mit `flex flex-wrap items-cross-end gap-1` lässt einen Umbruch zu. Das Feld mit `grow basis-60` erhält eine Ausgangsbreite und darf wachsen. Fassen Sie die Schaltflächen mit `flex gap-1` zusammen. Bei knappem Platz wechseln sie gemeinsam unter das Feld. `items-cross-end` richtet sie am unteren Feldrand aus.

:::example {id="components/inputs/with-actions" label="API-Schlüssel mit Aktionsschaltflächen"}
:::

## Zustände

Zustände definieren native Eingabeanzeigeattribute; die Hülleklasse ist nur im Fehlerfall erforderlich. Mauszeiger und Klick auf das Komponenten werden automatisch angezeigt.

### Nicht verfügbar

Das native `disabled` Attribut dimmt Frame, Text und Label. Das Feld kann keinen Fokus empfangen und wird von Formulareinträgen weggelassen.

:::example {id="components/inputs/state-disabled" label="Beide Feldvarianten im deaktivierten Zustand"}
:::

### Schreibgeschützt

Native `readonly` hält das Feld fokussierbar und lässt Benutzer seinen Wert auswählen und kopieren. Der Wert wird mit dem Formular eingereicht. In beiden Erscheinungen hat das Feld nur lesen keine Füllung und einen leichteren Rand (`--sf-outline-variant`), um ihn von editierbaren Feldern zu unterscheiden.

:::example {id="components/inputs/state-readonly" label="Schreibgeschützt"}
:::

### Fehler

Wenden Sie `error` sowohl auf den Wrapper als auch auf die Eingabe an, um den Rahmen zu geben und die Fehlerfarbe anzuzeigen. Legen Sie die Meldung in den Hinweis mit `data-field-message="error"`. Das Skript setzt `aria-invalid="true"` auf die Eingabe und assoziiert die Nachricht über `aria-errormessage`.

:::example {id="components/inputs/state-error" label="Beide Feldvarianten im Fehlerzustand"}
:::

### Fokus

Klicken oder Drücken von Tab gibt die gleiche Fokus-Anzeige: ein 2 px Rand innerhalb des Feldes in der Fokusfarbe gezeichnet. Ohne äußeren Ring, scrollen Container können nicht clip it, und in der Nähe Elemente bleiben an Ort und Stelle. Ein fokussiertes gefülltes Feld nimmt den gleichen Oberflächenhintergrund wie ein Randfeld. Klicken Sie auf das Beispielfeld oder drücken Sie Tab, um es zu fokussieren.

:::example {id="components/inputs/state-focus" label="Feld mit Tastaturfokus"}
:::

## Barrierefreiheit

- Geben Sie dem Feld eine sichtbare Beschriftung. Das Skript verknüpft sie mit dem Eingabefeld. Ist in einer kompakten Leiste kein Platz für eine sichtbare Beschriftung, setzen Sie `aria-label` am Eingabefeld.
- Icons im Rahmen sind dekorativ und erhalten `aria-hidden="true"`. Label und Hinweis vermitteln ihre Bedeutung.
- Beschreiben Sie den Fehler im Text und sagen Sie dem Benutzer, wie er den Wert korrigieren soll.
- Behalten Sie die Schaltflächen außerhalb von `<label>`, wenn sie nicht das Feld fokussieren sollten.
- Im Modus der erzwungenen Farben wird das Fokusring-Element mit dem Systemfarbton dargestellt. Das Symbol am Anfang und der Text am Ende stehen gemäß der Layout-Struktur, bei rechtsseitiger Schrift werden sie gegenseitig vertauscht.

## JavaScript

`SF.Input.setState(target, state)` aktualisiert den Feldzustand. Als `target` ist ein `label.sf-input` oder eines seiner Kindelemente zulässig. Besteht die Hülle aus einem `div`, übergeben Sie dieses selbst. Unterstützt werden `value`, `disabled`, `error` (oder `invalid`) und `errorMessage`. Auch bei `readonly` kann Code den Wert über `value` ändern. Den Fehlertext schreibt das Skript in den Hinweis. Fehlt er, legt das Skript ihn an. Eine leere Zeichenkette leert den Hinweis. Früheren Hinweistext muss die Anwendung selbst wiederherstellen. Eine Änderung an `value` löst am Feld ein aufsteigendes `input`-Ereignis aus.

Im Beispiel bestätigt die Seite eine Adresse und zeigt den Fehler im Feld-Hinweis an. Die zweite Schaltfläche ändert den Wert programmatisch.

:::example {id="components/inputs/set-state" label="Feldzustand per Code setzen" preview=sandbox log="input" log_open=false}
:::

Die Funktion gibt `false` zurück, wenn der Wrapper keine Eingabe enthält.

Der Komponente wird die Klasse `Inputs` registriert. `SF.Loader` erscheint beim Ereignis `sf-loader-init` auf `window`; `SF.Loader.ready('Inputs', callback)` übermittelt die Klasse, sobald sie registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'Geschäftliche E-Mail-Adresse', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

Unterstützt werden `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` oder `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (oder `invalid`) mit `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon` sowie `mask` mit `maskPattern` oder `maskOptions`. Standardmäßig erzeugt die Klasse ein Pflichtfeld mit der Beschriftung `Label` und dem Platzhalter `placeholder`. Geben Sie `label`, `required` und `placeholder` daher ausdrücklich an.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-input` |
| Bestandteile | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| Modifikatoren | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| Größen | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-input`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-input-background-color` | Feld füllen im Ruhezustand. Fokus, Fehler und deaktivierte Zustände verwenden ihre eigenen Füllungen. | `var(--sf-transparent)` (abhängig von Darstellung) |
| `--sf-input-border-color` | Feldgrenze in Ruhe. | `var(--sf-outline)` (abhängig von Darstellung) |
| `--sf-input-color` | Textfarbe eingegeben. | `inherit` |
| `--sf-input-radius` | Eckenradius des Felds. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | Inline Polsterung vor und nach dem Inhalt. | `calc(var(--sf-space-1) - var(--sf-px))` (abhängig von Größe) |
| `--sf-input-padding-block` | Feldpolsterung über und unter dem Inhalt. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` (abhängig von Größe) |
| `--sf-input-invalid-border-color` | Feldgrenze im Fehlerzustand für das umrandete Erscheinungsbild. | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-input`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## Siehe auch

- [Textbereich](/de/components/forms/textarea/)
- [Anzahl](/de/components/forms/quantity/)
- [Textfeld intelligente Komponente](/de/smart/forms/inputs/)
