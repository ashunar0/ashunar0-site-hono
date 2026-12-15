import { join } from "node:path";
import { CONTENT_DIR } from "@/config";
import { readMarkdownFile } from "@/infrastructure/markdown/file";
import { talkFrontmatter } from "./schema";
import type { Talk } from "./type";

const TALKS_DIR = join(CONTENT_DIR, "talks");

export async function findTalk(slug: string): Promise<Talk | undefined> {
	const file = await readMarkdownFile(join(TALKS_DIR, slug, "index.md"), talkFrontmatter);
	return file && { ...file.frontmatter, slug };
}
