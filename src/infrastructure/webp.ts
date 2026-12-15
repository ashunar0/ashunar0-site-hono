import { createHash } from "node:crypto";
import sharp from "sharp";

/** 画像ファイルを webp に変換する。大きさは変えない。 */
export async function convertToWebp(path: string) {
	// rotate() は EXIF の向きを画素に反映する。スマホの写真が横倒しにならないように。
	const { data, info } = await sharp(path).rotate().webp().toBuffer({ resolveWithObject: true });
	const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
	return { data: new Uint8Array(data), width: info.width, height: info.height, hash };
}
