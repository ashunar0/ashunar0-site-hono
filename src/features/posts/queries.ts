import { glob } from "node:fs/promises";
import { basename, join } from "node:path";
import { CONTENT_DIR } from "@/config";
import { readMarkdownFile } from "@/infrastructure/markdown/file";
import { postFrontmatter } from "./schema";
import type { Post } from "./type";

export const POSTS_DIR = join(CONTENT_DIR, "posts");

/**
 * 公開済みか。draft は「まだ書き途中」、未来の pubDate は「書き終わって順番待ち」を表す。
 * dev では、順番待ちの記事も確認できるように見せる。
 */
function isPublished(post: Post): boolean {
	return !post.draft && (import.meta.env.DEV || post.pubDate <= new Date());
}

/**
 * 記事のファイル。posts/<YYYY-MM>/<slug>.md に置く。
 * 月のフォルダは探しやすくするためのもので、URL には出ない。
 */
async function getPostPaths(): Promise<Map<string, string>> {
	const paths = new Map<string, string>();
	for await (const path of glob("*/*.md", { cwd: POSTS_DIR })) {
		const slug = basename(path, ".md");
		const existing = paths.get(slug);
		if (existing) throw new Error(`URL がぶつかる記事がある: ${existing} と ${path}`);
		paths.set(slug, path);
	}
	return paths;
}

/** 公開前の記事も返す。ページを出すかどうかの判断には findPublishedPost を使う。 */
export async function findPost(slug: string): Promise<Post | undefined> {
	const paths = await getPostPaths();
	const relative = paths.get(slug);
	if (!relative) return;

	const path = join(POSTS_DIR, relative);
	const file = await readMarkdownFile(path, postFrontmatter);
	return file && { ...file.frontmatter, slug, path, markdown: file.body };
}

export async function findPublishedPost(slug: string): Promise<Post | undefined> {
	const post = await findPost(slug);
	return post && isPublished(post) ? post : undefined;
}

/** 公開済みの記事を新しい順で返す。 */
export async function getPublishedPosts(): Promise<Post[]> {
	const paths = await getPostPaths();
	const posts = await Promise.all([...paths.keys()].map(findPublishedPost));
	return posts
		.filter((post) => post !== undefined)
		.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

/**
 * 関連記事。タグの重なりが多い順、同数なら新しい順で返す。
 * 重なる記事が足りないときは新着で埋める。0 件で枠ごと消えるより、次に読むものがある方がいい。
 */
export async function getRelatedPosts(current: Post, limit = 3): Promise<Post[]> {
	const posts = await getPublishedPosts();
	const overlapOf = (post: Post) => post.tags.filter((tag) => current.tags.includes(tag)).length;

	// posts が新しい順なので、重なりの数だけで並べ替えれば同数は新しい順のまま残る
	return posts
		.filter((post) => post.slug !== current.slug)
		.sort((a, b) => overlapOf(b) - overlapOf(a))
		.slice(0, limit);
}
