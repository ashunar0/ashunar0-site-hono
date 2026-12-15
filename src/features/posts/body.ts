import { resolve } from "node:path";
import type { LinkPreview } from "@/infrastructure/link-preview";
import { renderMarkdown } from "@/infrastructure/markdown";
import { getPostImage } from "./images";
import { POSTS_DIR } from "./queries";
import type { Post, PostBody } from "./type";

async function resolveImage(src: string) {
	const { name, width, height } = await getPostImage(resolve(POSTS_DIR, src));
	return { src: `/images/${name}`, width, height };
}

/** 記事の本文を HTML にする。 */
export function renderPostBody(
	post: Post,
	previewLink: (url: string) => Promise<LinkPreview | undefined>,
): Promise<PostBody> {
	return renderMarkdown(post.markdown, { resolveImage, previewLink });
}
