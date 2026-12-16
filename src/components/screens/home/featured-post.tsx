import { Badge } from "@/components/ui/badge/badge";
import { postPath } from "@/features/posts/lib/path";
import type { Post } from "@/features/posts/type";
import { PostDate } from "./post-date";

export function FeaturedPost({ post }: { post: Post }) {
	return (
		<a href={postPath(post)} class="group/featured block">
			<PostDate date={post.pubDate} />

			<h3 class="mt-1 text-xl font-bold tracking-tight transition-colors group-hover/featured:text-brand">
				{post.title}
			</h3>

			{/* 幅いっぱいだと 1 行が長くて読みづらいので、説明文だけ幅を切る */}
			<p class="mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
				{post.description}
			</p>

			{post.tags.length > 0 && (
				<ul class="mt-3 flex flex-wrap gap-2">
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
