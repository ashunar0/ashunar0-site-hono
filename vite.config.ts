import devServer from "@hono/vite-dev-server";
import ssg from "@hono/vite-ssg";
import { defineConfig } from "vite-plus";

// ページは dev もビルドも Node の上で描く。本番は書き出した静的なファイルだけを配信する。
const entry = "src/index.tsx";

export default defineConfig({
	plugins: [devServer({ entry }), ssg({ entry })],
	fmt: { useTabs: true },
	lint: {
		options: { typeAware: true, typeCheck: true },
	},
});
