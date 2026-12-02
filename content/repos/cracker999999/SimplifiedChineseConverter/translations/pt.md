<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# Tradicional → Simplificado (Simplified Chinese Converter)

Converte caracteres em chinês tradicional em páginas da web para chinês simplificado com um clique, implementado com base em [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert).

## Funcionalidades
- Percorre todos os nós de texto visíveis da página e converte caracteres tradicionais para simplificados em lote.
- Suporta acionar a conversão com um clique pelo menu de userscript.
- Mantém a estrutura original da página da web, substituindo apenas o conteúdo textual.

## Instalação
1. Instale um gerenciador de userscripts como [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
2. Baixe o arquivo `simplified-chinese-converter.user.js` deste repositório.
3. Crie um novo script no gerenciador, cole o conteúdo e salve.

## Como usar
- Após instalar o script, clique no menu de scripts no canto superior direito do navegador e selecione "简" para converter todo o chinês tradicional da página atual para chinês simplificado com um clique.
- (Opcional) Se desejar um botão flutuante, remova o comentário de `addBtn();`.

## Como funciona
- Usa `TreeWalker` para percorrer todos os nós de texto visíveis da página, filtrando o conteúdo dentro de tags como `<script>`, `<style>` e `<code>`.
- Concatena todo o texto e envia para a [API ZhConvert](https://api.zhconvert.org/convert) para conversão.
- Substitui de volta na página o texto convertido para chinês simplificado na ordem original.

## Observações
- Aplica-se apenas ao conteúdo da página atual e não modifica os arquivos-fonte da página.
- Depende de uma API de terceiros; se o serviço estiver indisponível, não será possível converter.

## Licença
MIT
