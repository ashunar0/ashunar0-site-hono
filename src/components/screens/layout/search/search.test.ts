import { describe, expect, test } from "vite-plus/test";
import type { Segment } from "@/infrastructure/text-match";
import type { SearchEntry } from "./entry";
import { createSearch } from "./search";

function entry(values: Partial<SearchEntry>): SearchEntry {
	return {
		kind: "post",
		url: "/posts/a/",
		title: "",
		description: "",
		keywords: [],
		body: "",
		...values,
	};
}

/** 当たった部分を [ ] で囲んだ 1 つの文字列にする。 */
function marked(segments: Segment[]): string {
	return segments.map(({ text, hit }) => (hit ? `[${text}]` : text)).join("");
}

function titlesOf(entries: SearchEntry[], query: string): string[] {
	return createSearch(entries)(query).map((result) => result.entry.title);
}

describe("当たるもの", () => {
	test("語が無ければ、すべてを元の順番で返す", () => {
		const entries = [entry({ title: "B" }), entry({ title: "A" })];
		expect(titlesOf(entries, "")).toEqual(["B", "A"]);
		expect(titlesOf(entries, " 　")).toEqual(["B", "A"]);
	});

	test("題名、説明、タグ、本文のどこにあっても当たる", () => {
		const entries = [
			entry({ title: "題名の hono" }),
			entry({ title: "説明", description: "hono の話" }),
			entry({ title: "タグ", keywords: ["hono"] }),
			entry({ title: "本文", body: "hono を使う" }),
			entry({ title: "無関係" }),
		];
		expect(titlesOf(entries, "hono")).toEqual(["題名の hono", "説明", "タグ", "本文"]);
	});

	test("空白で区切った語を、すべて含むものだけが当たる", () => {
		const entries = [
			entry({ title: "Hono と React" }),
			entry({ title: "Hono だけ" }),
			entry({ title: "Hono の話", body: "React と比べる" }),
		];
		expect(titlesOf(entries, "hono　react")).toEqual(["Hono と React", "Hono の話"]);
	});

	test("大文字と小文字、全角と半角を区別しない", () => {
		const entries = [entry({ title: "Ｈｏｎｏ　入門" })];
		expect(titlesOf(entries, "hono")).toEqual(["Ｈｏｎｏ　入門"]);
		expect(titlesOf(entries, "ＨＯＮＯ")).toEqual(["Ｈｏｎｏ　入門"]);
	});

	test("日本語は、単語の途中まででも当たる", () => {
		expect(titlesOf([entry({ title: "環境構築の手順" })], "環境構")).toEqual(["環境構築の手順"]);
	});
});

describe("並び順", () => {
	test("題名、説明とタグ、本文の順に並べ、同じ組の中では元の順番を保つ", () => {
		const entries = [
			entry({ title: "本文 1", body: "hono" }),
			entry({ title: "説明 1", description: "hono" }),
			entry({ title: "hono 1" }),
			entry({ title: "本文 2", body: "hono" }),
			entry({ title: "タグ 2", keywords: ["hono"] }),
			entry({ title: "hono 2" }),
		];
		expect(titlesOf(entries, "hono")).toEqual([
			"hono 1",
			"hono 2",
			"説明 1",
			"タグ 2",
			"本文 1",
			"本文 2",
		]);
	});

	test("題名に無い語が 1 つでもあれば、題名の組には入れない", () => {
		const entries = [
			entry({ title: "hono", description: "react" }),
			entry({ title: "hono と react" }),
		];
		expect(titlesOf(entries, "hono react")).toEqual(["hono と react", "hono"]);
	});
});

describe("当たった部分の印", () => {
	function markedTitle(title: string, query: string): string {
		return marked(createSearch([entry({ title })])(query)[0].title);
	}

	test("元の文字のまま、当たった部分をすべて示す", () => {
		expect(markedTitle("Ｈｏｎｏ と HONO の話", "hono")).toBe("[Ｈｏｎｏ] と [HONO] の話");
	});

	test("語が重なるときは、長い方を当てる", () => {
		expect(markedTitle("TypeScript と Type", "type typescript")).toBe("[TypeScript] と [Type]");
	});
});

describe("要約", () => {
	function summaryOf(values: Partial<SearchEntry>, query: string): string {
		return marked(createSearch([entry(values)])(query)[0].summary);
	}

	test("本文を見なくても当たるときは、説明文を出す", () => {
		expect(summaryOf({ title: "hono", description: "説明文", body: "hono の本文" }, "hono")).toBe(
			"説明文",
		);
	});

	test("本文にしか無い語があるときは、その前後を抜粋する", () => {
		const body = `${"あ".repeat(50)}hono${"い".repeat(200)}`;
		expect(summaryOf({ description: "説明文", body }, "hono")).toBe(
			`…${"あ".repeat(12)}[hono]${"い".repeat(104)}`,
		);
	});

	test("本文の先頭近くで当たったときは、省略の印を付けない", () => {
		expect(summaryOf({ body: "これは hono の話" }, "hono")).toBe("これは [hono] の話");
	});
});
