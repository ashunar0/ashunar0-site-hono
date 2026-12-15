import { copyWithFeedback } from "@/components/shared/copy-with-feedback";

/** コードブロックの右上にコピーボタンを足す。 */
export function mountCopyCode(): void {
	for (const pre of document.querySelectorAll<HTMLPreElement>(".markdown-body pre")) {
		// pre 自身を基準に置くと、横スクロールでボタンも流れるので、包んだ箱を基準にする
		const wrapper = document.createElement("div");
		wrapper.className = "code-block";
		pre.replaceWith(wrapper);
		wrapper.append(pre);

		const button = document.createElement("button");
		button.type = "button";
		button.textContent = "copy";
		wrapper.append(button);

		button.addEventListener("click", () =>
			copyWithFeedback(button, { copied: "copied", failed: "failed" }, () => pre.textContent ?? ""),
		);
	}
}
