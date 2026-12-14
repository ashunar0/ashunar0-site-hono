import { Hono } from "hono";
import { raw } from "hono/html";

const app = new Hono().get("/", (c) =>
	c.html(
		<>
			{raw("<!DOCTYPE html>")}
			<html lang="ja">
				<head>
					<meta charset="utf-8" />
					<title>ashunar0.dev</title>
				</head>
				<body>
					<h1>Hello</h1>
				</body>
			</html>
		</>,
	),
);

export default app;
