import { assetUrl } from "@ashunar0/hono-stack-page";
import type { Child } from "hono/jsx";
import { SITE_URL } from "@/config";
import { Footer } from "./footer";
import { Header } from "./header";
import { SearchDialog } from "./search/search-dialog";
import { ThemeInitScript } from "./theme-toggle";

// dev では Vite が変換したものを、本番では書き出したものを読む。vite.config.ts の assets と同じパスを渡す。
const assets = { css: assetUrl("src/styles/global.css"), js: assetUrl("src/client.ts") };

/** 画面ごとに変わる head の中身。 */
export type PageMeta = {
	title: string;
	description?: string;
	/** SNS カードの画像。サイト内の絶対パス（例: /og/hello-world.png）で渡す。 */
	image?: string;
};

type Props = PageMeta & {
	/** いまのページのパス。canonical とナビの現在地に使う。 */
	path: string;
	children?: Child;
};

export function Layout({ title, description, image, path, children }: Props) {
	const canonical = new URL(path, SITE_URL).href;

	return (
		<html lang="ja">
			<head>
				<meta charset="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				{/* iOS はホーム画面に置くとき透明部分を黒で埋めるので、apple-touch-icon だけ白背景の四角 */}
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
				<link rel="icon" type="image/png" sizes="180x180" href="/favicon-180.png" />
				<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
				<title>{title}</title>
				{description && <meta name="description" content={description} />}
				<link rel="canonical" href={canonical} />
				<link rel="alternate" type="application/rss+xml" title="ashunar0" href="/rss.xml" />

				{/* X は画像があっても twitter:card が無いと小さなサムネイルにするので、必ず組で置く */}
				<meta property="og:site_name" content="ashunar0" />
				<meta property="og:type" content="website" />
				<meta property="og:url" content={canonical} />
				<meta property="og:title" content={title} />
				{description && <meta property="og:description" content={description} />}
				{image && (
					<>
						<meta property="og:image" content={new URL(image, SITE_URL).href} />
						<meta property="og:image:width" content="1200" />
						<meta property="og:image:height" content="630" />
						<meta name="twitter:card" content="summary_large_image" />
					</>
				)}

				<ThemeInitScript />
				<link rel="stylesheet" href={assets.css} />
				<script type="module" src={assets.js} />
			</head>
			{/* 短いページでも footer が画面下に貼りつくよう、main を伸ばす */}
			<body class="flex min-h-dvh flex-col bg-canvas font-sans text-fg antialiased">
				<Header path={path} />
				<main class="mx-auto w-full max-w-5xl flex-1 px-6 py-14">{children}</main>
				<Footer />
				<SearchDialog />
			</body>
		</html>
	);
}
