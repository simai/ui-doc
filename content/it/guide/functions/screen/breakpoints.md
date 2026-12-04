---
title: "Breakpoint"
description: "SF.breakpoints espone la scala di larghezze del Framework agli script tramite media query, MediaQueryList e verifica della larghezza corrente."
---

# Breakpoint

Gli stili del Framework cambiano ai breakpoint `sm`, `md`, `lg`, `xl` e `xxl`. Con `SF.breakpoints` uno script usa le stesse soglie per determinare, ad esempio, se la pagina è stretta. Il comportamento del componente rimane così coerente con il CSS anche al limite di un breakpoint.

## Sintassi

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // la finestra raggiunge la soglia lg?
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| Membro | Funzione |
|:---|:---|
| `ladder` | Soglie in rem usate dagli stili. |
| `query(name, {below})` | Media query dalla soglia compresa in su. Con `below: true` verifica le larghezze inferiori, come `breakpoint-max` negli stili. |
| `media(name, {below, view})` | Restituisce la `MediaQueryList` della query, a cui iscriversi per rilevare i cambiamenti. `view` indica la finestra da misurare (per impostazione predefinita quella corrente). |
| `matches(name, {below})` | Restituisce `true` se la larghezza corrente soddisfa la query. |

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

L’esempio mostra quali soglie sono soddisfatte e si aggiorna al ridimensionamento. Aprilo a schermo intero e passa fra le larghezze di telefono, tablet e desktop: il registro mostra ogni cambiamento.

:::example {id="guide/functions/breakpoints" label="Breakpoint" preview=sandbox log_console=true}
:::

## Casi particolari

- Per un nome sconosciuto `query` e `media` restituiscono `null`, `matches` restituisce `false`. Non viene generata una query sempre valida.
- Conta la finestra del documento: nell’esempio si misura la larghezza del frame.

## Vedi anche

- [Dimensioni adattive](/it/guide/size-and-type/adaptive-sizing/) — come cambiano gli stili secondo la larghezza.
- [Utilità e layout](/it/guide/utilities/) — prefissi dei breakpoint nelle classi.
