---
title: "Größengriff"
description: "Einen Bereich durch Ziehen an der Kante oder per Tastatur skalieren. Ein Doppelklick stellt die Ausgangsbreite wieder her."
---

# Größengriff

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Mit einem Griff an der Kante eines Bereichs können Sie dessen Breite ändern: mit Maus, Stift oder Finger ziehen, per Pfeiltaste verschieben oder mit einem Doppelklick die Ausgangsbreite wiederherstellen. Der Griff eignet sich etwa für Menüspalten, Seitenleisten oder eine Liste neben der Detailansicht.

## Beispiel

:::example {id="smart-components/resizer/overview" label="Menübreite"}
:::

## Markup

Der Griff sitzt an der Kante `inline-end` seines Elternelements. Soll er einen anderen Vorfahren skalieren, geben Sie in `target` einen passenden Selektor an. Es gilt der nächste Treffer. Bei `position: static` setzt der Griff die Position des Bereichs auf `relative`.

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="Menübreite"></sf-resizer>
</nav>
```

- Geben Sie `min` und `max` als CSS-Längen oder Token an. Prozentangaben beziehen sich auf das Elternelement des Bereichs. Standard sind `12rem` und `40rem`.
- Mit `property` legen Sie eine CSS-Variable für die Breite fest. Ohne sie schreibt der Griff direkt in `inline-size` des Bereichs.
- Eine Pfeiltaste verschiebt die Kante um `step` Pixel (Standard 16). Mit der Umschalttaste sind es vier Schritte. Der Trefferbereich liegt mittig auf der Kante und ist 24 px breit, bei Touch 44 px. In Ruhe bleibt nur der schmale Bereichsrand sichtbar. Nach kurzem Verweilen mit dem Zeiger, beim Ziehen oder bei Fokus erscheint eine 2 px breite Linie. Tastaturfokus fügt einen Fokusring um den Trefferbereich hinzu.

Scrollt der Bereich oder schneidet er Inhalt ab (`overflow` ungleich `visible`, etwa in `.sf-workspace`), liegt der Griff außerhalb des begrenzten Bereichs an der gemessenen Kante. Beim Scrollen der Zeilen bleibt er stehen. Er liegt auf Ebene sieben (`z-index: 70`) über positioniertem Inhalt wie dem [Administrationsmenü](/de/sets/admin/admin-menu/) auf Ebene sechs und unter den Einblendungen der Seite.

## Varianten

### Kante

Mit `edge="inline-start"` liegt der Griff am Anfang des Bereichs. Standard ist `inline-end`.

:::example {id="smart-components/resizer/edge" label="Griff am Anfang des Bereichs"}
:::

### Bereich einklappen

Mit `collapsible` lässt sich der Bereich einklappen. Ziehen Sie die Kante um mehr als die Hälfte der Mindestbreite über das Minimum hinaus. Es bleiben Rand, Griff und die Schaltfläche „Anzeigen“. Erneutes Ziehen oder „Anzeigen“ stellt die Breite wieder her. Eingabe auf dem Griff schaltet zwischen eingeklapptem Zustand und vorheriger Breite um. Der eingeklappte Bereich trägt `data-folded` und blendet seinen Inhalt aus. Der Zustand wird mit der Breite gespeichert. Eine Website mit eigenem Speicher empfängt `width: 0` und stellt den Zustand mit `value="0"` wieder her.

:::example {id="smart-components/resizer/collapsible" label="Einklappbarer Bereich"}
:::

## Zustände

### Deaktiviert

Mit `disabled` bleibt der Griff sichtbar, die Breite lässt sich aber nicht ändern.

:::example {id="smart-components/resizer/state-disabled" label="Deaktivierter Griff"}
:::

## Verhalten

### Sprache

Name und Hinweis richten sich nach dem nächsten `[lang]`, ersatzweise nach der Dokumentsprache. Als Rückfallsprache dient Englisch. Die Komponente enthält zwei Sprachfassungen.

| Sprache | Name | Hinweis | Wert | Eingeklappt | Schaltfläche |
|:---|:---|:---|:---|:---|:---|
| `ru` (sinngemäß) | Größe ändern | Ziehen oder Pfeiltasten verwenden. Ein Doppelklick stellt die Breite wieder her. | 27 % | Eingeklappt | Anzeigen |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

Die Übersetzungsschlüssel heißen `label`, `hint`, `value` (mit `{n}` für den Prozentwert), `folded` und `show`.

Mit `SF.language.use('en')` wechseln Sie die Sprache. Der Name eines schon vorhandenen Griffs aktualisiert sich ohne Neuladen. Weitere Sprachen lassen sich im gemeinsamen Wörterbuch registrieren:

```js
SF.language.register('sf-resizer', 'de', {
  label: 'Breite ändern',
  hint: 'Ziehen oder Pfeiltasten.',
});
```

Ein von der Website ausdrücklich gesetztes `label` bleibt beim Sprachwechsel erhalten. Siehe [Oberflächensprache](/de/guide/size-and-type/language/).

### Breite speichern

Die Komponente sendet selbst nichts an den Server. Es gibt drei Möglichkeiten, die gewählte Breite zu behalten:

1. Ohne `storage-key` und `value` gilt sie bis zum nächsten Laden der Seite.
2. Mit `storage-key` wird sie als [persönliche Darstellungseinstellung](/de/guide/smart-components/view-preferences/) unter `sf-resizer/<storage-key>` im Browser gespeichert. Mit Hostspeicher (`SF.Preferences.useHost`) gelangt sie zusätzlich ins Benutzerkonto. Ein Doppelklick löscht den gespeicherten Wert.
3. Eine Website mit eigenen Kontoeinstellungen ohne `SF.Preferences.useHost` verarbeitet `sf-resizer-resize`. Speichern Sie bei `phase: 'end'` und `'reset'` die Breite im Konto und übergeben Sie sie beim nächsten Besuch als `value`. Dieser Wert hat Vorrang vor dem Browserspeicher, sodass die Breite geräteübergreifend gilt.

Verwenden Sie eine dieser Varianten. Mit `SF.Preferences.useHost` genügt `storage-key` am Griff. Tragen Sie `sf-resizer/<storage-key>` im Block `data-sf-preferences` der Seite ein. Ohne gespeicherten Benutzerwert liefern Sie `null`. Siehe [Den Speicher des Hosts anbinden](/de/guide/smart-components/view-preferences/#den-speicher-des-hosts-anbinden).

Das Ereignis `sf-resizer-resize` liefert `{width, phase}`. Während des Ziehens ist die Phase `move`, nach dem Ziehen oder Tastendruck `end`, nach dem Zurücksetzen `reset`. Wird das Fenster schmaler, begrenzt der Griff die gespeicherte Breite auf den zulässigen Bereich.

Der Griff übernimmt die gespeicherte Breite im ersten Frame nach dem Anbinden durch den Loader. Bis dahin gilt die CSS-Standardbreite. Bei langsamer Verbindung kann die Kante nachträglich verspringen. Kennt der Server die Breite, kann er sie für die erste Darstellung bereits im Markup setzen:

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

Ohne Server kann die Seite die Variable direkt nach `core.js` setzen. Dann ist `SF.Preferences` verfügbar und `sf-resizer/<storage-key>` enthält `{v: 1, width}` mit der Breite in Pixeln:

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

Platzieren Sie das Skript hinter dem Markup des Bereichs.

### Wann der Griff verschwindet

Dem Inhalt neben dem Bereich verbleibt mindestens die Breite `min`. Bei wenig Platz schrumpft der Bereich und kehrt bei mehr Platz zur vorherigen Breite zurück. Der Griff verschwindet, wenn der Platz für den Bereich und seine Geschwister schmaler als 40 rem ist (wie in `.sf-workspace`) oder wenn eine Region von `.sf-workspace` ihr schmales Layout verwendet.

Maßgeblich ist der nächste umschließende Block, dessen Breite unabhängig von den Spalten ist. Die Komponente überspringt Wrapper, die nur ihre Inhalte umschließen: `display: contents`, Inline-Blöcke, Floats, `max-content`, `fit-content` und inhaltsbreite, nicht gestreckte Elemente einer Flex-Zeile. Ein Block mit `container-type` definiert seinen eigenen verfügbaren Raum. So behalten etwa zwei Spalten des Administrationsmenüs neben der Hauptansicht auf breiten Bildschirmen ihre Griffe. Auf Smartphones oder in schmalen Bereichen erscheint eine Spalte ohne Griff. Gewählte Breite und Klappzustand bleiben für größere Ansichten erhalten.

### Bereich auf Smartphones über dem Inhalt

Ein Seitenmenü steht auf schmalen Bildschirmen oft in voller Breite über dem Inhalt. Wenden Sie die Breitenvariable im Projekt-CSS erst ab `md` an und blenden Sie den Griff darunter aus. Die Hilfsklasse `hidden` an `<sf-resizer>` reicht dafür nicht aus. Die eigene `display`-Deklaration liegt in der Komponentenebene, die Vorrang vor der Ebene der Hilfsklassen hat. Siehe [Hilfsklassen und Komponenten](/de/guide/utilities/utilities-and-components/).

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### Weitere Kanten mit `SF.Resizer.attach` anpassen

Für eine Kante, die kein eigenes Element innerhalb des Bereichs sein kann, verwenden Sie `SF.Resizer.attach(root, {handles, session})`. Auch die Kanten von Tabellenspalten nutzen diese API. `handles` ist ein Selektor für die Griffe innerhalb von `root`. Die Griffe dürfen neu gerendert werden. Mit `session(handle)` legen Sie fest, was sich ändern soll:

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

Alle Kanten verhalten sich beim Ziehen, bei Tastaturbedienung und Doppelklick sowie hinsichtlich Cursor und zugänglicher Wertangabe gleich.

## Barrierefreiheit

- Der Griff ist ein Trenner (`role="separator"`) in der Tabulatorreihenfolge. Er verweist mit `aria-controls` auf den Bereich und vergibt eine ID, wenn diese fehlt.
- Der Wert bezeichnet die Position zwischen `min` und `max` als Prozentsatz von 0 bis 100. Ein Screenreader kündigt etwa „Menübreite, 27 %“ oder beim eingeklappten Bereich „Eingeklappt“ an.
- Setzen Sie mit `label` den zugänglichen Namen. Standard ist „Größe ändern“ in der Seitensprache (siehe [Sprache](#sprache)).
- Die Pfeiltasten bewegen die Kante einen Schritt in Pfeilrichtung, auch bei Rechts-nach-links-Schreibrichtung. Pos1 und Ende wählen die Grenzwerte.
- Mit `collapsible` klappt Eingabe den Bereich ein oder stellt ihn wieder her. Andernfalls stellt Eingabe die CSS-Breite der Seite wieder her. Ein Doppelklick setzt die Breite immer auf den CSS-Wert zurück. Die Leertaste hat keine Wirkung.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `min` | Zeichenfolge | `12rem` | — | Mindestbreite, etwa `12rem` oder `50%`. |
| `max` | Zeichenfolge | `40rem` | — | Höchstbreite als CSS-Länge. |
| `property` | Zeichenfolge | leer | — | CSS-Variable des Bereichs, die die Breite erhält. Ohne Wert setzt der Griff inline-size. |
| `target` | Zeichenfolge | leer | — | Selektor für den nächsten Vorfahren, der als Bereich dient. Standard ist das Elternelement. |
| `edge` | Zeichenfolge | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | Zahl | `16` | ab 1 | Pixel je Pfeiltastendruck. Mit Umschalt sind es vier Schritte. |
| `storage-key` | Zeichenfolge | leer | — | Speichert Breite und Klappzustand in diesem Browser als Darstellungseinstellung `sf-resizer/<key>` (SF.Preferences). Doppelklick löscht den Wert. |
| `label` | Zeichenfolge | — | — | Zugänglicher Name. Standard ist „Größe ändern“ in der Seitensprache. |
| `disabled` | boolesch | nein | — | — |
| `collapsible` | boolesch | nein | — | Erlaubt das Einklappen beim Ziehen um mehr als die Hälfte von min über die Mindestbreite hinaus. Eingabe schaltet zwischen eingeklapptem Zustand und vorheriger Breite um. „Anzeigen“ an der Kante stellt sie wieder her. Standardmäßig aus. |
| `value` | Zahl | — | — | Breite in Pixeln aus den Benutzereinstellungen der Anwendung. Sie hat Vorrang vor dem Browserspeicher. Mit collapsible bedeutet 0 eingeklappt. |
| `aria-label` | Zeichenfolge | leer | — | — |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### Persönliche Darstellung

Der Schlüssel lautet `sf-resizer/<storage-key>`, die Formatversion `v: 1`. „Ja“ in der Spalte zur ersten Darstellung bedeutet, dass der Server das Feld in `data-sf-preferences` mitliefern kann.

| Feld | Typ | Schreibt | Erste Darstellung | Bedeutung |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | ja | Gewählte Breite in CSS-Pixeln. Beim Anwenden auf `min` und `max` begrenzt. |
| `folded` | `boolean` | `sf-resizer` | nein | Gibt an, ob der Bereich eingeklappt ist (`collapsible`). `width` enthält die wiederherzustellende Breite. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-resizer>`, Vertrag `smart.resizer`, Version `1.5.2` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Wird als Trenner angekündigt. Geben Sie einen Namen mit `label` oder `aria-label` an. Tastatur: Pfeil nach links und rechts, Pos1, Ende, Bild auf, Bild ab und Eingabe. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## Siehe auch

- [Drag-and-drop](/de/smart/editor/sortable/)
- [Datenansicht](/de/sets/view/table/)
