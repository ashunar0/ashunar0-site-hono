import { copyWithFeedback } from "@/components/shared/copy-with-feedback";

/** 「Copy Markdown」ボタン。記事の .md を取りにいくので、HTML に本文を二重に持たせずに済む。 */
export function mountCopyMarkdown(): void {
	const button = document.querySelector<HTMLButtonElement>("[data-copy-markdown]");
	const label = button?.querySelector("span");
	if (!button || !label) return;

	button.addEventListener("click", () =>
		copyWithFeedback(label, { copied: "Copied", failed: "Failed" }, async () => {
			const response = await fetch(button.dataset.copyMarkdown ?? "");
			if (!response.ok) throw new Error(String(response.status));
			return response.text();
		}),
	);
}
