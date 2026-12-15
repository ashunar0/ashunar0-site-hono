import { Icon } from "./icon";

/** 検索や SNS から直接来る人もいるので、履歴を戻るのではなく、行き先の決まったリンクにする。 */
export function BackLink({ href, label }: { href: string; label: string }) {
	return (
		<a
			href={href}
			class="group/back mb-4 inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
		>
			<Icon
				name="lucide:arrow-left"
				class="size-4 transition-transform group-hover/back:-translate-x-0.5"
			/>
			{label}
		</a>
	);
}
