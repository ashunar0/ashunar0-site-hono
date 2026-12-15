import { readdir } from "node:fs/promises";
import { basename, join } from "node:path";
import { convertToWebp, type WebpImage } from "@/infrastructure/webp";
import { TALKS_DIR } from "./queries";

/*
 * スライド。登壇のディレクトリに置いた PNG を、ファイル名順にそのまま並べる。
 * index.md には 1 枚も書かない。入れたら出る、を規約にして登壇を足す手間を減らす。
 */
export type Slide = WebpImage & { name: string; src: string };

// 数として比べるので、1.png, 2.png, 10.png でも正しく並ぶ
const byFileName = new Intl.Collator("en", { numeric: true }).compare;

async function slideFilesOf(slug: string): Promise<string[]> {
	const names = await readdir(join(TALKS_DIR, slug));
	return names.filter((name) => name.endsWith(".png")).sort(byFileName);
}

async function loadSlide(slug: string, file: string, width: number): Promise<Slide> {
	const image = await convertToWebp(join(TALKS_DIR, slug, file), { width });
	const name = `${basename(file, ".png")}.${image.hash}.webp`;
	return { ...image, name, src: `/talks/${slug}/${name}` };
}

export async function getSlides(slug: string): Promise<Slide[]> {
	const files = await slideFilesOf(slug);
	return Promise.all(files.map((file) => loadSlide(slug, file, 1600)));
}

/** 一覧のサムネに使う 1 枚目。スライドが無ければ undefined。 */
export async function findCover(slug: string): Promise<Slide | undefined> {
	const [first] = await slideFilesOf(slug);
	return first ? loadSlide(slug, first, 1200) : undefined;
}

/** 登壇のページと一覧で使う画像のすべて。 */
export async function getTalkImages(slug: string): Promise<Slide[]> {
	const [cover, slides] = await Promise.all([findCover(slug), getSlides(slug)]);
	return cover ? [cover, ...slides] : slides;
}
