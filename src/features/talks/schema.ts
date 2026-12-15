import * as v from "valibot";

/** 登壇の frontmatter。登壇日はディレクトリ名が持つので、ここには書かない。 */
export const talkFrontmatter = v.object({
	title: v.string(),
	description: v.string(),
	event: v.string(),
	slidesUrl: v.optional(v.pipe(v.string(), v.url())),
	draft: v.optional(v.boolean(), false),
});
