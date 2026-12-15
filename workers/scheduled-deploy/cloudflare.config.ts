import { bindings, defineConfig, triggers } from "cf/config";

// サイト本体とは別の Worker にする。本体は静的なファイルだけを配信し、コードを持たない。
export default defineConfig({
	worker: {
		name: "ashunar0-site-hono-scheduled-deploy",
		compatibilityDate: "2026-12-08",
		entrypoint: "./src/index.ts",
		// 外から叩く入口は要らない
		workersDev: false,
		env: { GITHUB_TOKEN: bindings.secret() },
		// 毎朝 9:05（JST）。pubDate の日付は JST の 9:00 に公開日を迎えるので、その直後に動かす
		triggers: [triggers.scheduled({ schedule: "5 0 * * *" })],
		observability: { enabled: true },
	},
});
