import { createMarkdownProcessor } from "@astrojs/markdown-remark";

/** mdast の必要な部分だけ。unified の型を引くほどの構造ではない。 */
interface Node {
	type: string;
	url?: string;
	value?: string;
	children?: Node[];
}

/** 文の途中に現れるもの。前後をつなげて 1 つの文にする。 */
const INLINE = new Set(["text", "inlineCode", "emphasis", "strong", "delete", "link"]);

function textOf(node: Node): string {
	// 記事に直接書いた SVG などのタグは、文章ではないので除く
	if (node.type === "html") return "";
	if (!node.children) return node.value ?? (node.type === "break" ? " " : "");

	const text = node.children
		.map((child) => (INLINE.has(child.type) ? textOf(child) : ` ${textOf(child)} `))
		.join("");
	// 裸の URL はリンクカードなどになり、文字としては読まれない
	return node.type === "link" && text === node.url ? "" : text;
}

/** Markdown から、記号やタグを除いた文章だけを取り出す。 */
export async function toPlainText(markdown: string): Promise<string> {
	let text = "";
	const processor = await createMarkdownProcessor({
		// 引用符などを置き換えると、書いたとおりの語で当たらなくなる
		smartypants: false,
		syntaxHighlight: false,
		remarkPlugins: [
			() => (tree: Node) => {
				text = textOf(tree);
			},
		],
	});
	await processor.render(markdown);
	return text.replace(/\s+/g, " ").trim();
}
