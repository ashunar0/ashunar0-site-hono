import * as v from "valibot";
import { describe, expect, test } from "vite-plus/test";
import { postFrontmatter } from "../schema";
import { isPublished } from "./is-published";

/** 記事のファイルに書くのと同じ形から作る。 */
function post(values: { pubDate: string; draft?: boolean }) {
	return v.parse(postFrontmatter, { title: "題名", description: "説明", ...values });
}

describe("本番", () => {
	const at = (now: string) => ({ now: new Date(now), includeScheduled: false });

	test("公開日の日本時間 9 時になったら公開する", () => {
		const scheduled = post({ pubDate: "2026-12-17" });
		expect(isPublished(scheduled, at("2026-12-17T08:59:59+09:00"))).toBe(false);
		expect(isPublished(scheduled, at("2026-12-17T09:00:00+09:00"))).toBe(true);
	});

	test("公開日を過ぎていても、draft は公開しない", () => {
		const draft = post({ pubDate: "2026-12-01", draft: true });
		expect(isPublished(draft, at("2026-12-17T09:00:00+09:00"))).toBe(false);
	});
});

describe("順番待ちも見せるとき（dev）", () => {
	const options = { now: new Date("2026-12-16T09:00:00+09:00"), includeScheduled: true };

	test("公開日がまだの記事も見せる", () => {
		expect(isPublished(post({ pubDate: "2026-12-17" }), options)).toBe(true);
	});

	test("draft は見せない", () => {
		expect(isPublished(post({ pubDate: "2026-12-01", draft: true }), options)).toBe(false);
	});
});
