---
title: "Einstellungen"
description: "Kompaktes Panel für Schalter, Optionen und Schieberegler direkt an einer Schaltfläche oder im Seitenfluss."
---

# Einstellungen

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

Das Einstellungspanel bündelt Werte, die direkt am Einsatzort geändert werden, etwa Theme und Textgröße in einem Reader, Tabellendichte oder Chat-Ton. Die Daten definieren seine Einstellungen, das Panel hält die Werte, und die Seite setzt das Ergebnis um. Für ein oder zwei Einstellungen in einem allgemeinen Aktionsmenü eignen sich Einträge des [Kontextmenüs](/de/smart/navigation/context-menu/).

## Beispiel

:::example {id="smart-components/settings/overview" label="Einstellungen" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Markup

Die Einstellungen stehen in `items`. Der Server kann die Liste als JSON-Block in das Element schreiben, das Skript verwendet die Eigenschaft `settings.items = [...]`. Die Schaltfläche, die das Panel öffnet, ist ein Kind des Elements ohne `slot`:

```html
<sf-settings look="drill" label="Leseeinstellungen">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="Leseeinstellungen"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "Theme", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "Systemeinstellung", "icon": "computer"},
        {"id": "light", "text": "Hell", "icon": "light_mode"},
        {"id": "dark", "text": "Es ist dunkel.", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "Der Klang", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

Die Zeile zeigt das Feld `type`:

| `type` | Die Zeile | `value` |
|:---|:---|:---|
| `switch` | Name und Schalter | `true` oder `false` |
| `choice` | Name und Varianten `options: [{id, text, icon?}]` | `id` der gewählten Variante |
| `range` | Name und Nummern-Schleife; `min`, `max`, `step`, `unit` | Zahl |
| `color` | Kreis der aktuellen Farbe und Name; Level mit Farbtonen der Palette und „Siein Farbe...“; `options`, `custom` | Name des Schattiers (`blue`) oder Code von `#rrggbb` |
| `heading` | Titel der Rubrik | — |
| `separator` | Splitter | — |
| `group` | `items` unter Titel `text` | — |

Die Einstellung hat `id` - nach ihm wird es Ereignisse und Methoden genannt - `text` und unverbindliche `icon`, `caption` (die zweite Zeile unter dem Namen) und `disabled`. Bedeutung lebt in der Einstellung selbst, der zweite Stelle, wo es sich abbrechen könnte, nicht. Eigenschaft `values` gibt alle Werte mit der Karte: `{theme: 'dark', font: 'm', sound: true}`.

Die Komponente ist aus [Kontextmenüs](/de/smart/navigation/context-menu/) gesammelt und nicht zeichnet: Zeilen, Schalter, Varianten, Schaltflächen und Tastatur - Zeilen des Menüs.

## Varianten

### Ansicht

`look` • Standardwert: `drill` • [Referenz](#attribute)

Das Attribut `look` verlegt die gleichen Daten auf zwei Weise; der dritte Typ, `panel`, ist ein separates Setup-Panel. Der frühere Name `tiles` wird als `drill` bis zum 1. Januar 2027 gelesen: seine Schalter werden in Zeilen.

#### drill – verschachtelte Ansicht

Sehen Sie nach der Stille. Unter dem Namen ist die aktuelle Wert, am Ende der Zeile - eine Schild. Der Druck öffnet die Optionen im selben Panel, mit Rückkehr; die gewählte Option wird mit einer weichen Schaltze der Linie, ohne Schaltze, und die Optionslinien decken die gesamte Panelbreite. Der Schalter bleibt in seiner Linie. Es ist geeignet, wenn die Optionen viele oder sind lange: Thema, Sprache, Textgröße.

:::example {id="smart-components/settings/drill" label="Verschachtelte Ansicht" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### rows – Einstellungszeilen

Name am Anfang der Zeile, Steuerung am Ende: kurze Varianten in Folge, Schalter, Schleifer. Alles ist sofort sichtbar, ohne Übergang; passt zu einer Art von Tabelle oder Liste.

:::example {id="smart-components/settings/rows" label="Zeilen" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### panel – Einstellungen für Listenansichten

`look`, `apply`, `search` • [Referenz](#attribute)

`look="panel"` - die Anpassung der Art der Liste oder Tabelle in Ihrem Panel an der Schaltfläche: Filter, Stücke, Ordnung. Die Schaltfläche wird in `sf-settings`, das Panel wird unter ihm auf der Seite geöffnet, auf dem Telefon - eine Schaltfläche unten.

- **Teile oder Tabs.** Gruppen (`type: 'group'`) gehen in Teilen in einem Scroll. Wenn der Panel eine Suche hat und die Gruppe eine Liste von Feldern hat, werden die Gruppen zu Tabs.
- **Feldliste.** Punkt `type: 'fields'` - eine lange Liste für die Zeichnung, z. B. die Spalte der Tabelle. das Zeichnete Feld - eine leichte Füllung des Themas und ein Schlag am Ende der Zeile. mit `sortable` wird die Reihenfolge mit einem Handschirm am Anfang der Zeile oder `Alt` mit den Schildkröten geändert, mit `pinnable` wird das Feld mit einer Schlagzeile oben festgelegt.
- **Suchen.** `search` legt das Suchenfeld über die Zeilen; die Zeilen werden nach Eingabe ausgewählt.
- **Natürlich oder mit dem Button.** `apply="instant"` (nach Standard) verwendet die Änderung sofort, im Unterwasser - "Holen". `apply="button"` - wie bei Filter: Änderungen warten in der Panel bis "Anwendung (N)", das Schließen ohne Anwendung sie entfernt.

:::example {id="smart-components/settings/panel" label="Filter und Spalten" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="Filter">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filter"></sf-button>
</sf-settings>
```

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

Die Stufe der Größenleiter des Menüs: `1` (Standard) ergibt Zeilen mit 40 px Höhe, `1/2` 32 px. Einen dichten Bildschirm legt der Bereich fest (siehe „Dichte“ unten), nicht `size`. Die Breite des Bereichs hängt nicht von der Größe ab.

:::example {id="smart-components/settings/sizes" label="Größen 1/2 und 1" preview=sandbox}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinken die Zeilen des Bereichs zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/settings/density" label="Normal und kompakt" preview=inline}
:::

## Zustände

### Deaktiviert

`disabled` macht die Einstellung die Zeile nicht erreichbar: Die Pfeile lassen sie durch, und der Wert ändert sich nicht. `disabled` schaltet die Wahl nur diese Variante aus.

:::example {id="smart-components/settings/state-disabled" label="Deaktiviert" preview=sandbox}
:::

## Verhalten

### Neben der Schaltfläche oder im Seitenfluss

Mit dem Button fließt das Panel über die Seite. Der Button ist das Kind eines Elements ohne Attribut `slot` (das ist die Slots `trigger`) oder ein Element der Seite, die in `for` genannt wird: seine `id` oder mehrere `id` durch den Schnitt. Das Panel öffnet sich unter dem Button im oberen Stock der Seite und wird nicht durch den Drehblock geschnitten. `Escape` und die Drückung außerhalb des Panels schließt es, der Fokus kehrt auf den Button zurück.

```html
<sf-button id="table-view-settings" icon-start="tune" text="Ansicht"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="Tabellenart">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="Schaltfläche" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

Ohne und ohne `for` steht das Panel im Strom der Seite offen - in der Seitenkolonne oder auf der Einstellungsseite, wie in den Beispielen der oben genannten Arten.

### Farbschema und Farbe

`type: color` • [Referenz](#attribute)

Das Thema und die Farbe stehen in einem kompakten Menü nebenbei. Die Farbstreifen beginnen mit einem Kreis der aktuellen Farbe, unter dem Namen - sein Name. Innerhalb sind zehn Farbtonen von Paletten mit Kreisen und „Sieure Farbe...“: Diese Zeile schließt das Menü und öffnet das Fenster [Farben](/de/smart/forms/color/) sofort auf „Sieure“. Bedeutung ist der Name des Farbtones (`blue`) oder der Code seiner Farbe (`#00838f`). Der Abschnittsatz wird `options` und `custom: false` „Siehe Farbe“ entfernt.

Das Menü speichert nur Werte. Der Theme und die Farbe legen eine Seite: das Thema ist die Klasse `theme-light` oder `theme-dark` auf seinem Gebiet, die Farbe ist die Theme, die `SF.ThemePalette` aus dem Text baut.

:::example {id="smart-components/settings/theme-color" label="Farbschema und Farbe im Einstellungsmenü" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### Breite

Die Breite des Panels ist konstant, 280 px, in allen drei Arten. Der lange Name wird auf die zweite Zeile übertragen, der lange Wert wird mit einer Vielzahl gekürzt, und das Ganze ist in der Hinweisweise zu sehen. Die Breite wird durch das öffentliche Variable Menü `--sf-context-menu-inline-size` geändert.

:::example {id="smart-components/settings/long" label="Lange Namen und Werte" preview=sandbox}
:::

### Mobilgeräte und Desktop

`device` • Standardwert: `auto` • [Referenz](#attribute)

Der Punkt, die Wahl oder das Feld der Liste können nur in einer Schrift angezeigt werden: `devices: ['phone']` oder `devices: ['desktop']`. In einem anderen Abschnitt wird der Punkt verborgen und nicht ausgeschaltet, und sein Wert bleibt in `values`, Abfall und `remember`. Die Menge des Menüs messen selbst: `phone` - bereits 600 px seiner Stelle (die nächste Container Größe, sonst Seite), `desktop` - von 600 px (siehe. [Sensorbildschirme](/de/guide/size-and-type/touch-screens/) ) Der Gastgeber, der seine Verlegung bereits kennt, sagt sie mit dem Attribut `device="phone"` oder `device="desktop"`.

Desktop- und Mobilspalten teilen sich bei `phoneSwitch: true` eine Feldliste und deren Reihenfolge. Das Kontrollkästchen steuert die Desktopanzeige, der Zeilenschalter „Auf dem Handy“ die Mobilanzeige (`phone` der Option). Das Listenformat ist dann `[{id, checked, pinned, phone}]`. Eine Option mit `phoneSwitch: false`, etwa eine Systemspalte, reserviert den Platz für den Schalter, ohne ihn zu zeigen. Sein Trefferbereich auf Touchscreens beträgt 44 px.

:::example {id="smart-components/settings/phone-columns" label="Desktop- und Mobilspalten" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: 'Spalten', items: [{
  id: 'columns', type: 'fields', text: 'Spalten', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: 'Bestellung', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: 'Der Kunde', checked: true, phone: true},
    {id: 'manager', text: 'Der Manager', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'Text in einer Zeile', value: false, devices: ['desktop']}];
```

### Wertänderung

Die Veränderung, die ein Mensch macht, kommt zuerst durch die Anfrage, und dann durch die Tatsache:

| Ereignis | Wenn |
|:---|:---|
| `sf-settings-change` | Der Mensch bittet um eine Änderung der Einstellung; das Ereignis wird abgesagt und kommt zum Aufzeichnen. `{id, value, previous, item}` |
| `sf-settings-changed` | Der Wert ist in die Einstellung eingeschrieben, die Zeile zeigt ihn an. `{id, value, previous, item}` |
| `sf-settings-reset` | Die angekündigten Werte zurückzufordern; das Ereignis wird abgesagt |

Die Seite wendet Einstellungen über `sf-settings-changed` an. Muss der Server einen Wert zuerst speichern, brechen Sie `sf-settings-change` ab und antworten mit `setValue` nach seiner Bestätigung. Bis dahin zeigt die Zeile den vorigen Wert. Ereignisse des internen Menüs bleiben intern.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

In diesem Beispiel stimmt der Server auf alles hin, außer auf Push-Benachrichtigungen: Der Schalter bleibt ausgeschaltet.

:::example {id="smart-components/settings/server" label="Bestätigung durch den Server" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Methoden

| Methode | Wirkung | Antwort |
|:---|:---|:---|
| `setValue(id, value)` | Schreibt den Wert in die Einstellung auf; Erhebt keine Ereignisse | `applied`; `refused` mit `not-found` (nicht so eingestellt) oder `invalid` (die Bedeutung nicht passt) |
| `setAll(values)` | Erzeichnen Sie die Karte `{id: Wert}` sofort - zum Beispiel das von der Speicherplatz wiederherstellte Panel; Ereignisse erhöhen nicht | `{outcome: 'applied', count}`; `refused` mit `not-found`, wenn kein `id` |
| `show(id)` | Öffnet das aufstehende Panel, in Form von `drill` - Ebenen bis zur entsprechenden Einstellung, und legt darauf den Fokus | `applied`; `refused` mit `not-found`; `unavailable` mit `no-trigger`; `cancelled`, wenn die Eröffnung aufgehoben wurde |
| `reset()` | Fragt nach `sf-settings-reset`, gibt die angegebenen Werte zurück und hebt `sf-settings-changed` für jede Einstellung auf, die sich verschoben hat | `{outcome: 'applied', count}` oder `cancelled` |

Die angekündigten Werte sind die, mit denen die Seite `items` verleiht hat.

:::example {id="smart-components/settings/api" label="Methoden" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Auswahl speichern

`remember="<Name>"` speichert die Werte als Vorliebe des Menschen - der Schlüssel `sf-settings/<Name>` in `SF.Preferences`. Der Browser hält sie in `localStorage` unter dem Namen `sf-pref:sf-settings/<Name>`, und der Host, der die Benutzervorlieben (`SF.Preferences.useHost`) speichert, erhält sie auch. Die Werte werden nach jeder Änderung aufgenommen und bis zur ersten Abschaltung in die Einstellungen zurückgegeben, so dass das Panel nicht zuerst eine und dann eine andere angezeigt. Es gibt keine Ereignisse: Die Seite läßt `values` lesen, wenn das Element bestimmt ist.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

Ändern Sie die Einstellungen und klicken Sie auf "Nachmal" - ein neues Element mit den gleichen angekündigten Werte zeigt die gespeicherten.

:::example {id="smart-components/settings/remember" label="Werte" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Barrierefreiheit

- Das Panel ist ein Menü mit einem benutzerdefinierten Namen aus `label` („Settings“ auf der russischen Seite, „Settings“ auf Englisch). Der Schalter - `menuitemcheckbox`, die Wahloption - `menuitemradio`, die Schaltfläche - `slider`.
- Die Schaltfläche erhält `aria-haspopup="menu"` und `aria-expanded`. Die Aufschlagplatte legt den Fokus auf die erste Zeile und gibt ihn dem Schaltfläche zurück, wenn er geschlossen wird; im Stream bleibt der Fokus dort, wo der Mensch ist.
- `↓` und `↑` navigieren zwischen Zeilen, `Home` und `End` springen zur ersten und letzten. `Enter` und `Space` schalten um oder wählen eine Option, in `drill` öffnen sie die Auswahl. `→` wechselt eine Ebene tiefer, `←` und `Escape` zurück. Auf der obersten Ebene schließt `Escape` das schwebende Bedienfeld. `←` und `→` ändern den Schieberegler um einen Schritt. `Tab` verlässt das Bedienfeld und schließt es, wenn es schwebt.
- Ein Icon-Button braucht `aria-label`, wie in den Beispielen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `look` | Zeichenfolge | `drill` | `drill`, `rows`, `panel` | Die Verwirrung. `drill` - die aktuelle Wert unter dem Namen und Schevron, die Optionen werden in derselben Panel mit Rückkehr geöffnet. `rows` - Name am Anfang, Steuerelemente am Ende: ruhige Varianten, Schalter, Schaltfläche; die Wahl, deren Varianten nicht neben dem Namen gelegt werden, wird selbst eine Reihe `drill` - Wert unter dem Namen, Varianten mit einem Niveau tiefer (C176 (3)). `panel` (C106) - die Anpassung der Art der Liste in Ihrem Panel: Gruppen mit Abschnitte in einer Dreh- oder Fassung, wenn das Panel eine Suche hat, und in der Gruppe eine Liste von Feldern; das markierte Feld - eine leuchtende Füllung des Themas mit einem Schlag am Ende, die Wahl eines - nur Füllung; das Fenster oben auf der Seite, auf dem Telefon - ein Schlag ab. `tiles` - frühere Name `drill` bis 2027-01-01 (C176 (5)): seine Schalter sind Zeilen, und die Seite, die Anmerkungen über Veraltetung verlangt, wird von ihm einmal gehört. Die Speicherarten des Telefons sind die Spuren von unten (C157 (5)). |
| `apply` | Zeichenfolge | `instant` | `instant`, `button` | Instant - sofort, wie alle Arten: change, dann changed; im Unterwasser ein Button "Löschen" (Return angegebenen Werte). button - wie bei Filter: Änderungen warten in der Panel bis "Anwendung (N)" (N - angegebenen Felder und angeschlossenen Schalter), dann gehen als change und changed, und das Panel schließt; "Löschen" kehrt die angegebenen Werte zurück und die Schließung entlässt nicht angewandt. Andere Arten werden sofort angewendet. |
| `search` | Ja/Nein | nein | — | Die Suche der Ansicht panel wird ausdrücklich aktiviert. Sie empfiehlt sich ab zehn Zeilen. Oberhalb des Inhalts filtert das Feld beim Tippen nach Text, Beschriftung und Suchwörtern ohne Beachtung der Großschreibung. Russisches Jo wird wie Je behandelt. Enthält eine Gruppe eine Feldliste, stellt die Suche die Gruppen als Registerkarten dar. Pfeil nach unten wechselt aus der Suche in die Zeilen. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Die Stufe des Menüs: Zeilen 40 px auf `1` (nach Standard, C22: Website und Dokumentation - normaler Größe, Kompakte - Dichte der Region, `data-sf-density="compact"`), 32 px auf `1/2`. |
| `for` | Zeichenfolge | leer | — | `id` des Seitenelement oder mehrere `id` durch den Schuss - der Druck auf ihn öffnet das Panel; eine andere Art - die Slots `trigger`. |
| `remember` | Zeichenfolge | leer | — | Der Name, unter dem die Werte gespeichert werden: ist die Einstellung einer Person (Klüssel SF.Preferences sf-settings/&lt;name&gt; in der Browser localStorage sf-pref:sf-settings/&lt;name&gt; und der Host, der die Einstellungen Ihres Benutzers speichert, erhält sie). Die Werte werden nach jeder Änderung vollständig eingetragen und in Punkte bis zur ersten Abschreibung zurückgegeben. Speicherte Wert - offene Format (C438 (5)): JSON Typ {&lt;id&gt;: &lt;value&gt;} - Logische Wert des Schaltzeins, ID der Auswahl, Bereichnummer, Farbname oder #rrggbb, Feldliste [{id, checked, pinned}]. Daher wird die Website bis zur ersten Ablehnung des in der Kernlesung beschriebenen in head sfPreference('sf-settings/&lt;name&gt;') (core/js/preferences.js PREPAINT_READER) angewendet, die dieses Objekt zurückgibt oder null, ohne seine Kopie. |
| `device` | Zeichenfolge | `auto` | `auto`, `phone`, `desktop` | Layout, in dem Einträge erscheinen (Core-`SF.device`). `auto` misst den nächsten Größencontainer oder die Seite und liefert `phone` unter 600 px und `desktop` ab 600 px. Alternativ setzt der Host `phone` oder `desktop` selbst. Ein Eintrag mit `devices` erscheint nur in den genannten Layouts. |
| `label` | Zeichenfolge | — | — | Der Name des Paneels ist nicht angegeben. |
| `apply-count` | Zahl | — | — | Die Zahl, die "Anwendung (N)" in einem Panel mit dem Button angezeigt wird, wenn sie eine Seite betrachtet (Filter, dessen Bedingungen nicht die Zeilen dieses Panels sind); Gesamt von 0. Wenn nicht festgelegt, betrachtet das Panel selbst: die markierten Felder und die eingeschlossenen Schaltflächen. |
| `close-label` | Zeichenfolge | — | — | Der Schließknapp wird bei der Aufschließ-Paneel und bei der Panel genannt, die im Fenster der Seite steht (sf-modal, sf-drawer, &lt;dialog&gt;) ohne den Schließknapp (C438 (1)); ohne Bedeutung - „Schließen“ / „Schließen“ in der Sprache der Seite. |
| `reset-label` | Zeichenfolge | — | — | Text des Abfälle-Taste unter dem Panel (C438 (3)); ohne Bedeutung „Abfälle“ / „Reset“ in der Sprache der Seite. |
| `search-placeholder` | Zeichenfolge | — | — | Wörter im Suchfeld des Panels und sein Name; wenn nicht angegeben, „Find“ / „Find“ in der Sprache der Seite. |
| `empty-text` | Zeichenfolge | — | — | Was sagt das Panel, wenn die Suche keine Zeilen gefunden hat; wenn nicht angegeben - "Nichts gefunden" / "Nothing found" in der Sprache der Seite. |
| `pin-label` | Zeichenfolge | — | — | Das Wort der Festigungsknapp in einer unfehlten Zeile: seine Anzeige und sein Name vor dem Text der Zeile („Festig: Frist“); wenn nicht angegeben – „Festig“ / „Pin“ auf der Seite. |
| `unpin-label` | Zeichenfolge | — | — | Das Wort der Festungsknoppe in der festgelegten Zeile; wenn nicht angegeben - "Erstellen" / "Unpin" auf der Sprache der Seite. |
| `move-label` | Zeichenfolge | — | — | Ein Hinweis auf die Liste, die verordnet wird (wie eine Zeile übertragen werden kann); wenn nicht angegeben - "Alt mit den Schildkröten nach oben und unten ändert die Ordnung" in der Sprache der Seite. |
| `items` | Liste | `[]` | — | Einstellungen und ihre Werte: {id, type: switch, text, value: true}, {id, type: choice, text, value: `<id der Variante>`, options: [{id, text, icon?, swatch?}]}. `swatch` akzeptiert eine CSS-Farbe oder ein Paar `{light, dark}`. Eine gültige Farbe erscheint in jeder Darstellung als Kreis vor dem Namen der Option und hat Vorrang vor dem Symbol. Ungültige Farben werden nicht angezeigt. Weitere Einstellungen: {id, type: range, text, value, min, max, step, unit}, {id, type: color, text, value: &lt;Palettenfarbe oder #rrggbb&gt;, options?: [Farbnamen], custom?: false}, {type: heading, text}, {type: separator}, {type: group, text, items}. Die Farbe erscheint in der Zeile als Kreis. Die nächste Ebene zeigt standardmäßig zehn Farbtöne und „Eigene Farbe …“, das sf-input-color auf „Benutzerdefiniert“ öffnet. Einstellungen unterstützen icon und caption, Einstellungen und Optionen disabled. `tile` wird ohne tiles-Ansicht ignoriert. Setzbar als Eigenschaft oder vom Server ausgegebenes JSON. Die Ansicht panel unterstützt außerdem {id, type: fields, text, options: [{id, text, checked, pinned, disabled}], sortable, pinnable} für lange Listen wie Tabellenspalten. sortable erlaubt Ziehen am Griff und Alt+Pfeiltasten, pinnable fixiert Einträge oben. Der Wert lautet [{id, checked, pinned}] in dieser Reihenfolge mit fixierten Einträgen zuerst. In panel kann auch eine Auswahl (`choice`) sortiert und fixiert werden, etwa für Filtervorlagen. Ein Hintergrund markiert den gewählten Eintrag, der Griff steht am Anfang, die Stecknadel am Ende. Der Wert bleibt die ID der gewählten Option, arrange und arranged liefern die Reihenfolge als [{id, pinned}]. sortable: false und pinnable: false an einer Option blenden Griff beziehungsweise Stecknadel aus, halten ihren Platz frei und halten die Option beim Umsortieren an ihrer Position. Einträge, Gruppeneinträge und Optionen von Feldlisten oder Auswahlen unterstützen devices: ["phone"] oder ["desktop"] (Core-`SF.device`). In anderen Layouts bleiben sie mit ihrem Wert erhalten, sind aber ausgeblendet. phoneSwitch: true zeigt je Feld den Schalter „Auf dem Handy“ (phone der Option) in der gemeinsamen Desktop- und Mobilliste. Der Wert lautet dann [{id, checked, pinned, phone}]. phoneSwitch: false an einer Option lässt den Platz für den Schalter frei. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `setValue(args: object)` | Objekt | Es speichert die Bedeutung einer Einstellung: die Antwort der Seite auf den abgeschafft `change` oder die Bedeutung, die beim Laden wiederhergestellt wurde. Ereignisse erhöht nicht. `not-found` - keine Einstellung mit solchen `id`, `invalid` - die Bedeutung ist nicht geeignet für sie. |
| `setAll(args: object)` | Objekt | Er schreibt die `{id: Wert}`-Wertkarte in die Einstellungen mit diesen `id` - das Panel, das aus dem Lager hergestellt wird, mit einem Anruf. Ereignisse erhöhen nicht. `not-found`-Ablehnung - keine `id`-Karte gehört zur Einstellung. |
| `show(args: object\|string)` | `Promise<object>` | Sie geht zu einer Einstellung: das Aufstiegspaneel öffnet sich bei seinem Button, `drill`-Spiegel öffnet die Ebenen bis zur Einstellung, Fokus auf seine Linie. `not-found` - Einstellungen mit solchen `id` nicht; `unavailable` mit `no-trigger` - die Aufstiegspaneel-Button nicht auf der Seite; `cancelled` - die Öffnung des Menüs abgesagt. |
| `reset()` | Objekt | Erhebt die angekündigten Werte – die, mit denen die Seite Einstellungen gegeben hat – nach `reset` zuerst; `changed` kommt für jede Einstellung, die sich verändert hat, einmal. Der Verarbeiter, der `reset` abgelehnt hat, bewahrt die aktuellen Werte. |
| `open(args?: object)` | `Promise<object>` | Das Fenster der Art `panel` öffnet sich bei dem ersten Trigger-Button, wie beim Drücken auf die Tabelle mit der angegebenen Nummer, wenn Gruppen - Tabellen (das offene Panel geht auf diese Tabelle). `not-popup` für eine andere Art oder für einen Panel im Strom; `no-trigger` - wenn der Trigger nicht auf der Seite ist; wird abgesagt, wenn die Seite `open` abgesagt hat. |
| `close()` | Objekt | Schließt das offenen Fenster der Art `panel` aus dem Script (`close` mit Grund `api`, kann abgeschafft werden); was der Schwarzenberg bei `apply="button"` hält, wird abgeschafft. `not-open` abgeschafft, wenn das Fenster nicht geöffnet ist; abgeschafft, wenn die Seite `close` abgeschafft hat. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | Der Mensch bitten, die Einstellung zu ändern: eine Anfrage, die zum Wertschrift kommt. abgesagt - nichts ändert sich, die Zeile zeigt die frühere Wert, bis die Seite `setValue` antwortet. |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | Tatsache: Wert ist in die Einstellung eingeschrieben, die Zeile zeigt, `remember` hat ihn bewahrt. Hier verwendet die Seite die Einstellung. `reset` hebt sie einmal für jede verschiebte Einstellung auf; `setValue` und `setAll` hebt sie nicht auf. |
| `sf-settings-reset` | Leere Variable/Objekt | Sie werden gebeten, die angekündigten Werte zurückzugeben (Aktion `reset`): Anfrage. |
| `sf-settings-open` | Leere Variable/Objekt | Das aufsteigende Panel der Art des Panels ersucht, sich zu öffnen (es ist die Button, Show): Die Anfrage kommt vor dem Zeichnen des Panels. Wenn es abgeschafft wird, bleibt das Panel geschlossen. Andere Arten öffnen ihre eingegeben sf-menu-context, die ihre Open senden. |
| `sf-settings-opened` | Leere Variable/Objekt | Die aufsteigende Panel-Aussicht ist geöffnet und gezeichnet. |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Die aufkommende look="panel" fordert, dass sie geschlossen werden: escape, outside (auswärts drücken), close (Schließen- oder erneut rufknopf) oder api (Anwendung, Abreise auf Tab, Skript); unsaved meldet, dass der Entwurf bei apply="button" etwas geändert hat. Wenn das Ereignis abgesagt wird, bleibt das Panel offen. Das Flowchart-Panel, das im Fenster der Seite steht, fragt ebenfalls, wenn er auf den Schließknopf drückt (Ursache close, C438 (1)); wenn es nicht abgeschafft wird, schließt das Fenster mit seinem Schließen. |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Das Outflow-Panel look="panel" ist geschlossen; das Panel im Fenster der Seite - das Fenster stimmte zu schließen, um die Schließung (gründe close). |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | Der Mensch trägt oder festlegt die Wahl, die ordnet wird (`sortable` oder `pinnable`, Art `panel`; Filtervorlagen): Die Ereignis kommt vor der Aufnahme der Ordnung. Wenn sie abgesagt werden, bleiben die Zeilen wie es war. Wenn Sie den Button verwenden, geht es auf „Anwendung“. Die Liste der Felder ist die Bedeutung: `change` und `changed`. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | Tatsache: Die neue Wahlordnung ist in ihre Varianten eingeschrieben, und die Zeilen zeigen sie an; `remember` speichert nur die Werte (die gewählte Variante), aber nicht die Ordnung. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-settings>`, Vertrag `smart.settings` Version `1.13.4` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Es wird als Menü gelesen; der Name der Komponente selbst legt; von der Tastatur: `Tab` setzt den Fokus auf das Panel (eine Haltestelle), die Schildkröten über die Zeilen, `Home` und `End` - zum ersten und letzten; `Enter` oder `Leerzeichen` wechseln, wählen die Option oder öffnen die eingebettete Liste, `→` geht in, `←` und `Esc` zurück; der Schall bewegt `←` und `→`, `Esc` auf der oberen Ebene schließt das Panel und kehrt den Fokus auf den Button zurück. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## Siehe auch

- [Kontextmenü](/de/smart/navigation/context-menu/) - das Menü, aus dem das Panel gesammelt wird, und die Zeilen mit dem Wert für gemischte Menü.
- [Sprache wählen](/de/smart/navigation/language/) - Sprache der Website mit einem einzelnen Schalter.
- [Knöpfe mit Symbolen](/de/smart/actions/icon-buttons/) - Die Button, die das Panel öffnet.
- Rezepte: [„Panel über die Liste“](/de/recipes/find/list-toolbar/)
