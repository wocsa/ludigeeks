---
layout: "default"
lang: "pt-BR"
translation_key: "docs/TRANSLATING.md"
permalink: "/pt-BR/docs/TRANSLATING.html"
title: "Guia de tradução"
translation_status: "published"
content_version: "1.0"
translation_version: "1.0.0"
source_blob: "f10db3b589ec37399d233e4a506826fe666a3809"
source_sha256: "61383809e616b7725cb6bfd9a0204d5fa9fa2ac03cd77f88270224fdebd8a953"
source_url: "https://wocsa.github.io/ludigeeks/docs/TRANSLATING.html"
translated_on: "2026-12-28"
review_status: "community-review-pending"
---
# Guia de internacionalização e tradução

O inglês é o idioma de origem comum. As atividades em inglês e os recursos técnicos compartilhados permanecem em `projects/`; os guias, em `docs/`. Os outros idiomas reproduzem os caminhos da documentação em `i18n/<código de idioma BCP 47>/`, por exemplo `i18n/pt-BR/projects/secret_box/README.md`. Use `fr` para francês, `es` para espanhol e `pt-BR` para português do Brasil. Para a Índia, comece com o inglês compartilhado e acrescente idiomas locais quando voluntários identificarem o público-alvo e puderem manter as traduções.

## Traduzir uma atividade
1. Selecione o arquivo Markdown em inglês correspondente e confira sua revisão mais recente. Use o modelo de atividade existente.
2. Edite o arquivo Markdown correspondente no seu idioma. Preserve os identificadores e objetivos pedagógicos, mas adapte os exemplos e a terminologia de maneira natural. Scratch, Arduino, Docker e imagens compartilhadas permanecem nos caminhos originais. Use links para esses arquivos; só crie uma cópia específica do idioma se for realmente necessária.
3. Preserve os metadados YAML no início da ficha. `translation_key` é o caminho exato do arquivo em inglês; `lang` é o código de idioma; `permalink` é o caminho localizado sem a base /ludigeeks. Mantenha `translation_status: pending` enquanto a tradução estiver incompleta; use `published` após a revisão. Registre `source_commit`, `source_blob`, `source_sha256`, `source_url`, `content_version`, `translation_version`, data e pessoa revisora quando disponíveis. `source_blob` identifica o arquivo inglês na revisão analisada; `source_sha256` é a impressão digital do conteúdo inglês em UTF-8, sem o cabeçalho YAML. Atualize as versões quando houver alterações relevantes. As versões anteriores ficam no histórico do Git e nas tags/releases.
4. Abra uma pull request. Confira os links e a visualização. A verificação automática (ou `python3 scripts/check_i18n.py` se trabalhar localmente) compara a impressão digital e a versão da origem com cada tradução; avisos indicam traduções que precisam de atualização. Nunca marque uma ficha vazia como publicada. Use `outdated` quando necessário. Se não souber calcular a impressão digital, peça ajuda a um responsável pelo projeto.

## Funcionamento do site
O GitHub Pages usa Jekyll. Os endereços históricos em inglês são preservados; as páginas localizadas usam /fr/, /es/ ou /pt-BR/. O seletor mantém a página consultada; o asterisco indica tradução em preparação. A página inicial em inglês detecta o idioma do navegador e lembra a escolha manual. Os links diretos continuam estáveis; quando não há tradução, a versão inglesa permanece acessível. Para acrescentar um idioma, cadastre-o em `_data/languages.yml` e `assets/js/language.js` e reproduza os caminhos das páginas. Não é necessário nenhum serviço externo de tradução ou rastreamento.

## Status e revisões
| Status | Significado |
|---|---|
| pending | Tradução incompleta; ainda não está pronta para orientar uma atividade. |
| published | Tradução completa e publicada; recomenda-se revisão pelo público local. |
| outdated | Precisa ser sincronizada com uma versão em inglês mais recente. |

Consulte o [guia de contribuição](https://wocsa.github.io/ludigeeks/pt-BR/docs/HOW-TO-CONTRIBUTE.html), o [guia detalhado](https://wocsa.github.io/ludigeeks/pt-BR/docs/CONTRIBUTE.html) e o [modelo de atividade](https://wocsa.github.io/ludigeeks/pt-BR/docs/TEMPLATE.html).
