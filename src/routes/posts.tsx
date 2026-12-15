import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { PostDetail } from "@/components/screens/post-detail";
import { renderPostBody } from "@/features/posts/body";
import { toStandaloneMarkdown } from "@/features/posts/lib/standalone-markdown";
import { findPublishedPost, getPublishedPosts, getRelatedPosts } from "@/features/posts/queries";
import { previewInternalLink } from "./internal-link";

const postPages = ssgParams(async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({ slug: post.slug }));
});

const markdownFiles = ssgParams(async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({ file: `${post.slug}.md` }));
});

export const postsRoute = new Hono()
	// 記事の Markdown。:file{.+\\.md} と書くと静的書き出しで黙って飛ばされるので、中で確かめる
	.get("/:file", markdownFiles, async (c) => {
		const [, slug] = c.req.param("file").match(/^(.+)\.md$/) ?? [];

		const post = slug && (await findPublishedPost(slug));
		if (!post) return c.notFound();

		return c.body(toStandaloneMarkdown(post), 200, {
			"Content-Type": "text/markdown; charset=utf-8",
		});
	})
	// 記事。末尾のスラッシュで <slug>/index.html に書き出し、Astro 版と URL を揃える
	.get("/:slug/", postPages, async (c) => {
		const slug = c.req.param("slug");

		const post = await findPublishedPost(slug);
		if (!post) return c.notFound();
		const body = await renderPostBody(post, previewInternalLink);
		const relatedPosts = await getRelatedPosts(post);

		return c.render(<PostDetail post={post} body={body} relatedPosts={relatedPosts} />, {
			title: `${post.title} | ashunar0`,
			description: post.description,
			image: `/og/${post.slug}.png`,
		});
	});
