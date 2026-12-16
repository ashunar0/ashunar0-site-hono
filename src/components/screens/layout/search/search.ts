import {
	excerptAround,
	markWords,
	normalize,
	toWords,
	type Segment,
} from "@/infrastructure/text-match";
import type { SearchEntry } from "./entry";

export type SearchResult = {
	entry: SearchEntry;
	title: Segment[];
	/** 説明文。本文にしか無い語があるときは、その前後の抜粋。 */
	summary: Segment[];
};

/** 1 行に収まらない分は末尾が省略されるので、当たった語の前は短くする。 */
const EXCERPT = { before: 12, length: 120 };

/**
 * 空白で区切った語をすべて含むものを返す関数を作る。
 * 題名だけで当たるもの、説明とタグまでで当たるもの、本文まで見て当たるものの順に並べ、
 * 同じ組の中では元の順番のまま。語が無ければ、すべて返す。
 */
export function createSearch(entries: SearchEntry[]): (query: string) => SearchResult[] {
	// 1 文字打つたびに全文を変換しないよう、先に済ませておく
	const targets = entries.map((entry) => {
		const title = normalize(entry.title);
		const head = normalize([entry.title, entry.description, ...entry.keywords].join(" "));
		return { entry, title, head, body: normalize(entry.body) };
	});

	return (query) => {
		const words = toWords(query);
		const byTitle: SearchResult[] = [];
		const byHead: SearchResult[] = [];
		const byBody: SearchResult[] = [];

		for (const { entry, title, head, body } of targets) {
			if (!words.every((word) => head.includes(word) || body.includes(word))) continue;

			const onlyInBody = words.find((word) => !head.includes(word));
			const summary =
				onlyInBody === undefined
					? entry.description
					: excerptAround(entry.body, body.indexOf(onlyInBody), EXCERPT);
			const result = {
				entry,
				title: markWords(entry.title, words),
				summary: markWords(summary, words),
			};

			if (onlyInBody !== undefined) byBody.push(result);
			else if (words.every((word) => title.includes(word))) byTitle.push(result);
			else byHead.push(result);
		}
		return [...byTitle, ...byHead, ...byBody];
	};
}
