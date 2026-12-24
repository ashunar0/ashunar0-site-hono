/**
 * 横にはみ出した表を、キーボードでもスクロールできるようにする。
 * Safari は、スクロールできるだけの要素にはフォーカスを移さないので、tabindex を付ける。
 * 収まっている表に付けると、Tab で止まる場所が無駄に増えるので、はみ出している間だけにする。
 */
export function mountScrollableTables(): void {
	const observer = new ResizeObserver((entries) => {
		for (const { target } of entries) {
			if (target.scrollWidth > target.clientWidth) target.setAttribute("tabindex", "0");
			else target.removeAttribute("tabindex");
		}
	});
	for (const table of document.querySelectorAll(".markdown-body table")) observer.observe(table);
}
