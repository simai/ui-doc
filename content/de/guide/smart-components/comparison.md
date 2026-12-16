---
title: "Vergleich mit der früheren Architektur"
description: "Wie sich die frühere Architektur mit SfBaseElement und smart.manifest.json auf den aktuellen Standard für Smart-Komponenten abbilden lässt."
---

# Vergleich mit der früheren Architektur

Vor Einführung des Standards waren Smart-Komponenten Klassen auf Basis von `SfBaseElement`. Ihr Manifest `smart.manifest.json` wurde von Hand gepflegt. Die Tabellen ordnen die bisherigen Konzepte dem aktuellen Standard zu. Die Migration erfolgte pro Releasepaar nach Komponentenfamilien. In den Releases `ui-8e0b5505db8f` bis `ui-363de49bdfa8` wurden alle Smart-Komponenten umgestellt. Seit Release `ui-e84590925e63` liegen alle Komponentenordner im Format 1.4 vor. Frühere Ereignis- und Methodennamen funktionieren während der Übergangsfrist als Aliasse. Die Termine stehen unter [Namen und gemeinsamer Wortschatz](/de/guide/smart-components/names/).

Neue Komponenten folgen von ihrem ersten Release an dem Standard. Für Komponenten ohne Manifest stellt während des Übergangs ein Adapter die Schnittstelle bereit. Seine Aufgabe endet mit der Umstellung.

## Aufbau und Schnittstelle

| Altes Konzept | Stelle im Standard | Weiterführende Informationen |
| :--- | :--- | :--- |
| Attribute und Eigenschaften (`static props`, `inputs`) | **Einstellungen** (`settings`) und **Werte** (`values`). Einen vom Benutzer änderbaren Wert führen Sie genau einmal unter `values` auf. | [Komponentenmodell](/de/guide/smart-components/model/) |
| Zustand der Komponente | Nach außen verfügbare Werte. Sichtbare Zustände werden über die Host-Attribute `host-states` abgebildet. | [Markierung und Vorlagen](/de/guide/smart-components/markup/#zustand-am-markup-erkennen) |
| Öffentliche Methoden (`methods`) | **Aktionen** (`actions`) mit Ergebnis `applied` oder `refused`. Die Methoden werden generiert. Zum Lesen von Werten gibt es keine eigenen Methoden. | [Komponentenmodell](/de/guide/smart-components/model/#aktionen-und-ihre-ergebnisse) |
| Klasse für `SfBaseElement`, `index.js`, `rule.js`, `meta.mjs` | Ein Komponentenordner enthält fünf von Hand gepflegte Dateien: `component.json`, `examples.json`, `index.js` mit dem Unterordner `js/`, `lang/<Sprache>.json` und `docs.md`. Der Build generiert die Loader-Regel, die Registrierung und die übrigen Dateien. | [Komponentenordner und Manifest](/de/guide/smart-components/folder/) |
| Methoden zum Überschreiben (`onConnected`, `beforeRender`…) | `behaviour.js` enthält berechnete Werte und die Implementierung der Aktionen. Für das Rendering stehen die grundlegenden Ereignisse zur Verfügung. | [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle) |
| Vorlage Lit und `templateContext()` | Der Standard sieht **HTML-Vorlagen** mit `{{…}}`, `:attr`, `@event`, `if` und `each … key` vor, die der Build in Lit übersetzt. Derzeit erzeugen die meisten Komponenten ihr Markup in JavaScript (`js/templates/`). | [Markup und Vorlagen](/de/guide/smart-components/markup/) |
| Externe Vorlage (`template="compact"`) | `template.<Name>.html` im Komponentenordner. Der Name der Vorlage gibt die Anordnung an. | [Aussehen](/de/guide/smart-components/look/) |
| Öffentliche `refresh(reason)`, `set()` und `state` des Basiselements | Umbenannt in `rerender`, `assign` und das interne `#state`. Aliasse erhalten die Kompatibilität. Der Name `refresh` bleibt für die Aktion aus dem gemeinsamen Wortschatz reserviert. | [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle) |
| Aus dem Tag-Element entnommene Slots | Die Komponente setzt vorhandene Inhalte in die Slots ein, ohne sie zu kopieren. Slots unterstützen `accepts` und `each`. | [Slots](/de/guide/smart-components/slots/) |
| Platzhalter und Ladegerüste vor dem Laden des Codes | Jedes Beispiel hat statisches Markup. Die Komponente übernimmt es innerhalb eines Frames. | [Markierung und Vorlagen](/de/guide/smart-components/markup/#statisches-markup) |
| Version der Komponente und Kompatibilität mit dem Display | **Urkundenabdruck** im Register und im Blockierungsdatei; die Rolle kann `part@<die ältere Version>` zuweisen; eine Änderung des verwendeten Elements führt bei der Upload zu einer Fehlermeldung | [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/#prüfsumme-des-vertrags) |
| Handler und Timer, die der Komponente selbst entnommen werden | **Bereich des Instanzes**: Alles, was gestartet wurde, ist an das Stellungszeichen gekoppelt und beendet sich mit dem Instanz-Objekt. | [Builds](/de/guide/smart-components/assemblies/#geltungsbereich-einer-instanz) |
| Speicherung des Manifests durch das Tool | Speicherter Typ: neuer Datei – kanonisch, bestehender – mit Byte-Übertragung; AI steuert die Schablone JSON Patch | [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/#gespeicherte-darstellung-des-manifests), [für KI](/de/guide/smart-components/ai/#manifest-mit-einem-patch-ändern) |

## Ereignisse

| Altes Konzept | Stelle im Standard | Weiterführende Informationen |
| :--- | :--- | :--- |
| Ereignisse mit Doppelpunkt (`sf-menu:navigate`, `modal:after-close`) | `<Tag>-<Verb>` und `<Tag>-<Verb>ed`; alte Namen – Pseudonyme mit Datum | [Namens- und allgemeine Wörter](/de/guide/smart-components/names/#ereignisnamen) |
| Der Ereignisname im Manifest als DOM-Name (`events.sf-modal-closed`) | Das Ereignis wird durch ein Verb (`closed`) deklariert, das DOM-Name zeigt die Struktur | [Seite](/de/guide/smart-components/page/#ereignisnamen) |
| Suffix `-intent` (`sf-table-query-intent`) | Stamm des Wörterbuchs: `sf-view-table-query`, `sf-view-table-apply` | [Namens- und allgemeine Wörter](/de/guide/smart-components/names/#komponentenspezifische-verben) |
| Das Abkommen `change` | `change` gibt nur Informationen über das von einem Menschen verursachte Ändern weiter; Änderungen von außen werden über `data.<Schlüssel>` wahrgenommen. | [Seite](/de/guide/smart-components/page/#das-ereignis-change) |
| `modal:before-close` und ähnliche „vor“ | der abgelehnte Antrag `<Tag>-close {reason, unsaved}` | [Fenster und Leiste](/de/guide/smart-components/layers/#schließgrund) |
| Schritte `sf-connected`, `sf-before-render`, `sf-disconnected` | Grundereignisse `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error`; Kopien der Phasen werden nicht erstellt | [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle) |
| `data-sf-modal-*`, `data-sf-drawer-*` | eine Taste `data-sf-action="<id>.<Aktion>"` | [Seite](/de/guide/smart-components/page/#die-schaltfläche-data-sf-action) |

## Zusammengesetzte Komponenten und Daten

| Altes Konzept | Stelle im Standard | Weiterführende Informationen |
| :--- | :--- | :--- |
| Gesamtbauteil (`kind: "composite"`) | **Baugruppe** (`kind: "assembly"`): Teile nach Rollen, Daten mit einem Eigentümer, Regeln | [Builds](/de/guide/smart-components/assemblies/) |
| Verbindung von Komponenten eines Code-losen Projekts, `composition` | `roles` und `bind`; Momente – `rules` „Wenn → Nur wenn → Führen“ | [Regeln](/de/guide/smart-components/rules/) |
| Aufflackern von Ereignissen für verschachtelte Elemente | Die Ereignisse der Teile werden an der Baugruppenramme angehalten; nach außen — nur `emit` | [Builds](/de/guide/smart-components/assemblies/#grenzen-der-komposition-und-explizite-ausgaben) |
| Pakete von Produktkomponenten (Vorlage des Eigentümers) | Die Komponenten des SIMAI-Frameworks sowie der Sammlung von Komponenten (view, chat, mail, editor, effects, chart, pro) verwenden die Präfix `sf-`; die Produktansichten werden als Pakete zusammengefasst; der Partner oder der Projektentwickler veröffentlicht ein Paket unter seiner Präfix und integriert es in das Paket über den Schnittstelle. | [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/#wo-komponenten-entwickelt-werden), [Partner- und Projektpakete](/de/guide/smart-components/packages/) |
| Berechnungen und Flags im Projektcode | **Abgeleitete Schlüssel** aus der geschlossenen Liste von Lesungen und Bedingungen; Schritte `append` und `remove`; der Rest – Detailcode | [Builds](/de/guide/smart-components/assemblies/#abgeleitete-schlüssel), [Rules](/de/guide/smart-components/rules/) |
| Verstecken des Felds über Styles | `if` entfernt die Komponente aus dem DOM, Formularen und Validierungen; `hidden` lässt sie erhalten und deaktiviert die Felder innerhalb davon. | [Builds](/de/guide/smart-components/assemblies/#bausteine-ein-und-ausblenden) |
| Verarbeitung des Host-Ausfalls nach fehlgeschlagenem Änderungsversuch | Der Zweig `otherwise` liest den Quelllesung `{"outcome": "answer"}`, `"reason"` oder `"message"`; `from` liest das Ereignis. | [Regeln](/de/guide/smart-components/rules/#welche-werte-otherwise-lesen-kann) |
| Ein Handler für mehrere Ereignisse | `on` Liste der Gründe; `from` liest nur die allgemeinen Felder | [Regeln](/de/guide/smart-components/rules/#gründe) |
| Die Benachrichtigung oder Frage, die im Code zusammengefasst ist | Die Regel übermittelt den Code und die Zahl; die Wörter in der Mehrzahl stehen in der `roles.<Rolle>.words` Datei der Wörter. | [Sprache](/de/guide/smart-components/language/#text-zu-einem-code-aus-einer-regel) |
| Bezeichnungen der Varianten, der Register und der Spalten in den Einstellungen | Im Manifest nur `value` und `key`; Wörter – `roles.<Rolle>.items` und `roles.<Rolle>.columns` der Wortdatei | [Sprache](/de/guide/smart-components/language/#texte-für-feste-auswahllisten) |
| Die Register aus der Liste von Einträgen, definiert durch die Methode | Die Rolle für jede Eintragung innerhalb der Containerleiste wird von der Leiste wiederholt; der Container verwendet die gleiche Liste. | [Builds](/de/guide/smart-components/assemblies/#im-bedienfeld-eines-containers) |
| Wiederholte Absendung, bis Antwort erwartet wird | eine Einstellung `concurrency` – `parallel`, `queue`, `drop`, `latest` – mit `timeout` und `retry`; Ausgang `cancelled` | [Regeln](/de/guide/smart-components/rules/#gleichzeitige-ausführungen) |
| Steigender Antwort des Chats, Datei-Laden (`upsert`, `file-complete`) | ein Leben als Datenstrom: `begun`, `chunk`, `completed`, `failed`, `cancelled`; Schlüssel der Aufzeichnung `growing` | [Daten vom Server](/de/guide/smart-components/data/#datenströme) |
| Prüfung der gesamten Form nur mit der normalen `<form>` | Komposition als Formular: `form.aggregates` liefert `valid`, `value`, `check-validity` und `reset` | [Formfelder](/de/guide/smart-components/forms/#komposition-als-formular) |
| Rezept und Dokument als zweite Modell der Komposition | eine Modell der Komposition – Assembly; Recipe und Document werden in Assemblies kompiliert oder bleiben als Speicherformate bestehen | [Builds](/de/guide/smart-components/assemblies/#ein-gemeinsames-kompositionsmodell) |
| Host-Port und Absichten | `port` im Manifest und der generierte Adapter; die Daten stammt vom **Quell** `sf-source`; **vier Antworten** des Hosts | [Daten vom Server](/de/guide/smart-components/data/) |
| Der von jeder Komponente manuell zugewiesene Port | `connect-port` einmal bei der oberen Zusammenstellung; Laufzeit bringt den Port bis zu den Details auf jeder Tiefe | [Daten vom Server](/de/guide/smart-components/data/#port-innerhalb-einer-komposition) |
| Anfrage nach Liste: Art, Reihenfolge, Seite | Schlüssel `saved-view`, `sort` in der Liste `[{key, direction}]`, Zahlen `page` und `page-size`; alte Formen – Alias bis 2026-12-01 | [Namens- und allgemeine Wörter](/de/guide/smart-components/names/#schlüssel-der-datensatzansicht) |
| Lesen der Daten einer geschlossenen Registerkarte | Die ausgeführte Detailteil in einem geschlossenen Container führt Lesungen aus und liest dabei nur einmal beim Öffnen. | [Erster Frame und lazy Loading](/de/guide/smart-components/first-paint/) |
| Datenzustände (`populated` und andere) | sieben Zustände des Wörterbuchs; `ready` anstelle von `populated` | [Daten vom Server](/de/guide/smart-components/data/#die-sieben-datenzustände) |
| Persönlicher Ansicht (`persistence.view_preference`) | Dem Komponenten bleibt `persistence.view_preference` im Manifest; dem Build-Schlüssel wird der Flag `"persist": "local"` oder `"host"` zugewiesen. | [Builds](/de/guide/smart-components/assemblies/#verlauf-und-speicherung) |
| Felder vom Typ Eigenschaft, Zellen einer Tabelle | Zelle, die den Wert anzeigt – Klasseneinteilung; Smart-Element – nur bei Bearbeitung; Eintrag in der Zelle wartet auf `settle` | [Einträge: Zeilen und Knoten](/de/guide/smart-components/entries/) |

## Migration des Manifests von `smart.manifest.json` zu `component.json`

| Zuvorher | Im Standard |
| :--- | :--- |
| `inputs` (Schema JSON) | `settings` und `values` |
| `events` | `events` mit Namen nach Wörterbuch |
| `methods` | `actions`; Leser verlassen |
| `state.machines` | Beim Datensatz – Zustand der Daten `state`; beim Feld – sichtbare Zustände (`at-min`, `inherited`) als Hostattribute |
| `persistence` | `persist` am Schlüssel |
| `composition` | `roles` und `bind`; `uses` zeigt die Konstruktion an; `declarative.slots` → `slots`; `declarative.host_port` → `port` |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | Katalog `catalogue.json` |
| `provenance`, `runtime_pair` | Datei zur Bauplanungssperre |
| Daten für die Studio | `examples.json` |
| `readiness` | Prüfungen des Standards |
| `contracts.*` (freier Text) | `docs.md` oder Beispiel |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` mit Aktionen und `accessibility.name.from` |
| `aria-label`, `role` als Eingabeparameter | Hostattribute, nicht Einstellungen |
| String-Einstellung mit Zahlen (`min`, `max`, `step`, `heading-level`) | `number` mit `integer`, `min`, `max` und `step` |
| `keys` für die Tastatur der Bauteil | `keyboard`; `keys` — nur die Build-Daten |
| Seitwirkungen in freier Form | `side-effects` |
| `announces` auf der oberen Ebene | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | bleiben wie sie sind |

Keiner schreibt mit der Mappe der Version 1.4 `smart.manifest.json`: Mit `rule.js`, `aliases.json`, `meta.mjs`, den Dateien der Studio und `probe.json` wird die Konstruktion aus `component.json`, `examples.json` und `lang/` generiert.

Ein Skript migriert Manifeste im früheren Format. Angaben, die es nicht zuordnen kann, werden pro Komponente aufgeführt und bei der Prüfung der migrierten Manifeste berücksichtigt. Siehe [Komponentenordner und Manifest](/de/guide/smart-components/folder/).

## Bekannte Abweichungen im aktuellen Release

Der Standard listet die Orte auf, an denen die Komponenten der aktuellen Lieferung noch nicht übereinstimmen. Jede Korrektur erfolgt gemeinsam mit dem Übergang ihrer Familie.

Bereits geschlossen und aus der Tabelle entfernt:

- Das Kern-Element verdeckt die ganze Seite nicht mehr, sondern der Element wird nicht neben den statischen Kindern angezeigt – der Catch erfolgt in der Grundlage (simai/ui-source#39, #40, Release `ui-133dc02b833d`);
- `sf-tree` zeichnet die Aufzeichnungen planar, Zeilenweise auf den Klassen nach dem Schlüssel, und bei mehr als 300 sichtbaren Aufzeichnungen – nur jene, die im Fenster angezeigt werden (simai/ui-source#43, `sf-tree` 2.0, Ausgabe `ui-363de49bdfa8`);
- `sf-view-properties` hält eine Version für die Aufzeichnung und liest die Abschnitte über `group.load` (Absätze 25 und 35 des Übergangs, Port 1.15.0 in der Ausgabe `ui-dde3ef154c34`, ui-pro `c6f3cfc`);
- Teil mit falschem `if`, in geschlossenem Container oder mit `start` `opened` oder `visible` lädt keinen Code, die Feldeditor-Elemente `sf-view-properties` werden aber sparsam geladen (simai/ui-source#47, Ausgabe `ui-6d7ee4232223`; ui-pro `41956dc`);
- Das grundlegende Aktion `connect-port` ist jedem Smart-Element vorhanden, während `SF.Assembly` den Port auf Details (Ausgabe `ui-8ae9162049f4`) bringt;
- Prüfung 36 — Test im Browser auf dem Kandidaten: Der entfernte Komponenten hinterlässt keine Handler, keine Timer und keine Anfragen (Punkt 36 der Übertragung, Ausgabe `ui-5b5b8543358e`);
- Der Code hält nur den Rahmen, den die Seite bereitgestellt hat, und wird nach den eigenen Styles gerendert; der Loader hält den Hauptfluss nicht länger als 50 ms (Stand 25, Ausgabe `ui-f528fb4a3c0a`);
- eine gemeinsame Umgebung von Smart-Elementen auf der Seite anstelle der Kopie der Schichtelemente in jeder Komposition (Ausgabe `ui-1fe369009512`);
- Port, der im Element deklariert ist: das Kernkomponente fragt die ersten Zeilen vor dem Code der Komponenten (`SF.EarlyPort`, Ausgabe `ui-9d72994c3163`);
- Die Registrierung `smart.manifest.json` stimmt nicht mehr mit `component.json` überein: Sie wird durch die Konstruktion (Standard 1.4, alle smarten Komponenten des SIMAI Framework ab der Version `ui-e84590925e63`) erzeugt.

Verbleibt:

| Was | Aufgabe |
| :--- | :--- |
| `sf-modal` kopiert den Inhalt des Slots über `outerHTML`, die Seitenhandler werden verloren. | simai/ui-source#42 |
| Die Identifikatoren aus dem Zähler stimmen bei der Klasse und dem Smart-Feld überein. | simai/ui-source#41 |
| Drei Schichtlisten und zwei Basiseinstellungen für z-index | simai/ui-source#36, #37 |
| `sf-view-table` zeichnet mehr als hundert Knoten pro Zeile und verfügt über kein Fenster | simai/ui-pro#2 |
| Beschreibung `sf-switch` fällt in den Namen; `Escape` ist bei `sf-menu` für alle Ausrichtungen deklariert | simai/ui-source#44 |
| `SF.language.use` siegt `[lang]`; das Genitiv ist nicht mehr; das Paar liefert keine Dateien mit Wörtern | simai/ui-source#45 |
| `sf-modal` in `body` verliert die Sprache, das Thema und die Hostvariablen; die Farbe des eingeschalteten `sf-switch` ist nur der Rolle-Tokentyp. | simai/ui-source#46 |
| Der eingeschaltete `sf-switch` ohne `value` sendet eine leere Zeichenkette an das Formular, nicht `on` | simai/ui-source#38 |
| Feldfehler, der durch eine Aktion festgelegt wurde, färbt es nur rot, die Form wird jedoch weiterhin gesendet | Szenario A2 des Standards |
| Die Einstellungen werden mit den Namen der Prototypen benannt: `aria-label`, `title`, `role`, `blur`, `prefix`, `spellcheck`; `aria-label` und `role` werden aus den Einstellungen entfernt, die übrigen werden mit Pseudonymen umgenannt. | Punkt 26 des Übertragungsverfahrens |
| Der Manifest-Übersetzer schreibt Ereigniskeys in DOM-Namen; er wechselt auf Verben. | Punkt 27 des Übertragungsverfahrens |
| Felder `keys` (Tastatur), Nebeneffekte und `announces` an alten Stellen; alte Formate werden bis 1.4.0 mit Warnung gelesen | Punkt 28 des Übertragungsverfahrens |
| Der Einstellungsabschnitt speichert Zahlen als Zeichenketten; sie werden zu `number` | Punkt 29 des Übertragungsverfahrens |
| Für einige Komponenten gibt es in der Dokumentation neben `docs.md` einen zweiten Text, während der Spektrum ab der Ausgabe erstellt wurde und nicht ab dem Kandidaten. | Punkt 30 des Übertragungsverfahrens |
| `sf-message-log` ersetzt den Nachrichtenknoten bei jeder Antwortteil und der Fokus fällt auf `body`; die Leiste wird nur über Methoden festgelegt | Punkt 31 des Übertragungsverfahrens |
| `sf-chat-composer` erstellt im Produkt; seine Ereignisse `sf-chat-send` und `sf-chat-stop` werden `sf-chat-composer-submit` und `sf-chat-composer-stop` | Punkt 32 des Übertragungsverfahrens |
| Die Studio öffnet den Manifest nicht, und bei einem Speicherung verliert ein Teil des Manifests: `id`, `version`, `family`, die Rollennamen, die Markierung „selbst“, das Wortdatei | Punkt 33 des Übertragungsverfahrens |
| Alle Tags werden in einem gemeinsamen Register von Elementen definiert, weshalb zwei höhere Versionen eines Tags auf einer Seite nicht kompatibel sind. | Punkt 34 des Übertragungsverfahrens |
| ui-admin übermittelt dem jeweiligen Komponente den Port manuell (`setHostPort`) und selbst verantwortet für `sf-host-port-request`; die Buildzeit-Assembly fügt den Port hinzu, wiederholt die Panels, verschiebt die Lesungen und spricht Worte im Code | Punkt 37 des Übertragungsverfahrens |
| Der Datenpräsentationsport 1.12 lässt `confirm` kein Massen-`bulk.apply_selected` zu, obwohl die Hosts eine Bestätigung fordern; der Port 1.13.0 fügt das Feld hinzu. | simai/ui-source#48, Punkt 38 des Übertragungsverfahrens |
| `sf-view-properties` gibt `saved` nicht bekannt und ist nicht geschlossen, weshalb die Seite die Leiste selbst erstellt und entfernt. | simai/ui-pro#4, Punkt 39 des Umsetzungsverfahrens |
| Der Polygon ui-admin aktualisiert die Liste zweimal beim Start; der Standardhost gibt die Gründe mit Bindestrichen aus, während Larena sie mit Unterstrichen angibt; der Standardhost antwortet nicht auf `record.delete`. | simai/ui-admin#1, Punkt 40 des Umsetzungsverfahrens |
| Der Schlüssel `view` beansprucht einen reservierten Namen, die Reihenfolge ist wie `{field, dir}` | Punkt 41 des Übertragungsverfahrens |
| `sf-tabs` nimmt die Punkte mittels `setItems` und erklärt `items` durch eine Zeile; `sf-modal` und `sf-toast` nehmen `code` und `count` nicht. | Punkt 42 des Übertragungsverfahrens |
| Im Katalog der Teile werden einige Ereignisse mit DOM-Namen bezeichnet, andere Felder der Ereignisse enthalten den selbst Element, einige Einstellungen – Hostattribute, einige Member – Prototypnamen, während mehrere Zeichenfolgen-Einstellungen eine Liste speichern; die Tatsache des Datenflusses `started` wird `begun` genannt. | Punkt 43 des Übertragungsverfahrens |
| Detail-Einstellungen für Zeichenfolgen – Wörter für Menschen; ihre Standardwörter gehen in die `runtime`-Datei mit den Wörtern; der Ersatz `sf-source` nahm das `page`-Objekt als Grundlage. | Punkt 44 des Übertragungsverfahrens |

## Offene Fragen zum Standard

Diese Fragen werden vom Standard 1.3.12 nicht gelöst; Antworten darauf sind nicht enthalten:

- die ältere Version von UI-Pro im Vergleich zu den PAR des SIMAI Framework;
- Tabelle zur Zuordnung von Wertearten eines Dokument-Compositions zu Schlüsseltypen: Richtung ist festgelegt, die Tabelle wird mit dem ersten Dokument erstellt, das von Docara oder Larena kompiliert wird;
- Komponenten des Verhaltens nach `sf-source`: `sf-form-state` (Schlüssel „Form geändert“, der `unsaved` beim Layer liest) und Hotkeys;
- optimistische Änderungen einzelner Schlüssel in Zeilen und deren Rückschritt in der Prüfzone von Studio;
- statische Markierung von zwei höheren Versionen eines Tags auf einer Seite;
- Verbindungsbefehle außer `debounce` und das Lesen aus dem geschlossenen Liste: Jeder wird nur dann auftreten, wenn der Standort dies nachweist;
- Schritt `do` liefert der Regel nichts zurück: Die Zusammenfassung und der Host-Prüfungsabdruck erreichen die Regel über Quellwerte, der optionale `answer` bei `do`, wie bei `ask`, würde die Entfernung aus dem Quellinterface verursachen.
- Kabel für `persist: "host"`: Was sollte der Host anbieten, damit die Einstellungen vom Host und nicht vom Browser gespeichert werden?
- Aufbau, der selbst eine Schicht ist: Deklariert sie `layer` und gehört sie zum allgemeinen Stack von Schichten?
- Prüfung, ob die von dem Manifest angegebenen Dateien — `docs.md`, Ordner, Wortdateien — existieren;
- Wörter der Features: `field-inherit@1` liefert sechs Einstellwörtern `inherited-text` und `reset-label`, und offenlegt, ob der Interface-Feature seine Wörter separat auflistet.

## Siehe auch

- [Intelligente Komponenten](/de/guide/smart-components/) – Beginn des Abschnitts.
- [Namen und allgemeine Wörter](/de/guide/smart-components/names/#aliasse-für-frühere-namen) – Pseudonyme alter Namen und deren Gültigkeitszeiträume.
