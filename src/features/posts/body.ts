import { resolve } from "node:path";
import { fetchLinkPreview, type LinkPreview } from "@/infrastructure/link-preview";
import { renderMarkdown } from "@/infrastructure/markdown";
import { getPostImage } from "./images";
import { POSTS_DIR } from "./queries";
import type { Post, PostBody } from "./type";

async function resolveImage(src: string) {
	const { name, width, height } = await getPostImage(resolve(POSTS_DIR, src));
	return { src: `/images/${name}`, width, height };
}

/**
 * 記事の本文を HTML にする。
 * 自サイトへのリンクは previewInternal が答え、答えなかったものは相手のサイトの OGP を読む。
 */
export function renderPostBody(
	post: Post,
	previewInternal: (url: string) => Promise<LinkPreview | undefined>,
): Promise<PostBody> {
	return renderMarkdown(post.markdown, {
		resolveImage,
		previewLink: async (url) => (await previewInternal(url)) ?? fetchLinkPreview(url),
	});
}
