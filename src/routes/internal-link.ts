import { SITE_URL } from "@/config";
import { findPost } from "@/features/posts/queries";
import { findTalk } from "@/features/talks/queries";
import { faviconOf, type LinkPreview } from "@/infrastructure/link-preview";

const { host } = new URL(SITE_URL);

/*
 * 自サイトへのリンクは HTTP で取りにいかず、手元のファイルからカードを組み立てる。
 * 本番を取りにいくと、まだ公開していない記事がカードにならず、直した題名も次のデプロイまで古い。
 *
 * 記事と登壇の両方を見るので、どちらのドメインにも置かず、URL を知っているルート側で組み合わせる。
 */
export async function previewInternalLink(url: string): Promise<LinkPreview | undefined> {
	const target = new URL(url);
	if (target.host !== host) return;

	const [, section, slug] = target.pathname.match(/^\/(posts|talks)\/([^/]+)\/?$/) ?? [];
	if (!section || !slug) return;

	if (section === "posts") {
		const post = await findPost(slug);
		return (
			post && {
				url,
				title: post.title,
				description: post.description,
				image: `${SITE_URL}/og/${slug}.png`,
				host,
				favicon: faviconOf(host),
			}
		);
	}

	const talk = await findTalk(slug);
	return (
		talk && {
			url,
			title: talk.title,
			description: talk.description,
			host,
			favicon: faviconOf(host),
		}
	);
}
