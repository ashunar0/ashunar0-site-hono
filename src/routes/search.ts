import { Hono } from "hono";
import type { SearchEntry } from "@/components/screens/layout/search/entry";
import { getPublishedPosts } from "@/features/posts/queries";
import { getPublishedTalks } from "@/features/talks/queries";

export const searchRoute = new Hono()
	// 検索の対象。ブラウザが、検索を開いたときに読む
	.get("/search.json", async (c) => {
		const [posts, talks] = await Promise.all([getPublishedPosts(), getPublishedTalks()]);

		const dated = [
			...posts.map((post) => ({
				date: post.pubDate,
				entry: {
					kind: "post",
					url: `/posts/${post.slug}/`,
					title: post.title,
					description: post.description,
					keywords: post.tags,
				} satisfies SearchEntry,
			})),
			...talks.map((talk) => ({
				date: talk.date,
				entry: {
					kind: "talk",
					url: `/talks/${talk.slug}/`,
					title: talk.title,
					description: talk.description,
					keywords: [talk.event],
				} satisfies SearchEntry,
			})),
		];
		const entries: SearchEntry[] = dated
			.sort((a, b) => b.date.valueOf() - a.date.valueOf())
			.map(({ entry }) => entry);

		return c.json(entries);
	});
