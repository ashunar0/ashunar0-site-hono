import { html as xml } from "hono/html";

/*
 * 検索エンジンと RSS リーダーに渡す XML。URL はどれも絶対 URL で受け取る。
 * hono/html の html は & < > " ' をエスケープする。XML でも同じ書き方なので、そのまま使う。
 * JSX で書かないのは、<link> が HTML の空要素として扱われ、中の URL が消えるため。
 */

export type SitemapPage = { url: string; lastModified?: Date };

export async function renderSitemap(pages: SitemapPage[]): Promise<string> {
	const body = await xml`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(
	({ url, lastModified }) =>
		xml`<url><loc>${url}</loc>${lastModified && xml`<lastmod>${lastModified.toISOString()}</lastmod>`}</url>
`,
)}</urlset>
`;
	return body.toString();
}

export type RssChannel = {
	title: string;
	description: string;
	/** サイトのトップの URL。 */
	url: string;
	/** この RSS 自身の URL。 */
	feedUrl: string;
	items: { title: string; description: string; url: string; publishedAt: Date }[];
};

export async function renderRss(channel: RssChannel): Promise<string> {
	const body = await xml`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${channel.title}</title>
<link>${channel.url}</link>
<description>${channel.description}</description>
<language>ja</language>
<atom:link href="${channel.feedUrl}" rel="self" type="application/rss+xml" />
${channel.items.map(
	(item) => xml`<item>
<title>${item.title}</title>
<link>${item.url}</link>
<guid>${item.url}</guid>
<description>${item.description}</description>
<pubDate>${item.publishedAt.toUTCString()}</pubDate>
</item>
`,
)}</channel>
</rss>
`;
	return body.toString();
}
