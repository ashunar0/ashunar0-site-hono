import { Card } from "@/components/ui/card/card";
import type { Post } from "@/features/posts/type";
import { PostListItem } from "./post-list-item";

/** 人気の記事。年をまたぐので、年ごとには分けず 1 枚にまとめる。 */
export function PopularPosts({ posts }: { posts: Post[] }) {
	return (
		<Card.Root class="p-6 sm:p-8">
			<ol class="flex flex-col gap-9">
				{posts.map((post) => (
					<li>
						<PostListItem post={post} dateStyle="full" />
					</li>
				))}
			</ol>
		</Card.Root>
	);
}
