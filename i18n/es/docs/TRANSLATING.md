---
layout: "default"
lang: "es"
translation_key: "docs/TRANSLATING.md"
permalink: "/es/docs/TRANSLATING.html"
title: "Guía de traducción"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_blob: "f10db3b589ec37399d233e4a506826fe666a3809"
source_sha256: "61383809e616b7725cb6bfd9a0204d5fa9fa2ac03cd77f88270224fdebd8a953"
source_url: "https://wocsa.github.io/ludigeeks/docs/TRANSLATING.html"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Guía de internacionalización y traducción

El inglés es el idioma fuente común. Las actividades en inglés y los recursos técnicos compartidos permanecen en `projects/`; las guías, en `docs/`. Los demás idiomas reproducen las rutas de los documentos bajo `i18n/<código de idioma BCP 47>/`, por ejemplo `i18n/es/projects/secret_box/README.md`. Usa `fr` para el francés, `es` para el español y `pt-BR` para el portugués de Brasil. En la India, comienza con el inglés compartido y añade idiomas locales cuando haya voluntarios que identifiquen al público y puedan mantener las traducciones.

## Traducir una actividad
1. Selecciona el archivo Markdown en inglés correspondiente y comprueba su revisión más reciente. Usa la plantilla de actividad existente.
2. Edita el archivo Markdown correspondiente en tu idioma. Conserva los identificadores y objetivos pedagógicos, pero adapta los ejemplos y la terminología con naturalidad. Scratch, Arduino, Docker y las imágenes compartidas permanecen en sus rutas originales. Enlázalos; no crees copias específicas del idioma salvo cuando sean realmente necesarias.
3. Conserva los metadatos YAML al principio del archivo. `translation_key` es la ruta exacta del archivo inglés; `lang` es el código de idioma; `permalink` es la ruta web localizada sin la base /ludigeeks. Mantén `translation_status: pending` mientras la traducción esté incompleta y usa `published` tras revisarla. Registra `source_commit`, `source_blob`, `source_sha256`, `source_url`, `content_version`, `translation_version`, la fecha y quién la revisó cuando se conozcan. `source_blob` identifica el archivo inglés exacto revisado. `source_sha256` es la huella del contenido inglés en UTF-8 sin la cabecera YAML. Actualiza las versiones cuando haya cambios relevantes. Las versiones anteriores se conservan en el historial Git, las etiquetas y las publicaciones.
4. Abre una pull request. Comprueba los enlaces y la vista previa. El control automático (o `python3 scripts/check_i18n.py` si trabajas en local) compara la huella y la versión de la fuente con cada traducción; las advertencias indican traducciones que necesitan revisión. No marques un archivo vacío como publicado. Usa `outdated` cuando sea necesario actualizarlo. Si no sabes calcular la huella, pide ayuda al responsable del proyecto.

## Funcionamiento del sitio
GitHub Pages utiliza Jekyll. Se conservan las URL históricas en inglés; las páginas localizadas usan /fr/, /es/ o /pt-BR/. El selector mantiene la página visitada; un asterisco indica que la traducción está en preparación. La página inicial en inglés detecta el idioma del navegador y recuerda la elección manual. Los enlaces directos permanecen estables y se ofrece el inglés cuando no existe traducción. Para añadir un idioma, inclúyelo en `_data/languages.yml` y `assets/js/language.js`, y reproduce las rutas de las páginas. No se necesita un servicio de traducción externo ni seguimiento de la navegación.

## Estados y revisiones
| Estado | Significado |
|---|---|
| pending | Traducción incompleta; no está lista para facilitar la actividad. |
| published | Traducción completa y publicada; se recomienda la revisión local. |
| outdated | Necesita sincronizarse con una fuente inglesa más reciente. |

Consulta la [guía de contribución](https://wocsa.github.io/ludigeeks/es/docs/HOW-TO-CONTRIBUTE.html), la [guía detallada](https://wocsa.github.io/ludigeeks/es/docs/CONTRIBUTE.html) y la [plantilla de actividad](https://wocsa.github.io/ludigeeks/es/docs/TEMPLATE.html).
