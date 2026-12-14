import { dirname, resolve } from "node:path";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { remarkFigure } from "../embeds/remark-figure";
import { remarkLinkCard } from "../embeds/remark-link-card";
import { imageUrl, optimizeImage } from "./images";

/*
 * Markdown → HTML。Astro が中で使っている処理をそのまま呼ぶので、
 * Astro 版のサイトと同じ HTML が出る。
 */
const processor = await createMarkdownProcessor({
	// URL だけの段落をリンクカードに、title 付きの画像だけの段落を figure にする。
	remarkPlugins: [remarkLinkCard, remarkFigure],
	// Shiki はテーマの色をインライン style で書き込むため、CSS からは上書きできない。
	shikiConfig: { theme: "github-dark" },
});

function escapeAttr(text: string): string {
	return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function decodeEntities(text: string): string {
	return text
		.replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, "&");
}

/*
 * 手元の画像は、処理の途中で <img __ASTRO_IMAGE_="{...}"> という目印になって出てくる。
 * Astro は本体がこれを最適化した画像に差し替えている。ここで同じことをする。
 */
const PLACEHOLDER = /<img __ASTRO_IMAGE_="([^"]*)">/g;

async function replaceImages(html: string, file: string): Promise<string> {
	let result = "";
	let last = 0;
	for (const match of html.matchAll(PLACEHOLDER)) {
		const { src, alt } = JSON.parse(decodeEntities(match[1] ?? "")) as {
			src: string;
			alt?: string;
		};
		const image = await optimizeImage(resolve(dirname(file), src));
		result += html.slice(last, match.index);
		result += `<img alt="${escapeAttr(alt ?? "")}" loading="lazy" decoding="async" width="${image.width}" height="${image.height}" src="${imageUrl(image)}">`;
		last = match.index + match[0].length;
	}
	return result + html.slice(last);
}

const rendered = new Map<string, Promise<string>>();

/** 同じ記事を何度描いても処理は 1 回だけにする（画像の一覧を作るときにも描くため）。 */
export function renderMarkdown(body: string, file: string): Promise<string> {
	let pending = rendered.get(file);
	if (!pending) {
		pending = processor
			.render(body, { fileURL: new URL(`file://${file}`) })
			.then(({ code }) => replaceImages(code, file));
		rendered.set(file, pending);
	}
	return pending;
}
