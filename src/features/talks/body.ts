import type { LinkPreview } from "@/infrastructure/link-preview";
import { renderMarkdown } from "@/infrastructure/markdown";
import type { Talk } from "./type";

/** 登壇の本文を HTML にする。本文が無ければ undefined。 */
export async function renderTalkBody(
	talk: Talk,
	previewLink: (url: string) => Promise<LinkPreview | undefined>,
): Promise<string | undefined> {
	if (!talk.markdown) return;

	const { html } = await renderMarkdown(talk.markdown, {
		previewLink,
		resolveImage: (src) => {
			throw new Error(
				`登壇の本文には画像を置けない。PNG はスライドとして並ぶ: ${talk.slug} ${src}`,
			);
		},
	});
	return html;
}
