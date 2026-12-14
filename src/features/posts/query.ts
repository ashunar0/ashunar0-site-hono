import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseFrontmatter } from "@astrojs/markdown-remark";
import { z } from "zod";
import { CONTENT_DIR } from "../../content";

// ファイル名がそのまま URL になる。日本語タイトルは frontmatter の title に持つ。
const schema = z.object({
	title: z.string(),
	description: z.string(),
	pubDate: z.coerce.date(),
	updatedDate: z.coerce.date().optional(),
	tags: z.array(z.string()).default([]),
	draft: z.boolean().default(false),
});

export type Post = {
	id: string;
	file: string;
	body: string;
	data: z.infer<typeof schema>;
};

const POSTS_DIR = join(CONTENT_DIR, "posts");

async function loadPosts(): Promise<Post[]> {
	const names = (await readdir(POSTS_DIR)).filter((name) => /^[^_].*\.md$/.test(name));
	return Promise.all(
		names.map(async (name) => {
			const file = join(POSTS_DIR, name);
			const { frontmatter, content } = parseFrontmatter(await readFile(file, "utf8"));
			const result = schema.safeParse(frontmatter);
			if (!result.success)
				throw new Error(`${name} の frontmatter が不正です: ${result.error.message}`);
			return { id: name.replace(/\.md$/, ""), file, body: content, data: result.data };
		}),
	);
}

/**
 * 公開済みの記事を新しい順で返す。
 * draft と、pubDate が未来の記事（予約公開）は落とす。dev では未来の記事も見せる。
 */
export async function getPublishedPosts(): Promise<Post[]> {
	const buildTime = new Date();
	const posts = await loadPosts();
	return posts
		.filter(({ data }) => !data.draft && (import.meta.env.DEV || data.pubDate <= buildTime))
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
