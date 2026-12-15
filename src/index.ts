import { Hono } from "hono";
import { appendTrailingSlash } from "hono/trailing-slash";
import { homeRoute } from "@/routes/home";
import { postImagesRoute } from "@/routes/post-images";
import { postsRoute } from "@/routes/posts";
import { renderer } from "@/routes/renderer";
import { talksRoute } from "@/routes/talks";

const app = new Hono()
	// /posts/xxx を /posts/xxx/ に転送する。本番では Cloudflare が同じことをする
	.use(appendTrailingSlash())
	.use(renderer)
	.route("/", homeRoute)
	// 末尾のスラッシュまで書く。"/posts" で載せると、一覧が posts.html に書き出されて URL が変わる
	.route("/posts/", postsRoute)
	.route("/images", postImagesRoute)
	.route("/talks/", talksRoute);

export default app;
