import type { SearchEntry } from "./entry";
import { createSearch, type SearchResult, type Segment } from "./search";

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent);

async function fetchEntries(): Promise<SearchEntry[]> {
	const response = await fetch("/search.json");
	if (!response.ok) throw new Error(String(response.status));
	return response.json();
}

function toNodes(segments: Segment[]): (string | HTMLElement)[] {
	return segments.map(({ text, hit }) => {
		if (!hit) return text;
		const mark = document.createElement("mark");
		mark.textContent = text;
		return mark;
	});
}

export function mountSearch(): void {
	const opener = document.querySelector<HTMLButtonElement>("[data-search-open]");
	const dialog = document.querySelector<HTMLDialogElement>("[data-search-dialog]");
	if (!opener || !dialog) return;

	const input = dialog.querySelector("input")!;
	const list = dialog.querySelector<HTMLElement>("[role=listbox]")!;
	const message = dialog.querySelector<HTMLElement>("[data-search-message]")!;
	const template = dialog.querySelector<HTMLTemplateElement>("[data-search-item]")!;

	let search: ReturnType<typeof createSearch> | undefined;
	let selected = 0;

	const select = (index: number) => {
		const items = list.querySelectorAll<HTMLElement>("[role=option]");
		items[selected]?.setAttribute("aria-selected", "false");
		selected = index;
		const item = items[selected];
		item?.setAttribute("aria-selected", "true");
		item?.scrollIntoView({ block: "nearest" });
		if (item) input.setAttribute("aria-activedescendant", item.id);
		else input.removeAttribute("aria-activedescendant");
	};

	const createItem = ({ entry, title, summary }: SearchResult, index: number) => {
		const item = (template.content.cloneNode(true) as DocumentFragment).querySelector("a")!;
		item.id = `search-result-${index}`;
		item.href = entry.url;
		item.querySelector("[data-title]")!.append(...toNodes(title));
		item.querySelector("[data-summary]")!.append(...toNodes(summary));
		if (entry.kind !== "talk") item.querySelector("[data-talk]")!.remove();
		return item;
	};

	const render = () => {
		if (!search) return;
		const found = search(input.value);
		list.replaceChildren(...found.map(createItem));
		list.scrollTop = 0;
		message.textContent = found.length > 0 ? "" : "該当する記事はありません";
		select(0);
	};

	const open = async () => {
		dialog.showModal();
		input.select();
		if (search) return;
		try {
			search = createSearch(await fetchEntries());
			render();
		} catch {
			message.textContent = "検索を読み込めませんでした";
		}
	};

	if (!isMac) document.querySelector("[data-search-shortcut]")!.textContent = "Ctrl K";

	opener.addEventListener("click", open);
	dialog.querySelector("[data-search-close]")!.addEventListener("click", () => dialog.close());
	// 外側（::backdrop）を押したときは、dialog 自身が target になる
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});

	// 開いたまま移ると、ブラウザの「戻る」で開いた状態に戻ってしまう
	window.addEventListener("pagehide", () => dialog.close());

	document.addEventListener("keydown", (event) => {
		if (event.key.toLowerCase() !== "k" || !(isMac ? event.metaKey : event.ctrlKey)) return;
		event.preventDefault();
		if (dialog.open) dialog.close();
		else void open();
	});

	// 日本語の変換中は待つ。途中の読みで絞り込むと、結果がちらつく
	input.addEventListener("input", (event) => {
		if (!(event as InputEvent).isComposing) render();
	});
	input.addEventListener("compositionend", render);

	input.addEventListener("keydown", (event) => {
		// 変換を確定する Enter や、候補を選ぶ矢印を横取りしない
		if (event.isComposing || event.keyCode === 229) return;
		const items = list.querySelectorAll<HTMLAnchorElement>("[role=option]");
		if (items.length === 0) return;

		if (event.key === "ArrowDown") select((selected + 1) % items.length);
		else if (event.key === "ArrowUp") select((selected - 1 + items.length) % items.length);
		else if (event.key === "Enter") items[selected]?.click();
		else return;
		event.preventDefault();
	});
	// マウスを重ねたものも選ばれた状態にして、選択中が 2 つに見えないようにする
	list.addEventListener("pointermove", (event) => {
		const item = (event.target as Element).closest("[role=option]");
		const index = [...list.children].indexOf(item!);
		if (index >= 0 && index !== selected) select(index);
	});
}
