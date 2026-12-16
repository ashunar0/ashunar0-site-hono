import { trackCurrentHeading } from "@/components/shared/track-current-heading";

/** いま読んでいる見出しの項目に、aria-current を付ける。見た目は table-of-contents.tsx が決める。 */
export function mountTableOfContents(): void {
	const nav = document.querySelector<HTMLElement>("[data-toc]");
	if (!nav) return;

	const links = new Map<string, HTMLAnchorElement>();
	for (const link of nav.querySelectorAll<HTMLAnchorElement>("[data-toc-link]")) {
		links.set(link.dataset.tocLink!, link);
	}

	const headings = [...links.keys()]
		.map((slug) => document.getElementById(slug))
		.filter((heading) => heading !== null);

	let current: HTMLAnchorElement | undefined;

	trackCurrentHeading(headings, (heading) => {
		current?.removeAttribute("aria-current");
		current = links.get(heading.id)!;
		current.setAttribute("aria-current", "location");
		scrollIntoNav(nav, current);
	});
}

/*
 * 目次自体がスクロールする長さのとき、現在地を視界に入れ続ける。
 * scrollIntoView はページ側も動かしてしまう。WebKit はこのスクリプトを
 * スタイルシートの適用前に走らせることがあり、その瞬間の目次は
 * hidden lg:block が効かず本文の下に居るため、記事の途中まで飛ばされる。
 * 動かしていいのは目次の中だけなので、はみ出した分を自分で詰める。
 */
function scrollIntoNav(nav: HTMLElement, link: HTMLElement): void {
	const navBox = nav.getBoundingClientRect();
	const linkBox = link.getBoundingClientRect();
	if (linkBox.top < navBox.top) nav.scrollTop -= navBox.top - linkBox.top;
	else if (linkBox.bottom > navBox.bottom) nav.scrollTop += linkBox.bottom - navBox.bottom;
}
