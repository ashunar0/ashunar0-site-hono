import { z } from "zod";

/** 登壇の frontmatter。登壇日はディレクトリ名が持つので、ここには書かない。 */
export const talkFrontmatter = z.object({
	title: z.string(),
	description: z.string(),
	event: z.string(),
	slidesUrl: z.url().optional(),
	draft: z.boolean().default(false),
});
