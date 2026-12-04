---
title: "Premiers pas"
description: "Indiquez les premières tâches à accomplir, le nombre de tâches terminées et le lien qui permet d’effectuer chacune d’elles dans l’ordre souhaité."
---

# Premiers pas

Après avoir installé un site, connecté SIMAI Pro ou créé un compte sur le portail, l’utilisateur peut choisir un thème, ajouter un logo, créer une page, connecter un domaine et inviter des collègues. Proposez ces tâches dans une liste qu’il peut parcourir dans l’ordre de son choix, avec un compteur des tâches terminées.

## Exemple

Cliquez sur une tâche inachevée pour la marquer dans l’exemple. Dans un produit, la ligne ouvre la tâche et le serveur la marque après le travail. La barre de progression et la mise à jour du compte « N sur M » s’affichent automatiquement. Le coche final affiche « Tout est prêt. »

:::example {id="recipes/onboarding-checklist/overview" label="Premiers pas" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Plusieurs tâches de configuration dans n’importe quel ordre | Utilisez une carte avec un [Liste](/fr/smart/content/list/), un nombre « N de M » et un [Barre de progression](/fr/smart/feedback/progress-bar/). |
| Une tâche ouvre une section sans contenu pour l’instant | Affiche un état vide de première utilisation avec un bouton primaire. Voir [Section vide.](/fr/recipes/progress/empty-state/). |
| Toutes les tâches sont terminées | Afficher « Tous ensemble » et Cacher la liste de contrôle immédiatement après le point de contrôle final. Omettre la liste de contrôle lors de la prochaine visite. |

Utilisez un autre modèle dans les cas suivants:

- Pour une séquence stricte, comme l’installation ou la commande, utilisez [Étapes](/fr/smart/navigation/steps/).
- Pour les travaux effectués par le serveur, voir [Opération de longue durée](/fr/recipes/progress/long-job/).
- Pour des conseils sur une partie d’un écran, utilisez un [Alerte](/fr/smart/feedback/alert/).

## États

:::example {id="recipes/onboarding-checklist/states" label="États" preview=sandbox}
:::

Afficher la liste d’installation aux administrateurs de site. Omettre entièrement pour les éditeurs et les invités. Un état d’accès refusé ajouterait un encombre inutile. Si une tâche conduit à une section restreinte, laissez cette section expliquer la restriction.

## Sur téléphone

La carte remplit la largeur, « 3 de 5 » reste à droite du titre, et la barre est située sous la description. Enveloppez les noms de tâches longues sans casser les mots. Alignez la liste de vérification en dessous de la liste à droite. Ouvrez l’exemple plein écran et sélectionnez un port de vue téléphonique.

:::example {id="recipes/onboarding-checklist/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Utiliser la densité compacte dans les interfaces admin et SIMAI Pro. Définissez `data-sf-density="compact"` sur la racine de l’écran pour réduire les lignes, le texte et la barre par une étape. L’exemple compare la densité régulière à gauche avec la densité compacte à droite.

:::example {id="recipes/onboarding-checklist/density" label="Densité" preview=sandbox}
:::

## Libellés

| Usage | Présentation conseillée | Éviter |
|:---|:---|:---|
| Titre | « Démarrer » ou « Par où commencer » | « Inboarding » ou « Setup assistant » |
| Tâche | Utiliser un verbe et un objet : « Ajouter un logo » ou « Connecter un domaine ». | « Logo » ou « Domaine » sans action claire |
| Deuxième ligne | Durée estimée, par exemple « 2 minutes » ou « terminée » | « Incomplète » ou « Requis! » |
| Progrès accomplis | « 3 sur 5 » | « 60% » pour une liste de cinq tâches |
| Achèvement | « Tout est prêt, votre site est en direct. » | « Félicitations! L’embarquement est terminé à 100 %. » |
| Masquer | « Cacher la liste de contrôle. » Pour la restaurer, utilisez Aide → Pour commencer. | « Ne plus jamais afficher » sans aucun moyen de restaurer la liste |

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Rubrique et « 3 de 5 » | Marquage de la page | Utilisez un titre au niveau de la carte. Donnez au compte une couleur muette et cachez-le aux lecteurs d’écran parce que la barre de progression l’annonce. |
| Une ligne expliquant le but | Texte | « Achèvez ces cinq tâches pour lancer votre site. Faites-les dans n’importe quel ordre. » |
| Progrès globaux | [Barre de progression](/fr/smart/feedback/progress-bar/) | Définir `value` à complet ÷ total × 100, ajouter `value-text="3 Sortie de 5 Tâches"` et `label`, et définir `status="success"` lorsque toutes les tâches sont terminées. |
| Tâches | [Liste](/fr/smart/content/list/) | Construire des lignes dans un script avec `text`, `supporting` et `icon`. Pour une tâche terminée, utilisez `check_circle` et « Done ». Pour une tâche à venir, utilisez `radio_button_unchecked` et une estimation du temps. Utilisez `sf-list-open` pour ouvrir la tâche. |
| Masquer | [Bouton](/fr/smart/actions/buttons/) | `appearance="ghost"` et `scheme="on-surface"` pour Cacher la liste de contrôle, disponible à tout moment |
| Section « Destination vide » | [État vide](/fr/smart/feedback/empty-state/) | `kind="first-use"`, le `icon` de la section, et une action comme Connecter un domaine |

Marquer une tâche complétée avec une icône et un mot dans sa ligne. Aucun état complété séparé n’est requis. Les utilisateurs peuvent distinguer la forme de l’icône et lire le mot sans compter sur la couleur.

## Accessibilité

- Utilisez un vrai cap de commencer et nommer la région de la carte avec `aria-labelledby`.
- La bande indique l’avancement sous le nom « Premiers pas », avec la signification suivante : « 3 sur 5 tâches ». Le chiffre « 3 sur 5 » est masqué pour le narrateur afin qu’il ne soit pas répété.
- Annoncez chaque nom de tâche et sa ligne de soutien, comme « Fait » ou « 2 minutes », de sorte que l’achèvement est transmis en mots.
- Utilisez une région polie en direct (`role="status"`) pour des mises à jour telles que « Fait: Ajoutez un logo. 4 sur 5. » Annoncez « Tous ensemble » poliment aussi bien.
- Ordre du clavier : `Tab` entre dans la liste, les flèches se déplacent entre les lignes, et `Enter` ouvre une tâche. Cacher la liste de contrôle vient ensuite. Après la cacher, déplacer la mise au point dans le message expliquant comment restaurer la liste.
- Utilisez une barre verte seulement pour « Tout est prêt ».

## Bonnes pratiques

:::example {id="recipes/onboarding-checklist/do-dont" label="Bonnes pratiques"}
:::

- Il est essentiel de se concentrer sur les résultats, pas sur les actions. Si l’ordre est primordial, il est nécessaire d’établir une liste avec des indications. Indiquer les étapes dans un ordre précis signifie que le domaine ne peut pas être connecté avant le logo.
- La réussite réside dans l’action. « 3 sur 5 », et non « 60 %» : cinq tâches accomplies, et non cent.
- **Signalez une seule fois la fin du parcours.** Affichez « Tout est prêt » au dernier élément coché. À la prochaine visite, retirez la liste au lieu de laisser une carte vide.
- Il est possible de masquer l’ensemble à tout moment. Pour masquer la liste, à tout moment, et pour la rétablir, via le menu d’aide.

## Exemple à copier pour une IA

Copier le bloc entier pour le balisage de la carte et les règles pour l’assembler.

```html
<!-- Recette SIMAI Framework « Premiers pas », version ui-1ed6b6c9a040.
Règles
1. Pour une série de tâches à accomplir dans un ordre libre, utilisez une carte avec sf-list et sf-progress-bar. Réservez sf-steps aux séquences imposées.
2. Donnez au titre le niveau de la carte. À côté, affichez discrètement « N sur M » avec aria-hidden="true" ; la barre annonce déjà la progression.
3. Dans sf-progress-bar, définissez value sur le nombre de tâches terminées divisé par le total, multiplié par 100. Utilisez « N tâches sur M » pour value-text et le nom de la carte pour label. Appliquez status="success" lorsque tout est terminé.
4. Dans chaque ligne de sf-list, text indique l’action et son objet. Pour une tâche terminée, utilisez l’icône check_circle et supporting « Terminé ». Pour une tâche restante, utilisez radio_button_unchecked et la durée estimée dans supporting. Ces indications suffisent sans nouvel état de ligne.
5. Ouvrez la tâche à réception de sf-list-open. Le serveur la marque comme terminée une fois le travail effectué.
6. Annoncez les changements dans une zone role="status" de la page, par exemple « Terminé : ajouter un logo. 4 sur 5. ».
7. Affichez « Tout est prêt » dès la dernière validation. À la prochaine visite, retirez la liste. Utilisez sf-button appearance="ghost" scheme="on-surface" pour « Masquer la liste ». Permettez de la rétablir depuis l’aide.
8. Si une tâche ouvre une rubrique vide, utilisez sf-empty-state kind="first-use" avec une action. Dans l’administration, appliquez data-sf-density="compact". -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">Premiers pas</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 Sortie de 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">Le site fonctionnera lorsque vous aurez accompli ces cinq tâches. L’ordre n’importe bien..</p>
  <sf-progress-bar value="60" label="Premiers pas" value-text="3 Sortie de 5 Tâches"></sf-progress-bar>
  <sf-list id="start-list" label="Tâches pour commencer."></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="Masquer la liste"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: 'Choisir un format.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'logo', text: 'Ajouter le logo.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'page', text: 'Créer la première page.', supporting: 'Terminé', icon: 'check_circle'},
    {id: 'domain', text: 'Connecter le domaine', supporting: '5 minutes', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Inviter ses collègues.', supporting: '1 une minute', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | Lancement du premier site |
| SIMAI Pro | Début |
| Portail simai.io | Par où commencer |

## Voir aussi

- [Liste](/fr/smart/content/list/) pour les lignes, les icônes et le texte supportant.
- [Barre de progression](/fr/smart/feedback/progress-bar/) pour l’achèvement et une valeur lisible par l’homme.
- [Première action dans une rubrique vide](/fr/recipes/progress/empty-state/) pour une destination de tâche.
- [Opération de longue durée](/fr/recipes/progress/long-job/) lorsque le serveur effectue le travail.
