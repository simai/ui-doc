---
title: "Opération de longue durée"
description: "Affichez la progression d’un import, d’une sauvegarde, de la création d’un site ou d’une compilation, puis présentez le résultat de l’opération."
---

# Opération de longue durée

L’importation d’un catalogue, une sauvegarde, la création d’un site, la génération de documentation ou un envoi groupé peuvent occuper le serveur plusieurs minutes ou plusieurs heures. Indiquez l’avancement, ce qu’il reste à traiter et le résultat final, même si l’utilisateur quitte la page.

## Exemple

Choisissez un scénario. Les boutons de la carte fonctionnent et la page répond comme un serveur le ferait. Pause suspend le travail, Minimise les mouvements de progression vers un panneau d’angle, et Annuler arrête le travail.

:::example {id="recipes/long-job/overview" label="Importation de marchandises" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Serveur fonctionne pendant des secondes à des heures, avec des marches ou un nombre « N de M » | Utilisez [Suivi d’une opération](/fr/smart/feedback/progress-run/) sur la page de travail, comme dans cette recette. |
| L’utilisateur quitte la page d’emploi pendant que le travail continue | Minimisez les mouvements de progression vers un panneau d’angle (`look="notice"`). Un toast indique le travail quand il finit. |
| Plusieurs tâches dans une table, comme les sauvegardes ou les envois | Utilisez `look="row"` dans une cellule de table pour une barre mince et « 62% · 3 min. » |
| Le travail affecte l’ensemble du produit, comme la maintenance ou une mise à niveau | Affichez également un [Bandeau système](/fr/smart/feedback/alert-bar/) avec un bouton Détails. |
| La quantité de travail est encore inconnue | Omit `total` pour une barre indéterminée. La même barre se remplit une fois le total connu. |

Utilisez un autre modèle dans les cas suivants:

- Pour les téléchargements avec progression connue par fichier, voir [Suivi du téléversement de fichiers](/fr/recipes/progress/file-upload-progress/).
- Pour les étapes que l’utilisateur effectue dans l’ordre, voir [Étapes](/fr/smart/navigation/steps/).
- Pour les tâches que l’utilisateur peut accomplir dans n’importe quel ordre, voir [Premiers pas](/fr/recipes/progress/onboarding-checklist/).
- Pour un résultat qui prend quelques minutes sans pas visibles, utilisez l’état de traitement de [Section vide.](/fr/recipes/progress/empty-state/).
- Pour une action de bouton d’une à trois secondes, définissez le propre état `loading` du bouton.

Évitez une boîte de dialogue de blocage, un pourcentage seul sans « N de M », ou des icônes d’état supplémentaires à côté de la carte. Le composant de progression explique déjà ce qui se passe.

## États

Utilisez le même composant pour chaque état. Le serveur rend la carte avec ses étapes et boutons immédiatement, en réservant sa hauteur finale sans porte-places de chargement séparé.

:::example {id="recipes/long-job/states" label="États" preview=sandbox}
:::

Désactiver Pause et Annuler en mode hors ligne car leurs commandes ne peuvent pas atteindre le serveur. Gardez la dernière progression connue à l’écran et expliquez ce qu’il faut vérifier au-dessus.

## Sur téléphone

La carte remplit la colonne. Les boutons s’enroulent à une ligne au-dessous de la progression. Sur téléphone, le panneau d’angle se déplace vers le bas et prend presque la largeur complète. Enveloppez les noms de fichiers en mots entiers. Ouvrez l’exemple plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/long-job/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Utiliser une densité compacte dans une interface admin. Le paramètre `data-sf-density="compact"` sur la racine de l’écran réduit le texte, les lignes d’étape et l’espacement par une seule étape. L’exemple montre une densité régulière sur la densité gauche et compacte sur la droite.

:::example {id="recipes/long-job/density" label="Densité" preview=sandbox}
:::

## Libellés

| Usage | Présentation conseillée | Éviter |
|:---|:---|:---|
| Titre | Nommer le travail et son sujet: « Importer des produits de November_prices.xlsx » ou « Back shop.test » | « Opération », « Tâche n°4812 » ou « S’il vous plaît attendez » |
| Progrès accomplis | « 4812 de 12 000 produits · 40% » et « Environ 6 min restant » | « 40% » seul ou « 5 min 47 sec restant » |
| Défaut partiel | « 18 lignes ne pouvaient pas être importées. Réparez-les et réessayez les lignes ratées. » | « Complété avec succès » lorsque certains éléments ont échoué |
| Défaut | Donnez la raison et une prochaine étape: « Insuffisante espace disque. Libérez 2 Go et réessayez. » | « Erreur 500 » ou « Quelque chose a mal tourné » |
| Message d’achèvement | Nommez le travail : « Importation de produit complétée par des erreurs ». | « Fait » |

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Rubrique et légende | [Suivi d’une opération](/fr/smart/feedback/progress-run/) | `label` nomme le travail en termes familiers, `caption` donne l’emplacement et le temps, et `heading-level` fixe son niveau dans le plan de la page. |
| Barre, « N de M · % » et durée approximative restante | [Suivi d’une opération](/fr/smart/feedback/progress-run/) | `value`, `total`, `unit` (formulaires séparés par `\|`) et `remaining` en millisecondes ou estimés à partir du taux de traitement |
| Compteurs en une seule rangée | [Suivi d’une opération](/fr/smart/feedback/progress-run/) | `counters` propriété: `{id, label, value, status, zero}` |
| Le journal des étapes et des étapes | [Suivi d’une opération](/fr/smart/feedback/progress-run/) | `steps` propriété et `step({id, state, value})` méthode. Ajouter les entrées de journal avec `chunk({text, step})`. |
| Pause, Annuler et Minimiser | [Suivi d’une opération](/fr/smart/feedback/progress-run/) | Utilisez `pausable` seulement lorsque le serveur peut faire une pause. Définissez `cancelable` et `minimizable` selon le cas. |
| Résultat avec résultat, première erreur et rapport | [Suivi d’une opération](/fr/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable`, `hideable`, et l’événement `sf-progress-run-report` |
| Panneau d’angle | Règle du style de page | Placez `look="notice"` dans un conteneur près du bord du port de vue. Minimisez et élargissez la présentation. |
| Message d’achèvement | [`SF.notify`](/fr/guide/functions/actions/notify/) | Définir `status` en fonction du résultat. La réussite rejette automatiquement. Les erreurs et les échecs partiels restent visibles jusqu’à ce que la décision soit rejetée. |

La page assemble le panneau d’angle. Le produit choisit sa position, son ombre et la façon de empiler plusieurs tâches.

## Accessibilité

- La carte est une région nommée par `label`. Son en-tête utilise `heading-level` et apparaît dans le plan de page.
- Nommez la barre de progression après le travail. Annoncez « paussé » pendant une pause. Omettez la valeur de progression jusqu’à ce que le total soit connu.
- Annoncez des changements d’état tels que pause, complet, complet avec des erreurs, et échoué à travers une page polie-propriétaire de la région en direct (`role="status"`), comme dans l’exemple. Évitez d’annoncer chaque mise à jour de pourcentage.
- Rendre le journal des étapes disponible sur demande sans annoncer automatiquement ses entrées.
- Ordre du clavier : en-tête → Pause → Annuler → Minimiser → Sortie. Après Minimiser, la page déplace la mise au point pour étendre dans le panneau d’angle.
- Identifiez les états avec des mots ainsi que la couleur. Utilisez la couleur d’avertissement pour les échecs partiels et vert seulement pour le plein succès.

## Bonnes pratiques

:::example {id="recipes/long-job/do-dont" label="Bonnes pratiques"}
:::

- **Précisez le résultat réel.** Si certaines opérations ont échoué, indiquez leur nombre dans un avertissement, présentez les premières erreurs et proposez « Réessayer les opérations en échec ».
- La pause n’est valable que lorsqu’elle est véritable. Appuyez sur le bouton « Pause » là où le serveur cesse réellement de fonctionner ; sinon, appuyer sur ce bouton sera vain.
- Une personne n’est pas une barrière. Le travail continue sans elle : se recroqueviller, quitter la page, revenir. Une fenêtre sur la page qui empêche de travailler n’est plus nécessaire.

## Exemple à copier pour une IA

Copier le bloc entier pour le balisage de progression et les règles pour le montage.

```html
<!-- Recette SIMAI Framework « Opération de longue durée », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-progress-run sur la page d’une opération exécutée par le serveur. Dans label, nommez-la avec les mots de l’utilisateur. Dans caption, indiquez le lieu et l’heure.
2. Exprimez value et total dans l’unité de travail. Dans unit, séparez les formes par « | ». Exprimez remaining en millisecondes ou calculez-le à partir de la cadence. Omettez total tant que la quantité est inconnue. La même barre passe de la progression indéterminée à la progression mesurée.
3. Dans steps, utilisez des entrées {id, title, state} avec les états waiting|running|done|failed|skipped. Actualisez une étape avec step({id, state, value}).
4. Appliquez pausable seulement si le serveur sait interrompre le traitement. Activez cancelable et minimizable selon le cas. Les événements sf-progress-run-pause, sf-progress-run-resume et sf-progress-run-cancel sont des demandes. La page définit run-state.
5. À la fin, donnez à run-state la valeur done, partial, failed ou cancelled. Pour un résultat partiel, associez partial à errors (les cinq premières erreurs), errors-total et retryable.
6. À réception de sf-progress-run-minimize, la page affiche look="notice" dans son propre panneau d’angle. À réception de sf-progress-run-expand, elle rétablit la vue complète.
7. Si l’utilisateur a quitté la page, signalez la fin via SF.notify en nommant l’opération. Une réussite disparaît automatiquement ; les erreurs et les résultats partiels restent visibles jusqu’à leur fermeture.
8. Annoncez les changements d’état dans une zone role="status" fournie par la page. Dans l’administration, appliquez data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="Importation de produits provenant de « Prix »._novembre.xlsx »" caption="Catalogue « Électronique  » · lancé dans 14:02"
    value="4812" total="12000" unit="produit|articles|produits" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "Lecture de fichier", "state": "done", "duration": 8200},
        {"id": "write", "title": "Enregistrement des articles", "state": "running"},
        {"id": "images", "title": "Images", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "Ajouté.", "value": 3610},
        {"id": "updated", "label": "Mise à jour", "value": 1202},
        {"id": "errors", "label": "{n} Erreur.|{n} Erreurs|{n} Aucune erreur.", "value": 0, "status": "error", "zero": "Aucune erreur."}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = 'Import en pause'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // La page le redirige vers son panneau dans le coin.
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | Importation de produits, sauvegardes, mises à jour |
| Docara | Construction de la documentation |
| SIMAI Pro Mail | Envoi |
| Panneau de commande du serveur | Création du site |

## Points à retenir

La page assemble le panneau d’angle à partir des composants existants.

## Voir aussi

- [Suivi d’une opération](/fr/smart/feedback/progress-run/) pour tous les paramètres des composants.
- [Suivi du téléversement de fichiers](/fr/recipes/progress/file-upload-progress/) pour les transferts de fichiers.
- [Premiers pas](/fr/recipes/progress/onboarding-checklist/) pour les tâches que les utilisateurs peuvent accomplir dans n’importe quel ordre.
- [Bandeau système](/fr/smart/feedback/alert-bar/) pour le travail qui affecte le produit entier.
