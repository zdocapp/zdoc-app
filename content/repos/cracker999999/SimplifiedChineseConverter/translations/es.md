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

Convierte caracteres chinos tradicionales en páginas web a chino simplificado con un solo clic, basado en [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert).

## Funciones
- Recorre todos los nodos de texto visibles de la página web y convierte en lote los caracteres tradicionales a chino simplificado.
- Admite activar la conversión con un clic desde el menú de scripts de usuario.
- Mantiene la estructura original de la página web y reemplaza únicamente el contenido de texto.

## Instalación
1. Instala un gestor de scripts de usuario como [Tampermonkey](https://www.tampermonkey.net/) o [Violentmonkey](https://violentmonkey.github.io/).
2. Descarga el archivo `simplified-chinese-converter.user.js` de este repositorio.
3. Crea un nuevo script en el gestor, pega el contenido y guárdalo.

## Uso
- Tras instalar el script, haz clic en el menú del script en la esquina superior derecha del navegador y selecciona «简» para convertir con un clic todo el chino tradicional de la página actual a chino simplificado.
- (Opcional) Si deseas un botón flotante, quita el comentario de `addBtn();`.

## Funcionamiento principal
- Utiliza `TreeWalker` para recorrer todos los nodos de texto visibles de la página web, filtrando el contenido dentro de etiquetas como `<script>`, `<style>` y `<code>`.
- Une todo el texto y lo envía a la [API de ZhConvert](https://api.zhconvert.org/convert) para su conversión.
- Vuelve a reemplazar en la página el texto convertido a chino simplificado en el orden original.

## Notas
- Solo tiene efecto sobre el contenido de la página actual y no modifica los archivos fuente de la web.
- Depende de una API de terceros; si el servicio no está disponible, no podrá realizarse la conversión.

## Licencia
MIT
