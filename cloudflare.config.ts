import { defineConfig } from "cf/config";

// 静的なファイルだけを配信する。entrypoint（Worker のコード）は持たない。
export default defineConfig({
	worker: {
		name: "ashunar0-site-hono",
		compatibilityDate: "2026-12-08",
		assets: {
			notFoundHandling: "404-page",
		},
		// DNS レコードは Cloudflare が作る。www が無いと、www 付きで来た人がエラーになる
		domains: ["ashunar0.dev", "www.ashunar0.dev"],
	},
});
