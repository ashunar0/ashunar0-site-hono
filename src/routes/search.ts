import { Hono } from "hono";
import type { SearchEntry } from "@/components/screens/layout/search/entry";
import { postPath } from "@/features/posts/lib/path";
import { getPublishedPosts } from "@/features/posts/queries";
import { talkPath } from "@/features/talks/lib/path";
import { getPublishedTalks } from "@/features/talks/queries";
import { toPlainText } from "@/infrastructure/markdown/plain-text";

export const searchRoute = new Hono()
	// 検索の対象。ブラウザが、検索を開いたときに読む
	.get("/search.json", async (c) => {
		const [posts, talks] = await Promise.all([getPublishedPosts(), getPublishedTalks()]);

		const dated = await Promise.all([
			...posts.map(async (post) => ({
				date: post.pubDate,
				entry: {
					kind: "post",
					url: postPath(post),
					title: post.title,
					description: post.description,
					keywords: post.tags,
					body: await toPlainText(post.markdown),
				} satisfies SearchEntry,
			})),
			...talks.map(async (talk) => ({
				date: talk.date,
				entry: {
					kind: "talk",
					url: talkPath(talk),
					title: talk.title,
					description: talk.description,
					keywords: [talk.event],
					body: await toPlainText(talk.markdown),
				} satisfies SearchEntry,
			})),
		]);
		const entries: SearchEntry[] = dated
			.sort((a, b) => b.date.valueOf() - a.date.valueOf())
			.map(({ entry }) => entry);

		return c.json(entries);
	});
