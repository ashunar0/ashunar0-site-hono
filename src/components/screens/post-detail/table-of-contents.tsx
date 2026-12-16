import type { PostBody } from "@/features/posts/type";

/** いま読んでいる見出しの項目には、table-of-contents.client.ts が aria-current を付ける。 */
export function TableOfContents({ headings }: { headings: PostBody["headings"] }) {
	// h4 以下は細かすぎるので拾わない
	const items = headings.filter(({ depth }) => depth === 2 || depth === 3);
	if (items.length === 0) return null;

	return (
		<nav
			aria-labelledby="toc-label"
			class="scrollbar-soft max-h-[calc(100vh-12rem)] overflow-y-auto"
			data-toc
		>
			<p id="toc-label" class="text-xs font-semibold tracking-wider text-fg-muted uppercase">
				On This Page
			</p>

			{/* 項目ごとに線を引くと切れ目が出るので、リスト全体に 1 本通す */}
			<ul class="mt-3 flex flex-col border-l border-border-muted text-sm">
				{items.map(({ slug, text, depth }) => (
					<li>
						{/* 縦線に自前の線を重ねておき、強調は色だけを替える。文字の位置がずれない */}
						<a
							href={`#${slug}`}
							data-toc-link={slug}
							class={`-ml-0.5 block border-l-3 border-transparent py-1.5 text-fg-muted transition-colors hover:text-fg aria-[current]:border-brand aria-[current]:font-bold aria-[current]:text-fg ${depth === 3 ? "pl-6" : "pl-3"}`}
						>
							{text}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
