<div align="center">
  
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/knob-tea-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/knob-tea-header-light.svg">
  <img src="assets/knob-tea-header-light.svg" alt="Knob &amp; Tea — tetera y taza en pixel art sobre un soporte de madera" width="760">
</picture>

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&pause=1500&color=8C9A76&center=true&vCenter=true&width=500&lines=A+moment+of+stillness.;Turn.+Pour.+Breathe." alt="Typing SVG">
  
![Platform](https://img.shields.io/badge/Platform-ESP32--S3-656D66?style=flat-square&labelColor=30363D)
![Framework](https://img.shields.io/badge/Framework-ESP--IDF-656D66?style=flat-square&labelColor=30363D)
![Category](https://img.shields.io/badge/Category-Interactive%20Art-656D66?style=flat-square&labelColor=30363D)
![Status](https://img.shields.io/badge/Status-In%20Development-8C9A76?style=flat-square&labelColor=30363D)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/3Rwcolxxxsar/knob-and-tea">Deutsch</a> | 
<a href="https://zdoc.app/en/3Rwcolxxxsar/knob-and-tea">English</a> | 
<a href="https://zdoc.app/es/3Rwcolxxxsar/knob-and-tea">Español</a> | 
<a href="https://zdoc.app/fr/3Rwcolxxxsar/knob-and-tea">Français</a> | 
<a href="https://zdoc.app/ja/3Rwcolxxxsar/knob-and-tea">日本語</a> | 
<a href="https://zdoc.app/ko/3Rwcolxxxsar/knob-and-tea">한국어</a> | 
<a href="https://zdoc.app/pt/3Rwcolxxxsar/knob-and-tea">Português</a> | 
<a href="https://zdoc.app/ru/3Rwcolxxxsar/knob-and-tea">Русский</a>

<p>
  <strong>Integrando el arte oriental del té en la interacción digital.</strong><br>
  Gira la perilla para experimentar el llenado, el servicio y el vertido en altura; desliza la pantalla para observar la tetera y el chorro de agua desde distintos ángulos.
</p>

</div>

## Descripción general
El hardware de este proyecto se basa en la [`placa de demostración ESP32-S3`](https://github.com/osptek/devboard-esp32s3_demo) de OSPTEK, junto con una placa adaptadora AMOLED y una pantalla [`AMOLED de 2,14 pulgadas y 480×480`](https://github.com/osptek/display-tft-3.95inch-480x480), sin necesidad de soldadura adicional. El software se graba mediante la plataforma en línea de OSPTEK.
La interacción utiliza el [`codificador rotativo EC11`](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) (pulsación y giro) integrado en la `ESP32-S3 Demo Board`.

<details>
<summary><b>Capacidades de interacción del EC11 y componentes oficiales</b></summary>

A continuación se describen las capacidades de hardware e interacciones extensibles de un EC11 incremental bifásico A/B estándar. Para las operaciones implementadas actualmente en este proyecto, consulta [Basic Controls](#basic-controls). Las interacciones de pulsación requieren un modelo con botón independiente conectado a un GPIO; los pulsos por vuelta, las posiciones mecánicas y la configuración del botón dependen del modelo específico — consulta las [especificaciones de la serie Alps Alpine EC11E](https://tech.alpsalpine.com/e/products/category/encorders/sub/01/series/ec11e/) como referencia.

#### Soporte directo: captura básica de entrada

| Interacción | Señal y límites |
| --- | --- |
| Giro horario / antihorario, incremento o decremento relativo de pasos | Decodifica la dirección y acumula pasos según los cambios de fase A/B; sigue requiriendo antirrebote y decodificación correcta. La correspondencia entre paso mecánico y paso por software depende del modelo y del método de decodificación. |
| Pulsación / liberación | Lee el estado encendido/apagado del botón independiente; solo aplica a modelos con botón cableado y también requiere antirrebote. |

#### Requiere reconocimiento combinado por software

| Interacción | Método de reconocimiento |
| --- | --- |
| Clic simple, doble clic, multiclic | Cuenta las secuencias de pulsación/liberación y evalúa los intervalos entre clics; pueden usarse los eventos correspondientes de `espressif/button`. |
| Pulsación corta, pulsación larga, mantener pulsado | Se detecta según la duración de la pulsación y los umbrales; pueden usarse los eventos de pulsación larga de `espressif/button`. |
| Mantener pulsado y girar, girar tras pulsación larga | Combina estado del botón, duración de pulsación y eventos de giro en la capa de aplicación; requiere coordinar prioridades entre clic, pulsación larga y giro. |
| Giro rápido / lento, ajuste grueso / fino | Estima la velocidad de giro a partir de los pasos por unidad de tiempo o el intervalo entre eventos consecutivos para ajustar el tamaño de paso; la precisión se ve afectada por el muestreo y los pulsos perdidos. |
| Giro continuo, giro inverso, detención del giro | Se determina mediante dirección, incremento acumulado y tiempo de espera sin nuevos eventos de giro; detectar la detención requiere un tiempo de espera definido por software. |
| Límite superior / inferior, puesta a cero relativa | Mediante conteo y comprobación de rango por software; `knob` ofrece límites de conteo y eventos de puesta a cero, donde el cero es un punto de referencia por software. |

#### No realizable directamente solo con un EC11 estándar

| Interacción o capacidad | Hardware o condiciones adicionales necesarias |
| --- | --- |
| Solo tocar la perilla, deslizar, multitáctil, flotar (hover) | Requiere sensor capacitivo, pantalla táctil u otros sensores. |
| Detectar fuerza de pulsación, distinguir presión suave / fuerte, medir profundidad continua | Un botón estándar solo proporciona estado encendido/apagado; requiere un sensor de fuerza o desplazamiento. |
| Empuje lateral, inclinación tipo joystick, detección de tracción | Requiere interruptores multidireccionales, mecanismos dedicados o sensores. |
| Conocer el ángulo absoluto o cero físico al encender, o registrar giros apagado | Los pulsos incrementales solo reflejan cambios relativos; requiere un codificador absoluto o hardware de referencia adicional. |
| Vibración activa, amortiguación programable, retorno activo, topes mecánicos variables | Requiere un motor u otro actuador con control de accionamiento; las muescas mecánicas fijas del EC11 no se pueden cambiar por software y los límites de software no impiden físicamente que la perilla siga girando. |

Las combinaciones de software y extensiones de hardware anteriores sirven solo como referencia; las funciones admitidas por el firmware actual se detallan en [Basic Controls](#basic-controls).

#### Componentes oficiales de software de Espressif

| Componente | Propósito | Enlaces oficiales |
| --- | --- | --- |
| `espressif/knob` | Decodificación por software de dos fases A/B con giro izquierdo/derecho, límites de conteo y eventos de puesta a cero. | [Registro de componentes](https://components.espressif.com/components/espressif/knob) · [Código fuente](https://github.com/espressif/esp-iot-solution/tree/master/components/knob) · [Documentación](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/knob.html) |
| `espressif/button` | Gestiona botones independientes con eventos de pulsación, liberación, clic simple, doble, múltiple y pulsación larga; los gestos combinados con giro se implementan en la capa de aplicación. | [Registro de componentes](https://components.espressif.com/components/espressif/button) · [Código fuente](https://github.com/espressif/esp-iot-solution/tree/master/components/button) · [Documentación](https://docs.espressif.com/projects/esp-iot-solution/zh_CN/latest/input_device/button.html) |

`knob` es una solución de decodificación por software de baja velocidad; la documentación oficial indica un rango aplicable inferior a 30 pulsos por segundo y no garantiza una precisión del 100 % en el conteo. Si necesitas un conteo más rápido o preciso, utiliza el [PCNT por hardware](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.5/esp32s3/api-reference/peripherals/pcnt.html) del ESP32-S3 y configura el filtrado y la decodificación según la señal real. Estos componentes se incluyen como referencia de desarrollo; selecciona versiones compatibles y verifícalas al integrarlos.

</details>


## Novedades

<h3>v1.5.0&nbsp;
  <img src= 'https://img.shields.io/badge/LATEST-8C9A76?style=flat-square' alt='latest' height='16'>
  <br>
<h6><sub>Nov 30, 2026</sub></h6>
</h3>

- **High Pour · Vertido en altura**<br>
  Gira continuamente la perilla para elevar suavemente la tetera desde una posición baja junto a la taza hasta un vertido alto; gira en sentido inverso para recoger la tetera.

- **Water & Ripples · Flujo de agua y ondas**<br>
  Renderizado en tiempo real del flujo del té, goteo y ondas en la superficie, con el estado del líquido cambiando dinámicamente según tus acciones.

- **Interactive View · Vista interactiva**<br>
  Arrastra sobre la pantalla táctil para cambiar el ángulo de observación y disfrutar la escena del té desde distintas perspectivas.

- **Water State · Estado del nivel de agua**<br>
  Conserva el nivel actual de agua al alternar entre las escenas de llenado y servicio.

## Basic Controls

| Interacción                                  | Acción                                      |
| -------------------------------------------- | ------------------------------------------- |
| Girar la perilla · Rotate                    | Controlar el llenado y el servicio          |
| Seguir girando al servir · Continue Rotating | Pasar de vertido bajo a vertido en altura   |
| Girar en sentido inverso · Reverse           | Recoger la tetera                           |
| Pulsación corta de la perilla · Short Press  | Cambiar entre escenas de llenado y servicio |
| Tocar la pantalla · Tap                      | Cambiar entre escenas de llenado y servicio |
| Arrastrar en la pantalla · Drag              | Cambiar el ángulo de observación            |
| Mantener pulsada la perilla ~0,8 s · Long Press | Reiniciar la escena actual               |
| Mantener pulsada la pantalla · Touch & Hold  | Reiniciar la escena actual                  |

De forma predeterminada, el dispositivo inicia en la escena de servicio con té en la tetera.

## Hardware

### Lista de materiales

| Componente        | Modelo                            |
| ----------------- | --------------------------------- |
| Placa de desarrollo | OSPTEK ESP32-S3-Display Demo V2.0 |
| Pantalla          | AM214Q480480LK2                   |
| Placa adaptadora  | ADP-AMOLED-200-QSPI-24P-V2.0      |
| Entrada           | Codificador rotativo con botón    |
| Alimentación      | USB 5V                            |

Esta es la combinación de hardware utilizada en este proyecto.

### Especificaciones de hardware

| Especificación         | Detalles                        |
| ---------------------- | ------------------------------- |
| MCU                    | ESP32-S3                        |
| Flash                  | 16 MiB                          |
| PSRAM                  | 8 MiB Octal PSRAM               |
| Pantalla               | AMOLED de 2,14 pulgadas         |
| Resolución             | 480 × 480                       |
| Controlador de pantalla | ST7801N                        |
| Interfaz de pantalla   | QSPI                            |
| Controlador táctil     | CST9220                         |
| Entrada                | Codificador rotativo y pantalla táctil |

Otras placas de desarrollo ESP32-S3 y pantallas pueden requerir adaptar los controladores y la asignación de pines.

Consulta [main/main.c](main/main.c) para la configuración de pines de hardware.

El botón de la perilla usa GPIO45 de forma predeterminada y puede cambiarse a GPIO46 mediante `menuconfig → Tea Ritual hardware`; ajústalo según tu cableado real.

## Software

| Dependencia       | Versión |
| ----------------- | ------- |
| ESP-IDF           | 5.5.5   |
| LVGL              | 9.4.0   |
| esp_lvgl_adapter  | 0.7.9   |
| CST9220 Component | 0.1.2   |

Consulta [idf_component.yml](main/idf_component.yml) y [dependencies.lock](dependencies.lock) para conocer la lista completa de dependencias y versiones.

### Rendimiento

La tasa de fotogramas medida en dispositivo para la versión actual es de aproximadamente **5,94–8,09 FPS**, variando según la escena y la complejidad de renderizado.

## Primeros pasos

### 1. Clonar el repositorio

Los usuarios de macOS deben instalar previamente Git y Python 3.10–3.13.

```bash
git clone https://github.com/3Rwcolxxxsar/knob-and-tea.git
cd knob-and-tea
```

### 2. Compilar el firmware

Ejecuta el script de compilación incluido en el proyecto:

```bash
bash build.command
```

La primera ejecución requiere conexión a Internet para descargar ESP-IDF, la cadena de herramientas y los componentes relacionados.

Al finalizar la compilación, se generará en la raíz del proyecto:

```text
tea-ritual-v1.5.0-480x480-0x0.bin
```

Este script solo compila el firmware y no lo graba automáticamente en el dispositivo.

### 3. Grabar el firmware

Conecta la placa de desarrollo al ordenador y graba la imagen completa combinada usando una herramienta compatible con ESP32-S3.

| Parámetro          | Valor                             |
| ------------------ | --------------------------------- |
| Target             | ESP32-S3                          |
| Firmware           | tea-ritual-v1.5.0-480x480-0x0.bin |
| Dirección de flash | 0x0                               |

**Importante:** Este archivo `.bin` es una imagen completa combinada y debe grabarse en la dirección `0x0`, no en `0x10000`.

### 4. Compilar con ESP-IDF

Si ya tienes instalado y activado ESP-IDF 5.5.5, también puedes compilar y grabar directamente con ESP-IDF:

```bash
idf.py -B build-lvgl -DTEA_BENCHMARK=OFF build
```

Sustituye `PORT` por tu puerto serie real:

```bash
idf.py -B build-lvgl -p PORT flash monitor
```

### 5. Disfruta tu té

Tras finalizar la grabación, cierra la herramienta de puerto serie y pulsa el botón RST / RESET de la placa para iniciar.

Durante el funcionamiento normal, el dispositivo solo necesita alimentación USB de 5V, sin conexión a ordenador ni red.

## Estructura del proyecto

```text
knob-and-tea/
├── assets/                  # 项目展示素材
├── components/
│   └── esp_lcd_st7801/      # ST7801 显示驱动
├── main/                    # 主程序与交互动画
├── tests/                   # 电脑端测试
├── tools/                   # 截图、预览与性能测量工具
├── build.command            # macOS 编译脚本
├── capture.command          # 截图相关脚本
├── CMakeLists.txt
├── dependencies.lock
├── partitions.csv
├── sdkconfig
├── sdkconfig.defaults
├── LICENSE-OSPTEK.txt
└── README.md
```

[tests/](tests/) contiene 40 pruebas en el equipo anfitrión.

[tools/](tools/) ofrece herramientas para capturas del Canvas del dispositivo, medición de rendimiento y vista previa en escritorio. El script de captura por puerto serie depende de `pyserial` y actualmente es compatible con macOS / Linux.

# Hoja de ruta

<details>
<summary><b>Phase 1 — Prototype · 4/4</b></summary> <br>

- [x] Escena básica de té y animación de la tetera
- [x] Adaptación de hardware ESP32-S3
- [x] Adaptación del controlador de pantalla AMOLED
- [x] Compilación de firmware y ejecución en el dispositivo

</details>

<details open>
<summary><b>Phase 2 — Interaction · 6/7</b></summary>

- [x] Interacción con perilla física
- [x] Interacción táctil en pantalla
- [x] Efectos de flujo de agua, goteo y ondas
- [x] Animación de vertido en altura
- [x] Gestión del estado del nivel de agua
- [x] Observación multiángulo y reinicio de escena
- [ ] Transición fluida entre las escenas de llenado y servicio

</details>

<details open>
<summary><b>Phase 3 — Refinement · 0/6</b></summary>

- [ ] Optimizar el rendimiento de renderizado de animaciones
- [ ] Mejorar el movimiento y la física del líquido
- [ ] Explorar más utensilios y escenas de ceremonia del té
- [ ] Diseñar una carcasa independiente para el dispositivo
- [ ] Explorar efectos de sonido ambiental y retroalimentación interactiva
- [ ] Explorar un kit DIY y opciones de dispositivo completo
</details>

## Comentarios

Te invitamos a compartir tu experiencia, informar errores o proponer nuevas ideas de interacción en [GitHub Issues](https://github.com/3Rwcolxxxsar/knob-and-tea/issues).

Si has construido tu propia versión DIY no comercial, también nos encantará ver tu creación.

## Agradecimientos

- **Zongze Chen** — Inspiración visual e interactiva de la obra original Knob and Tea. [Video original](https://www.instagram.com/reel/DerUQ3QOd0v/) · [Archivo del proyecto](https://memorabl.es/work/knob-and-tea)
- **OSPTEK** — Provisión de los controladores para la pantalla AMOLED
- **Espressif & LVGL** — Framework de desarrollo embebido y biblioteca gráfica.

Este proyecto es una implementación no oficial inspirada en la obra original y no cuenta con colaboración oficial ni respaldo autorizado del autor original.

</details>

<details open>
<summary><h2>Licencia</h2></summary>
Este es un proyecto de código fuente disponible (source-available) para aprendizaje personal, experimentación y DIY no comercial.

### Software original<br>
El código de software original que el autor del proyecto tiene derecho a licenciar se distribuye bajo la [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0).
Cumpliendo los términos de la licencia, se permiten el aprendizaje personal, el uso no comercial, la modificación y la distribución.

### Recursos originales<br>
Las imágenes originales, materiales de presentación y documentación licenciables por el autor del proyecto se rigen por [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), salvo indicación en contrario.

### Materiales de terceros<br>
El código y los componentes de terceros siguen sujetos a sus respectivas licencias.

- Materiales de OSPTEK: [CC BY 4.0](LICENSE-OSPTEK.txt)
- Controlador de pantalla de terceros: sujeto al aviso de licencia Apache-2.0 en los archivos correspondientes
- Otras dependencias: sujetas a sus respectivas licencias

Los videos, imágenes y otros recursos artísticos de terceros procedentes de la obra original no forman parte del ámbito de relicenciamiento de este proyecto.

### Uso comercial<br>
Se reservan los derechos comerciales sobre las contribuciones originales del autor. Se requiere permiso separado para cualquier uso comercial no permitido por las licencias aplicables.

Sin autorización expresa, el contenido original de este proyecto sujeto a licencias no comerciales no puede utilizarse en productos comerciales, producción en masa, venta de firmware u otras actividades comerciales fuera del alcance permitido por la licencia.
</details>
---


**Made with curiosity, code and a cup of tea.** 🍵
