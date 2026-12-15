import { Hono } from "hono";
import { raw } from "hono/html";
import { ssgParams } from "hono/ssg";
import { getImage, imageNames } from "./features/markdown/images";
import { renderMarkdown } from "./features/markdown/render";
import { getPublishedPosts } from "./features/posts/query";
import { Badge } from "./shared/ui/badge";
import { Card } from "./shared/ui/card";

// dev では Vite が変換したものを、本番では書き出したものを読む。
const stylesheet = import.meta.env.DEV ? "/src/styles/global.css" : "/assets/global.css";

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
							<meta name="viewport" content="width=device-width, initial-scale=1" />
							<link rel="stylesheet" href={stylesheet} />
							<title>{post.data.title}</title>
						</head>
						<body class="bg-canvas font-sans text-fg antialiased">
							<main class="mx-auto w-full max-w-5xl px-6 py-14">
								<h1 class="text-2xl font-bold tracking-tight text-balance">{post.data.title}</h1>
								<ul class="mt-5 flex flex-wrap gap-2">
									{post.data.tags.map((tag) => (
										<li>
											<Badge tone="accent" size="sm">
												#{tag}
											</Badge>
										</li>
									))}
								</ul>
								<Card.Root class="mt-8 max-w-3xl p-6 sm:p-8 max-sm:-mx-6 max-sm:rounded-none max-sm:border-x-0">
									<div class="post-body">{raw(html)}</div>
								</Card.Root>
							</main>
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
