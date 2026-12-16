import { createListbox } from "@/components/shared/listbox";
import type { Segment } from "@/infrastructure/text-match";
import type { SearchEntry } from "./entry";
import { createSearch, type SearchResult } from "./search";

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

	const listbox = createListbox(input, list);
	let search: ReturnType<typeof createSearch> | undefined;

	const createItem = ({ entry, title, summary }: SearchResult) => {
		const item = (template.content.cloneNode(true) as DocumentFragment).querySelector("a")!;
		item.href = entry.url;
		item.querySelector("[data-title]")!.append(...toNodes(title));
		item.querySelector("[data-summary]")!.append(...toNodes(summary));
		if (entry.kind !== "talk") item.querySelector("[data-talk]")!.remove();
		return item;
	};

	const render = () => {
		if (!search) return;
		const found = search(input.value);
		listbox.replace(found.map(createItem));
		message.textContent = found.length > 0 ? "" : "該当する記事はありません";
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
}
