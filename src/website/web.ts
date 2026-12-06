import { logger } from "@/core/logger";
import { Hono } from "hono";

export async function web() {
    const app = new Hono();
    app.get("/", (c) => {
        return c.text("Hello Hono!");
    });

    app.get("/api/health", (c) => {
        return c.text("OK");
    });

    Bun.serve({
        port: 3000,
        fetch: app.fetch,
    });

    logger.info("Web server started on port 3000");
}
