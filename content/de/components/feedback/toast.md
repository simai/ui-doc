---
title: "Toast-Meldungen"
description: "Zeigen Sie das Ergebnis einer Aktion kurz über der Oberfläche an, während die Seite bedienbar bleibt."
profile: reference
---

# Toast-Meldungen

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Eine Toast-Meldung zeigt das Ergebnis einer Aktion kurz über der Oberfläche an. Die Seite bleibt dabei bedienbar. Für dauerhafte Meldungen im Seitenfluss verwenden Sie eine [Benachrichtigung](/de/components/feedback/alerts/), für eine Bestätigung mit erforderlicher Auswahl einen [modalen Dialog](/de/components/overlays-media/modal/).

## Beispiel

:::example {id="components/toast/basic" label="Erfolgsmeldung"}
:::

## HTML-Struktur

`sf-toast` enthält das Symbol `sf-icon` und `sf-toast-container`. In `sf-toast-wrap` stehen `sf-toast-text` und `sf-toast-supporting-text`. Die Aktionsschaltflächen stehen in `sf-toast-bottom` nach `sf-toast-wrap`. Die Schließen-Schaltfläche ist das letzte Kindelement des Blocks.

- Geben Sie `sf-toast` eine Statusklasse.
- `sf-toast-text` hat den Titel und `sf-toast-supporting-text` die Erklärung. Nur der Titel ist erforderlich.
- Das optionale Icon ist dekorativ und nimmt die Statusfarbe an.
- Legen Sie in `sf-toast-bottom` eine graue Ton-Action-Taste (`sf-button--tonal sf-button--on-surface`) der Größe `1` und eine niedrige Höhe (`sf-button--height-low`). Eine einzelne Aktion sitzt neben dem Text, wenn der Toast größer als 24rem ist. Bei schmaleren Toasts oder mit zwei Aktionen bewegen sich die Schaltflächen unter dem Text. Verwenden Sie `sf-toast--actions-under`, um Aktionen unter dem Text in beliebiger Breite zu halten.
- Das Komponentenskript erzeugt die Schließen-Schaltfläche als `sf-icon-button--close` in Größe `1` mit der niedrigen Höhe `sf-icon-button--height-low` und dem Symbol `sf-close--size-1`.
- Komponent verantwortet für eine Nachricht. Die Position auf dem Bildschirm, die Reihenfolge und die Anzahl der gleichzeitig sichtbaren Nachrichten legt der Anwendungskontainer fest.

## Varianten

### Status

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [Klassenreferenz](#css-klassen)

Status setzt die Farben Füllen, Rand, Text und Symbol. Wählen Sie den Framework-Status, der der Meldung entspricht: `sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning` oder `sf-toast--error`.

:::example {id="components/toast/overview" label="Meldungszustände"}
:::

### Anzeigedauer

Ohne `data-duration` bleibt der Toast bis zur Entlassung. Stellen Sie `data-duration` auf eine Zeit in Millisekunden, um ihn automatisch zu entlassen. Der Timer hält an, während der Zeiger oder Tastaturfokus im Toast ist. Warnung und Fehlertoasts erfordern immer manuelle Kündigung, auch mit `data-duration`. Halten Sie Toasts mit Aktionen offen, so dass Benutzer Zeit zum Lesen und Handeln haben.

:::example {id="components/toast/lifetime" label="Anzeigedauer"}
:::

## Barrierefreiheit

- Für dynamisch eingefügte Toasts setzen Sie `role="status"` für ein Routineergebnis oder `role="alert"` für einen dringenden Fehler. Ein Toast auf der ersten Seite lädt benötigt keine Live-Region-Rolle.
- Übertragen Sie die Bedeutung im Text. Farbe und das Symbol verstärken es.
- Die Schließen-Schaltfläche benötigt einen zugänglichen Namen: `aria-label="Meldung schließen"`.
- Halten Sie die erforderlichen Schritte und Informationen, die der Benutzer außerhalb temporärer Nachrichten fortsetzen muss.
- Wenn beim Schließen der Fokussierung innerhalb einer Nachricht war, verlegt die Anwendung den Fokus auf den nächsten sinnvollen Element: der Komponente wird der Block mit dem Fokus entfernt.

## JavaScript

Der Komponentenskript findet die Blöcke `.sf-toast` bei der Seitenladung und in der später hinzugefügten Struktur und verarbeitet Klicks innerhalb dieser Blöcke:

| Attribut der Schaltfläche | Was passiert? |
|:---|:---|
| `data-action="Wert"` | Der Block versendet `sf-toast-action` und der Toast bleibt an seinem Platz. |
| `data-close` | Der Block versendet `sf-toast-close` und wird dann entfernt. |

Beide Ereignisse blasen. Das `detail` Objekt für `sf-toast-action` enthält `action` (der Attributwert), `toast` und `trigger`. Für `sf-toast-close` enthält es `toast` und `trigger`. Bei zeitlicher Entlassung ist `trigger` `null`. Disabled Buttons (`disabled` oder `aria-disabled="true"`) versenden kein Ereignis. Beim Entfernen erhält der Block die Klasse `closing` und verschwindet. Mit eingeschränkter Bewegung verschwindet es sofort. Die Anwendung führt die Aktion selbst durch.

:::example {id="components/toast/actions" label="Meldung mit der Aktion „Rückgängig“"}
:::

Funktionen `SF.Toast`:

| Funktion | Funktion |
|:---|:---|
| `SF.Toast.show(target, options)` | Errichtet einen Toast, fügt ihn an `target` (ein Element oder einen Selektor) an und gibt den Block zurück. |
| `SF.Toast.create(options)` | Errichtet und gibt den Toastblock zurück, ohne ihn der Seite hinzuzufügen. |
| `SF.Toast.dismiss(toast)` | Löst den Toast auf die gleiche Weise wie eine `data-close` Taste ab. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Link kopiert',
  duration: 5000,
  role: 'status',
  closeLabel: 'Meldung schließen',
});
```

Unterstützt werden `status`, `icon` (Symbolname), `title`, `supportingText`, `actionText` und `action` (Beschriftung und Wert einer Aktion). Mit `actions` können Sie bis zu zwei Schaltflächen als Liste von `{text, action}` angeben. Für einen einzelnen Navigationslink verwenden Sie stattdessen `link` mit `{text, href, target}`. Der Link nimmt den Platz der Aktionsschaltfläche ein und `actions` wird ignoriert. Weitere Optionen sind `actionsLayout` (`auto` oder `under`), `closable` (standardmäßig `true`), `closeLabel`, `duration` und `role` (`status` oder `alert`). Für Warnungen und Fehler gilt `duration` nicht. Zulässige Statuswerte sind `neutral`, `info`, `success`, `warning` und `error`. Ein unbekannter Wert erzeugt eine neutrale Meldung. Die registrierte Klasse `Toast` akzeptiert dieselben Parameter. `SF.Loader.ready('Toast', callback)` übergibt sie nach dem Ereignis `sf-loader-init`.

### Seitenbenachrichtigungen

Verwenden Sie `SF.notify` für Nachrichten, die erscheinen und verschwinden. Die Seite hat eine Benachrichtigungsregion für alle solche Nachrichten, so dass es nicht nötig ist, einen Toast neben der Ursprungskomponente einzufügen.

### Beispiel für Seitenbenachrichtigungen

:::example {id="components/toast/notify" label="Erfolgs- und Fehlermeldungen einer Seite"}
:::

### Parameter der Benachrichtigung

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'Ergänzung durchgeführt',
  text: 'Die Mittel werden innerhalb einer Minute.',
  action: {label: 'Öffnen', onSelect: (record) => {}}, // oder actions: Bis zu zwei solchen
  duration: 5000,            // 0 — bis zum Schließen; ohne Parameter — 5 S; warning und error — Bis zum Schließen
  source: 'billing',         // Wer die Nachricht aufgibt
  key: 'topup:42',           // Die Nachricht mit einem Schlüssel gilt als
});
handle.close();
```

- Die Region befindet sich am Rand des Ansichtsfensters in der oberen Ebene der Seite, am unteren Inline-End standardmäßig. Sie erscheint auch über einem offenen Modal, so dass ein Fehler angezeigt werden kann, während das Modal offen bleibt. Verwenden Sie `SF.notifications.configure({placement: 'top-end', max: 4})`, um eine Ecke (`top-start`, `top-end`, `bottom-start` oder `bottom-end`) zu wählen und festlegen, wie viele Benachrichtigungen gleichzeitig erscheinen.
- Meldungen bilden einen Stapel. Die neueste liegt vorne, die beiden vorherigen ragen jeweils etwas schmaler dahinter hervor. Bei Hover, Tastaturfokus oder Berührung klappt der Stapel zur Liste auf und die Zeitgeber pausieren. Escape schließt die fokussierte Meldung und verschiebt den Fokus zur nächsten. `SF.notifications.configure({layout: 'list'})` zeigt eine Liste ohne Stapel. Höchstens vier Meldungen sind gleichzeitig sichtbar, weitere warten. Eine Wiederholung mit demselben Schlüssel oder mit identischem Status, Titel und Text erhöht den Zähler `×2`, statt eine neue Meldung anzulegen.
- Ohne `duration` bleibt die Nachricht fünf Sekunden lang. Warnungen und Fehlermeldungen gehen selbst mit `duration` nicht weg. Der Timer stoppt, solange auf der Nachricht Mauszeiger oder Fokus ist.
- `action` oder `actions` enthält bis zu zwei Schaltflächen in der Form `{label, onSelect}`. Eine einzelne Aktion mit `href` (`{label: 'Bestellung öffnen', href: '/orders/42'}`) dient der Navigation und erscheint an der für Aktionen vorgesehenen Stelle als Link.
- Fehler werden sofort bekannt gegeben (`role="alert"`). Andere Statustypen verwenden eine höfliche Ankündigung (`role="status"`).
- Vor der Anzeige löst jede Meldung am Dokument das Ereignis `sf-notification` aus. `detail` enthält `id`, `status`, `title`, `text`, `source` und `time`. Die Benachrichtigungszentrale protokolliert das Ereignis dort. Mit `preventDefault()` unterdrücken Sie die Anzeige. Der Verlaufseintrag bleibt erhalten. `SF.notifications.history()` liefert die letzten 50 Einträge der Seite.

Der erste Aufruf zu `SF.notify` lädt die Toast-Komponente.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-toast` |
| Bestandteile | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Modifikatoren | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-toast`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-toast-background-color` | Hintergrund der über der aufgeklappten Benachrichtigung liegenden Oberfläche. Er wird vom Status-Klasse (`sf-toast--neutral`, `sf-toast--info` usw.) festgelegt; ohne Status wird der Hintergrund nicht angelegt und die Variable ist nicht wirksam. | `var(--sf-surface-container)` (abhängig von Status) |
| `--sf-toast-color` | Farbe des Titels und des Begleittextes. | `var(--sf-on-surface)` (abhängig von Status) |
| `--sf-toast-border-color` | Farbe des Rahmens | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Rahmenbreite an allen Seiten. | `var(--sf-px)` |
| `--sf-toast-radius` | Eckenradius. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Innenabstand vor und nach dem Inhalt entlang der Inline-Achse. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Padding über und unter dem Inhalt. Die erste Linie passt in die Höhe einer Low-Height-Regelung. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Gap zwischen dem Symbol, Text und schließen Sie die Schaltfläche. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-toast`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-toast--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## Siehe auch

- [Alerts](/de/components/feedback/alerts/)
- [Smarte Komponente anstoßen](/de/smart/feedback/toast/)
