---
title: "Prüfungen"
description: "Welche Prüfungen SIMAI Framework für Smart-Komponenten ausführt: Vertrag, Code, erste Darstellung, Daten, Barrierefreiheit und reale Browserinteraktionen."
---

# Prüfungen

Der Build des SIMAI Framework weist Komponenten zurück, sobald eine Prüfung des Standards oder die Versionsprüfung 27a fehlschlägt. Die Prüfungen sind hier nach Themen geordnet. Die Zahlen in Klammern entsprechen den Nummern im Standard. Weitere Abschnitte erklären das Qualitätsprofil, die Angaben zu Bereitschaft und Lebenszyklus im Nachschlagewerk, die CI-Prüfungen, das Verhalten im Fehlerfall und das Debugprotokoll.

## Vertrag und Code

- Der Manifest wird durch ein Schema geprüft; es gibt keine reservierten Namen; Namen im kebab-case; Felder auf oberster Ebene stammen aus einer geschlossenen Liste; kein Schlüssel wird im Objekt zweimal festgelegt, und dies wird aus dem Text (1) abgeleitet.
- Der Elementcode, die Methoden, die Loaderregeln und die Registrierungseinträge werden aus dem Manifest (2) generiert. Der Ordneransicht 1.4 erzeugt aus fünf von einem Menschen geschriebenen Dateien, noch sieben – `rule.js`, `aliases.json`, `meta.mjs`, `studio.fixture.json`, `studio.scenario.json`, `probe.json` und `smart.manifest.json` – und die Prüfung lässt keinen Ordner durch, in dem der generierte Dateiinhalt mit dem, was das Build-Verfahren erzeugen würde, nicht übereinstimmt.
- Jeder Vorlage wird analysiert und jedes darin enthaltene Namen existiert (3).
- Jeder Punkt ist im Symbol-Schrift (9) enthalten.
- Jeder bereitgestellte Host-Port folgt seiner eigenen Schema (10).
- Die Namen und Inhalte der Ereignisse unterliegen dem Wörterbuch (11).
- Die Namen der Eigenschaft stimmen nicht mit den Namen der Komponente überein (18).
- Alle Nebeneffekte sind angegeben und die Version (19; die gleiche Prüfung überprüft die Browserkompatibilität, siehe unten).

## Kompositionen, Verknüpfungen und Regeln

- Jede Verbindung und jeder Schraubstock stimmt mit der Schnittstelle und dem Typ des Bauteils überein; dem Schlüssel gehört ein einziger Besitzer; es gibt keinen Zyklus von Verbindungen zwischen Ebenen. Abgeleitete Schlüssel werden ausschließlich aus geschlossenen Listen gebildet und bilden keinen Zyklus. Die festgelegten Rolleneinstellungen passen sich den Details der Rolle an, `each` bezeichnet den Schlüssel-Liste, während `if` und `hidden` einen logischen Schlüssel darstellen. In der Auslegung hat die Rolle mit `each` einen einzigen `<x-role>`, und wenn er in der Containerleiste angezeigt ist, übernimmt der Container die Liste der Rolle als seine Elemente (4).
- Jedes Regel hat eine eindeutige `id`; die Regel nennt ein bestehendes Ereignis, eine Aktion, einen Schlüssel und ein übertragbares Feld; Schritte, Lesungen und Bedingungen stammen aus geschlossenen Listen; es gibt kein `latest` bei Änderungen. Die Liste der Gründe nennt jeden Grund genau einmal, und `from` liest nur Felder, die allen Gründen gemeinsam sind. Das Lesen `{"outcome": …}` erfolgt nur in `otherwise`. Der Grund und die übertragbaren Felder werden beim Laden noch einmal überprüft (5).
- Sammelinterface ist vollständig: Jedes Wert gibt den Schlüssel an, jedes Ereignis sendet eine Regel (6).
- Slots: Jeder Schnittstelle aus `accepts` ist ein Slot zugeordnet, in keinem Beispiel ist ein abweichender Slot vorhanden; ein wiederholbarer Slot speichert Abdrücke bei einem neuen Liste (31).
- Instanzcodes: Zwei Instanzen jedes Bauprogramms werden pro Seite gestartet, halten separate Schlüssel und schreiben keine identischen Identifikatoren; kein Vorlage schreibt einen Identifikator aus dem Zähler (32).
- Fingerabdruck und Versionen: Der Fingerabdruck wurde erfasst; im Vergleich zum vorherigen Ausgabe wird ein entfernter oder geänderter Abschnitt mit der neuen höheren Version versehen, ein hinzugefügter mit der neuen mittleren Version. Jede Rolle mit `@<die ältere Version>` findet diese Version, und ein Beispielbuild mit einem Bauteil, dessen verwendetes Interface geändert wurde, wird abgelehnt mit der Ursache (35).
- Bereich und gleichzeitige Startversuche – Test im Browser, der vom Kandidaten der Paar (`tests/browser/instance-scope.browser.mjs`) gestartet wird, für jeden Beispiel: Instanz, die 100-mal hinzugefügt und entfernt wird, hinterlässt keine Handler, Timer, Anfragen, Threads oder Observatoren; Regel mit `drop` lehnt den zweiten abzulehnenden Grund mit der Ursache `busy` ab; Regel mit `latest` unterbricht den bestehenden Antrag; Schritt, der länger als `timeout` wartete, antwortet `unavailable` (36).

## Beispiele und Browserprüfung

- Jeder Beispiel wird dargestellt und führt seine `expect` aus; ein Beispiel mit Szenario erzeugt den erwarteten Log (7).
- Jede deklarierte Tastenkombination wird in einem Beispiel (16) betätigt.
- Die Konformitätsprobe `probe.json` erfolgt am konstruierten Bauteil (20).
- Die Dokumentation der Komponente folgt dem Standard der smarten Seite 2 (13).

## Erste Darstellung

- Jedem Komponenten ist ein Anfangsansicht zugeordnet: ein Screenshot jedes Beispiels wurde im Browser erstellt und eingetragen, der Prüfmodus für Screenshots findet veraltete Sichten nicht (8).
- Der Screenshot ist von Progn zu Progn gleich und nicht größer als 8 KB, es sei denn, der Beispiel hat `"first-paint": {"max-bytes", "why"}` (24) angegeben.
- Jeder Beispiel wird statisch dargestellt, ohne unbekannte Namen und ohne Browser (21).
- Statik gegenüber dynamisch: Rahmen innerhalb von ±0,5 px, Farben, Zugänglichkeit (Rolle, Name, Zustand) und Formwert stimmen überein. Ein Komponente ohne statische Markierung bestätigt die Prüfung 21 nicht, während diese Prüfung nicht ignoriert wird (22).
- Der Greif bei der Statik liefert eine Instanz mit Versatz 0 px und keiner Frame ohne Komponente (23).
- Das deklarierte Skelett hat in jedem Beispiel die endgültige Frame-Grenze; bei der Komposition liefert der erste Frame jeder Komponente ihre endgültige Frame-Grenze (±0,5 px) mit einer Breite von 1280 und 390 px, der geschlossene Container wird wie der offene behandelt. Die Messung erfolgt in drei Phasen – HTML und Tabellen, der Code hat die Strukturierung aufgenommen, Daten wurden übermittelt – und beginnt erst, sobald die Tabellen des ersten Frames empfangen wurden; das bekannte Ausnahme wird mit Ursache und Versatz (24) dokumentiert.
- Eine nicht gestartete Komponente lädt keinen Code und fordert keine Daten; beim Öffnen oder Scrollen zu ihr kommen Code und Daten einzigmal, der Skeleton ist bis zur Datenanzeige sichtbar, ein erneutes Öffnen führt zu keiner weiteren Datenladung (33).

## Daten

- Komponente mit Port durchläuft Szenarien der Portkonfiguration und gespeicherte Antworten über den generierten Adapter (25).
- Der Datensatz kommt zum Status des Wörterbuchs bei jeder Antwort des Hosts; `populated` wird nur als Abkürzung (26) akzeptiert.
- Die angegebene Zahl wird als „~N“ ausgegeben, solange `total-exact` falsch ist (29).

## Felder, Ebenen und Datensätze

- Feld der Form: Wert in der Form, Zurücksetzen, Deaktivierung, „nur Lesen“ und Prüfung, die die Absendung blockiert. Die Detail-Unterstützung für `if` liefert weder einen Wert noch eine Ungültigkeit; Felder eines versteckten Containers senden nichts und blockieren nichts; interne Felder der Komponente werden nicht in die Formseite aufgenommen, während `valid` und `value` der Formassembly mit der üblichen Form um sie herum übereinstimmen (14).
- Schicht: Fokus hinein, Halte, Rückkehr und Notweg; Escape und Außendruck gelangen ausschließlich der oberen Schicht (15).
- Viele Einträge: Die Auswahl und der Zustand der Einträge erleben einen neuen `items`, der neu gezeichnete Eintrag behält den Fokus und die Auswahl innerhalb, während die Grenzen des Qualitätsprofils bei einem verlangsamten Prozessor (17) ausgeführt werden – siehe [Einträge: Zeilen und Knoten](/de/guide/smart-components/entries/).

## Barrierefreiheit und Sprache

- Bereichsbarkeit im Browser für jeden Beispiel: Rolle, genaues Name, Tastaturbefehle, Fokusring, Wertänderungen, axe-core (Teil 2 der Prüfung 19) – siehe [Barrierefreiheit](/de/guide/smart-components/accessibility/).
- Jeder bereitgestellte Word-Datei signiert den gesamten Interface und die Schlüssel der Regeln und enthält alle Wörter `runtime` aus dem Quelltext. Die Wörter nach der Code-Nummer werden als Bausteinrollen bezeichnet, die Codes sind in kebab-case, die Mehrzahlformen sind die Formen der Sprache mit `other` und `{n}`, und jedes Code-Element, das ein Regelkonstante ist, hat Wörter. Die Aufzeichnung eines konstanten Listen ist nicht mit Wörtern ausgestattet, sondern jedes Element hat ein Wort in `roles.<Rolle>.items` oder `roles.<Rolle>.columns` (12).

## Das Manifest mit der Implementierung abgleichen

- Eine sichtbare Variable, die im Code gelesen wird (`--sf-<Tag>-<Name>` mit einem Standardwert), ist in `css-variables` deklariert. Nebeneffekte des Codes werden angegeben, und kein Abschnitt des Manifests wurde buchstäblich von einer Komponenten zum anderen kopiert (28).
- Der aus dem alten Format übersetzte Manifest enthält nichts `unmapped`; jedes `partial` ist in der Änderungsprotokoll (27) signiert.
- Die Version folgt den Dateien (`simai.linkage` 1.0.0): Jeder Einheit wird ein Passablauf zugeordnet – Code, Version und Hash aller betreffenden Dateien sowie der Abhängigkeiten. Ein Build, in dem der Hash der Einheit geändert wurde, aber die Version nicht, wird abgelehnt; der Hash und die Abhängigkeiten werden durch einen Befehl neu berechnet, die Version wird niemals geändert. Die Prüfung erfolgt ab dem ersten Paar, das die Beschreibung der Einheiten bereitstellt (27a); siehe [Regeln für Autoren](/de/guide/smart-components/authors/).
- Name: Präfix `sf-` oder, im Fall des Partnerpakets, das Paketpräfix und niemals `sf-`; maximal drei Wörter danach; ohne `--`, `__` und `.`; ohne Wörter aus `naming-words.json`; im Register (im eigenen Liste des Pakets) vorhanden und eindeutig; das Verzeichnis heißt wie der Tag, der Manifest nennt `family`, und der Paketmanifest nennt zusätzlich `package` (30).

## Speicherung und Zusammenfassung für KI-Assistenten

- Gespeicherter Typ: Öffnen und speichern ohne Änderungen – die gleichen Bytes; nach Bearbeitung gemäß dem Szenario bei erneutem Öffnen und Speichern ergeben sich die gleichen Bytes; die Felder `x-`, `$comment` sowie die Reihenfolge der Regeln werden erhalten; ein zweimal geschriebener Schlüssel wird abgelehnt (34).
- Zusammenfassung für die AI-Ausgabe wurde aus dem Standard, Wörterbuch, Teilekatalog und korrekten Manifestbeispielen erstellt; jeder eingefügte Beispielmanifest wird mit der Struktur und dem Wortdatei nach Prüfungen 1, 4–6 und 12 überprüft, wobei der Katalog in der Zusammenfassung `parts-catalogue.json` entspricht, an dem der Prüfer die Teile (37) findet.

## Admin-Panel-Polygon

Vor der Freigabe wird der Parallelschritt der Admin-Interaktion (38) durchgeführt: die echte Admin-Interaktion, zusammengesetzt aus veröffentlichten Komponenten, mit vorab vorbereiteten Daten und einem falschen Host mit Verzögerung. Dieser wird anhand von Szenarien durchgeführt – Liste und Eintrag, Registerkarten, Suche, Filter, Seiten und Seitenbreiten, massives Handeln mit „~N“, Fenster, Menü, Übergang von PC zu Smartphone – in Netzwerken mit Geschwindigkeiten fast, fast-4G und slow-3G, bei Prozessoren ohne Verzögerung und mit Verzögerung in 4 und 6-facher Intensität, mit kaltem und warmem Cache, bei Breiten von 1440, 1024 und 390 px.

| Was hält das Gelände fest? | Grenzwert |
| :--- | :--- |
| Versatz der Seitenvorlage | nicht mehr 0,02; für eigene Rahmen von Komponenten — 0 |
| Erste Aufnahmen | Keinen weißen oder unbeschrifteten Bildschirmrahmen, kein Namensfeld anstelle des Symbols; ein Menüzustand ab dem ersten Frame |
| Anfrage nach Daten der Liste | spätestens 100 ms nach der Bereitstellung des Codes; der angegebene Port fordert bereits früher nach |
| Lader nach der Ladung | keiner Aufgabe länger 50 ms |
| List ist bereit zur Arbeit | in 2,5 Sekunden auf fast-4G mit Prozessor, der um das Vierfache verlangsamt ist, mit kaltem Cache |

**«Bereit zur Arbeit»** ist der spätere der beiden Momente:

- **Zeilen sind sichtbar:** Die Komponente wurde die Antwortzeilen des Ports gezeichnet – er wartet nun nicht mehr auf Daten (`data-sf-awaiting` entfernt), und seine erste Datenzeile ist auf dem Bildschirm sichtbar. Die Zeilen, die die Seite vor der Komponente gezeichnet hat (statische Zeilen, Tabelle vom Server), sind sichtbar, sind jedoch noch nicht bereit zum Arbeiten;
- **Erster Eingabeantwort:** Ab diesem Zeitpunkt verfügt der Hauptfluss über 500 ms ohne langen Animationsrahmen (länger als 50 ms), weshalb das erste Tastendruck oder die Taste in der Liste innerhalb eines Rahmens verarbeitet wird.

Warum so: Die statischen Zeilen erschienen auf dem Stand nach 0,7 s und hätten den Messvorgang, der mit der ersten sichtbaren Zeile begonnen wurde, abgeschlossen, während die eigenen Zeilen der Komponente nach 5,3 s eintrafen.

## Qualitätsprofil

Zahlenbegrenzungen der Prüfung 17, Fenstergrenze für große Listen (300 Einträge) und Zeitbegrenzungen der Prüfungen im CI – das ist der **Qualitätsprofil** der Standardversion, Datei `quality.json`, der zusammen mit dem Standard bereitgestellt wird. Die Prüfungen lesen die Werte aus dem Profil.

- Die in diesem Abschnitt der Dokumentation angegebenen Zahlen sind der aktuelle Profil.
- Der Profil nennt die Version des Standards, den Referenzpunkt, auf dem das Messverfahren basiert, sowie das Datum.
- Der Messwert an Standardkomponenten kann die Anzahl im neuen Profil ändern, ohne eine neue Standardversion zu erfordern; die Änderung wird in den Änderungsprotokoll aufgenommen.

## Verfügbarkeit des Komponenten

Das Vorhandensein der Quellcodes bedeutet keine Bereitschaft. Der Dokumentation jeder Komponente zeigt zwei Zeilen, die aus dem generierten Manifest der Ausgabe (`smart.manifest.json`) entnommen werden; in dem Komponentenverzeichnis werden sie nicht geschrieben: Der Lebenszyklus wird aus `catalogue.json` entnommen, während die Bereitschaft durch die Prüfungen dieser Seite bestätigt wird.

**Der Status „Bereitschaft“** gibt an, inwiefern der Komponente überprüft wurde:

| Wert | Stufe | Was man tun kann |
| :--- | :--- | :--- |
| beschrieben | `described` | Die Komponente wird gemäß ihrem Manifest angeschlossen und funktioniert, ein Prüfscript ist vorhanden, eine Produktübernahme jedoch nicht. Die Komponente kann verwendet werden, einschließlich im Arbeitsprojekt, vorausgesetzt, das Projekt hat seinen Prüfscript im Browser selbst überprüft. |
| arbeitet im Szenario der Studio-umgebung | `runnable` | Das gilt auch für den Komponenten, die im Szenario der Studie überprüft wurde; es gibt keine Produktübernahme. |
| geprüft bei der Akzeptanz | `verified` | Der Hauptfall ist beim Akzeptanztest überprüft worden. |
| angenommen in das Produkt | `accepted` | Komponente wurde in das Produkt aufgenommen und funktioniert dort. |
| `host-required` | `host-required` | Die Komponente funktioniert nur mit einer Anwendung, die über den Port verbunden ist – siehe [Daten vom Server](/de/guide/smart-components/data/#port) |

**Der „Lebenszyklus“-Eintrag** sagt, ob der Schnittstelle geändert werden kann: „Experimentell“ bedeutet, dass die Schnittstelle zwischen Ausgabeveröffentlichungen geändert werden kann, weshalb das SIMAI Framework-Projekt eine Versionsnummer erhält; „Veraltet“ bedeutet, dass die Schnittstelle bis zur vollständigen Entfernung ersetzt werden muss; „Interne“ – nicht für direkte Nutzung bestimmt – siehe [Wie das Projekt aktualisiert wird](/de/guide/connection/updating/#ein-projekt-aktualisieren).

## Prüfungen im CI

| Was | Wie |
| :--- | :--- |
| Weiterführende Kapitel | Prüfungen 7, 20–25, 33 und 36 erfolgen im CI-SIMAI Framework und ui-pro ohne Browserfenster bei der **Kandidatensammlung**, nicht bei der veröffentlichten Paarung; der Polygon (38) erfolgt vor der Ausschneidung des Paares. |
| Anfrage zum Verschmelzen | prüft die geänderten Komponenten und bei Änderungen des Kerns, des Assistenten oder der Eigenschaften alle. |
| Release | Die Paare werden nicht freigegeben, solange nicht alle Komponenten abgeschlossen sind. |
| Bekannter Fehler | Aus `baseline.json` wird der Eintrag mit Link als übersprungen angezeigt; bekannter Fehler, der abgelaufen ist, führt zu einem Absturz beim Durchlauf – die Liste veraltet nicht. |
| Warten | Prüfung wartet auf ein Ereignis, nicht auf eine feste Zeit. |
| Grenzen | Prüfung: 20 – 15 s pro Komponente, 22 – 10 s pro Beispiel, 23 – 20 s pro Komponente; Überschreitung – Abbruch |
| Bericht | JUnit XML, ein Fall für die Prüfung |
| Budget | etwa 15 Minuten für alle Komponenten, bis zu 3 Minuten pro Zusammenführungsanfrage |

Bei der Prüfungsstation werden die Aufwendungen ohne ein einziges fließendes Ergebnis innerhalb des Budgets in zwei aufeinanderfolgenden Laufzeiten übernommen.

## Verhalten bei Fehlern

Komponente wirft bei Fehlern keine Seite ab und zeigt unvollendete Aufgaben nicht als abgeschlossen an.

| Situationszenario | Was tut der Komponente? |
| :--- | :--- |
| Ungültiger Wert der Einstellung | Verwendet den Standardwert |
| Die Styles konnten nicht geladen werden. | Fährt fort mit der Darstellung, ohne die Seite zu blockieren |
| Kein Port verfügbar | Gibt direkt an, dass die Funktion nicht aktiviert ist: Zustand der Daten `unavailable` — siehe [Sieben Zustände der Daten](/de/guide/smart-components/data/#die-sieben-datenzustände)(https://simai.org/de/data-states) |
| Fehler bei der Darstellung | Schreibt den Fehler in die Konsole, setzt am Element `data-sf-error` mit der Phase (`render`) und löst das aufsteigende Basisereignis `sf-component-error` mit `detail: {phase, message, element}` aus. Die [Begrenzung des Fragments](/de/guide/layouts/building/interface-fragments/#abgrenzung-eines-fragments) zeigt an dieser Stelle den Fehlerzustand. |

Ältere Namen, die der Komponente weiterhin entnommen werden, werden in `SF.deprecations` aufgeführt: `SF.deprecations.list()` zeigt, dass diese Seite sie weiterhin verwendet, während `SF.deprecations.clear()` die Liste leert – siehe [Pseudonyme alter Namen](/de/guide/smart-components/names/#aliasse-für-frühere-namen) und [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/).

## Debug-Protokoll

Im Entwicklungsmodus (`?sf-debug` in der Adresse oder `SF_BOOT_CONFIG.debug.scope`) führt jede Busleitung ein Protokoll:

- jeder Zug: Kette von Ursachen; ausgeführte, übersprungen und unterbrochene Regeln; jeder Schritt mit seinen Lesungen; jede Antwort des Hosts; angewendete Einträge;
- Der Vorgang, der begann, während der andere wartete, und was die Konfiguration `concurrency` damit tat; Antwort `cancelled` als Handlung eines Menschen; die Daten, die der Port ohne Anfrage übermittelte, mit der Absicht des Ports; der Unterschied der Abdrücke, der beim Laden gefunden wurde;
- was die Baugruppenramme überschritt – hinein und hinaus;
- Schlüsselkarte (Hausmeister, Leser) und Zeitmaschine

Der Log wird in Form von Aussagen aus Dateien mit Wörtern gelesen und wird in JSON ausgegeben. Im Arbeitsmodus wird nichts protokolliert. Der Ablauf im Log sieht etwa so aus:

```text
Vorlauf 14 · Ursache: list.open {id: "42"}
  Regel r-open abgeschlossen
    set chosen ← id = "42"
    emit open {id: "42"}
  Angewendet: chosen = "42"; hinaus: selected = "42"
```

## Siehe auch

- [Ordner der Komponente und Manifest](/de/guide/smart-components/folder/) — `examples.json`, `probe.json`, `baseline.json`.
- [Regeln](/de/guide/smart-components/rules/) — Züge, die im Protokoll protokolliert werden.
- [Für KI](/de/guide/smart-components/ai/) – Zusammenfassung der Beschränkungen für KI.
