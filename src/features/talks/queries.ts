import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { CONTENT_DIR } from "@/config";
import { readMarkdownFile } from "@/infrastructure/markdown/file";
import { talkFrontmatter } from "./schema";
import type { Talk } from "./type";

export const TALKS_DIR = join(CONTENT_DIR, "talks");

/** 記事の pubDate と同じく、UTC の 0 時として持つ。 */
function dateOf(slug: string): Date {
	const [, date] = slug.match(/^(\d{4}-\d{2}-\d{2})-/) ?? [];
	if (!date) throw new Error(`登壇のディレクトリ名は YYYY-MM-DD-<名前> にする: talks/${slug}`);
	return new Date(`${date}T00:00:00Z`);
}

/**
 * 公開済みか。登壇は終わってから載せるので、予約公開は持たない。
 * dev では draft も見せる。中身がスライドの画像で、エディタのプレビューでは確かめられないため。
 */
function isPublished(talk: Talk): boolean {
	return import.meta.env.DEV || !talk.draft;
}

/** 公開前の登壇も返す。ページを出すかどうかの判断には findPublishedTalk を使う。 */
export async function findTalk(slug: string): Promise<Talk | undefined> {
	const file = await readMarkdownFile(join(TALKS_DIR, slug, "index.md"), talkFrontmatter);
	return file && { ...file.frontmatter, slug, date: dateOf(slug), markdown: file.body };
}

export async function findPublishedTalk(slug: string): Promise<Talk | undefined> {
	const talk = await findTalk(slug);
	return talk && isPublished(talk) ? talk : undefined;
}

/** 公開済みの登壇を新しい順で返す。 */
export async function getPublishedTalks(): Promise<Talk[]> {
	const slugs = await readdir(TALKS_DIR);
	const talks = await Promise.all(slugs.map(findPublishedTalk));
	return talks
		.filter((talk) => talk !== undefined)
		.sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
