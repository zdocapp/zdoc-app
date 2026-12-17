#  <p align="center"> Apollo </p>

<p align="center"> Una mascota digital a la que alimentas completando tus puzzles o rachas diarias, con una mejor gestión web. Añade rachas como Wordle, Connections o Krillion con un enlace y una hora de publicación, márcalas como completadas y mantén feliz a Apollo. </p>

<div align="center">
<a href="https://apollostreak.netlify.app"> 
<img src="https://img.shields.io/badge/%F0%9F%9A%80-Website-orange" alt="Sitio web"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/Malaikalolz/Apollo?color=orange" alt="Último commit"> 
</a> 
 <a href="https://github.com/stars/Malaikalolz/Apollo/"> 
<img src="https://img.shields.io/github/stars/Malaikalolz/Apollo?color=orange" alt="Estrellas en GitHub"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/network/members"> 
<img src="https://img.shields.io/github/forks/Malaikalolz/Apollo?color=orange" alt="Forks en GitHub"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/Malaikalolz/HISOL?color=yellow" alt="Licencia"> 
</a>
</div>
<div align="center">
<a href="https://zdoc.app/de/Malaikalolz/Apollo">Deutsch</a> | 
  <a href="https://zdoc.app/es/Malaikalolz/Apollo">Español</a> | 
  <a href="https://zdoc.app/fr/Malaikalolz/Apollo">Français</a> | 
  <a href="https://zdoc.app/ja/Malaikalolz/Apollo">日本語</a> | 
  <a href="https://zdoc.app/ko/Malaikalolz/Apollo">한국어</a> | 
  <a href="https://zdoc.app/pt/Malaikalolz/Apollo">Português</a> | 
  <a href="https://zdoc.app/ru/Malaikalolz/Apollo">Русский</a> | 
  <a href="https://zdoc.app/zh/Malaikalolz/Apollo">中文</a>
</div>
<p align="center">
  <img src="https://github.com/user-attachments/assets/c63d6eb3-db8f-47d7-8122-483fe5992056" width="250" alt="Logotipo">
</p>
</div>
</div>

</div>


## 📜 Introducción

Apollo es tu gestor de rachas diarias que funciona como una mascota web de rachas, fácilmente accesible. Puedes añadir cualquier enlace a cualquier racha, y Apollo te lo recordará a diario, así que no necesitas abrir varios navegadores ni mantener una carpeta de marcadores con todas tus rachas. Apollo está cambiando las mañanas de los universitarios y estudiantes al ser alimentado cada día. Hay una sección de actividad dedicada que muestra cuántas rachas has completado.

1. Se adapta a la zona horaria del usuario y a la hora de reinicio
2. Lleva el seguimiento de tus rachas
3. Una mascota de fuego simpática y adorable, como de barrio

</div>
</div>

## 🔎 Filosofía
Creemos que no deberías tener 20 pestañas abiertas o guardadas en marcadores cada día solo para saber dónde están tus rachas; Apollo es un gestor eficiente de tareas/rachas que hace el trabajo principal de guardar tus rachas en un único lugar, sin necesidad de esas webs que reúnen «todos los juegos diarios» pero no se pueden personalizar a tu gusto.
</div>
</div>
</div>

## 🎚️ Características
- Añade cualquier racha con un enlace, además de una cuenta atrás en vivo hasta el próximo puzzle
- Barra de felicidad y estados de ánimo: Apollo tiene hambre, se pone triste o se enfada cuando las rachas quedan sin completar, y duerme o se relaja cuando todo está hecho
- Personaje SVG articulado: parpadea, bosteza, se rasca la cabeza, usa el móvil, deambula por la página, cuenta chistes y muestra burbujas de sueños
- Récords de mejores rachas y una cuadrícula de actividad naranja al estilo GitHub (con meses y días de la semana etiquetados)
- Botón «Pick a Streak», Apollo arrastrable y lluvia de fuego con paraguas cuando todo está completado
- Interruptor de luz en la pared para el modo claro/oscuro al que Apollo reacciona
- Se bloquean los enlaces y nombres duplicados; todo se guarda en el navegador (localStorage)
</div>
</div>
</div>


</div>

## 🔥 Accede a Apollo

Accede a Apollo con el siguiente enlace 👉 <a href="https://apollostreak.netlify.app/">Accede aquí al sitio web en vivo</a>
</div>

## 🗺️ Hoja de ruta
>Ten en cuenta que esto no es oficial, son solo posibilidades
</div>

Si Apollo se populariza, empezará a recibir nuevas implementaciones, como cambios de color según la duración de la racha. Apollo tendrá ropa y accesorios personalizables. También hay planeadas reacciones ajustadas al clima para el futuro, además de más chistes. También se están considerando nuevas versiones del logotipo de Apollo.

## 🧶 Mascota (Apollo)
<div>
<img src="https://github.com/user-attachments/assets/b9e3b7d1-1d4c-4b0d-944a-fe6c8ba774ff" width="250">
</div>

>Elegimos a Apollo porque es quien mejor encarna una racha como mascota de fuego; Apollo tiene más de 400 animaciones en reposo y animaciones ocultas si te quedas el tiempo suficiente.



</div>

## Archivos
| Archivo | Lenguaje | Qué contiene |
| --- | --- | --- |
| `index.html` | HTML + SVG en línea | Estructura de la página y el dibujo de Apollo |
| `style.css` | CSS | Diseño, modo oscuro, animaciones |
| `app.js` | JavaScript | Lógica de rachas, estados de ánimo, diálogos, deambular, guardado |
| `images/` | WebP | Logotipos para modo claro y oscuro |
| `tests/run.js` | Node.js | Pruebas en navegador simulado (jsdom) |


</div>
</div>
</div>

## 🧪 Pruebas
```
npm install
npm test
```
La suite carga la página en un navegador simulado con un reloj falso y comprueba el bloqueo de duplicados, el conteo de rachas a lo largo de los días, el estado de ánimo según la hora, el estado de trasnocho, la lluvia de fuego, Pick a Streak, el arrastre, despertar a Apollo, el modo oscuro y las ejecuciones prolongadas en reposo. Comprueba la lógica, no el aspecto, así que abre igualmente la página en un navegador real.



</div>

## 📝 Licencia 

Este proyecto está bajo la licencia [MIT](https://choosealicense.com/licenses/mit/).