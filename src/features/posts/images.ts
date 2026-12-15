import { glob } from "node:fs/promises";
import { basename, extname, join, matchesGlob, relative } from "node:path";
import { convertToWebp, type WebpImage } from "@/infrastructure/webp";
import { POSTS_DIR } from "./queries";

/** 記事内の画像。webp に変換して /images/<name> で出す。 */
export type PostImage = WebpImage & { name: string };

const IMAGES = "*/media/*.{png,jpg,jpeg,webp}";

export async function getPostImage(path: string): Promise<PostImage> {
	// 一覧（getPostImages）に載らない画像は書き出されず、公開してから画像切れに気づくことになる
	if (!matchesGlob(relative(POSTS_DIR, path), IMAGES)) {
		throw new Error(`記事の画像は posts/<YYYY-MM>/media/ に置く: ${path}`);
	}

	const image = await convertToWebp(path);
	return { ...image, name: `${basename(path, extname(path))}.${image.hash}.webp` };
}

export async function getPostImages(): Promise<PostImage[]> {
	const paths = await Array.fromAsync(glob(IMAGES, { cwd: POSTS_DIR }));
	return Promise.all(paths.map((path) => getPostImage(join(POSTS_DIR, path))));
}

export async function findPostImage(name: string): Promise<PostImage | undefined> {
	const images = await getPostImages();
	return images.find((image) => image.name === name);
}
