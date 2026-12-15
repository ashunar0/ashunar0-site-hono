import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

/** SNS のカードに使われる画像の大きさ。 */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

/** satori に渡す見た目。JSX は、ファイルの先頭に @jsxImportSource satori/jsx を付けて書く。 */
type OgElement = Parameters<typeof satori>[0];

const { resolve } = createRequire(import.meta.url);

/*
 * satori は woff2 を読めないので woff を使う。
 *
 * Noto Sans JP は細かく分割して配られているので、日本語の 1 枚とラテン文字の 1 枚を渡す。
 * 同じ名前で登録すると satori は先頭の 1 枚しか見ず、無い字が豆腐（□）になるため、名前を分けて
 * font-family に両方並べる。
 */
const loadFonts = () =>
	Promise.all(
		(["japanese", "latin"] as const).flatMap((subset) =>
			([400, 700] as const).map(async (weight) => ({
				name: subset,
				data: await readFile(
					resolve(`@fontsource/noto-sans-jp/files/noto-sans-jp-${subset}-${weight}-normal.woff`),
				),
				weight,
				style: "normal" as const,
			})),
		),
	);

const fonts = loadFonts();

export const OG_FONT_FAMILY = "japanese, latin";

/** 見た目を PNG にする。satori が SVG に、resvg が PNG にする。 */
export async function renderOgImage(element: OgElement): Promise<Uint8Array<ArrayBuffer>> {
	const svg = await satori(element, { ...OG_IMAGE_SIZE, fonts: await fonts });
	return new Uint8Array(new Resvg(svg).render().asPng());
}
