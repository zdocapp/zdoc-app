<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://zdoc.app/zh/rootsli/claude-quickstart-cn) | 
[English](https://zdoc.app/en/rootsli/claude-quickstart-cn) | 
[Deutsch](https://zdoc.app/de/rootsli/claude-quickstart-cn) | 
[Español](https://zdoc.app/es/rootsli/claude-quickstart-cn) | 
[français](https://zdoc.app/fr/rootsli/claude-quickstart-cn) | 
[日本語](https://zdoc.app/ja/rootsli/claude-quickstart-cn) | 
[한국어](https://zdoc.app/ko/rootsli/claude-quickstart-cn) | 
[Português](https://zdoc.app/pt/rootsli/claude-quickstart-cn) | 
[Русский](https://zdoc.app/ru/rootsli/claude-quickstart-cn)

# Kit de início rápido do Claude (Edição em chinês)

Kit inicial de configuração do Claude em chinês, contendo modelos de configuração global do Claude, modelos de configuração em nível de projeto e modelos de configuração `.claude` (hooks, rules, skills, etc.), permitindo configurar rapidamente do zero as regras do Claude para o seu projeto.

## Instalação

1. **Regras globais**: Copie o conteúdo de `global-CLAUDE.md` para o diretório de configuração global e renomeie para `~/.claude/CLAUDE.md` [Opcional]
2. **Regras do projeto**: Copie toda a pasta `.claude/` para o diretório raiz do projeto
3. **Regras do projeto**: Copie `CLAUDE.md` para o diretório raiz do projeto
4. [**Instalar Superpowers**](https://github.com/obra/superpowers): O Superpowers reúne uma coleção de skills e instruções (como brainstorming, revisão de código, TDD, depuração, etc.) que ampliam muito os recursos e a eficiência do Claude Code [Recomendado]
5. [**Instalar planning-with-files**](https://github.com/OthmanAdi/planning-with-files): O planning-with-files é uma ferramenta de planejamento de projetos baseada em arquivos que ajuda a gerenciar planos de projeto com mais facilidade [Recomendado]
> Esta ferramenta é baseada na tecnologia central do Manus e vale a pena experimentar
6. Instalação concluída

```
项目根目录/
├── global-CLAUDE.md                   <- 全局配置
├── CLAUDE.md                          <- 项目级配置
├── .claude/                           <- 完整复制此文件夹
│   ├── settings.json                  <- 钩子配置（自动PRD检测）
│   ├── hooks/
│   │   └── prd-detector.py            <- PRD关键字检测钩子
│   ├── skills/
│   │   └── debug-helper/
│   │   │   └── SKILL.md               <- /debug-helper 技能
│   │   └── git-commit/
│   │   │   └── SKILL.md               <- /git-commit 技能
│   │   └── prd-create/
│   │       └── SKILL.md               <- /prd-create 技能
│   └── rules/
│       ├── coding-style.md            <- 编码风格规范
│       ├── date-rules.md              <- 日期计算规则
│       ├── execution-rules.md         <- 执行完整性规则
│       ├── prd-guide.md               <- PRD编写参考指南
│       ├── project-rules.md           <- 开发流程规范
│       └── security-rules.md          <- 安全规则
├── src/
└── ...
```

6. Ajuste os arquivos de configuração conforme a realidade do seu projeto, especialmente a seção "Stack tecnológico" em `CLAUDE.md`
7. Após iniciar o Claude Code, as regras serão aplicadas automaticamente

## Descrição de cada arquivo

| Arquivo | Função | Descrição |
|------|------|------|
| `global-CLAUDE.md` | Configuração global | Contém regras globais, como nome do projeto, descrição do projeto, stack tecnológico, etc. |
| `CLAUDE.md` | Configuração em nível de projeto | Contém regras em 8 grandes blocos: idioma do projeto, stack tecnológico, qualidade, segurança, arquitetura, etc. |
| `settings.json` | Configuração de hooks | Configura a detecção automática de palavras-chave de PRD |
| `prd-detector.py` | Hook de detecção de PRD | Identifica palavras-chave relacionadas a PRD na entrada do usuário e fornece orientações de uso |
| `SKILL.md` | Skill de geração de PRD | Digitar `/prd-create` dispara o fluxo de redação de PRD em cinco etapas |
| `coding-style.md` | Padrões de estilo de código | 8 normas sobre nomenclatura, definição de constantes, restrições de tipos, tratamento de erros, etc. |
| `project-rules.md` | Normas do processo de desenvolvimento | 10 regras sobre TDD, verificação prévia de riscos, padrões de commit, tratamento de erros, etc. |
| `date-rules.md` | Regras de cálculo de datas | Cálculos de data devem ser feitos via código; é proibido depender de estimativa mental do LLM (4 regras no total) |
| `execution-rules.md` | Regras de integridade de execução | 4 normas de execução: validação pós-alteração, busca global, busca de variantes, etc. |
| `security-rules.md` | Regras de segurança | 6 grandes blocos: autenticação e autorização, OWASP Top 10, gestão de chaves, etc. |
| `prd-guide.md` | Referência de redação de PRD | Guia de referência em cinco etapas para transformar ideias de produto em um documento PRD padrão |

## Como usar o recurso de documento de requisitos de produto (PRD)

Digite diretamente frases como «Quero criar um app assim» e o sistema guiará você automaticamente para o fluxo de redação de PRD.

### Método 1: Detecção automática (acionada por hook)

Digite naturalmente como em uma conversa do dia a dia:
- "Me ajude a criar um app de recomendação esportiva"
- "Me ajude a escrever um documento de requisitos"
- "Gere para mim uma proposta de serviço"

Ao detectar palavras-chave relacionadas a PRD, o sistema sugerirá automaticamente o uso do comando `/prd-create`.

### Método 2: Chamada manual (comando de skill)

Digite diretamente `/prd-create` no Claude Code para iniciar imediatamente o fluxo padrão de redação de PRD em cinco etapas.

### Fluxo em cinco etapas

| Etapa | Tema | Função específica |
|------|------|--------|
| Etapa 1 | Concretização da ideia | Por meio de 4 perguntas-chave, transforma ideias vagas em requisitos claros |
| Etapa 2 | Avaliação de viabilidade comercial | Avaliação com 5 critérios para decisão de aprovação + análise de 3 concorrentes |
| Etapa 3 | Pesquisa técnica | Definir o stack tecnológico + coletar referências e soluções de implementação |
| Etapa 4 | Gerar documento PRD | Gera automaticamente um documento PRD completo seguindo 10 seções padrão |
| Etapa 5 | Ações seguintes | Escolher salvar em `docs/PRD.md`, editar o documento ou iniciar o desenvolvimento diretamente |

## Explicação do sistema de hooks

### O que é um hook?
Um hook é um script executado automaticamente quando um evento específico é acionado no Claude Code.
Este projeto inclui um hook que detecta automaticamente palavras-chave relacionadas a PRD **quando o usuário envia uma mensagem**.

### Como funciona
1. Você envia uma mensagem para o Claude Code
2. `prd-detector.py` procura palavras-chave de PRD na mensagem
3. Ao encontrar correspondência, exibe automaticamente a dica: recomenda-se usar `/prd-create`
4. Sem correspondência, executa silenciosamente sem interferir na conversa normal

### Personalizar palavras-chave
Abra o arquivo `.claude/hooks/prd-detector.py` e edite `POSITIVE_KEYWORDS` e `NEGATIVE_KEYWORDS` conforme desejar.

## 5 grandes dores de desenvolvimento resolvidas por esta configuração

| Cenário | Causa | Solução na configuração | Direção de otimização avançada |
|------|------|----------------|---------------|
| Mexe em um lugar, quebra vários | Mesma configuração espalhada em vários lugares | Segue o princípio SSOT (fonte única de verdade), definida em apenas um local | Validação automática para evitar esquecimentos ao alterar |
| Estilo de código da IA muda toda hora | Sem regras unificadas, a IA decide aleatoriamente | `CLAUDE.md` fornece normas obrigatórias unificadas | Regras detalhadas personalizáveis por projeto |
| Os mesmos erros se repetem | A IA não lembra de falhas anteriores | Evitados antecipadamente por regras de tratamento de erros e segurança | Base de conhecimento de erros acumulada automaticamente |
| Código fica cada vez mais inchado e confuso | Arquivos grandes demais, responsabilidades misturadas | Segue o princípio SRP (responsabilidade única) + limite de linhas por arquivo | Suporte a ferramentas automáticas de refatoração e divisão de código |
| Não saber por onde começar a alterar | Falta de visibilidade da estrutura geral do projeto | Impõe verificação antes de alterar e fluxo TDD | Análise automática da estrutura do projeto com IA + fluxos avançados |

## Como validar se a configuração está ativa
1. Digite no Claude Code: `告诉我这个项目的所有规则`
2. Confirme se a resposta está em chinês simplificado
3. Verifique se identifica corretamente o stack tecnológico do projeto (Next.js, TypeScript, etc.)
4. Digite: `写代码需要遵守哪些规范？`; se mencionar princípios como SSOT e SRP, a configuração está funcionando corretamente

## Perguntas frequentes (FAQ)

**P: Como devo alterar o stack tecnológico?**
R: Modifique a seção "技术栈" do `CLAUDE.md` de acordo com o seu projeto. Você pode usar React, Vue, Python ou qualquer outra tecnologia.

**P: Funciona no editor Cursor?**
R: O Cursor usa o arquivo `.cursorrules`. Copiar o conteúdo de `CLAUDE.md` para `.cursorrules` traz um efeito semelhante.

**P: Sinto que nada mudou após configurar?**
R: Reinicie o Claude Code e digite novamente «告诉我项目规则». Se ainda não reconhecer, verifique se os caminhos das pastas estão no local correto.

**P: O comando `/prd-create` não responde?**
R: Verifique se o arquivo `.claude/skills/prd-create/SKILL.md` existe. Após reiniciar o Claude Code, a skill será reconhecida. As skills funcionam apenas no Claude Code (não têm suporte em outros editores como o Cursor).

**P: E se o hook não funcionar?**
R: Verifique nesta ordem:
1. Verifique se `.claude/settings.json` existe
2. Verifique se o Python 3 está instalado (`python3 --version`)
3. Execute o comando de teste: `echo '{"prompt":"想做应用"}' | python3 .claude/hooks/prd-detector.py`
4. Se houver saída, está funcionando; sem saída, nenhuma palavra-chave correspondeu

**P: Quero desativar o hook**
R: Basta remover a seção `"hooks"` de `.claude/settings.json`. Os arquivos de regras (`rules/`) e a skill (`/prd-create`) funcionam de forma independente sem o hook.

**P: Os testes passaram, mas ainda aparecem bugs**
R: Os testes cobrem apenas os cenários que você escreveu; é preciso adicionar casos de borda como valores nulos, quedas de rede e grandes volumes de dados. As regras de verificação prévia de riscos em `project-rules.md` existem justamente para evitar essas omissões.

## Limitações deste kit

Este pacote é uma **configuração básica de regras estáticas** e não inclui os seguintes recursos avançados:

- **Não exibe alertas pop-up mesmo quando as regras são violadas** — Se a IA ignorar as regras ao escrever código, não haverá detecção nem reversão automática
- **Operações perigosas geradas pela IA (exclusão de arquivos, force push, etc.) não podem ser interceptadas nem revertidas automaticamente** — Não há mecanismo para bloquear comandos perigosos antes da execução
- **Não oferece automação em uma linha para tarefas repetitivas complexas** — Não possui fluxos para automatizar tarefas repetitivas como criação de componentes ou configuração de páginas
- **Não permite organizar colaboração multi-IA com divisão de funções** — Não é possível formar uma equipe de IA com papéis separados para design, desenvolvimento e validação
