---
title: "Kontextmenü"
description: "Zeigt wenige Aktionen zu einem Objekt und lässt sich mit den üblichen Menütasten bedienen."
---

# Kontextmenü

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

Das Kontextmenü zeigt eine kurze Liste von Aktionen für eine Seite, Tabellenzeile, Datei oder ein Profil. Die Einträge kommen aus Daten und lassen sich per Tastatur bedienen. `openFor` öffnet das Menü an einer Schaltfläche und verwaltet es danach. Für eine Formularauswahl verwenden Sie [Dropdown-Liste](/de/smart/navigation/dropdown/), für mehrere Einstellungen [Einstellungen](/de/smart/navigation/settings/).

Das statische Markup ohne JavaScript beschreibt [Kontextmenü](/de/components/navigation/context-menu/). Das Kontextmenü übernimmt dessen Gestaltung.

## Beispiel

:::example {id="smart-components/context-menu/overview" label="Dateiaktionen"}
:::

## Markup

Das Menü braucht einen zugänglichen Namen und Einträge. Bei einem Popup hält `popup` das Menü bis zum Öffnen verborgen:

```html
<sf-menu-context popup aria-label="Seitenaktionen"></sf-menu-context>
```

Alle Aktionsmenüs verwenden dasselbe Muster: Die Einträge stehen in der Eigenschaft `entries`, `popup` verbirgt das Menü bis zum Öffnen und `toggleFor({anchor: Schaltfläche})` öffnet es an der Schaltfläche oder schließt es, wenn es dort schon geöffnet ist. Die Auswahl eines Eintrags löst `sf-menu-context-select` aus.

:::example {id="smart-components/context-menu/standard" label="Aktionsmenü"}
:::

### Menüeinträge als Daten

`entries` ist ein Array von Einträgen, gesetzt als Eigenschaft oder als JSON im Attribut. Wenn `entries` gesetzt ist, ersetzt es `items` und die Einträge aus dem Markup. Ein Datensatz ohne `type` ist ein Menüeintrag:

- `id` wird bei der Wahl zurückgegeben, `text` - Beschriftung;
- `icon` - Name der Ikon Material Symbols vor dem Beschriftung, `caption` - zweite Zeile unter dem Beschriftung;
- am Ende der Zeile stehen `value` - die aktuelle Bedeutung, z. B. die ausgewählte Sprache, und `shortcut` - die Kombination von Tasten; beide nur angezeigt werden;
- `kind: 'check'` oder `kind: 'radio'` macht den Punkt markiert, `checked` - seine Markierung: der Halsch `check` steht links, in der Kolonne der Ikonen, die `radio` gewählt wird mit einem Schleier der Zeile markiert;
- `submenu` - eine Masse von Aufzeichnungen, die sich auf der Seite des Punkts öffnet;
- `danger` betont eine gefährliche Wirkung, `disabled` - unzugänglich, `current` - der Ort, an dem sich die Person befindet;
- `href` macht den Punkt eine Referenz, `lang` - die Sprache, in der das Beschriftung geschrieben ist;
- `avatar` - Adresse des Bildes am Anfang der Zeile statt einer Ikon, zum Beispiel das Logo der Website oder ein Foto eines Menschen; ohne Bild werden die Initialen `initials` geschrieben.

Die anderen Aufzeichnungen werden durch `type` eingegeben: `{type: 'separator'}` - Teiler, `{type: 'heading', text}` - Titel einer Gruppe von Punkten. Wenn die Ikon mindestens einen Punkt hat, bleibt die Stelle unter der Ikon bei allen und die Beschriftungen beginnen auf einer Linie.

### Menüeinträge im Markup

Das Menü ohne `entries` zeigt Punkte, die von `slot="content"` übertragen werden: `<sf-button>`, natürliche `<button>` und `<a href>`. Normalerweise nehmen `<sf-button>` der Art `ghost` mit `on-surface` Schema und Größe `1/2`; halten Sie in einem Menü Punkte einer Größe.

Punkte können auch Daten in der Eigenschaft von `items` übertragen werden: jedes Element der Masse - `{component, props}`. Für `component: 'sf-button'` in `props` lesen `text`, `type` (Buttonart), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled` und der Verarbeiter `'@click'`. `text` ohne Punkte zeigt im Menü einfache Text.

## Varianten

### Größe der Menüeinträge

Das Menü hat zwei Größen: `size="1/2"` (vorherigermaßen) und `size="1"`. Die Zeilen des Menüs mit der Höhe aus dem gleichen Größenfeld; von der Größe abhängen Text, Ikonen, Rückzüge, Suche und Keller.

:::example {id="smart-components/context-menu/sizes" label="Menügrößen 1/2 und 1"}
:::

### Dichte

`data-sf-density` • [Dichte](/de/guide/size-and-type/density/)

Bei kompakter Dichte – `data-sf-density="compact"` an der Wurzel des Bildschirms oder des
Bereichs – sinken die Menüzeilen zusammen mit Schaltflächen und Feldern um eine Stufe. Ein eigenes
Dichteattribut gibt es nicht; ein ausdrückliches `size` hat Vorrang vor der Dichte. Auf dem Telefon sind beide
Muster gleich: Dort wirkt die Dichte nicht.

:::example {id="smart-components/context-menu/density" label="Normal und kompakt" preview=inline}
:::

## Zustände

### Nicht verfügbar

`disabled` in der Aufzeichnung macht das Punkt unzugänglich: die Schildkröten verpassen es, und wählen Sie es nicht. `danger` bemerkt eine gefährliche Wirkung, `current` - der Ort, an dem sich die Person befindet.

:::example {id="smart-components/context-menu/state-disabled" label="Nicht verfügbar"}
:::

### Markiert

`kind: 'check'` macht den Punkt Flaggen: Man kann mehrere, `checked` - eine Marke. Die Spitze steht links, in der Spitze der Ikonen und die gleiche Breite; die Spitze bleibt bei allen Linien des Niveaus, wenn man mindestens eine bemerken kann, so dass die Beschriftungen beginnen auf einer Linie. Eine unmerkbare Zeile zeigt an diesem Ort ihre Ikon, wenn sie vorhanden ist. Die Anwendung wird gespeichert - siehe [Menüeintrag auswählen](#menüeintrag-auswählen).

:::example {id="smart-components/context-menu/state-checked" label="Markiert"}
:::

### Ausgewählter Eintrag

In der Liste, wo eine ausgewählt wird - `kind: 'radio'` oder Optionen auf der Ebene des Ablaufs-Panels - die ausgewählte Zeile mit einer weichen Füllung, ohne Schleier. Es gibt keine Plätze unter dem Gallen am Ende der Zeile: Die Zeilen nehmen die gesamte Breite ein, und die Bedeutung `value` endet mit dem rechten Abstieg des Panels. Hinweis auf andere Zeilen - eine neutrale Unterlage, die Fokusseite der Tastatur - ein Rahmen, so dass sie nicht mit der ausgewählten Zeile verwechselt werden. Der Schloss wird von der Klasse `.sf-context-menu-item--chosen`.

:::example {id="smart-components/context-menu/state-chosen" label="Ausgewählter Eintrag"}
:::

## Verhalten

### An einer Schaltfläche öffnen

`openFor({anchor: Schaltfläche, options})` öffnet das Menü im oberen Stock der Seite: es wird nicht durch den drehenden Block geschnitten und die Tabelle nicht verschlossen. Das Menü steht unter dem Button am Anfang, und am Ende des Fensters wird es nach oben oder nach oben drehen; wenn das Fenster unter dem Menü liegt, werden seine Zeilen drehen. Der Ersatz öffnet sich auf der Seite, und sein erstes Punkt steht auf der gleichen Linie mit dem Punkt, der es öffnet. Die Breite des Menüs wird unter dem längsten Punkt, von der unteren Grenze `--sf-e8` bis zum oberen `--sf-g2` angepasst; das Menüs, das breiter ist, wird die Variable `--sf-context-menu--min-inline-size` angegeben.

`options` präzisiert die Entdeckung: `side` - die Seite des Buttons (`block-end` nach Vorlage, `block-start`, `inline-start`, `inline-end`), `align` - die Ausgleichung nach dem (`start` nach Vorlage, `center`, `end`), `focus` - wo der Fokus steht: auf den ersten Punkt (`first`, nach Vorlage), auf den letzten (`last`) oder nirgendwo (`none`). `toggleFor({anchor: Schaltfläche, options})` schließt das Menü, das bei diesem Button geöffnet wird, und sonst öffnet es; `close()` schließt das Menü zusammen mit dem Ersatz.

Das Menü, das durch `openFor` geöffnet wird, wird selbst verwaltet: `Escape` schließt das aktuelle Niveau, und `Tab`, drücken Sie außerhalb des Menüs und wählen Sie den Punkt, schließen Sie das gesamte Menü und geben Sie den Fokus zurück, wo es vor der Öffnung war, und wenn der Fokus nicht irgendwo stand - auf den Button, in dem das Menüs geöffnet wurde. Die Eröffnung und Schließung werden die Ereignisse von `sf-menu-context-open` und `sf-menu-context-close` gemeldet. `openFor` und `toggleFor` geben die Versprechen mit dem Ergebnis zurück: `{outcome: 'applied', value}`, wo `value` - ob das Menü nach der Anrufe geöffnet ist; `refused` mit dem Grund `prevented` (Der Veranstalter hat nicht geöffnet) oder `invalid` (nicht ein Element übertragen); `unavailable`, wenn das Menü nicht irgendwo geöffnet werden kann. Warten Sie auf das Ergebnis, wenn der nächste Schritt abhängt, ob das Menü geöffnet ist.

Jeder Beispielknopf öffnet das gleiche Menü auf seiner Seite; das Zeitschrift zeigt das Öffnen und Schließen an.

:::example {id="smart-components/context-menu/open-side" label="Vier Positionen an der Schaltfläche" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### Menüeintrag auswählen

Die Wahl auf jeder Ebene, einschließlich der Ersatz, kommt durch eine Ereignis `sf-menu-context-select` im Menü selbst. In `event.detail` - `id` und Aufzeichnung `entry`; für den genannten Punkt `checked` - die Kennzeichnung, die der Punkt bitten, zu legen, für den gewöhnlichen - `null`. Nach der Auswahl wird das Menü geschlossen. Um offen zu bleiben, z. B. in einer Liste mit mehreren Kennzeichnungen, wenden Sie die Ereignis durch `preventDefault()` oder geben Sie `keepOpen: true` an.

Die Kennzeichen `check` und `radio` werden in der Applikation gespeichert: Nach dem Ereignis schreibt sie den neuen `checked` und die Bedeutung von `value` in `entries` auf, wie im Beispiel oben.

Im Beispiel der Kennzeichnung schließen die Spalten das Menü nicht ab: bei `keepOpen: true` können mehrere Spalten gleichzeitig eingeschaltet werden.

:::example {id="smart-components/context-menu/select" label="Tabellenspalten auswählen" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Breite und Fußzeile

Die Breite wird durch das Attribut `width` oder das Parameter `openFor({anchor: Schaltfläche, options: {width}})` angegeben:

- `content` (nach Vorabschluss) - in der längsten Reihe, innerhalb von `--sf-context-menu--min-inline-size` und `--sf-context-menu--max-inline-size`;
- `trigger` - genau auf dem Button, der das Menü öffnet, wie bei der Auswahl der Website oder des Profilenmenü; die lange Zeile wird mit mehrpunkten geschnitten;
- die CSS-Länge, z.B. `16rem`.

Das Fenster mit eigenem Inhalt (`slot="content"`) wird aus den gleichen Teilen zusammengefasst: `.sf-context-menu-top` für die Suche oder den Titel, `.sf-context-menu-body` für die Drehliste und die Unterwasser in `slot="footer"` mit Knoten wie „Holen“ und „Anwendung“. Die Unterwasser steht unter den Zeilen und bleibt an der Stelle, bis die Liste dreht; seine Knoten teilen die Breite gleich.

```html
<sf-menu-context popup size="1/2" aria-label="Einstellungen">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="Abwerfen"></sf-button>
  <sf-button slot="footer" size="1/2" text="Anwendung"></sf-button>
</sf-menu-context>
```

Das Web-Menü ist genau mit dem Button breit, die lange Linie geschnitten; der Filter ist ein Fenster mit einem Abfall, dessen Button die Breite gleich teilt.

:::example {id="smart-components/context-menu/width-footer" label="Breite der Schaltfläche und Fußzeile mit Aktionen"}
:::

### Von der Seite gesteuertes Menü

Ein Menü ohne `popup` wird an seiner Stelle im Markup gerendert und öffnet oder schließt sich nicht selbst. Die Seite blendet es per Klick oder Rechtsklick ein und setzt nach dem Rendern mit `focus()` den Fokus hinein. Bei `Escape` und nach einer Auswahl blendet sie das Menü aus und gibt den Fokus an die öffnende Schaltfläche zurück. Die Aktion des Eintrags ist ein reguläres `click` auf der Schaltfläche. Blenden Sie den umgebenden Container aus. `<sf-menu-context>` selbst belegt keinen Platz und das Attribut `hidden` wirkt dort nicht.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

Die Datei-Taste zeigt und versteckt das Menü selbst; `Escape` und die Auswahl des Punkts verbergen es und geben den Fokus auf den Button zurück.

:::example {id="smart-components/context-menu/page-owned" label="Menüanzeige durch die Seite"}
:::

### Ein Menü für die ganze Seite

`SF.menu.open()` öffnet das Standardmenü der Aktionen der Seite am Knopf oder in einem Winkel an der Fensterstelle, ohne seine Kennzeichnung. Das Menü auf der Seite ist eins: Bei dem ersten Aufruf lädt Loader `<sf-menu-context>` auf, und innerhalb des offenen Modalfensters öffnet sich das Menü darin. Der Aufruf gibt das Versprechen mit der ausgewählten Zeile `{id, entry}` oder `null` zurück, wenn das Menü ohne Auswahl geschlossen wurde; es endet nicht mit einem Fehler.

```js
const choice = await SF.menu.open({
  anchor: button,                       // oder x und y — Punkt im Fenster
  label: 'Aktionen mit der Datei',            // Name des Menüs für den Screenreader
  entries: [{id: 'rename', text: 'Umbenennen'}, {id: 'delete', text: 'Löschen', danger: true}],
  returnTo: row,                        // wohin man den Fokus zurückschickt
});
if (choice?.id === 'delete') remove(row);
```

Mit dem Wiederbelastung des gleichen Button wird das offene Menü geschlossen; die neue Öffnung schließt die vorherige und die vorherige entspricht `null`. `entries` - die gleiche Aufzeichnung, die bei `<sf-menu-context>`; `size` stellt einen Grad der Größe, ohne ihn das Menü nimmt einen Grad dessen, was es eröffnet hat. Der Fokus kehrt auf `returnTo` zurück, ohne ihn - dort, wo er war. Die " ✍" Zeilen, die "Ein weiteres" Aktionsplatte, die rechte Maus-Taste und das Menü-Taste öffnen das gleiche Menü mit den gleichen Punkten.

:::example {id="smart-components/context-menu/page-menu" label="Aktionsmenü der Zeile" preview=sandbox log_console=true log_open=false}
:::

### Untermenü im selben Bedienfeld

Die Abwechslung wird nach dem Vorabschnitt auf der Seite geöffnet - `submenu="flyout"`. Das Attribut `submenu="drill"` hinterlässt einen einzigen Panel: statt seiner Zeilen zeigt er eine Ersatzstelle, und in der Hatze erscheint die Schild "nach" und der Name des Punkts, durch den sie eingegangen sind. Die Panelbreite wächst nicht von der Tiefe - das ist die Antwort auf das Panel, das sich auf jedem Niveau ausblüht.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="Ansicht"></sf-menu-context>
```

Bei einem Punkt mit der Änderung des Wertes `value` steht in diesem Fall unter dem Namen: Der lange Wert wird durch eine Vielzahl gekürzt (die vollständig in der Hinweisung ist) und bewegt nicht das Schussfeuer. Der lange Name wird auf die zweite Zeile übertragen, weil die Breite der Panel festgelegt ist.

`Escape` und `←` erstmals auf die obere Ebene zurückkehren – der Fokus steigt auf die Linie, über die Sie eingegangen sind – und schließen das Menü nur auf der oberen Ebene. `→` und `Enter` gehen auf die Ebene unten. Der Fokus geht auf ein neues Niveau und nach dem Knollen mit der Maus, nur ohne Rahmen, so dass die Tasten weiterhin arbeiten. Das geschlossene Menü wird zum nächsten Mal von oben geöffnet. Die gleichen Methoden sind `drillInto(Der Weg)`, `drillBack()`.

Das Panel, das die Seite anzeigt (ohne `popup`), kehrt auch nach `Escape` und `←` auf die höhere Ebene zurück. Auf der eingebetteten Ebene `Escape` kommt die Seite nicht: Die Seite versteckt das Menü nur von der oberen Ebene.

Öffnen Sie die „Sortierung“: der Ersatz wird in das gleiche Panel eingeführt, die lange Wert wird unter dem Namen geschnitten, die Schild in der Hat führt zurück.

:::example {id="smart-components/context-menu/drill" label="Untermenü im selben Bedienfeld" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Profilmenü

Das Profilmenü nutzt dieselben Einträge und drei weitere Zeilentypen. `{type: 'header'}` zeigt das Profil: Name in `text`, darunter `caption` als Zeichenfolge oder Array und Foto `avatar`. Ohne Foto erscheinen Initialen aus dem Namen oder aus `initials`. `{type: 'choice'}` zeigt mehrere Optionen `options` nebeneinander, etwa für das Farbschema. Die Auswahl erscheint sofort, das Menü bleibt offen und das Ereignis enthält `id` der Option und `group` als `id` der Zeile. `keepOpen: false` an der Auswahlzeile schließt das Menü bei einer Auswahl. `{type: 'note'}` zeigt eine Erläuterung in kleiner Schrift.

Punkt mit `search: {placeholder, empty}` öffnet den Ersatz mit dem Suchfeld: es schrumpft die Punkte nach Beschriftung, die zweite Zeile und die Worte von `keywords`, und `empty` - Text, wenn nichts gefunden wurde.

:::example {id="smart-components/context-menu/profile" label="Profilmenü"}
:::

### Zeilen mit Werten

Die Aufzeichnung mit `type` - `switch`, `choice`, `range` - wird nicht durch eine Mannschaft, sondern durch eine Zeile, die den Wert zeigt und ändert, wie das Thema im Profilmenü oben ausgewählt. Solche Zeilen sind für ein gemischter Menü erforderlich, wo neben den Aktionen eine oder zwei Einstellungen stehen. Die Bedeutung ändert die Ereignisse `sf-menu-context-change` (abgesagt, bis zur Aufzeichnung) und `sf-menu-context-changed` (nach der Aufzeichnung) und Methoden `setValue`, `setAll`, `show` und `reset` - sie sind in der Referenzfolge unten. Das Panel, in dem einige Einstellungen sind, ist eine separate Komponente [Einstellungen](/de/smart/navigation/settings/) (`<sf-settings>`): drei Arten von Schaltfläche, Button oder Ort im Strom der Seite, das Speicher der Wahl.

Im Beispiel zwei Befehle und zwei Einstellungen: Schalter und Schalenschleife. Das Journal zeigt `sf-menu-context-changed` mit neuem und alten Wert.

:::example {id="smart-components/context-menu/value-rows" label="Befehle und Einstellungen in einem Menü" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### Suche

Die Eigenschaft `search: {placeholder, empty}` setzt ein Suchfeld vor die Zeilen. In einem Eintrag öffnet sie ein Untermenü mit Suche. Gefiltert wird nach Beschriftung, zweiter Zeile und Wörtern aus `keywords`. `empty` erscheint ohne Treffer. Beim Öffnen erhält das Suchfeld den Fokus. `↓` wechselt zu den Zeilen.

Das Feld steht an der Stelle: nur die Zeilen drehen sich, in ihrem Bereich unter dem Feld, und die Drehbarkeitsstraße beginnt unter ihm. Um das Feld - 8 px, wie auch der Abwärtsbereich des Panels, beide Größen des Menüs; die Zeilen stehen dort, wo ohne Suche. So ist jedes Menü mit Suchanfragen eingerichtet: Oberfläche, Ersatz und Panel mit Abstand.

:::example {id="smart-components/context-menu/search" label="Suche" preview=sandbox log_console=true log_open=false}
:::

### Serverseitige Suche

Wenn es zu viele Punkte gibt, um sie alle zu übermitteln, antwortet der Host auf die Suche. Das Eigentum `search` des Menüs selbst stellt ein Feld über Zeilen, und `search: {remote: true}` schaltet die Suche nach Punkten ab: Für jede Anfrage hebt das Menü ein Ereignis `sf-menu-context-search` von `detail.query` auf, und der Host schreibt die gefunden Punkte in `entries` auf. Für die Ersetzung setzt das gleiche `search: {remote: true}` in die Aufzeichnung des Punktes. Das Schließen des Anfragenmenüs erhöht nicht.

```js
menu.search = {placeholder: 'Suche nach einer Website', empty: 'Nichts gefunden.', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

Der Host entscheidet selbst, wie lange er zurückkehren soll und was er mit einer veralteten Anfrage tun soll, solange der Server antwortet.

:::example {id="smart-components/context-menu/host-search" label="Suche auf der Serverseite" preview=sandbox log_console=true log_open=false}
:::

### Einstellungen für Listenansichten

Das Panel mit Abschnellen oder Fassern - die Anpassungen der Liste, Stücke, Filter - sammelt [Einstellungen](/de/smart/navigation/settings/) von `look="panel"`.

## Anwendung

### Sprachauswahl in der Kopfzeile

Eine Schaltfläche mit `translate`-Symbol öffnet das Sprachmenü. Jeder Eintrag steht in seiner Sprache und trägt `lang`. Der gewählte Eintrag bekommt `radio` und eine farbliche Hervorhebung. Die Seite ruft `SF.language.use(code)` auf und setzt `lang` und `dir` am Dokument. Arabisch läuft im Beispiel von rechts nach links. Der zugängliche Name der Schaltfläche nennt die aktuelle Sprache („Sprache: Deutsch“). Das Symbol bleibt gleich. Weitere Informationen zur Übersetzung von Komponententexten stehen in [Schnittstellensprache](/de/guide/size-and-type/language/).

:::example {id="smart-components/context-menu/language" label="Sprachenmenü"}
:::

## Barrierefreiheit

- Auf der Sensor-Screene ist jede Linie des Menüs - Action, Flagge, Option - nicht unter 44 px, um den Finger zu fangen; mit dem Maus bleiben die Linien auf der Schritte der Größe.
- Das Menü benötigt einen zugänglichen Namen: `aria-label` auf `<sf-menu-context>`. Das Substantium erhält den Namen nach der Beschriftung des Punktes, der es geöffnet hat.
- Punkte aus `entries` erhalten die Rollen von `menuitem`, `menuitemcheckbox` oder `menuitemradio` mit `aria-checked`; Punkt mit Ersatz - `aria-haspopup` und `aria-expanded`. Profil-Titel und Erläuterung - gewöhnliche Text, Varianten der Wahl - `menuitemradio` in der Gruppe.
- In der `Tab`-Reihenfolge bleibt ein Eintrag. Pfeil nach oben und unten wechseln zyklisch zwischen den Einträgen, `Home` und `End` springen zum ersten und letzten, `Enter` und `Space` wählen. Deaktivierte und ausgeblendete Einträge werden übersprungen.
- In einem Menü, das über `openFor` geöffnet wird, öffnet `→` eine Abwechslung, `←` und `Escape` schließt die aktuelle Ebene, `Tab` schließt das gesamte Menü.
- Im Menü und im Suchwechsel steht der Fokus im Feld: Buchstaben und Seitenstreifen bleiben im Feld, `↓` wechselt zu den Punkten.
- Die gewählte Zeile `radio` gibt die Wahl über `aria-checked="true"` und nicht nur durch den Überschlag bekannt.
- Die Taste, bei der das Menü geöffnet ist, erhält `aria-haspopup="menu"` und `aria-expanded`. Das Menü, das von der Seite gesteuert wird, meldet den Zustand durch `aria-expanded` auf dem Taste mit der Kraft der Seite.
- Das `role`-Attribut mit einem anderen Wert als `menu` schließt das Menü-Tastaturmodell aus: Stellen Sie es nur dann ein, wenn Punkte keine Befehlsätze sind.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `text` | Zeichenfolge | leer | — | — |
| `content-class` | Zeichenfolge | leer | — | — |
| `popup` | Ja/Nein | nein | — | Bis zum Öffnen mit `openFor()` wird das Menü nicht gerendert. Ohne dieses Attribut bleibt es an seiner Position gerendert, auch wenn `openFor()` es geschlossen hat. Bei diesem Aufruf warnt `openFor()` einmal in der Konsole. |
| `submenu` | Zeichenfolge | `flyout` | `flyout`, `drill` | Wie sich eine Zeilewechsel öffnet: `flyout` (die zweite Panele neben der Zeile, standardmäßig) oder `drill` (selbe Panele zeigt die Änderung statt ihrer Zeilen mit Rückkehr und der Beschriftung des Elternteils in der Kappe). |
| `size` | Zeichenfolge | `1/2` | `1/2`, `1` | Größe des Menüs - Grad auf der Schritte der Region: Höhenlinien aus dem Feld dieser Größe und sein Text, Abschnitte, Suche und Unterwasser. 1/2 nach Standard - 32px und 14px in der Seite, 28 und 12 in der Kompaktfläche, Linien nicht unter 44 unter dem Finger auf dem Telefon; 1 - Grad höher (40/16, in der Kompakt 32/14). Die Dichte wird von dem Element, das das Menü öffnet, oder von dem, was im Öffnungspunkt steht, erreicht. Die Größe des Elternteils ersetzt. |
| `width` | Zeichenfolge | `content` | — | `openFor()` bestimmt die Menübreite nach Inhalt. Die Stufen kommen aus den Core-Variablen `--sf-popup-*-width` und sinken bei kompakter Dichte zusammen mit der Textgröße. `content` richtet sich nach der längsten Zeile zwischen `--sf-popup-menu-min-width` und `--sf-popup-menu-max-width` (10–18rem, kompakt 9–16rem). `list` für Auswahlfelder erreicht mindestens die Breite der Schaltfläche und höchstens den größeren Wert aus `--sf-popup-list-max-width` und Schaltflächenbreite. `panel` ist eine Such- und Aktionsleiste mit konstant dem größeren Wert aus `--sf-popup-panel-width` und Schaltflächenbreite. `form` und `form-wide` wählen für Formulare `--sf-popup-form-width` oder `--sf-popup-form-wide-width`. Unter 44rem erscheinen sie als bildschirmbreite untere Fläche vor einem abgedunkelten Hintergrund. Das erste Feld erhält den Fokus. Escape schließt. `trigger` übernimmt genau die Breite des öffnenden Elements und kürzt lange Zeilen mit Auslassungspunkten. Eine CSS-Länge ist ebenfalls möglich. Jede Variante bleibt innerhalb des Bildschirms. Das offene Menü veröffentlicht die Breite des öffnenden Elements in `--sf-context-menu-trigger-inline-size`. `openFor(anchor, {width})` überschreibt sie. |
| `active-tab` | Zeichenfolge | leer | — | die id oder die Nummer des gewählten Tabs; die App zieht die Zeilen dieses Tabs in den Content-Slot. |
| `closable` | Ja/Nein | nein | — | Der Schließknopf ist am Ende des Panels. |
| `for` | Zeile oder Liste | leer | — | id der Seite - Liste, Tabelle, Holz - oder ein paar durch den Schnitt, dessen Objekte dieses Menü mit dem rechten Button öffnen, mit dem Menü-Taste (Shift+F10) und mit einem langen Druck auf dem Sensor-Screen. Das Objekt ist die Linie, aus der ein Ereignis (Tabelle Körperstrich, Element mit der Rolle `row`, `option`, `treeitem` oder `listitem`, Punkt der Liste) oder das Gebiet selbst; seine „...“, offen durch `openFor()`, nennt das gleiche Objekt, so dass ein Verarbeiter `open` gibt eine Liste für alle Möglichkeiten zu öffnen. In der ausgewählten Zeile (`aria-selected="true"`) wird das Menü auf alle ausgewählten Zeilen des Gebiets angewendet und sagt "N ausgewählt"; die Zeile, die ausgewählt werden kann und die nicht ausgewählt wird, wird zunächst eine ausgewählt. Link, Textfeld (Text `input`, `textarea`, bearbeitet Text, `textbox`, `searchbox` oder `combobox` mit Text-Eintrag), der getrennte Text und die rechte Schaltfläche von Shift hinterlassen das Browser-Menü; Flagge, Schalter, Radio-Button, `select` und Button - nicht, so dass das Menü-Taste auf dem Flagge der Auswahl der Zeile öffnet das Zeilenmenü. Im Telefonmenü des Objekts ist ein Schalter von unten. Die Region kann in der Schattenwurzel stehen - die eigene Liste Tabelle: id ist im Menüwurzel und in der Wurzel des Elements, für den es geöffnet ist, dann in dem Dokument; die Region, zu der id nicht angeschlossen wird, wird durch die Eigenschaft angegeben - die Liste der Bereiche selbst (`menu.for = [table, ...]`; in der Liste können auch id stehen), wird er bleiben, bis eine Zeile angegeben ist. Die Ereignisse in der Schattenwurzel gelesen auf dem Element, von dem Sie kamen (erst auf der Komponente), und nicht auf dem Host, der das Dokument sieht. |
| `aria-label` | Zeichenfolge | leer | — | — |
| `role` | Zeichenfolge | `menu` | — | — |
| `items` | Liste: Objekt | `[]` | — | — |
| `entries` | Liste: Objekt | `[]` | — | Das Datenmenü (eigenschaft oder JSON in Attribut). Siehe item_contract. Wenn eingestellt, ersetzt items und den Inhaltslot. |
| `search` | Objekt | — | — | `{placeholder, empty, remote}` setzt das Suchfeld über den Zeilen per Eigenschaft. Standardmäßig wird lokal gesucht. Mit `remote: true` sendet das Menü `sf-menu-context-search` `{query}` und zeigt die Einträge des Hosts. Der Untermenüeintrag reicht die Einstellung in `search` weiter. |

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
| `openFor(args: object)` | `Promise<object>` | Öffnet das Menü neben einem Element, über der Seite; wenn es nicht platziert wird, dreht sich das Menü um oder verschiebt es. Fokus auf den ersten Punkt (oder `'last'`, oder `'none'`). Escape, Tab, der Klick nach außen und die Wahl des Punktes schließen das Menü und bringen den Fokus zurück, wo es war. |
| `toggleFor(args: object)` | `Promise<object>` | Schließt das Menü, wenn es an diesem Element bereits geöffnet ist. Andernfalls ruft es openFor() auf. |
| `openAt(args: object)` | `Promise<object>` | Öffnet das Menü direkt im Punkt des Bildschirms – dort, wo der Indikator – ohne Ablenkung, mit einem Umlauf und einem Schwanz an den Rand des Bildschirms (C164). Das nächste Menü wird wie mit `openFor()` kontrolliert; die Fokus wird auf das übertragene Ziel oder dort zurückkehren, wo es war. |
| `close(args: object)` | Ja/Nein | Das Menü wird geschlossen und ich werde alles ersetzen. |
| `chooseTab(args: object)` | Objekt | Wählt ein Tab nach Nummer aus und sendet `sf-menu-context-tab`. |
| `requestClose()` | Ja/Nein | Schließt sein eigenes Menü; für das Menü, das der Host eingestellt hat, schickt er `sf-menu-context-close`, damit er von ihm geschlossen wird. |
| `setValue(args: object)` | Objekt | Das bedeutet, dass die Wertvorgabe in den Punkt des Anwendungs eingetragen wird: die Antwort der Anwendung auf `change` oder die beim Laden wiederhergestellte Wertvorgabe. Der Wert lebt in dem Punkt und überall, so dass keine zweite Karte, die sich von ihm trennen könnte, dahintersteht; das Menü verursacht nichts. Ablehnung, wenn so ein Punkt nicht unter `id` steht. |
| `setAll(args: object)` | Objekt | Schreibt eine ganze Einstellungskarte `{id: value}` in Einträge mit den passenden `id`. Damit lässt sich ein gespeichertes Bedienfeld mit einem Aufruf wiederherstellen, statt `set-value` für jede Zeile aufzurufen. Das Menü löst dabei nichts aus. Der Aufruf scheitert, wenn kein `id` aus der Karte zu einem Eintrag passt. |
| `show(args: object\|string)` | Objekt | Es geht sofort zu einer Einstellung: im Menü mit Übergängen öffnet das Panel die Ebenen, die es zu ihm (es ist seine eigene Ersatz, wenn es gibt, sonst die Ebene, auf der seine Linie steht), und die Fokus wird in die Linie. Ablehnung, wenn ein `id` nicht in einem Punkt ist; nicht im Aufstiegmenü verfügbar: es gibt keine Ebenen, wo Sie gehen. |
| `reset()` | Objekt | Er gibt die angekündigten Werte zurück – die, die in den Punkten waren, in denen sie in Anhang eingegeben wurden – und erhebt `reset`. Der Hörer, der `reset` abgelehnt hat, bewahrt die aktuellen Werte. |
| `focus(options?: object)` | leer | Das Programm zieht das Menü selbst an, wartet auf die Abmeldung und ist selbst für das Öffnen und Schließen verantwortlich. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | Wählen Sie einen Punkt auf jeder Ebene aus, so dass Sie das Menü stillhalten. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | Der Mensch bitten, die Einstellung in der Wertlinie zu ändern: Es ist eine Anfrage, es kommt zum Aufzeichnen der Wert. Es tritt nach `select` auf und nur dann auf, wenn `select` nicht abgeschafft ist; die Befehllinie führt nur nach `select`. Wenn Sie es abgeben, ändert sich nichts und die Zeile beibehalten die vorherige Wert - der Ausblick zeigt niemals einen Wert, den die Anwendung nicht angenommen hat. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | Veränderungsfakt: Wert ist in einen Punkt geschrieben, und die Zeile zeigt es. Die Anlage, die nur das, was ein Mensch gemacht hat, speichert, hört dieses Ereignis und nichts mehr. `reset` ruft es einmal auf jede verschiebte Zeile an; `set-value` und `set-all` rufen es nicht an: Wert, der von außen angegeben wurde, wird nicht umgekehrt berichtet. |
| `sf-menu-context-reset` | Leere Variable/Objekt | Wenn man die angekündigten Werte zurückfordert, ist dies eine Anfrage. Wenn man sie annulliert, bleiben die aktuellen Werte; sonst zeigt das Menü die angekündigten Werte an, meldet einmal auf jede verschiebte Zeile `changed` und wartet darauf, dass die Anwendung sie speichert, wie bei `sf-tabs-settings-reset`. |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | Öffnung über `openFor()` oder `openAt()` oder Objekt des in `for` genannten Bereichs: eine Anfrage, die abgesagt werden kann. Sie taucht auf und durchschreitet die Schattengrenzen; sie trägt Objekt und Objekte, über die das Menü wirkt, damit der Host Punkte für sie in seinem Verarbeiter hinterlegt. |
| `sf-menu-context-opened` | Leere Variable/Objekt | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Das Menü, das über openFor() geöffnet wird, ist geschlossen. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | Suchfrage, auf die die App (search.remote) antwortet. |
| `sf-menu-context-tab` | `{ id: string, index: number }` | Die Tab des Paneels ist ausgewählt; die App zeigt ihre Zeilen an. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-menu-context>`, Vertrag `smart.menu-context` Version `1.29.1` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Es liegen keine Vorlagen vor. Weitere Informationen – [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Lesen Sie als Menü; Sie benötigen eine Beschriftung oder `aria-label`; mit der Taste: `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Leerzeichen`, `Esc`, `Tab`; Suchen Sie nach den ersten Buchstaben. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## Siehe auch

- [Flügeltast](/de/smart/overlays/popover/) - die Oberfläche des Buttons mit Öffnung, Schließung und Rückgabe des Fokus.
- [Dropdown-Liste](/de/smart/navigation/dropdown/) - Auswahl der Werte aus der Liste.
- [Kontextmenü in Klassen](/de/components/navigation/context-menu/) ist das gleiche Menü in der statischen Kennzeichnung.
- Rezepte: [„Notizkarte“](/de/recipes/edit/record-card/)
