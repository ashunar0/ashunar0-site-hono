import { Hono } from "hono";
import { appendTrailingSlash } from "hono/trailing-slash";
import { feedsRoute } from "@/routes/feeds";
import { homeRoute } from "@/routes/home";
import { newsRoute } from "@/routes/news";
import { renderNotFound } from "@/routes/not-found";
import { ogRoute } from "@/routes/og";
import { postImagesRoute } from "@/routes/post-images";
import { postsRoute } from "@/routes/posts";
import { renderer } from "@/routes/renderer";
import { searchRoute } from "@/routes/search";
import { talksRoute } from "@/routes/talks";

const app = new Hono()
	// /posts/xxx を /posts/xxx/ に転送する。本番では Cloudflare が同じことをする
	.use(appendTrailingSlash())
	.use(renderer)
	.route("/", homeRoute)
	// 末尾のスラッシュまで書く。"/posts" で載せると、一覧が posts.html に書き出されて URL が変わる
	.route("/posts/", postsRoute)
	.route("/images", postImagesRoute)
	.route("/talks/", talksRoute)
	.route("/news/", newsRoute)
	.route("/og", ogRoute)
	.route("/", searchRoute)
	.route("/", feedsRoute)
	// 404.html に書き出すためのページ。dev で見つからなかったときは notFound が同じものを返す
	.get("/404", renderNotFound)
	.notFound((c) => {
		c.status(404);
		return renderNotFound(c);
	});

export default app;
