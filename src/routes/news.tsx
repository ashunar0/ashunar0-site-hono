import { Hono } from "hono";
import { NewsClosed } from "@/components/screens/news-closed";

export const newsRoute = new Hono()
	// 閉鎖のお知らせ。以前の日付ごとの URL は、public/_redirects でここに転送する
	.get("/", (c) =>
		c.render(<NewsClosed />, {
			title: "News | ashunar0",
			description: "ニュースは一旦閉鎖しました",
		}),
	);
