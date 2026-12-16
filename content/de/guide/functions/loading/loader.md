---
title: "Laden bei Bedarf"
description: "SF.Loader lädt Elemente, die noch nicht im Markup stehen, meldet die Bereitschaft klassenbasierter Komponenten und beobachtet nachträglich gerenderte Seitenbereiche."
---

# Laden bei Bedarf

Der Loader findet Komponenten im Markup und lädt ihren Code. Mit `SF.Loader` laden Sie auch Komponenten vorab, die ein Skript später hinzufügt, etwa ein Menü oder einen Editor im Dialog. Das Ergebnis zeigt, welche Komponenten geladen wurden. Der Loader gibt außerdem das registrierte Objekt einer klassenbasierten Komponente zurück und kann in einem nachträglich erzeugten Bereich nach Komponenten suchen.

## Aufruf

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* Klasse oder Objekt eines Komponentenobjekts */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| API-Element | Wirkung |
| :--- | :--- |
| `ensure(tags, {timeout})` | Lädt den Code der Elemente `tags` (Zeile oder Array; kurze Bezeichnung `input-date` bedeutet `sf-input-date`) und wird mit `{ready, missing}` ausgeführt – welche Tags definiert sind und welche nicht. Wartet bis zu `timeout` Millisekunden, standardmäßig 3000; `Infinity` wartet ohne Zeitlimit. Es wird niemals abgelehnt. Ein bereits definiertes Tag hat keine Wirkung. |
| `ready(name, callback)` | Aufruf von `callback` mit der Klasse oder dem Komponentenobjekt auf den Klassen, bei denen er registriert ist – sofort, falls bereits. `name` – der Name im Registrierungsverzeichnis (`Inputs`, `Toast`), er kann vom Namen des Objekts (`SF.Input`) abweichen. Es lädt nichts selbst. |
| `ensurePlugin(name)` | Lädt eine Regel nach Namen – Komponente, Utility – so, als ob ihre Klasse in der Markierung vorkäme. Gibt `false` zurück, falls die Regel nicht existiert. |
| `watch(root)` | Markiert den Block, in den das Element das Inhalt zeichnet (Panel, Fenster am Ende `body`), und liest ihn als Seite: die Komponenten werden darin geladen und danach. Gibt eine Funktion zurück, die die Markierung entfernt. |
| `unwatch(root)` | Entfernt die Marke `watch`. |
| `preloadIcons(entries)` | Fügt in den ersten Anfragen des Schriftart-Icons Abzeichen hinzu, falls der Komponente ihre nur während der Ausführung bekannt werden. Weitere Informationen — [Icons](/de/components/content/icons/#javascript). |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | Seitenüberschrift, siehe [Thema](/de/guide/functions/actions/theme/). |
| `clearCache()` | Löscht die im Browser gespeicherten Regellisten; die nächste Seitenladung führt dazu, dass sie erneut geladen werden. |
| `smartPath`, `minified` | Pfad der Smart-Komponente-Lieferung und Flag der komprimierten Dateien. |

`registerComponent` und `ensureSmartElementLoaded` werden den Komponenten und dem Loader benötigt; eine Aufruf auf der Seite ist nicht erforderlich.

## Verfügbarkeit

Loader: `SF.Loader` tritt auf, sobald der Loader gestartet wurde – nach dem Ereignis `sf-loader-init`. Warten Sie darauf über [`await SF.ready`](/de/guide/functions/loading/ready/).

## Beispiel

Die Schaltfläche fordert den Loader nach der Feldanzahl auf, das auf der Seite nicht vorhanden ist, sowie einem weiteren nicht existierenden Tag. Im Protokoll wird festgehalten, was definiert ist und was nicht; das Feld erscheint unter der Schaltfläche.

:::example {id="guide/functions/loader" label="Laden bei Bedarf" preview=sandbox log_console=true}
:::

## Sonderfälle

- `ensure` wirft keine Fehler: ein Tag ohne Regel oder ein noch nicht geladener Tag landet in `missing`. Zeichnen Sie das, was eingetroffen ist, und einen Reserveansicht für den Rest.
- Für einen Element, der bereits in der Struktur vorhanden ist, ist `ensure` nicht erforderlich: Der Loader wird ihn selbst laden. Warten Sie auf das Element – [Warten auf das Element](/de/guide/functions/loading/when-defined/).
- Ein Element ohne `watch`, das nach der Seitenladung innerhalb eines fremden Blocks angelegt wird, kann als unbestimmter Tag übrig bleiben: Der Loader liest die Seite, nicht das Inhalt jedes Elements.

## Siehe auch

- [Wie funktioniert Loader](/de/guide/connection/loader/) – Regeln für die Laden, Abhängigkeiten und Caching.
- [Erstellung eines Elements](/de/guide/functions/loading/create/) – das Element erstellen und warten, bis es vorhanden ist.
