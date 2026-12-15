import type { SearchEntry } from "./entry";

/** 全角と半角、大文字と小文字の違いを無視して比べる。 */
function normalize(text: string): string {
	return text.normalize("NFKC").toLowerCase();
}

/**
 * 空白で区切った語をすべて含むものに絞る。題名だけで当たるものを先に出し、その中では元の順番のまま。
 * 語が無ければ、すべて返す。
 */
export function filterEntries(entries: SearchEntry[], query: string): SearchEntry[] {
	const words = normalize(query).split(/\s+/).filter(Boolean);
	const includesAll = (text: string) => words.every((word) => normalize(text).includes(word));

	const matched = entries.filter(({ title, description, keywords }) =>
		includesAll([title, description, ...keywords].join(" ")),
	);
	const { top = [], rest = [] } = Object.groupBy(matched, ({ title }) =>
		includesAll(title) ? "top" : "rest",
	);
	return [...top, ...rest];
}
