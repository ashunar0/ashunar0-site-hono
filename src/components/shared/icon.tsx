import lucide from "@iconify-json/lucide/icons.json";
import simpleIcons from "@iconify-json/simple-icons/icons.json";
import { raw } from "hono/html";

/*
 * アイコン。形は Iconify のデータから取り、SVG を自分では書かない。
 * ビルド時に HTML へ埋め込まれるので、ブラウザにデータは送られない。
 *
 * UI のアイコンは lucide、ブランドのロゴは lucide が持たないので simple-icons から取る。
 */
const sets = { lucide, "simple-icons": simpleIcons };

type IconName =
	| `lucide:${keyof typeof lucide.icons}`
	| `simple-icons:${keyof typeof simpleIcons.icons}`;

/** 飾りとして置く。意味を伝えたいときは、置く側のボタンやリンクに aria-label を付ける。 */
export function Icon({ name, class: className }: { name: IconName; class?: string }) {
	const [prefix, key] = name.split(":") as [keyof typeof sets, string];
	const { icons, width, height } = sets[prefix];
	const { body } = (icons as Record<string, { body: string }>)[key]!;
	return (
		<svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" class={className}>
			{raw(body)}
		</svg>
	);
}
