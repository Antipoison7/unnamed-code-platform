import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
	return c.json("My text here");
});

export default app;
