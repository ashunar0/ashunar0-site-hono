import { resolve } from "node:path";

/** 公開先。OG や canonical は絶対 URL でないとクローラが解決できないので、その基準にする。 */
export const SITE_URL = "https://ashunar0.dev";

/** サイトの持ち主。 */
export const PROFILE = {
	bio: "エンジニア。大学4年生。大学生になって初めてプログラミングに触れて、Unity, React, Honoなどを勉強。フルスタックエンジニアになれるように修行中。ヨルシカが好き。",
	github: "https://github.com/ashunar0",
	x: "https://x.com/ashunar0",
};

/*
 * 記事の置き場所。記事はサイトのコードとは別のリポジトリ（ashunar0-site）に置く。
 *
 * 仮: 取り込む仕組みを作るまでは、隣に clone してある ashunar0-site を直接読む。
 * 環境変数 CONTENT_DIR で差し替えられる。
 */
export const CONTENT_DIR = resolve(process.env.CONTENT_DIR ?? "../ashunar0-site/src/content");
