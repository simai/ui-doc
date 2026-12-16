---
title: "Movimento"
description: "Le durate e le curve di movimento, le classi che le usano e come regolare la velocità in un intero progetto o in un solo blocco."
---

# Movimento

In SIMAI Framework tre durate e quattro curve definite su `:root` regolano la velocità e il carattere del movimento. I componenti e le classi di transizione e animazione leggono le stesse variabili, perciò basta intervenire in un punto per cambiare velocità.

## Quando usarlo

Consulta questa pagina per rendere graduale un cambiamento di stato, accelerare o rallentare il movimento in tutta l’interfaccia oppure applicare a un componente personalizzato la stessa curva usata dal Framework.

## Variabili

| Variabile | Valore | Uso |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | Risposta breve, ad esempio un cambio di colore al passaggio del puntatore |
| `--sf-duration-normal` | `0.3s` | Transizione ordinaria e durata predefinita delle classi |
| `--sf-duration-slow` | `0.5s` | Spostamento ampio o di una superficie estesa |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | Curva della classe `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | Movimento sul posto, usato dalle classi di transizione |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | Entrata con partenza rapida e arresto graduale |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | Uscita decisa, senza attesa |

L’entrata e l’uscita usano curve diverse. Se un pannello esce con la stessa curva con cui è entrato, la sua scomparsa sembra più lenta di quanto sia in realtà.

## Come attivare una transizione

Per impostazione predefinita le proprietà cambiano immediatamente. Per attivare una transizione aggiungi una classe:

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform` e le altre classi della [proprietà di transizione](/it/utilities/animation/animation-transition-property/) usano la durata `--sf-duration-normal` e la curva `--sf-ease-move`.
- `duration-fast`, `duration-normal` e `duration-slow` impostano la durata tramite la variabile corrispondente. Senza una classe che specifichi la proprietà, la transizione riguarda tutte le proprietà. Evita di combinare queste classi con `transition-*` sullo stesso elemento: entrambe impostano la durata e il risultato dipende dall’ordine dei fogli di stile. Modifica la variabile come nell’esempio sotto.
- `animation` avvia un’animazione di comparsa graduale con durata `--sf-duration-normal` e curva `--sf-animation`. Per regolarne la durata usa `animation-duration-fast`, `animation-duration-normal` o `animation-duration-slow`.

Le curve `--sf-ease-enter` e `--sf-ease-exit` non hanno classi dedicate. Le usano direttamente i componenti che entrano ed escono, come le notifiche e i pannelli a scomparsa. Puoi usarle allo stesso modo nel tuo CSS.

Il core non disattiva automaticamente il movimento quando l’utente chiede al sistema di ridurlo. Se il progetto deve rispettare questa preferenza, aggiungi la regola mostrata sotto.

## Esempio

Passa il puntatore sui riquadri per confrontare le tre durate del cambio di colore.

:::example {id="guide/fundamentals/motion" label="Durata"}
:::

Usa le stesse variabili nelle transizioni del tuo CSS:

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

Ridefinisci la variabile per cambiare la velocità dell’intero progetto o di un blocco. In questo esempio tutti i discendenti che usano `--sf-duration-normal` rallentano:

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

Per rispettare la preferenza di movimento ridotto del sistema:

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
