/** 文字列を、語に当たった部分とそれ以外に分けたもの。 */
export type Segment = { text: string; hit: boolean };

/**
 * 全角と半角、大文字と小文字の違いをなくす。
 * 当たった位置をそのまま元の文字列に使うので、文字数が変わる NFKC は使わない。
 */
export function normalize(text: string): string {
	return text
		.replace(/[！-～]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
		.toLowerCase();
}

/** 入力を空白（全角も含む）で区切り、normalize した語にする。 */
export function toWords(query: string): string[] {
	return normalize(query).split(/\s+/).filter(Boolean);
}

/** text の中で、words（toWords で作った語）に当たった部分を分ける。 */
export function markWords(text: string, words: string[]): Segment[] {
	const normalized = normalize(text);
	const segments: Segment[] = [];
	let plainFrom = 0;
	let at = 0;
	while (at < text.length) {
		// 「type」と「typescript」のように重なるときは、長い方を当てる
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

/** at の before 文字前から、length 文字を抜き出す。途中から始まるときは、頭に … を付ける。 */
export function excerptAround(
	text: string,
	at: number,
	{ before, length }: { before: number; length: number },
): string {
	const from = Math.max(0, at - before);
	return (from > 0 ? "…" : "") + text.slice(from, from + length);
}
