import { Icon } from "@/components/shared/icon";
import { Badge } from "@/components/ui/badge/badge";

/** 検索の画面。中身の絞り込みとキーボードの操作は search.client.ts にある。 */
export function SearchDialog() {
	return (
		<dialog
			data-search-dialog
			aria-label="検索"
			class="mx-auto mt-[10vh] max-h-[75vh] w-[min(40rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-border bg-surface text-fg shadow-2xl backdrop:bg-black/50 open:flex"
		>
			<div class="flex items-center gap-3 border-b border-border px-4">
				<Icon name="lucide:search" class="size-4 shrink-0 text-fg-subtle" />
				{/* 16px より小さいと、iOS が入力のときに画面を拡大する */}
				<input
					type="text"
					role="combobox"
					aria-label="記事と登壇を検索"
					aria-expanded="true"
					aria-controls="search-results"
					aria-autocomplete="list"
					placeholder="記事と登壇を検索"
					autocomplete="off"
					enterkeyhint="go"
					class="h-13 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-fg-muted"
				/>
				<button
					type="button"
					data-search-close
					aria-label="閉じる"
					class="cursor-pointer text-fg-muted transition-colors hover:text-fg"
				>
					<Icon name="lucide:x" class="size-5" />
				</button>
			</div>

			<p
				data-search-message
				role="status"
				class="px-4 py-8 text-center text-sm text-fg-muted empty:hidden"
			/>

			<div
				id="search-results"
				role="listbox"
				aria-label="検索結果"
				class="scrollbar-soft flex flex-col overflow-y-auto overscroll-contain p-2 empty:hidden"
			/>

			{/* 結果 1 件の形。search.client.ts が複製して中身を入れる */}
			<template data-search-item>
				<a
					role="option"
					aria-selected="false"
					class="block scroll-my-2 rounded-lg px-3 py-2.5 aria-selected:bg-surface-sunken [&_mark]:bg-transparent [&_mark]:font-bold [&_mark]:text-brand-fg"
				>
					<span class="flex items-center gap-2">
						<span data-title class="truncate text-sm font-semibold" />
						<Badge tone="accent" size="xs" class="shrink-0" data-talk>
							登壇
						</Badge>
					</span>
					<span data-summary class="mt-0.5 block truncate text-xs text-fg-muted" />
				</a>
			</template>
		</dialog>
	);
}
