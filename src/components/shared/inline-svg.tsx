import { raw } from "hono/html";

/**
 * SVG ファイル（import … from "x.svg?raw"）を、飾りとして HTML に埋め込む。
 * img で読むと currentColor が効かず、文字色やテーマに合わせられない。
 */
export function InlineSvg({ svg, class: className }: { svg: string; class: string }) {
	return raw(svg.replace("<svg ", `<svg aria-hidden="true" class="${className}" `));
}
