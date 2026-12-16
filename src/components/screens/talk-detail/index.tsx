import { BackLink } from "@/components/shared/back-link";
import { MarkdownBody } from "@/components/shared/markdown-body";
import { Card } from "@/components/ui/card/card";
import type { Slide } from "@/features/talks/slides";
import type { Talk } from "@/features/talks/type";
import { SlideList } from "./slide-list";
import { TalkHeader } from "./talk-header";

type Props = {
	talk: Talk;
	/** 本文の HTML。本文は書かなくてもよい。 */
	body: string | undefined;
	slides: Slide[];
};

export function TalkDetail({ talk, body, slides }: Props) {
	return (
		<>
			<BackLink href="/talks/" label="Talks" />

			<article class="max-w-3xl">
				<TalkHeader talk={talk} />

				{/* 先に画像が並ぶと何の話か分からないので、本文をスライドの前に置く */}
				{body && (
					<Card.Root class="mt-6 p-6 sm:p-8">
						<MarkdownBody html={body} />
					</Card.Root>
				)}

				{slides.length > 0 && <SlideList slides={slides} />}
			</article>
		</>
	);
}
