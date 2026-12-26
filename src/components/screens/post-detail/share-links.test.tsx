import { Hono } from "hono";
import { expect, test } from "vite-plus/test";
import type { Post } from "@/features/posts/type";
import { ShareLinks } from "./share-links";

const post: Post = {
	slug: "a",
	path: "posts/2026-12/a.md",
	title: "A & B",
	description: "説明",
	pubDate: new Date("2026-12-01"),
	tags: [],
	draft: false,
	markdown: "",
};

test("X とはてなブックマークに、末尾のスラッシュまで付いた記事の URL を渡す", async () => {
	const app = new Hono().get("/", (c) => c.html(<ShareLinks post={post} />));
	const html = await (await app.request("/")).text();
	const [x, hatena] = [...html.matchAll(/href="(.*?)"/g)].map(
		([, href]) => new URL(href!.replaceAll("&amp;", "&")),
	);

	expect(x?.searchParams.get("text")).toBe("A & B");
	expect(x?.searchParams.get("url")).toBe("https://ashunar0.dev/posts/a/");
	expect(hatena?.href).toBe("https://b.hatena.ne.jp/entry/s/ashunar0.dev/posts/a/");
});
