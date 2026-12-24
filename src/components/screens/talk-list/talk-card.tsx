import { formatDate } from "@/components/shared/format-date";
import { Badge } from "@/components/ui/badge/badge";
import { Card } from "@/components/ui/card/card";
import { talkPath } from "@/features/talks/lib/path";
import type { Slide } from "@/features/talks/slides";
import type { Talk } from "@/features/talks/type";

type Props = {
	talk: Talk;
	cover: Slide | undefined;
	/** 開いてすぐ見える位置にあるか。画像の読み込みを遅らせない。 */
	eager: boolean;
};

export function TalkCard({ talk, cover, eager }: Props) {
	return (
		<Card.Root class="h-full overflow-hidden">
			<a href={talkPath(talk)} class="group/talk block h-full">
				{cover ? (
					// すぐ下に題名があり、読み上げると二重になるので alt は空
					<img
						src={cover.src}
						alt=""
						width={cover.width}
						height={cover.height}
						loading={eager ? "eager" : "lazy"}
						decoding="async"
						class="aspect-video w-full border-b border-border bg-surface-sunken object-cover"
					/>
				) : (
					<div class="aspect-video w-full border-b border-border bg-surface-muted" />
				)}

				<div class="p-5">
					{/* イベント名が長いときは名前を省略し、日付は右に留める */}
					<div class="flex items-center justify-between gap-3">
						<Badge tone="accent" size="sm" class="min-w-0 shrink">
							<span class="truncate">{talk.event}</span>
						</Badge>
						<time datetime={talk.date.toISOString()} class="shrink-0 text-sm text-fg-muted">
							{formatDate(talk.date)}
						</time>
					</div>

					<h2 class="mt-1 font-semibold transition-colors group-hover/talk:text-brand">
						{talk.title}
					</h2>
					<p class="mt-1.5 line-clamp-2 text-sm text-fg-muted">{talk.description}</p>
				</div>
			</a>
		</Card.Root>
	);
}
