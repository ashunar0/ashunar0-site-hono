import { Icon } from "@/components/shared/icon";

/** 狭い画面では虫眼鏡だけ、広い画面では検索欄の形にする。押すとどちらも SearchDialog が開く。 */
export function SearchButton() {
	return (
		<button
			type="button"
			data-search-open
			aria-label="検索"
			aria-haspopup="dialog"
			class="flex cursor-pointer items-center gap-2.5 text-fg-muted transition-colors hover:text-fg sm:-my-1.5 sm:h-9 sm:w-48 sm:rounded-lg sm:border sm:border-border sm:bg-canvas sm:px-3.5"
		>
			<Icon name="lucide:search" class="size-5 sm:size-3.5" />
			<span class="text-[0.8125rem] max-sm:hidden">検索</span>
			{/* Mac 以外では search.client.ts が Ctrl K に書き換える */}
			<kbd
				data-search-shortcut
				class="ml-auto font-sans text-[0.6875rem] text-fg-subtle max-sm:hidden"
			>
				⌘K
			</kbd>
		</button>
	);
}
