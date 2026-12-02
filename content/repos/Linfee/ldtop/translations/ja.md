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

**ldtop**（読み方: 「el-dee-top」）は、macOS の launchd サービス（LaunchAgents および LaunchDaemons）を管理するための k9s スタイルのターミナルユーザーインターフェース（TUI）です。`htop` の操作スタイルに着想を得ており、`launchd` ドメインの管理に特化しています。

## ✨ 主な機能

- 🚀 **リアルタイムのサービス検出** - 標準的な launchd ディレクトリをすべて自動でスキャン
- 🎯 **直感的な TUI インターフェース** - k9s/htop スタイルのナビゲーションと操作
- 🔍 **強力な検索とフィルタリング** - ラベル、プログラム、またはパスでサービスを絞り込み
- ⚡ **迅速なサービス管理** - キーボードショートカットでサービスの開始、停止、有効化、無効化、再起動を実行
- 📊 **ステータス監視** - サービスの状態、PID、終了コードをリアルタイムで表示
- 📋 **Plist プレビュー** - サービス設定ファイルのプレビューと編集
- 📝 **ログ閲覧** - サービスログ（stdout/stderr）およびシステムログへのアクセス
- 🎨 **色分けされたステータス** - サービスの状態（実行中/停止中/エラー）を視覚的に表示
- 🔐 **Sudo サポート** - 適切な権限昇格によるシステムレベルのデーモン管理

## 🚀 クイックスタート

### インストール

#### 🌟 GitHub から試す（初期段階向け推奨）

ldtop は現在開発初期段階にあるため、GitHub から直接試すことをおすすめします：

```bash
# Run directly without installation (latest from main branch)
uvx --from git+https://github.com/linfee/ldtop.git ldtop

# Or install the latest development version
uv tool install --from git+https://github.com/linfee/ldtop.git ldtop
ldtop
```

#### uv を使用する場合（公開後）

```bash
# Run directly without installation
uvx ldtop

# Or install as a tool
uv tool install ldtop
ldtop
```

#### PyPI から（公開後）

```bash
pip install ldtop
ldtop
```

#### ソースから

```bash
git clone https://github.com/linfee/ldtop.git
cd ldtop
uv run ldtop
```

### 基本的な使い方

ldtop を起動して launchd サービスの管理を始めましょう：

```bash
ldtop                    # Start TUI interface
ldtop --help             # Show help
ldtop --log-level DEBUG  # Enable debug logging
```

## 📱 インターフェース概要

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

## ⌨️ キーボードショートカット

### ナビゲーション
- `↑↓` または `j/k` - カーソルを上下に移動
- `PgUp/PgDn` または `Ctrl+U/Ctrl+D` - ページスクロール
- `/` - 検索を開始
- `Esc` - 検索をクリア
- `Tab` - テーブルと詳細パネルを切り替え
- `Enter` - サービスの詳細を表示

### サービス管理
- `s` - サービスを開始（`launchctl kickstart`）
- `t` - サービスを停止（`launchctl kill`）
- `e` - サービスを有効化（`launchctl bootstrap`）
- `d` - サービスを無効化（`launchctl bootout`）
- `r` - サービスを再起動

### ファイル操作
- `o` - `$EDITOR` で plist を開く
- `c` - plist のパスをクリップボードにコピー

### 表示制御
- `f/n` - 次のスコープフィルター
- `p` - 前のスコープフィルター
- `1/2/3/4` - フィルター: All/User/Local/System
- `l` - サービスログを表示
- `R/Ctrl+R` - サービス一覧を更新

### 一般
- `?` - ヘルプを表示
- `q/Ctrl+C` - 終了

## 📁 スキャン対象ディレクトリ

ldtop は以下の標準的な launchd ディレクトリを自動的にスキャンします：

- `~/Library/LaunchAgents` - ユーザーエージェント（読み取り/書き込み可能）
- `/Library/LaunchAgents` - ローカルエージェント（読み取り可能、書き込みには sudo が必要）
- `/Library/LaunchDaemons` - システムデーモン（読み取り可能、書き込みには sudo が必要）
- `/System/Library/LaunchAgents` - システムエージェント（読み取り専用）
- `/System/Library/LaunchDaemons` - システムデーモン（読み取り専用）

## 🔐 権限モデル

- **ユーザーディレクトリ**（`~/Library/LaunchAgents`）：完全な読み取り/書き込みアクセス
- **ローカルディレクトリ**（`/Library/Launch*`）：読み取りアクセス、変更には sudo が必要
- **システムディレクトリ**（`/System/Library/Launch*`）：読み取り専用（SIP により保護）

## 🛠️ 開発

### 環境構築

```bash
# Clone repository
git clone https://github.com/linfee/ldtop.git
cd ldtop

# Install dependencies
uv sync

# Run in development mode
uv run ldtop
```

### テストの実行

```bash
# Run all tests
uv run pytest

# Run with coverage
uv run pytest --cov=ldtop

# Run specific test file
uv run pytest tests/test_scan.py
```

### コード品質

```bash
# Lint code
uv run ruff check

# Format code
uv run ruff format

# Type checking
uv run pyright
```

## 📋 動作要件

- **OS**: macOS 10.15+（Catalina 以降推奨）
- **Python**: 3.11 以上
- **依存関係**:
  - `textual>=0.80.0` - TUI フレームワーク
  - `rich>=13.0.0` - リッチテキストおよび美しいフォーマット

## 🏗️ プロジェクト構成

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

## 🤝 コントリビュート

コントリビューションを歓迎します！お気軽に Pull Request を送信してください。大きな変更を行う場合は、まず Issue を開いて変更したい内容についてご相談ください。

### 開発ワークフロー

1. リポジトリをフォークする
2. フィーチャーブランチを作成する（`git checkout -b feature/amazing-feature`）
3. 変更を加える
4. テストを実行し、コード品質を確認する（`uv run pytest && uv run ruff check`）
5. 変更をコミットする（`git commit -m 'Add amazing feature'`）
6. ブランチにプッシュする（`git push origin feature/amazing-feature`）
7. Pull Request を作成する

## 📄 ライセンス

このプロジェクトは MIT ライセンスのもとで公開されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。

## 🙏 謝辞

- **k9s** - TUI インタラクションモデルの着想元
- **htop** - クリーンで効率的なインターフェース設計の着想元
- **Textual** - これを実現する素晴らしい Python TUI フレームワーク
- **launchctl** - すべてのサービス操作を支える macOS の基盤ツール

## 📞 サポート

- 📖 [ドキュメント](https://github.com/linfee/ldtop/wiki)
- 🐛 [Issue トラッカー](https://github.com/linfee/ldtop/issues)
- 💬 [ディスカッション](https://github.com/linfee/ldtop/discussions)
