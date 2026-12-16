import type { Post } from "../type";

type Options = {
	now: Date;
	/** 順番待ちの記事も公開済みとして扱うか。 */
	includeScheduled: boolean;
};

/** 公開済みか。draft は「まだ書き途中」、未来の pubDate は「書き終わって順番待ち」を表す。 */
export function isPublished(
	post: Pick<Post, "draft" | "pubDate">,
	{ now, includeScheduled }: Options,
): boolean {
	return !post.draft && (includeScheduled || post.pubDate <= now);
}
