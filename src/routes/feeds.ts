import { Hono } from "hono";
import { SITE_URL } from "@/config";
import { postPath } from "@/features/posts/lib/path";
import { getPublishedPosts } from "@/features/posts/queries";
import { talkPath } from "@/features/talks/lib/path";
import { getPublishedTalks } from "@/features/talks/queries";
import { renderRss, renderSitemap } from "@/infrastructure/feeds";

const absolute = (path: string) => new URL(path, SITE_URL).href;

export const feedsRoute = new Hono()
	// 検索エンジンに渡すページの一覧。/news/ は閉鎖のお知らせだけなので載せない
	.get("/sitemap.xml", async (c) => {
		const [posts, talks] = await Promise.all([getPublishedPosts(), getPublishedTalks()]);

		const sitemap = await renderSitemap([
			...["/", "/posts/", "/talks/"].map((path) => ({ url: absolute(path) })),
			...posts.map((post) => ({
				url: absolute(postPath(post)),
				lastModified: post.updatedDate ?? post.pubDate,
			})),
			...talks.map((talk) => ({ url: absolute(talkPath(talk)) })),
		]);
		return c.body(sitemap, 200, { "Content-Type": "application/xml; charset=utf-8" });
	})
	// 記事の RSS
	.get("/rss.xml", async (c) => {
		const posts = await getPublishedPosts();

		const rss = await renderRss({
			title: "ashunar0",
			description: "あさひの個人ブログ",
			url: absolute("/"),
			feedUrl: absolute("/rss.xml"),
			items: posts.map((post) => ({
				title: post.title,
				description: post.description,
				url: absolute(postPath(post)),
				publishedAt: post.pubDate,
			})),
		});
		return c.body(rss, 200, { "Content-Type": "application/rss+xml; charset=utf-8" });
	});
