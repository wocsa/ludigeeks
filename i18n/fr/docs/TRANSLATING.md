---
layout: "default"
lang: "fr"
translation_key: "docs/TRANSLATING.md"
permalink: "/fr/docs/TRANSLATING.html"
title: "Guide de traduction"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_blob: "f10db3b589ec37399d233e4a506826fe666a3809"
source_sha256: "61383809e616b7725cb6bfd9a0204d5fa9fa2ac03cd77f88270224fdebd8a953"
source_url: "https://wocsa.github.io/ludigeeks/docs/TRANSLATING.html"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Internationalisation et guide de traduction

L’anglais est la langue source commune. Les ateliers anglais existants et les ressources techniques partagées restent sous `projects/`, les guides sous `docs/`. Les autres langues reproduisent les chemins des documents sous `i18n/<code de langue BCP 47>/` : par exemple `i18n/fr/projects/secret_box/README.md`. Utilise `fr` pour le français, `es` pour l’espagnol et `pt-BR` pour le portugais du Brésil. Pour l’Inde, commence avec l’anglais, puis ajoute des langues locales quand des bénévoles identifient le public et peuvent maintenir les traductions.

## Traduire une activité
1. Choisis le fichier Markdown anglais correspondant et vérifie sa dernière révision. Utilise le modèle d’activité existant.
2. Modifie le fichier Markdown correspondant dans ta langue. Garde les identifiants et objectifs pédagogiques, mais adapte les exemples et termes de manière naturelle. Les programmes Scratch, Arduino, Docker et les images restent à leurs emplacements d’origine. Mets des liens vers ces fichiers ; ne crée une copie propre à la langue que si elle est réellement nécessaire.
3. Conserve les métadonnées YAML situées au début de la fiche. `translation_key` est le chemin exact du fichier anglais ; `lang` est le code de langue ; `permalink` est le chemin localisé sans la base /ludigeeks. Garde `translation_status: pending` tant que la traduction n’est pas complète ; utilise `published` après relecture. Renseigne `source_commit`, `source_blob`, `source_sha256`, `source_url`, `content_version`, `translation_version`, la date et le relecteur lorsqu’ils sont connus. `source_blob` identifie le fichier anglais exact de la révision relue ; `source_sha256` est l'empreinte du contenu anglais UTF-8, hors en-tête YAML. Actualise les numéros de version à chaque modification pertinente. Retrouve les anciennes versions dans l’historique Git, les tags ou les releases.
4. Ouvre une pull request. Vérifie les liens et l’aperçu. Le contrôle automatique (ou `python3 scripts/check_i18n.py` si tu travailles en local) compare l’empreinte et la version de chaque source avec les traductions ; un avertissement signale une traduction à synchroniser. Ne marque jamais un emplacement vide comme publié. Lorsque nécessaire, utilise le statut `outdated` et demande une relecture. Si tu ne sais pas calculer l’empreinte, le responsable du projet peut t’aider.

## Fonctionnement du site
GitHub Pages utilise Jekyll. Les anciennes URL anglaises sont préservées ; les URL localisées commencent par /fr/, /es/ ou /pt-BR/. Le sélecteur conserve la page consultée ; un astérisque indique une traduction en préparation. L’accueil anglais détecte la langue du navigateur, puis mémorise le choix manuel. Les liens directs restent stables. En cas de traduction indisponible, la version anglaise reste accessible. Pour ajouter une nouvelle langue, renseigne `_data/languages.yml` et `assets/js/language.js`, puis reproduis les chemins des pages. Aucun service de traduction externe ni suivi de navigation n’est nécessaire.

## Statut et révisions
| Statut | Signification |
|---|---|
| pending | Traduction incomplète ; non utilisable pour animer l’atelier. |
| published | Traduction complète et publiée ; les relectures locales sont encouragées. |
| outdated | Traduction à synchroniser avec une source anglaise plus récente. |

Consulte le [guide de contribution](https://wocsa.github.io/ludigeeks/fr/docs/HOW-TO-CONTRIBUTE.html), le [guide détaillé](https://wocsa.github.io/ludigeeks/fr/docs/CONTRIBUTE.html) et le [modèle d’activité](https://wocsa.github.io/ludigeeks/fr/docs/TEMPLATE.html).
