/** いま読んでいる見出しを、目次の中で強調する。 */
export function mountTableOfContents(): void {
	const nav = document.querySelector<HTMLElement>("[data-toc]");
	if (!nav) return;

	const links = new Map<string, HTMLAnchorElement>();
	for (const link of nav.querySelectorAll<HTMLAnchorElement>("[data-toc-link]")) {
		links.set(link.dataset.tocLink!, link);
	}

	const headings = [...links.keys()]
		.map((slug) => document.getElementById(slug))
		.filter((heading): heading is HTMLElement => heading !== null);

	let current: HTMLAnchorElement | null = null;

	const activate = (slug: string) => {
		const next = links.get(slug);
		if (!next || next === current) return;

		current?.classList.remove("text-fg", "border-brand", "font-bold");
		current?.classList.add("text-fg-muted", "border-transparent");
		next.classList.remove("text-fg-muted", "border-transparent");
		next.classList.add("text-fg", "border-brand", "font-bold");
		current = next;

		/*
		 * 目次自体がスクロールする長さのとき、active を視界に入れ続ける。
		 * scrollIntoView はページ側も動かしてしまう。WebKit はこのスクリプトを
		 * スタイルシートの適用前に走らせることがあり、その瞬間の目次は
		 * hidden lg:block が効かず本文の下に居るため、記事の途中まで飛ばされる。
		 * 動かしていいのは目次の中だけなので、はみ出した分を自分で詰める。
		 */
		const navBox = nav.getBoundingClientRect();
		const linkBox = next.getBoundingClientRect();
		if (linkBox.top < navBox.top) nav.scrollTop -= navBox.top - linkBox.top;
		else if (linkBox.bottom > navBox.bottom) nav.scrollTop += linkBox.bottom - navBox.bottom;
	};

	// IntersectionObserver は「見えているか」しか教えてくれないので、
	// 交差のたびに全見出しの位置を測り直して「今どのセクションにいるか」を決める。
	const sync = () => {
		// ヘッダー下に少し余裕を持たせた基準線より上で、一番下にある見出しが現在地
		const line = 96;
		let found = headings[0];

		for (const heading of headings) {
			if (heading.getBoundingClientRect().top > line) break;
			found = heading;
		}

		// 最下部まで読み切ったら、最後の見出しは短くても active にしたい
		const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
		if (atBottom) found = headings.at(-1) ?? found;

		if (found) activate(found.id);
	};

	const observer = new IntersectionObserver(sync, {
		// 見出しが基準線をまたぐ瞬間に発火させる
		rootMargin: "-96px 0px 0px 0px",
	});
	for (const heading of headings) observer.observe(heading);

	// 最後の見出しが短いと交差が起きないままなので、スクロール終端も拾う
	window.addEventListener("scroll", sync, { passive: true });
	sync();
}
