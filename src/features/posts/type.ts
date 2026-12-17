import type { InferOutput } from "valibot";
import type { MarkdownRenderResult } from "@ashunar0/hono-stack-content";
import type { postFrontmatter } from "./schema";

export type Post = InferOutput<typeof postFrontmatter> & {
	/** ファイル名。そのまま URL になる。 */
	slug: string;
	/** 元のファイルのパス。本文の相対パス（./media/a.png）の基準になる。 */
	path: string;
	/** 本文の Markdown。 */
	markdown: string;
};

/** 本文の HTML と、目次に使う見出し。 */
export type PostBody = MarkdownRenderResult;
