[Deutsch](https://zdoc.app/de/CingZeoi/AudioLoopbackRecorder) | 
[English](https://zdoc.app/en/CingZeoi/AudioLoopbackRecorder) | 
[Español](https://zdoc.app/es/CingZeoi/AudioLoopbackRecorder) | 
[français](https://zdoc.app/fr/CingZeoi/AudioLoopbackRecorder) | 
[日本語](https://zdoc.app/ja/CingZeoi/AudioLoopbackRecorder) | 
[한국어](https://zdoc.app/ko/CingZeoi/AudioLoopbackRecorder) | 
[Português](https://zdoc.app/pt/CingZeoi/AudioLoopbackRecorder) | 
[Русский](https://zdoc.app/ru/CingZeoi/AudioLoopbackRecorder) | 
[中文](https://zdoc.app/zh/CingZeoi/AudioLoopbackRecorder)

---

## Grabadora de bucle de audio aislada por proceso
Un sencillo programa de consola escrito en C++ capaz de grabar internamente el sonido emitido por un proceso específico (o excluir un proceso concreto), y que también admite la grabación global tradicional de mezcla, implementado íntegramente mediante APIs nativas de Windows sin necesidad de instalar ninguna tarjeta de sonido virtual.

---

### **1. Acerca de este programa (contexto)**

En el uso diario del ordenador, grabar el sonido interno del sistema es una necesidad muy común, pero al llevarla a cabo el resultado suele ser insatisfactorio. A menudo queremos guardar un fragmento de audio, pero nos interrumpen sonidos repentinos de notificaciones, mensajes de voz ajenos o música de fondo, lo que dificulta obtener una grabación limpia y pura.

Por ejemplo, estás asistiendo a una clase en línea importante y quieres grabarla completa para repasarla después. El contenido es valioso y la voz del profesor se escucha con claridad. Sin embargo, al mismo tiempo te añaden a una llamada de voz urgente del equipo donde hay una discusión ruidosa. Si en ese momento usas el grabador integrado del sistema o un software convencional, mezclará sin distinción la voz del profesor, la discusión del equipo y los avisos sonoros de distintas aplicaciones. Al final obtienes una grabación caótica casi inutilizable. ¿Sería posible «grabar» únicamente el sonido de un programa concreto, igual que se selecciona una ventana para hacer una captura de pantalla?

Otro caso es el de quienes utilizan lectores de pantalla y desean grabar un pódcast. Necesitan la voz del lector de pantalla para navegar por documentos y ejecutar acciones, pero esos avisos no deben aparecer en la obra final que van a compartir. O bien se desea grabar únicamente el sonido de un programa concreto y nada más, como grabar un tutorial incluyendo el sonido del lector de pantalla. Para complicarlo aún más, muchos portátiles modernos han eliminado directamente la función «Mezcla estéreo» (Stereo Mix) para simplificar los controladores de audio, haciendo casi imposible la grabación interna básica del sistema y dificultando enormemente el proceso creativo.

Para los desarrolladores existen dificultades similares. Supongamos que se quiere desarrollar una aplicación de karaoke para PC que grabe simultáneamente la voz seca del usuario (entrada de micrófono) y la música de acompañamiento de un reproductor. Con las implementaciones tradicionales del núcleo de audio es casi imposible: los métodos habituales solo graban la mezcla del sistema —la salida combinada de todos los sonidos— y no pueden separar de forma aislada el flujo de audio puro del reproductor de acompañamiento (como QQ Music o NetEase Cloud Music). Los desarrolladores suelen verse obligados a recurrir a enrutamiento de audio virtual o inyección e interceptación de procesos, soluciones complejas que elevan la barrera de uso e introducen inestabilidad.

Es como un programa de captura de pantalla que solo pudiera capturar toda la pantalla y no permitiera seleccionar una ventana concreta. La grabación interna tradicional equivale a una «captura de pantalla completa», mezclando todos los sonidos en reproducción en un único bloque sin poder separar el audio de un proceso específico. En cambio, la captura de audio a nivel de proceso que implementamos equivale a una «captura de ventana» precisa: permite señalar una aplicación concreta y capturar únicamente su flujo de sonido, logrando un verdadero aislamiento a nivel de audio.

Todos estos escenarios apuntan a un mismo problema central: **la captura precisa y aislada de flujos de audio a nivel de proceso**.

En el pasado, la solución más habitual consistía en usar dispositivos de audio virtuales (como VB-CABLE, Voicemeeter, etc.). Los controladores de audio virtuales crean canales virtuales de entrada y salida en el equipo para que el usuario «conecte» manualmente los flujos de audio de distintas aplicaciones, logrando cierta separación. Pero esto suele exigir comprender conceptos relativamente complejos de enrutamiento de audio, configurarlos manualmente, y la capa de software añadida puede introducir latencia o problemas de estabilidad difíciles de depurar.

El punto de inflexión llegó alrededor de Windows 10 2004 (build 19041). Microsoft habilitó por primera vez en la arquitectura de audio subyacente WASAPI el soporte nativo para la **captura de bucle de audio a nivel de proceso**. Es decir, los desarrolladores por fin pueden solicitar directamente al sistema operativo capturar el flujo de audio de un proceso específico sin depender de herramientas de terceros.

Este proyecto es un programa ligero de línea de comandos construido sobre esa capacidad del sistema. Busca ofrecer a los usuarios un nuevo enfoque aprovechando las interfaces nativas de sesión de audio de Windows para capturar de forma rápida y precisa la salida de audio de aplicaciones específicas.

Más importante aún, esta función tiene una aplicación muy valiosa: proporcionar entrada de alta calidad para el reconocimiento de voz con IA. Modelos de voz a texto como OpenAI Whisper son muy sensibles a la relación señal-ruido del audio de entrada. Con la solución demostrada en este proyecto, al aislar el flujo de audio mediante el modo de exclusión o inclusión de procesos, los usuarios pueden filtrar fácilmente la música de fondo, voces ajenas y notificaciones del sistema de otras aplicaciones, entregando un flujo mucho más limpio al motor de reconocimiento y mejorando notablemente la precisión y fiabilidad de subtítulos en tiempo real, actas de reuniones, etc. Todo ello sin hardware adicional ni configuraciones complejas, ejecutado de forma nativa en el sistema con un rendimiento excelente.

---

### **2. Características y uso**

#### **2.1 Resumen de funciones**

Este programa es una herramienta sencilla de grabación interna por línea de comandos centrada en distintos niveles de captura de audio en bucle:

*   **Grabación en bucle global**: Permite capturar todo el sonido del dispositivo de salida de audio predeterminado actual del sistema, equivalente a la función tradicional de «Mezcla estéreo» sin depender de soporte de hardware.
*   **Grabación con inclusión de proceso**: Permite indicar un ID de proceso (PID) como objetivo para grabar únicamente el sonido emitido por ese proceso específico y todos sus procesos hijos.
*   **Grabación con exclusión de proceso**: También permite indicar un ID de proceso (PID) para grabar todo el sonido del sistema excepto el de ese proceso específico y sus procesos hijos.
*   **Salida en formato estándar**: Todo el audio capturado se guarda como archivo `.wav` PCM sin comprimir (formato: frecuencia de muestreo de 44,1 kHz, profundidad de 16 bits, estéreo de dos canales).
*   **Nativo y ligero**: El programa invoca directamente APIs nativas de Windows sin instalar ningún controlador de terceros ni bibliotecas adicionales; es un ejecutable portátil único con muy baja sobrecarga.
*   **Asíncrono y de bajo consumo**: Construido sobre un modelo asíncrono basado en eventos, con un uso mínimo de CPU durante la grabación para no interferir con el rendimiento del sistema.

#### **2.2 Cómo usarlo**

##### **2.2.1 Preparación: obtener el ID de proceso (PID)**

Antes de usar «Inclusión de proceso» (mode 1) o «Exclusión de proceso» (mode 2), necesitas conocer el ID de proceso (PID) del programa objetivo. Es un número dinámico que puede cambiar cada vez que se inicia el programa. Puedes encontrarlo en el Administrador de tareas de Windows:

1.  Pulsa `Ctrl + Shift + Esc` para abrir el Administrador de tareas.
2.  Si se muestra en la vista simplificada, haz clic en «Más detalles» en la esquina inferior izquierda para expandirlo.
3.  Cambia a la pestaña «Detalles».
4.  En la columna «Nombre», busca el nombre del proceso de la aplicación que deseas grabar o excluir, por ejemplo `chrome.exe` (Google Chrome), `msedge.exe` (Edge), `wmplayer.exe` (Windows Media Player), etc.
5.  Justo al lado, el número que aparece en la columna «PID» es el ID de proceso que necesitas.

##### **2.2.2 Parámetros de línea de comandos**

El programa se controla mediante los siguientes tres parámetros de línea de comandos:

*   `--pid <PID>`: Especifica el ID del proceso objetivo. Es obligatorio en los modos `1` y `2`.
*   `--mode <MODE>`: Establece el modo de grabación. Es obligatorio.
    *   `0`: Modo de bucle global
    *   `1`: Modo de inclusión de proceso
    *   `2`: Modo de exclusión de proceso
*   `--path <FILEPATH>`: Especifica la ruta completa y el nombre del archivo `.wav` de salida. Es obligatorio.

##### **2.2.3 Ejemplos de uso**

**Modo 0: Grabación global (grabar todo el sonido del sistema)**

*   **Escenario**: Deseas grabar todo el sonido reproducido actualmente en el equipo y guardarlo en la unidad `D:\` con el nombre `system_audio.wav`.
*   **Comando**:
    ```shell
    ProcessAudioRecorder.exe --mode 0 --path D:\system_audio.wav
    ```

**Modo 1: Modo de inclusión de proceso (grabar solo el sonido del programa indicado)**

*   **Escenario**: Estás viendo un vídeo en línea en Chrome y quieres grabar únicamente el sonido del navegador. En el Administrador de tareas ves que el PID de `chrome.exe` es `8888`. Quieres guardar la grabación en `D:\` como `chrome_audio.wav`.
*   **Comando**:
    ```shell
    ProcessAudioRecorder.exe --pid 8888 --mode 1 --path D:\chrome_audio.wav
    ```

**Modo 2: Modo de exclusión de proceso (grabar todo el sonido excepto el del programa indicado)**

*   **Escenario**: Estás en una reunión en línea importante mientras un reproductor de música en segundo plano (supongamos con PID `9999`) está reproduciendo música. Quieres grabar solo la reunión y los demás procesos, excluyendo por completo la música.
*   **Comando**:
    ```shell
    ProcessAudioRecorder.exe --pid 9999 --mode 2 --path D:\meeting_audio.wav
    ```

##### **2.2.4 Detener la grabación**

Cuando el comando se ejecuta correctamente, el programa comienza a grabar y verás en la consola un mensaje de estado en tiempo real similar a este:

```
● Recording [00:00:15] - Press Ctrl+C to stop
```

Esto muestra dinámicamente la duración grabada hasta el momento.

Cuando quieras detener la grabación, asegúrate de que el foco de entrada esté en la ventana de la consola y pulsa `Ctrl + C`. El programa responderá de inmediato, detendrá de forma ordenada la captura de audio, volcará todos los datos en búfer al archivo, corregirá la cabecera del archivo WAV y saldrá automáticamente. El archivo quedará guardado íntegro en la ruta especificada.

---

### **3. Enfoque de implementación**

El código central de este programa se concentra en la clase `CLoopbackCapture`. Durante el desarrollo, el diseño giró en torno a varios problemas clave. A continuación compartimos estas reflexiones y los detalles técnicos concretos.

#### **3.1 Arquitectura general: por qué hay que desacoplar la captura de la escritura**

Una idea inicial fue hacerlo todo en un bucle simple: comprobar si hay datos de audio, capturarlos y escribirlos directamente en el archivo. Pero enseguida quedó claro que eso no funciona.

El problema es que la captura de audio es una tarea extremadamente sensible al tiempo. El motor de audio de Windows prepara un nuevo lote de datos a intervalos fijos (por ejemplo, cada 10 milisegundos). El programa debe responder dentro de esa ventana mínima y extraer los datos del búfer. Cualquier pequeño retraso —como unas decenas de milisegundos— puede hacer que, al llegar el siguiente paquete, el búfer aún no se haya vaciado, provocando sobrescritura de datos, es decir, chasquidos o pérdida de tramas.

En cambio, escribir en un archivo es una operación de E/S. Su duración depende de muchos factores incontrolables: si el disco es mecánico o SSD, si la E/S del sistema está ocupada, si hay un antivirus analizando, etc. Puede tardar desde unos milisegundos hasta varios cientos de milisegundos y es muy inestable.

Poner ambas tareas en el mismo hilo sería como obligar a un velocista de 100 metros a correr cargando un saco de arena de peso variable. El resultado es predecible.

Por eso, la primera decisión clave de arquitectura fue **separar por completo ambas tareas**. El programa sigue un patrón clásico de cola productor-consumidor:

1.  **Hilo «productor»**: Este papel lo desempeña el hilo de callback de Windows Media Foundation (WMF). Su responsabilidad se diseñó para ser única y pura: en cuanto el sistema lo despierta, extrae lo más rápido posible los datos de la memoria compartida del motor de audio mediante `m_AudioCaptureClient->GetBuffer()` y **mueve** de inmediato el bloque de datos (un `std::vector<BYTE>`) a una cola común en memoria `m_AudioQueue`. Completada esa acción, termina su tarea y cede el control de inmediato a la espera de la siguiente llamada. Todo ocurre en memoria a gran velocidad.

2.  **Hilo «consumidor»**: Es un hilo estándar de C++ (`std::thread`) creado manualmente en la función `OnStartCapture`, que ejecuta `WriterThreadProc`. Este hilo puede trabajar con calma. Su único cometido es comprobar si hay datos pendientes en `m_AudioQueue`; si los hay, los extrae y llama sin prisas a `WriteFile` para escribirlos en disco. Aunque una escritura tarde más, jamás bloquea al productor que corre a alta velocidad.

Ambos intercambian datos mediante la cola `m_AudioQueue` y se sincronizan con el mutex `m_QueueMutex`, logrando un desacoplamiento espacio-temporal perfecto que garantiza de raíz la fluidez de la captura y la integridad de los datos.

#### **3.2 API principal: explorando el «canal secreto» de los flujos de audio por proceso**

La magia del aislamiento por proceso no proviene de ninguna técnica compleja de análisis de paquetes de audio en tiempo real, sino de haber encontrado la API de sistema adecuada. Para la grabación global usamos el `IMMDevice::Activate` tradicional de `WASAPI` para obtener la interfaz `IAudioClient` del dispositivo de audio predeterminado. Pero para lograr el aislamiento por proceso es imprescindible usar `ActivateAudioInterfaceAsync`.

La clave de esta función reside en su tercer parámetro, una estructura `PROPVARIANT`. El llamador debe pasar ahí una estructura `AUDIOCLIENT_ACTIVATION_PARAMS`. Dos campos son fundamentales:
*   `ActivationType` debe establecerse en `AUDIOCLIENT_ACTIVATION_TYPE_PROCESS_LOOPBACK`.
*   `ProcessLoopbackParams.TargetProcessId` se establece con el PID del proceso objetivo que queremos capturar.

Al llamar a `ActivateAudioInterfaceAsync` con estos parámetros, en realidad enviamos una petición especial al subsistema de audio de Windows (`AudioSrv.dll`). Al recibirla, el sistema no nos devuelve un punto de conexión de un dispositivo físico (como unos altavoces), sino que **construye dinámicamente en el núcleo un punto de conexión de captura virtual vinculado exclusivamente al flujo de audio del proceso objetivo**.

Todos los datos que posteriormente recogemos de este punto de conexión mediante `IAudioCaptureClient` son de forma natural un flujo de audio puro filtrado por el sistema. La eficiencia y estabilidad de este soporte nativo del sistema operativo superan con creces cualquier solución en espacio de usuario. Sinceramente, la primera vez que logré invocarlo y capturar audio puro de un proceso, sentí la emoción de haber encontrado un «canal secreto».

#### **3.3 Modelo asíncrono: evolución de «espera activa» a «dirigido por eventos»**

Una vez definida la forma de obtener los datos, la siguiente pregunta era: ¿cómo saber *cuándo* ir a recogerlos?

La idea más ingenua es iniciar un bucle que llame continuamente a `IAudioCaptureClient::GetNextPacketSize()` para comprobar si hay datos nuevos, añadiendo un breve `Sleep` para evitar saturar la CPU. Aunque sencilla, esta espera activa o sondeo tiene desventajas evidentes: es difícil acertar con la duración de `Sleep`; si es larga aumenta la latencia, si es corta desperdicia CPU.

Por fortuna, WASAPI ofrece un modelo dirigido por eventos mucho más elegante. En `ActivateCompleted` y `ActivateAudioInterfaceGlobal` configuramos lo siguiente:
1.  Primero, mediante `m_AudioClient->SetEventHandle(m_SampleReadyEvent.get())`, comunicamos al cliente de audio un identificador de evento del núcleo (`m_SampleReadyEvent`) creado por nosotros. Así, cada vez que el motor de audio prepara un nuevo lote de datos, señala automáticamente ese evento.
2.  A continuación, usamos la función `MFPutWaitingWorkItem` de Media Foundation, que actúa como un planificador inteligente al que le indicamos: «Vigila el evento `m_SampleReadyEvent`. En cuanto se dispare, asigna un hilo de tu pool de hilos para ejecutar mi callback `OnSampleReady`».
3.  El paso más crucial es que, tras procesar los datos en `OnSampleReady` y mientras el programa siga capturando, al final de la función **volvemos a llamar a `MFPutWaitingWorkItem`**, renovando la suscripción para el siguiente evento.

Así se cierra un ciclo perfecto. Durante la mayor parte del tiempo sin datos de audio no hay ningún hilo de captura activo y el consumo de CPU es prácticamente nulo. Solo cuando una interrupción de hardware notifica a la CPU que hay datos nuevos y el motor de audio dispara el evento, nuestro código se despierta y se ejecuta. Es un patrón asíncrono muy eficiente.

#### **3.4 Práctica de ingeniería: una macro en C++ para simplificar los callbacks COM**

Trabajar con APIs de bajo nivel de Windows —en especial con APIs centrales como Media Foundation— implica lidiar inevitablemente con COM. Eso supone implementar numerosas interfaces de callback, como `IActivateAudioInterfaceCompletionHandler` e `IMFAsyncCallback`. El enfoque de libro obliga a crear una `class` independiente para cada interfaz e implementar por completo los tres métodos de `IUnknown`: `QueryInterface`, `AddRef` y `Release`. El proyecto necesita al menos tres objetos callback de este tipo; escribirlos todos genera mucho código repetitivo idéntico que solo cambia de nombre.

Personalmente detesto escribir ese tipo de código repetitivo, y probablemente tú también. Para mantener limpia la clase principal `CLoopbackCapture`, recurrí a una técnica habitual en C++ y definí la macro `METHODASYNCCALLBACK` en `common.h`.

No es una simple sustitución de texto. Cuando usamos `METHODASYNCCALLBACK(CLoopbackCapture, SampleReady, OnSampleReady)` dentro de `CLoopbackCapture`, el preprocesador la expande y **define dentro de `CLoopbackCapture` una clase anidada llamada `CallbackSampleReady`** que hereda de `IMFAsyncCallback` e implementa todos sus métodos.

El truco clave está en la macro `offsetof`. En el constructor y los métodos de la clase anidada, mediante el puntero `this` obtenemos la dirección del objeto anidado actual. Como está declarado como variable miembro dentro de `CLoopbackCapture`, existe un desplazamiento fijo, calculable en tiempo de compilación, entre su dirección y la del objeto `CLoopbackCapture` contenedor. Mediante `(Parent*)((BYTE*)this - offsetof(Parent, m_x##AsyncCallback))`, calculamos de forma segura el puntero al objeto padre y delegamos la llamada `Invoke` a la función miembro `OnSampleReady` de la clase padre.

De este modo, una sola línea de macro en la clase principal sustituye decenas de líneas de código COM repetitivo, manteniendo seguridad de tipos y alto rendimiento.

#### **3.5 Detalles de concurrencia: uso correcto de `std::condition_variable`**

En el hilo consumidor `WriterThreadProc`, cuando la cola `m_AudioQueue` está vacía, es necesario esperar. Hacerlo con un bucle como `while(m_AudioQueue.empty()) {}` pondría un núcleo de CPU al 100 %.

Aquí empleamos `std::condition_variable` de C++11 para esperar de forma eficiente. La llamada `m_QueueCV.wait(lock, ...)` pone a dormir al hilo consumidor y libera atómicamente el mutex `lock`, permitiendo que el hilo productor entre en la sección crítica.

Cabe destacar el segundo parámetro de `wait`, la expresión lambda `[this] { return !m_AudioQueue.empty() || !m_bIsCapturing; }`. No es solo una condición de despertar. Quienes conocen la programación multihilo saben que existen los «despertares espurios» (spurious wakeups), en los que un hilo despierta sin haber recibido un `notify`. Sin este predicado lambda, un despertar espurio haría que el hilo continuara con la cola aún vacía, provocando errores. Con la lambda, cada vez que el hilo despierta —normal o espuriamente— vuelve a comprobar la condición y `wait` solo retorna cuando es verdadera (la cola no está vacía o la captura ha terminado). Es un detalle esencial para la corrección del código concurrente.

#### **3.6 Robustez: gestión de recursos con WIL**

Por último, hablemos de la robustez del código. Al programar aplicaciones Windows en C++, uno de los mayores dolores de cabeza es la gestión de recursos. Los punteros de interfaz COM requieren `Release` y los identificadores del núcleo (`HANDLE`) requieren `CloseHandle`. En funciones complejas con múltiples rutas de `return` o posibles excepciones, es muy fácil olvidar liberar un recurso en alguna rama, lo cual suele ser la causa de inestabilidad en ejecuciones prolongadas.

Para erradicar este problema, el proyecto adopta de forma integral la biblioteca oficial Windows Implementation Library (WIL) de Microsoft. Es una biblioteca solo de cabeceras que ofrece clases envoltorio inteligentes basadas en RAII (Resource Acquisition Is Initialization).

En el código verás declaraciones como:
*   `wil::com_ptr_nothrow<IAudioClient> m_AudioClient;` en lugar de punteros crudos `IAudioClient*`. Al destruirse `m_AudioClient`, su destructor llama automáticamente a `Release()`.
*   `wil::unique_hfile m_hFile;` en lugar de `HANDLE`. Cuando `m_hFile` sale de ámbito, su destructor llama automáticamente a `CloseHandle()`.
*   `wil::unique_event_nothrow m_SampleReadyEvent;` del mismo modo para gestionar identificadores de eventos.

Al usar WIL en todo el proyecto, ya no necesitamos escribir sentencias manuales de liberación de recursos. Los mecanismos de ámbito y destructores de C++ garantizan que, sin importar cómo salga una función, todos los recursos gestionados se liberen de forma correcta y puntual. Esto hace la lógica mucho más clara, elimina las fugas de recursos de raíz y hace mucho más grato escribir código de sistema de bajo nivel.

---

### **4. Compilación y construcción**

Este proyecto se compila con Visual Studio 2022 y depende de la cadena de herramientas estándar de C++ y del Windows SDK.

#### **4.1 Requisitos**

*   **IDE**: Visual Studio 2022
*   **Carga de trabajo**: Debe estar instalada la carga de trabajo «Desarrollo para el escritorio con C++» (Desktop development with C++).
*   **Windows SDK**: Versión 10.0.19041.0 o superior.

#### **4.2 Pasos de compilación**

1.  **Clonar el repositorio**
    ```bash
    git clone https://github.com/CingZeoi/AudioLoopbackRecorder.git
    ```

2.  **Abrir la solución**
    Abre `ProcessAudioRecorder.sln` en el directorio raíz del repositorio con Visual Studio 2022.

3.  **Restaurar paquetes NuGet**
    El proyecto depende de `Microsoft.Windows.ImplementationLibrary` (WIL), gestionado mediante NuGet. En el Explorador de soluciones, haz clic derecho en la solución `ProcessAudioRecorder` y selecciona «Restaurar paquetes NuGet» (Restore NuGet Packages). Visual Studio descargará y configurará automáticamente las dependencias necesarias.

4.  **Compilar el proyecto**
    *   En la barra de herramientas superior de Visual Studio, selecciona «Release» como configuración de la solución.
    *   Selecciona «x64» como plataforma de la solución.
    *   En el menú principal, selecciona «Compilar» (Build) -> «Compilar solución» (Build Solution), o pulsa directamente `F7`.

---

### **5. Limitaciones actuales y posibles mejoras futuras**

El objetivo inicial de este proyecto era validar la viabilidad de la nueva interfaz de audio de Windows en escenarios específicos, por lo que la implementación actual es más una «demo prototipo» funcional pensada para mostrar un nuevo enfoque que un producto maduro con todas las funciones. Por limitaciones de tiempo y esfuerzo personal, muchas líneas interesantes apenas se han esbozado.

La captura de audio a nivel de proceso es una necesidad relativamente de nicho, pero resuelve problemas muy reales para ciertos usuarios y escenarios. Este programa estabiliza el flujo principal de captura, aunque aún tiene mucho margen de mejora. Si te interesa esta dirección, aquí tienes varias mejoras valiosas que aún no se han implementado:

*   **Ampliación de formatos de salida**
    Actualmente el programa solo exporta archivos WAV sin comprimir. Es la opción más directa para garantizar la máxima calidad de sonido, pero genera archivos de gran tamaño. Una mejora evidente es integrar códecs de audio, como `lame` para exportar en MP3 o `libopus` para el formato Opus, más moderno y con mayor compresión. Sin duda aumentaría mucho la utilidad práctica del programa.

*   **Optimización de la interacción**
    La línea de comandos es eficiente para desarrolladores, pero para usuarios generales tener que abrir el Administrador de tareas cada vez para buscar el PID y escribir comandos resulta poco cómodo. Desarrollar una interfaz gráfica sencilla reduciría drásticamente la barrera de uso; por ejemplo, una lista con todos los procesos que reproducen audio donde baste un clic para iniciar o detener la grabación.

*   **Encapsulación modular de la lógica central**
    Actualmente toda la lógica de captura está encapsulada en la clase C++ `CLoopbackCapture`, diseñada con alta cohesión e independencia. En teoría, se podría refactorizar ligeramente para compilarla como una biblioteca de vínculos dinámicos (DLL) exportando una API estable de estilo C. Si se lograra eso, `ProcessAudioRecorder` dejaría de ser solo una herramienta para convertirse en un «motor de captura de audio» reutilizable desde Python, C#, Rust o cualquier lenguaje con soporte FFI.

Este programa es solo un primer paso en esa dirección. Lo publico como código abierto con la esperanza de ofrecer un enfoque viable y una implementación de referencia a quienes enfrenten problemas similares. Si tienes nuevas ideas o conocimientos más profundos en algún área, los Issues para debatir o los Pull Requests directos son muy bienvenidos.

---

### **6. Agradecimientos y licencia**

#### **Agradecimientos**

En primer lugar, gracias a los ingenieros de Microsoft por ofrecer en Windows una interfaz de captura de audio a nivel de proceso tan potente y bien diseñada; es la base de toda esta implementación.

También gracias al equipo de desarrollo de Windows Implementation Library (WIL), cuya excelente biblioteca hace que la programación de sistemas Windows moderna y segura en C++ sea mucho más eficiente y agradable.

Durante el desarrollo e investigación también me beneficié enormemente de numerosos artículos técnicos, documentación y debates de la comunidad sobre WASAPI y Media Foundation compartidos en la red; gracias a todos ellos.

#### **Acuerdo de licencia**

**Copyright (c) 2025 CingZeoi(Cirong.Zhang). All rights reserved.**

Este proyecto se distribuye bajo la **Licencia MIT**.

Por la presente se concede permiso gratuito a cualquier persona que obtenga una copia de este software y de los archivos de documentación asociados (el «Software») para utilizar el Software sin restricciones, incluyendo, sin limitación, los derechos de usar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y/o vender copias del Software, y permitir a las personas a quienes se les proporcione el Software hacer lo mismo, sujeto a las siguientes condiciones:

**El aviso de derechos de autor anterior y este aviso de permiso se incluirán en todas las copias o partes sustanciales del Software.**

Este software está concebido como una herramienta técnica para resolver necesidades legítimas y autorizadas de procesamiento y grabación de audio.

**Está prohibido utilizar este software para cualquier propósito que infrinja las leyes locales, nacionales o internacionales.** Esto incluye, entre otros, grabar, interceptar o recopilar conversaciones o datos de audio privados sin el consentimiento explícito de todas las partes implicadas. La grabación de audio está regulada por estrictas leyes de privacidad en muchas jurisdicciones.

El usuario de este software asume toda la responsabilidad de garantizar que su uso cumpla con todas las leyes aplicables de protección de la privacidad y seguridad de los datos. El autor no asume responsabilidad alguna por cualquier uso indebido de este software ni por las consecuencias legales derivadas de dicho uso indebido. Utiliza esta herramienta de forma responsable y respetando la privacidad y los derechos legítimos de los demás.

El software se proporciona «tal cual», sin garantía de ningún tipo, expresa o implícita, incluyendo pero no limitado a las garantías de comerciabilidad, idoneidad para un propósito particular y no infracción. En ningún caso los autores o titulares de los derechos de autor serán responsables de ninguna reclamación, daño u otra responsabilidad, ya sea en una acción de contrato, agravio o de otro tipo, que surja de, fuera de o en conexión con el software o el uso u otros tratos en el software.

---

### **7. Referencias**

Durante el desarrollo, la siguiente documentación oficial de Microsoft proporcionó orientación y referencia clave:

1.  **[Capturing an Audio Stream](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/capturing-a-stream.md)**
    *   Detalla el flujo básico y los conceptos centrales para capturar flujos de audio mediante WASAPI.

2.  **[Loopback Recording](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/loopback-recording.md)**
    *   Explica cómo realizar grabaciones de bucle de audio, sirviendo de base teórica para la función «Mezcla estéreo».

---

### **Sobre el autor:**

**Cirong Zhang (张赐荣)**, persona con discapacidad visual y promotor de la accesibilidad digital.

Durante muchos años se ha dedicado profundamente a la investigación y práctica de la accesibilidad en Web/PC/móvil, acumulando una sólida teoría propia y amplia experiencia práctica en soluciones de accesibilidad multiplataforma.

Especializado en el diseño de experiencia de software para usuarios con discapacidad visual, comprometido con mejorar la accesibilidad de los productos mediante su experiencia profesional.
