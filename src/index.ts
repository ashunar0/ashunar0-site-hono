import { Hono } from "hono";
import { postImagesRoute } from "@/routes/post-images";
import { postsRoute } from "@/routes/posts";
import { renderer } from "@/routes/renderer";

const app = new Hono().use(renderer).route("/posts", postsRoute).route("/images", postImagesRoute);

export default app;
