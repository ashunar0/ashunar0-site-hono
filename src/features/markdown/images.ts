import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import sharp from "sharp";

/*
 * 記事内の画像。ビルド時に webp に変換して、width / height を付けられるよう大きさを持っておく。
 * 大きさは元のまま（Astro 版のサイトと同じ）。
 *
 * 変換した画像は /images/<名前>.<ハッシュ>.webp のルートが返し、静的書き出しでファイルになる。
 */

export type PostImage = {
	name: string;
	width: number;
	height: number;
	data: Uint8Array<ArrayBuffer>;
};

const byPath = new Map<string, Promise<PostImage>>();
const byName = new Map<string, PostImage>();

async function convert(path: string): Promise<PostImage> {
	// rotate() は EXIF の向きを画素に反映する。スマホの写真が横倒しにならないように。
	const { data, info } = await sharp(await readFile(path))
		.rotate()
		.webp()
		.toBuffer({ resolveWithObject: true });
	const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
	const image = {
		name: `${basename(path, extname(path))}.${hash}.webp`,
		width: info.width,
		height: info.height,
		data: new Uint8Array(data),
	};
	byName.set(image.name, image);
	return image;
}

/** 同じ画像を何度使っても変換は 1 回だけにする。 */
export function optimizeImage(path: string): Promise<PostImage> {
	let pending = byPath.get(path);
	if (!pending) {
		pending = convert(path);
		byPath.set(path, pending);
	}
	return pending;
}

export function imageUrl(image: PostImage): string {
	return `/images/${image.name}`;
}

/** 変換済みの画像。記事を描いたあとでないと揃わない。 */
export function getImage(name: string): PostImage | undefined {
	return byName.get(name);
}

export function imageNames(): string[] {
	return [...byName.keys()];
}
