/**
 * 2025.12.19 の形。ja-JP は 2025/12/19 と 0 詰めなしで返すので、
 * en-CA が返す 0 詰めの YYYY-MM-DD から作る。
 *
 * 日付は UTC の 0 時として持っているので、読むのも UTC。指定しないと、ビルドした地域によって前日になる。
 */
export function formatDate(date: Date): string {
	return date.toLocaleDateString("en-CA", { timeZone: "UTC" }).replaceAll("-", ".");
}
