---
title: "Regeln"
description: "Regeln einer Komposition beschreiben Auslöser, Bedingungen und Aktionen. Hier finden Sie die zulässigen Schritte, die Verarbeitung von Host-Antworten, Parallelität und den Schutz vor Endlosschleifen."
---

# Regeln

Die Logik einer Komposition besteht aus einer **geordneten Liste von Regeln**. Jede Regel bestimmt, welches Ereignis sie auslöst, unter welcher Bedingung sie gilt und welche Schritte nacheinander ausgeführt werden. Das Studio zeigt dies als „Wenn → Nur wenn → Ausführen“. Bindungen halten Zustände synchron. Regeln reagieren auf einzelne Ereignisse.

## Regelgerät

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| Feld | Wort in der Studio | Was bedeutet das? |
| :--- | :--- | :--- |
| `id` | — | Code der Regel, erforderlich und eindeutig im Manifest: darauf basieren der Protokoll, die Vermeidung von Schleifen und der Speicher in der Studio. |
| `on` | Wenn | Anlass – das Ereignis, das eine Regel detektiert |
| `if` | Nur wenn | Bedingung; falls nicht erfüllt, wird die Regel vollständig übersprungen |
| `steps` | Machen Sie | Schritte in der Reihenfolge |
| `otherwise` | Andernfalls | Schritte im Falle, dass der Host die Antwort `conflict`, `refused` oder `unavailable` gibt |
| `concurrency`, `timeout`, `retry` | — | Die Startvorgänge werden überschrieben, die Wartezeit und die Wiederholungsdauer – siehe unten |

## Gründe

| Eintrag `on` | Wenn ein Ereignis auslöst |
| :--- | :--- |
| `<Rolle>.<Ereignis>` | Ereignis eines Teilchens: `list.open`, `trash.press` |
| `outside.<Aktion>` | Die Zusammenstellung wurde angewiesen, die Aktion durchzuführen. |
| `outside.<Konfiguration>` | Die Build-Einstellung wurde geändert. |
| `data.<Schlüssel>` | Der Schlüssel wurde geändert – jeder Schlüssel außer dem, der vom Inhaber `parent` ist: Änderungen davon werden von `outside.<Konfiguration>` wahrgenommen. |

`outside.<Konfiguration>` und `data.<Schlüssel>` tragen `{value, previous}`, und `{"from": "value"}` liest den neuen Wert.

**Liste der Gründe.** `on` kann eine Liste sein: `"on": ["list.apply", "pagination.apply"]`. Die Regel wird auf jedes Ereignis wie gewöhnlich in der Reihenfolge der Regeln ausgeführt. Das Lesen von `from` berücksichtigt nur die Felder, die jeder Grund enthält, und einen bestimmten Typ, während `{"entry": …}` nur dann gilt, wenn jeder Grund von der Rolle auf jede Eintragung stammt; beide Bedingungen wird in der Prüfung 5 überprüft. Jeder Grund wird in der Liste nur einmal geschrieben. So wird ein Bestätigungsvermerk, der für zwei Ereignisse erforderlich ist, durch eine einzige Regel beschrieben, und diese muss an einem einzigen Ort korrigiert werden.

## Schritte

| Schritt | Was tut? |
| :--- | :--- |
| `{"do": "<Rolle>.<Aktion>", "with": {…}}` | fordert den Teil auf, eine Aktion durchzuführen |
| `{"set": "<Schlüssel>", "to": Lesen}` | Schreibt den Schlüssel, den die Regeln besitzen. |
| `{"add": "<Schlüssel>", "by": Lesen}` | fügt einer numerischen Schlüsselwert zu |
| `{"reset": "<Schlüssel>"}` | gibt den Schlüssel zum Anfangswert zurück |
| `{"emit": "<Ereignis>", "with": {…}}` | sendet ein Build-ereignis nach außen |
| `{"check": Voraussetzung}` | Fährt weiter, vorausgesetzt, dass die Bedingung erfüllt ist; sonst beendet es die Regel. |
| `{"refuse": {"reason": …}}` | ablehnt die abzugehende Bitte, die das Regelverhalten wahrnimmt; eine solche Regel wird sofort ausgeführt und wartet nicht |
| `{"ask": "<Rolle>.open", "with": {…}, "answer": "<Schlüssel>"}` | öffnet das Fenster und wartet auf die Antwort des Menschen `{accepted, reason, value}`, der in der Schlüssel schreibt |
| `{"append": "<Schlüssel-Liste>", "item": Lesen}` | fügt einen Eintrag am Ende der Liste hinzu, die von den Regeln besitzt; dem Eintrag gehört `id` |
| `{"remove": "<Schlüssel-Liste>", "id": Lesen}` | entfernt aus dieser Liste den Eintrag mit diesem Code |

**Welche Aufzeichnung wird vom Schritt verlangt?** Wenn `do` oder `ask` eine Rolle angibt, die auf jede Aufzeichnung wiederholt wird, wendet der Schritt sich der Aufzeichnung zu, deren Detail das Ereignis ausgelöst hat: Nur das Ereignis des Details dieser Rolle gibt an, um welche Aufzeichnung es sich handelt. Eine Regel, die eine Aufzeichnung benötigt, hört auf diese Rolle; bei jedem anderen Anlass gibt es keine Aufzeichnung, die Regel wird abgebrochen, und der Protokoll gibt eine Manifest-Fehlermeldung.

**Schrittabbrüche.** Ein Schritt, der eine Aktion bezeichnet, die in der Detaildefinition nicht deklariert ist, weist `refused` mit der Ursache `no-action` auf und protokolliert einen Fehler. Darauf folgen drei Abbrüche `unavailable`: `part-refused` – die Rolle des Details wurde abgelehnt, `not-present` – die Rolle ist nicht vorhanden, `port-not-connected` – der Port des Details wurde nicht angeschlossen.

**Schritt startet die Detail.** Ein Schritt, der auf eine noch nicht gestartete Detailreferenz zugreift, startet zuerst das Detail und fordert dann nach. Der erste Wert des Details ohne angegebenes Standardwert wird im Schlüssel als `null` angegeben und nicht als leere Zeichenkette.

**Schritte – geschlossene Liste.** Ein Schritt aus der Tabelle wird nicht übergesprungen, wenn die Prüfung 5 nicht erfüllt ist. Ein neuer Schritt tritt nur mit einer neuen Version des Standards und nur dann auf, wenn der Standort gezeigt hat, dass er nicht als Teil, abgeleiteter Schlüssel oder durch Lesen durchgeführt werden kann. Alles andere – Zyklus, Berechnung, Aufruf eines Dienstes – ist Code der Detailkomponente in `behaviour.js`, bis zu dem Regel aus dem Aktion abgeleitet wird.

## Wann der Zweig „otherwise“ ausgeführt wird

Der Weg `otherwise` wird ausgeführt, sobald der Schritt, der wartet, `conflict`, `refused` oder `unavailable` erhält. Die Regel, die auf `if` vernachlässigt wurde, sowie die Regel, die durch einen fehlgeschlagenen `check` beendet wurde, führt danach keine weiteren Aktionen mehr aus. Der Schritt `ask` reagiert `applied`, unabhängig davon, was der Mensch wählt; danach liest die Regel weiter `answer.accepted`.

## Welche Werte „otherwise“ lesen kann

`from` und in `otherwise` liest es das Ereignis, das das Regelverhalten hört, und nicht die Antwort des Hosts. Der Ausgang, auf dem das Regelverhalten endete, wird durch Lesen von `{"outcome": …}` gelesen:

| Lesen | Funktion |
| :--- | :--- |
| `{"outcome": "answer"}` | Antwort des wartenden Schritts: `conflict`, `refused` oder `unavailable` |
| `{"outcome": "reason"}` | Host-Code; `timeout` nach Ablauf von `timeout`, `busy` nach `drop`; `""`, falls der Host-Code nicht bereitgestellt hat |
| `{"outcome": "message"}` | Host-Aussage; `""`, falls sie nicht vorhanden ist |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- Außerhalb von `otherwise` gibt es keinen Ausgang, und ein solches Lesen wird die Prüfung 5 nicht durchlaufen.
- Schritt, der auf `cancelled` antwortet, startet den Zweig „sonst nicht“, daher liest `cancelled` ihn niemals. Die Regel, die eine Abbruchbedingung benötigt, hört auf das Faktenspezifikation `cancelled`.
- Ohne diese Lektüre lesen die Hosts `reason` und `message` über `from` aus dem Ereignis `trash.press`, das nichts enthält.

## Woher ein gelesener Wert stammt

| Lesen | Aus welchem Punkt? |
| :--- | :--- |
| `{"from": "<Feld>"}` | das Feld, das das Ereignis gebracht hat |
| `{"key": "<Schlüssel>"}` | Sammel-Schlüssel; Pfad über den Punkt liest das Feld des Schlüssels-Objekts: `answer.accepted` |
| `{"value": …}` | konstante Wert seines Typs |
| `{"entry": "<Feld>"}` | Feld der Aufzeichnung, deren Detail das Ereignis ausgelöst hat (Rolle pro Aufzeichnung) |
| `{"new": "id"}` | Neuer Code für eine neue Aufnahme: eindeutig auf der Seite, kein Zähler; sobald er gespeichert wurde, ändert er sich nicht. |
| `{"object": {"<Feld>": Lesen, …}}` | Objekt aus Lesungen: für den Inhalt der Bitte, der Absendung oder des abgeleiteten Schlüssels |
| `{"sum": [Lesen, …]}`, `{"difference": [Lesen, Lesen]}`, `{"product": [Lesen, …]}` | Summe, Differenz, Produkt; unbestimmtes oder `null` ergibt `null` |
| `{"count": Lesen}` | Anzahl der Einträge in der Liste |
| `{"choose": Voraussetzung, "then": Lesen, "else": Lesen}` | eines der beiden Interpretationen gemäß der Voraussetzung |
| `{"outcome": "<Feld>"}` | Ausgang des wartenden Schritts, auf dem Regel endete: `answer`, `reason` oder `message`; nur in `otherwise` |

Die Bedingung kann an jeder Stelle auftreten, wo „Ja“ oder „Nein“ gelesen wird.

## Bedingungen

Die Bedingung wird formuliert als `{"left": Lesen, "op": Operation, "right": Lesen}`.

| Operation | Es bedeutet | Ein `right` benötigt sich |
| :--- | :--- | :--- |
| `eq`, `ne` | gleich, ungleich | ja |
| `gt`, `lt` | mehr, weniger | ja |
| `has` | enthält | ja |
| `filled`, `empty` | ausgefüllt, leer | nein |
| `yes`, `no` | Ja, nein | nein |

`{"all": [Voraussetzung, …]}` ist erfüllt, wenn alle Bedingungen zutreffen. Für `{"any": [Voraussetzung, …]}` genügt eine erfüllte Bedingung. `if` überspringt die gesamte Regel. `check` beendet sie während der Ausführung.

Lesungen und Bedingungen – ebenso abgeschlossene Listen wie Schritte: keine Ausdrücke, keine Zeichenkette-Konkatenation (Wörter werden aus Wortdateien entnommen), keine Funktionen.

## Codes als Ausgaben von Regeln

Das, was die Detail-Instanz aus dem Regelverhalten hervorbringt – ein bestätigtes Handlung, eine Zahl, einen Fehlergrund – wird durch das Regelverhalten über ein Code- und eine Zahl-Identifikator übermittelt: `{"code": {"from": "reason"}, "count": {"key": "total"}}`. Das Wort der Detail-Instanz wird aus der Datei der eigenen Wortliste der Build-Instanz abgerufen und im Pluralform ausgewählt entsprechend der Zahl – siehe [Wörter nach Regelcode](/de/guide/smart-components/language/#text-zu-einem-code-aus-einer-regel). Der Code ist ein technisches Name im kebab-case-Format: `delete-failed`, `count-changed`. Ein konstanter Wert im Regelverhalten mit Wörtern für Menschen – ein Prüfmerkmal. Das Wort der Build-Instanz ist wichtiger als `message` Host: die Host-Phrase wird nur dann ausgesprochen, wenn dem Code kein Wort zugeordnet ist.

## Wie Regeln ausgeführt werden

1. **Ablauf** – ein Ereignis und alle Regeln, die es wahrnehmen, in der Reihenfolge der Liste. Die Schritte der Regeln erfolgen nacheinander.
2. Die Aufzeichnungen sammeln sich. Die Aufzeichnungen der Schlüssel werden im Laufe der Anwendung zusammen im Ende des Schritts angewendet, danach tragen die Verbindungen den neuen Werten Teilen und außerhalb über `values`. Der Schritt liest die nicht gespeicherten Aufzeichnungen seines Schritts vor den bereits angewendeten.
   - **Der Schritt, der wartet, wendet zunächst seine eigenen Zugaufzeichnungen an, die vor ihm erstellt wurden, und führt sofort die entsprechenden Verbindungen aus. Die übrigen werden am Ende des Zugs ausgeführt. So erscheint die Schaltfläche „Stop“ während des Wartens auf eine Antwort, nicht danach.**
   - **`add` fügt im Moment der Anwendung** hinzu, nicht beim Moment, als der Schritt ausgeführt wurde: zwei Ausführungen eines Regels mit `parallel` verlieren die Addition nicht gegenseitig, sondern innerhalb des Schritts `add` wird darauf abgestellt, dass der Schritt bereits eingetragen wurde.
3. **Warten.** Der Schritt, der an den Host (Quelle, Speicher) gerichtet ist, wartet auf eine Antwort: `applied`, `conflict`, `refused` oder `unavailable`.
   - Das Regel gilt nur bei `applied`.
   - `conflict`, `refused` oder `unavailable` beendet die Schritte der Regel, startet die `otherwise` und wird im Protokoll zusammen mit `message` des Hosts aufgenommen.
   - `cancelled` — der Mensch hat den Start beendet, er wurde durch einen neueren Start ersetzt oder die Instanzbereich ist beendet — die Schritte werden ohne `otherwise` beendet. Der Protokoll protokolliert den Vorgang, nicht einen Fehler.
   - Die Aktion, die den Datenstrom initialisiert, ist verantwortlich dafür, wann der Datenstrom begonnen hat, nicht jedoch, wann er beendet ist.
   - eigenes Ereignis-Faktum des Quellens (`saved`, `deleted`) – neuer Zug.
4. **Pessimistisch standardmäßig.** Die Daten werden nach `applied` geändert.
   - Die Regel, die ohne angewandte Aufzeichnung endete, hat das Ergebnis, auf das sie endete, und nicht `applied`.
5. **Schleifen.** Die Regel wird nicht zweimal aufgrund derselben Ursache ausgelöst: Jeder Schritt enthält eine Kette von Regeln, die zu ihm geführt haben. Die Kette wird nach einer Tiefe von 32 abgebrochen, und der Abbruch wird im Protokoll als Fehler dokumentiert, nicht als Stille. Jeder Schritt `emit`, der ein Ereignis aus der Baugruppe hervorbringt, fügt der Kette ein weiteres Glied hinzu, weshalb das Ereignis maximal 32 Frames durchläuft, und der Abbruch bezeichnet den tiefsten Instanz. Ein gleiches Wert wird nicht erneut geschrieben. Der Zyklus der Verbindungen zwischen den Ebenen verhindert das Aufbauen.
6. **Asynchrone Antwort enthält ihre Ursache.** Die Antwort des Quellknotens beginnt ihren Zug mit der Kette des Zug, der gefragt hatte; daher funktioniert die Pfadvermeidung auch über die Wartezeit. Die Daten, die der Port selbst ohne Anfrage übermittelt, beginnen ihren Zug mit einer leeren Kette.

:::diagram {engine=mermaid title="Ein Host-Aufruf wartet auf die Antwort: Bei applied läuft die Regel weiter, bei einer Ablehnung folgt otherwise. Bei Abbruch endet die Regel."}
sequenceDiagram
    participant trash as Schaltfläche „Löschen“
    participant asm as Komposition
    participant src as Datenquelle
    participant host as Host
    trash->>asm: Ereignis trash.press
    asm->>src: do source.delete
    src->>host: Anfrage
    host-->>src: Antwort
    alt applied
        src-->>asm: applied
        asm->>asm: nächste Schritte
    else conflict, refused oder unavailable
        src-->>asm: Ablehnung mit Begründung
        asm->>asm: otherwise-Zweig und Protokolleintrag
    else cancelled
        src-->>asm: abgebrochen
        asm->>asm: Schritte beendet, otherwise wird übersprungen
    end
:::

## Gleichzeitige Ausführungen

Während eine Ausführung auf eine Antwort wartet, können neue Ereignisse weitere Ausführungen auslösen. Eine zweite Nachricht kann also bereits versendet werden, während die erste noch unterwegs ist. Sowohl Regeln als auch Aktionen eines Bausteins legen fest, wie überlappende Aufrufe behandelt werden. Die Einstellung verwendet in beiden Fällen dieselben Felder:

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | Neuer Start, der alte wartet noch. |
| :--- | :--- |
| `parallel` (Standardmäßig) | Gehen auch die { |
| `queue` | wartet darauf, bis der alte Gesetz endet; die Startvorgänge halten die Reihenfolge. |
| `drop` | abgelehnt; die angeforderte Maßnahme wird mit der Ursache `busy` abgelehnt |
| `latest` | ersetzt den alte: sein Schritt, der wartet, antwortet `cancelled`, und sein Antrag wird abgebrochen |

- **`latest` eignet sich nicht für Änderungen.** Der Host kann eine Änderung bereits ausgeführt haben, wenn der Aufruf abgebrochen wird. Für Regeln mit einem wartenden Änderungsschritt (`save`, `delete`, `submit` oder andere Änderungsverben aus dem Wortschatz) und für ändernde Aktionen sind `parallel`, `queue` oder `drop` zulässig. Prüfung 5 weist `latest` in diesen Fällen zurück.
- **Änderungen tragen ihre Identität mit sich:** `revision` Eintrag und `client-key`. Der Schlüssel bestimmt die Quelle, nicht die Regel; eine Wiederholung mit dem gleichen Schlüssel ergibt die gleiche Änderung.
- **`timeout`** ms: der Schritt, der länger wartet, antwortet mit `unavailable` aufgrund der Ursache `timeout` und wird abgebrochen.
- **`retry`** — `{"times": n, "delay": ms}`: Lesen wird bei `unavailable` wiederholt; Änderungen erfolgen nur, wenn sie `client-key` enthalten, und basieren auf der ursprünglichen Version. `refused` und `conflict` wiederholen sich niemals.
- Jeder Anfrage, Fluss und Warteschlange ist der Instanzbereich zugeordnet, weshalb `latest`, `timeout` sowie die Instanzlöschung sie gleichermassen unterbricht.
- Der Journal protokolliert jeden Schritt, der begonnen hat, während er auf einen anderen Schritt derselben Schnittstelle wartete, und das, was die Konfiguration damit getan hat.

Die Quelle verwendet nur den neuesten Antwortwert – das ist `latest` bei ihren Lesungen.

## Ein Ereignis wartet auf die Ausführung

Ein Ereignis mit `"waits": true` verwendet denselben Wartevertrag aus der Sicht des Bausteins. Der Baustein sendet das Ereignis, setzt für die betroffenen Felder des Datensatzes `write: pending` und wartet auf das Ergebnis seiner Aktion `settle {id, answer, record}`. Lautet die Antwort anders als `applied`, zeigt er die vom Host gespeicherte Fassung an und setzt `write: failed`. So funktioniert das Bearbeiten in einer Tabellenzelle (siehe [Datensätze: Zeilen und Knoten](/de/guide/smart-components/entries/)). Auch eine Antwort auf `ask` kann auf diese Weise abgewartet werden, ohne die Kette der auslösenden Ereignisse zu unterbrechen.

## Optimistische Schlüssel und mehrere gleichzeitige Änderungen

- Der Schlüssel kann `"optimistic": true` sein: Die Änderung ist sofort sichtbar, der Screenshot wird gespeichert, und bei Abweichung des Hosts wird der Screenshot wiederhergestellt und die Aufnahme `write: failed` markiert.
- Einige Änderungen, die gemeinsam durchgeführt werden müssen, – das ist **eine** Synchronisation am Host, weshalb sie atomar ist. Der Interface klammert mehrere Anfragen nicht in eine Transaktion zusammen.

## Kommentierte Beispiele

**Eintritt öffnen und dem Elternteil mitteilen.**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

Sobald die Liste `open {id}` meldet, schreibt die Regel den Code in `chosen` und sendet ein eigenes Bauevent `open` mit dem gleichen Code nach außen. Der Wert `selected` des Baus, der an `chosen` gebunden ist, wird am Ende des Zuges aktualisiert.

**Nach Bestätigung löschen.**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

Ist nichts ausgewählt, überspringt die Laufzeit die Regel. Andernfalls öffnet sie den Bestätigungsdialog. Bleibt die Bestätigung aus, beendet `check` die Regel ohne Sonst-Zweig. Antwortet der Host mit `conflict`, `refused` oder `unavailable`, entfällt `reset`. Der Sonst-Zweig zeigt eine Benachrichtigung mit dem lokalisierten Text zum Ursachencode des Hosts. Erneute Klicks während des Löschens werden ignoriert.

**Das Fenster mit nicht gespeicherter Information nicht schließen lassen.**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

Die Leiste sendet die abgelehnte Bitte `close`; die Regel mit `refuse` wird sofort ausgeführt, und die Aktion der Leiste antwortet mit `refused`.

**Kontakt hinzufügen und entfernen in der Form.**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

Die erste Regel fügt einen leeren Kontakt mit neuem Code hinzu, und die Rolle `contact` mit `each` setzt sofort für ihn eine Zeile. Die zweite Regel hört `detach` von jeder Zeile und entfernt die Eintrag, dessen Zeile ihn gesendet hat.

**Aktualisierung nach außenstehender Anfrage und Berechnung der Aktualisierungen.**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

Zur ersten Seite wechseln, bei einem neuen Anfrage.

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

Neuer Anfrage wird die Seite nicht verschoben: Regel bringt sie auf die erste Seite.

## Regeln in Studio

In der Studio ist eine Regel eine Paar von Punkten und ein Draht: ein Punkt der Ausgabe an einem Teil, dessen Ereignis es wahrnimmt, und ein Punkt der Eingabe an einem Teil, den sein erster Schritt anspricht. Änderungen an einer Regel beeinflussen nie eine andere. Punkte und Leitungen sind lediglich ein Mittel, eine Regel grafisch darzustellen: der Liste wird ein Bestandteil, und die Reihenfolge der Regeln zu einem Ereignis ist die Reihenfolge der Liste.

## Siehe auch

- [Builds](/de/guide/smart-components/assemblies/) — Schlüssel, abgeleitete Schlüssel, Rollen und Verbindungen, die Regeln lesen und schreiben.
- [Daten vom Server](/de/guide/smart-components/data/) – Antworten des Hosts und Lebenszyklus des Datenstroms.
- [Fenster und Panels](/de/guide/smart-components/layers/) – Schritt `ask` und die Antwort des Menschen.
- [Prüfungen](/de/guide/smart-components/quality/) — Protokoll der Debug-Ausgabe, in dem die Abläufe sichtbar sind.
