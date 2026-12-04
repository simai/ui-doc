---
title: "Symbolschaltflächen"
description: "Führt eine Aktion über ein benanntes Symbol aus, mit optionalem Zähler, Ladezustand oder Umschaltfunktion."
---

# Symbolschaltflächen

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

Eine Symbolschaltfläche verwendet ein einzelnes Symbol für eine Aktion wie Bearbeiten, Teilen, Schließen oder das Öffnen eines Menüs. Sie eignet sich für Werkzeugleisten und Tabellenzeilen mit wenig Platz und einem vertrauten Symbol. Ist die Bedeutung unklar, verwenden Sie eine [beschriftete Schaltfläche](/de/smart/actions/buttons/).

Für statisches Markup ohne JavaScript siehe [klassenbasierte Symbolschaltflächen](/de/components/actions/icon-buttons/).

## Beispiel

:::example {id="smart-components/icon-buttons/overview" label="Symbolschaltflächen nebeneinander"}
:::

Geben Sie ein Symbol und einen Namen an:

```html
<sf-button-icon icon="edit" aria-label="Bearbeiten"></sf-button-icon>
```

Das Symbol selbst hat keinen zugänglichen Namen. Geben Sie deshalb `aria-label` an. Ändern Sie den Namen nach dem Rendern, übernimmt die Schaltfläche ihn sofort.

## Geeignete Einsatzfälle

- **Vertrautes Symbol.** Stift, Papierkorb, Kreuz oder Auslassungspunkte sind oft ohne sichtbare Beschriftung verständlich. Für unbekannte Symbole eignet sich eine [beschriftete Schaltfläche](/de/smart/actions/buttons/).
- **Wenig Platz.** Typische Einsatzorte sind Werkzeugleisten, Tabellenzeilen und Kopfbereiche von Karten.
- **Wiederkehrende Aktion.** Ein einheitliches Symbol lässt sich in Tabellenzeilen schneller überblicken als immer gleicher Text.
- **Aktion und Ziel benennen.** „Zeile löschen“ beschreibt die Aktion, „Papierkorb“ nur die Grafik.

## Darstellung

Darstellungsform, Farbe, Größe und Form setzen Sie wie bei [beschrifteten Schaltflächen](/de/smart/actions/buttons/#darstellung) getrennt.

### Darstellungsformen

`appearance` • Standardwert `default` • [Attributreferenz](#attribute)

Die Darstellung zeigt die relative Bedeutung der Aktion.

:::example {id="smart-components/icon-buttons/appearance" label="Darstellungsformen" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `default` | Hauptaktion einer Werkzeugleiste. |
| `tonal` | Wichtige, aber nachgeordnete Aktion. |
| `outline` | Nebenaktion neben der Hauptaktion. |
| `ghost` | Dezente Aktion: ohne Rahmen oder Füllung bis zum Überfahren. Für Zeilen, Karten- oder Dialogköpfe und neben Text. |
| `plain` | In allen Zuständen ohne Hintergrund und Rahmen. Nur die Symbolfarbe ändert sich. Für Aktionen innerhalb anderer Elemente, etwa Feldaktionen, Hilfe neben einem Titel, Kopieren im Codeblock oder Spalteneinstellungen im Tabellenkopf. |
| `toggle` | Dezenter Schalter in einer Reihe für Ansichten, Panels oder Favoriten. Ausgeschaltet ohne Hintergrund. Eingeschaltet mit leichter Primärfüllung und schmalem Rahmen. Das Symbol bleibt ungefüllt. |

### Farbe und Status

`scheme`, `status` • Standardwert `scheme="primary"` • [Attributreferenz](#attribute)

Die Farbe unterscheidet hervorgehobene und neutrale Aktionen. Der Status kennzeichnet eine gefährliche Aktion.

:::example {id="smart-components/icon-buttons/scheme" label="Farben" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `primary` | Hervorgehobene Aktion. |
| `on-surface` | Neutrale Aktionen in einer Reihe oder Werkzeugleiste. |
| `on-surface-variant` | Dezente Aktion neben einem Feld oder im Panelkopf. Mit default entspricht sie on-surface. |

`status="danger"` verwendet die rote Fehlerfarbe für eine unumkehrbare Aktion. Das Verhalten entspricht einer normalen Schaltfläche.

### Symbol

`icon`, `filled`, `kind` • Standardwert `icon="add"` • [Attributreferenz](#attribute)

Das Symbol kennzeichnet die Aktion. Ein gefülltes Symbol kann einen aktiven Zustand anzeigen. Die Schließen-Schaltfläche zeichnet ihr eigenes Kreuz.

:::example {id="smart-components/icon-buttons/content" label="Symbole" preview=inline}
:::

| Attribut | Wirkung |
|:---|:---|
| `icon` | Name eines Symbols aus Material Symbols. |
| `filled` | Gefüllte Variante desselben Symbols, etwa für einen markierten Favoriten. |

Für eine eigene Grafik verwenden Sie ein untergeordnetes Element mit `slot="icon"`.

Verwenden Sie zum Schließen die dafür vorgesehene [Schließen-Schaltfläche](/de/smart/actions/close/).

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Stimmen Sie die Größe auf die benachbarten Felder und die Zeile ab.

:::example {id="smart-components/icon-buttons/sizes" label="Größen" preview=inline}
:::

| Wert | Einsatz |
|:---|:---|
| `1/3` | Besonders enge Bereiche wie Tabellenzellen. |
| `1/2` | Werkzeugleisten und kompakte Formulare. |
| `1` | Formulare, Dialoge und Panels. |
| `2` | Deutlich hervorgehobene Seitenaktion. |
| `3` | Hauptaktion auf einer leeren Ansicht oder Startansicht. |

Symbolschaltflächen, beschriftete Schaltflächen und Felder derselben Größenstufe sind gleich hoch.

### Eckenradius

`radius` • [Attributreferenz](#attribute)

Stimmen Sie die Ecken auf benachbarte Bedienelemente ab.

:::example {id="smart-components/icon-buttons/radius" label="Eckenradius" preview=inline}
:::

`square` ergibt rechte Ecken, `rounded` eine kreisrunde Schaltfläche. Ohne Angabe gilt der Standardradius.

### Schaltflächengruppe

`segment` • [Attributreferenz](#attribute)

Zusammengehörige Aktionen lassen sich bündig zu einem Bedienelement mit mehreren Teilen zusammenstellen. Jede Schaltfläche führt weiterhin eine eigenständige Aktion aus.

:::example {id="smart-components/icon-buttons/segments" label="Bündige Symbolschaltflächen"}
:::

Die Werte von `segment` und Hinweise zur Barrierefreiheit finden Sie unter [Schaltflächengruppe](/de/smart/actions/buttons/#schaltflächengruppe). Zur Auswahl genau einer Option, etwa der Textausrichtung, verwenden Sie die [segmentierte Auswahl](/de/smart/actions/segmented/).

### Zähler und Punkt

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [Attributreferenz](#attribute)

Ein Zähler in der Ecke zeigt die Anzahl neuer Einträge. Wenn die Anzahl keine Rolle spielt, genügt ein Punkt.

:::example {id="smart-components/icon-buttons/badge" label="Zähler und Punkt" preview=inline}
:::

| Attribut | Wirkung |
|:---|:---|
| `badge-count` | Positiver Zähler. 0 oder ein leerer Wert blendet ihn aus. |
| `badge-dot` | Punkt für neue Einträge ohne numerische Angabe. |
| `badge-cap` | Obergrenze, standardmäßig 99. Höhere Werte erscheinen als 99+. |
| `badge-label` | Eigene Bezeichnung für ungelesene Einträge. Pluralformen mit `\|` trennen. `{count}` steht für die Anzahl. |

Das Abzeichen skaliert mit der Schaltfläche. In den Größen `1/3` und `1/2` erscheint ein Punkt:

:::example {id="smart-components/icon-buttons/badge-sizes" label="Zähler nach Größe" preview=inline}
:::

Der zugängliche Name enthält stets die genaue Anzahl, etwa „Benachrichtigungen, 3 ungelesen“. Siehe [Abzeichen an einem Element](/de/components/feedback/badges/).

## Zustände

Überfahren, Drücken und Fokus werden automatisch dargestellt. Andere Zustände setzen Sie per Attribut.

### Gesperrt

`disabled` • [Attributreferenz](#attribute)

Eine gesperrte Schaltfläche zeigt, dass die Aktion derzeit nicht verfügbar ist.

:::example {id="smart-components/icon-buttons/state-disabled" label="Gesperrte Aktionen" preview=inline}
:::

Die gesperrte Schaltfläche ignoriert Aktivierungen und entfällt aus der Tabulatorreihenfolge. Erklären Sie den Grund neben dem Element.

### Ladevorgang

`loading` • [Attributreferenz](#attribute)

Während die Aktion läuft, ersetzt ein Ladeindikator das Symbol. Weitere Aktivierungen bleiben ohne Wirkung.

:::example {id="smart-components/icon-buttons/loading" label="Ladeindikatoren nach Größe" preview=inline}
:::

Der [Ladeindikator](/de/smart/feedback/spinner/) verwendet einen einzelnen Kreisbogen in Symbolgröße. Abmessungen der Schaltfläche und zugänglicher Name bleiben erhalten.

### Ein- und ausschalten

`pressed`, `label-pressed` • [Attributreferenz](#attribute)

Ein Umschalter eignet sich etwa für Fettschrift oder Favoriten.

:::example {id="smart-components/icon-buttons/toggle" label="Umschalten" preview=sandbox log_console=true log_open=false}
:::

`pressed` schaltet die Aktion ein, `pressed="false"` aus. Ohne Attribut ist sie kein Schalter. Die Anwendung aktualisiert den Zustand.

In einer Reihe von Ansichts- oder Panelschaltern eignet sich `appearance="toggle"`. Eingeschaltet zeigt die Schaltfläche einen sanften Primärhintergrund und einen innen liegenden 1-px-Rahmen in `primary`. Das Symbol bleibt ungefüllt. Der Rahmen macht den Zustand auch unabhängig von der Farbe erkennbar.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="Liste"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="Karten"></sf-button-icon>
```

Beschreibt der Name den Zustand, setzt `label-pressed` die Beschriftung für die eingeschaltete Aktion, etwa „Aus Favoriten entfernen“ statt „Zu Favoriten hinzufügen“. Die gedrückte Darstellung bleibt erhalten. Screenreader lesen den neuen Namen anstelle von „gedrückt“ vor.

```html
<sf-button-icon pressed="false" icon="star" aria-label="Zu Favoriten hinzufügen" label-pressed="Aus Favoriten entfernen"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Zwischen Werten wechseln

`cycle`, `theme-cycle`, `value` • [Attributreferenz](#attribute)

Bei jeder Aktivierung erscheint der nächste Wert der Folge, nach dem letzten wieder der erste. Beispiele sind Wiederholmodus und Farbschema. Aktivieren Sie die Schaltflächen, um die `change`-Ereignisse im Protokoll zu sehen.

:::example {id="smart-components/icon-buttons/cycle" label="Zwischen Werten wechseln" preview=sandbox log_console=true log_open=false}
:::

Das Farbschema der Beispiele steuert die Dokumentationsseite. In diesem Beispiel ändert die Schaltfläche daher das Schema nicht und löst kein `change` aus. Auf Ihrer Seite wird bei jeder Aktivierung die nächste Darstellung angewendet.

`cycle` enthält Einträge mit `{value, label, icon, pressed?}`. Der Wert `value` bezeichnet den aktuellen Eintrag. Name und Symbol beschreiben ihn, etwa „Wiederholung: ein Titel“. Der Tooltip nennt den aktuellen und nächsten Wert. Eine zyklische Schaltfläche benötigt kein eigenes `aria-label`. Bei Aktivierung meldet `change` die Werte `{previous, value, item}`. Mit `pressed: true` wird ein bestimmter Eintrag als eingeschaltet dargestellt.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"Wiederholung: aus","icon":"repeat"},{"value":"one","label":"Wiederholung: ein Titel","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` wechselt die Seitendarstellung wie bei [beschrifteten Schaltflächen](/de/smart/actions/buttons/#zwischen-werten-wechseln). Bei einem Zyklus haben gleichzeitig gesetzte Attribute `pressed` und `label-pressed` keine Wirkung.

## Mit JavaScript verwenden

Erstellen und konfigurieren Sie die Schaltfläche in JavaScript wie jedes andere Element und registrieren Sie Ereignishandler am Element.

### Aktivierung

`native-type` • Standardwert `button` • [Attributreferenz](#attribute)

Aktivieren löst `click` aus. Mit `native-type="submit"` übermittelt die Schaltfläche ihr Formular wie eine native Absende-Schaltfläche.

:::example {id="smart-components/icon-buttons/press" label="Aktivierung und Formular" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)` abonniert `click` und gibt das Element zurück.

### Eigenschaften und Methoden

| Eigenschaft oder Methode | Wirkung |
|:---|:---|
| `loading`, `disabled`, `pressed` | Zustandswerte, jeweils true oder false. |
| `setDisabled(true)` | Sperrt die Schaltfläche und gibt das Element zurück. |
| `dataAttributes` | Die am Hostelement gesetzten data-*-Attribute. |

Siehe [Methodenreferenz](#methoden).

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: 'Zeile löschen',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## Barrierefreiheit

Jede Schaltfläche benötigt ein `aria-label`, da ihr Symbol keinen Namen liefert. Nennen Sie die Aktion und bei mehreren Schaltflächen ihr Ziel, etwa „Zeile löschen“. Screenreader überspringen das dekorative Symbol.

Der Fokus liegt auf der inneren Schaltfläche. Tab erreicht sie, Eingabe oder Leertaste aktiviert sie. Der Fokusring erscheint bei Tastaturnavigation, nicht beim Anklicken. Um den Fokus aus dem Code zu setzen, verwenden Sie die Methode des Hostelements:

```js
document.querySelector('sf-button-icon').focus();
```

Eine Umschaltfläche meldet ihren Zustand mit `aria-pressed`. Ihr Name kann daher in beiden Zuständen gleich bleiben.

Der Tooltip von SIMAI Framework zeigt den zugänglichen Namen nach 0,5 Sekunden bei ruhendem Mauszeiger, sofort bei Tastaturfokus oder bei langem Drücken auf dem Touchscreen. Escape schließt ihn. Mit `tooltip` setzen Sie eigenen Text, mit `tooltip="off"` blenden Sie ihn aus, wenn der Name bereits sichtbar danebensteht.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `kind` | Zeichenfolge | `icon` | `icon`, `close` | `icon` für eine gewöhnliche Aktion, `close` zum Schließen. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größenstufe von `1/3` (kleinste) bis `3` (größte). |
| `height` | Zeichenfolge | `default` | `low`, `default`, `high`, `highest` | Steuert die Höhe unabhängig von der internen Größenstufe nach C27. Schrift und Symbole behalten ihre Größe. Bei Größe 1 ergeben sich 32, 40, 48 oder 56 px. Die Innenabstände folgen der Höhe. Auf breiten Bildschirmen gelten für low/default/high/highest folgende Pixelwerte: 1/3: 24/28/32/40, 1/2: 28/32/40/48, 1: 32/40/48/56, 2: 40/48/56/68, 3: 48/56/68/80. Mobil: 1/3: 20/24/28/36, 1/2: 24/28/36/44, 1: 28/36/44/52, 2: 36/44/52/64, 3: 44/52/64/76. Der seitliche Abstand wächst um die halbe Höhendifferenz. Bei kompakter Dichte wird zuerst die Größenstufe reduziert, danach greift die Höhenwahl. Nicht unterstützte Werte ergeben die Standardhöhe mit einmaliger Konsolenwarnung. Die Symbolschaltfläche bleibt quadratisch. Alle Seiten erhalten denselben Innenabstand. Für kind="close" gelten dieselben Höhen. |
| `appearance` | Zeichenfolge | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | Absteigende Betonung: default, tonal, outline, ghost und plain. Ghost ist im Ruhezustand transparent, plain bleibt in allen Zuständen ohne Fläche und Rahmen. Bei plain wechselt die Farbe von on-surface-variant über on-surface beim Überfahren zu primary beim Drücken. Geeignet für integrierte Feldaktionen, Kopieren oder Einstellungen. Toggle ist ein dezenter Schalter mit sanftem Hintergrund und innenliegendem Rahmen bei Aktivierung. Die älteren Bezeichnungen link und surface werden entsprechend der dokumentierten Kompatibilität als ghost bzw. tonal mit on-surface dargestellt. |
| `scheme` | Zeichenfolge | `primary` | `primary`, `on-surface`, `on-surface-variant` | Farbfamilie. `on-surface-variant` übernimmt Fläche und Rahmen von `on-surface`, setzt für Text und Symbol aber den gedämpfteren Wert `--sf-on-surface-variant`. Bei `default` entspricht es `on-surface`. Der frühere Wert secondary ergibt bis 2027-01-01 on-surface und eine einmalige Warnung pro Seite. Für Abzeichen, Reiter und Segmente behält Core secondary bei. Statusfarben haben Vorrang vor dem Schema. |
| `status` | Zeichenfolge | leer | leer, `danger` | `danger` für Lösch-, Verwerf- und andere unumkehrbare Aktionen. Verwendet die Gefahrenfarben und bleibt sonst eine gewöhnliche Schaltfläche. Der frühere Statusname lautet error. Unterstützt wird nur danger. Andere Werte, auch success, warning und info, ergeben keine Statusdarstellung und eine einmalige Warnung pro Seite. |
| `segment` | Zeichenfolge | leer | leer, `start`, `middle`, `end` | Position in einer bündigen Gruppe. `start`, `middle` und `end` begradigen die aneinanderliegenden Ecken. Bei einer einzelnen Schaltfläche weglassen. |
| `icon` | Zeichenfolge | `add` | — | Name des Symbols, etwa `edit`. |
| `filled` | boolesch | nein | — | Verwendet die gefüllte Variante desselben Symbols. |
| `radius` | Zeichenfolge | leer | leer, `default`, `square`, `rounded` | square für rechte Ecken, rounded für einen Kreis. |
| `loading` | boolesch | nein | — | Ersetzt das Symbol durch einen gleich großen Ladeindikator. Während des Vorgangs verhindert die Komponente weitere Aktivierungen. |
| `disabled` | boolesch | nein | — | Sperrt die Schaltfläche. |
| `native-type` | Zeichenfolge | `button` | `button`, `submit`, `reset` | Nativer Typ: `button`, `submit` oder `reset`. |
| `href` | Zeichenfolge | leer | — | Unterstützte Zieladresse für einen als Symbolschaltfläche gestalteten Link. Relative Pfade, Fragmente, HTTP(S), mailto und tel sind möglich. Gesperrte und ladende Links können nicht navigieren. |
| `target` | Zeichenfolge | leer | — | Linkziel wie bei einem nativen Link. `_blank` öffnet einen neuen Tab. Ohne Wirkung bei Schaltflächen. |
| `rel` | Zeichenfolge | leer | — | Linkbeziehung. Bei `target="_blank"` ohne explizites `rel` setzt die Komponente `noopener noreferrer`. Bei Schaltflächen ohne Wirkung. |
| `download` | Zeichenfolge | leer | — | Lädt die Zieladresse wie bei einem nativen Link mit download herunter. Optional kann ein Dateiname angegeben werden. Bei Schaltflächen ohne Wirkung. |
| `badge-count` | Zeichenfolge | leer | — | Anzahl neuer Einträge. 0 oder ein leerer Wert blendet das Abzeichen aus. Kleine Größen zeigen einen Punkt, der zugängliche Name nennt die genaue Zahl. |
| `badge-dot` | boolesch | nein | — | Zeigt nur einen Punkt für neue Einträge. Bei zusätzlich gesetztem Zähler hat die Anzahl Vorrang. |
| `badge-cap` | Ganzzahl | `99` | ab 1 | Höchster sichtbarer Wert. Bei Überschreitung ergänzt die Darstellung ein Pluszeichen. Die genaue Anzahl wird weiterhin vorgelesen. |
| `badge-label` | Zeichenfolge | leer | — | Eigener Text für Tooltip und Screenreader. {count} wird durch die tatsächliche Zahl ersetzt. Trennen Sie Pluralformen mit dem senkrechten Strich. |
| `pressed` | boolesch | nein | — | Zustand einer Umschaltfläche. `true` oder das leere Attribut bedeutet eingeschaltet, `false` ausgeschaltet. Ohne Attribut ist die Schaltfläche kein Schalter. Für eine einzelne Auswahl aus mehreren Optionen verwenden Sie sf-segmented. Die innere Schaltfläche meldet aria-pressed. Eingeschaltete neutrale outline- oder ghost-Schaltflächen erhalten primary-container, die passende Textfarbe und ein gefülltes Symbol. Outline behält den Rahmen. Default verwendet die gedrückte Farbstufe des jeweiligen Schemas und ein gefülltes Symbol. Andere Darstellungen behalten ihr Erscheinungsbild und aria-pressed und geben eine einmalige Warnung aus. Bei appearance="toggle" erscheinen primary-container und ein innenliegender 1-px-Rahmen in primary. Das Symbol bleibt ungefüllt. |
| `label-pressed` | Zeichenfolge | leer | — | Alternativer zugänglicher Name im eingeschalteten Zustand, etwa „Aus Favoriten entfernen“. |
| `tooltip` | Zeichenfolge | leer | — | Der Tooltip erscheint nach 0,5 Sekunden über dem Symbol, sofort bei Tastaturfokus und bei langem Drücken auf dem Touchscreen. Ohne eigenen Text zeigt er den zugänglichen Namen. off schaltet den Tooltip aus. Escape schließt ihn. |
| `theme-cycle` | Zeichenfolge | leer | — | Durchläuft Seitendarstellungen. Ohne Wert sind es Hell, Dunkel und System, beginnend mit dem Gegenstück zur sichtbaren Darstellung. `light dark` beschränkt die Folge auf zwei Werte. Verwendet contrast, light_mode und dark_mode mit lokalisierten Namen. Nach der aktuell entgegengesetzten Darstellung folgen die andere Darstellung und die Systemvorgabe. Das Attribut hat Vorrang vor cycle. |
| `value` | Zeichenfolge | leer | — | Aktueller Wert im Zyklus. Die Aktivierung setzt den nächsten Wert. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name der Schaltfläche. |
| `button-attributes` | Objekt | — | — | Attribute für die Schaltfläche in einer eigenen Projektvorlage. Die eingebaute Vorlage ignoriert sie. |
| `cycle` | Liste | `[]` | z. B. `[{"value":"off","label":"aus","icon":"repeat"},{"value":"all","label":"gesamte Liste","icon":"repeat","pressed":true},{"value":"one","label":"ein Titel","icon":"repeat_one","pressed":true}]` | Folge aus `{value, label, icon, pressed?}`. Die Aktivierung wählt den nächsten Eintrag. Der zugängliche Name nennt den aktuellen, der Tooltip auch den nächsten Wert. Das Ereignis `change` enthält `{previous, value, item}`. Der neue Wert wird höflich angekündigt. Gleichzeitig gesetzte Attribute pressed und label-pressed bleiben mit einmaliger Warnung ohne Wirkung. |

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
| `setButtonAttributes(attributes?: object)` | Objekt | Setzt Attribute für die innere Schaltfläche einer eigenen Projektvorlage. Die eingebaute Vorlage ignoriert sie. Gibt den Host zurück. |
| `onClick(handler: function, options?: object\|boolean)` | Objekt | Abonniert `click` am Host und gibt ihn zurück. |
| `onFocus(handler: function, options?: object\|boolean)` | Objekt | Abonniert `focusin` am Host und gibt ihn zurück. |
| `onBlur(handler: function, options?: object\|boolean)` | Objekt | Abonniert `focusout` am Host und gibt ihn zurück. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | Objekt | Abonniert `mouseenter` am Host und gibt ihn zurück. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | Objekt | Abonniert `mouseleave` am Host und gibt ihn zurück. |
| `setDisabled(nextValue?: boolean)` | Objekt | Sperrt die Schaltfläche mit true oder gibt sie mit false frei. Gibt den Host zurück. |

### Ereignisse

Die Ereignisse werden am Element ausgelöst und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Weitere Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | Nach Aktivierung hat cycle oder theme-cycle weitergeschaltet. Das Ereignis folgt auf press, steigt auf und meldet beim Farbschemawechsel dessen tatsächliche Anwendung. Gewöhnliche Schaltflächen lösen es nicht aus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-button-icon>`, Vertrag `smart.button-icon` in Version `1.14.2` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: mit eigenem Testszenario dokumentiert und geprüft. Die Erprobung in Produkten steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Schaltfläche erkennbar. Beschriftung oder `aria-label` empfohlen. Tastatur: Tabulator, Eingabe, Leertaste und Escape. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### Hinweise zur Implementierung

**Datenattribute.** Das Hostelement reicht `data-*` an die innere Schaltfläche mit eigener Größe, Fokus und Aktivierung weiter. Ein Selektor für das Attribut findet die innere Schaltfläche. Der Host hat keine eigene Trefferfläche und lässt sich mit `closest('sf-button-icon')` ermitteln. Ein allein am inneren Element entferntes Attribut erscheint beim nächsten Rendern wieder. Verwenden Sie zum Entfernen `removeHostDataAttribute`.

```js
const inner = menu.querySelector('[data-search-toggle]'); // innere Schaltfläche
const tag = inner.closest('sf-button-icon');              // Hostelement
tag.dataAttributes.searchToggle;                          // Attributwert
```

Der Host leitet `focus()` und `blur()` an die innere Schaltfläche weiter.

## Siehe auch

- [Schaltflächen](/de/smart/actions/buttons/) für Aktionen mit Beschriftung.
- [Schließen-Schaltfläche](/de/smart/actions/close/) für Dialoge, Panels oder Meldungen.
- [Klassenbasierte Symbolschaltflächen](/de/components/actions/icon-buttons/) für statisches Markup.
- Rezepte (Englisch): [Verwaltungsoberfläche](/de/recipes/navigate/admin-frame/), [Datensatzkarte](/de/recipes/edit/record-card/), [Kopieren](/de/recipes/notify/copy/), [Benachrichtigungsliste](/de/recipes/notify/notifications/), [Löschen](/de/recipes/remove/delete/) und [Website-Kopfzeile](/de/recipes/navigate/site-header/).
