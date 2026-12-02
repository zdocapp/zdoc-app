<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=de) | 
[English](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=en) | 
[Español](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=es) | 
[français](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=fr) | 
[日本語](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ja) | 
[한국어](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ko) | 
[Português](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=pt) | 
[Русский](https://www.readme-i18n.com/cracker999999/SimplifiedChineseConverter?lang=ru)

# Traditional to Simplified (Simplified Chinese Converter)

Convert Traditional Chinese characters on web pages into Simplified Chinese with one click, powered by [https://api.zhconvert.org/convert](https://api.zhconvert.org/convert).

## Features
- Traverses all visible text nodes on a web page and batch-converts Traditional Chinese characters to Simplified Chinese.
- Supports one-click conversion via the userscript menu.
- Preserves the original web page structure, replacing only text content.

## Installation
1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Download the `simplified-chinese-converter.user.js` file from this repository.
3. Create a new script in your script manager, paste the contents in, and save.

## Usage
- After installing the script, click the script menu icon in the top-right corner of your browser and select "简" to convert all Traditional Chinese text on the current page to Simplified Chinese with one click.
- (Optional) If you want a floating button, uncomment `addBtn();`.

## How It Works
- Uses `TreeWalker` to traverse all visible text nodes on the web page, filtering out content inside tags such as `<script>`, `<style>`, and `<code>`.
- Concatenates all text and sends it to the [ZhConvert API](https://api.zhconvert.org/convert) for conversion.
- Replaces the converted Simplified Chinese text back into the page in the original order.

## Notes
- Only affects the current page content and does not modify the web page source files.
- Relies on a third-party API; conversion will not work if the endpoint is unavailable.

## License
MIT
