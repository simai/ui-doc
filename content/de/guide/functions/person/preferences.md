---
title: "Ansichtseinstellungen"
description: "SF.Preferences speichert persönliche Ansichtseinstellungen wie Spaltenreihenfolge, Spaltenbreiten, Sortierung und Anzeigedichte im Browser und beim Host."
---

# Ansichtseinstellungen

Wer Spalten verschiebt, ihre Breite ändert, eine Sortierung auswählt oder die Listendichte anpasst, möchte die Einstellungen beim nächsten Öffnen wiederfinden. `SF.Preferences` speichert solche Einstellungen für alle Komponenten auf dieselbe Weise. Der Wert eines Schlüssels ist vor der ersten Darstellung lesbar. Er bleibt im Browser gespeichert. Unterstützt der Host persönliche Einstellungen, wie etwa Larena, wird der Wert zusätzlich an ihn übertragen.

## Aufruf

```js
const key = 'sf-table/orders';
const view = SF.Preferences.read(key);              // Wert oder null
SF.Preferences.write(key, {density: 'compact'});
const stop = SF.Preferences.subscribe(key, (value) => apply(value));
SF.Preferences.remove(key);                          // «Ansicht zurücksetzen»
```

| API-Element | Wirkung |
| :--- | :--- |
| `read(key)` | Wert des Schlüssels: Host-Daten, falls dieser bereitgestellt wurde, sonst Kopie des Browsers; `null`, falls nichts vorhanden ist. Wird sofort gelesen, ohne Wartezeit. |
| `readMerged(...keys)` | Einige Schlüssel vom Allgemeinen zum Besonderen, vereint nach den Feldern: `readMerged('sf-table/*', 'sf-table/orders')`. |
| `write(key, value)` | Speichert den Wert – einen einfachen JSON – im Browser und sendet dem Host nach 400 ms nach der letzten Aktualisierung, falls ein Host vorhanden ist. Der Wert wird beim zweiten Versuch nicht erneut gesendet. Gibt `false` für einen ungültigen Schlüssel zurück. |
| `remove(key)` | Entfernt den Wert vom Browser und vom Host und informiert die Abonnenten `null`. |
| `subscribe(key, listener)` | Aktiviert `listener(value, key)`, wenn der Wert vom Host kommt, in einer anderen Registerkarte geändert oder entfernt wurde. Gibt die Abmeldungsfunktion zurück. |
| `preload(values)` | Die Host-Werte für diese Person: `{Schlüssel: Wert}`. Das, was von der Browser-Kopie abweicht, ersetzt sie und wird den Abonnenten mitgeteilt. |
| `useHost(adapter)` | Schaltet den Host `{save(key, value), remove(key), load?(keys)}` ein. |
| `load(keys)` | Fordernt dem Host Schlüssel, die er noch nicht übermittelt hat. |
| `hosted` | Ist der Host angeschlossen? |
| `flush()` | Sendet dem Host die wartenden Einträge sofort; beim Verlassen der Seite erfolgt dies automatisch. |

Schlüssel – `<Komponente>/<Einzelinstanz>`, beispielsweise `sf-table/orders`: Buchstaben, Ziffern, `_ . * : -`, bis 200 Zeichen.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Der Beispielhost speichert die Einstellungen in der Speicher und übermittelt sie über `preload` und protokolliert alles, was er empfängt. Die Dichteknöpfe speichern die Auswahl – alle 400 ms erhält der Host den Wert; „Zurücksetzen“ entfernt ihn.

:::example {id="guide/functions/preferences" label="Ansichtseinstellungen" preview=sandbox log_console=true}
:::

Die Host-Werte können direkt in der Seitenstruktur angegeben werden, bevor die erste Leseoperation erfolgt:

```html
<script type="application/json" data-sf-preferences>{"sf-table/orders": {"density": "compact"}}</script>
```

## Sonderfälle

- Schlüssel nicht festgelegt oder ungültig — nichts gespeichert: `read` antwortet `null`, `write` — `false`.
- Die eigene Aufzeichnung der Abonnenten wird nicht ausgelöst.
- Wenn das Browser-Speichermedium nicht verfügbar ist (isolierte Frame, Einstellverbot), gibt `read` nur das zurück, was der Host bereitgestellt hat: das Wert der Schlüssel, die der Host nicht bereitgestellt hat, wird nach `write` nicht gelesen.

## Siehe auch

- [Persönlicher Ansichtsmodus](/de/guide/smart-components/view-preferences/) – welche Komponenten speichern was.
- [Interaktionsregeln](/de/guide/standards/interaction-rules/) – wo der Mensch gespeichert wird und wie er gelöscht wird.
