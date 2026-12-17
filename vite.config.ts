import { honoPage } from "@ashunar0/hono-stack-page/vite";
import { type DevServerOptions, defaultOptions } from "@hono/vite-dev-server";
import tailwindcss from "@tailwindcss/vite";
import { defaultExtensionMap } from "hono/ssg";
import { defineConfig } from "vite-plus";

/** 読み込んではいけない場所と、その理由。 */
function forbidImports(...patterns: { group: string[]; message: string }[]) {
	const rule: ["error", { patterns: typeof patterns }] = ["error", { patterns }];
	return { "no-restricted-imports": rule };
}

// 既定では .md を Vite に任せて 404 になるので、記事の Markdown（/posts/<slug>.md）をアプリに通す。
const exclude = defaultOptions.exclude.filter(
	(pattern) => !(pattern instanceof RegExp && pattern.test("/posts/a.md")),
);

/**
 * サーバーだけで使うファイル（画面など）が変わったら、ページを再読み込みする。
 * honoPage の既定（reloadOnServerChange）は、ブラウザのモジュールグラフにそのファイルがあれば Vite の HMR に任せる。
 * ところが Tailwind が監視のために、本文のクラスを拾う tsx を global.css の依存（id の無い項目）として
 * ブラウザのグラフに入れるので、CSS だけが差し替わってページが再読み込みされない。
 * id のある項目（ブラウザが実際に読み込んだもの）だけを数える。hono-stack 側が直ったら消す。
 */
const reloadOnServerChange: NonNullable<DevServerOptions["handleHotUpdate"]> = ({
	server,
	file,
	modules,
}) => {
	const inBrowser = [...(server.environments.client.moduleGraph.getModulesByFile(file) ?? [])].some(
		(mod) => mod.id,
	);
	if (modules.length === 0 || inBrowser) return;
	server.hot.send({ type: "full-reload" });
	return [];
};

// 既定の対応表に無く、.html で書き出されてしまうので足す。
const extensionMap = { ...defaultExtensionMap, "text/markdown": "md" };

export default defineConfig({
	// root のこのサイトを dev とビルドの対象にする。workers/ もワークスペースに入っていて、
	// 指定が無いと vp が対象を選ばせて止まる（build の設定を honoPage に移したため、root がアプリに見えなくなった）。
	defaultPackage: ".",
	resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
	plugins: [
		tailwindcss(),
		// ページは dev もビルドも Node の上で描く。本番は書き出した静的なファイルだけを配信する。
		// 描画に失敗した（500 の）ページがあれば、ビルドを止める。
		honoPage({
			entry: "src/index.ts",
			// CSS と JS は HTML から決まった名前（assetUrl）で読む。Cloudflare は毎回 ETag で確かめるので、
			// 名前にハッシュが無くても古いものは残らない。
			assets: ["src/styles/global.css", "src/client.ts"],
			devServer: { exclude, handleHotUpdate: reloadOnServerChange },
			ssg: { extensionMap },
		}),
	],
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
