import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { PostDetail } from "@/components/screens/post-detail";
import { renderPostBody } from "@/features/posts/body";
import { findPublishedPost, getPublishedPosts } from "@/features/posts/queries";
import { previewInternalLink } from "./internal-link";

const publishedSlugs = ssgParams(async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({ slug: post.slug }));
});

export const postsRoute = new Hono()
	// 記事。末尾のスラッシュで <slug>/index.html に書き出し、Astro 版と URL を揃える
	.get("/:slug/", publishedSlugs, async (c) => {
		const slug = c.req.param("slug");

		const post = await findPublishedPost(slug);
		if (!post) return c.notFound();
		const body = await renderPostBody(post, previewInternalLink);

		return c.render(<PostDetail post={post} body={body} />, {
			title: `${post.title} | ashunar0`,
			description: post.description,
			image: `/og/${post.slug}.png`,
		});
	});
