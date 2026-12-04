---
title: "Erste Darstellung und verzögertes Laden"
description: "Wie die Anfangsansicht bereits vor dem JavaScript erscheint und der Browser Code und Daten ohne Layoutverschiebung nachlädt."
---

# Erste Darstellung und verzögertes Laden

Vom ersten Bild an soll die Seite ihre endgültige Struktur zeigen und nur das laden, was sie tatsächlich braucht. Jede Komponente hat deshalb eine Anfangsansicht. Der Browser übernimmt sie, sobald Code und Daten bereitstehen. Hier erfahren Sie, wie der Build die Anfangsansicht erzeugt und wie das verzögerte Laden innerhalb einer Komposition funktioniert.

## Anfangsansicht jeder Komponente

Der Anfangszustand ist das, was vor dem Einfügen des Codes sichtbar ist. Er ist jedem Smart-Komponente vorhanden, ebenso einer Taste wie einer Tabelle: Ein Detail ohne Anfangszustand hätte eine Lücke im ersten Frame der Aufnahme, wo es steht. Die Daten bestimmen nur seine Form:

| Komponente | Anfangsansicht |
| :--- | :--- |
| Der Ansicht ist aus den Einstellungen bekannt: Taste, Feld, Registerkarte, Schalter | Statische Markierung – ein Bauteil, das so sein wird, ist jedoch bisher nicht aktiviert worden. |
| Die Daten kommen später: Baum, Menü, Profilwahl | Skelett — Striche an der Stelle des Textes, genau dem Umfang entsprechend dem geladenen Ansichtformat |
| Abgeschlossener Schicht: Fenster, Seitenleiste, Popup-Leiste, Menü | Schicht wird geschlossen gedruckt: Ihr Anfangszustand ist eine Schaltfläche, die die Schicht öffnet, oder nichts. |

Der Anfangsansicht wird bei allen SIMAI Framework-Smart-Komponenten bereitgestellt und neue Komponenten kommen bereits mit ihr.

## Momentaufnahme beim Build

Das Anfangslayout wird nicht handschriftlich geschrieben – es wird durch die Anordnung erzeugt. Es öffnet jedes Beispiel jeder Komponente im Browser mit der Build-Version und dem aktuellen Loader, und speichert, was der Komponenten gezeichnet wurde:

| Datei | Was ist darin enthalten? |
| :--- | :--- |
| `static/<Vorlage>/<Beispiel>.html` | Host mit Attributen, JSON-Insel für Listen und Objekte und markierte Annotation `data-sf-static` |
| `static/<Vorlage>/<Beispiel>.skeleton.html` | Skelett des gleichen Beispiels – dem Komponenten, dessen Daten später eintritt |
| `static/sheets.json` | Welche Stilelemente sind für die Markierung erforderlich (Kernel, Komponente, Symbole, Familien von Hilfsfunktionen und die Tabelle der Hilfsfunktionen, die der Ladegenerator im Freienzeitverlauf anfordert) und ist eine Theme-Klasse für `<html>` erforderlich? |

- Beispiel wird aus `examples.json` entnommen; bei einer Komponenten ohne Beispiel wird der Standardansicht zugeordnet.
- Ein Screenshot wird als stabil angesehen, wenn drei aufeinanderfolgende Lesungen übereinstimmen.
- **Geschlossen wird geschlossen.** Fenster, Seitenleiste, Popup-Leiste, Menü und Dropdown-Liste werden im Screenshot geschlossen dargestellt: entweder nur die Schaltfläche, die sie öffnet, oder nichts. Der Inhalt eines geschlossenen Schichts wird im Anfangszustand nicht angezeigt.
- **Bild darf nicht größer als 8 KB sein.** Ein größeres Bild ist erlaubt, vorausgesetzt, der Beispiel enthält `"first-paint": {"max-bytes": N, "why": "…"}`; ohne dies wird das Bild nicht akzeptiert. So wurde das Bild `sf-input-country` von 107 auf 1,7 KB reduziert.
- **Der Screenshot ist von Progn zu Progn identisch:** zwei Progn-Abläufe ergeben die gleichen Bytes. Dazu:
  - Seite wird im Textschriftart (Inter) abgerufen und wartet darauf; aktuelle Seiten lassen `font-display: optional`;
  - Die Seite hat eine konstante Dauer – 2026-10-27T12:00:00+03:00, es sei denn, der Beispiel hat dies explizit in `"first-paint": {"now": "…"}` angegeben.
  - In dem Screenshot erscheint nichts, was der Code gemessen hat: Größen und Verschiebungen in Pixeln, Ausschnitte, Verschiebungen und CSS-Variablen in Pixeln, die der Komponente zugewiesen wurden;
  - Keine Load-Markierungen (`loaded` und `sf-icon-loaded` bei `sf-icon`);
  - Die Liste oder der Einstellungsobjekt wird einmal ausgegeben – als ein einzelner JSON-Insel.
- Die Screenshots werden gemeinsam mit den Quellen abgelegt. Daher ist ein Browser für die Paketbuildung und die CI-Dokumentation nicht erforderlich.
- Das Snapshot-Tool verfügt über einen Prüfmodus: Es fällt, wenn der gespeicherte Snapshot nicht mehr mit dem aktuellen Zustand der Komponente übereinstimmt oder wenn kein Snapshot vorhanden ist. Der Kandidat der Paar-Start-Initialisierung führt diese Prüfung durch, wodurch ein **veralteter Snapshot die Ausgabe beendet** und nicht stumm verschwindet.

```sh
# alle Momentaufnahmen anhand der Build-Ausgabe erneuern
node scripts/snapshot-first-paint.mjs <Baumasse-Ordner>
# nur prüfen, ohne Dateien zu schreiben
node scripts/snapshot-first-paint.mjs <Baumasse-Ordner> --check
```

Ein `core.css` reicht nicht aus: dem Schalter bedürfen noch zehn Tabellen und eine Klasse `theme-light` oder `theme-dark` auf `<html>`. Deshalb verbindet die Seite, die einen Screenshot ausgibt, die Tabellen aus `sheets.json`.

## Ladeplatzhalter

Komponente, deren Daten später eintritt, gibt sie im Manifest bekannt und hält den Skelett während der Ankunft der Daten:

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **Das Skelett wird aus dem eigenen Bild extrahiert.** Jeder Text wird zu einer Strichlinie mit der gleichen Schriftgröße (eine Zeile mit Ellipsen oder Abschneidung), jedes Wert wird bereinigt, jedes Bild wird zu einer Füllung. Der Host des Skeletts wird mit `data-sf-first-paint="skeleton"` und `aria-busy="true"` markiert.
- **`skeleton.html` schreiben manuell nur dort, wo die Ausgabe falsch ist** – üblicherweise, wenn Zeilen durch Einstellungen wiederholt werden. Dieser Muster ersetzt die ausgegebene Zeile und nimmt die Zahl aus der Einstellung:

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- Skeleton liest ausschließlich Konfigurationen, niemals Daten.
- Die Höhe des Skeletts entspricht der Höhe des fertigen Designs unabhängig von den Daten. Daher nimmt der Text, dessen Länge von den Daten abhängt, eine vorgeschriebene Anzahl von Zeilen ein: entweder eine Zeile mit einem Ellipsis oder mehrere Zeilen mit Ausrichtung und derselben minimalen Höhe.
- Dem Skelett ist ein Skript nicht nötig: Es ist das, was vor jedem Code sichtbar ist.
- Dem Komponenten ohne Port und ohne späte Daten ist ein Skelett nicht nötig: Sein Anfangsansicht ist eine statische Markierung.
- **Eine Pulsation pro Gruppe.** Der Skelett pulsiert als Ganzes (`.sf-skeleton--animation-pulse` pro Container), nicht einzeln pro Band, und bleibt bei `prefers-reduced-motion` völlig still. Auf einem langsamen Prozessor wird dies die Zeilenzeichnung deutlich beschleunigen.

**Skelett eines Komponentenportals** wird aus der tatsächlichen Zeilen- oder Kartenlayout mit Balken innerhalb erstellt und wird so oft wiederholt, wie dies durch die Einstellung bestimmt ist, die die Daten begrenzt: Seitenbreite, Zeilenbegrenzung oder das angegebene erwartete Zahl – beispielsweise `expected-columns` bei `sf-view` und `sf-admin-menu`. Daher erzeugen die gleichen Stile, zusammen mit Medien- und Containeranfragen, für Skelett und Daten eine einheitliche Rahmenbreite bei jeder Breite.

- Wo die Größe von den Daten abhängt, die keiner Einstellung bekannt sind (z. B. die Zeilenlayout, die Anzahl der Menüpunkte), übernimmt der Komponente eine **äußere Rahmen**: sie füllt ihre eigene Fläche oder den angegebenen `min-block-size`, während das Inhalt innerhalb seiner eigenen Scroll-Funktion wächst.
- **Ausnahme – Seite als Liste:** Sie verfügt über eine einzige Scrollzone, wobei die Liste niemals eine eigene, scrollbare Zone bildet (Lösung des Eigentümers vom 2026-10-15). Der Skeleton nimmt die Form der Daten aus den Einstellungen an.

**Komponent veröffentlicht seine Rahmengröße.** Wenn der Seite vorab Platz für den Komponenten reserviert werden soll, veröffentlicht der Komponente die Größen über offene CSS-Variablen, berechnet aus Token-Größen, mit der Formel aus der Dokumentation. Beispiel: `--sf-table-row-block-size-<Größe>`, `--sf-table-head-block-size-<Größe>` und `--sf-table-toolbar-block-size-<Größe>` bei `sf-view-table`.

Die Skelette aus den Aufnahmen liefern Komponenten, deren Daten später eintritt: `sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed` und `sf-profile-picker`. Nur das Skelett `sf-profile-picker` wurde manuell erstellt – eine eingerollte Schaltfläche mit einer Strichlinie an Stelle des Profilnamens (`{"file": "skeleton.html", "late": ["profiles"]}`).

## Markup im Browser übernehmen

Aktiver Element über der gedruckten Markierung:

1. **fängt oder ersetzt** Kinder mit dem Stempel `data-sf-static` in der ersten Darstellung, in einem einzigen Frame, und wird niemals direkt neben ihnen dargestellt;
2. gibt den gleichen DOM bei den gleichen Einstellungen;
3. **nimmt die ersten Werte aus den Hostattributen** und aus dem JSON-Insel `<script type="application/json" data-sf-settings>`, und nicht aus den gedruckten Kindern, weshalb eine Ungleichheit das Zustandsverhalten nicht umkehren kann;
4. **sendet dem Formular den gleichen Wert**, wie die gedruckte Markierung.

Das Catch wird einmal generiert – in der allgemeinen Basis der Smart-Elemente, nicht in jeder Komponente. Ein Teil, der innerhalb des gedruckten Elterns erstellt wurde, nimmt sein eigenes Layout-Teil vor der Darstellung und zeichnet sich niemals zweimal. Ein Komponente mit späten Daten hält den gedruckten Skelett während der Daten nicht verfügbar sind und ersetzt es durch das Inhalt in einem einzigen Frame.

Das Kern-System verbirgt keine Seite: Bis zur Festlegung des Tags verbirgt es einen Element nur dann, wenn weder eine ausgegebene Markierung noch ein Skelett vorhanden ist.

## Platzbedarf vor dem Laden des Codes

Solange der Code nicht eingegangen ist, nimmt der Smart-Element genau den Platz ein, den die Seite ihm zugeteilt hat:

- **mit dem gedruckten Anfangsansicht** (`data-sf-static`) zeigt er sie, und diese Markierung ist seine Rahmen;
- Ohne ihn hält er nur die Höhe, die die Seite (`block-size`, `min-block-size` oder `--sf-skeleton-block-size`) angegeben hat, und nichts mehr;
- **Der Kern legt keine eigene Form fest.** Die Zeilenanzahl allein (`--sf-skeleton-rows`) reserviert noch keinen Platz. In den Platzhaltern `rows`, `record` und `menu` zeichnet der Kern keine Streifen. Bei `block` und `line` füllt ein einzelner Streifen den vorgesehenen Rahmen aus.

Das Frame weiß, ob die Seite eine Seite oder ein gedruckter Anfangsansicht ist, nicht das Kern. Eine Seite, die weder die eine noch die andere druckt und keine Größe deklariert, stimmt zu, dass der Element wächst, sobald es gezeichnet wird.

Die Komponente wird nur nach ihren Stilen gezeichnet, weshalb ein Frame mit Text ohne Formatierung nicht existiert – siehe [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/#ladereihenfolge).

Die Schalldämmung wird durch den Attribut `data-sf-skeleton` angegeben, das von der Server-Markierung bereitgestellt wird, während der generierte Manifest des Komponenten-Exports (`smart.manifest.json`) sie in `presentation.skeleton.shape` nennt:

| Wert | Was macht der Code vor der Ausführung? |
| :--- | :--- |
| `rows`, `record`, `menu` | halten die angegebene Höhe und bleiben leer, bis der Komponente ihr Skelett gezeichnet wurde |
| `block` | füllt die deklarierte Rahmen eine Spalte; ohne Höhe – Höhe des Kontrollgrößen 1 |
| `line` | eine Zeile Text: Strich in der Zeile |
| `none` | Schieber sind nicht vorhanden: Die Elemente sind in der Textzeile deklariert und das, was über die Seite geöffnet wird, – eine Schieber würde die Zeile verschieben, in der das Element steht. |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

Die Placeholder ist sichtbar, solange der Element nicht definiert ist (`:not(:defined)`) und es kein gedrucktes Startlayout gibt, und pulsiert; bei Systemeinstellungen zur Reduzierung der Bewegung ist er fest. Der Ladevorschau (`SF_BOOT_CONFIG.preloader`) wird nur angezeigt, wenn neither ein gedrucktes Startlayout noch ein Placeholder vorhanden ist. Welchen Placeholder hat jeder Komponente genannt – in der Tabelle unten und im Komponenten-Katalog (Zeile „Vorlage vor Ankunft des Codes“).

### Grundformen der Komponenten

Der Abschnitt wird aus den Manifest-Dateien der Version `ui-da57c86bfa12` und Paketen zusammengesetzt und wird gemeinsam mit ihnen aktualisiert. Die Form deklariert `presentation.skeleton.shape` und das Skelett beim Laden der Daten – `while_loading: template`.

| Formular | Komponenten |
| :--- | :--- |
| `rows` | `<sf-chat-threads>` (eigenes Skelett), `<sf-view>` (eigenes Skelett), `<sf-view-table>` (eigenes Skelett) |
| `record` | `<sf-view-properties>` (eigenes Skelett) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (eigenes Skelett), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (eigenes Skelett), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (eigenes Skelett), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

Formulare deklarieren nicht: `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## Erste Darstellung einer Komposition

Der erste Bildrahmen der Aufnahme wird nicht manuell erstellt – er wird durch das Aufbauverfahren des SIMAI Frameworks erzeugt. Für jede Konfiguration und jeden Beispielfall:

- Jeder Rolle wird der Host detaillierte Informationen mit ihrer statischen Markierung zugewiesen, falls die Details beim Aufbau bekannt sind; sonst mit ihrem Skelett, wobei die Anzahl der Zeilen aus den Einstellungen der Rolle abgeleitet wird.
- Das Ergebnis wird als `static/<Tastaturlayout>/<Beispiel>.html` geliefert, während `static/sheets.json` die Stile **aller** Details, die gestartet oder nicht gestartet wurden, auflistet: Der Detailtyp ist für den Skelett erforderlich, der Code hingegen nicht.
- Im Seitenkopf werden `<link rel="modulepreload">` für das Kern- und für die Details angezeigt, die sofort gestartet werden. Auf einer langsamen Netzwerkverbindung wurde die Zeit bis zum nützlichen Bildschirm von 2,5 auf 1,5 Sekunden reduziert.

`SF.Assembly` nimmt die gedruckten Hosts der Teile in Echtzeit in der gleichen Ausrichtung im gleichen Schritt auf, in dem die Teile platziert werden, und jedes Teil fängt seine Markierung auf.

## Drei Phasen ohne Layoutverschiebung

| Phase | Was der Mensch sieht |
| :--- | :--- |
| Schickten Sie HTML und Stylesheets | Anfangsansicht der gesamten Assembly – der erste Frame; Anfrage an den deklarierten Port ist bereits abgegangen |
| Der Code ist eingetroffen. | Jeder Bauteil fängt seine Ausrichtung in derselben Frame ein. |
| Schickten Sie die Daten. | Das Skelett wird innerhalb eines Frames in das Inhalt umgewandelt. |

:::diagram {engine=mermaid title="Drei Ladephasen: erste Darstellung, Übernahme des Markups durch den Code und Laden der Daten"}
flowchart LR
    html["HTML und Styles bestimmen die Anfangsansicht der gesamten Komposition"] --> code["Code geladen: Die Bausteine übernehmen das Markup"]
    code --> data["Daten geladen: Inhalte ersetzen die Platzhalter"]
:::

Zwischen den Phasen erfolgt kein Verschieben. Dies hält die Prüfung 24:

- Jeder Screenshot wird mit seinen Tabellen gedruckt, das Kernkomponente befindet sich in `<head>`, und der Code der Komponenten wird verzögert.
- Framen des Komponenten, bei der Baugruppe jeder Teile, wird in drei Phasen auf einer Breite von 1280 und 390 px gemessen: beim Eintreffen der Tabellen, beim Erhalt der Layout-Informationen durch den Code und beim Eintreffen der späten Daten; ein geschlossener Container wird wie ein offener Container gemessen.
- Die Messung beginnt erst dann, wenn die Tabellen des ersten Frames eingetroffen sind; die erste Phase ist der letzte Frame bis zum Code, wobei alle Seiten-Schriftarten geladen sind;
- Ermessung ±0,5 px; bekanntes Ausnahmeereignis wird mit der Ursache und dem Versatz dokumentiert.

Bekannte Ausnahmen – ein Untermenge der Symbol-Schrift, die der Zeile 1 px hinzufügt und die Untertitel, die die Seite als Text neben der gedruckten Layout-Information übermittelt.

## Wann ein Baustein startet

Die Rolle in der Komposition kann einen Startmoment angeben:

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | Die Teile wird gestartet |
| :--- | :--- |
| `now` (Standardmäßig) | zusammen mit der Aufbauversion |
| `visible` | als ihr Rahmen zum ersten Mal auf dem Bildschirm erschien |
| `opened` | beim Öffnen ihrer Registerkarte, Abschnitt, Akkordeonspunkt, Fenster oder Leiste |

## Gemeinsame Regel für Code und Daten

:::diagram {engine=mermaid title="Verzögerter Start eines Bausteins: Zunächst ist ein Ladegerüst sichtbar. Beim Start werden Code und Daten je einmal geladen."}
stateDiagram-v2
    state "Noch nicht gestartet: Platzhalter ohne Code und Daten" as waiting
    state "Wird gestartet: Code und Daten werden geladen" as starting
    state "Gestartet" as started
    [*] --> waiting
    waiting --> starting: geöffnet oder sichtbar geworden
    starting --> started: Daten eingetroffen
    started --> started: geschlossen und erneut geöffnet
:::

Solange die Bauteil nicht gestartet ist:

- Ihr Code wird nicht geladen;
- Sie bittet den Host nicht um etwas, und die Daten, die nur von nicht gestarteten Details gelesen werden, werden nicht angefordert;
- regeln ihrer Rolle werden nicht ausgeführt, und ihre Ereignisse werden nicht akkumuliert;
- Sie zeigt ihren ersten Frame mit `aria-busy="true"`.

Die Komponente mit einer versteckten Rolle `if` verhält sich ebenfalls: solange die Bedingung falsch ist, wird die Komponente nicht gestartet und ihr Code wird nicht geladen; der Start erfolgt beim ersten wahren `if`. Der Loader lädt den Code des Smart-Elements in einem geschlossenen Container – `[hidden]`, `[inert]`, geschlossenem `<details>` oder `<dialog>` – nicht, bis der Container geöffnet wurde.

Nach dem Start:

- Gelaufene Komponente bleibt aktiv: Wenn die Registerkarte geschlossen und erneut geöffnet wird, wird nichts, was während dieser Zeit nicht geändert wurde, erneut geladen.
- Die aktivierte Detail in einem erneut geschlossenen Container verschiebt Lesungen, die ihre Verbindungen hervorrufen, bis zum Öffnen des Containers. Solange der Container geschlossen ist, behält sie das frühere Inhalt mit `aria-busy="true"`, und beim Öffnen liest sie einmal mit den aktuellen Werten, unabhängig von der Anzahl der eingetreffenden Änderungen. Lesungen, über die die Regel eine Aktion verlangt, werden nicht verspätet. Daher übernimmt die Aufzeichnungsleiste bei Wechsel auf eine andere Aufzeichnung nicht die Abschnitte der geschlossenen Register.
- Allgemeiner Code mehrerer Rollen wird von der ersten übermittelt, die anderen warten auf ihren Start.
- Der Startmoment entscheidet über die Montage, nicht über die Bauteil;
- Das, was eine verspätete Detailansicht öffnet, wird niemals verspätet: Register, Abschnittsüberschriften und Fensterknöpfe sind direkt über Tastatur und Screenreader verfügbar. Register über verspäteten Paneele werden durch Enter oder Leerzeichen geöffnet, Pfeiltasten verschieben lediglich den Fokus.

Jedem Element sind grundlegende Werte `shown` (Teil ist im offenen Container sichtbar) und `started` (die Zusammenstellung hat sie gestartet); auf dem Element werden sie als `data-sf-started` und `data-sf-start` angezeigt.

Der Container, der die Detailrahmen bei geschlossenem Zustand (Panel, eingeschaltet über `block-size: 0`) speichert, gibt seinen Zustand über `aria-expanded` oder `hidden` weiter und der Laufzeit-Reader liest diese Werte, nicht den Rahmen.

## Eine Registerkarte aktiviert einen Baustein

Um das Element `opened` zu aktivieren, wird die Rolle innerhalb der Containerleiste festgelegt: in der Registerleiste `sf-tabs`, im Abschnittsleiste `sf-accordion`, im Inhalt `sf-modal` oder `<details>`.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- Der Container zeigt eine Palette, entfernt davon `hidden` und schließt, indem er `hidden` setzt. Der Teil-Container muss genau so vorgehen.
- Im Laufzeitmodus wird die Rolle `opened` gestartet, wenn zwischen ihr und dem Build-Host weder ein Element mit `hidden` existiert, noch ein geschlossenes `<details>` oder ein geschlossenes `<dialog>`.
- Für diese Regelungen, Schlüssel und Verbindungen wird nichts geschrieben. Der Container wird sofort gestartet, und seine Registerkarten zeigen detaillierte Informationen.
- Die Tabs, die aus der Liste der Einträge ausgewählt werden, weisen jede Eintragung innerhalb der Containerleiste eine Rolle zu, siehe [Innerhalb der Containerleiste](/de/guide/smart-components/assemblies/#im-bedienfeld-eines-containers).

## Ein einzelner Bereich eines Datensatzes

Die Datensatzkarte zeigt einen Sektor an. Wenn der Host die Funktion `group.load {record_id, group, reason}` (Funktion `group-load`) unterstützt, enthält die erste Antwort den Header des Datensatzes, seine Version, die Geräte-Partitionseinstellungen und die Felder eines Sektors; jeder weitere Sektor wird beim Öffnen mit seinen jeweiligen Feldern angefordert. Ein Host ohne diese Funktion arbeitet ebenfalls: Der Adapter fordert die gesamte Datensatzinformation einmal pro Version an und verteilt die Sektoren aus dieser Antwort.

`group.load` befindet sich im Port `simai.property-view-port`, und `sf-view-properties` aus der Menge `view` liest Abschnitte über ihn, während der Host ohne `group-load` über `record.load` liest. Die Öffnung einer Eintragung erfordert den Header des ersten Abschnitts und den nächsten offenen Abschnitt; eine geschlossene Registerkarte erfordert nichts, solange sie nicht geöffnet ist, und der Rückkehr zu einem bereits geöffneten Abschnitt erfordert ebenfalls nichts.

Eine Version pro Eintrag für alle Abschnitte: `group.load` ist die Version des gesamten Eintrags, `group.save` sendet sie zurück, und der Host vergleicht sie. Weitere Details finden Sie im Abschnitt [Änderungen und Konflikte](/de/guide/smart-components/data/#änderungen-und-konflikte).

## Weitere verzögert geladene Inhalte

- Teil unter falschem `if`, in geschlossenem Container oder mit `start` `opened` oder `visible` lädt den Code nicht.
- Die Feldeditorien für `sf-view-properties` werden sparsam geladen: Der Code wird erst dann übermittelt, wenn die Aufzeichnung geöffnet wurde.
- Die Komponenten des Sets `view` liefern ebenfalls ihren Anfangsansicht. Der Skelett `sf-view-properties` umfasst Registerkarten für Abschnitte und Karten für Feldgruppen.

## Typische Einsatzfälle

- Karten der Aufnahme: Abschnitte und Register;
- Akkordeons und Register mit schwerem Inhalt;
- Fenster und Seitenleisten: Inhalt beim Öffnen;
- lange Seiten und Admin-Panels mit mehreren Widget-Elementen;
- Tabelle unten auf dem ersten Bildschirm;
- Seiten mit Dokumentation, die mit mehreren Beispielen versehen sind.

## Siehe auch

- [Markierung und Vorlagen](/de/guide/smart-components/markup/) – statische Markierung und deren Einbindung.
- [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/) – Ladeordnung, Zeichnen nach Styles, Browsern.
- [Sammelungen](/de/guide/smart-components/assemblies/) – Rollen und Tastaturansichten
- [Daten vom Server](/de/guide/smart-components/data/) — Port und Quelle.
- [Prüfungen](/de/guide/smart-components/quality/) – Prüfungen 24 und 33.
- [Regeln für Autoren](/de/guide/smart-components/authors/) – wann ein Screenshot erneuert und wann eine Version hochgenommen wird.
