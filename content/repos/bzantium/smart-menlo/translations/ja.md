<h1 align="center">
  <img src="assets/icon48.png" alt="Smart Menlo Logo" style="width: 32px; height: 32px;"> Smart Menlo
</h1>

<div align="center" style="line-height: 1.5;">
  <img alt="Chrome Extension" src="https://img.shields.io/badge/Chrome-Extension-brightgreen.svg">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-blue.svg">
  <a href="LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/badge/License-MIT-lightgrey.svg"></a>
  <br>
  <a href="https://github.com/bzantium/smart-menlo" target="_blank"><img alt="GitHub Repo" src="https://img.shields.io/badge/View_Source-GitHub-181717?logo=github"></a>
</div>

<div align="center">
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=en">English</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/bzantium/smart-menlo?lang=zh">中文</a>
</div>

---

### 課題

Menlo Security を利用する企業環境では、使用している VPN ソリューションによって異なる課題が発生します。

- **Global Protect**: VPN がほとんどのサイトを自動的に Menlo 経由へリダイレクトしますが、一部の URL（例: `x.com`）が対象から漏れることがあります。これらを強制的に Menlo 経由にする簡単な手段がなく、`prod`/`dev` モードの切り替えにも管理ページへの移動が必要です。
- **Ivanti**: 自動リダイレクトがなく、サイトがブロックされた際は手動で URL をコピーして Menlo 経由で開く必要があります。同僚から共有された Menlo リンクも、元のサイトへアクセスするにはプレフィックスを手動で取り除く必要があります。

### 解決策: Smart Menlo 🚀

**Smart Menlo** は、お使いの VPN 環境に応じて Menlo Security のリダイレクトを管理する Chrome 拡張機能です。**Global** と **Ivanti** の 2 つのモードに対応しており、異なる VPN 環境を自動的に処理します。

### 🚧 開発状況

このプロジェクトは現在活発に開発中です。不具合の報告やご提案がある場合は、[Issue を作成](https://github.com/bzantium/smart-menlo/issues)してください！

---

### 機能

#### Global モード（自動）

**Global Protect** VPN ユーザー向けに設計されています。

- **VPN 接続状態の自動検出**: ポリシーエンドポイントを確認して VPN が接続されているかを自動的に検出し、ポップアップに `VPN: On (prod/dev)` または `VPN: Off` を表示します。
- **prod/dev モード切り替え**: ポップアップから直接 `prod` と `dev` の VPN モードを切り替えられるため、管理ページを開く必要がありません。
- **セッションタイマー**: 残りの VPN セッション時間をプログレスバーで表示します。ネイティブヘルパーがインストールされている場合は GlobalProtect ログから正確な接続時刻を読み取り、未インストールの場合は拡張機能が接続を最初に検出した時刻から推定します。
- **期限切れアラート**: セッションの有効期限が近づくとツールバーアイコンのドットが点滅します（残り 1 時間で低速点滅、残り 10 分で高速点滅）。
- **強制リスト（Force List）**: VPN が `prod` モードのとき、強制リストに登録された URL は常に Menlo 経由でルーティングされます。これにより、VPN の自動リダイレクトから漏れるサイトを補完できます。
- **インテリジェントなリンク処理**: 強制リストに含まれない URL からは Menlo プレフィックスを除去して直接アクセスできるようにします。`prod` がオフの場合は、すべての Menlo プレフィックスが自動的に除去されます。

#### Ivanti モード（手動）

**Ivanti** VPN ユーザー向けに設計されています。

- **手動オン/オフ切り替え**: 単一のスイッチで Menlo リダイレクトの有効・無効を切り替えられます。
- **強制リスト**: 拡張機能が有効な場合、強制リスト内の URL は常に Menlo 経由でルーティングされます。
- **自動フォールバック**: サイトへの接続に失敗した場合、Smart Menlo が自動的に Menlo Security 経由での再試行を行います。
- **インテリジェントなリンク処理**: 強制対象外の URL から Menlo プレフィックスを除去し、直接アクセスできるようにします。

#### 共通機能

- **強制リスト管理**: URL パターンの追加・編集・削除が行えます。強制リストのオン/オフも個別に切り替え可能です。
- **現在のページを Menlo で開く**: ワンクリックでアクティブなタブを Menlo Security 経由で開きます。
- **多言語サポート**: English、한국어、日本語、中文に対応しています。

---

### インストール

1. このリポジトリをクローンします:
    ```sh
    git clone https://github.com/bzantium/smart-menlo.git
    ```
2. Chrome を開き、`chrome://extensions/` に移動します。
3. 右上の **デベロッパー モード** を有効にします。
4. **パッケージ化されていない拡張機能を読み込む** をクリックし、クローンしたリポジトリのフォルダーを選択します。
5. （任意）すばやくアクセスできるよう、ツールバーに拡張機能をピン留めします。

#### セッションタイマーの設定（任意・Global モードのみ）

正確な VPN セッション残り時間を取得するには、ネイティブヘルパーをインストールします:

```sh
cd smart-menlo
bash install.sh
```

これにより、GlobalProtect イベントログを読み取って現在の VPN セッション開始時刻を特定する軽量スクリプトが登録されます。拡張機能 ID を自動検出し、検出されたすべての Chromium ベースブラウザ（Chrome、Arc、Chromium、Edge）向けにインストールを行います。

- **ヘルパーを使用しない場合**、タイマーは拡張機能が VPN 接続を最初に検出した時刻からの推定値にフォールバックします。

---

### 強制リストのルール

| ルール種別 | 例 | 動作 |
| :--- | :--- | :--- |
| **サブドメイン**（`/` なし） | `notion.site` | ドメインおよびすべてのサブドメインに一致します。<br>`https://www.notion.site` → リダイレクト<br>`https://bzantium.notion.site` → リダイレクト |
| **パス**（`/` を含む） | `huggingface.co/papers` | 指定したパスで始まる URL に一致します。<br>`https://huggingface.co/papers/2305.12345` → リダイレクト<br>`https://huggingface.co/models` → リダイレクトしない |

---

### アーキテクチャ

```
smart-menlo/
├── manifest.json          # Chrome Extension Manifest V3 config
├── background.js          # Service worker entry point (dispatcher)
├── bg-shared.js           # Shared constants, state, URL matching, icon rendering
├── bg-global.js           # Global mode: VPN policy check, native host query
├── bg-ivanti.js           # Ivanti mode: navigation handler
├── popup.html             # Extension popup UI
├── popup.js               # Shared popup logic (i18n, force list, mode switching)
├── popup-global.js        # Global mode UI (VPN status, session timer)
├── popup-ivanti.js        # Ivanti mode UI (enable toggle)
├── style.css              # Popup styles
├── install.sh             # Native helper installer (session timer)
├── native/                # Native messaging host source
│   ├── com.smartmenlo.sessiond.py    # Python script (reads GP logs)
│   └── com.smartmenlo.sessiond.json  # Chrome native messaging manifest
├── _locales/              # Translations (en, ko, ja, zh)
└── assets/                # Extension icons
```

---

### トラブルシューティング

- **拡張機能が動作しない場合**: `chrome://extensions` から拡張機能を再読み込みするか、VPN APP モードを切り替えてみてください。
- **VPN ステータスが「Switching」のまま止まる場合**: 拡張機能を再読み込みしてください。切り替え状態は自動的にリセットされます。
- **Global モードで強制リストが動作しない場合**: VPN が `prod` モードになっており、強制リストのトグルが有効になっていることを確認してください。

---

### ライセンス

[MIT](LICENSE) © Minho Ryu
