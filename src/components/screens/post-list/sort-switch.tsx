const options = [
	{ value: "new", label: "新着" },
	{ value: "popular", label: "人気" },
];

/** 一覧の切り替え。選んだ方だけを見せるのは、index.tsx の group-has-* がする。JS は使わない。 */
export function SortSwitch() {
	return (
		<fieldset class="flex rounded-lg border border-border bg-surface p-0.5 text-[0.8125rem]">
			<legend class="sr-only">並び順</legend>
			{options.map(({ value, label }, index) => (
				<label class="cursor-pointer rounded-md px-3.5 py-1 text-fg-muted transition-colors hover:text-fg has-checked:bg-surface-sunken has-checked:font-semibold has-checked:text-fg has-focus-visible:outline-2 has-focus-visible:outline-brand">
					<input type="radio" name="sort" value={value} checked={index === 0} class="sr-only" />
					{label}
				</label>
			))}
		</fieldset>
	);
}
