import { formatDate } from "@/components/shared/format-date";
import { Badge } from "@/components/ui/badge/badge";
import { postPath } from "@/features/posts/lib/path";
import type { Post } from "@/features/posts/type";

const monthDay = new Intl.DateTimeFormat("ja-JP", { month: "2-digit", day: "2-digit" });

type Props = {
	post: Post;
	/** 年ごとの見出しの下に並べるときは month-day、年が分からない場所では full。 */
	dateStyle: "month-day" | "full";
};

/** 祖先の details にも group があるので、名前を付けて分ける。 */
export function PostListItem({ post, dateStyle }: Props) {
	return (
		<a href={postPath(post)} class="group/post block">
			<time datetime={post.pubDate.toISOString()} class="text-sm text-fg-muted">
				{dateStyle === "full" ? formatDate(post.pubDate) : monthDay.format(post.pubDate)}
			</time>

			<h3 class="mt-1 text-lg font-semibold transition-colors group-hover/post:text-brand">
				{post.title}
			</h3>

			{/* 狭い画面では 1 件が縦に伸びて一覧性が落ちるので、説明文は省く */}
			<p class="mt-1.5 line-clamp-2 text-sm text-fg-muted max-sm:hidden">{post.description}</p>

			{post.tags.length > 0 && (
				<ul class="mt-3 flex flex-wrap gap-2 max-sm:mt-2">
					{post.tags.map((tag) => (
						<li>
							<Badge tone="accent" size="sm">
								#{tag}
							</Badge>
						</li>
					))}
				</ul>
			)}
		</a>
	);
}
