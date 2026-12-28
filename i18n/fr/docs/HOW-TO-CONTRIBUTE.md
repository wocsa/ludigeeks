---
layout: "default"
lang: "fr"
translation_key: "docs/HOW-TO-CONTRIBUTE.md"
permalink: "/fr/docs/HOW-TO-CONTRIBUTE.html"
title: "Comment contribuer"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_blob: "b5026ac3ad36243ade6efe00e1e4c72d6fb71df3"
source_sha256: "887807ca6639b8f1c40982d8340cffe9f125f03ed8ab52797cc144e3d2bdb95a"
source_url: "https://wocsa.github.io/ludigeeks/docs/HOW-TO-CONTRIBUTE.html"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Comment contribuer

Pas besoin d’être développeur pour aider LudiGeeks. Améliorer une phrase, traduire un atelier ou ajouter une illustration plus claire est déjà une contribution.

## Commencer (sans ligne de commande)

1. [Connecte-toi à GitHub](https://github.com/login) ou crée un compte gratuit. Ouvre le [dépôt LudiGeeks](https://github.com/wocsa/ludigeeks).
2. Choisis le fichier à améliorer. Les ateliers anglais se trouvent dans `projects/` et les traductions dans `i18n/` (français : `fr`, espagnol : `es`, portugais brésilien : `pt-BR`). Clique sur le crayon (**Edit this file**).
3. Fais une petite modification et utilise **Preview** pour la vérifier. Clique sur **Commit changes…**, résume ta modification et choisis **Create a new branch for this commit and start a pull request**. Donne un nom explicite à ta branche, par exemple `translation/fr-secret-box`. Si GitHub te propose un *fork* (ta propre copie), accepte : tu pourras toujours proposer la modification à WOCSA.
4. Ouvre la **pull request** (PR), c'est-à-dire ta proposition de modification à faire relire. Vérifie que la destination est `wocsa/ludigeeks`, branche `master`, et que la source est ta propre branche, pas `master`. Explique ce que tu as changé et pourquoi ; précise la langue s'il s'agit d'une traduction.
5. L'équipe relit ta proposition. Réponds aux commentaires et corrige **la même branche** si nécessaire : la PR se met à jour toute seule. Après validation, un responsable du projet intègre la modification. Tu n’as pas à le faire toi-même.

## Bonnes pratiques
- Ne travaille jamais directement sur `master` ; utilise une branche et une PR par sujet.
- Garde le sens et les objectifs pédagogiques de l'original. Utilise des formulations naturelles et vérifie la terminologie.
- Écris en Markdown (texte simple). Vérifie les titres, tableaux, liens et images dans l'aperçu.
- Laisse les images et les programmes communs à leur emplacement actuel ; mets des liens vers ces fichiers. Ajoute une image spécifique à une langue uniquement si elle est différente et décris-la de manière accessible. Ne recopie pas toutes les images.
- Vérifie les liens, l'orthographe et les consignes. Pour traduire, suis le [guide des traductions](https://wocsa.github.io/ludigeeks/fr/docs/TRANSLATING.html) et indique la révision source. En cas de doute, demande conseil plutôt que de déclarer la fiche relue.
- N'ajoute jamais de mots de passe, de clés API, de données personnelles ou de photos que tu n'as pas le droit de publier.
- LudiGeeks est open source sous [licence GNU GPL v3](https://github.com/wocsa/ludigeeks/blob/master/LICENSE). Ne propose que des éléments que tu as le droit de partager conformément à la licence applicable, en conservant les crédits et attributions.
- Pour une question ou une idée, tu peux commencer par créer une [issue](https://github.com/wocsa/ludigeeks/issues) au lieu de modifier des fichiers.

Consulte le [guide détaillé des contributions](https://wocsa.github.io/ludigeeks/fr/docs/CONTRIBUTE.html) et le [tutoriel GitHub](https://docs.github.com/fr/pull-requests/get-started/pull-request-quickstart) si tu as besoin de plus de détails.
