# うめおにぎり — 公式リンクページ

`@umeonigiri_10`（うめおにぎり）の公式ホームページ兼 SNS アカウント一覧です。
GitHub Pages でそのまま配信できる静的サイト（HTML / CSS / JS のみ・ビルド不要）です。

- 公開 URL: https://umeonigiri10.github.io/

## ファイル構成

| ファイル | 役割 |
| --- | --- |
| `index.html` | ページの骨組み（ヒーロー・3タブ・SVGアイコン定義） |
| `styles.css` | デザイン（Material 3 Expressive 風・ライト/ダーク配色） |
| `accounts.js` | **アカウント情報などのデータ定義（編集はここ）** |
| `app.js` | 描画・タブ切替・フィルタ・テーマ切替の処理 |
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

4. **ホームのクイックアクセス / noteタブのリンク**：`UME_QUICK_LINKS` / `UME_NOTE_LINKS` を編集します。

アカウント数・ステータスごとの件数・フィルタの数字は、`accounts.js` を書き換えれば自動で反映されます（`index.html` 内の「全15アカウント」「15」などの固定文言は、件数が変わったら合わせて書き換えてください）。

## ページ構成

- **ホーム**（`#home`）— ヒーロー、クイックアクセス、運営状況サマリー
- **アカウント**（`#accounts`）— 凡例、ステータス別フィルタ、プラットフォーム別の一覧
- **note**（`#note`）— note のメインカードとよく使う公開リンク

URL の末尾に `#home` / `#accounts` / `#note` を付けると、そのタブを直接開けます。

## テーマ（ライト / ダーク）

右上のボタンで切り替えられます。選択はブラウザの `localStorage`（キー：`ume-theme`）に保存されます。
配色は `styles.css` 冒頭の CSS 変数（`:root` と `[data-theme="dark"]`）で管理しています。

- 梅（Primary）：`--primary` / `--primary-container`
- ごはん（ライト背景）：`--bg` / `--card` / `--surface-1`
- 海苔（ダーク背景）：`[data-theme="dark"]` の `--bg: #111512` ほか

## 公開（GitHub Pages）

`main` ブランチのルートをそのまま公開しています。編集したファイルをコミットして push すると、1〜2 分ほどで https://umeonigiri10.github.io/ に反映されます。

```bash
git add -A
git commit -m "アカウント情報を更新"
git push origin main
```
