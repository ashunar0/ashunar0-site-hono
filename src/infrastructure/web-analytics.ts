import { setTimeout } from "node:timers/promises";

/** Cloudflare Web Analytics の対象。siteTag は、HTML に入るビーコンの token とは別の値。 */
export type AnalyticsSite = { accountId: string; siteTag: string };

const QUERY = `query ($accountId: String!, $siteTag: String!, $since: Time!, $until: Time!) {
	viewer {
		accounts(filter: { accountTag: $accountId }) {
			views: rumPageloadEventsAdaptiveGroups(
				limit: 1000
				orderBy: [count_DESC]
				filter: { siteTag: $siteTag, datetime_geq: $since, datetime_leq: $until }
			) {
				count
				avg { sampleInterval }
				dimensions { path: requestPath }
			}
		}
	}
}`;

type Group = {
	count: number;
	/** 何件に 1 件を数えた値か。10 なら、10 件に 1 件を数えて 10 倍した推定値。 */
	avg: { sampleInterval: number };
	dimensions: { path: string };
};

type Response = {
	data?: { viewer: { accounts: { views: Group[] }[] } } | null;
	errors?: { message: string }[] | null;
};

type Options = { token: string; days: number };

/** 90 日ぶんを聞いたときの、ふだんの細かさ。 */
const USUAL_SAMPLE_INTERVAL = 10;

/**
 * ページごとの閲覧数を、多い順で返す。さかのぼれるのは 13 週間まで。
 *
 * 標本から推定した値で、同じことを聞いても、まれにずっと粗い標本で返ってくる（順番が変わるほど違う）。
 * そのときは聞き直し、いちばん細かかったものを使う。
 */
export async function fetchPageViews(
	site: AnalyticsSite,
	options: Options,
): Promise<{ path: string; views: number }[]> {
	let best: { groups: Group[]; interval: number } | undefined;

	for (let attempt = 1; attempt <= 3; attempt++) {
		const groups = await request(site, options);
		const interval = Math.max(...groups.slice(0, 10).map(({ avg }) => avg.sampleInterval));
		if (!best || interval < best.interval) best = { groups, interval };
		if (best.interval <= USUAL_SAMPLE_INTERVAL * 2) break;
		console.warn(`[web-analytics] 標本が粗い（${interval} 件に 1 件、${attempt} 回目）`);
		await setTimeout(2000);
	}

	return best!.groups.map(({ count, dimensions }) => ({ path: dimensions.path, views: count }));
}

async function request(
	{ accountId, siteTag }: AnalyticsSite,
	{ token, days }: Options,
): Promise<Group[]> {
	const until = new Date();
	const since = new Date(until.valueOf() - days * 24 * 60 * 60 * 1000);

	const response = await fetch("https://api.cloudflare.com/client/v4/graphql", {
		method: "POST",
		headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
		body: JSON.stringify({ query: QUERY, variables: { accountId, siteTag, since, until } }),
		signal: AbortSignal.timeout(15_000),
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);

	const { data, errors } = (await response.json()) as Response;
	const account = data?.viewer.accounts[0];
	if (!account) throw new Error(errors?.[0]?.message ?? "アカウントのデータが返ってこない");

	// siteTag を間違えても、エラーにはならず空で返ってくる
	if (account.views.length === 0) throw new Error("閲覧数が 1 件も無い。siteTag を確かめる");
	return account.views;
}
