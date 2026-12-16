import type { Talk } from "../type";

/** 登壇のページのパス。末尾のスラッシュが無いと、本番では転送が 1 回入る。 */
export function talkPath({ slug }: Pick<Talk, "slug">): string {
	return `/talks/${slug}/`;
}
