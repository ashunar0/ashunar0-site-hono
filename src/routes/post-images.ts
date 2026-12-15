import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { findPostImage, getPostImages } from "@/features/posts/images";

const imageNames = ssgParams(async () => {
	const images = await getPostImages();
	return images.map((image) => ({ name: image.name }));
});

export const postImagesRoute = new Hono()
	// 記事内の画像
	.get("/:name", imageNames, async (c) => {
		const name = c.req.param("name");

		const image = await findPostImage(name);
		if (!image) return c.notFound();

		return c.body(image.data, 200, { "Content-Type": "image/webp" });
	});
