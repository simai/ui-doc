---
title: "Auf die API eines Sets zugreifen"
description: "Über SF.package stellen Komponentensets wie pro, view, chat, mail, editor, effects und chart der Seite ihre Funktionen bereit."
---

# Auf die API eines Sets zugreifen

Komponentensets wie pro, view, chat, mail, editor, effects und chart werden unabhängig vom Framework in die Seite eingebunden. Jedes Set kann eigene JavaScript-Funktionen anbieten. `SF.package('<Satz>')` liefert ein Promise für das vom Set registrierte Objekt. Die Funktionen und ihre Parameter beschreibt das jeweilige Set.

## Aufruf

```js
const effects = await SF.package('effects');
```

| Parameter | Wirkung |
| :--- | :--- |
| `name` | Der Name der Sammlung, wie er auf der Seite angegeben ist: im `data-sf-sets` des Kernel-Skripts oder im `SF_BOOT_CONFIG.packages`. |

Die Versprechen werden mit dem Objekt der Funktionen der Menge ausgeführt – dem, was die Komposition an `SF.RuleLoader.registerPackage(name, {exports})` übergeben hat. Falls der Code der Menge noch nicht geladen wurde, lädt der Loader den API-Element.

## Verfügbarkeit

Kern: `SF.package` kann direkt nach der Ausführung von `core.js` aufgerufen werden. Bis zum Start des Loaders wartet der Aufruf darauf.

## Beispiel

Die erste Schaltfläche fragt nach der Menge `pro`, die diese Seite deklariert hat, die zweite nach der Menge `chart`, die auf der Seite nicht vorhanden ist. Im Protokoll wird angegeben, welche Menge übermittelt wurde, sowie der Fehlermeldung für die nicht deklarierte Menge.

:::example {id="guide/functions/package" label="Auf die API eines Sets zugreifen" preview=sandbox log_console=true}
:::

Die Menge wird in einer Zeile im Kernel-Skript deklariert:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## Sonderfälle

- Die Sammlung ist der Seite nicht angegeben – die Versprechen werden mit einem Fehler abgelehnt, der die zu hinzufügende Zeile nennt: `data-sf-sets="<Satz>"` im Kernel-Skript oder `SF_BOOT_CONFIG.packages.<Satz> = true`.
- Die Anfrage wurde veröffentlicht, jedoch wurden die Funktionen nach 10 Sekunden nicht übermittelt – die Versprechen werden mit dem Fehler `gave no exports within 10000 ms` abgelehnt.

## Siehe auch

- [Zugriff auf die Menge](/de/sets/connect/) – Deklaration, Versionen und Adressen von Mengen.
- [Bausteine-Sets](/de/sets/) – welche Sets existieren und wo die Dokumentation verfügbar ist.
