# ashunar0-site-hono

Hono（hono/jsx）で作った静的サイト。dev もビルドも Node の上で描き、本番では書き出したファイルだけを配信する。

- `pnpm dev` / `pnpm build` / `pnpm check`（整形・lint・型）。変更したら `pnpm check` と `pnpm build` を通す
- 記事は隣の `../ashunar0-content` から読む（環境変数 `CONTENT_DIR` で変えられる）
- 毎朝 9:05 に `workers/scheduled-deploy/`（Cloudflare Worker）が GitHub Actions の Deploy を起動する。予約公開と人気順の更新に要る。この Worker は自動ではデプロイされないので、変えたらそのディレクトリで `pnpm run deploy` を動かす

## 構成（DAA）

| 場所                      | 置くもの                                                                         |
| ------------------------- | -------------------------------------------------------------------------------- |
| `src/routes/`             | 機能ごとの Hono のサブアプリ。URL と画面を結ぶ。ドメインをまたぐ組み合わせもここ |
| `src/components/screens/` | 画面。1 画面 = 1 ディレクトリ                                                    |
| `src/components/shared/`  | 自分で書いた汎用の部品                                                           |
| `src/components/ui/`      | hisui 由来の部品。CSS は hisui の写しなので直さない                              |
| `src/features/`           | ドメイン（posts、talks）                                                         |
| `src/infrastructure/`     | 別のアプリでも使える手段（Markdown の変換、OGP の取得、画像の変換）              |

依存の向きは `vite.config.ts` の lint で止めている。

## 気をつけること

- **URL を変えない。** X のカードが壊れる。一覧を持つサブアプリは `.route("/posts/", …)` と末尾のスラッシュまで書いて載せる
- 静的に書き出すルートのパラメータに正規表現を付けない（`/:file{.+\.md}` など）。`ssgParams` があっても黙って飛ばされる
- アイコンの SVG は自分で書かない。`src/components/shared/icon.tsx` で Iconify から出す
- 部品や画面に CSS を足したら、`src/styles/global.css` から読み込む
