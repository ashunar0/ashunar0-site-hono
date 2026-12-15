import type { Post } from "@/features/posts/type";
import { PostYearGroup } from "./post-year-group";
import { ProfileCard } from "./profile-card";

export function PostList({ posts }: { posts: Post[] }) {
	const years = groupByYear(posts);

	return (
		<>
			<h1 class="max-w-3xl text-lg font-semibold tracking-wider text-fg"># Posts</h1>

			<div class="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-6">
				<div class="flex max-w-3xl flex-col gap-6">
					{/* 最新の年だけ開いておき、古い年は畳んで一覧の見通しを保つ */}
					{years.map(([year, yearPosts], index) => (
						<PostYearGroup year={year} posts={yearPosts} open={index === 0} />
					))}
				</div>

				{/* 狭い画面では一覧の幅を削ってしまうので出さない */}
				<div class="hidden lg:block">
					<div class="sticky top-8">
						<ProfileCard />
					</div>
				</div>
			</div>
		</>
	);
}

/** 新しい順の記事を、その順番のまま年ごとにまとめる。 */
function groupByYear(posts: Post[]): [number, Post[]][] {
	return [...Map.groupBy(posts, (post) => post.pubDate.getFullYear())];
}
