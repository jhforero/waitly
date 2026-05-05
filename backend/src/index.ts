import { Hono } from "hono";
import { cors } from "hono/cors";
import type { Env } from "./types.ts";
import { addToWaitlist } from "./services/waitlist.ts";

const app = new Hono<{ Bindings: Env }>();

app.use(
  "*",
  cors({
    origin: "*", // Restrict to your frontend domain in production
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  })
);

app.get("/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/waitlist", async (c) => {
  let body: { email?: string };
  try {
    body = await c.req.json<{ email?: string }>();
  } catch {
    return c.json({ error: "Invalid JSON body" }, 400);
  }

  const email = body.email?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({ error: "A valid email address is required" }, 400);
  }

  const result = await addToWaitlist(c.env, email);

  if (!result.success) {
    return c.json({ error: result.error ?? "Failed to join waitlist" }, 500);
  }

  return c.json({ message: "You're on the list! We'll be in touch soon." });
});

export default app;
