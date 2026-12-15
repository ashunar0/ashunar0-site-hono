import { Hono } from "hono";
import { Home } from "@/components/screens/home";
import { getPublishedPosts } from "@/features/posts/queries";

export const homeRoute = new Hono()
	// トップ
	.get("/", async (c) => {
		const posts = await getPublishedPosts();

		return c.render(<Home featuredPosts={posts.slice(0, 3)} olderPosts={posts.slice(3, 8)} />, {
			title: "@ashunar0 | あさひの個人ブログ",
			description:
				"あさひの個人ブログです。Web 開発を中心に、学んだことや作ったものについて書いています。React・Hono あたりが多めです。",
		});
	});
