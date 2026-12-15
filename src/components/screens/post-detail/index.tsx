import { raw } from "hono/html";
import { Badge } from "@/components/ui/badge/badge";
import { Card } from "@/components/ui/card/card";
import type { Post } from "@/features/posts/type";

type Props = {
	post: Post;
	/** 本文の HTML。 */
	body: string;
};

export function PostDetail({ post, body }: Props) {
	return (
		<>
			<h1 class="text-2xl font-bold tracking-tight text-balance">{post.title}</h1>
			<ul class="mt-5 flex flex-wrap gap-2">
				{post.tags.map((tag) => (
					<li>
						<Badge tone="accent" size="sm">
							#{tag}
						</Badge>
					</li>
				))}
			</ul>
			<Card.Root class="mt-8 max-w-3xl p-6 sm:p-8 max-sm:-mx-6 max-sm:rounded-none max-sm:border-x-0">
				<div class="post-body">{raw(body)}</div>
			</Card.Root>
		</>
	);
}
