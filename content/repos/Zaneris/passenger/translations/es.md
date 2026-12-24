# Passenger

**Depurador, perfilador y Hot Reload integrados.** El IDE gratuito para C# y .NET: retrocede desde cualquier detención por todo lo que llevó a ella, lee los valores de cada línea, cambia el código mientras se ejecuta, observa adónde van el tiempo y la memoria, consulta y edita tus bases de datos, ve cómo toma forma tu XAML mientras escribes y depura cada servicio de un archivo compose o de una aplicación Aspire. Tu agente de programación también puede usar todo esto. Basado en .NET 11, interpreta C# 15 y ejecuta paso a paso el async en tiempo de ejecución tal como está escrito ([.NET 11](#net-11-and-c-15)). Gratuito y de código abierto bajo licencia MIT, para Windows, macOS y Linux ([instalación](#installing)), en inglés y otros diez idiomas ([en tu idioma](#in-your-language)).

<p align="center">
  <a href="https://passenger-ide.net">Sitio web</a> •
  <a href="https://passenger-ide.net/#download">Descargar</a> •
  <a href="docs/release-notes/0.5.9.md">Novedades en 0.5.9</a> •
  <a href="#what-it-does">Qué hace</a> •
  <a href="#installing">Instalación</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">Tu agente de programación</a> •
  <a href="#building">Compilación</a> •
  <a href="CONTRIBUTING.md">Contribuir</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History: repositorio destacado en GitHub, clasificación global" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History: repositorio en tendencia del día en GitHub" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="Passenger detenido en una excepción no controlada en un método de C#: la tarjeta de la excepción bajo la línea que la lanzó, con su mensaje, Retroceder a la llamada que la lanzó y su seguimiento de pila, y debajo la línea de tiempo de la ventana Debug con las tres llamadas registradas del método, sus argumentos y resultados, junto a los marcos y valores">
</picture>

Herramientas como estas suelen encontrarse en IDEs de pago o complementos. En Passenger forman parte del IDE, gratuito y de código abierto bajo MIT, tanto para proyectos laborales como personales, sin cuenta, sin clave de licencia y sin telemetría:

- **Depuración con retroceso, activa desde la primera sesión:** cada programa que depuras se graba mientras se ejecuta, así que desde cualquier detención —incluida una excepción no controlada— puedes retroceder por las llamadas que llevaron hasta ahí con sus valores y ver qué código posterior no se ejecutará.
- **Un depurador con Hot Reload:** tus cambios se aplican al programa en ejecución, además de valores devueltos por los métodos, Smart Step Into, puntos de instantánea que no detienen el programa, bibliotecas descompiladas y depuración simultánea de varios programas.
- **Perfilado de CPU y memoria:** árboles de llamadas, gráficos de llamas y comparación de instantáneas del heap.
- **DB Deck, para tus bases de datos:** SQLite, PostgreSQL, SQL Server, MySQL, MongoDB, Redis, DynamoDB, bases de datos de Azure y AWS y más, exploradas, consultadas con autocompletado desde el esquema en vivo y editadas en una sola transacción.
- **Diseñadores y árboles en vivo:** un diseñador de Windows Forms en Windows, dibujado por el propio Windows Forms, vistas previas de XAML para Avalonia, WPF y .NET MAUI mientras escribes, el Live Visual Tree de la aplicación en ejecución (también para WinUI) y XAML Hot Reload.
- **Cobertura y pruebas continuas:** las líneas y ramas alcanzadas por una ejecución de pruebas se marcan en el margen, y las pruebas afectadas por tu cambio vuelven a ejecutarse al guardar.
- **Un IDE que tu agente de IA puede controlar:** Claude Code, Codex, GitHub Copilot, Antigravity o cualquier agente MCP compila, prueba, depura y perfila a través de Passenger, y prueba la aplicación o el juego que construye.
- **Peticiones en vivo con su SQL,** marcando los casos N+1, y **migraciones de EF Core** corrigiendo primero lo que detendría a `dotnet ef`.
- **Depuración en contenedores y bajo Aspire:** cada servicio .NET de un archivo compose, un Dockerfile o un AppHost se depura, se recarga y se perfila donde se ejecuta, y las métricas de Aspire se muestran en gráficos.
- **Blazor WebAssembly, depurado en el navegador,** junto al código del servidor, con Hot Reload manteniendo la página activa.
- **Pruebas fallidas con imagen:** una prueba headless fallida de Avalonia (xUnit v3) incluye una imagen de cada ventana tal como estaba, dentro de una ventana Unit Tests que ejecuta xUnit, NUnit, MSTest y TUnit, y GdUnit4, GUT y GoDotTest de Godot.
- **Historial local y fusión de tres vías:** cada versión de tus archivos que Passenger ha visto, y resolución de conflictos de Git.
- **Juegos de Godot 4, en C# y GDScript:** el juego se ejecuta, depura, perfila y usa Hot Reload; su C# se comprueba con sus escenas, su GDScript y sus shaders se leen como los lee Godot, y el árbol y los valores del juego en ejecución aparecen junto al código.

¿Vienes de Visual Studio? Sus atajos son los predeterminados, y los de VS Code e IntelliJ IDEA están a un ajuste de distancia, tal como los definen los mapas de teclas de Rider. En Mac, donde Visual Studio for Mac se retiró en agosto de 2024, Passenger es un IDE .NET completo que se ejecuta de forma nativa en Macs con Apple Silicon e Intel.

Lo que viene a continuación está en los [hitos](https://github.com/Zaneris/passenger/milestones), incluida la versión en curso. Las imágenes corresponden a proyectos de ejemplo incluidos en este repositorio, en el tema claro u oscuro de tu sistema.

## Qué hace

### .NET 11 y C# 15

Passenger está construido sobre .NET 11 y se ejecuta con su propia copia integrada; tus proyectos pueden apuntar a .NET 8 o posterior. C# 15 se entiende como C# 15: una unión se colorea donde se declara y se muestra en el depurador como el valor que contiene, los argumentos `with(…)` de una expresión de colección se compilan sin errores de vista previa y los archivos de proyecto autocompletan `net11.0` y `LangVersion` 15. El código compilado con el async en tiempo de ejecución de .NET 11 avanza tal como lo escribiste: Step Over en un `await` se detiene en la siguiente línea del método cuando continúa —en cualquier hilo— y Step Out se detiene en el código llamador que lo esperaba, mostrando el valor devuelto. Las métricas en vivo, la ventana Requests y la telemetría de un agente leen un programa .NET 11 desde su inicio (a uno más antiguo se le deja primero unos segundos), y una instantánea de memoria lee su heap. Con Hot Reload, las páginas abiertas de una aplicación web depurada siguen tus ediciones mediante la actualización del navegador del SDK de .NET 11, la ventana Migrations ejecuta el `dotnet ef` de EF Core 11 con los valores predeterminados indicados en `.config/dotnet-ef.json`, y un proyecto compilado para .NET 10 y .NET 11 ejecuta sus pruebas bajo ambos. Si abres un proyecto .NET 11 sin su SDK, Passenger te dice cuál falta y lo adopta en cuanto lo instalas.

### Depuración

Cada programa que depuras se graba mientras se ejecuta, sin activar nada: en cualquier detención, incluida una excepción no controlada, Step Back y Step Forward recorren las llamadas que hizo tu código, con sus argumentos, valores de retorno y excepciones, siguiendo los métodos asíncronos entre hilos, y la Timeline enumera cada llamada al método en el que te encuentras. El grabador se ejecuta dentro de tu programa y no detiene nada (unos 0,27 µs por llamada grabada), y en Settings puedes desactivarlo cuando incluso eso importa ([qué graba y cuánto cuesta](docs/breakpoints.md#recorded-calls)). En cada detención, el editor atenúa el código posterior que según los valores no se ejecutará, junto con los valores que tomarán sus variables locales, también en métodos asíncronos, y un punto de instantánea captura la pila y los valores de un programa en ejecución en una línea sin detenerlo.

El depurador propio de Passenger (iniciado a partir de SharpDbg e ICorDebugSharp, sobre ICorDebug): puntos de interrupción con condiciones, contadores de aciertos y mensajes de registro, puntos de interrupción de excepciones, paso a paso por código asíncrono (incluido el runtime async de .NET 11), Smart Step Into, valores devueltos por los métodos, Run to Cursor y Set Next Statement, inspecciones y evaluación, y los valores usados en cada línea dibujados tras ella. Varios programas se depuran a la vez, cada uno en su propia pestaña. Un marco de una biblioteca sin símbolos muestra su código descompilado. Los puntos de interrupción de datos funcionan en Windows x64, donde el runtime los admite.

Edita el código mientras depuras y Hot Reload lo aplica al programa, pausado o en ejecución. Una edición que no puede aplicarse se enumera en Problems con el motivo, y de forma predeterminada el programa se reinicia para aplicarla. Sin el depurador, Hot Reload se ejecuta mediante `dotnet watch`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="Detenido en un punto de interrupción: los valores después de las líneas, y los marcos y variables en la ventana Debug">
</picture>

Run | Attach to Process (Ctrl+Alt+P, ⌘⌥P en Mac) enumera los programas .NET de tu equipo y de cada contenedor en ejecución, y depura el que elijas como si Passenger lo hubiera iniciado; Reattach to Process (Alt+Shift+P) vuelve a adjuntarse al último. En Mac esto no requiere configuración: sin acceso a Developer Tools, sin permisos especiales de depuración y sin firma. El depurador accede al runtime del programa mediante tuberías en tu carpeta temporal, por lo que el programa debe ejecutarse con tu usuario, con tu `TMPDIR` y sin `DOTNET_EnableDiagnostics` establecido en 0. .NET Framework y Mono no son compatibles con Passenger.

Los componentes WebAssembly de una aplicación Blazor Web App se depuran en el navegador igual que su código de servidor: puntos de interrupción, pasos, marcos y valores, en Chrome, Edge u otro navegador Chromium, a través del proxy de depuración de navegador de .NET, también bajo Aspire y en contenedores. Con Hot Reload, la edición de un componente se ve al instante y una hoja de estilos guardada se aplica sin recargar.

### Perfilado

Un perfilador por muestreo sobre EventPipe del runtime, desde la primera instrucción de un programa o adjunto a uno que ya se está ejecutando: su árbol de llamadas, puntos críticos, gráfico de llamas, asignaciones y recolecciones de basura, acotables a cualquier tramo de la línea de tiempo. Una instantánea de memoria cuenta el heap por tipo, con el tamaño retenido de cada objeto y las rutas más cortas que lo mantienen vivo; la comparación de dos instantáneas indica qué objetos son nuevos, cuáles murieron y cuáles sobrevivieron.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="Un perfil de una ejecución: su línea de tiempo sobre el árbol de llamadas">
</picture>

### Diseñadores y XAML

Los archivos `.axaml` reciben la misma ayuda que C#, a partir de los propios ensamblados del proyecto y del compilador y previsualizador de Avalonia: autocompletado de controles, propiedades, valores, recursos, selectores y rutas de enlace comprobadas con `x:DataType`, errores del compilador XAML en sus líneas, Go to Declaration hacia C#, renombrado bidireccional entre C# y XAML, Extract Resource y Extract Style, y creación de propiedades, comandos o convertidores faltantes desde donde se usan. XAML Preview dibuja el archivo junto al editor mientras escribes, y el espacio de trabajo XAML sitúa el archivo, su vista previa y el árbol de la aplicación en ejecución uno junto a otro con una selección compartida. Un archivo XAML guardado llega a la aplicación Avalonia o WPF en ejecución mediante XAML Hot Reload.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="Un archivo .axaml de Avalonia con el autocompletado XAML abierto y XAML Preview dibujándolo junto al editor">
</picture>

Al depurar una aplicación Avalonia, el Live Visual Tree muestra sus controles tal como están y la ventana Properties muestra los detalles del que elijas: el origen del valor de cada propiedad y el motivo por el que se aplica o no cada estilo, mientras el XAML muestra el valor de cada enlace tras su línea. Los puntos de interrupción pueden colocarse en un elemento, en uno de sus atributos o en el siguiente cambio de una propiedad, y un enlace fallido aparece como una fila en Problems con una corrección que puede detener el depurador como una excepción. El perfilador muestra los fotogramas de una aplicación Avalonia, y una prueba fallida de Avalonia.Headless (xUnit v3) incluye una imagen de cada ventana tal como estaba.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="Depurando una aplicación Avalonia: el Live Visual Tree con los detalles de un elemento y los valores de enlace después de las líneas XAML">
</picture>

Los proyectos WPF reciben la misma ayuda de XAML en cualquier sistema, con rutas de enlace comprobadas frente al contexto de datos de tiempo de diseño. En Windows, XAML Preview dibuja archivos WPF, y el Live Visual Tree de una aplicación WPF depurada muestra de dónde proviene cada valor y qué estilos y disparadores lo establecieron, con Break When Value Changes y sus enlaces fallidos. En otros sistemas, un proyecto WPF o Windows Forms se compila para ofrecer ayuda de código y avisa de que solo se ejecuta en Windows.

En Windows, el diseño de un formulario de Windows Forms se muestra junto a su código, dibujado por el propio Windows Forms mientras escribes: arrastra controles desde el Toolbox, colócalos, ánclalos y acóplalos, edita sus propiedades y eventos, y cada cambio se escribe en el `.Designer.cs` tal como lo hace el diseñador de Windows Forms, en un solo paso de Undo. El XAML de WinUI se autocompleta y comprueba mientras escribes (`{x:Bind}` frente al código de la página), y sus aplicaciones empaquetadas y sin empaquetar se ejecutan y depuran con Hot Reload. Una página de .NET MAUI se previsualiza como teléfono, tableta o escritorio en cualquier sistema, redibujándose al editar una vista que incluye, y XAML Hot Reload llega a ella cuando se ejecuta en un dispositivo o emulador Android, un simulador iOS o el Mac. La [página de diseñadores](https://passenger-ide.net/designers) del sitio web tiene el resto.

### Contenedores y Aspire

Cada archivo compose (con su override), cada proyecto con un Dockerfile o que pida su imagen al SDK de .NET, cada `.dcproj` y cada AppHost de Aspire es una configuración de ejecución al abrir la solución, y cada servicio .NET en él se ejecuta bajo el depurador, Hot Reload y el perfilador. Passenger trabaja mediante tu propio comando `docker` y todo lo que alcance su contexto: Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman o un motor remoto. De forma predeterminada, compila los servicios .NET él mismo y ejecuta cada uno desde su compilación, de modo que un cambio de código no requiere reconstruir la imagen y Rerun reinicia solo los servicios cuya compilación cambió. Debug detiene cada servicio al inicio y se adjunta dentro de su contenedor, y un servicio puede depurarse, reiniciarse o perfilarse mientras los demás siguen ejecutándose. New Solution y New Project crean el Dockerfile, el archivo compose o el AppHost de un nuevo servicio, listo para Run o Debug.

La ventana Containers enumera los proyectos Compose con sus servicios, los demás contenedores, imágenes, volúmenes y redes, con sus registros, estadísticas, archivos y detalles. Los Dockerfiles y archivos compose cuentan con servidores de lenguaje, comprobaciones de BuildKit y la lectura propia de Compose mientras escribes. Publish publica la imagen de contenedor del SDK con varias etiquetas y plataformas, y las vulnerabilidades conocidas de una imagen se muestran a través de tu propio Docker Scout cuando lo solicitas.

El orquestador de Aspire pide a Passenger iniciar cada recurso de proyecto de un AppHost. La ventana Aspire muestra los recursos con su estado, salud y direcciones, sus consolas, registros y trazas, sus referencias y esperas en ambos sentidos, las métricas de cada uno en gráficos y el AppHost como un grafo; los contenedores que crea se gestionan con su ejecución. Un servicio que lee una cadena de conexión que su AppHost no le proporciona se marca con una corrección que añade `WithReference`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="Un AppHost de Aspire depurado en Passenger: el servicio API detenido en un punto de interrupción con sus valores después de las líneas, una pestaña Debug por cada servicio y la ventana Aspire mostrando ambos servicios en ejecución con los detalles de la API">
</picture>

### Aplicaciones web y sus datos

La ventana Requests muestra cada petición que atiende una aplicación web en ejecución y los comandos de base de datos que ejecutó, con sus tiempos y filas, marcando los casos N+1 o consultas lentas, para Run, Debug y Profile y para los servicios de una ejecución compose o un AppHost: Passenger lee los propios eventos de ASP.NET Core y EF Core, solo mientras miras. La ventana Migrations enumera las migraciones de cada DbContext y si la base de datos las tiene, en el entorno que elijas (el de su ejecución, Staging o uno que escribas), y corrige lo que detendría a `dotnet ef` (la herramienta, el paquete Design, un proveedor desfasado) antes de ejecutarlo. La ventana Endpoints enumera las peticiones de tus archivos `.http` y las rutas de cada proyecto web, leídas de su código sin compilar, y crea peticiones a partir del documento OpenAPI de la aplicación. Activa Collect logs and traces y los registros y trazas OpenTelemetry de una ejecución aparecerán junto a su consola.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="La ventana Requests de Passenger siguiendo la API ASP.NET Core de una aplicación Aspire en ejecución, bajo el manejador de API mínima que recorre las plantas: cada petición GET /plants/thirsty marcada como N+1 y su consulta SQL repetida marcada como ×6 con sus lecturas y tiempos">
</picture>

### DB Deck

DB Deck reúne las herramientas de bases de datos de Passenger: SQLite, PostgreSQL, SQL Server, MySQL y MariaDB, DuckDB, ClickHouse, Snowflake, Redshift e IBM Netezza, las bases de datos de Azure con Entra ID y las de AWS con IAM o Secrets Manager, y Cosmos DB, MongoDB, Redis, DynamoDB y Cassandra, cada una con un controlador incluido en Passenger. Encuentra las conexiones que tu aplicación, sus user secrets y tu ejecución de Compose o Aspire ya usan, y se conecta solo cuando se lo pides; SQLite y DuckDB, que se ejecutan dentro de Passenger, no acceden a ningún archivo fuera de tu carpeta abierta. Explora un esquema, escribe SQL con autocompletado desde la base de datos en vivo, edita filas en una cuadrícula y envíalas en una sola transacción, lee planes de ejecución, compara esquemas, dibuja diagramas y conéctate a través de SSL o un túnel SSH. La [página de DB Deck](https://passenger-ide.net/databases) del sitio web tiene el resto.

Para Azure SQL, elige SQL Server y, en Cloud sign-in, Microsoft Entra ID. Connect y Test Connection abren tu navegador cuando necesitas iniciar sesión, en el inquilino al que pertenece tu servidor, y continúan por sí solos una vez hecho. Tu inicio de sesión se guarda en el almacén de credenciales de tu sistema, nunca en un archivo.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="DB Deck en Passenger: la base de datos SQLite de la API, hallada desde la cadena de conexión en su appsettings.json, abierta en el árbol de la derecha con sus tablas Plants y Waterings, y las filas de la tabla Plants en una cuadrícula entre las pestañas del editor con herramientas para añadir, eliminar, filtrar y enviar">
</picture>

### Godot 4

Un juego de Godot 4, en C# o solo en GDScript, se ejecuta, depura, perfila y usa Hot Reload con el Godot configurado en Settings | Languages and Frameworks | Godot o el detectado automáticamente. Un punto de interrupción en C# o GDScript detiene el juego y un script guardado se recarga en él; Run Current Scene reproduce la escena abierta, Run Another Copy abre hasta 16 copias para multijugador y, en Windows, macOS y Linux con X11, el juego puede dibujarse en un panel junto a su código. New Project crea un juego, Publish lo exporta mediante sus preajustes y `project.godot` se abre como una página de ajustes.

El C# del juego se comprueba frente a sus escenas: rutas y tipos de `GetNode<T>`, rutas `res://` y `uid://`, valores `[Export]`, señales y sus manejadores, y cualquier cadena que acepte Godot (acciones de entrada, grupos, animaciones, autoloads, parámetros de shaders, traducciones, capas, elementos de tema) se autocompletan, comprueban y renombra; una escena que Godot no cargaría se marca con correcciones. GDScript se analiza mediante la adaptación de Passenger del analizador sintáctico y semántico de Godot: advertencias y errores de Godot con sus correcciones, autocompletado, información al pasar el cursor, Find Usages, refactorizaciones que llegan a C# y a las escenas, y Reformat Code según la guía de estilo de Godot, casi siempre sin iniciar Godot. Los shaders se comprueban como los comprueba el compilador de Godot, mostrando todos los errores y advertencias a la vez.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Un GDScript en Passenger con la ayuda de código abierta y una advertencia de Godot en sus propias palabras, sin ejecutar el editor de Godot">
</picture>

Mientras el juego se ejecuta, el Live Visual Tree muestra su árbol de escenas y valores, ajustables mientras juegas y guardables en la escena, seleccionando nodos con un clic en el juego; los valores de sus miembros se muestran tras sus líneas y los errores quedan fijados a ellas tras la ejecución. Un perfil combina las funciones de GDScript y los tiempos de fotograma de Godot junto con C# en un mismo árbol de llamadas. Las pruebas GdUnit4, GUT y GoDotTest se ejecutan y depuran en la ventana Unit Tests. El complemento de Passenger para el editor de Godot depura en Passenger el juego que inicia el propio Play de Godot, y Passenger pasa a ser el editor de scripts de Godot en un solo paso. La [página de Godot](https://passenger-ide.net/godot) del sitio web tiene el resto.

### El editor y C#

Un control de texto propio basado en un rope inmutable: múltiples cursores, plegado, ajuste de línea, Extend Selection, plantillas live, postfix y surround, inlay hints, y divisiones y pestañas en ventanas independientes; cada pulsación cuesta lo que cambió, no el tamaño del archivo. C# proviene de Roslyn: diagnósticos, autocompletado, correcciones rápidas con bombilla, refactorizaciones (Change Signature, Extract Interface, Move, Pull Members Up, Safe Delete y más), Go to Declaration, Implementation y Base Symbols, Find Usages, jerarquías de llamadas y tipos, y código descompilado de bibliotecas; Problems enumera los de toda la solución sin compilar. Haz clic en la muestra de color antes de un color en C#, XAML o CSS para elegir otro. Un programa basado en archivo (`dotnet run app.cs`) se abre como su propio proyecto, y un filtro de solución (`.slnf`) carga solo los proyectos que nombra. El modo Vim está a un ajuste de distancia.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Editor C# de Passenger: autocompletado abierto tras un punto, inlay hints y las barras de cambio de las líneas sin confirmar">
</picture>

Los archivos Razor y Blazor reciben ayuda de C# y HTML a la vez, y el atributo `class` autocompleta desde todas las hojas de estilo que usa la página. Los archivos de proyecto autocompletan propiedades, elementos y versiones de paquetes con el valor evaluado de cada propiedad, y Reformat Code los da formato —igual que a `NuGet.config` y cualquier otro XML— según tu `.editorconfig`. JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles y YAML pasan por sus servidores de lenguaje en Node.js o Bun, con ESLint, Prettier, Oxlint, Oxfmt y Biome del propio proyecto comprobando, corrigiendo y formateando según corresponda. Passenger tiene trece temas propios, todos salvo tres en versión oscura y clara, y cada archivo tiene un icono acorde a los colores de cada tema.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="La ventana de Passenger cambiando de tema cada dos segundos, cada uno nombrado en su barra de título: Passenger, Cubicle, Harbour, Sorbet, Nocturne, Saffron, Bonbon, Ledger, Slate, Orbit, Nightjar, Moss y Phosphor, con la página clara pasando sobre Nocturne, Slate y Nightjar, que son solo oscuros">
</picture>

### En tu idioma

Passenger habla alemán, francés, español, italiano, portugués brasileño, turco, chino simplificado, japonés, hindi y panyabí además de inglés, siguiendo el idioma de tu sistema o el indicado en Settings | General | Language, con cambio inmediato sin reiniciar. Los números, fechas, ordenación y búsqueda también siguen el idioma, y los errores comunes de .NET se muestran en él. Las traducciones se hicieron por máquina y siguen marcadas como tales hasta que alguien que hable el idioma las revise, como está ocurriendo ahora con el alemán; [docs/translating](docs/translating/README.md) explica cómo mejorar una.

### Y el resto

- **Git:** la ventana Commit, el registro con su gráfico de ramas, diferencias lado a lado con las palabras cambiadas resaltadas, blame, barras de cambio que permiten revertir una modificación, historial de un archivo, carpeta o selección, stashes, resolución de conflictos en una fusión de tres vías y commits firmados con SSH, GPG o X.509, mostrando cada firma en el registro.
- **Búsqueda:** Search Everywhere, Go to File, Go to Symbol y Find Action, Find and Replace in Files, Find Usages y Show Usages, Recent Files y Recent Locations, marcadores y File Structure; un clic con tecla modificadora o un botón propio del ratón ejecuta cualquier acción vinculada.
- **Compilar, ejecutar y publicar:** una vista Solution tal como la evalúa MSBuild, compilaciones con sus errores en Problems, configuraciones de ejecución desde tus perfiles de inicio, consolas cuyos marcos de pila enlazan a sus líneas y Publish a una carpeta, imagen de contenedor o los propios publicadores y pasos de despliegue de un AppHost de Aspire.
- **Pruebas unitarias:** xUnit, NUnit, MSTest y TUnit, a través de VSTest o Microsoft.Testing.Platform, y las pruebas GdUnit4, GUT y GoDotTest de un juego Godot, detectadas desde el código antes de compilar, también las de bUnit en archivos `.razor`, cualquier prueba depurable y los últimos resultados guardados entre reinicios; Run with Coverage marca las líneas alcanzadas y las pruebas continuas vuelven a ejecutar las afectadas por tu edición al guardar.
- **NuGet:** los orígenes de tu `nuget.config`, instalación, actualización y eliminación de paquetes, administración central de paquetes y versiones vulnerables marcadas con la mínima que las corrige.
- **Historial local, terminal, tablas y vistas previas:** cada versión de tus archivos que Passenger ha visto; un emulador de terminal propio; archivos CSV, TSV, Excel, `.resx` y XLIFF como tablas, y vista previa de imágenes, fuentes, SVG y HTML.
- **Actualizaciones** que se instalan solas en Windows, macOS y Linux y después muestran las novedades.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="El registro de la ventana Git con su gráfico de ramas y los detalles de un commit">
</picture>

## Instalación

En [passenger-ide.net](https://passenger-ide.net/#download) encontrarás la descarga para cada sistema:

- **macOS:** una imagen de disco para Macs con Apple Silicon o una para Macs Intel. Arrastra Passenger a Aplicaciones. Para su comando, elige Tools | Add the passenger-ide Command…: enlaza `~/.local/bin/passenger-ide` sin administrador y, si tu `PATH` no incluye `~/.local/bin`, lo añade al archivo de inicio de tu shell (`~/.zshrc` para zsh), indicando cuál antes de preguntar. Tools | Remove the passenger-ide Command… quita el enlace. O instálalo con Homebrew, `brew install passenger-ide`, que también añade el comando `passenger-ide` a tu `PATH`.
- **Windows:** un instalador para x64 o Arm64, que se instala solo para ti, sin administrador, y añade el comando `passenger-ide` a tu `Path`; desinstalarlo lo quita. Un terminal abierto después de la instalación lo encuentra; uno ya abierto conserva su `Path` anterior, así que abre uno nuevo. O instálalo con WinGet, `winget install PassengerIDE.Passenger`, que ejecuta el mismo instalador.
- **Linux:** un archivo comprimido para x64 o Arm64. Descomprímelo y ejecuta su `install.sh`, solo para ti o con `--system` para todos, lo que enlaza `passenger-ide` en `~/.local/bin` (`/usr/local/bin` para todos). Su [página de Linux](https://passenger-ide.net/linux) indica las bibliotecas necesarias; `install.sh` señala el paquete de fuentes de tu distribución si no encuentra ninguna fuente y actualiza la caché de fontconfig si no lista ninguna instalada.
- **Portable:** un zip para Windows (x64 o Arm64) o macOS (Apple Silicon o Intel), o el archivo comprimido de Linux. Descomprímelo en cualquier lugar —incluida una memoria USB— y crea una carpeta llamada `data` dentro de la carpeta Passenger: esa copia guarda allí su configuración, diseño, carpetas de confianza e historial, nunca en tus carpetas personales, y avisa cuando hay una versión nueva sin reemplazarse a sí misma.

En una terminal, `passenger-ide [folder, solution or file]` lo abre en Passenger, pasándoselo a la instancia ya abierta si la hay, y `passenger-ide . --file Program.cs --caret 12:5` abre un archivo de la carpeta en una línea concreta. `passenger-ide --worktree NAME`, ejecutado dentro de un repositorio Git, abre su worktree en la rama o carpeta llamada NAME, con la solución que muestra una ventana del repositorio, igual que Open Worktree…. El comando es el mismo en todos los sistemas y nunca es `passenger`, que pertenece a Phusion Passenger.

Una copia instalada mediante el instalador, la imagen de disco o `install.sh` se actualiza sola y después muestra las novedades. Passenger necesita:

- **un SDK de .NET** para los proyectos que abras (.NET 8 o posterior), con el que los compila y ejecuta. Si falta uno, Passenger te indica cuál es; su propio servidor de lenguaje, host de proyecto y depurador se ejecutan en el .NET que incluye, sea cual sea el de tu máquina;
- **Git**, para el control de versiones;
- **Node.js**, o **Bun** para una carpeta que lo use, para JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles y YAML; C#, XAML, GDScript y los shaders funcionan sin ellos;
- para juegos de Godot, **Godot 4** (su compilación .NET para C#), encontrado mediante `GODOT`, el `PATH` o tus aplicaciones, o configurado en Settings | Languages and Frameworks | Godot; Passenger está probado con Godot 4.7 y 4.8;
- para la depuración WebAssembly de Blazor, **Chrome, Edge u otro navegador Chromium**;
- para contenedores, **un motor de contenedores que ejecute contenedores Linux** (Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman o un motor remoto).


## Tu agente de programación usando el IDE igual que tú

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Un agente en la terminal de Passenger controlando la aplicación Avalonia en construcción mediante MCP: inicia la aplicación en el depurador, encuentra su botón Water, hace clic en él y lee la humedad de las plantas, mientras el Live Visual Tree muestra el botón pulsado, ahora enfocado">
</picture>

Conecta un agente de programación con IA como Claude Code, Codex, GitHub Copilot o Antigravity a Passenger y trabajará a través del IDE, no solo sobre tus archivos. Encuentra dónde se declaran y usan las cosas, lee las advertencias, y renombra, corrige y formatea el código como lo hace el IDE. Compila, ejecuta y prueba, establece puntos de interrupción, avanza paso a paso, lee y cambia variables, aplica Hot Reload y perfila una ejecución. Inicia, depura y detiene un servicio compose o un recurso de Aspire y lee sus registros, trazas y métricas; lee las rutas y peticiones en vivo de una aplicación web; ejecuta migraciones de EF Core, hace commits, resuelve conflictos y añade paquetes. Cuando el programa es una aplicación Avalonia, un juego Godot o una aplicación WPF en Windows, lo ve y maneja como lo haría una persona al probarlo, sin quitarte el foco ni el puntero, y mediante el complemento de Passenger modifica escenas en tu editor de Godot, siendo cada cambio un paso de deshacer de Godot. Al conectarse, Passenger le indica qué herramienta hace qué, así que no tienes nada que explicar.

Hay dos formas de entrar, cada una mediante una bandera en el propio ejecutable de Passenger:

- **`--mcp-attach`** se conecta a la ventana que tienes abierta sobre la carpeta en la que trabaja el agente, o sobre una carpeta dentro de ella (`--mcp-attach PID` elige una de las ventanas de Passenger), de modo que sus puntos de interrupción y detenciones se ven en tu editor y sus ejecuciones en tu ventana Run; nunca trae la ventana al frente. Su primera llamada abre la carpeta en Passenger, iniciándolo si hace falta, y nunca se conecta a una ventana de una carpeta no relacionada.

  La ventana te pregunta antes de dejar entrar a un agente (Allow, Don't allow o Always for this folder), salvo que hayas activado Settings | Agents | Enable MCP Server. Vuelve a preguntar antes de cada llamada a una herramienta que modifique algo, en tu idioma: Allow Once para esa llamada, Allow until Close para esa herramienta hasta que cierres la ventana o abras otra carpeta en ella, o Allow Always para esa herramienta en esta carpeta, que Settings | Agents revoca. Un agente que vaya a hacer varios cambios puede pedir permiso una sola vez para todas las herramientas: Allow Once dura entonces hasta que se desconecte, y Deny sigue preguntando por cada herramienta. Una pregunta sin respuesta en dos minutos vuelve al agente como no respondida.
- **`--mcp FOLDER`** inicia un Passenger propio del agente sin ventana, sobre una carpeta o solución, para trabajos que realiza en solitario. No pregunta nada, así que es adecuado para un agente que dejas trabajando mientras no estás.

Los ayudantes de un mismo agente que comparten su conexión pueden trabajar cada uno en su propio worktree de Git: una pregunta que nombra un archivo o carpeta de otro worktree del repositorio se responde sobre el código de ese worktree, mediante un Passenger sin ventana que termina cuando nadie le pregunta durante un tiempo, o mediante tu propia ventana si tienes una abierta allí. A tu lado, solo lee: un cambio allí necesita una ventana tuya sobre ese worktree para preguntarte en ella. Una compilación o una ejecución de pruebas es siempre de la carpeta que está abierta, y así lo indica.

Passenger detecta los agentes de IA instalados en tu equipo y ofrece una vez conectarlos en un solo clic, para este proyecto o globalmente; Settings | Agents enumera cada uno con Connect y Disconnect y muestra exactamente qué cambiará antes de aplicarlo. Para configurar uno a mano, la misma página muestra la configuración de cada agente con la ruta de esta copia rellenada y un botón Copy, y la [página de agentes](https://passenger-ide.net/agents#setup) del sitio web tiene las mismas configuraciones: Claude Code, Claude Desktop, Codex, GitHub Copilot, Antigravity, Grok Build, OpenCode, Pi y T3 Code. Passenger está en `/Applications/Passenger.app/Contents/MacOS/Passenger` en Mac, `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe` en Windows y `~/.local/bin/passenger-ide` en Linux (`/usr/local/bin/passenger-ide` si se instaló para todos). Un `.mcp.json` en el repositorio lo pone a disposición de todos los que trabajen ahí con Claude Code o GitHub Copilot:

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

O añádelo solo para ti:

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

Una llamada que tarda un rato (una compilación, una ejecución de pruebas, una sesión de depuración esperando una parada) informa al agente de lo que hace cada 10 segundos cuando el agente solicita progreso. Con Settings | General | Diagnostics | Trace protocol messages activado, `mcp.log` en la carpeta de registros guarda cada llamada del agente, qué esperó y durante cuánto tiempo.

El propio [`.mcp.json`](.mcp.json) de este repositorio ejecuta [`tools/mcp.sh`](tools/mcp.sh), el mismo script que ejecuta `just mcp`: la última compilación Debug con `--mcp` sobre esta carpeta, ejecutada desde un clon de la compilación para que recompilar Passenger nunca cambie los archivos bajo el IDE del agente.

## Compilación

Compilar requiere el SDK de .NET 11 (11.0.101 o un SDK 11.0 posterior, tal como pide [`global.json`](global.json)) y `just`, el ejecutor de comandos. Las pruebas necesitan además:

- **el SDK de .NET 10** al lado, ya que los programas que depuran las pruebas del depurador ([`tests/Debuggees`](tests/Debuggees)) y la mayoría de los proyectos que generan las pruebas se ejecutan en .NET 10;
- **Git**, que usa el IDE para sus funciones de Git y las pruebas para las suyas;
- en Linux, **las bibliotecas X11 y fontconfig** que indica la [página de Linux de Passenger](https://passenger-ide.net/linux), que las pruebas headless también usan para dibujar texto;
- **Node.js**, para las pruebas de lenguajes web, que se omiten sin él indicando por qué;
- **un motor de contenedores que ejecute contenedores Linux** (Docker Desktop, Docker Engine, Colima, OrbStack), para las pruebas de contenedores, que se omiten sin él indicando por qué.

**Python 3** ejecuta `just test` y las recetas que escriben o comprueban archivos generados (`just icons`, `just file-icons`, `just themes`, `just unicode-widths`, `just notices`, `just test-times`) y algunas de macOS (`just app-icon`, `just package-mac`, `just site-shots`). Para usar lo que compilas, Passenger necesita los mismos requisitos que una versión publicada ([instalación](#installing)).

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

Cada receta establece `AVALONIA_TELEMETRY_OPTOUT=1`. De lo contrario, la tarea de compilación de Avalonia (Avalonia.BuildServices, incluida en cada paquete de Avalonia) envía a AvaloniaUI un registro de cada compilación: un ID de máquina que conserva, hashes de los nombres de equipo, usuario y proyecto, el sistema, el IDE y el CI en que se ejecutó. Solo lee su exclusión desde el entorno, así que establece la variable tú mismo si compilas fuera de `just` (`dotnet build`, un IDE, etc.).

Los paquetes proceden únicamente de nuget.org (`nuget.config`), en las versiones y contenidos fijados por el `packages.lock.json` de cada proyecto, y en Windows y Linux solo tal como los firmó nuget.org (NuGet no comprueba firmas en macOS). Un restore en tu equipo actualiza un archivo lock cuando añades o cambias un paquete; confírmalo junto con el cambio, ya que CI solo restaura lo que indican los archivos lock.

El sitio web está en [`site/`](site), HTML y CSS simples que `just site` genera desde [`site-src/`](site-src) (páginas Astro escritas una sola vez como componentes Svelte, con los textos de cada idioma desde `tools/site-words`), y se despliega en [passenger-ide.net](https://passenger-ide.net) cuando se ejecuta manualmente el flujo de trabajo Site.

## Contribuir

Informar de un problema es lo que más ayuda. [`CONTRIBUTING.md`](CONTRIBUTING.md) explica cómo hacerlo, qué issues aceptan un pull request (`help wanted`) y qué se necesita para trabajar en Passenger.

## Licencia

MIT (`LICENSE`). El código y los recursos de terceros conservan sus propias licencias, enumeradas en `THIRD_PARTY_NOTICES.md`.
