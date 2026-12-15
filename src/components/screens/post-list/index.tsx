import type { Post } from "@/features/posts/type";
import { PopularPosts } from "./popular-posts";
import { PostYearGroup } from "./post-year-group";
import { ProfileCard } from "./profile-card";
import { SortSwitch } from "./sort-switch";

type Props = {
	posts: Post[];
	/** 多く読まれている順。閲覧数が読めなかったときは空で、切り替えごと出さない。 */
	popularPosts: Post[];
};

const columns = "lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-6";

export function PostList({ posts, popularPosts }: Props) {
	const years = groupByYear(posts);
	const hasPopular = popularPosts.length > 0;

	return (
		<div class="group/list">
			<div class={columns}>
				<div class="flex min-h-8 max-w-3xl items-center justify-between gap-4">
					<h1 class="text-lg font-semibold tracking-wider text-fg"># Posts</h1>
					{hasPopular && <SortSwitch />}
				</div>
			</div>

			<div class={`mt-6 ${columns}`}>
				<div class="max-w-3xl">
					<div class="flex flex-col gap-6 group-has-[[value=popular]:checked]/list:hidden">
						{/* 最新の年だけ開いておき、古い年は畳んで一覧の見通しを保つ */}
						{years.map(([year, yearPosts], index) => (
							<PostYearGroup year={year} posts={yearPosts} open={index === 0} />
						))}
					</div>

					{hasPopular && (
						<div class="hidden group-has-[[value=popular]:checked]/list:block">
							<PopularPosts posts={popularPosts} />
						</div>
					)}
				</div>

				{/* 狭い画面では一覧の幅を削ってしまうので出さない */}
				<div class="hidden lg:block">
					<div class="sticky top-8">
						<ProfileCard />
					</div>
				</div>
			</div>
		</div>
	);
}

/** 新しい順の記事を、その順番のまま年ごとにまとめる。 */
function groupByYear(posts: Post[]): [number, Post[]][] {
	return [...Map.groupBy(posts, (post) => post.pubDate.getFullYear())];
}
