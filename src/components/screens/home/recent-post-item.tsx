import { postPath } from "@/features/posts/lib/path";
import type { Post } from "@/features/posts/type";
import { PostDate } from "./post-date";

/** 日付を先頭に置くと題名の頭が縦に揃い、目が下に流れる。 */
export function RecentPostItem({ post }: { post: Post }) {
	return (
		<a href={postPath(post)} class="group/post flex gap-4">
			<PostDate date={post.pubDate} class="shrink-0" />
			<span class="text-sm font-medium transition-colors group-hover/post:text-brand">
				{post.title}
			</span>
		</a>
	);
}
