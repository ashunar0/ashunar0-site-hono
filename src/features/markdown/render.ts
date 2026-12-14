import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { remarkFigure } from "../embeds/remark-figure";
import { remarkLinkCard } from "../embeds/remark-link-card";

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

export async function renderMarkdown(body: string, file: string): Promise<string> {
	const { code } = await processor.render(body, { fileURL: new URL(`file://${file}`) });
	return code;
}
