/** クリップボードに入れて、結果を 1.5 秒だけ label の文字で伝える。 */
export async function copyWithFeedback(
	label: HTMLElement,
	messages: { copied: string; failed: string },
	getText: () => string | Promise<string>,
): Promise<void> {
	// 結果を出しているあいだに押されても、元の文字を見失わないようにする
	label.dataset.label ??= label.textContent ?? "";
	try {
		await navigator.clipboard.writeText(await getText());
		label.textContent = messages.copied;
	} catch {
		label.textContent = messages.failed;
	}
	setTimeout(() => {
		label.textContent = label.dataset.label ?? "";
	}, 1500);
}
