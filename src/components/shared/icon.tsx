import lucide from "@iconify-json/lucide/icons.json";
import logos from "@iconify-json/logos/icons.json";
import simpleIcons from "@iconify-json/simple-icons/icons.json";
import { raw } from "hono/html";

/*
 * アイコン。形は Iconify のデータから取り、SVG を自分では書かない。
 * ビルド時に HTML へ埋め込まれるので、ブラウザにデータは送られない。
 *
 * UI のアイコンは lucide、単色のブランドロゴは simple-icons、公式の配色の技術ロゴは logos から取る。
 */
const sets = { lucide, logos, "simple-icons": simpleIcons };

type IconData = { body: string; width?: number; height?: number };

type IconName =
	| `lucide:${keyof typeof lucide.icons}`
	| `logos:${keyof typeof logos.icons}`
	| `simple-icons:${keyof typeof simpleIcons.icons}`;

/** 飾りとして置く。意味を伝えたいときは、置く側のボタンやリンクに aria-label を付ける。 */
export function Icon({ name, class: className }: { name: IconName; class?: string }) {
	const [prefix, key] = name.split(":") as [keyof typeof sets, string];
	const set = sets[prefix];
	const icon = (set.icons as Record<string, IconData>)[key]!;
	// 大きさは、アイコンごとの指定が無ければセット共通の値を使う
	const { body, width = set.width, height = set.height } = icon;
	return (
		<svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" class={className}>
			{raw(body)}
		</svg>
	);
}
