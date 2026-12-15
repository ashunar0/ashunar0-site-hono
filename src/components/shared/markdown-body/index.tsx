import { raw } from "hono/html";

/**
 * Markdown から作った HTML を、本文の見た目（markdown-body.css）で出す。
 * コードのコピーボタンと X の埋め込みは、*.client.ts がブラウザで足す。
 */
export function MarkdownBody({ html }: { html: string }) {
	return <div class="markdown-body">{raw(html)}</div>;
}
