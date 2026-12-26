import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import {
	createMarkdownProcessor,
	type MarkdownRenderResult,
	parseFrontmatter,
} from "@ashunar0/hono-stack-content";
import {
	type LinkPreview,
	rehypeLocalImage,
	remarkFigure,
	remarkLinkCard,
	type ResolvedImage,
	type ShikiConfig,
} from "@ashunar0/hono-stack-content/config";
import * as v from "valibot";

/**
 * コードのコメントの色を明るくする。github-dark の #6a737d は、背景 #24292e の上で 3.05:1 しかない。
 * 新しいほうのテーマ（github-dark-default）のコメントの色にする。
 */
const readableComments: NonNullable<ShikiConfig["transformers"]>[number] = {
	name: "readable-comments",
	tokens(lines) {
		for (const token of lines.flat()) {
			if (token.color?.toLowerCase() === "#6a737d") token.color = "#8b949e";
		}
	},
};

type Options = {
	/** 相対パスで書かれた画像（例: ./media/a.png）の、表示に使う URL と大きさを返す。 */
	resolveImage: (src: string) => Promise<ResolvedImage>;
	/** URL だけの段落に出すカードの中身。undefined なら普通のリンクのまま残す。 */
	previewLink: (url: string) => Promise<LinkPreview | undefined>;
};

/** Markdown を HTML にする。hono-stack-content は Astro の処理の写しなので、Astro 版と同じ HTML が出る。 */
export function renderMarkdown(
	markdown: string,
	{ resolveImage, previewLink }: Options,
): Promise<MarkdownRenderResult> {
	const processor = createMarkdownProcessor({
		remarkPlugins: [[remarkLinkCard, { previewLink }], remarkFigure],
		rehypePlugins: [[rehypeLocalImage, { resolveImage }]],
		// Shiki はテーマの色をインライン style で書き込むため、CSS からは上書きできない。
		shiki: { theme: "github-dark", transformers: [readableComments] },
	});
	return processor.render(markdown);
}

/** frontmatter 付きの Markdown を読む。ファイルが無ければ undefined、frontmatter が不正なら投げる。 */
export async function readMarkdownFile<T extends v.GenericSchema>(
	path: string,
	schema: T,
): Promise<{ frontmatter: v.InferOutput<T>; body: string } | undefined> {
	if (!existsSync(path)) return;

	const { frontmatter, content } = parseFrontmatter(await readFile(path, "utf8"));
	const result = v.safeParse(schema, frontmatter);
	if (!result.success)
		throw new Error(`${path} の frontmatter が不正: ${v.summarize(result.issues)}`);
	return { frontmatter: result.output, body: content.trim() };
}
