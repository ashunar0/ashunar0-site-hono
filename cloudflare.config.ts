import { defineConfig } from "cf/config";

// 静的なファイルだけを配信する。entrypoint（Worker のコード）は持たない。
export default defineConfig({
	worker: {
		name: "ashunar0-site-hono",
		compatibilityDate: "2026-12-08",
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
