import { BackLink } from "@/components/shared/back-link";
import { MarkdownBody } from "@/components/shared/markdown-body";
import { Card } from "@/components/ui/card/card";
import type { Slide } from "@/features/talks/slides";
import type { Talk } from "@/features/talks/type";
import { SlideViewer } from "./slide-viewer";
import { TalkHeader } from "./talk-header";

type Props = {
	talk: Talk;
	/** 本文の HTML。本文は書かなくてもよい。 */
	body: string | undefined;
	slides: Slide[];
};

export function TalkDetail({ talk, body, slides }: Props) {
	return (
		<article>
			{slides.length > 0 && (
				<div class="-mt-8 mb-8">
					<SlideViewer slides={slides} />
				</div>
			)}

			<TalkHeader talk={talk} />

			{body && (
				<Card.Root class="mt-6 p-6 sm:p-8">
					<MarkdownBody html={body} />
				</Card.Root>
			)}

			<div class="mt-10">
				<BackLink href="/talks/" label="Talks" />
			</div>
		</article>
	);
}
