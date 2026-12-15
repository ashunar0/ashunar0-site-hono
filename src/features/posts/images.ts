import { readdir } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import { convertToWebp } from "@/infrastructure/webp";
import { POSTS_DIR } from "./queries";

/*
 * 記事内の画像。posts/media/ にあるものを webp に変換して /images/<name> で出す。
 * 名前に中身のハッシュを入れて、差し替えたときに古い画像が残らないようにする。
 */

const MEDIA_DIR = join(POSTS_DIR, "media");

export type PostImage = {
	name: string;
	width: number;
	height: number;
	data: Uint8Array<ArrayBuffer>;
};

async function load(path: string): Promise<PostImage> {
	const { data, width, height, hash } = await convertToWebp(path);
	return { name: `${basename(path, extname(path))}.${hash}.webp`, width, height, data };
}

const loaded = new Map<string, Promise<PostImage>>();

/** 変換は重いので、同じ画像は 1 回だけにする。 */
export function getPostImage(path: string): Promise<PostImage> {
	// 一覧（getPostImages）に載らない場所の画像は書き出されず、公開してから画像切れに気づくことになる
	if (dirname(path) !== MEDIA_DIR) throw new Error(`記事の画像は posts/media/ に置く: ${path}`);

	const image = loaded.get(path) ?? load(path);
	loaded.set(path, image);
	return image;
}

export async function getPostImages(): Promise<PostImage[]> {
	const names = await readdir(MEDIA_DIR);
	const files = names.filter((name) => !name.startsWith("."));
	return Promise.all(files.map((name) => getPostImage(join(MEDIA_DIR, name))));
}

export async function findPostImage(name: string): Promise<PostImage | undefined> {
	const images = await getPostImages();
	return images.find((image) => image.name === name);
}
