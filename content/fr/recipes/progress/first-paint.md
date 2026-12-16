---
title: "Premier affichage d’une page"
description: "Rendez la structure de la page visible dès son ouverture grâce au menu fourni par le serveur et aux squelettes de chargement des listes et des tuiles."
---

# Premier affichage d’une page

Selon le réseau et le volume de données, une page d’administration, de courrier ou de chat peut s’ouvrir presque instantanément ou demander plusieurs secondes. Affichez le menu et l’en-tête dès le départ et réservez l’emplacement du contenu à venir pour éviter que la page se décale.

## Exemple

Choisissez une vitesse réseau pour recharger la section News. Son menu apparaît immédiatement. Les données remplacent la liste et les squelettes de tuiles sans déplacer la mise en page. Rafraîchir affiche les progrès sur le bouton lui-même.

:::example {id="recipes/first-paint/overview" label="Actualités" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| La forme des données entrantes est connue, comme les lignes, les carreaux ou les cartes | Placez un squelette dans l’espace que les données occuperont. |
| Le chargement dépasse parfois 0,3 seconde | Inclure un squelette dès le premier affichage. |
| Les données arrivent en parties | Remplacer le squelette de chaque pièce quand elle est prête. |
| Le serveur rend le menu et l’en-tête | Montrez-les dès le premier affichage sans squelettes. |
| Un bouton a démarré l’action | Afficher `loading` sur le bouton. |
| Une petite zone n’a pas de forme de contenu prévisible, comme une icône de fichier ou une ligne « Préparer le fichier... » | Utilisez un spinner marqué. |

Évitez un spinner qui remplit la page ou la section. Il masque la mise en page, laisse les utilisateurs incertains combien de temps à attendre, et permet à l’écran entier de changer quand les données arrivent.

## États

:::example {id="recipes/first-paint/states" label="États" preview=sandbox}
:::

Si le chargement prend plus de 10 secondes, ajoutez une ligne sous le squelette expliquant le travail, comme « Charger 12 400 enregistrements. Cela prendra environ une minute. »

## Sur téléphone

Effacer le menu dans un bouton et donner la liste de la largeur complète. Gardez le même squelette. Ouvrez l’exemple plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/first-paint/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Dans une liste d’administration compacte, donnez aux rangées de squelettes la même hauteur que les rangées de données et réduisez les deux ensemble.

:::example {id="recipes/first-paint/density" label="Densité" preview=sandbox}
:::

## Libellés

- Un squelette transporte le chargement à travers sa forme. Omettre le texte « Loading... ».
- Pour un spinner autonome, ajoutez une petite étiquette dans la couleur du texte supportant, comme « Préparer le fichier... ».
- Après 10 secondes, fournir une ligne de statut sous le squelette, comme « Perdre 12 400 enregistrements. Cela prendra environ une minute. »

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Menu | [Menu](/fr/smart/navigation/menu/) | Le serveur fournit le menu dès le premier affichage, sans squelette de chargement. |
| Lister le squelette en utilisant son propre état de chargement | [Liste](/fr/smart/content/list/) | Définir `loading`, fournir les données dans `items`, puis effacer `loading`. |
| squelette de tuile avec les mêmes dimensions que la tuile | [Squelette de chargement](/fr/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"` et `height` correspondant à la tuile (`var(--sf-e1)`) |
| Pouls | [Squelette de chargement](/fr/smart/feedback/skeleton/) | `animation="pulse"` (par défaut) |
| Bouton occupé | [Bouton](/fr/smart/actions/buttons/) | `loading` |
| Spinner dans une petite zone | [Indicateur de chargement](/fr/smart/feedback/spinner/) | `size="1/2"`, `label`, et texte adjacent |
| Liste vide et erreur | [État vide](/fr/smart/feedback/empty-state/) | `kind="first-use"`, `kind="error"` |

## Accessibilité

- Marquez la région de chargement comme occupée et masquez le squelette des lecteurs d’écran.
- Lorsque les données arrivent, garder la concentration en place sans faire d’annonce.
- Un bouton occupé annonce que le travail est en cours. Un spinner est une région de statut étiqueté.
- Arrêtez l’impulsion lorsque le système demande un mouvement réduit.

## Bonnes pratiques

:::example {id="recipes/first-paint/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- Le squelette est simplement un espace pour les données. Le nombre de lignes et la hauteur déterminent la taille du squelette.
- **Affichez le menu dès le premier rendu.** Le serveur le fournit directement. Réservez les lignes de squelette aux menus chargés par une requête distincte.
- L’indicateur de chargement doit être directement intégré à l’interface, sans éléments de type « chargement en cours » ou spinner.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Premier affichage d’une page », version ui-1ed6b6c9a040.
Règles
1. Générez le menu et l’en-tête côté serveur pour les rendre visibles dès le premier affichage. Un menu déjà rendu par le serveur n’a pas besoin de squelette.
2. Commencez avec sf-list loading. À la réception des données, affectez items, puis retirez loading.
3. Pour les tuiles et cartes, réservez leur emplacement avec sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)". Appliquez aria-busy="true" à la zone et aria-hidden au squelette.
4. Pour une opération lancée par un bouton, utilisez sf-button loading. Réservez sf-spinner avec un libellé aux petites zones dont la forme du contenu est inconnue. Évitez les indicateurs couvrant toute la page ou une rubrique entière.
5. Après 10 secondes, indiquez sous le squelette le traitement en cours et le temps d’attente prévu. -->
<sf-menu label="Rubriques d’administration" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="Actualités"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## Cas d’utilisation

- Larena sections administratives, listes, et aperçu.
- Listes de messages et conversations dans le courrier et la conversation SIMAI Pro.

## Points à retenir

Le squelette de la liste actuelle omet l’espace d’icônes et la deuxième ligne, de sorte qu’une ligne de chargement est légèrement plus courte qu’une ligne peuplée.

## Voir aussi

- [Squelette de chargement](/fr/smart/feedback/skeleton/), [Indicateur de chargement](/fr/smart/feedback/spinner/)
- [Section vide.](/fr/recipes/progress/empty-state/)
- [Suivi du téléversement de fichiers](/fr/recipes/progress/file-upload-progress/)
