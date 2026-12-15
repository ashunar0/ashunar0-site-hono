import type { Context } from "hono";
import { NotFound } from "@/components/screens/not-found";

/** 見つからなかったときのページ。本番では、書き出した 404.html を Cloudflare が 404 で返す。 */
export function renderNotFound(c: Context) {
	return c.render(<NotFound />, {
		title: "404 | ashunar0",
		description: "ページが見つかりませんでした",
	});
}
