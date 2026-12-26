---
title: "Enregistrement du formulaire et gestion des erreurs"
description: "Indiquez l’enregistrement en cours, confirmez sa réussite, regroupez les erreurs au-dessus du formulaire et traitez les conflits de modification."
---

# Enregistrement du formulaire et gestion des erreurs

Après un clic sur « Enregistrer », l’utilisateur doit savoir si la requête est en cours, si elle a réussi et où corriger une erreur. Si une autre personne a modifié le même enregistrement, présentez sa version avant de proposer un choix.

## Exemple

Choisissez une réponse de serveur et sélectionnez Enregistrer. Avec trois erreurs, focus se déplace vers le résumé. Allez à la première erreur ouvre l’onglet pertinent et concentre le champ.

:::example {id="recipes/save-and-errors/overview" label="Actualité" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| L’utilisateur soumet l’enregistrement avec Save | Cette recette |
| De nombreux champs sont répartis entre les onglets | Cette recette avec erreur compte sur les onglets |
| Deux utilisateurs peuvent modifier l’enregistrement en même temps | Cette recette avec une notification de conflit |

Utilisez un autre modèle lorsque :

- Un réglage s’applique immédiatement, comme un interrupteur ou une table d’apparence. Aucun message sauvegardé n’est nécessaire.
- Le formulaire comporte un champ, comme la recherche ou l’abonnement. Affichez l’erreur à côté du champ et omettez le résumé.
- Plusieurs étapes doivent être effectuées dans l’ordre. Utilisez un assistant avec [Étapes](/fr/smart/navigation/steps/).

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Résumé au-dessus du formulaire avec le compte d’erreur et un lien vers la première erreur, affiché pour deux erreurs ou plus | [Alerte](/fr/smart/feedback/alert/) | `status="error"`, `action-text="À la première erreur."`. Déplacez la mise au point vers le résumé. |
| Erreurs dans chaque onglet | [Onglets](/fr/smart/navigation/tabs/) | `items[].errors` et `goToError()` |
| Bordure rouge et texte d’erreur sous le champ | [Champ de texte](/fr/smart/forms/inputs/) | `invalid`, `error-message` |
| Enregistrer les restes disponibles et montre les progrès réalisés pendant la soumission | [Bouton](/fr/smart/actions/buttons/) | `loading` |
| Énoncé de faible importance Annuler, séparé par un écart de 8 | [Bouton](/fr/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"` |
| Modifications non enregistrées sous les boutons | Ligne d’état de la page | `text-1/2 color-on-surface-variant` |
| La réponse réussie du serveur rejette automatiquement. Un échec de sauvegarde reste jusqu’à ce que la réponse soit rejetée. | [`SF.notify`](/fr/guide/functions/actions/notify/) | `status`, `title`, `action`. Pour les erreurs, utilisez `duration: 0`. |
| Alerte de conflit au-dessus du formulaire avec deux réponses | [Alerte](/fr/smart/feedback/alert/) | `status="warning"`, Voir leur version dans `action-text`, et Enregistrer la mienne dans `secondary-action-text` |

## États

:::example {id="recipes/save-and-errors/states" label="États" preview=sandbox}
:::

Ouvrez un nouvel enregistrement avec des champs vides. Affichez les erreurs seulement après le premier Sauvegarder, permettant à l’utilisateur de saisir avant que la validation n’apparaisse.

## Sur téléphone

Utilisez une colonne, des onglets aussi larges et des boutons en une seule ligne au-dessous du formulaire. Ouvrez l’exemple plein écran et sélectionnez largeur du téléphone.

:::example {id="recipes/save-and-errors/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Définissez `data-sf-density="compact"` sur la racine d’un formulaire d’enregistrement d’administration. Les champs, onglets et boutons se déplacent tous vers le bas d’une étape de taille.

:::example {id="recipes/save-and-errors/density" label="Densité" preview=sandbox}
:::

## Libellés

| Situation actuelle | Présentation conseillée | Éviter |
|:---|:---|:---|
| Succès | « Sauvé » | « Les données ont été sauvegardées avec succès ! » |
| Résumé | « Non enregistré: 3 erreurs » · « Aller à la première erreur » | « Formulaire mal rempli » |
| Champ | « Utilisez seulement des lettres latines, des chiffres et des tirets. » | « Format non valide » |
| Édition simultanée | « Anna a édité ce disque à 14:32 » · « Voir leur version » · « Sauvegarder la mine » | « Conflit de version (409) » |
| Pas de connexion | « Non sauvegardé: aucune connexion. Vos modifications sont toujours dans le formulaire. » · « Reessayer » | « Network error » |

## Accessibilité

- Après un échec de l’enregistrement, concentrez le résumé pour deux ou plusieurs erreurs ou le champ invalide pour une seule erreur.
- Marquer les champs invalides et lier chaque message d’erreur à son champ afin que les lecteurs d’écran les annoncent ensemble.
- Inclure le nombre d’erreurs dans le nom accessible d’un onglet, comme « Recherche, 2 erreurs ».
- Un bouton occupé annonce que le travail est en cours. Les presses répétées n’envoient aucune demande supplémentaire.
- Ordre du clavier : champs sur l’onglet, Enregistrer, puis Annuler. Déplacer gauche et droite entre les onglets.

## Bonnes pratiques

- **Gardez « Enregistrer » actif.** Un bouton désactivé n’explique pas les erreurs. Un appui permet d’afficher leur résumé et d’atteindre le premier champ concerné.
- Les erreurs surviennent sur le terrain, et non dans l’interface. Les messages d’erreur apparaissent uniquement lorsque la sauvegarde n’a pas atteint le serveur.
- La modification effectuée par une autre personne n’est pas remplacée silencieusement. Il y a deux options : consulter sa version ou la sauvegarder.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Enregistrement du formulaire et gestion des erreurs », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-button pour « Enregistrer ». Gardez-le actif et appliquez loading pendant la requête ; ne définissez pas disabled.
2. En cas de réussite, appelez SF.notify({status: 'success', title: 'Enregistré'}) et laissez la notification se fermer automatiquement.
3. En cas d’erreur de validation serveur, renseignez invalid et error-message pour chaque champ concerné et tabs.items[].errors pour les onglets correspondants. À partir de deux erreurs, placez sf-alert status="error" au-dessus du formulaire avec « Enregistrement impossible : N erreurs » et action-text="Aller à la première erreur". Reliez cette action à tabs.goToError() et placez le focus sur le résumé. Pour une seule erreur, placez-le directement sur le champ.
4. En cas de problème de connexion ou d’autorisation, appelez SF.notify({status: 'error', duration: 0, action: {label: 'Réessayer'}}). Conservez les modifications et affichez « Modifications non enregistrées » sous les boutons.
5. Si une autre personne a modifié l’enregistrement, placez sf-alert status="warning" au-dessus du formulaire avec « <nom> a modifié cet enregistrement à <heure> », action-text="Voir sa version" et secondary-action-text="Enregistrer ma version".
6. Placez « Annuler » après « Enregistrer », avec un espacement de 8 px, appearance="ghost" et scheme="on-surface". -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="Sections d’enregistrement" items='[{"id":"main","label":"Général"},{"id":"seo","label":"Recherche"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="Adresse de la page" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="Description pour la recherche" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="Enregistrer"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="Annuler"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'Enregistré'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `Non enregistré.: ${errors.length} Erreurs`);
        alert.setAttribute('action-text', 'À la première erreur.');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // Le propriétaire dessine la cadre progressivement.
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'Pas de sauvegarde : pas de connexion.', text: 'Les modifications sont restées sous forme..', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## Cas d’utilisation

- Larena enregistre les formulaires pour les nouvelles, les produits et les pages.
- Détails de l’enregistrement SIMAI Pro.
- E-mail brouillons et envoi.

## Points à retenir

Assemblez les champs, onglets et alertes comme dans l’exemple. La page fournit le résumé des erreurs, la gestion de la mise au point et l’avis de changement non enregistré.

## Voir aussi

- [Choisir le type de message](/fr/recipes/notify/which-message/)
- [Fiche détaillée](/fr/recipes/edit/record-card/)
- [Onglets](/fr/smart/navigation/tabs/), [Champ de texte](/fr/smart/forms/inputs/), [Alerte](/fr/smart/feedback/alert/)
