---
layout: "default"
lang: "en"
translation_key: "docs/TRANSLATING.md"
permalink: "/docs/TRANSLATING.html"
translation_status: "source"
content_version: "1.0"
title: "Internationalization and translation guide"
---
# Internationalization and translation guide

English is the common source language. Existing English workshops and shared technical assets stay under `projects/`, and guidance stays under `docs/`. Other languages mirror the documentation paths beneath `i18n/<BCP-47-language-tag>/`, for example `i18n/pt-BR/projects/secret_box/README.md`. Use `fr` for French, `es` for Spanish and `pt-BR` for Brazilian Portuguese. For India, start with the shared English content, and add local languages when volunteers identify a target audience and can maintain those translations.

## Translate an activity

1. Select the corresponding English Markdown file and check its latest revision. Use the existing activity template.
2. Edit the matching Markdown file in your locale. Keep identifiers and the pedagogical objectives unchanged, but localize examples and terminology naturally. Shared Scratch, Arduino, Docker and images stay in their original directories. Link to them using the canonical GitHub paths; do not make a second technical copy unless localization needs it.
3. Keep the YAML metadata: `translation_key` is the exact English path; `lang` is the locale; `permalink` is the localized website URL without the /ludigeeks base. Set `translation_status` to `pending` until a complete translation has been checked; use `published` for a complete translation and record any native-language review separately. Record `source_commit`, `source_blob`, `source_sha256`, `source_url`, `content_version`, `translation_version`, date and reviewer when available. `source_blob` identifies the original English Git blob (before the initial metadata migration) or the later English blob at the reviewed commit. Use semantic translation revisions; update the content version with substantive source changes. Older versions remain accessible in Git commits/tags/releases rather than duplicated folders.
4. Open a pull request. Run `python3 scripts/check_i18n.py`, check links and preview the page. The checker compares the SHA-256 of the current English body (excluding YAML metadata) and content version against each published translation. A changed English body or version flags an out-of-date translation; changes to the English source should bump the content version (even small changes can use e.g. 1.0.1). Never mark a placeholder as published. Recalculate the fingerprint from the reviewed source body (UTF-8, excluding the opening and closing YAML front matter) and save it under `source_sha256`. The reviewer should update `translation_status: outdated` when a warning identifies a stale translation.

## Site behavior

GitHub Pages uses Jekyll. English's historic URLs are kept, localized pages use /fr/, /es/ and /pt-BR/. The language menu links corresponding pages; an asterisk means the translation is pending. The English homepage detects the browser preference once; manual selection is saved locally. Deep links remain stable, and missing translations point to English. Add a language in `_data/languages.yml` and `assets/js/language.js`, then mirror the pages. No tracking or external translation service is required.

## Status and revision conventions

| Status | Meaning |
|---|---|
| pending | Placeholder or incomplete translation; not ready for a workshop. |
| published | Complete and published translation; community language review is tracked separately. |
| outdated | Needs synchronization with a newer English content version. |

See the [contribution guide](https://wocsa.github.io/ludigeeks/docs/HOW-TO-CONTRIBUTE.html) and [activity template](https://wocsa.github.io/ludigeeks/docs/TEMPLATE.html).

