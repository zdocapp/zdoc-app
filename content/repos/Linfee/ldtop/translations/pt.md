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

**ldtop** (lê-se "el-dee-top") é uma interface de usuário de terminal (TUI) no estilo k9s para gerenciar serviços launchd do macOS (LaunchAgents e LaunchDaemons). Inspirada no estilo de interação do `htop` e focada no gerenciamento de domínios `launchd`.

## ✨ Recursos

- 🚀 **Descoberta de serviços em tempo real** - Varre automaticamente todos os diretórios padrão do launchd
- 🎯 **Interface TUI intuitiva** - Navegação e controles no estilo k9s/htop
- 🔍 **Busca e filtragem poderosas** - Filtre serviços por rótulo, programa ou caminho
- ⚡ **Gerenciamento rápido de serviços** - Inicie, pare, habilite, desabilite e reinicie serviços com atalhos de teclado
- 📊 **Monitoramento de status** - Visualize o status do serviço, PID e códigos de saída em tempo real
- 📋 **Pré-visualização de Plist** - Pré-visualize e edite arquivos de configuração de serviços
- 📝 **Visualização de logs** - Acesse logs de serviços (stdout/stderr) e logs do sistema
- 🎨 **Status com código de cores** - Indicadores visuais para estados de serviço (em execução/parado/erro)
- 🔐 **Suporte a Sudo** - Gerencie daemons em nível de sistema com elevação de privilégios adequada

## 🚀 Início rápido

### Instalação

#### 🌟 Experimentar pelo GitHub (Recomendado na fase inicial)

Como o ldtop está em desenvolvimento inicial, recomendamos experimentá-lo diretamente pelo GitHub:

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### Usando uv (quando publicado)

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### Pelo PyPI (quando publicado)

```bash
pip install ldtop
ldtop
```

#### A partir do código-fonte

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### Uso básico

Inicie o ldtop e comece a gerenciar seus serviços launchd:

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 Visão geral da interface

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

## ⌨️ Atalhos de teclado

### Navegação
- `↑↓` ou `j/k` - Mover o cursor para cima/baixo
- `PgUp/PgDn` ou `Ctrl+U/Ctrl+D` - Rolar página
- `/` - Iniciar busca
- `Esc` - Limpar busca
- `Tab` - Alternar entre a tabela e o painel de detalhes
- `Enter` - Ver detalhes do serviço

### Gerenciamento de serviços
- `s` - Iniciar serviço (`launchctl kickstart`)
- `t` - Parar serviço (`launchctl kill`)
- `e` - Habilitar serviço (`launchctl bootstrap`)
- `d` - Desabilitar serviço (`launchctl bootout`)
- `r` - Reiniciar serviço

### Operações de arquivo
- `o` - Abrir plist no `$EDITOR`
- `c` - Copiar o caminho do plist para a área de transferência

### Controles de visualização
- `f/n` - Próximo filtro de escopo
- `p` - Filtro de escopo anterior
- `1/2/3/4` - Filtrar: Todos/Usuário/Local/Sistema
- `l` - Ver logs do serviço
- `R/Ctrl+R` - Atualizar lista de serviços

### Geral
- `?` - Mostrar ajuda
- `q/Ctrl+C` - Sair

## 📁 Diretórios verificados

O ldtop verifica automaticamente estes diretórios padrão do launchd:

- `~/Library/LaunchAgents` - Agentes do usuário (leitura/escrita)
- `/Library/LaunchAgents` - Agentes locais (leitura, sudo para escrita)
- `/Library/LaunchDaemons` - Daemons do sistema (leitura, sudo para escrita)
- `/System/Library/LaunchAgents` - Agentes do sistema (somente leitura)
- `/System/Library/LaunchDaemons` - Daemons do sistema (somente leitura)

## 🔐 Modelo de permissões

- **Diretório do usuário** (`~/Library/LaunchAgents`): Acesso completo de leitura/escrita
- **Diretórios locais** (`/Library/Launch*`): Acesso de leitura, sudo necessário para modificações
- **Diretórios do sistema** (`/System/Library/Launch*`): Somente leitura (protegido por SIP)

## 🛠️ Desenvolvimento

### Configuração do ambiente

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### Executando testes

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### Qualidade de código

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 Requisitos

- **Sistema operacional**: macOS 10.15+ (Catalina ou posterior recomendado)
- **Python**: 3.11 ou superior
- **Dependências**:
  - `textual>=0.80.0` - Framework TUI
  - `rich>=13.0.0` - Texto formatado e exibição elegante

## 🏗️ Estrutura do projeto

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

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para enviar um Pull Request. Para mudanças maiores, abra uma issue primeiro para discutir o que você gostaria de alterar.

### Fluxo de desenvolvimento

1. Faça um fork do repositório
2. Crie uma branch de recurso (`git checkout -b feature/amazing-feature`)
3. Faça suas alterações
4. Execute os testes e garanta a qualidade do código (`uv run pytest && uv run ruff check`)
5. Faça commit das suas alterações (`git commit -m 'Add amazing feature'`)
6. Envie para a branch (`git push origin feature/amazing-feature`)
7. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - consulte o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- **k9s** - Inspiração para o modelo de interação TUI
- **htop** - Inspiração para o design de interface limpo e eficiente
- **Textual** - O incrível framework TUI em Python que torna isso possível
- **launchctl** - A ferramenta subjacente do macOS que impulsiona todas as operações de serviço

## 📞 Suporte

- 📖 [Documentação](https://github.com/linfee/ldtop/wiki)
- 🐛 [Rastreador de Issues](https://github.com/linfee/ldtop/issues)
- 💬 [Discussões](https://github.com/linfee/ldtop/discussions)
