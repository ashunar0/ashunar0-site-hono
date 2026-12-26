import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, expect, test, vi } from "vite-plus/test";

let contentDir: string;
let feedsRoute: typeof import("./feeds").feedsRoute;

async function write(path: string, frontmatter: Record<string, string>) {
	const file = join(contentDir, path);
	await mkdir(join(file, ".."), { recursive: true });
	const lines = Object.entries(frontmatter).map(([key, value]) => `${key}: ${value}`);
	await writeFile(file, `---\n${lines.join("\n")}\n---\n\n本文\n`);
}

/** 本番のビルドと同じ条件（順番待ちの記事を見せない）で、指定した時刻の中身を返す。 */
async function fetchAt(now: string, path: string) {
	vi.setSystemTime(new Date(now));
	const res = await feedsRoute.request(path);
	expect(res.status).toBe(200);
	return res.text();
}

function urlsIn(xml: string, tag: string): string[] {
	return [...xml.matchAll(new RegExp(`<${tag}>(.*?)</${tag}>`, "g"))].map(([, url]) => url ?? "");
}

beforeAll(async () => {
	contentDir = await mkdtemp(join(tmpdir(), "feeds-test-"));
	const description = "説明";
	await write("posts/2026-12/old.md", { title: "A & B <C>", description, pubDate: "2026-12-01" });
	await write("posts/2026-12/today.md", { title: "今日", description, pubDate: "2026-12-26" });
	await write("posts/2026-12/scheduled-27.md", {
		title: "27 日の予約",
		description,
		pubDate: "2026-12-27",
	});
	await write("posts/2026-12/scheduled-28.md", {
		title: "28 日の予約",
		description,
		pubDate: "2026-12-28",
	});
	await write("posts/2026-12/scheduled-29.md", {
		title: "29 日の予約",
		description,
		pubDate: "2026-12-29",
	});
	await write("posts/2026-12/draft.md", {
		title: "下書き",
		description,
		pubDate: "2026-12-01",
		draft: "true",
	});
	await write("talks/2026-12-09-done/index.md", { title: "登壇", description, event: "会" });
	await write("talks/2026-12-10-draft/index.md", {
		title: "登壇の下書き",
		description,
		event: "会",
		draft: "true",
	});

	vi.stubEnv("CONTENT_DIR", contentDir);
	vi.stubEnv("DEV", false);
	vi.useFakeTimers({ toFake: ["Date"] });
	// CONTENT_DIR は読み込んだ時点で決まるので、差し替えてから読む
	({ feedsRoute } = await import("./feeds"));
});

afterAll(async () => {
	vi.useRealTimers();
	vi.unstubAllEnvs();
	await rm(contentDir, { recursive: true });
});

const post = (slug: string) => `https://ashunar0.dev/posts/${slug}/`;

test("sitemap に、公開日がまだの記事、下書き、閉鎖したニュースを載せない", async () => {
	const xml = await fetchAt("2026-12-26T21:00:00+09:00", "/sitemap.xml");
	expect(urlsIn(xml, "loc")).toEqual([
		"https://ashunar0.dev/",
		"https://ashunar0.dev/posts/",
		"https://ashunar0.dev/talks/",
		post("today"),
		post("old"),
		"https://ashunar0.dev/talks/2026-12-09-done/",
	]);
});

test("RSS に、公開日がまだの記事と下書きを載せない", async () => {
	const xml = await fetchAt("2026-12-26T21:00:00+09:00", "/rss.xml");
	expect(urlsIn(xml, "guid")).toEqual([post("today"), post("old")]);
	expect(xml).not.toContain("下書き");
});

test("公開日の日本時間 9 時を過ぎたら載せる", async () => {
	for (const path of ["/sitemap.xml", "/rss.xml"]) {
		expect(await fetchAt("2026-12-27T08:59:59+09:00", path)).not.toContain("scheduled-");
		const xml = await fetchAt("2026-12-27T09:00:00+09:00", path);
		expect(xml).toContain(post("scheduled-27"));
		expect(xml).not.toContain("scheduled-28");
	}
});

test("題名の記号をエスケープする", async () => {
	const xml = await fetchAt("2026-12-26T21:00:00+09:00", "/rss.xml");
	expect(xml).toContain("<title>A &amp; B &lt;C&gt;</title>");
});
