import { raw } from "hono/html";
import { Icon } from "@/components/shared/icon";
import { Card } from "@/components/ui/card/card";
import type { Post, PostBody } from "@/features/posts/type";
import { PostHeader } from "./post-header";
import { RelatedPosts } from "./related-posts";
import { ShareLinks } from "./share-links";
import { TableOfContents } from "./table-of-contents";

type Props = {
	post: Post;
	body: PostBody;
	relatedPosts: Post[];
};

/*
 * 本文カードは目次と並ぶので、max-w-3xl まで伸びきらない。
 * 記事のヘッダーと関連記事にも同じ grid を被せて、右端を本文カードと揃える。
 */
const contentGrid = "lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10";

export function PostDetail({ post, body, relatedPosts }: Props) {
	return (
		<>
			{/* 検索や SNS から直接来る人もいるので、履歴を戻るのではなく一覧へのリンクにする */}
			<a
				href="/posts"
				class="group/back mb-4 inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
			>
				<Icon
					name="lucide:arrow-left"
					class="size-4 transition-transform group-hover/back:-translate-x-0.5"
				/>
				Posts
			</a>

			<article>
				<div class={contentGrid}>
					<PostHeader post={post} />
				</div>

				{/* items-start にすると目次の列が縮み、sticky が動く余地を失うので、既定の stretch のまま */}
				<div class={`mt-8 ${contentGrid}`}>
					{/* 狭い画面では画面幅まで広げ、上下の線と背景だけで区切る。本文の左端はヘッダーと揃う */}
					<Card.Root class="max-w-3xl p-6 sm:p-8 max-sm:-mx-6 max-sm:rounded-none max-sm:border-x-0">
						<div class="post-body">{raw(body.html)}</div>
					</Card.Root>

					{/* sticky はこの箱が持つ。目次だけに付けると、下の共有が流れていく */}
					<div class="hidden lg:block">
						<div class="sticky top-8 flex flex-col gap-6">
							<TableOfContents headings={body.headings} />
							<ShareLinks post={post} />
						</div>
					</div>
				</div>
			</article>

			<div class={contentGrid}>
				<RelatedPosts posts={relatedPosts} />
			</div>

			{/* 狭い画面には目次の列が無いので、共有を右下に浮かせる。末尾に置くと読了前の人が通らない */}
			<ShareLinks post={post} variant="float" class="fixed right-4 bottom-4 z-40 lg:hidden" />
			{/* 最後まで送ったときに、浮かせた共有が footer に重ならないよう文書を伸ばす */}
			<style>{raw("@media (width < 64rem) { body { padding-bottom: 4.25rem; } }")}</style>
		</>
	);
}
