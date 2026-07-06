import courseRoute from "@/routes/course";
import { Hono } from "hono";
//import { openAPIRouteHandler } from "hono-openapi";

const port = Number(Bun.env.PORT ?? 8070);

const app = new Hono().route("/course", courseRoute);

//app.on(["POST", "GET"], "/auth/*", (c) => {
//	return auth.handler(c.req.raw);
//});

//app.get(
//	"/docs",
//	openAPIRouteHandler(app, {
//		documentation: {
//			info: {
//				title: "Unnamed Code Platform API Docs",
//				version: "0.0.1",
//				description: "The backend API docs for the unnamed code learning platform",
//			},
//		},
//	})
//);

app.get("/", (c) => {
	return c.text("Hello Hono!");
});

Bun.serve({
	port,
	hostname: "0.0.0.0",
	fetch: app.fetch,
});

export default app;
