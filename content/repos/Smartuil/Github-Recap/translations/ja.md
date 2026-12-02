# GitHub Recap

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/Smartuil/Github-Recap) | 
[English](https://zdoc.app/en/Smartuil/Github-Recap) | 
[Español](https://zdoc.app/es/Smartuil/Github-Recap) | 
[français](https://zdoc.app/fr/Smartuil/Github-Recap) | 
[日本語](https://zdoc.app/ja/Smartuil/Github-Recap) | 
[한국어](https://zdoc.app/ko/Smartuil/Github-Recap) | 
[Português](https://zdoc.app/pt/Smartuil/Github-Recap) | 
[Русский](https://zdoc.app/ru/Smartuil/Github-Recap) | 
[中文](https://zdoc.app/zh/Smartuil/Github-Recap)

サイバーパンク風の GitHub 年間まとめジェネレーターで、GitHub 上でのコントリビューションの歩みを振り返ることができます。

![GitHub Recap Preview](images/preview.jpg)

## ✨ 機能

- 🎯 **年間コントリビューション統計** - Commits、Pull Requests、Issues、Reviews などの主要指標を確認できます
- 📊 **コントリビューションヒートマップ** - 年間および全期間のコントリビューション分布を可視化します
- 🏆 **開発者パーソナリティ診断** - コントリビューションの傾向から専用の開発者パーソナリティタグをマッチングします
- 📈 **前年比較** - 前年のデータと比較して成長の軌跡を把握できます
- 🌐 **使用言語分析** - よく使用するプログラミング言語の分布を表示します
- ⏰ **全期間タイムライン対応** - アカウント作成時から現在までのすべてのコントリビューションデータを確認できます
- 🎨 **サイバーパンク UI** - クールなターミナル風インターフェースデザイン

## 🚀 クイックスタート

### 動作要件

- Node.js 18+
- npm、yarn、または pnpm

### インストール

```bash
# 克隆仓库
git clone https://github.com/Smartuil/Github-Recap.git
cd Github-Recap

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

http://localhost:3000 にアクセスしてアプリケーションを確認してください。

### GitHub Token の設定（任意）

完全な年間コントリビューションデータ（commit、PR、issue、review、連続記録など）を取得するため、GitHub Token の設定をおすすめします：

1. [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens) にアクセスします
2. 新しい Token（Classic）を生成し、`read:user` 権限にチェックを入れます
3. `.env.local` ファイルを作成します：

```env
GITHUB_TOKEN=ghp_your_token_here
```

> 💡 Token を設定しなくても利用できますが、公開リポジトリの概要データのみ取得されます。

## 📦 技術スタック

- **フレームワーク**: [Next.js 16](https://nextjs.org/) + React 19
- **スタイリング**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI コンポーネント**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **アニメーション**: [Framer Motion](https://www.framer.com/motion/)
- **データソース**: GitHub REST API + GraphQL API
- **言語**: TypeScript

## 🏗️ プロジェクト構成

```
src/
├── app/                    # Next.js App Router
│   ├── api/recap/          # API 路由
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 首页
├── components/
│   ├── recap/              # Recap 核心组件
│   │   ├── pages/          # 各页面组件
│   │   │   ├── IntroPage.tsx       # 输入页
│   │   │   ├── StatsPage.tsx       # 统计页
│   │   │   ├── LanguagePage.tsx    # 语言页
│   │   │   ├── PersonalityPage.tsx # 人格页
│   │   │   ├── OutroPage.tsx       # 结束页
│   │   │   └── HeatmapCard.tsx     # 热力图组件
│   │   ├── fullpage.tsx    # 全屏滚动组件
│   │   └── recap-app.tsx   # 主应用组件
│   └── ui/                 # 通用 UI 组件
└── lib/
    └── recap/
        ├── api.ts          # 前端 API 调用
        ├── types.ts        # 类型定义
        ├── personality.ts  # 人格匹配逻辑
        └── server/         # 服务端逻辑
            ├── github.ts   # GitHub API 封装
            └── recap.ts    # 数据处理
```

## 🌍 デプロイ

### Vercel（推奨）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Smartuil/Github-Recap)

1. このリポジトリを Fork します
2. Vercel でプロジェクトをインポートします
3. 環境変数 `GITHUB_TOKEN` を設定します（任意）
4. デプロイ完了

### EdgeOne Pages

1. EdgeOne Pages コンソールでプロジェクトを作成します
2. GitHub リポジトリを連携します
3. ビルドコマンド：`npm run build`
4. 出力ディレクトリ：`.next`
5. 環境変数を設定してデプロイします

### その他のプラットフォーム

Cloudflare Pages、Netlify、Railway など、Node.js を実行できる任意のプラットフォームに対応しています。

## 📝 使い方

1. **ユーザー名を入力** - トップページで GitHub ユーザー名を入力します
2. **年を選択** - 特定の年または「全期間」を選択できます
3. **Token を入力**（任意）- より完全なデータを取得するために GitHub Token を入力します
4. **レポートを読み込む** - ボタンをクリックしてデータを読み込みます
5. **レポートを閲覧** - 上下スクロールまたはキーボードで各ページを閲覧します

## 🤝 コントリビューション

Issue や Pull Request の提出を歓迎します！

## 📄 ライセンス

MIT License

## 🙏 謝辞

- [GitHub API](https://docs.github.com/en/rest) - データソース
- [shadcn/ui](https://ui.shadcn.com/) - UI コンポーネントライブラリ
- [Vercel](https://vercel.com/) - デプロイプラットフォーム

---

Made with ❤️ by [Smartuil](https://github.com/Smartuil)
