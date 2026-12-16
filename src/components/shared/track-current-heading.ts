/** 画面の上端からこの位置までに来た見出しを、読み始めたものとみなす。 */
const LINE = 96;

/**
 * いま読んでいる見出しを追い、変わるたびに onChange を呼ぶ。はじめに 1 回、そのときの見出しでも呼ぶ。
 * headings はページに出てくる順で渡す。ページ全体がスクロールする画面で使う。
 * 返り値の関数を呼ぶと、追うのをやめる。
 */
export function trackCurrentHeading(
	headings: HTMLElement[],
	onChange: (heading: HTMLElement) => void,
): () => void {
	let current: HTMLElement | undefined;

	// IntersectionObserver は「見えているか」しか教えてくれないので、
	// 交差のたびに全見出しの位置を測り直して「今どのセクションにいるか」を決める。
	const sync = () => {
		// 基準線より上で、一番下にある見出しが現在地
		let found = headings[0];
		for (const heading of headings) {
			if (heading.getBoundingClientRect().top > LINE) break;
			found = heading;
		}

		// 最下部まで読み切ったら、最後の見出しは短くても現在地にしたい
		const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
		if (atBottom) found = headings.at(-1) ?? found;

		if (!found || found === current) return;
		current = found;
		onChange(found);
	};

	// 見出しが基準線をまたぐ瞬間に発火させる
	const observer = new IntersectionObserver(sync, { rootMargin: `-${LINE}px 0px 0px 0px` });
	for (const heading of headings) observer.observe(heading);

	// 最後の見出しが短いと交差が起きないままなので、スクロール終端も拾う
	window.addEventListener("scroll", sync, { passive: true });
	sync();

	return () => {
		observer.disconnect();
		window.removeEventListener("scroll", sync);
	};
}
