export function mountThemeToggle(): void {
	document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
		const root = document.documentElement;
		const theme = root.dataset.theme === "dark" ? "light" : "dark";
		root.dataset.theme = theme;
		root.style.colorScheme = theme;

		// 明示的に選んだらそれを覚える。以降はシステム設定より優先される
		localStorage.setItem("theme", theme);
	});
}
