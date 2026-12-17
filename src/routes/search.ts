import { Hono } from "hono";
import type { SearchEntry } from "@/components/screens/layout/search/entry";
import { postPath } from "@/features/posts/lib/path";
import { getPublishedPosts } from "@/features/posts/queries";
import { talkPath } from "@/features/talks/lib/path";
import { getPublishedTalks } from "@/features/talks/queries";
import { toPlainText } from "@ashunar0/hono-stack-content";

export const searchRoute = new Hono()
	// 検索の対象。ブラウザが、検索を開いたときに読む
	.get("/search.json", async (c) => {
		const [posts, talks] = await Promise.all([getPublishedPosts(), getPublishedTalks()]);

		const dated = [
			...posts.map((post) => ({
				date: post.pubDate,
				entry: {
					kind: "post",
					url: postPath(post),
					title: post.title,
					description: post.description,
					keywords: post.tags,
					body: toPlainText(post.markdown),
				} satisfies SearchEntry,
			})),
			...talks.map((talk) => ({
				date: talk.date,
				entry: {
					kind: "talk",
					url: talkPath(talk),
					title: talk.title,
					description: talk.description,
					keywords: [talk.event],
					body: toPlainText(talk.markdown),
				} satisfies SearchEntry,
			})),
		];
		const entries: SearchEntry[] = dated
			.sort((a, b) => b.date.valueOf() - a.date.valueOf())
			.map(({ entry }) => entry);

		return c.json(entries);
	});
