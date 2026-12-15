import { dirname, resolve } from "node:path";
import type { LinkPreview } from "@/infrastructure/link-preview";
import { renderMarkdown } from "@/infrastructure/markdown";
import { getPostImage } from "./images";
import type { Post, PostBody } from "./type";

/** 記事の本文を HTML にする。 */
export function renderPostBody(
	post: Post,
	previewLink: (url: string) => Promise<LinkPreview | undefined>,
): Promise<PostBody> {
	const resolveImage = async (src: string) => {
		const { name, width, height } = await getPostImage(resolve(dirname(post.path), src));
		return { src: `/images/${name}`, width, height };
	};
	return renderMarkdown(post.markdown, { resolveImage, previewLink });
}
