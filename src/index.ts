import { Hono } from "hono";
import { appendTrailingSlash } from "hono/trailing-slash";
import { postImagesRoute } from "@/routes/post-images";
import { postsRoute } from "@/routes/posts";
import { renderer } from "@/routes/renderer";

const app = new Hono()
	// /posts/xxx を /posts/xxx/ に転送する。本番では Cloudflare が同じことをする
	.use(appendTrailingSlash())
	.use(renderer)
	.route("/posts", postsRoute)
	.route("/images", postImagesRoute);

export default app;
