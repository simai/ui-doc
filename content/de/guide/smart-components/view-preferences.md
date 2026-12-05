---
title: "Persönliche Ansicht"
description: "Wie Komponenten Einstellungen wie Spaltenbreite, Reihenfolge, Sortierung und Seitengröße im Browser oder auf dem Server speichern."
---

# Persönliche Ansicht

Änderungen an der **Darstellung** eines Elements werden einheitlich gespeichert. Dazu gehören Reihenfolge, Breite, Sichtbarkeit und Fixierung der Spalten ebenso wie Sortierung, Seitengröße und Panelbreite. Das SIMAI Framework verwendet dafür `SF.Preferences`. Ohne Server bleiben die Einstellungen im Browser. Auf einer Website mit persönlichen Einstellungen (Larena) werden sie zusätzlich im Benutzerkonto auf dem Server gespeichert. Sie gelten bereits bei der ersten Darstellung der Datenspalten.

## Was zur Ansicht gehört

- **Typ** – Layout, Reihenfolge, Größen, Sichtbarkeit, Sortierung, Dichte, Zusammenfassung. Es wird von `SF.Preferences` gespeichert.
- **Nicht sichtbar** – Daten und Filter mit Werten. Ein gespeicherter Filter-Set ist ein benanntes Darstellung, das geteilt wird; es wird separat gespeichert.

## Schlüssel und Wert

Der Typ wird unter dem Schlüssel `<Komponente>/<Einzelinstanz>`: `sf-table/cms.solutions`, `sf-resizer/menu` gespeichert. Der Instanzname ist das konstante Namen, das angezeigt wird (Sammlung, Menü); dem Komponenten wird ein Attribut übergeben, beispielsweise `preferences-key` bei der Tabelle oder `storage-key` bei [Breitenänderung](/de/smart/overlays/resizer/). Ohne Schlüssel wird nichts gespeichert: die Tabelle-Beispiel in der Dokumentation bleibt leer.

Wert – ein normaler JSON-Objekt, das vom Komponenten-Modul besitzt; es liest nur bekannte Felder und überschreibt nicht den Wert einer neueren Version, die es nicht versteht. Der Schlüssel, die Versionsnummer des Formats und die Felder des Werts werden im Manifest deklariert (`persistence.view_preference`, siehe [Komponentenverzeichnis und Manifest](/de/guide/smart-components/folder/)); sie werden in [Wertfelder](#bestandteile-des-werts) aufgeführt. Der Wert der Tabelle unter `sf-table/<Einzelinstanz>` entsteht aus den Feldern, die die Tabelle und die Datenvorlage liefern. Im Build speichert der Benutzer die Schlüssel mit dem Flag `"persist": "local"` – siehe [Historie und Speicherung](/de/guide/smart-components/assemblies/#verlauf-und-speicherung).

## Bestandteile des Werts

Der Abschnitt wird aus den Manifesten der Version `ui-22467e65a6a9` und Paketen zusammengesetzt und wird gemeinsam mit ihnen aktualisiert. Die Felder deklarieren `persistence.view_preference`.

### `<sf-resizer>`

Schlüssel `sf-resizer/<storage-key>`; Formatversion — `v: 1`. In der Spalte „Für die erste Darstellung“ bedeutet „Ja“, dass der Server das Feld in den Block `data-sf-preferences` der Seite legen kann.

| Feld | Typ | Schreibt | Zur ersten Darstellung | Was ist darin enthalten? |
| :--- | :--- | :--- | :--- | :--- |
| `width` | `integer` | `sf-resizer` | ja | Die Breite, bis zu der der Benutzer die Leiste erreicht, in CSS-Pixel; bei der Anwendung wird sie auf `min` und `max` begrenzt. |
| `folded` | `boolean` | `sf-resizer` | nein | Die Leiste ist eingerollt (`collapsible`); `width` ist die Breite, zu der sie zurückkehrt. |

### `<sf-view-table>`

Schlüssel `sf-table/<preferences-key>`, gemeinsam für alle Elemente dieser Art — `sf-table/*`; Formatversion — `v: 1`. In der Spalte „Für die erste Darstellung“ bedeutet „ja“, dass der Server das Feld in den Block `data-sf-preferences` der Seite legen kann.

| Feld | Typ | Schreibt | Zur ersten Darstellung | Was ist darin enthalten? |
| :--- | :--- | :--- | :--- | :--- |
| `columnSettings` | `object` | `sf-view-table` | ja | Ausrichtung der Spalten für den Benutzer nach der Spalten-ID: `visible` (logisch), `width` (CSS-Länge), `order` (Anzahl), `pinned` (`start` oder `end`). Diese Einstellungen werden den App-Spaltenkonfigurationen hinzugefügt, weshalb eine Spalte, die nicht in der Konfiguration enthalten ist, wie sie in der App definiert ist, bleibt. |
| `widths` | `object` | `sf-view-table` | ja | Die Spaltenbreiten, die der Benutzer durch Ziehen festgelegt hat, werden nach dem Schlüssel der Spalte gespeichert, in Form von `"<N>px"`. Sie werden ohne `preferences-key` gespeichert, falls die Tabelle ein `remember-widths` besitzt – dann unter dem eigenen Schlüssel der Tabelle. |
| `view` | `object` | `sf-view-table` | ja | Art der Tabelle: Dichte (`normal` oder `compact`, für die gesamte Liste; gespeichert bis 1.30.0 `spacious` wird als `normal` interpretiert), Striche, Linien, `singleLine`, `stickyHead`. Unter `sf-table/*` versteht man den Typ des Benutzers für alle Tabellen, der unter dem eigenen Schlüssel dieser Tabelle interpretiert wird. |
| `sort` | `array` | `sf-view` | ja | Die von dem Benutzer gewählte Sortierung: `[{key, direction}]`. Schreibt und liest das Datenformat, in dem eine Tabelle enthalten ist, weshalb der erste Abfrage bereits in dieser Reihenfolge erfolgt. |
| `pageSize` | `integer` | `sf-view` | ja | Die Seitengröße, die der Benutzer gewählt hat. Es erstellt und liest das Datenvorlage, weshalb der erste Abfrage diese Seitengröße bereits erfordert. |

## Speicherort

| Weiterführende Kapitel | Wenn | Wie |
| :--- | :--- | :--- |
| Browser | immer | `localStorage`, Schlüssel `sf-pref:<Schlüssel>`; dies ist außerdem ein Cache für die erste Rendervorlage |
| Server, dem Benutzer | beim Einbinden der Host-Speicherung durch die Seite | `SF.Preferences.useHost(adapter)`; die Werte des Hosts sind wichtiger als die Browserwerte |

Die Kopie im Browser gehört dem Browser, nicht dem Benutzer: Jeder, der die Website mit diesem Browser besucht, kann sie sehen. Deshalb legt der Server auf der Seite jedes Schlüssel ab, den er liest – einschließlich `null` für einen Schlüssel, den der Benutzer nicht besitzt (vgl. [Host-Speicher-Verbindung](#den-speicher-des-hosts-anbinden)). Andernfalls sieht der Benutzer den vorherigen Zustand, und nach „Zurücksetzen“ auf einem anderen Gerät erscheint die alte Kopie aus dem Browser.

Die Aktualisierung im Browser erfolgt sofort, auf dem Server tritt eine Verzögerung von 400 ms bei dem Schlüssel auf, und sobald man die Seite verlässt, wird alles, was wartet, sofort gesendet. Wenn sich das Ansichtsmodell in einer anderen Registerkarte geändert hat, werden die Komponenten mit dem neuen Wert versorgt.

Die Komponente SAM `localStorage` wird nichts vorgenommen: Dies wird durch den SIMAI Framework-Vertrag überprüft.

## Den Speicher des Hosts anbinden

`SF.Preferences` tritt sofort nach der Ausführung von `core.js` auf, weshalb das Hostspeicher speziell durch einen integrierten Skript direkt danach angeschlossen wird, bevor der Loader die Smart-Elemente lädt:

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

`save` ist erforderlich, `remove` und `load` – nein. `load(keys)` erhält ein Array von Schlüsseln und gibt ein Promise eines Objekts `{Schlüssel: Wert}` zurück; im Beispiel werden die Schlüssel über den Pfad mit Kommas übermittelt, wobei jeder verschlüsselt ist `encodeURIComponent`. Ein Schlüssel, den der Benutzer nicht besitzt, wird vom Host mit dem Wert `null` zurückgegeben; ein Schlüssel, der in der Antwort nicht enthalten ist, bleibt mit einer Kopie aus dem Browser. `keepalive: true` ist notwendig, da bei Verlassen der Seite die ausstehenden Einträge vom Handler `pagehide` gesendet werden, und ohne ihn kann der Browser den Anfrageprozess unterbrechen.

`save` erhält nur Schlüssel und Wert, ohne Revision: Der letzte Eintrag gewinnt. Falls das Versprechen `save` oder `remove` abgelehnt wird, schreibt `SF.Preferences` eine Warnung in die Konsole und wiederholt den Eintrag nicht. Falls der Benutzer aus mehreren Geräten geändert wird und der verlorengegangene Eintrag wichtig ist, sorgt der Adapter für Konfliktvermeidung: Er speichert die Revision, die der Server mit dem Wert übermittelt hat, und sendet sie mit dem Eintrag (z. B. im Header `If-Match`). Im Falle einer Ablehnung durch den Server liest er das aktuelle Wert, fügt ihn zu seinem eigenen Wert zusammen und speichert den resultierenden Wert erneut.

Um der erste Besuch mit einem neuen Gerät als Mensch zu sein, legt der Server die Werte direkt in die Seite, die sie bis zur ersten Rendernutzung lesen.

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

Der Server legt jeden Schlüssel, den die Seite liest, in einen Block. Wenn dem Benutzer kein Wert vorliegt, bleibt der Schlüssel im Block mit dem Wert `null`, wie `sf-tabs/vm-record` oben beschrieben: `null` löscht die Kopie im Browser. Ohne diese Kopie greift die Seite auf die Kopie im Browser zurück – es erscheint der Benutzer, der zuvor mit diesem Browser eingeloggt war, oder die Layout-Einstellung, die auf einem anderen Gerät bereits gelöscht wurde.

Der Block kann an beliebiger Stelle der Seite stehen, bis die Komponenten angeschlossen wurden: Er wird einmal beim ersten Laden der Ansicht gelesen.

`SF.Preferences.preload(values)` tut dies auch im Code. Werte, die von der Browserkopie abweichen, ersetzen diese, und die Komponenten erhalten den neuen Wert. Die Tabelle legt die Ausrichtung aus dem neuen Wert auf die Spalten des Hosts an: Spalten, die im Wert nicht enthalten sind, werden den Host-Einstellungen zurückgegeben.

## Lesen und Schreiben

| Funktion | Was tut? |
| :--- | :--- |
| `read(key)` | Wert unter dem Schlüssel: Host, falls er ihn bereitgestellt hat, sonst Browser; sofort, ohne Wartezeit |
| `readMerged(...keys)` | mehrere Schlüssel von allgemein bis spezifisch, vereint nach Feldern: `sf-table/*` (allgemeine Tabellen-Einstellungen für Personen) unter `sf-table/<Einzelinstanz>` |
| `write(key, value)` | Der Wert wird nur dann gespeichert, wenn er nicht bereits gespeichert ist; ein Wert, der dem bereits gespeicherten entspricht, wird nicht gespeichert und an den Host wird er nicht übermittelt. |
| `remove(key)` | «Ansicht löschen«: entfernen Sie aus dem Browser und vom Server |
| `subscribe(key, fn)` | Benachrichtigung über ein neues Wert — aus einer anderen Registerkarte, vom Host und nach `remove(key)` auf dieser Seite (mit dem Wert `null`); gibt die Abmeldungsfunktion zurück |
| `load(keys)` | Fordern Sie beim Host Schlüssel an, die er noch nicht übermittelt hat (Komponente ist später eingeführt worden) |
| `flush()` | Senden der ausstehenden Aufzeichnungen jetzt; funktioniert sofort und gibt nichts zurück |

## Tabellenlayout: Nutzereinstellung und Port

Bei `<sf-view>` erinnern sich zwei Orte an die Kolonnenverteilung, und jeder hat seine eigene Rolle:

- **Vorzug** `sf-table/<preferences-key>` – Wert aus der obigen Tabelle. Er wird vor dem ersten Anfrage gelesen: Die Anfrage enthält die Sortierung und die Seitengröße für den Benutzer, wobei der erste Datensatz mit den Spalten in seiner Ansicht angezeigt wird. Die Sortierung und die Seitengröße werden hier gespeichert.
- **Persönlicher Portschicht** – `data.column_settings.layers.personal` in der Antwort der Anwendung auf eine Anfrage. Bei Änderungen der Spalten sendet die Anzeige der Anwendung mit der Absicht `settings.save_personal` eine Revision dieser Schicht, und die Anwendung speichert die Layout-Informationen mit Prüfung der Revision.

Änderungen an den Spalten werden sofort an beiden Stellen gespeichert. Auf dem Bildschirm werden die Spalten aus der Anwendung (`data.columns` mit ihrer Reihenfolge, Breite und Sichtbarkeit) angezeigt, darüber liegen jedoch die Präferenzen. Die Schicht des Port-Formats wendet sich selbst keine Anpassung an die Tabelle an: Die Revision der Schicht ist für die Speicherung erforderlich.

Daher macht eine Anwendung, die eine Benutzerverteilung auf jedem Gerät gewünscht hat, eines von zwei: Sie verbindet das Host-Lager und legt die Werte in den Block `data-sf-preferences` oder berücksichtigt den persönlichen Schicht bei der Zusammenstellung von `data.columns`. Die Antwort auf einen Anfrage trägt eine persönliche Schicht mit Revision oder zumindest `target` derselben: Ohne Revision wird die Spaltensendung nicht durchgeführt (vgl. [Datenpräsentation → Spaltenmuster und Einstellungen](/de/sets/view/table/#vorlagen-und-spalteneinstellungen)).

## Ebenen

Ein View besteht aus Ebenen, wobei der spätere Level an jeder Spalte wichtiger ist:

1. Standardwert des Komponenten;
2. Standardwert für den Host für eine Instanz – das, was der Host in seinen Daten liefert: im Datenmodell sind dies die Spalten `data.columns` mit ihrer Reihenfolge, Breite und Sichtbarkeit.
3. allgemeine Präferenzen des Benutzers für alle Tabellen – Dichte, Spalten, Umbruch (`sf-table/*`);
4. Der Mensch für diese Instanz (`sf-table/<Einzelinstanz>`).

## Zurücksetzen

Komponente, die den Ansichttyp speichert, bietet „Ansicht zurücksetzen“ dort, wo ihre Einstellungen gespeichert sind. Die Schaltfläche „Zurücksetzen“ in den Tabellen-Einstellungen entfernt aus dem Wert die Spaltenaufteilung (`columnSettings` und `widths`), die Sortierung, die Seitengröße und `view` bleibt erhalten; in `<sf-view>` wird sie außerdem eine leere Spaltenaufteilung `{}` im persönlichen Schicht des Ports gegenüber seiner Revision gespeichert. Die Breite der Leiste wird durch Doppelklick auf dem Regler zurückgesetzt.

Mit `SF.Preferences.remove(key)` entfernt ein Seitenskript den gesamten gespeicherten Wert sowohl im Browser als auch beim Host. Eine geöffnete Tabelle verwendet sofort wieder die von der Anwendung vorgegebenen Spalten. Sortierung und Seitengröße der geöffneten Ansicht bleiben durch `remove()` zunächst erhalten. Erst nach dem Neuladen gelten die Standardwerte. Die Schaltfläche „Tabellenansicht zurücksetzen“ führt deshalb drei Schritte aus:

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## Komponenten mit gespeicherten Ansichten

- [Änderung der Breite](/de/smart/overlays/resizer/) – Breite der Leiste für `sf-resizer/<storage-key>`.
- [Datenansicht](/de/sets/view/table/) – Tabellenlayout, Sortierung und Seitengrößen für `sf-table/<preferences-key>`.
- [Administrationsmenü](/de/sets/admin/admin-menu/) Larena – einklappbar und offen unter `sf-admin-menu/main`; Spaltenbreiten der Port-Navigation speichern ihre Griffe unter `sf-resizer/admin-nav-first` und `sf-resizer/admin-nav-second`.

[Registerkarten](/de/smart/navigation/tabs/) mit `configurable` speichern ihre Ansicht nicht selbst. Das Ereignis `sf-tabs-settings-change` liefert Reihenfolge und ausgeblendete Registerkarten. Die Anwendung speichert diese Angaben selbst oder über `SF.Preferences.write('sf-tabs/<Schlüssel>', {v: 1, order, hidden})` und stellt sie mit `setSettings()` wieder her. Wie bei Tabellen und Panels bezeichnet `v` die Version des gespeicherten Datenformats.

## Siehe auch

- [Builds](/de/guide/smart-components/assemblies/#verlauf-und-speicherung) — Flag `persist` des Build-Schlüssels.
- [Daten vom Server](/de/guide/smart-components/data/) – das, was vom Anwendungskomponente kommt, nicht aus dem Ansicht.
- [Regeln für das Zusammenspiel von Komponenten](/de/guide/standards/interaction-rules/) – gemeinsam verwendete persönliche Einstellungen werden über `SF.Preferences` verwaltet.
