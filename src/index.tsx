import { Hono } from "hono";
import { raw } from "hono/html";
import { ssgParams } from "hono/ssg";
import { renderMarkdown } from "./features/markdown/render";
import { getPublishedPosts } from "./features/posts/query";

const app = new Hono().get(
	"/posts/:slug",
	ssgParams(async () => (await getPublishedPosts()).map((post) => ({ slug: post.id }))),
	async (c) => {
		const post = (await getPublishedPosts()).find((p) => p.id === c.req.param("slug"));
		if (!post) return c.notFound();
		const html = await renderMarkdown(post.body, post.file);
		return c.html(
			<>
				{raw("<!DOCTYPE html>")}
				<html lang="ja">
					<head>
						<meta charset="utf-8" />
						<title>{post.data.title}</title>
					</head>
					<body>
						<article class="post-body">{raw(html)}</article>
					</body>
				</html>
			</>,
		);
	},
);

export default app;
