---
title: "Tema"
description: "Come scegliere il tema chiaro, scuro o di sistema da script con SF.Loader.setTheme, changeTheme, theme e themePreference, e ascoltare i cambi di tema."
---

# Tema

Il Loader applica alla pagina il tema chiaro, scuro o di sistema e memorizza la scelta dell’utente. Uno script può usare le stesse funzioni dei selettori di tema per impostare una preferenza, alternare tema chiaro e scuro, leggere quello attivo e reagire ai cambiamenti.

## Sintassi

```js
SF.Loader.setTheme('dark');     // salva una scelta esplicita
SF.Loader.setTheme('system');   // torna alla preferenza di sistema
SF.Loader.changeTheme();        // alterna chiaro e scuro

SF.Loader.theme;                // 'light' o 'dark': tema visibile
SF.Loader.themePreference;      // 'system', 'light' o 'dark': preferenza dell’utente

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| Membro | Funzione |
|:---|:---|
| `setTheme(preference)` | Salva `'light'` o `'dark'` nel cookie `sf-theme`. Con `'system'` cancella il cookie e segue di nuovo la preferenza del dispositivo. Restituisce `true`, oppure `false` se il valore non è valido o il Loader non gestisce il tema. |
| `changeTheme()` | Applica il tema opposto a quello visibile. Restituisce lo stesso risultato di `setTheme`. |
| `theme` | Tema attualmente visibile sulla pagina. |
| `themePreference` | Preferenza dell’utente. `system` indica che non c’è una scelta esplicita. |

L’evento `sf-theme-change` viene emesso su `window` all’avvio e a ogni modifica del tema o della preferenza.

## Disponibilità

Nel Loader, le funzioni del tema diventano disponibili con `SF.Loader` dopo l’evento `sf-loader-init`. I valori di `theme` e `themePreference` sono pronti quando il Loader ha scelto il tema all’avvio. Attendi [`await SF.ready`](/it/guide/functions/loading/ready/).

## Esempio

Il sito gestisce il tema della documentazione. Nell’esempio, il Loader controlla solo il tema del frame: i pulsanti chiamano `setTheme` e `changeTheme`, la riga sottostante legge `theme` e `themePreference` e il registro mostra `sf-theme-change`. Il frame non usa cookie, quindi la scelta dura fino al ricaricamento.

:::example {id="guide/functions/theme" label="Tema da script" theme_switch=true log_console=true}
:::

Questo selettore basato sulle classi funziona su qualsiasi pagina che usi il Loader:

```html
<button type="button" class="sf-theme-button" data-theme="system">Sistema</button>
<button type="button" class="sf-theme-button" data-theme="light">Chiaro</button>
<button type="button" class="sf-theme-button" data-theme="dark">Scuro</button>
```

Puoi provare il selettore nella pagina [Temi](/it/guide/colour/themes/) e nell’intestazione di questa documentazione.

## Casi particolari

- `window.SF_BOOT_CONFIG = {theme: false}` disattiva la gestione del tema. Le funzioni restituiscono `false` e il progetto deve impostare la classe del tema su `<html>`.
- Senza cookie (ad esempio in un frame isolato) la scelta dura fino al termine della sessione della pagina.
- Con `system` il tema si aggiorna in tempo reale insieme alla preferenza del dispositivo.

## Vedi anche

- [Temi](/it/guide/colour/themes/) — scegliere il tema della pagina o di una sua parte.
- [Controllo segmentato](/it/smart/actions/segmented/) — selettore di tema pronto all’uso.
