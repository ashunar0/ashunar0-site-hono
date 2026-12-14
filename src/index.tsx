import { Hono } from "hono";
import { raw } from "hono/html";
import { ssgParams } from "hono/ssg";
import { getImage, imageNames } from "./features/markdown/images";
import { renderMarkdown } from "./features/markdown/render";
import { getPublishedPosts } from "./features/posts/query";

/** 全記事を描く。記事内の画像は描いたときに変換されるので、画像の一覧はこのあとで揃う。 */
async function renderAllPosts(): Promise<void> {
	const posts = await getPublishedPosts();
	await Promise.all(posts.map((post) => renderMarkdown(post.body, post.file)));
}

const app = new Hono()
	// 末尾のスラッシュ付きにして /posts/<slug>/index.html に書き出す。Astro 版と URL を揃えるため。
	.get(
		"/posts/:slug/",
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
	)
	.get(
		"/images/:name",
		ssgParams(async () => {
			await renderAllPosts();
			return imageNames().map((name) => ({ name }));
		}),
		async (c) => {
			const name = c.req.param("name");
			// dev で画像だけを直接開いたときは、まだ記事を描いていないことがある。
			if (!getImage(name)) await renderAllPosts();
			const image = getImage(name);
			if (!image) return c.notFound();
			return c.body(image.data, 200, { "Content-Type": "image/webp" });
		},
	);

export default app;
