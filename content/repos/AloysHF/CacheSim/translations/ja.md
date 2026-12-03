# キャッシュシミュレーター (CacheSim)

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

このプログラムは大学時代の「計算機構成とシステムアーキテクチャ」のプログラミング実験課題です。卒業してから何年も経ちますが、今でも多くの人からメールで問い合わせを受けるため、簡単に説明を記載します。

このプログラムはキャッシュの動作原理をシミュレートし、トレースファイルを読み込むことで対応するヒット率を取得します。ダイレクトマッピング、フルアソシアティブ、セットアソシアティブの3種類のマッピング方式を実装でき、そのうちフルアソシアティブとセットアソシアティブではランダム（Random）および LRU の2種類の置換アルゴリズムを実装できます。現在3種類のマッピング方式はいずれもライトバック方式を採用していますが、他のライトポリシー用のインターフェースもすでに定義されているため、容易に拡張可能です。プログラムは比較的堅牢で、一定範囲の誤った入力を受け入れることができ、ユーザーに対して比較的分かりやすい入力プロンプトを表示します。

不要なコードはできる限り削減し、1000行以内に収めています。純粋にキャッシュの動作原理をシミュレートするためのものであるため、パフォーマンスはあまり考慮していません。たとえば、30万行のメモリアドレスデータを読み込む場合、フルアソシアティブ方式を採用するとかなりの時間がかかります。ぜひ最適化にご協力ください。

プログラムは標準 C++ で記述されており、サードパーティの依存ライブラリは使用せず、Windows/Linux/MacOS をサポートしています。プログラム内では `bitset<T>` など C++11 標準のクラスをいくつか使用しているため、C++11 をサポートするコンパイラでコンパイルする必要がありますが、GCC や VS などの主要なコンパイラはすでにサポートしています。本プログラムの文字コードは UTF-8 です。

最終的なデータ結果のみを確認したく、各データの具体的なヒット状況を気にしない場合は、base.h の `#define NDEBUG // For NDEBUG pattern` を残してください。そうしないと、プログラムの実行に非常に長い時間がかかります。

このプログラムに関するさらなる背景と説明については `Materials` フォルダを、テストデータについては `TestData` フォルダを参照してください。

プログラムの内容について疑問がある場合（お使いのマシンで正常にコンパイルまたは実行できないなど）は、GitHub で直接 Issue を提出し、コンパイル環境とエラーログを添付してください。

このプログラムがご自身の要件を満たさないと感じた場合は、別のプログラムを参照してください: <http://pages.cs.wisc.edu/~markhill/DineroIV/>

## ビルド方法

* `cmake -B build`
* `cmake --build build`

## トレースファイルの入手方法

* cse240a Project 1: Cache Simulator: <http://cseweb.ucsd.edu/classes/fa07/cse240a/project1.html>
* Intel Pin の基礎: <https://www.cnblogs.com/long123king/p/3635408.html>
* Pin ダウンロード: <http://software.intel.com/en-us/articles/pintool-downloads>

## ライセンス

* The MIT License (MIT) <http://mit-license.org/>

## バージョン変更履歴

* Version 0.01-0.11: 基本構造を完成させ、ダイレクトマッピングおよびライトバック方式のキャッシュシミュレーションを実現。
* Version 0.12: プログラム構造を最適化し、すべてのグローバルデータ変数、構造体の定義・宣言などを base.cpp/base.h に配置、すべての関数の定義と宣言を functions.cpp/functions.h に配置。
* Version 0.13: プログラムを大幅に最適化して構造を改善し、多数の潜在的なバグを修正。また、既知の潜在的なバグがあるものの修正する時間がまだない箇所すべてにマークを付け、デバッグしやすいようにプロンプトメッセージを改善。
* Version 0.14: ※ フルアソシアティブ、ランダム置換ポリシー、ライトバック方式を正しく実装可能に。
* Version 0.15: プログラムを大幅に最適化して構造を改善。特に条件付きコンパイルに関する部分を改善。
* Version 0.16: 読みやすくするために一部の変数名を変更。一部の不要なファイルを削除。
* Version 0.17: ※ セットアソシアティブ、ランダム置換ポリシー、ライトバック方式を正しく実装可能に。
* Version 0.18: プログラムを最適化し、実行速度を向上。
* Version 0.19: LRU の基本フレームワークを実装したが、ロールバックが発生する可能性のある重大なバグを発見。
* Version 0.20: Version 0.19 の重大なバグを解消し、一部の冗長なコードを削除。
* Version 0.21: 文字コードをすべて UTF-8 に設定。
* Version 0.22: 作者情報や終了メッセージなどの不要な情報を削除、コードを再フォーマット、不要な `using namespace std;` を削除。
* Version 0.23: 一部のファイルを統合。
* Version 0.30: 最適化。
