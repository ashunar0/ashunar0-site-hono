import { raw } from "hono/html";
import logo from "../../assets/logo.svg?raw";

/** 塗りは currentColor なので、テーマごとに画像を用意せず文字色を継ぐ。 */
export function Logo({ class: className }: { class: string }) {
	return raw(logo.replace("<svg ", `<svg aria-hidden="true" class="${className}" `));
}
