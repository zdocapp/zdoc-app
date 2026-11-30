# Simulador de Caché (CacheSim)

[![Build and Release](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml/badge.svg)](https://github.com/jiangxincode/CacheSim/actions/workflows/BuildAndRelease.yml)

[Deutsch](https://zdoc.app/de/jiangxincode/CacheSim) | 
[English](https://zdoc.app/en/jiangxincode/CacheSim) | 
[Español](https://zdoc.app/es/jiangxincode/CacheSim) | 
[français](https://zdoc.app/fr/jiangxincode/CacheSim) | 
[日本語](https://zdoc.app/ja/jiangxincode/CacheSim) | 
[한국어](https://zdoc.app/ko/jiangxincode/CacheSim) | 
[Português](https://zdoc.app/pt/jiangxincode/CacheSim) | 
[Русский](https://zdoc.app/ru/jiangxincode/CacheSim) | 
[中文](https://zdoc.app/zh/jiangxincode/CacheSim)

Este programa fue una práctica de programación de la asignatura universitaria «Organización de Computadores y Arquitectura de Sistemas». Aunque me gradué hace muchos años, sigo recibiendo muchos correos electrónicos con consultas al respecto, así que aquí va una breve descripción.

El programa simula el funcionamiento de la caché y obtiene la tasa de aciertos correspondiente leyendo archivos trace. Permite implementar tres modos de mapeo: correspondencia directa, completamente asociativa y asociativa por conjuntos, con dos políticas de reemplazo (aleatoria y LRU) para los modos completamente asociativo y asociativo por conjuntos. Actualmente, los tres modos de mapeo utilizan la política write-back, pero ya están definidas las interfaces para otras políticas de escritura, por lo que es fácil ampliarlo. El programa es bastante robusto, puede aceptar cierto margen de entradas erróneas y muestra indicaciones relativamente claras al usuario.

He intentado reducir al máximo el código innecesario, manteniéndolo por debajo de las 1000 líneas. Dado que su único propósito es simular el funcionamiento de la caché, no se ha puesto demasiado énfasis en el rendimiento; por ejemplo, al leer 300 000 líneas de datos de direcciones de memoria con mapeo completamente asociativo, el tiempo de ejecución sigue siendo bastante largo. Cualquiera puede ayudar a optimizarlo.

El programa está escrito en C++ estándar, sin bibliotecas de terceros, y es compatible con Windows/Linux/MacOS. Utiliza algunas clases del estándar C++11, como `bitset<T>`, por lo que debe compilarse con un compilador compatible con C++11, algo que los compiladores principales como GCC y VS ya admiten. La codificación de este programa es UTF-8.

Si solo desea ver los resultados finales de los datos y no le interesa el estado de acierto concreto de cada entrada, mantenga `#define NDEBUG // For NDEBUG pattern` en base.h; de lo contrario, el programa tardará mucho tiempo en ejecutarse.

Para más contexto y explicaciones sobre este programa, consulte la carpeta `Materials`, y para datos de prueba consulte la carpeta `TestData`.

Si tiene alguna duda sobre el contenido del programa, por ejemplo si no logra compilarlo o ejecutarlo correctamente en su máquina, puede abrir directamente un issue en GitHub adjuntando su entorno de compilación y los registros de error.

Si cree que este programa no cumple con sus requisitos, puede echar un vistazo a otro programa: <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## Cómo compilar

* `cmake -B build`
* `cmake --build build`

## Cómo obtener archivos Trace

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Fundamentos de Intel Pin: <https://www.cnblogs.com/long123king/p/3635408.html>
* Descarga de Pin: <http://software.intel.com/en-us/articles/pintool-downloads>

## Licencia

* The MIT License (MIT) <http://mit-license.org/>

## Historial de versiones

* Version 0.01-0.11: Estructura básica completada, capaz de simular caché de correspondencia directa y write-back.
* Version 0.12: Estructura del programa optimizada; todas las variables de datos globales, definiciones y declaraciones de estructuras, etc., se movieron a base.cpp/base.h; todas las definiciones y declaraciones de funciones se movieron a functions.cpp/functions.h.
* Version 0.13: Programa optimizado en gran medida, estructura mejorada, numerosos errores ocultos corregidos y marcadas todas las partes con posibles errores ocultos conocidos que aún no ha habido tiempo de resolver; mensajes de aviso mejorados para facilitar la depuración.
* Version 0.14: ※ Implementa correctamente mapeo completamente asociativo, política de reemplazo aleatoria y write-back.
* Version 0.15: Programa optimizado en gran medida y estructura mejorada, especialmente en lo relativo a la compilación condicional.
* Version 0.16: Se renombraron algunas variables para hacerlas más legibles. Se eliminaron algunos archivos innecesarios.
* Version 0.17: ※ Implementa correctamente mapeo asociativo por conjuntos, política de reemplazo aleatoria y write-back.
* Version 0.18: Programa optimizado y velocidad de ejecución acelerada.
* Version 0.19: Se implementó el marco básico de LRU, pero se descubrió un error grave que podría provocar una reversión.
* Version 0.20: Se eliminó el error grave de la Version 0.19 y parte del código redundante.
* Version 0.21: Toda la codificación se configuró en UTF-8.
* Version 0.22: Se eliminó información innecesaria, como información del autor y mensajes de salida; se reformateó el código; se eliminó `using namespace std;` innecesario.
* Version 0.23: Se fusionaron algunos archivos.
* Version 0.30: Optimización.
