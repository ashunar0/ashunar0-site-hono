import type { Post } from "../type";

/** 記事のページのパス。末尾のスラッシュが無いと、本番では転送が 1 回入る。 */
export function postPath({ slug }: Pick<Post, "slug">): string {
	return `/posts/${slug}/`;
}
