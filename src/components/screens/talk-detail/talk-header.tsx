import { formatDate } from "@/components/shared/format-date";
import { Icon } from "@/components/shared/icon";
import type { Talk } from "@/features/talks/type";

export function TalkHeader({ talk }: { talk: Talk }) {
	return (
		<header>
			<h1 class="text-2xl font-bold tracking-tight text-balance">{talk.title}</h1>

			<div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-muted">
				<span class="inline-flex items-center gap-1.5">
					<Icon name="lucide:calendar-days" class="size-4" />
					<time datetime={talk.date.toISOString()}>{formatDate(talk.date)}</time>
				</span>

				<span>{talk.event}</span>

				{talk.slidesUrl && (
					<a
						href={talk.slidesUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 transition-colors hover:text-brand"
					>
						資料の公開先
						<Icon name="lucide:external-link" class="size-3.5" />
					</a>
				)}
			</div>
		</header>
	);
}
