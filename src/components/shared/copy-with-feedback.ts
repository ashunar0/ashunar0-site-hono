/** クリップボードに入れて、結果を 1.5 秒だけ label の文字で伝える。 */
export async function copyWithFeedback(
	label: HTMLElement,
	messages: { copied: string; failed: string },
	getText: () => string | Promise<string>,
): Promise<void> {
	// 結果を出しているあいだに押されても、元の文字を見失わないようにする
	label.dataset.label ??= label.textContent ?? "";
	try {
		await writeClipboard(getText());
		label.textContent = messages.copied;
	} catch {
		label.textContent = messages.failed;
	}
	setTimeout(() => {
		label.textContent = label.dataset.label ?? "";
	}, 1500);
}

/*
 * Safari は、タップから時間が空いた書き込みを断る。fetch を待ってから writeText を呼ぶと失敗するので、
 * 文字列がまだ無いときは、中身の Promise ごと ClipboardItem に渡し、書き込みはタップの中で始める。
 */
function writeClipboard(text: string | Promise<string>): Promise<void> {
	if (typeof text === "string") return navigator.clipboard.writeText(text);
	if (typeof ClipboardItem === "undefined")
		return text.then((t) => navigator.clipboard.writeText(t));

	const blob = text.then((t) => new Blob([t], { type: "text/plain" }));
	return navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
}
