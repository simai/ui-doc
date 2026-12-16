---
title: "Auswahl per Suche"
description: "Sucht Personen oder Objekte anhand ihres Namens und zeigt die gewählten Einträge als entfernbare Chips. Die Website beantwortet die Suche."
---

# Auswahl per Suche

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.2]{variant=outline scheme=on-surface size=1/2}

Tippen Sie einen Namen ein, um Personen oder Objekte zu finden. Die Ergebnisse erscheinen als Zeilen mit Avatar, Name und Zusatztext. Sie können einen oder mehrere Einträge wählen und die zugehörigen Chips entfernen. Die Website übernimmt die Suche, sodass die Liste beliebig groß sein kann.

## Beispiel

Fügen Sie Gruppenmitglieder hinzu: Tippen Sie einen Buchstaben, wählen Sie eine Person und entfernen Sie einen Chip. Es lassen sich höchstens drei Personen wählen. Unter dem Beispiel sehen Sie die Ereignisse.

:::example {id="smart-components/lookup/overview" label="Beteiligte" preview=sandbox log_console=true log_open=false}
:::

Geben Sie Beschriftung und Formularnamen an. Die Suchergebnisse liefert die Website:

```html
<sf-input-lookup label="Beteiligte" name="members" multiple></sf-input-lookup>
```

## Wann das Feld passt

- **Auswahl aus einer langen Liste von Personen oder Objekten:** Mitglieder, Zuständige, Kunden oder Artikel finden Sie schneller über den Namen als durch Blättern.
- **Die Website und nicht die Seite kennt die Liste.** Die Suche stellt eine Anfrage an den Server.

## Wann ein anderes Feld passt

- **bis zu sieben bekannte Varianten** – sie sind sofort ohne Suche sichtbar: [Optionsfelder](/de/smart/forms/radio/) oder [Dropdown-Liste](/de/smart/navigation/dropdown/).
- **Freie Text, nicht die Wahl aus dem fertigen** [Textfeld](/de/smart/forms/inputs/).
- **Unabhängige Auswahl** – [Kontrollkästchen](/de/smart/forms/checkbox/).

## Häufige Aufgaben

### Hilfe an der Beschriftung

`help` • [Referenz](#attribute)

`help` setzt ein „?“ hinter die Beschriftung, das beim Anklicken weitere Informationen öffnet. Die Zeile bleibt gleich hoch. Der zugängliche Name lautet „Details: Beobachter“. `hint` erscheint immer unter dem Feld.

:::example {id="smart-components/lookup/help" label="Hilfe an der Beschriftung"}
:::

### Ein oder mehrere Werte

`multiple`, `max-items` • [Referenz](#attribute)

Ohne `multiple` wird die Auswahl sofort von Bedeutung und schließt die Liste; im Feld sind der Name des Auswählten und der Schalter für die Reinigung angezeigt.

:::example {id="smart-components/lookup/single" label="Zuständige Person"}
:::

Mit `multiple` erscheinen ausgewählte Einträge in Auswahlreihenfolge als Chips. Die Liste bleibt nach der Auswahl geöffnet, wie bei [Beispiel:](#beispiel). `max-items` begrenzt die Anzahl. Weitere Auswahlen werden abgewiesen und unter der Liste erscheint „Höchstens 3“.

### Suche auf Serverseite

`provider`, `min-length`, `max-results`, `exclude` • nach Standard `min-length="2"` • [Referenz](#attribute)

Die Website beantwortet die Suche mit `provider`. Im Beispiel antwortet sie verzögert wie ein Server. „an“ liefert mehr als fünf Treffer und zeigt „Mehr anzeigen“. „zz“ liefert keine Treffer. „fehler“ zeigt einen Fehler und „Erneut versuchen“. Bei „offline“ ist die Suche nicht verfügbar. Anna Peters wird über `exclude` ausgeschlossen, da Sie sich nicht selbst einladen können.

:::example {id="smart-components/lookup/provider" label="Serverseitige Suche" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} oder {status: 'unavailable'}
};
```

| Antwort `provider` | Was der Mensch sieht |
|:---|:---|
| `{items}` | Die Linien der gefunden; leere Liste – „Nichts gefunden“ |
| `{items, nextCursor}` | Linien und „Siehe mehr“: Die nächste Herausforderung wird `cursor` erhalten |
| `{status: 'unavailable'}` | Neutrale Zeile „Suche nicht verfügbar“ |
| Fehler | Fehler und die Schaltfläche „ Wiederholen“ |

- Während weniger `min-length` von Symboli erworben ist, zeigt die Liste, wie viel zu erwerben und fragt nichts.
- Nach der Wartezeit `debounce` (120 ms) wird `provider` aufgerufen. Der vorige Aufruf wird über `signal` abgebrochen, eine verspätete Antwort verworfen.
- `max-results` - wie viele Zeilen zu bitten pro Mal; genau so viele Zeilen bedeutet noch nicht, dass es eine Verlängerung gibt: es wird gemeldet `nextCursor`.
- `exclude` entfernt die Werte aus jeder Antwort - der Person selbst oder bereits hinzugefügt Teilnehmer; Filtert die Komponente.

Eine kurze konstante Liste kann vollständig in `options` gegeben werden: nach ihm sucht die Komponente selbst, ohne `provider`, - so sind die übrigen Beispiele auf dieser Seite eingerichtet. `options` und `exclude` werden durch Eigenschaft oder JSON in der Tochter `<script type="application/json" data-sf-settings>`, `provider` - nur durch Eigenschaft.

### Letzte Auswahlen beim Fokussieren

`suggest` • [Referenz](#attribute)

Mit `suggest` fragt das Feld beim Fokussieren mit leerer Suche sofort die Seite ab und zeigt ihre Antwort, etwa die letzten oder häufigsten Optionen. Ohne `suggest` nennt das leere Feld die Mindestanzahl an Zeichen.

Während der Suche geht, bleiben die früheren Zeilen auf dem Stand, um einen Grad blender; wenn die Antwort länger als eine Sekunde verbleibt, wird "Suche ..." mit einem Indikator unten angezeigt.

:::example {id="smart-components/lookup/suggest" label="Letzte Auswahlen beim Fokussieren" preview=sandbox log_console=true log_open=false}
:::

### Datensatz erstellen

`create` • [Referenz](#attribute)

Mit `create` steht am Ende der Liste „… erstellen“, wenn weder die Treffer noch die Auswahl dem Suchtext genau entsprechen. Die Auswahl löst `sf-input-lookup-create` mit dem Text aus. Die Anwendung erstellt den Eintrag und antwortet über `detail.respond()`. Ein neuer Eintrag wird wie ein regulärer Treffer gewählt. Ein Fehler erscheint als Meldung unter der Liste. `create="email"` bietet „Adresse … hinzufügen“ nur bei einer E-Mail-Adresse an.

Geben Sie im Beispiel „dringend“ ein und wählen Sie die Zeile zum Erstellen. Die Anwendung lehnt „d“ ab, weil es weniger als zwei Zeichen hat.

:::example {id="smart-components/lookup/create" label="Tags mit Option zum Erstellen" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} oder {error}
});
```

### Auf dem Handy

Auf einem engen Bildschirm unter dem Stufe `lg` öffnet sich die Liste mit einer Liste über der Seite: das Suchfeld oben, die Zeilen unter ihnen, „Gestellte“ schließt die Farbe. Öffnen Sie [Beispiel](#beispiel) in der Breite des Telefons - die Schaltfläche zum Prüfen des Beispielrahmens.

## Aussehen

### Ansicht

`appearance` • Standardwert: `bordered` • [Referenz](#attribute)

Der Blick passt das Feld in den Hintergrund, wie in [Textfeld](/de/smart/forms/inputs/#ansicht).

:::example {id="smart-components/lookup/appearance" label="Varianten"}
:::

### Größe

`size` • Standardwert: `1` • [Referenz](#attribute)

Nehmen Sie die gleiche Größe wie bei den anderen Formbändern: ein Feld jeder Größe der gleichen Höhe mit einem Textfeld und einem Knopf der gleichen Größe.

:::example {id="smart-components/lookup/sizes" label="Größen"}
:::

## Zustände

### Fehler

`required`, `invalid`, `error-message` • [Referenz](#attribute)

`required` lässt nicht die Form ohne Wahl abschicken, und ein Fehler unter dem Feld sagt, was zu wählen ist.

:::example {id="smart-components/lookup/state-error" label="Feld mit Fehler"}
:::

### Schreibgeschützt

`readonly` • [Referenz](#attribute)

Das ausgewählte ist sichtbar und geht mit dem Formular, aber es gibt keine Such- und Lösch-Taste.

:::example {id="smart-components/lookup/state-readonly" label="Schreibgeschützt"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

Das nicht verfügbare Feld sucht nicht, ändert sich nicht und verlässt sich nicht mit der Form.

:::example {id="smart-components/lookup/state-disabled" label="Deaktiviertes Feld"}
:::

## Steuerung per Code

### Wert und Ereignisse

`value` • [Referenz](#ereignisse)

- Ein Wert ist `{value, label}` oder `null`.
- Ein paar (`multiple`) - die Liste von `{value, label}` in der Wahl; eine leere Liste, wenn nichts ausgewählt wird.
- Das Element kann `caption` (Unterzeichnung) und `avatar` (`{src}` oder `{initials}`) haben; das gewählte Element speichert sie, so dass die Platte keine erneute Anfrage benötigt.
- Mit dem Formular verschweigen nur Werte: ein oder auf jede Aufzeichnung.

Das ist die gleiche Bedeutung wie das Referenzfeld in [Eigenschaftskarte](/de/sets/view/properties/).

| Ereignis | Auslöser |
|:---|:---|
| `input`, dann `change` | Der Wert hat sich geändert: Auswahl, Entfernung der Plaque, `Backspace` im leeren Suchfeld |
| `sf-input-lookup-create` | Die Zeile „… erstellen“ wurde gewählt. Die Antwort erfolgt über `detail.respond()`. |

`detail` enthält `{value, item, action}` mit `action` gleich `added`, `removed` oder `replaced`. Tippen allein löst kein Wertereignis aus. Setzen per Code, Zurücksetzen des Formulars und Wiederherstellen durch den Browser lösen ebenfalls keines aus. Das Protokoll unter [Beispiel:](#beispiel) zeigt die Ereignisse.

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## Barrierefreiheit

- Die Suche ist `combobox` mit `aria-expanded`, `aria-controls` und `aria-activedescendant`; die Liste ist `listbox`, die Zeilen sind `option` mit `aria-selected`.
- Die Schüsse gehen in den Zeilen, `Home` und `End` - zum ersten und letzten, `Enter` wählt, der erste `Escape` schließt die Liste, der zweite reinigt die Anfrage, `Backspace` im leeren Feld löscht die letzte Plak.
- Das Feld belegt einen Tabstopp `Tab`. `←` und `→` wechseln zwischen den Chips. `Delete` und `Backspace` entfernen den aktuellen Chip. Der Screenreader liest etwa „Anna Peters, 1 von 3. Mit Entf entfernen“.
- Die Strecke des Zustands ist die Suche, „nichts gefunden“, Fehler, Grenze – wird freundlich verkündet (`role="status"`).
- Die Rahmen, die Höhe und der Text entsprechen [Textfeld](/de/smart/forms/inputs/) der gleichen Größe.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Grade der Größe des Feldes, wie in sf-input (1/3, 1/2, 1, 2, 3): Rahmen, Abstiege und Text einer Größe; Platten stehen auf der Zeile des Feldes, Bilder in den Zeilen sind um eine Stufe kleiner. |
| `width` | Zeichenfolge | leer | Leerzeichen, `short`, `medium`, `long` | Passt die Feldbreite an den erwarteten Wert an. `short` entspricht 20 Zeichen auf der Breitenskala (`--sf-field--width-short`; Datum, Zahl, Code), `medium` entspricht 28 Zeichen (Name, Telefon), `long` 44 Zeichen (Pfad, E-Mail, Adresse). Das Feld überschreitet weder diese noch die Containerbreite. Die Zeichenbreite folgt Schriftgröße, Dichte und Bildschirmtyp: bei Schriftgröße 16 sind es 160 / 224 / 352 px, in kompakter Dichte und auf dem Smartphone 140 / 196 / 308 px. Leer (Standard) bedeutet die volle Containerbreite. |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled` | Feldtyp: Block mit Rahmen oder mit Füllung sind die gleichen zwei Arten wie sf-input. |
| `label` | Zeichenfolge | leer | — | Sichtbare Beschriftung für Suchfeld und Liste. Ohne sie liefert aria-label des Elements den Namen. |
| `placeholder` | Zeichenfolge | leer | — | Es wird im Suchfeld angezeigt, während es leer ist. |
| `hint` | Zeichenfolge | leer | — | Die Zeile unter dem Feld; sie beschreibt das Suchfeld. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext (C153 (8)), eine Textstufe kleiner als der Wert. Die Höhe der Beschriftungszeile bleibt gleich. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“). Ohne Angabe erscheint kein Symbol. |
| `name` | Zeichenfolge | leer | — | Name in Form: Ein einzelner Eintrag mit ausgewähltem Wert oder ein Eintrag auf jeden bei multiplem. Nur Werte werden gesendet, Beschriftungen nie. |
| `multiple` | Ja/Nein | nein | — | Einige Werte - die Plakate in der Auswahl; nach der Auswahl bleibt die Liste offen. Ohne sie wird die Wahl eine Werte und schließt die Liste. |
| `chips` | Zeichenfolge | `wrap` | `wrap`, `row` | Nur für die Mehrwahl: `wrap` zeigt alle Fichern in so vielen Zeilen wie nötig (Form); `row` hält eine Linie und Fichern „+N“ für die anderen (Filter, Tabellen, Karten; C58). Drücken Sie auf „+N“ oder Fokus im Feld enthüllt alle Fichern; Entfernen Sie das Feld verringert sie. |
| `max-items` | Zahl | `0` | — | Nur bei `multiple`: wie viele Optionen können die größte gewählt werden. |
| `min-length` | Zahl | `2` | — | Die geringste Anzahl von Zeichen, mit denen der Provider gefragt wird; weniger - die Liste zeigt eine Hinweise und fragt nichts. |
| `suggest` | Ja/Nein | nein | — | Die Anwendung beantwortet leere Suchanfragen. Beim Fokussieren des leeren Felds erhält provider sofort '' und zeigt etwa kürzlich gewählte oder häufige Einträge. min-length 0 bewirkt dasselbe. Ohne diese Optionen zeigt das leere Feld bei Suche mit provider die Mindestlänge an. |
| `max-results` | Zahl | `20` | — | An provider übergebene Höchstzahl und maximale Anzahl an Zeilen pro Antwort. |
| `debounce` | Zahl | `120` | — | Wie viele Milli Sekunden dauert das Feld nach dem letzten Tastendruck, bevor man den Lieferanten fragt? |
| `maxlength` | Zahl | `0` | — | Wie viele Symbole das Suchfeld am meisten empfängt; 0 - ohne Einschränkung. |
| `create` | Zeichenfolge | leer | — | Bietet das Erstellen eines Eintrags aus der Eingabe an. Ein Attribut ohne Wert oder mit „item“ ergänzt die Zeile „… erstellen“, sofern keine Option und kein gewählter Eintrag der Suche genau entspricht. „email“ bietet „Adresse … hinzufügen“ nur bei E-Mail-Adressen an. Die Auswahl sendet sf-input-lookup-create mit dem Text. Die Anwendung antwortet per detail.respond() mit einem neuen Eintrag, der wie eine reguläre Option ausgewählt wird, oder mit einem Fehler, den das Feld als Meldung anzeigt. Ohne Attribut oder mit „false“ entfällt die Zeile. |
| `required` | Ja/Nein | nein | — | Das Formular wird nicht verschickt, bis nichts ausgewählt wurde (value-missing). |
| `disabled` | Ja/Nein | nein | — | Es sucht, ändert sich nicht, bekommt keinen Fokus und geht nicht mit dem Formular aus; das gleiche gilt für ein abgeschaltetes Feld. |
| `readonly` | Ja/Nein | nein | — | Das ausgewählte wird angezeigt und verschickt, aber es ändert sich nicht: Es gibt keine Suche- und Löschknopfen. |
| `invalid` | Ja/Nein | nein | — | Seitelösung: Fehlerarten und aria-invalid, unter dem Feld - error-message. |
| `error-message` | Zeichenfolge | leer | — | Es wird statt des Hinweises angezeigt, während das Feld mit dem Fehler ist. |
| `aria-label` | Zeichenfolge | leer | — | Der Name eines bereichs ohne sichtbare Beschriftung, der das suchtfeld und die liste bezeichnet. |
| `options` | Liste | `[]` | — | Kurzliste ganz, `[{value, label, caption?, avatar?, icon?}]`: die Suche geht durch sie, der Provider wird nicht angerufen. Ein Eigentum oder JSON in der Seite (data-sf-settings) eingestellt. |
| `exclude` | Liste | `[]` | — | Werte, die weder in Antworten noch in `options`§ angezeigt werden, z.B. der Mensch selbst oder aktuelle Teilnehmer. |
| `provider` | Objekt | `null` | — | Suche per asynchroner Funktion (query, {cursor, limit, signal}). Rückgabe: {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} oder {status: 'unavailable'}. notice ist ein Anwendungshinweis unter den Zeilen, etwa „Die ersten 20 Treffer werden angezeigt. Grenzen Sie die Suche ein.“ Eine ausgelöste Ausnahme oder abgelehnte Promise ergibt den Fehlerzustand. signal bricht den vorigen Aufruf ab. Eine verspätete Antwort wird verworfen. Nur als Eigenschaft verfügbar. Liefert die Anwendung match-Bereiche, markiert das Feld die Treffer in Name und Beschriftung mit mittlerer Schriftstärke. Optionen aus options markiert das Feld selbst. |
| `value` | Objekt | `null` | — | Ein Wert: {value, label} oder null. Ein paar: die Liste {value, label} in der Auswahlfolge, [], wenn nichts ausgewählt wurde. Das gewählte Element speichert die Beschriftung und den Avatar. Der Wert aus dem Code (oder das Value-Attribut als JSON; ein einzelner Wert wird in options gesucht) sendet keine Ereignisse. |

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
| `search(query: string)` | Ja/Nein | Sie setzt die Anfrage in das Suchfeld und sucht sie wie beim Satz, sofort (ohne Pause) und öffnet die Liste. Sie stellt falsches zurück, solange das Feld ausgeschaltet oder nur zum Lesen ist. |
| `retry()` | Ja/Nein | Wiederholen Sie den letzten Herausforderung Provider mit dem gleichen Anfrage und Kurs wie die "Erneut" -Taste. Ersetzt falsch, wenn Sie nichts wiederholen. |
| `close()` | Ja/Nein | Schließt die Liste und unterbrecht die laufende Suche; die Anfrage bleibt. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `input` | `{ value: object, item: object, action: string }` | Der Wert hat sich geändert: Auswahl, Entfernung des Schatzes, Backspace im leeren Suchenfeld. Vor change wird mit demselben Detail gesendet; das eigene Suchfeld wird nicht ausgeschaltet. |
| `change` | `{ value: object, item: object, action: string }` | Die Bedeutung wird von einem Person verändert, einmal auf Auswahl oder Entfernung, wie select: detail.value - eine neue Bedeutung, detail.item - ein ausgewähltes oder entfertigtes Element, detail.action - added, removed oder replaced. Bedeutung aus dem Code, Formularabzug und Wiederherstellung von Ereignissen werden nicht gesendet. Die Created: True steht neben Action. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | Nach Auswahl der Zeile zum Erstellen enthält detail.text die Eingabe ohne führende oder nachfolgende Leerzeichen, detail.kind den Wert item oder email. Antworten Sie sofort oder später über detail.respond(answer), mit dem Wert oder einer Promise. Bei {value, label, caption?, avatar?, icon?} wählt das Feld den neuen Eintrag und sendet input und change mit action added oder replaced und created true. Bei {error: message}, Error oder einer Fehlermeldung zeigt es die Meldung an. Fehlt die Meldung, erscheint „Erstellen fehlgeschlagen“. Solange die Antwort aussteht, wird der Vorgang nicht erneut ausgelöst. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-lookup>`, Vertrag `smart.input-lookup` Version `1.19.2` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Es wird als Feld mit einer Liste gelesen; ein Signatur oder `aria-label` erforderlich; von der Tastatur: Text-Set sucht, `↓` öffnet die Liste und geht unten, `↑` - oben, `Home` und `End` - zum Anfang und Ende der offenen Liste; `Enter` wählt eine Zeile und im Feld mit einem Wert noch schließt die Liste; `Esc` schließt die Liste, `Esc` reinigt die Anfrage; `Backspace` im leeren Suchfeld entfernt die letzte Platte; `Tab` geht durch die Knoten zur Entfernung der Schlüssel und geht aus dem Feld. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-lookup` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-lookup` |

## Siehe auch

- [Dropdown-Liste](/de/smart/navigation/dropdown/) - eine kurze ständige Liste ohne Suche.
- [Textfeld](/de/smart/forms/inputs/) - ein Eingabefeld gleicher Größe und Art.
