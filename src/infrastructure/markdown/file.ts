import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { parseFrontmatter } from "@astrojs/markdown-remark";
import type { z } from "zod";

/** frontmatter 付きの Markdown を読む。ファイルが無ければ undefined、frontmatter が不正なら投げる。 */
export async function readMarkdownFile<T extends z.ZodType>(
	path: string,
	schema: T,
): Promise<{ frontmatter: z.infer<T>; body: string } | undefined> {
	if (!existsSync(path)) return;

	const { frontmatter, content } = parseFrontmatter(await readFile(path, "utf8"));
	const result = schema.safeParse(frontmatter);
	if (!result.success) throw new Error(`${path} の frontmatter が不正: ${result.error.message}`);
	return { frontmatter: result.data, body: content.trim() };
}
