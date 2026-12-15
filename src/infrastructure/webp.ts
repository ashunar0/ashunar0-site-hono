import { createHash } from "node:crypto";
import sharp from "sharp";

export type WebpImage = {
	data: Uint8Array<ArrayBuffer>;
	width: number;
	height: number;
	/** 中身から作った短い文字列。ファイル名に入れると、差し替えたときに古い画像が残らない。 */
	hash: string;
};

const converted = new Map<string, Promise<WebpImage>>();

/** 画像ファイルを webp に変換する。重いので、同じ画像と幅の組み合わせは 1 回だけにする。 */
export function convertToWebp(
	path: string,
	{ width }: { width?: number } = {},
): Promise<WebpImage> {
	const key = `${path}:${width}`;
	const image = converted.get(key) ?? convert(path, width);
	converted.set(key, image);
	return image;
}

async function convert(path: string, width: number | undefined): Promise<WebpImage> {
	// rotate() は EXIF の向きを画素に反映する。スマホの写真が横倒しにならないように。
	const { data, info } = await sharp(path)
		.rotate()
		.resize({ width })
		.webp()
		.toBuffer({ resolveWithObject: true });
	const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
	return { data: new Uint8Array(data), width: info.width, height: info.height, hash };
}
