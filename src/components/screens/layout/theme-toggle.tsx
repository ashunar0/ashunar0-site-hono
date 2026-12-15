import { raw } from "hono/html";
import { Icon } from "@/components/shared/icon";

/*
 * body が描画される前にテーマを確定させないと、暗い設定の人に白い画面が一瞬映る。
 * そのため head に直接置き、別ファイルにもしない。
 */
export function ThemeInitScript() {
	return (
		<script>
			{raw(`(() => {
	const stored = localStorage.getItem("theme");
	const dark = stored ? stored === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
	const root = document.documentElement;
	root.dataset.theme = dark ? "dark" : "light";
	// スクロールバーやフォーム部品など、ブラウザが描く部分も揃える
	root.style.colorScheme = root.dataset.theme;
})();`)}
		</script>
	);
}

/** 押したときの動きは theme-toggle.client.ts にある。 */
export function ThemeToggle() {
	return (
		<button
			type="button"
			data-theme-toggle
			aria-label="テーマを切り替える"
			class="cursor-pointer text-fg-muted transition-colors hover:text-fg"
		>
			{/* いま適用されている側を出す。data-theme だけで切り替わるので JS で差し替えない */}
			<Icon name="lucide:sun" class="size-5 dark:hidden" />
			<Icon name="lucide:moon" class="hidden size-5 dark:block" />
		</button>
	);
}
