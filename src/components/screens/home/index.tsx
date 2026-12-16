import { Icon } from "@/components/shared/icon";
import type { Post } from "@/features/posts/type";
import { FeaturedPost } from "./featured-post";
import { Hero } from "./hero";
import { RecentPostItem } from "./recent-post-item";
import { Skills } from "./skills";

type Props = {
	/** 説明文まで見せる、いちばん新しい数本。 */
	featuredPosts: Post[];
	/** その次に新しい、題名だけを並べる数本。 */
	olderPosts: Post[];
};

export function Home({ featuredPosts, olderPosts }: Props) {
	return (
		<>
			<Hero />

			{/* カードが 2 枚続くと hero が主役に見えなくなるので、囲わず地の上に置く */}
			<section class="mt-12">
				<h2 class="font-semibold tracking-wider text-fg"># Recent posts</h2>

				<ul class="mt-5 flex flex-col gap-8">
					{featuredPosts.map((post) => (
						<li>
							<FeaturedPost post={post} />
						</li>
					))}
				</ul>

				{/* 上の組との差が足りないので、ここだけは線を 1 本引く */}
				<ul class="mt-6 flex flex-col gap-3 border-t border-border pt-6">
					{olderPosts.map((post) => (
						<li>
							<RecentPostItem post={post} />
						</li>
					))}
				</ul>

				<a
					href="/posts/"
					class="group/all mt-7 inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:font-semibold hover:text-brand"
				>
					すべての記事
					<Icon
						name="lucide:arrow-right"
						class="size-4 transition-transform group-hover/all:translate-x-0.5"
					/>
				</a>
			</section>

			<Skills />
		</>
	);
}
