---
title: "Bandeau système"
description: "Signalez un événement qui concerne toute l’application dans un bandeau placé au-dessus de son contenu."
---

# Bandeau système

Une licence qui arrive à échéance, une maintenance ou un problème de paiement peut concerner tout le produit. Placez un seul bandeau au-dessus de l’en-tête pour expliquer les conséquences et proposer l’action à entreprendre, quelle que soit la page ouverte.

## Exemple

Choisissez ce que le serveur rapporte. La barre affiche l’avis le plus sévère et prend sa couleur. « 3 autres » ouvre les avis restants. Marquer comme l’a lu supprime l’avertissement.

:::example {id="recipes/system-bar/overview" label="Panneau de commande du serveur" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Quand l’utiliser

| Que s’est-il passé ? | Où le montrer |
|:---|:---|
| Une condition de produit ou de serveur nécessite une action, comme une licence expirant, un espace disque bas ou un site non sensible | Barre au-dessus de l’en-tête |
| Une condition affecte une page ou une section, comme une section en lecture seule ou des enregistrements filtrés | Un [Alerte](/fr/smart/feedback/alert/) au début de la page |
| L’action de l’utilisateur a réussi ou échoué, comme enregistrer un enregistrement ou envoyer un message | [Notification temporaire](/fr/smart/feedback/toast/) |
| Un historique des événements et qui a accompli chaque action | Centre de notification dans le menu admin |

Gardez la barre aussi longtemps que la condition persiste. Par exemple, gardez-la pendant que le disque est plein. Utilisez un contrôle séparé pour le consentement des cookies. Voir [Choisir le type de message](/fr/recipes/notify/which-message/) pour d’autres placements.

## Variantes

### Entretien prévu

Annoncez la maintenance à l’avance avec un avis d’information. Marquez comme lu le cache pendant une journée. Une heure avant le début de la maintenance, il réapparaît et reste visible. Activez Marque comme lu, puis avancez l’horloge.

:::example {id="recipes/system-bar/variants" label="Entretien prévu" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## États

Tous les états utilisent la même barre avec des listes différentes. Jusqu’à ce que le serveur fournisse la liste, la barre est absente. Elle apparaît au-dessus de l’en-tête sans déplacer le contenu ci-dessous.

- Tout va bien. La liste est vide – il n’y a pas de lignes, elle ne prend pas de place. Il n’y a pas de « tout va bien » explicite.
- **Premier plan.** Le serveur affiche une liste sur la page, ce qui génère la barre immédiatement. Si la liste arrive plus tard, la barre apparaît et est annoncée par une voix.
- Impossible de déterminer l’état. Aucune ligne n’est tracée : problème de chargement – pas un défaut du produit. Enregistrement – dans le journal de la page.

:::example {id="recipes/system-bar/states" label="États" preview=sandbox}
:::

## Sur téléphone

Les boutons se déplacent sous le texte et s’alignent avec son début. L’espace sous le dernier bouton correspond à l’espace au-dessus de l’icône. Ouvrez l’exemple en plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/system-bar/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Dans l’interface d’administration, définissez `data-sf-density="compact"` sur la racine pour réduire le texte de la barre, l’espacement et les boutons d’une étape avec le reste de l’écran.

:::example {id="recipes/system-bar/density" label="Densité" preview=sandbox}
:::

## Libellés

| Situation actuelle | Présentation conseillée | Éviter |
|:---|:---|:---|
| Licence | « Votre licence SIMAI Pro expire le 30 novembre. Vous cesserez de recevoir des mises à jour après cette date. » · « Renouveler » | « Attention ! Permis ! » |
| Disque | « Le disque est plein à 98 %. Les sites cesseront d’enregistrer des fichiers et des bases de données. » · « Libérez l’espace » | Erreur de disque |
| Site | « boutique.example n’a pas répondu pendant 12 minutes. » · « Open site » | « Site non disponible (code 502) » |
| Entretien | « Le panneau sera indisponible lors de l’entretien prévu le 16 novembre de 02h00 à 03h00 heure de Moscou. » | « Maintenance!!! » |
| Repère | Marquer comme indiqué | « Marque que tu as vu ça » |

Décrivez ce qui s’est passé et ses conséquences. Nommez l’action sur le bouton. Évitez les marques d’exclamation et les codes d’erreur.

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Barre pleine largeur avec un fort remplissage au-dessus de l’en-tête | [Bandeau système](/fr/smart/feedback/alert-bar/) | Utilisez `size="1/2"` dans l’interface d’administration et `size="1"` sur un site. `label` nomme la région. |
| Message le plus sévère d’abord | [Bandeau système](/fr/smart/feedback/alert-bar/) | `items[].level` dans l’ordre: `error`, `warning`, `info`. Les nouveaux éléments viennent en premier par `time` dans chaque niveau. |
| Bouton d’action et marque comme lue | [Bandeau système](/fr/smart/feedback/alert-bar/) | `action: {label, href}`, `acknowledge: {label: 'Lu.'}`. Utilisez des boutons de hauteur basse. |
| « Plus N » | [Bandeau système](/fr/smart/feedback/alert-bar/) | Apparaît automatiquement lorsque plus d’un avis existe. |
| Gardez les erreurs visibles | [Bandeau système](/fr/smart/feedback/alert-bar/) | Un élément avec `level: 'error'` n’a que Minimiser. Il n’a ni reconnaissance ni bouton de fermeture. |
| Cacher l’entretien prévu pendant une journée | Page | Sur `sf-alert-bar-acknowledge`, entreposer le délai de péremption: un jour à partir de maintenant ou une heure avant l’entretien, selon le premier. |
| Commutateur dans l’exemple | [Sélecteur segmenté](/fr/smart/actions/segmented/) | Pour démontrer seulement les états |

## Accessibilité

- La barre est une région nommée « Avis importants » (`label`). Elle n’est pas annoncée sur la charge initiale.
- Une nouvelle erreur est annoncée immédiatement. D’autres nouvelles notifications sont annoncées poliment. La barre laisse la mise au point en place.
- Commande de clavier : bouton d’action, marquez comme lus, Plus N, puis Minimisez. Entrez et espacez les commandes activer. Esc ferme la liste Plus N et retourne la mise au point à son bouton.
- Indiquez la gravité en mots comme « Erreur » ou « Avertissement » ainsi qu’avec la couleur.

## Bonnes pratiques

- Une seule ligne par produit. Plusieurs messages – une seule ligne comprenant le plus important et « Plus », plutôt qu’une accumulation de lignes.
- **Réservez le bandeau à l’état du produit.** Pour le résultat d’une action, tel que « Enregistré » ou « Échec de l’envoi », utilisez une notification temporaire.
- L’erreur n’est pas cachée. Tant que le disque est plein, l’indicateur reste fixe ; il ne peut être que défilé.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Bandeau système », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-alert-bar pour un état qui concerne tout le produit et demande une action. Conservez-le tant que la situation persiste. Pour un problème limité à la page, utilisez sf-alert ; pour un retour après une action, sf-toast.
2. Placez un seul bandeau au-dessus de l’en-tête, avec size="1/2" dans l’administration ou size="1" sur un site. Définissez label="Notifications importantes".
3. Utilisez items: {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: 'Marquer comme lu'}}. Affichez d’abord l’élément le plus grave ; regroupez les autres sous « N autres ».
4. Pour une erreur, omettez acknowledge. L’utilisateur peut uniquement réduire l’annonce.
5. Pour une maintenance programmée, traitez sf-alert-bar-acknowledge en masquant l’avis jusqu’à min(maintenant + 24 heures, début − 1 heure). Dans l’heure précédant le début, affichez-le sans acknowledge.
6. Expliquez ce qui se passe et ses conséquences. Nommez le bouton par un verbe ; évitez les points d’exclamation et les codes d’erreur. -->
<sf-alert-bar id="system-bar" size="1/2" label="Important avis."></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: '16 Novembre avec 02:00 jusqu’à 03:00 Moscou : travaux prévus : la dalle sera indisponible..'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'Le disque est plein. 98 %: Les sites cesseront de stocker les fichiers et les bases de données..', source: 'Serveur', action: {label: 'Libérer de l’espace.', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'Licence SIMAI Pro Il se termine. 30 novembre.', action: {label: 'Prolonger', href: '/licence'}, acknowledge: {label: 'Lu.'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: 'Lu.'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## Cas d’utilisation

- Panneau serveur SIMAI Pro pour les problèmes de licence, de disque ou de disponibilité du site.
- Interface Larena pour les licences, les périodes d’essai et les avis de maintenance.
- Sites clients pour l’entretien et les pannes, avec `size="1"`.

## Points à retenir

La liste More N s’étend sous la barre dans le flux de page et pousse le contenu vers le bas. Pour de nombreux événements que les utilisateurs peuvent lire plus tard, utilisez le centre de notification, qui ouvre un panneau sur la page.

## Voir aussi

- [Bandeau système](/fr/smart/feedback/alert-bar/) composant
- [Choisir le type de message](/fr/recipes/notify/which-message/)
- [Alerte](/fr/smart/feedback/alert/), [Notification temporaire](/fr/smart/feedback/toast/)
