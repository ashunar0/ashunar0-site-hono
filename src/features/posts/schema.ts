import * as v from "valibot";

/** YAML の日付は、クォートの有無で Date にも文字列にもなる。 */
const date = v.pipe(v.union([v.date(), v.string()]), v.toDate());

/** 記事の frontmatter。 */
export const postFrontmatter = v.object({
	title: v.string(),
	description: v.string(),
	pubDate: date,
	updatedDate: v.optional(date),
	tags: v.optional(v.array(v.string()), []),
	draft: v.optional(v.boolean(), false),
});
