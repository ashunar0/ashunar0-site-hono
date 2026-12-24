import type { Slide } from "@/features/talks/slides";
import type { Talk } from "@/features/talks/type";
import { TalkCard } from "./talk-card";

/** 登壇は本数が少ないので、記事のように年ごとには畳まない。 */
export function TalkList({ talks }: { talks: { talk: Talk; cover: Slide | undefined }[] }) {
	return (
		<>
			<h1 class="max-w-3xl text-lg font-semibold tracking-wider text-fg"># Talks</h1>

			<ul class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{talks.map(({ talk, cover }, index) => (
					<li>
						{/* 広い画面で 1 段目に並ぶ 3 枚は、開いてすぐ見える */}
						<TalkCard talk={talk} cover={cover} eager={index < 3} />
					</li>
				))}
			</ul>
		</>
	);
}
