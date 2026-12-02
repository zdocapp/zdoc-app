<div align="center">
<h3 align="center">ldtop</h3>

[中文](https://www.readme-i18n.com/linfee/ldtop?lang=zh) |
[Español](https://www.readme-i18n.com/linfee/ldtop?lang=es) |
[Deutsch](https://www.readme-i18n.com/linfee/ldtop?lang=de) |
[français](https://www.readme-i18n.com/linfee/ldtop?lang=fr) |
[Português](https://www.readme-i18n.com/linfee/ldtop?lang=pt) |
[Русский](https://www.readme-i18n.com/linfee/ldtop?lang=ru) |
[日本語](https://www.readme-i18n.com/linfee/ldtop?lang=ja) |
[한국어](https://www.readme-i18n.com/linfee/ldtop?lang=ko)

</div>

**ldtop** (pronunciado "el-dee-top") es una interfaz de usuario de terminal (TUI) estilo k9s para gestionar servicios de macOS launchd (LaunchAgents y LaunchDaemons). Inspirada en el estilo de interacción de `htop` y enfocada en la gestión de dominios de `launchd`.

## ✨ Características

- 🚀 **Detección de servicios en tiempo real** - Escanea automáticamente todos los directorios estándar de launchd
- 🎯 **Interfaz TUI intuitiva** - Navegación y controles estilo k9s/htop
- 🔍 **Búsqueda y filtrado potentes** - Filtra servicios por etiqueta, programa o ruta
- ⚡ **Gestión rápida de servicios** - Inicia, detiene, habilita, deshabilita y reinicia servicios mediante atajos de teclado
- 📊 **Supervisión de estado** - Consulta el estado del servicio, el PID y los códigos de salida en tiempo real
- 📋 **Vista previa de Plist** - Previsualiza y edita archivos de configuración de servicios
- 📝 **Visualización de registros** - Accede a los registros del servicio (stdout/stderr) y del sistema
- 🎨 **Estado codificado por colores** - Indicadores visuales para los estados del servicio (en ejecución/detenido/error)
- 🔐 **Soporte para Sudo** - Gestiona daemons a nivel de sistema con la elevación de privilegios adecuada

## 🚀 Inicio rápido

### Instalación

#### 🌟 Probar desde GitHub (Recomendado en etapa inicial)

Dado que ldtop se encuentra en una etapa temprana de desarrollo, recomendamos probarlo directamente desde GitHub:

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### Usando uv (cuando se publique)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### Desde PyPI (cuando se publique)

```bash
pip install ldtop
ldtop
```

#### Desde el código fuente

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### Uso básico

Inicia ldtop y comienza a gestionar tus servicios de launchd:

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 Descripción general de la interfaz

```
┌─────────────────────────────────────────────────────────────────────────┐
│ Filter: [All]  Search: /…       Help: ?   Reload: R   Quit: q          │
├─────────────────────────────────────────────────────────────────────────┤
│ Label                          T  Scope   Status   PID   Program       │
│ com.example.sync               A  User    running  9321  /usr/bin/rsync│
│ homebrew.mxcl.redis            D  Local   stopped  -     /opt/.../redis│
│ com.apple.mDNSResponder        D  System  running  128   /usr/sbin/... │
│ …                                                                    … │
├─────────────────────────────────────────────────────────────────────────┤
│ [Details / Logs / Prompt Panel]                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## ⌨️ Atajos de teclado

### Navegación
- `↑↓` o `j/k` - Mover el cursor arriba/abajo
- `PgUp/PgDn` o `Ctrl+U/Ctrl+D` - Desplazarse por páginas
- `/` - Iniciar búsqueda
- `Esc` - Limpiar búsqueda
- `Tab` - Cambiar entre la tabla y el panel de detalles
- `Enter` - Ver detalles del servicio

### Gestión de servicios
- `s` - Iniciar servicio (`launchctl kickstart`)
- `t` - Detener servicio (`launchctl kill`)
- `e` - Habilitar servicio (`launchctl bootstrap`)
- `d` - Deshabilitar servicio (`launchctl bootout`)
- `r` - Reiniciar servicio

### Operaciones de archivos
- `o` - Abrir plist en `$EDITOR`
- `c` - Copiar la ruta del plist al portapapeles

### Controles de vista
- `f/n` - Siguiente filtro de ámbito
- `p` - Filtro de ámbito anterior
- `1/2/3/4` - Filtrar: Todos/Usuario/Local/Sistema
- `l` - Ver registros del servicio
- `R/Ctrl+R` - Actualizar lista de servicios

### General
- `?` - Mostrar ayuda
- `q/Ctrl+C` - Salir

## 📁 Directorios escaneados

ldtop escanea automáticamente estos directorios estándar de launchd:

- `~/Library/LaunchAgents` - Agentes de usuario (lectura/escritura)
- `/Library/LaunchAgents` - Agentes locales (lectura, sudo para escritura)
- `/Library/LaunchDaemons` - Daemons del sistema (lectura, sudo para escritura)
- `/System/Library/LaunchAgents` - Agentes del sistema (solo lectura)
- `/System/Library/LaunchDaemons` - Daemons del sistema (solo lectura)

## 🔐 Modelo de permisos

- **Directorio de usuario** (`~/Library/LaunchAgents`): Acceso completo de lectura y escritura
- **Directorios locales** (`/Library/Launch*`): Acceso de lectura, se requiere sudo para modificaciones
- **Directorios del sistema** (`/System/Library/Launch*`): Solo lectura (protegido por SIP)

## 🛠️ Desarrollo

### Configuración del entorno

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### Ejecutar pruebas

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### Calidad del código

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 Requisitos

- **Sistema operativo**: macOS 10.15+ (se recomienda Catalina o posterior)
- **Python**: 3.11 o superior
- **Dependencias**:
  - `textual>=0.80.0` - Framework TUI
  - `rich>=13.0.0` - Texto enriquecido y formato atractivo

## 🏗️ Estructura del proyecto

```
ldtop/
├── __init__.py
├── __main__.py          # CLI entry point
├── app.py               # Main Textual application
├── table.py             # Service table component
├── footer.py            # Status footer
├── help.py              # Help screen
├── clipboard.py         # Clipboard utilities
├── plist_utils.py       # Plist formatting utilities
├── core/                # Core functionality
│   ├── model.py         # Service data model
│   ├── scan.py          # Service scanning
│   ├── status.py        # Status parsing
│   ├── launchctl.py     # launchctl command wrapper
│   └── __init__.py
├── panels/              # UI panels
│   └── plist_preview.py # Plist preview screen
└── tests/               # Test suite
    ├── test_scan.py
    ├── test_status.py
    └── ...
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! No dudes en enviar un Pull Request. Para cambios importantes, abre primero un issue para debatir lo que te gustaría cambiar.

### Flujo de trabajo de desarrollo

1. Haz un fork del repositorio
2. Crea una rama de funcionalidad (`git checkout -b feature/amazing-feature`)
3. Realiza tus cambios
4. Ejecuta las pruebas y asegúrate de la calidad del código (`uv run pytest && uv run ruff check`)
5. Haz commit de tus cambios (`git commit -m 'Add amazing feature'`)
6. Haz push a la rama (`git push origin feature/amazing-feature`)
7. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT; consulta el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- **k9s** - Inspiración para el modelo de interacción TUI
- **htop** - Inspiración para el diseño limpio y eficiente de la interfaz
- **Textual** - El increíble framework TUI de Python que lo hace posible
- **launchctl** - La herramienta subyacente de macOS que impulsa todas las operaciones de servicios

## 📞 Soporte

- 📖 [Documentación](https://github.com/linfee/ldtop/wiki)
- 🐛 [Rastreador de problemas](https://github.com/linfee/ldtop/issues)
- 💬 [Debates](https://github.com/linfee/ldtop/discussions)
