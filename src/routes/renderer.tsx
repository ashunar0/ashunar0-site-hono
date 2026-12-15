import { jsxRenderer } from "hono/jsx-renderer";
import { Layout, type PageMeta } from "@/components/screens/layout";

declare module "hono" {
	interface ContextRenderer {
		(content: string | Promise<string>, meta: PageMeta): Response | Promise<Response>;
	}
}

/** 画面を共通のレイアウトで包む。画面は中身だけを返し、レイアウトのことを知らない。 */
export const renderer = jsxRenderer(({ children, title, description, image }, c) => (
	<Layout path={c.req.path} title={title} description={description} image={image}>
		{children}
	</Layout>
));
