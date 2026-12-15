import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { PostDetail } from "@/components/screens/post-detail";
import { PostList } from "@/components/screens/post-list";
import { renderPostBody } from "@/features/posts/body";
import { toStandaloneMarkdown } from "@/features/posts/lib/standalone-markdown";
import { getPopularPosts } from "@/features/posts/popular";
import { findPublishedPost, getPublishedPosts, getRelatedPosts } from "@/features/posts/queries";
import { previewLink } from "./link-preview";

const postPages = ssgParams(async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({ slug: post.slug }));
});

const markdownFiles = ssgParams(async () => {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({ file: `${post.slug}.md` }));
});

export const postsRoute = new Hono()
	// 一覧
	.get("/", async (c) => {
		const posts = await getPublishedPosts();
		const popularPosts = await getPopularPosts();

		return c.render(<PostList posts={posts} popularPosts={popularPosts} />, {
			title: "Posts | ashunar0",
			description: "書いた記事の一覧",
		});
	})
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
		const body = await renderPostBody(post, previewLink);
		const relatedPosts = await getRelatedPosts(post);

		return c.render(<PostDetail post={post} body={body} relatedPosts={relatedPosts} />, {
			title: `${post.title} | ashunar0`,
			description: post.description,
			image: `/og/${post.slug}.png`,
		});
	});
