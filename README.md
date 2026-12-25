# うめおにぎり — リンクまとめページ

`@umeonigiri_10`（うめおにぎり）の公式ホームページ兼 SNS アカウント一覧です。
1 ページ完結のアカウント一覧ページ（タブなし）で、GitHub Pages でそのまま配信できる静的サイト（HTML / CSS / JS のみ・ビルド不要）です。

- 公開 URL: https://umeonigiri10.github.io/

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| `index.html` | ページの骨組み（トップバー・プロフィール・一覧・SVGアイコン定義） |
| `styles.css` | デザイン（unslop × Material 3 Expressive のセグメントリスト・ライト/ダーク配色） |
| `accounts.js` | **アカウント情報などのデータ定義（編集はここ）** |
| `app.js` | 描画・フィルタ・テーマ切替の処理 |
| `.nojekyll` | GitHub Pages でそのまま配信するための空ファイル |

## アカウントを追加・変更する

`accounts.js` を編集します。

1. **アカウントの追加**：該当プラットフォームの `accounts` 配列に 1 行足します。

   ```js
   { role: "サブ垢", handle: "@example", url: "https://example.com/example", status: "semi" },
   ```

   - `role` … 本垢 / サブ / 鍵垢 などの役割
   - `handle` … 表示するハンドル
   - `url` … リンク先 URL
   - `status` … `"active"`（運営中） / `"semi"`（たまに使う） / `"inactive"`（ほぼ使わない）

2. **ステータスの変更**：該当行の `status` を書き換えるだけです。
   一覧では `active` にはバッジを付けず、例外の `semi`（「たまに」）と `inactive`（「非使用」）だけにバッジが付きます。

3. **プラットフォームの追加**：`platforms` 配列に新しいブロックを追加します。

   ```js
   {
     id: "example",
     name: "サービス名",
     icon: "i-xxx",   // index.html の SVGスプライトの symbol id
     brand: "xxx",    // styles.css の .brand-xxx でブランド色を指定
     accounts: [ /* ... */ ],
   },
   ```

   新しいブランド色は `styles.css` の `--brand-xxx`（ライト）と `[data-theme="dark"]` 内の `--brand-xxx`（ダーク）に追加し、`.brand-xxx { --brand: var(--brand-xxx); }` を足します。

## ページ構成

1 ページ完結です。

- トップバー：おにぎりアイコン＋「うめおにぎり」、右にライト／ダーク切替ボタン
- プロフィールカード：「うめおにぎり」と `@umeonigiri_10`
- フィルタチップ：`すべて` / `運営中` / `たまに使う` / `ほぼ使わない`
- アカウント一覧：プラットフォーム別のセグメントリスト

旧タブ用の `#home` / `#accounts` や `#note` などのハッシュ付き URL で開いても、同じ 1 ページがそのまま表示されます。

## テーマ（ライト / ダーク）

右上のボタンで切り替えられます。選択はブラウザの `localStorage`（キー：`ume-theme`）に保存されます。
配色は `styles.css` 冒頭の CSS 変数（`:root` と `[data-theme="dark"]`）で管理しています。

- 梅（Primary）：`--primary` / `--primary-container` / `--secondary-container`
- ごはん（ライト）：`--surface: #F7ECE1` とトーナル面 `--surface-container-lowest`〜`--surface-container-highest`
- 海苔（ダーク）：`[data-theme="dark"]` の `--surface: #141213` ほか（トーナル面は上ほど明るい）
- リストのタイル：`--tile`（通常） / `--tile-hover` / `--tile-active`

## 公開（GitHub Pages）

`main` ブランチのルートをそのまま公開しています。編集したファイルをコミットして push すると、1〜2 分ほどで https://umeonigiri10.github.io/ に反映されます。

```bash
git add -A
git commit -m "アカウント情報を更新"
git push origin main
```
