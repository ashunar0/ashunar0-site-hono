import { createMarkdownProcessor, type MarkdownHeading } from "@astrojs/markdown-remark";
import type { LinkPreview } from "../link-preview";
import { remarkFigure } from "./figure";
import { remarkLinkCard } from "./link-card";
import { rehypeLocalImage, type ResolvedImage } from "./local-image";

export type RenderedMarkdown = { html: string; headings: MarkdownHeading[] };

type Options = {
	/** 相対パスで書かれた画像（例: ./media/a.png）の、表示に使う URL と大きさを返す。 */
	resolveImage: (src: string) => Promise<ResolvedImage>;
	/** URL だけの段落に出すカードの中身。undefined なら普通のリンクのまま残す。 */
	previewLink: (url: string) => Promise<LinkPreview | undefined>;
};

/** Markdown を HTML にする。Astro が中で使っている処理を呼ぶので、Astro 版と同じ HTML が出る。 */
export async function renderMarkdown(
	markdown: string,
	{ resolveImage, previewLink }: Options,
): Promise<RenderedMarkdown> {
	const processor = await createMarkdownProcessor({
		remarkPlugins: [[remarkLinkCard, previewLink], remarkFigure],
		rehypePlugins: [[rehypeLocalImage, resolveImage]],
		// Shiki はテーマの色をインライン style で書き込むため、CSS からは上書きできない。
		shikiConfig: { theme: "github-dark" },
	});
	const { code, metadata } = await processor.render(markdown);
	return { html: code, headings: metadata.headings };
}
