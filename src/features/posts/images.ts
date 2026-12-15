import { readdir } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import { convertToWebp, type WebpImage } from "@/infrastructure/webp";
import { POSTS_DIR } from "./queries";

/** 記事内の画像。posts/media/ にあるものを webp に変換して /images/<name> で出す。 */
export type PostImage = WebpImage & { name: string };

const MEDIA_DIR = join(POSTS_DIR, "media");

export async function getPostImage(path: string): Promise<PostImage> {
	// 一覧（getPostImages）に載らない場所の画像は書き出されず、公開してから画像切れに気づくことになる
	if (dirname(path) !== MEDIA_DIR) throw new Error(`記事の画像は posts/media/ に置く: ${path}`);

	const image = await convertToWebp(path);
	return { ...image, name: `${basename(path, extname(path))}.${image.hash}.webp` };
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
