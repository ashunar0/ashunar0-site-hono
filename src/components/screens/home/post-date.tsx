const format = new Intl.DateTimeFormat("ja-JP", {
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

export function PostDate({ date, class: className = "" }: { date: Date; class?: string }) {
	return (
		<time datetime={date.toISOString()} class={`text-sm text-fg-muted tabular-nums ${className}`}>
			{format.format(date)}
		</time>
	);
}
