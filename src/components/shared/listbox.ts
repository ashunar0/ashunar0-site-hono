type Listbox = {
	/** 候補を入れ替えて、先頭を選ぶ。候補には role="option" を付けて渡す。 */
	replace: (options: HTMLElement[]) => void;
};

/**
 * 入力欄にフォーカスを置いたまま、矢印キーとマウスで候補を選べるようにする。Enter で選択中の候補を押す。
 * 選択中の候補には aria-selected="true" が付くので、見た目はそれに合わせて CSS で付ける。
 * list には id が要る。候補の id をそこから作り、入力欄の aria-activedescendant で指す。
 */
export function createListbox(input: HTMLInputElement, list: HTMLElement): Listbox {
	let options: HTMLElement[] = [];
	let selected = 0;

	const select = (index: number) => {
		options[selected]?.setAttribute("aria-selected", "false");
		selected = index;
		const option = options[selected];
		option?.setAttribute("aria-selected", "true");
		option?.scrollIntoView({ block: "nearest" });
		if (option) input.setAttribute("aria-activedescendant", option.id);
		else input.removeAttribute("aria-activedescendant");
	};

	input.addEventListener("keydown", (event) => {
		// 変換を確定する Enter や、候補を選ぶ矢印を横取りしない
		if (event.isComposing || event.keyCode === 229) return;
		if (options.length === 0) return;

		if (event.key === "ArrowDown") select((selected + 1) % options.length);
		else if (event.key === "ArrowUp") select((selected - 1 + options.length) % options.length);
		else if (event.key === "Enter") options[selected]?.click();
		else return;
		event.preventDefault();
	});

	// マウスを重ねたものも選ばれた状態にして、選択中が 2 つに見えないようにする
	list.addEventListener("pointermove", (event) => {
		const index = options.findIndex((option) => option.contains(event.target as Node));
		if (index >= 0 && index !== selected) select(index);
	});

	return {
		replace: (next) => {
			options = next;
			options.forEach((option, index) => {
				option.id = `${list.id}-${index}`;
			});
			list.replaceChildren(...options);
			list.scrollTop = 0;
			select(0);
		},
	};
}
