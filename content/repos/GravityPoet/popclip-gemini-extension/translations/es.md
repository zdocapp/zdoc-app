<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/GravityPoet/popclip-gemini-extension) | 
[English](https://zdoc.app/en/GravityPoet/popclip-gemini-extension) | 
[Español](https://zdoc.app/es/GravityPoet/popclip-gemini-extension) | 
[français](https://zdoc.app/fr/GravityPoet/popclip-gemini-extension) | 
[日本語](https://zdoc.app/ja/GravityPoet/popclip-gemini-extension) | 
[한국어](https://zdoc.app/ko/GravityPoet/popclip-gemini-extension) | 
[Português](https://zdoc.app/pt/GravityPoet/popclip-gemini-extension) | 
[Русский](https://zdoc.app/ru/GravityPoet/popclip-gemini-extension) | 
[中文](https://zdoc.app/zh/GravityPoet/popclip-gemini-extension)


# Gemini PopClip Extension

Esta versión ha sido verificada con éxito: selecciona texto, haz clic en el icono y se abrirá automáticamente Gemini pegando la plantilla.

## Explicación técnica (por qué no se usa autorrelleno por URL)

No es culpa tuya: actualmente la versión para consumidores de Gemini (`gemini.google.com`) bloquea de forma nativa el rellenado previo de prompts mediante parámetros de URL (como `?q=` o `?prompt=`). Para lograr "saltar y rellenar con un clic", es necesario cambiar directamente a Google AI Studio —que sí admite esta función de forma oficial y nativa— o utilizar un script local del sistema operativo o una extensión del navegador para inyectar los datos.

### Hechos clave / Criterios

- Mecanismo de defensa en la versión de consumo: Por motivos de prevención de ataques Cross-Site Scripting (XSS) y abuso de la plataforma, Google eliminó la lógica de `gemini.google.com` que escribía parámetros externos de URL directamente en el cuadro de entrada. Si se incluyen parámetros de consulta desconocidos, la página puede truncarlos o ignorarlos automáticamente tras cargar.
- Disponible para desarrolladores: Google AI Studio mantiene la capacidad de autorrelleno por URL para desarrolladores y admite el salto con prellenado mediante `?prompt=`.

## Uso

1. Descarga e instala `Gemini.popclipextz`.
2. Selecciona texto en cualquier aplicación y haz clic en el icono de Gemini.
3. Se abrirá automáticamente `https://gemini.google.com/u/1/app`.
4. Se pegará automáticamente la siguiente plantilla en el cuadro de entrada:

```text
【原文】
<选中文本>

【问题】
```

5. Escribe tu pregunta debajo de `【问题】` y envíala.

## Notas de comportamiento

- No muestra ningún cuadro de diálogo de entrada.
- No envía el mensaje automáticamente.
- El pegado automático depende de los permisos de accesibilidad de macOS (PopClip).
- Si falla el pegado automático, la plantilla ya estará en el portapapeles y podrás pegarla manualmente con `Command+V`.
- Puedes desactivar la activación en la ventana de ajustes de PopClip (`excludedApps`).

## Descarga

- Releases: <https://github.com/GravityPoet/popclip-gemini-extension/releases>

## PR en el directorio oficial

- <https://github.com/pilotmoon/PopClip-Extensions/pull/1322>
