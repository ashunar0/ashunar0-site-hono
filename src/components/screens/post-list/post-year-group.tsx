import { Icon } from "@/components/shared/icon";
import { Card } from "@/components/ui/card/card";
import type { Post } from "@/features/posts/type";
import { PostListItem } from "./post-list-item";

type Props = { year: number; posts: Post[]; open: boolean };

/** 開閉は details に任せる。JS なしで、キーボード操作と読み上げが付いてくる。動きは post-year-group.css。 */
export function PostYearGroup({ year, posts, open }: Props) {
	return (
		<Card.Root class="p-6 sm:p-8">
			<details open={open} class="post-year-group group/year">
				<summary class="flex cursor-pointer items-center justify-between gap-2">
					<h2 class="font-semibold tracking-wider text-brand">{year}</h2>
					<Icon
						name="lucide:chevron-right"
						class="size-4 shrink-0 text-fg-muted transition-transform group-open/year:rotate-90"
					/>
				</summary>

				{/* 線を引かず余白だけで区切る。記事内の行間よりはっきり広くしないと境目が読めない */}
				<ul class="mt-4 flex flex-col gap-9">
					{posts.map((post) => (
						<li>
							<PostListItem post={post} dateStyle="month-day" />
						</li>
					))}
				</ul>
			</details>
		</Card.Root>
	);
}
