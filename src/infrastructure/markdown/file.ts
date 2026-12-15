import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { parseFrontmatter } from "@astrojs/markdown-remark";
import * as v from "valibot";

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
