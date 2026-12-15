import { ANALYTICS_SITE } from "@/config";
import { fetchPageViews } from "@/infrastructure/web-analytics";
import { getPublishedPosts } from "./queries";
import type { Post } from "./type";

/** 30 日だと新しい順とほぼ同じ顔ぶれになるので、さかのぼれる上限（13 週間）に近い長さで見る。 */
const DAYS = 90;

async function load(limit: number): Promise<Post[]> {
	const token = process.env.CLOUDFLARE_API_TOKEN;
	if (!token) {
		console.warn("[popular] CLOUDFLARE_API_TOKEN が無いので、人気の記事は出さない");
		return [];
	}

	try {
		const [pages, posts] = await Promise.all([
			fetchPageViews(ANALYTICS_SITE, { token, days: DAYS }),
			getPublishedPosts(),
		]);

		// 末尾のスラッシュの有無で別のページとして数えられているので、足し合わせる
		const views = new Map<string, number>();
		for (const page of pages) {
			const [, slug] = page.path.match(/^\/posts\/([^/]+)\/?$/) ?? [];
			if (slug) views.set(slug, (views.get(slug) ?? 0) + page.views);
		}

		const viewsOf = (post: Post) => views.get(post.slug) ?? 0;
		return posts
			.filter((post) => viewsOf(post) > 0)
			.sort((a, b) => viewsOf(b) - viewsOf(a))
			.slice(0, limit);
	} catch (error) {
		// 閲覧数が読めないだけで、サイト全体のビルドを止めない
		console.warn(`[popular] 閲覧数を読めなかったので、人気の記事は出さない: ${String(error)}`);
		return [];
	}
}

let popular: Promise<Post[]> | undefined;

/**
 * よく読まれている記事を、多い順で返す。閲覧数が読めないときは空。
 * 下の方は数字の差がほとんど無いので、全部は並べず上位だけにする。
 */
export function getPopularPosts(): Promise<Post[]> {
	popular ??= load(10);
	return popular;
}
