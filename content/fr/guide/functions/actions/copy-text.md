---
title: "Copier du texte"
description: "Écrivez du texte dans le presse-papiers avec SF.copyText, y compris dans les navigateurs qui limitent l’API Clipboard."
---

# Copier du texte

Utilisez `SF.copyText` pour copier une clé, un lien ou un numéro d'ordre dans le presse-papiers. Si l'API du presse-papiers n'est pas disponible sur une page insécure, dans un cadre intégré ou en raison de la politique du navigateur, la fonction essaie un repli. Son résultat identifie la méthode utilisée ou explique pourquoi la copie a échoué. Tant le [bouton copier](/fr/smart/actions/copy-button/) que le [Composant du presse-papiers basé sur la classe](/fr/components/actions/clipboard/) utilisent cette fonction.

## Utilisation

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' ou 'legacy'
} catch (error) {
  // sélectionner le texte et inviter l'utilisateur à appuyer sur Ctrl+C
}
```

| Paramètre | Objet |
|:---|:---|
| `text` | Texte à écrire dans le presse-papiers. |
| `{document}` | Document dans lequel copier. Pour un élément dans une autre fenêtre, passez `element.ownerDocument`. |

La promesse renvoie `'native'` pour l'API du presse-papiers ou `'legacy'` pour le repli, qui utilise un champ caché et le retire immédiatement.

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Cliquez sur le bouton pour copier le numéro de la facture. Le journal montre la méthode qui a réussi. Collez le numéro dans le champ ci-dessous pour vérifier le résultat.

:::example {id="guide/functions/copy-text" label="Copier du texte" preview=sandbox log_console=true}
:::

## Cas particuliers

- Si les deux méthodes échouent, la promesse est rejetée avec un message `copy_unsupported`. Si le navigateur bloque la copie, il peut renvoyer une erreur comme `NotAllowedError` ou `SecurityError`. Le bouton sélectionne alors le texte et invite l’utilisateur à appuyer sur Ctrl+C.
- Les navigateurs permettent d'écrire le presse-papiers en réponse à l'interaction de l'utilisateur. Appelez la fonction à partir d'un gestionnaire de clic.
- Le `SF.Clipboard` majuscule est le script pour le composant basé sur la classe.

## Commentaires pour un bouton personnalisé

Utilisez `SF.copyFeedback` pour donner un contrôle personnalisé les mêmes commentaires que le bouton copie. Il copie le texte, suit l'état et fournit les messages pour votre contrôle à afficher. Pour un bouton standard, utilisez `data-sf-copy` ou `data-sf-copy-target`. Voir [Bouton de copie](/fr/smart/actions/copy-button/#copier-avec-un-attribut-sur-un-autre-bouton).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // en attente, succès, erreur, puis encore inactif après deux secondes
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} ou {outcome: 'refused', reason}
});
```

Si le navigateur refuse la copie, `run()` sélectionne le texte source et transmet à `onPhase` le message « Texte sélectionné : appuyez sur Ctrl+C » (⌘C sur Mac). Un autre appel à `run()` pendant une copie renvoie `{outcome: 'refused', reason: 'busy'}`.

## Voir aussi

- [Bouton de copie](/fr/smart/actions/copy-button/) fournit un bouton prêt à l’emploi avec un indicateur « Copié ».
- [Copier du code en ligne](/fr/guide/functions/actions/code-copy/) rend le code dans un paragraphe cliquant.
