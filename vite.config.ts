import devServer, { defaultOptions } from "@hono/vite-dev-server";
import ssg from "@hono/vite-ssg";
import tailwindcss from "@tailwindcss/vite";
import { defaultExtensionMap, defaultPlugin, type SSGPlugin } from "hono/ssg";
import { defineConfig } from "vite-plus";

// ページは dev もビルドも Node の上で描く。本番は書き出した静的なファイルだけを配信する。
const entry = "src/index.ts";

/** 読み込んではいけない場所と、その理由。 */
function forbidImports(...patterns: { group: string[]; message: string }[]) {
	const rule: ["error", { patterns: typeof patterns }] = ["error", { patterns }];
	return { "no-restricted-imports": rule };
}

// 既定では .md を Vite に任せて 404 になるので、記事の Markdown（/posts/<slug>.md）をアプリに通す。
const exclude = defaultOptions.exclude.filter(
	(pattern) => !(pattern instanceof RegExp && pattern.test("/posts/a.md")),
);

// 既定の対応表に無く、.html で書き出されてしまうので足す。
const extensionMap = { ...defaultExtensionMap, "text/markdown": "md" };

/**
 * 描画に失敗したページがあれば、ビルドを止める。
 * 既定では 200 以外のページが書き出されないだけで、ビルドは成功し、ページが欠けたまま公開される。
 */
const failOnError: SSGPlugin = {
	afterResponseHook: (res) => {
		if (res.status >= 500) throw new Error("描画に失敗したページがある（原因は上のエラー）");
		return res;
	},
};

export default defineConfig({
	resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
	plugins: [
		tailwindcss(),
		devServer({ entry, exclude }),
		ssg({ entry, extensionMap, plugins: [failOnError, defaultPlugin()] }),
	],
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
		// 依存の向き（DAA）。UI はドメインを読んでよいが、逆は読まない。
		overrides: [
			{
				files: ["src/features/**"],
				rules: forbidImports(
					{
						group: ["**/components/**", "**/routes/**"],
						message: "ドメイン（features）は UI とルートを読み込まない",
					},
					{
						group: ["@/features/**", "../*/**"],
						message: "ドメイン同士は読み込まない。両方が要るものは routes で組み合わせて渡す",
					},
				),
			},
			{
				files: ["src/infrastructure/**"],
				rules: forbidImports({
					group: ["**/features/**", "**/components/**", "**/routes/**", "@/config"],
					message:
						"infrastructure は別のアプリでも使える手段だけを置く。このサイトの事情は引数で受け取る",
				}),
			},
			{
				files: ["src/components/ui/**", "src/components/shared/**"],
				rules: forbidImports({
					group: ["**/features/**", "**/screens/**", "**/routes/**"],
					message: "汎用の部品はドメインと画面を知らない。必要なものは props で受け取る",
				}),
			},
			{
				files: ["src/components/screens/**"],
				rules: forbidImports(
					{
						group: ["**/screens/**", "../**"],
						message: "画面同士は読み込まない。2 つの画面で使うものは components/widgets に移す",
					},
					{ group: ["**/routes/**"], message: "画面はルートを読み込まない" },
				),
			},
		],
	},
});
