import type { z } from "zod";
import type { postFrontmatter } from "./schema";

export type Post = z.infer<typeof postFrontmatter> & {
	/** ファイル名。そのまま URL になる。 */
	slug: string;
	/** 本文の Markdown。 */
	markdown: string;
};
