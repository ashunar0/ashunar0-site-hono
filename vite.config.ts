import devServer from "@hono/vite-dev-server";
import ssg from "@hono/vite-ssg";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite-plus";

// ページは dev もビルドも Node の上で描く。本番は書き出した静的なファイルだけを配信する。
const entry = "src/index.ts";

export default defineConfig({
	resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
	plugins: [tailwindcss(), devServer({ entry }), ssg({ entry })],
	build: {
		rollupOptions: {
			input: ["src/styles/global.css", "src/client.ts"],
			output: {
				// CSS と JS は HTML から決まった名前で読む。Cloudflare は毎回 ETag で確かめるので、
				// 名前にハッシュが無くても古いものは残らない。
				entryFileNames: "assets/[name].js",
				assetFileNames: ({ names }) =>
					names.includes("global.css") ? "assets/global.css" : "assets/[name]-[hash][extname]",
			},
		},
	},
	// hisui の写しは整形しない。元のファイルと差分が取れなくなるため。
	fmt: { useTabs: true, ignorePatterns: ["src/styles/hisui/**", "src/components/ui/**/*.css"] },
	lint: {
		options: { typeAware: true, typeCheck: true },
	},
});
