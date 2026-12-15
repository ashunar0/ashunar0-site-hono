import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { PostOg } from "@/components/screens/post-og";
import { findPublishedPost, getPublishedPosts } from "@/features/posts/queries";
import { renderOgImage } from "@/infrastructure/og-image";

const postImages = ssgParams(async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({ file: `${post.slug}.png` }));
});

export const ogRoute = new Hono()
	// 記事のカード画像。:file に正規表現を付けない理由は routes/posts.tsx と同じ
	.get("/:file", postImages, async (c) => {
		const [, slug] = c.req.param("file").match(/^(.+)\.png$/) ?? [];

		const post = slug && (await findPublishedPost(slug));
		if (!post) return c.notFound();
		const image = await renderOgImage(PostOg({ title: post.title }));

		return c.body(image, 200, { "Content-Type": "image/png" });
	});
