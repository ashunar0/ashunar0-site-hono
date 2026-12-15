import { SITE_URL } from "@/config";
import type { Post } from "../type";

/**
 * 記事を 1 つの Markdown として読める形にする。AI に渡す用途を想定している。
 * 本文は h2 から始まるので題名を h1 として被せ、どこの記事か分かるように URL を添える。
 */
export function toStandaloneMarkdown(post: Post): string {
	return `# ${post.title}\n\n> ${SITE_URL}/posts/${post.slug}/\n\n${post.markdown}`;
}
