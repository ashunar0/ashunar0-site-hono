import type { z } from "zod";
import type { talkFrontmatter } from "./schema";

export type Talk = z.infer<typeof talkFrontmatter> & {
	/** ディレクトリ名（YYYY-MM-DD-<短い名前>）。そのまま URL になる。 */
	slug: string;
	/** 登壇日。ディレクトリ名から取る。 */
	date: Date;
	/** 本文の Markdown。書かなくてもよい。 */
	markdown: string;
};
