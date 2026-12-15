import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { TalkDetail } from "@/components/screens/talk-detail";
import { TalkList } from "@/components/screens/talk-list";
import { renderTalkBody } from "@/features/talks/body";
import { findPublishedTalk, getPublishedTalks } from "@/features/talks/queries";
import { findCover, getSlides, getTalkImages } from "@/features/talks/slides";
import { previewLink } from "./link-preview";

const talkPages = ssgParams(async () => {
	const talks = await getPublishedTalks();
	return talks.map((talk) => ({ slug: talk.slug }));
});

const talkImages = ssgParams(async () => {
	const talks = await getPublishedTalks();
	const images = await Promise.all(
		talks.map(async ({ slug }) =>
			(await getTalkImages(slug)).map((image) => ({ slug, image: image.name })),
		),
	);
	return images.flat();
});

export const talksRoute = new Hono()
	// 一覧
	.get("/", async (c) => {
		const talks = await Promise.all(
			(await getPublishedTalks()).map(async (talk) => ({
				talk,
				cover: await findCover(talk.slug),
			})),
		);

		return c.render(<TalkList talks={talks} />, {
			title: "Talks | ashunar0",
			description: "登壇資料の一覧",
		});
	})
	// 登壇
	.get("/:slug/", talkPages, async (c) => {
		const slug = c.req.param("slug");

		const talk = await findPublishedTalk(slug);
		if (!talk) return c.notFound();
		const body = await renderTalkBody(talk, previewLink);
		const slides = await getSlides(slug);

		return c.render(<TalkDetail talk={talk} body={body} slides={slides} />, {
			title: `${talk.title} | ashunar0`,
			description: talk.description,
		});
	})
	// スライドの画像
	.get("/:slug/:image", talkImages, async (c) => {
		const { slug, image: name } = c.req.param();

		const talk = await findPublishedTalk(slug);
		if (!talk) return c.notFound();
		const images = await getTalkImages(slug);
		const image = images.find((candidate) => candidate.name === name);
		if (!image) return c.notFound();

		return c.body(image.data, 200, { "Content-Type": "image/webp" });
	});
