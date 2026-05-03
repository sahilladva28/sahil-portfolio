import { Router, type IRouter } from "express";
import { db, visitorsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/track", async (req, res) => {
  try {
    const { event, name, email, message, referrer } = req.body;
    const validEvents = ["page_view", "resume_click", "contact_submit"];
    if (!event || !validEvents.includes(event)) {
      res.status(400).json({ error: "Invalid event" });
      return;
    }

    const ip =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
      req.socket.remoteAddress ||
      "unknown";

    await db.insert(visitorsTable).values({
      event,
      name: name || null,
      email: email || null,
      message: message || null,
      referrer: referrer || null,
      userAgent: req.headers["user-agent"] || null,
      ip,
    });

    res.json({ ok: true });
  } catch (err) {
    req.log.error(err, "Failed to track event");
    res.status(500).json({ error: "Internal error" });
  }
});

router.get("/visitors", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(visitorsTable)
      .orderBy(desc(visitorsTable.createdAt))
      .limit(500);
    res.json(rows);
  } catch (err) {
    req.log.error(err, "Failed to fetch visitors");
    res.status(500).json({ error: "Internal error" });
  }
});

export default router;
