import type { SearchEntry } from "./entry";

/** 文字列を、検索した語に当たった部分とそれ以外に分けたもの。 */
export type Segment = { text: string; hit: boolean };

export type SearchResult = {
	entry: SearchEntry;
	title: Segment[];
	/** 説明文。本文にしか無い語があるときは、その前後の抜粋。 */
	summary: Segment[];
};

/** 抜粋で、当たった語の前に残す文字数。1 行に収まらない分は末尾が省略されるので、短くする。 */
const EXCERPT_BEFORE = 12;
const EXCERPT_LENGTH = 120;

/**
 * 全角と半角、大文字と小文字の違いをなくす。
 * 当たった位置をそのまま元の文字列に使うので、文字数が変わる NFKC は使わない。
 */
function normalize(text: string): string {
	return text
		.replace(/[！-～]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
		.replace(/　/g, " ")
		.toLowerCase();
}

function splitByWords(text: string, words: string[]): Segment[] {
	const normalized = normalize(text);
	const segments: Segment[] = [];
	let plainFrom = 0;
	let at = 0;
	while (at < text.length) {
		// 「react」と「react router」のように重なるときは、長い方を当てる
		const length = Math.max(
			0,
			...words.filter((word) => normalized.startsWith(word, at)).map((word) => word.length),
		);
		if (length === 0) {
			at += 1;
			continue;
		}
		if (plainFrom < at) segments.push({ text: text.slice(plainFrom, at), hit: false });
		segments.push({ text: text.slice(at, at + length), hit: true });
		at += length;
		plainFrom = at;
	}
	if (plainFrom < text.length) segments.push({ text: text.slice(plainFrom), hit: false });
	return segments;
}

function excerptAround(body: string, at: number): string {
	const from = Math.max(0, at - EXCERPT_BEFORE);
	return (from > 0 ? "…" : "") + body.slice(from, from + EXCERPT_LENGTH);
}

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
		const words = normalize(query).split(/\s+/).filter(Boolean);
		const ranks: SearchResult[][] = [[], [], []];

		for (const { entry, title, head, body } of targets) {
			if (!words.every((word) => head.includes(word) || body.includes(word))) continue;

			const onlyInBody = words.find((word) => !head.includes(word));
			const inTitle = words.every((word) => title.includes(word));
			const summary =
				onlyInBody === undefined
					? entry.description
					: excerptAround(entry.body, body.indexOf(onlyInBody));

			ranks[onlyInBody !== undefined ? 2 : inTitle ? 0 : 1].push({
				entry,
				title: splitByWords(entry.title, words),
				summary: splitByWords(summary, words),
			});
		}
		return ranks.flat();
	};
}
