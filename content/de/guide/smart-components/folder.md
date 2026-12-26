---
title: "Komponentenordner und Manifest"
description: "Aufbau des Komponentenordners mit Manifest, generierten Dateien und Beispielen. Namensregeln und Prüfsummen halten die Artefakte zusammen."
---

# Komponentenordner und Manifest

Dieses Kapitel richtet sich an Komponentenautoren. Es zeigt den Komponentenordner, die manuell gepflegten und die generierten Dateien, reservierte Namen sowie das vollständige Manifest `component.json`. Außerdem erfahren Sie, wie das Manifest gespeichert wird und wie der Build Änderungen an der Schnittstelle erkennt.

## Wo Komponenten entwickelt werden

Schichten liegen von oben nach unten, Abhängigkeiten schauen nur nach unten:

:::diagram {engine=mermaid title="Abhängigkeiten: Produkte verwenden Komponentensets und das SIMAI Framework. Sets hängen vom Framework ab. Alle Abhängigkeiten verlaufen nach unten."}
flowchart TB
    products["Produkte und Referenzanwendungen"]
    partners["Partner- und Projektpakete"]
    sets["Komponentensets: view, chat, mail, editor, effects, chart, pro"]
    framework["SIMAI Framework – Grundbausteine"]
    products -->|verwenden| sets
    products -->|verwenden| framework
    partners -->|hängen ab von| sets
    sets -->|hängen ab von| framework
:::

Produkte sind Larena, Bitrix-Lösungen, E-Mail- und Chat-Service, sowie die Standardanwendungen ui-admin und ui-chat. Das SIMAI Framework ist unter der Lizenz Apache-2.0 veröffentlicht.

- Die Komponenten des SIMAI erzeugen im SIMAI Framework und in seinen [Zusammensetzungen von Komponenten](/de/sets/) (view, chat, mail, editor, effects, chart, pro). Die Namen `sf-` werden ausschließlich von ihnen bereitgestellt.
- Das Produkt und das Referenz-App-Beispiel für die Komponenten-Sammlungen werden nicht erstellt. Falls ein benötigter Komponente fehlt, wird sie in der Sammlung hinzugefügt, während die Basiskomponente im SIMAI Framework bereitgestellt wird.
- Die Produkt-Screens sind **Zusammensetzungen** aus diesen Komponenten, die vom Produkt beschrieben werden und keine neuen Tags sind. Ein Screen, der wiederverwendet werden soll, wird in die Sammlung als Komponente übernommen.
- Sätze sind abhängig vom SIMAI Framework; das SIMAI Framework hängt von nichts über sich selbst ab.
- Ein Partner oder ein Projekt des Kunden kann seine Komponentepaket unter eigener Prüfungsabteilung veröffentlichen. Das Paket hängt vom SIMAI Framework oder von Sammlungen ab, jedoch nicht umgekehrt – siehe [Partner- und Projekt-Pakete](/de/guide/smart-components/packages/).

## Aufbau des Komponentenordners

Die Komponente liegt ein Verzeichnis mit dem Namen des Tags ohne Präfix vor: `sf-button` → `button/`. Nach der Norm 1.4 schreibt der Mensch fünf Dateien in diesem Verzeichnis, während das Build-Verfahren den Rest erledigt.

:::diagram {engine=mermaid title="Komponentenordner 1.4: Fünf Dateien werden von Hand gepflegt, die restlichen erzeugt der Build."}
flowchart LR
    subgraph authored["Manuell gepflegt"]
        direction TB
        manifest["component.json – Vertrag"]
        examples["examples.json – Beispiele"]
        code["index.js und js – Code"]
        words["lang – Texte pro Sprache"]
        text["docs.md – Dokumentation"]
    end
    build(["Build"])
    subgraph generated["Beim Build erzeugt"]
        direction TB
        rule["rule.js und aliases.json"]
        registry["smart.manifest.json und meta.mjs"]
        studio["studio.fixture.json und studio.scenario.json"]
        probe["probe.json"]
        snapshots["static – Momentaufnahmen der Anfangsansicht"]
    end
    manifest ~~~ examples ~~~ code ~~~ words ~~~ text
    rule ~~~ registry ~~~ studio ~~~ probe ~~~ snapshots
    authored --> build
    build --> generated
:::

**Schreibt ein Mensch:**

| Datei | Was speichert |
| :--- | :--- |
| `component.json` | Manifest – einziges Quellmaterial des Vertrags. Darin sind die Verbindungen des Ladegeräts (`relations`), die alten Namen als Pseudonyme (`aliases`), die Regel des Ladegeräts (`x-rule`) sowie das, was derzeit nur der Register kennt (`x-registry`). |
| `examples.json` | Beispiele in Form von `{"examples": […]}`, Beispiel für die Studio (`studio`) und die Übereinstimmungsseite (`pages`) |
| `index.js` und das Verzeichnis `js/` | Elementcode: Verhalten und Muster |
| `lang/<Sprache>.json` | Wörter für Menschen, nach Datei auf die Sprache |
| `docs.md` | ein Text in der Dokumentationssprache |

Falls Styles für Super-Klassen und Tokens des SIMAI Framework benötigt werden, liegt die entsprechende Ordner `scss/` nebenher. `skeleton.html` schreiben, dass der aus dem Screenshot abgeleitete Skelett falsch ist; heute gibt es nur ein solches Beispiel bei `sf-profile-picker`.

**Erstellt die Konstruktion:**

| Datei | Aus was | Wer liest? |
| :--- | :--- | :--- |
| `rule.js` | `relations` und `x-rule` | Laden-Modul |
| `aliases.json` | `aliases` | Pseudonyme alterer Namen mit Datumsangaben |
| `smart.manifest.json` | `component.json`, `lang/`, `rule.js` | Verzeichnis: Dieser Wiki, Katalog der Studio, Hinweise ui-vscode |
| `meta.mjs` | Einstellungen und ihre Wörter | Studio: Beschreibung von Attributen |
| `studio.fixture.json`, `studio.scenario.json` | Beispiel `studio` | Studio |
| `probe.json` | Seite der Übereinstimmung `pages` | Probe der Kompatibilität im Browser |
| `static/<Vorlage>/<Beispiel>.html`, `static/sheets.json` | Beispiele, die im Browser aufgenommen wurden | Anfangsansicht, siehe [Erster Frame](/de/guide/smart-components/first-paint/#momentaufnahme-beim-build) |

- Die generierten Dateien liegen derzeit in dem Verzeichnis und werden zusammen mit den Quelldateien committet, werden jedoch nicht manuell bearbeitet: Die Build-Prüfung vergleicht jede Datei mit der, die durch das Buildverfahren erwartet würde, und lässt kein Unterschied bestehen.
- Generator – `scripts/generate-component-files.mjs` in simai/ui-source: `--check` vergleicht nur, `--write` speichert. Der Schlüssel `--package` startet ihn auf den Paketverzeichnissen.
- Anfängliche Ansichten werden mit einem Befehl erneuert, sobald der Ansichtwechsel erfolgt (siehe [Regeln für Autoren](/de/guide/smart-components/authors/)).

Die Assembly fügt die Dateien der Layouts `layout.<Name>.html` und den Abschnitt `rules` in den Manifest hinzu.

Die Dokumentationsseite eines Komponenten ist ein Text `docs.md`, gefolgt von einem generierten Index und generierten Beispielen. Dazu wird nichts weiter geschrieben: neben `docs.md` gibt es keinen zweiten Text.

Es gibt keine Dateien, die andere Dateien nur zur Eingabe importieren.

**Warum fünf Dateien.** Wenn der Katalog, die Studio- und Testversion mit ihren Dateien den Vertrag wiederholen, zeigen sie Abweichungen gegenüber `component.json`: im Register der Art 1.3 fehlt bei `sf-button` das Ereignis `press`, bei `sf-tree` sechs Ereignisse der Version 2.0, bei `sf-view-table` dreizehn Liste-Einstellungen, und diese Fehler wurden vom Katalog auf der Website, vom Studio-Katalog und von der Redakteur-Hinweise gesehen. Laut Standard 1.4 werden alle diese Daten aus einer einzigen Datei abgeleitet. Der Mensch hält weniger: bei `sf-button` fünf Vertragsdateien statt 12 (1189 Zeilen statt 1728), bei `sf-tree` fünf statt elf.

**Wo die Komponenten heute sind.** Alle SIMAI Framework-Smart-Komponenteen sind im Format 1.4: Jede erzeugt alle ihre Dateien byte für byte. Der Vorlage-Layout-`template.html` bleibt das Ziel: Die meisten Komponenten zeichnen das Layout im JavaScript (`js/templates/`). Der Anfangsansicht ist dies unabhängig – ein Screenshot speichert, was der lebende Element zeichnet, und die Komponente, die das Layout in die Vorlage überträgt, speichert denselben Screenshot. Dies wird nicht als separater Vorgang angesehen.

## Reservierte Namen

Einstellung, Wert, Ereignis, Aktion, Datenkey oder Rolle kann nicht genannt werden:

- `props`, `api`, `view`, `scope`, `parts`, `receive`, `render`, `connected`, `disconnected`, `updated`, `outside`, `data`;
- im Namen der Basisschnittstelle (`template`, `focus`, `blur` und anderen);
- dem Namen, der mit `_` oder `sf` beginnt;
- im Namen, der im camelCase mit der Eigenschaft `HTMLElement.prototype` oder ihren Vorfahren `id`, `role`, `title`, `hidden`, `slot`, `children`, `part`, `lang`, `dir`, `style`, `dataset` übereinstimmt, sowie den übrigen.

Der letzte Punkt basiert auf der Praxis: Die Konfiguration `id` nahm den DOM-Identifikator, `children` ist ein Getter, der eine Fehlermeldung wirft, und `role` wurde in ein ARIA-Attribut umgewandelt. Die Prüfung des Manifests zieht diese Liste vom Prototyp im Browser, nicht aus einer Kopie.

**ARIA-Attribute sind keine Einstellungen.** `aria-*` und `role` sind Hostattribute. Die Datenbank liest sie für den verfügbaren Namen und übermittelt ihn dem Element, das die Rolle trägt; der Manifest deklariert sie nicht als Einstellungen. Andere Namen des Prototyps, die in den bereitgestellten Manifesten vorkommen (`title`, `prefix`, `blur`, `spellcheck`), werden mit Datum-Präfixen als Alias neu benannt.

`state` ist nicht reserviert: Es handelt sich um ein Wort des Datenstatus-Wörterbuchs. Die laufenden Hilfsfelder sind geschlossen (`#fields`) und zeigen ausschließlich den grundlegenden Schnittstelle extern aus.

## Groß- und Kleinschreibung

| Weiterführende Kapitel | Register | Beispiel |
| :--- | :--- | :--- |
| Manifest, Attribute, Datenschlüssel, Regeln | kebab-case | `has-more`, `only-active` |
| Eigenschaften in JavaScript | camelCase | `hasMore` |
| Felder des Ereignisses `detail` | camelCase auf dem Element, kebab-case im Manifest | `inheritedValue` / `inherited-value` |

Ein ergibt sich aus dem anderen beim Aufbau; der Autor schreibt nur eine Form.

## Vollständiges Manifest

Beispiel des Switch-Manifests nach dem Standard ist kein Manifest des gelieferten `sf-switch` (Version 1.3.4 und acht CSS-Variablen). Das Beispiel nennt sieben, Quellen des verfügbaren Namens, die Aktion jeder Taste und eine öffentliche CSS-Variable (derzeit sind beim aktuellen Komponenten 5 bis 10):

```json
{
  "id": "smart.switch",
  "tag": "sf-switch",
  "version": "1.2.0",
  "kind": "leaf",
  "family": "switch",
  "traits": ["field-inherit@1"],
  "settings": {
    "size": {"type": "enum", "values": ["1/2", "1", "2"], "default": "1"},
    "label": {"type": "string", "slot": "label"},
    "help": {"type": "icon"},
    "name": {"type": "string"},
    "value": {"type": "string", "default": "on"}
  },
  "values": {
    "checked": {"type": "boolean", "optional": true, "default-from": "checked", "reflect": true},
    "effective-checked": {"type": "boolean", "summary": "What the person sees, the inherited state included"}
  },
  "events": {
    "change": {"carries": "native"}
  },
  "actions": {},
  "form": {"value": "checked", "submits": "value", "reset": "default"},
  "templates": {"default": {"file": "template.html"}},
  "styles": "styles.scss",
  "examples": "examples.json",
  "docs": "docs.md",
  "lang": "lang/",
  "accessibility": {"role": "switch", "name": {"from": ["label", "slot:label", "aria-label"]},
                    "keys": {"Tab": "reach", "Space": "toggle:checked"}},
  "host-states": {"data-inherited": "boolean"},
  "css-variables": {"--sf-switch-checked-background-color": {"type": "color", "state": "checked"}}
}
```

| Feld | Was bestimmt | Wo detaillierter? |
| :--- | :--- | :--- |
| `id`, `tag`, `version`, `kind`, `family`, `package` | Wer ist das, die Familie, der Paket und die Version der Schnittstelle, | [Names and common terms](/de/guide/smart-components/names/), [Partner and project packages](/de/guide/smart-components/packages/) |
| `traits`, `implements` | verbundene allgemeine Eigenschaften und Schnittstellen, die der Komponente bereitgestellt werden | [Feldern des Formulars](/de/guide/smart-components/forms/), [Slots](/de/guide/smart-components/slots/) |
| `settings`, `values`, `events`, `actions` | Interface | [Komponentenmodell](/de/guide/smart-components/model/) |
| `form`, `validity` | Wie der Komponente an der Form teilnimmt | [Formfelder](/de/guide/smart-components/forms/) |
| `templates`, `presentation`, `styles` | Markierung, Skelett und Stile | [Markup und Vorlagen](/de/guide/smart-components/markup/) |
| `relations`, `aliases`, `x-rule`, `x-registry` | Verbindungen des Loaders, Aliase von alten Namen, Regel des Loaders und das, was der Registry derzeit nur kennt; daraus wird `rule.js`, `aliases.json` und `smart.manifest.json` konstruiert. | oben, [Namen und allgemeine Wörter](/de/guide/smart-components/names/) |
| `examples`, `docs`, `lang` | Beispiele, Text, Wörter | unten und [Sprache](/de/guide/smart-components/language/) |
| `accessibility`, `keyboard` | Rolle, Name, Tastenkombination, Tastatur pro Element, Deklarationen | [Zugänglichkeit](/de/guide/smart-components/accessibility/) |
| `host-states`, `css-variables`, `parts` | sichtbare Zustände des Hosts und das, was eine Seite übermalen kann | [Aussehen](/de/guide/smart-components/look/) |
| `side-effects`, `port`, `connects` | Was der Komponente außerhalb ihres eigenen Rahmens erlaubt, Host-Port, Schäfte | [Komponentenmodell](/de/guide/smart-components/model/#seiteneffekte), [Daten vom Server](/de/guide/smart-components/data/) |

**Level-Fielde – geschlossene Liste.** Im kanonischen Aufbau: `id`, `tag`, `version`, `kind`, `family`, `package`, `traits`, `implements`, `settings`, `values`, `events`, `actions`, `keys`, `roles`, `rules`, `layouts`, `slots`, `form`, `validity`, `selection`, `entry-state`, `window`, `computed`, `layer`, `side-effects`, `keyboard`, `port`, `connects`, `templates`, `presentation`, `styles`, `examples`, `docs`, `lang`, `accessibility`, `host-states`, `css-variables`, `parts`.

- `keys`, `roles`, `rules` und `layouts` existieren nur bei der Komposition; `keys` sind immer Assemblydaten, während die Tastatur in `keyboard` gespeichert wird.
- Der Ordneransicht 1.4 fügt in der Manifestdatei `relations` und `aliases` hinzu – das, was zuvor in `rule.js` und `aliases.json` existierte.
- Das Feld liegt nicht in der Liste – Fehler, wenn es nicht mit `x-` beginnt. Die Felder `x-` gehören den Werkzeugen (`x-studio` speichert die Position auf dem Leinwand, `x-rule` und `x-registry` lesen die Konstruktion): Sie werden gespeichert, aber nicht überprüft und während der Arbeit nicht gelesen.
- `$comment` erlaubt in jedem Objekt.

Bei dem Schalter gibt es keine Aktion `set-checked`: Die Aufzeichnung `checked` als Einstellung erzeugt das Gleiche.

## Gespeicherte Darstellung des Manifests

Die Manifeste werden von Menschen, von der Studio- und von der KI erstellt, weshalb der Datei-Formatierungsstandard festgelegt wurde:

- JSON in UTF-8, Zeilenumbrüche LF, ohne BOM, mit Zeilenumbruch am Ende.
- Eine **neue Datei** wird im kanonischen Format ausgegeben. Die Einrückung beträgt zwei Leerzeichen. Für die Felder auf oberster Ebene gilt die vorgegebene Reihenfolge. Die Elemente von `settings`, `values`, `events`, `actions`, `keys` und `roles` behalten die vom Autor festgelegte Reihenfolge bei. Für `rules` gilt die Reihenfolge in der Liste. Verschiedene Werkzeuge erzeugen so bytegleiche Manifeste.
- Der bestehende Datei wird mit Bytegenauigkeit gespeichert: Alles, was nicht geändert wurde, bleibt byte für byte – Leerzeichen, die Eintragung von Zahlen wie `0.50`, die Escapierung. Nur die geänderten Inhalte werden ausgegeben, mit den Nachbarn als Abstand. Öffnen und speichern ohne Änderungen – die gleichen Bytes.
- Die Reihenfolge der Regeln bleibt erhalten. Ein neues Regel wird an die Stelle gestellt, an die der Autor es platziert hat, neben den Regeln desselben Ereignisses. Die Regeln werden nach `id` verglichen, nicht nach der Position in der Liste.
- **Schlüssel, der im Objekt zweimal aufgezeichnet ist**, wird abgelehnt. Die Prüfung liest dies aus dem Text: `JSON.parse` verlässt schweigend den letzten.

Ein einfaches „zusammenbauen und drucken“ überschreibt beim Speichern ohne Änderungen hunderte Zeilen des Manifests; ein Druck mit Speicherung der Bytes überschreibt keines.

## Prüfsumme des Vertrags

Das Build-Verfahren erzeugt einen **Fingerabdruck** der Schnittstelle als SHA-256-Hash des kanonischen Formats `settings`, `values`, `events` mit übertragbaren Feldern, `actions` mit Parametern, `slots`, `traits` und `implements`. Namen und Typen werden im Fingerabdruck enthalten, Standardwerte, Wörter und Beispiele nicht. Der Fingerabdruck wird in der Registrierungsdatei neben `version` gespeichert; der Autor wird nicht angegeben.

- **Datei zur Bauplanungssperre** speichert für jede Bauteil, die die Zusammenstellung enthält, die Version und den Fingerprint, mit denen die Zusammenstellung gebaut wurde.
- **Beim Laden und beim Aktualisieren** vergleicht der Runtime und die Studio den Hash der installierten Komponente mit dem Hash aus der Blockierungsdatei:
  - sind gleich — es gibt nichts zu tun;
  - sind voneinander abgeleitet – die Schnittstellen werden anhand der Member verglichen, und es wird in den Protokoll geschrieben, was sich geändert hat: ein Member wurde entfernt oder hinzugefügt, der Typ wurde geändert, ein übertragbares Feld oder ein Parameter wurde geändert;
  - Der verwendetete Bestandteil der Komposition (Verbindung, Grund für die Regel `on`, übertragenes Feld, das die Regel liest, Aktion, die die Regel verlangt) ist geändert worden – der Bauteil wird mit dem Grund `missing-setting`, `missing-event`, `carries-mismatch` oder `major-mismatch` und beidem Versionsstand abgelehnt;
  - Jedes andere Änderung — Eintrag in den Protokoll.
- Die Gründe und die übertragbaren Felder jedes Regels werden bei der Ladung ebenso wie beim ersten Ereignis mit den angegebenen Ereignissen der eingegebenen Detailstelle abgeglichen.

Die Rolle kann eine höhere Version ihrer Detailversion angeben: `"part": "sf-view-table@2"`. Ein Detail einer anderen höheren Version wird beim Laden mit dem Grund `major-mismatch` abgelehnt und beide Versionen werden übernommen. Ohne Version wählt die Rolle die Version aus der Blockierungsdatei. Die Vorgabe der Rolle für ein Detail wird auf der Seite [Zusammensetzung](/de/guide/smart-components/assemblies/#rollen-und-verknüpfungen) beschrieben.

## Beispiele und zugehörige Dateien

`examples.json` — benannte Beispiele: Einstellungen und erwarteter Ergebnis (`expect`). Eine Datei versorgt die Studio, die Dokumentation und die Tests.

Beim Beispiel der Zusammenstellung gibt es einen Szenario – eine Liste von Schritten, wobei jeder Schritt einer der drei Arten ist:

| Schritt des Szenarios | Was tut? |
| :--- | :--- |
| `{"fire": "<Rolle>.<Ereignis>", "with": {…}}` | Ereignis der Details |
| `{"set": "<Konfiguration>", "to": …}` | Der Elter gibt die Einstellung ein. |
| `{"act": "<Aktion>", "with": {…}}` | Der Elternteil bittet um Aktion |

`expect` enthält ein solches Beispiel `values` – die Build-Werte nach dem Szenario – und `events` – die Verben, die sie nach außen gesendet hat, in der Reihenfolge.

```json
{"name": "open-a-record",
 "settings": {"collection": "orders"},
 "script": [{"fire": "list.open", "with": {"id": "42"}}],
 "expect": {"values": {"selected": "42"}, "events": ["open"]}}
```

In der Komponentenmappe neben `examples.json`:

| Datei | Warum? |
| :--- | :--- |
| `probe.json` | Probe der Konformität: Die Komponente wird im Browser genauso überprüft wie auf den Standardsystemen; sie wird durch die Erstellung aus `pages` in `examples.json` generiert. |
| die von dem Host aufgezeichneten Antworten | für den Komponenten mit dem Port: die Prüfung überträgt sie über den generierten Adapter |
| `baseline.json` | bekannte Störungen, falls vorhanden |

Jeder bekannte Fehler im `baseline.json` enthält eine Prüfung, Beispiel oder Prüfungsfall sowie eine Referenz: die Aufgabe oder den Abschnitt des Standards, der diesen Fehler erlaubt. Ein Fehler ohne Referenz gilt nicht als bekannt.

## Siehe auch

- [Prüfungen](/de/guide/smart-components/quality/) – was wird in diesem Ordner überprüft.
- [Markierung und Vorlagen](/de/guide/smart-components/markup/) – was in `template.html` geschrieben wird.
- [Builds](/de/guide/smart-components/assemblies/) — Abschnitte des Build-Manifests.
- [Studio](/de/guide/smart-components/studio/) – wie das Studio Manifest öffnet und speichert.
