import { resolve } from "node:path";

/*
 * 記事の置き場所。記事はサイトのコードとは別のリポジトリ（ashunar0-site）に置く。
 *
 * 仮: 取り込む仕組みを作るまでは、隣に clone してある ashunar0-site を直接読む。
 * 環境変数 CONTENT_DIR で差し替えられる。
 */
export const CONTENT_DIR = resolve(process.env.CONTENT_DIR ?? "../ashunar0-site/src/content");
