---
title: "Varianti delle cifre"
description: "Attiva varianti numeriche del carattere, tra cui cifre tabulari, frazioni e zero barrato."
---

# Varianti delle cifre

Le classi `num-*` attivano le funzionalità OpenType del carattere per i numeri. Usa `num-tabular` per allineare le cifre in tabelle e contatori. Le altre varianti servono, per esempio, a comporre frazioni, ordinali e codice.

## Esempio

### Varianti

L’etichetta sopra ogni esempio indica la classe applicata. Il risultato cambia solo se il carattere supporta la funzionalità.

:::example {id="utilities/typography/font-variant-numeric" label="Varianti delle cifre"}
:::

### Cifre proporzionali e tabulari

Con `num-tabular` tutte le cifre hanno la stessa larghezza e si allineano per posizione in una colonna.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional e num-tabular"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Funzionalità |
|:---|:---|
| `num-tabular` | Cifre della stessa larghezza per tabelle, prezzi e timer |
| `num-proportional` | Cifre di larghezza proporzionale per il testo |
| `num-lining` | Cifre alte quanto le maiuscole |
| `num-oldstyle` | Cifre elzeviriane, alte quanto le minuscole e dotate di tratti ascendenti o discendenti |
| `num-slashed-zero` | Zero barrato, distinguibile dalla lettera O |
| `num-ordinal` | Suffissi ordinali in apice, per esempio la o di 1o (primo) o la a di 2a (seconda) |
| `num-diagonal` | Frazioni con barra diagonale |
| `num-stacked-fractions` | Frazioni con barra orizzontale |
| `num-normal` | Disattiva le varianti speciali |

```html
<td class="text-end num-tabular">1 204,50</td>
```

## Limitazioni

- Le classi non si sommano: ognuna imposta per intero `font-variant-numeric` e prevale l’ultima nella cascata. Per combinare, per esempio, cifre tabulari e zero barrato, definisci una classe personalizzata:

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- Il carattere deve includere la variante richiesta. In caso contrario il browser mostra le cifre normali.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Famiglia di caratteri](/it/utilities/typography/font-family/)
- [Allineamento del testo](/it/utilities/typography/text-align/)
