import type { z } from "zod";
import type { talkFrontmatter } from "./schema";

export type Talk = z.infer<typeof talkFrontmatter> & {
	/** ディレクトリ名（YYYY-MM-DD-<短い名前>）。そのまま URL になる。 */
	slug: string;
};
