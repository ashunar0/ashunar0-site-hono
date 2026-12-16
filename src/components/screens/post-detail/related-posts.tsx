import { formatDate } from "@/components/shared/format-date";
import { postPath } from "@/features/posts/lib/path";
import type { Post } from "@/features/posts/type";

/** 本文カードの下にもう一枚カードを置くと本文が主役でなくなるので、囲わず地の上に置く。 */
export function RelatedPosts({ posts }: { posts: Post[] }) {
	if (posts.length === 0) return null;

	return (
		<section class="mt-12 max-w-3xl">
			<h2 class="font-semibold tracking-wider text-fg"># Related posts</h2>

			<ul class="mt-5 flex flex-col gap-6">
				{posts.map((post) => (
					<li>
						<a href={postPath(post)} class="group/related block">
							<time
								datetime={post.pubDate.toISOString()}
								class="text-sm text-fg-muted tabular-nums"
							>
								{formatDate(post.pubDate)}
							</time>
							<h3 class="mt-1 font-bold tracking-tight transition-colors group-hover/related:text-brand">
								{post.title}
							</h3>
							<p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-fg-muted">
								{post.description}
							</p>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}
