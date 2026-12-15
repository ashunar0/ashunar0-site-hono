import { formatDate } from "@/components/shared/format-date";
import { Icon } from "@/components/shared/icon";
import { Badge } from "@/components/ui/badge/badge";
import type { Post } from "@/features/posts/type";

export function PostHeader({ post }: { post: Post }) {
	return (
		<header class="max-w-3xl">
			<h1 class="text-2xl font-bold tracking-tight text-balance">{post.title}</h1>

			{/* タグが折り返してもボタンは右端に留める。狭い画面では日付とタグに幅を譲って下に積む */}
			<div class="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
				<div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-fg-muted">
					<time datetime={post.pubDate.toISOString()} class="inline-flex items-center gap-1.5">
						<Icon name="lucide:calendar-days" class="size-3.5 text-fg-subtle" />
						{formatDate(post.pubDate)}
					</time>
					{post.tags.length > 0 && (
						<>
							<span aria-hidden="true" class="text-fg-subtle">
								/
							</span>
							<ul class="flex flex-wrap gap-2">
								{post.tags.map((tag) => (
									<li>
										<Badge tone="accent" size="sm">
											#{tag}
										</Badge>
									</li>
								))}
							</ul>
						</>
					)}
				</div>

				{/* 押したときの動きは copy-markdown.client.ts。文字が変わっても幅が動かないよう最小幅を持つ */}
				<button
					type="button"
					data-copy-markdown={`/posts/${post.slug}.md`}
					class="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2 text-xs text-fg-muted transition-colors hover:bg-surface-sunken hover:text-fg"
				>
					<Icon name="lucide:copy" class="size-3.5" />
					<span class="min-w-[6.5em] text-left" aria-live="polite">
						Copy Markdown
					</span>
				</button>
			</div>
		</header>
	);
}
